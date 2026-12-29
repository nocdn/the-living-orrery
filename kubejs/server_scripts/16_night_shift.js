// In AA 1.3.26 the Wings have a recipe and inventory helper but no flight tick.
// Reuse NeoForge's shared attribute. Remove only our own transient modifier.
// A player has one reserve, even with spare pairs, and recharges on the ground.
const NightWings = Java.loadClass('de.ellpeck.actuallyadditions.mod.items.ItemWingsOfTheBats')
const NightFlight = Java.loadClass('net.neoforged.neoforge.common.NeoForgeMod').CREATIVE_FLIGHT
const NightAM = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier')
const NightId = Java.loadClass('net.minecraft.resources.ResourceLocation').parse('livingorrery:night_shift')
const NightMod = new NightAM(NightId, 1, Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier$Operation').ADD_VALUE)
const NightEffect = Java.loadClass('net.minecraft.world.effect.MobEffectInstance')
const NightFall = Java.loadClass('net.minecraft.world.effect.MobEffects').SLOW_FALLING
PlayerEvents.tick(e => {
  const p = e.player
  const attr = p.getAttribute(NightFlight)
  if (attr == null) return
  const active = attr.hasModifier(NightId)
  const equipped = !NightWings.getWingItem(p).isEmpty() && !p.isCreative() && !p.isSpectator()
  if (!equipped && !active) return
  const data = p.getForgePersistentData()
  const key = 'livingorrery_night_reserve'
  let time = data.contains(key) ? data.getInt(key) : 800
  if (equipped && p.onGround()) time = Math.min(800, time + 2)
  else if (active && p.getAbilities().flying) time = Math.max(0, time - 1)
  if (data.getInt(key) !== time) data.putInt(key, time)
  if (equipped && time > 0) {
    if (!active) attr.addTransientModifier(NightMod)
    if (p.getAbilities().flying && time <= 100 && time % 20 === 0)
      p.displayClientMessage(Text.gold('Last call for landing • ' + (time / 20) + ' s'), true)
  } else if (active) {
    attr['removeModifier(net.minecraft.resources.ResourceLocation)'](NightId)
    if (time === 0 && !p.onGround()) p.addEffect(new NightEffect(NightFall, 140, 0))
  }
})

ServerEvents.recipes(event => {
  // Keep the authored post-Nether glider upgrade as the only basic jetpack.
  event.remove({ id: 'oritech:crafting/basicjetpack' })
  // Bat-free, four-stand route for the six fragments. Same Ender Star gate.
  event.custom({
    type: 'actuallyadditions:empowering', energy: 25000, color: 7955153, time: 100,
    base: { item: 'ars_nouveau:wilden_wing' },
    modifiers: [{ item: 'minecraft:phantom_membrane' }, { item: 'botania:mana_powder' },
      { item: 'minecraft:black_dye' }, { item: 'minecraft:leather' }],
    result: { id: 'actuallyadditions:bats_wing', count: 1 }
  }).id('livingorrery:night/wing')
  ;['enori_crystal', 'palis_crystal', 'restonia_crystal', 'logic_chip'].forEach((id, i) => {
    const target = (i === 3 ? 'laserio' : 'actuallyadditions') + ':' + id
    event.shapeless('2x ' + target, ['kubejs:twinned_' + id]).id('livingorrery:split/' + id)
  })
  // Both guides have client content but lack an ordinary recipe output.
  event.shapeless(Item.of('patchouli:guide_book[patchouli:book="enderio:guide"]'),
      ['minecraft:book','enderio:grains_of_infinity']).id('livingorrery:library/enderio')
  event.shapeless(Item.of('guideme:guide[guideme:guide_id="rep_ae2_bridge:guide"]'),
      ['minecraft:book','replication:replica_ingot','ae2:fluix_crystal']).id('livingorrery:library/matter_bridge')
  event.shapeless(Item.of('guideme:guide[guideme:guide_id="replication:main"]'),
      ['minecraft:book','replication:replica_ingot']).id('livingorrery:library/matter')
})

ServerEvents.tags('item', event => {
  // Pattern lookup uses the default stack. Keep component-bearing pearls and
  // live libraries out of destructive scanning even when they have a value.
  ;['gateways:gate_pearl', 'eccentrictome:tome', 'minecraft:totem_of_undying',
    'kubejs:twinned_enori_crystal','kubejs:twinned_palis_crystal',
    'kubejs:twinned_restonia_crystal','kubejs:twinned_logic_chip'].forEach(id => {
    ;['cant_be_scanned','cant_be_disintegrated','skip_calculation'].forEach(t => event.add('replication:'+t, id))
  })
})
ServerEvents.tags('block', event => {
  // Warden time must have a real cost. Protect the surge and its supply chain.
  ;['industrialforegoingsouls:soul_surge','industrialforegoingsouls:soul_laser_base',
    'industrialforegoing:laser_drill','industrialforegoing:fluid_laser_base',
    'industrialforegoing:ore_laser_base','industrialforegoing:mob_duplicator',
    'xycraft_machines:extractor'].forEach(id => {
    event.add('justdirethings:tick_speed_deny', id)
    event.add('industrialforegoingsouls:cant_accelerate', id)
  })
  event.add('tiab:un_acceleratable','industrialforegoingsouls:soul_surge')
})

// A Golem drops a Deep trophy. Treat that one champion like a Titan. The Warden
// remains available to the IF station. Use the actual Boss Catcher tag as well.
ServerEvents.tags('entity_type', event => {
  const trophy = 'cataclysm:ender_golem'
  ;['c:capturing_not_supported', 'justdirethings:creature_catcher_deny', 'justdirethings:no_ai_deny',
    'justdirethings:no_earthquake', 'justdirethings:polymorphic_target_deny',
    'industrialforegoing:mob_imprisonment_tool_blacklist','forbidden_arcanus:quantum_catcher_blacklisted',
    'enderio:soul_vial_blacklist','enderio:spawner_blacklist','ars_additions:source_spawner_denylist']
    .forEach(tag => event.add(tag, trophy))
  ;['#c:bosses', 'deeperdarker:stalker', trophy].forEach(id =>
    event.add('forbidden_arcanus:boss_catcher_blacklisted', id))
})

// Bring the earlier clock as a calibration instrument. The slot returns it,
// including its banked time or stored FE and fluid.
ServerEvents.recipes(event => {
  event.remove({id:'justdirethings:time_wand'})
  event.shaped('justdirethings:time_wand',[' bt',' ib','i C'],{
    b:'justdirethings:blazegold_ingot', i:'justdirethings:ferricore_ingot',
    t:'justdirethings:time_crystal', C:'tiab:time_in_a_bottle'
  }).keepIngredient('tiab:time_in_a_bottle').id('livingorrery:time/borrow_bottle')
  event.remove({id:'industrialforegoingsouls:soul_laser_base'})
  event.shaped('industrialforegoingsouls:soul_laser_base',['ABA','CDW','GSG'],{
    A:'#c:plastics', B:'minecraft:sculk_shrieker', C:'minecraft:iron_bars',
    D:'#industrialforegoing:machine_frame/advanced', G:'#c:gears/diamond',
    S:'minecraft:sculk_catalyst', W:'justdirethings:time_wand'
  }).keepIngredient('justdirethings:time_wand').id('livingorrery:time/borrow_wand')
})
