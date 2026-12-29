// =============================================================================
// Boss Integrity + Honest Time
// Nothing cages, lobotomises, clones or insta-crushes a boss. Fights stay fights.
// Acceleration ladder: TIAB = banked real time (allowed almost everywhere);
// Time Wand + Soul Surge = energy -> time (blocked on "matter from nothing" machines).
// =============================================================================
ServerEvents.tags('entity_type', event => {
  ;[
    'c:capturing_not_supported',            // JDT Creature Catcher, Ars containment jar, Supplementaries cage, PNC trap
    'justdirethings:creature_catcher_deny',
    'justdirethings:no_ai_deny',            // Eclipse helmet "No AI" is permanent -> bosses became statues
    'justdirethings:no_earthquake',
    'justdirethings:polymorphic_target_deny',
    'industrialforegoing:mob_imprisonment_tool_blacklist',
    'forbidden_arcanus:quantum_catcher_blacklisted',
    'ars_additions:source_spawner_denylist',
    'enderio:spawner_blacklist',
    'industrialforegoing:mob_crusher_blacklist',
    'industrialforegoing:mob_duplicator_blacklist',
    'oritech:spawner_blacklist',
    'ars_nouveau:drygmy_blacklist'
  ].forEach(tag => event.add(tag, '#c:bosses'))

  // Champions (Cataclysm mini-bosses): may be captured for pet projects, never duplicated/crushed/farmed for free
  const champions = [
    'cataclysm:ender_golem', 'cataclysm:ignited_revenant', 'cataclysm:ignited_berserker', 'cataclysm:aptrgangr',
    'cataclysm:the_prowler', 'cataclysm:kobolediator', 'cataclysm:wadjet', 'cataclysm:coralssus', 'cataclysm:clawdian'
  ]
  ;['industrialforegoing:mob_crusher_blacklist', 'industrialforegoing:mob_duplicator_blacklist', 'ars_nouveau:drygmy_blacklist', 'oritech:spawner_blacklist']
    .forEach(tag => champions.forEach(id => event.add(tag, id)))
  // Warden stays capturable + duplicable (IF Soul Laser needs it) but not instantly crushable
  event.add('industrialforegoing:mob_crusher_blacklist', 'minecraft:warden')
})

ServerEvents.tags('block', event => {
  // Never accelerate by any means (progression timing / physics safety)
  const never = ['oritech:accelerator_controller', 'oritech:reactor_controller']
  // Matter/energy from nothing: TIAB may spend banked time here, Wand and Surge may not
  const noFreeMatter = [
    'occultism:dimensional_mineshaft', 'hostilenetworks:sim_chamber', 'hostilenetworks:loot_fabricator',
    'hostilenetworks:data_center', 'replication:replicator', 'oritech:deep_drill_block',
    'oritech:big_solar_panel_block', 'enderio:powered_spawner', 'justdirethings:paradoxmachine'
  ]
  never.forEach(id => ['tiab:un_acceleratable', 'justdirethings:tick_speed_deny', 'industrialforegoingsouls:cant_accelerate', 'c:tick_acceleration_disallowed'].forEach(t => event.add(t, id)))
  noFreeMatter.forEach(id => ['justdirethings:tick_speed_deny', 'industrialforegoingsouls:cant_accelerate'].forEach(t => event.add(t, id)))
})
