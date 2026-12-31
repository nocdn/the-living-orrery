// The Living Orrery — Pause Menu FPS Limiter (Dynamic FPS integration)
// Drops rendering to Dynamic FPS's "abandoned" target (5 FPS by default) whenever the
// Escape Pause Menu is open (Singleplayer or Multiplayer) while keeping Options/Menus
// silky smooth and letting Dynamic FPS drop further to 1 FPS (unfocused) / 0 FPS (minimized).

let _dfpsLoaded = false
let _Minecraft = null
let _DynamicFPSMod = null
let _DynamicFPSConfig = null
let _PowerState = null
let _PauseScreen = null
let _ClientTickPost = null
let _pauseCapActive = false

try {
  _Minecraft = Java.loadClass('net.minecraft.client.Minecraft')
  _DynamicFPSMod = Java.loadClass('dynamic_fps.impl.DynamicFPSMod')
  _DynamicFPSConfig = Java.loadClass('dynamic_fps.impl.config.DynamicFPSConfig')
  _PowerState = Java.loadClass('dynamic_fps.impl.PowerState')
  _PauseScreen = Java.loadClass('net.minecraft.client.gui.screens.PauseScreen')
  _ClientTickPost = Java.loadClass('net.neoforged.neoforge.client.event.ClientTickEvent$Post')
  _dfpsLoaded = true
} catch (e) {
  console.warn('[Orrery] Dynamic FPS not present; skipping pause FPS limiter: ' + e)
}

if (_dfpsLoaded) {
  // Use NeoForge ClientTickEvent$Post because it keeps firing even while Singleplayer is paused!
  NativeEvents.onEvent(_ClientTickPost, event => {
    const mc = _Minecraft.getInstance()
    if (!mc) return

    if (_DynamicFPSMod.isDisabled()) {
      if (_pauseCapActive) {
        _pauseCapActive = false
        if (String(_DynamicFPSMod.powerState()) === 'FOCUSED') {
          _DynamicFPSMod.handleStateChange(_PowerState.ABANDONED, _PowerState.FOCUSED)
        }
      }
      return
    }

    const onPauseMenu = mc.screen != null && (mc.screen instanceof _PauseScreen)
    const isFocused = String(_DynamicFPSMod.powerState()) === 'FOCUSED'

    if (onPauseMenu) {
      if (isFocused) {
        const pausedTarget = Number(_DynamicFPSConfig.INSTANCE.get(_PowerState.ABANDONED).frameRateTarget())
        if (!_pauseCapActive || Number(_DynamicFPSMod.targetFrameRate()) !== pausedTarget) {
          _DynamicFPSMod.handleStateChange(_PowerState.FOCUSED, _PowerState.ABANDONED)
          _pauseCapActive = true
        }
      }
    } else if (_pauseCapActive) {
      _pauseCapActive = false
      if (isFocused) {
        _DynamicFPSMod.handleStateChange(_PowerState.ABANDONED, _PowerState.FOCUSED)
      }
    }
  })
}
