// The laser decodes a SINGLE output. Keep the two units together until unwrapped.
StartupEvents.registry('item', event => {
  ;['enori_crystal', 'palis_crystal', 'restonia_crystal', 'logic_chip'].forEach((id, i) => {
    event.create('twinned_' + id)
      .displayName('Twinned ' + ['Enori Crystal', 'Palis Crystal', 'Restonia Crystal', 'Logic Chip'][i])
      .texture((i === 3 ? 'laserio' : 'actuallyadditions') + ':item/' + id)
      .glow(true)
      .tooltip('§bOne beam, two shadows. Split in any crafting grid for two.')
  })
})

// The hammer applies independent, exponential splash via hurtEnemy. Only touch
// its three high tier raw pulse amounts, and only while that hammer is held.
const NightOff = Java.loadClass('net.minecraft.world.entity.EquipmentSlot').OFFHAND
NativeEvents.onEvent('net.neoforged.neoforge.event.entity.living.LivingIncomingDamageEvent', e => {
  const source = e.getSource()
  const attacker = source.getPlayer()
  if (attacker == null) return
  const raw = e.getOriginalAmount()
  const held = String(attacker.getMainHandItem().id)
  if (String(source.getType()) === 'player' && held === 'industrialforegoing:infinity_hammer') {
    const cap = Math.abs(raw-20.8)<0.001 ? 14 : Math.abs(raw-33.6)<0.001 ? 16 : Math.abs(raw-59.2)<0.001 ? 17 : 0
    if (cap > 0) e.setAmount(Math.min(cap, e.getAmount()))
  }
  // Real Wardens keep their sonic attack. Preserve short charges and range falloff.
  if (String(source.getType()) === 'sonic_boom' && raw > 24 &&
      (held === 'deeperdarker:sonorous_staff' || String(attacker.getItemBySlot(NightOff).id) === 'deeperdarker:sonorous_staff')) {
    e.setAmount(Math.min(e.getAmount(), 24 + (raw - 24) * 0.20))
  }
})
