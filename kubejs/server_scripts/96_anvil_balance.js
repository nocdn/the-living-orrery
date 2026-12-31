// The Living Orrery — Fair, Non-Cheaty Anvil Balance
// 1. Pure renaming (right slot empty) always costs 1 level and never increases prior-work RepairCost.
// 2. Pure base-material repairs (e.g. repairing tools/armor with ingots or diamonds) do not escalate
//    prior-work RepairCost and cap repair XP fairly (materials + min(priorCost, 11), max 15 levels),
//    so maintaining gear with materials stays viable without replacing Mending or trivializing enchanting.
// 3. All enchanting & book combining stays 100% vanilla + Apothic Enchanting.

const _AnvilUpdateEvent = Java.loadClass('net.neoforged.neoforge.event.AnvilUpdateEvent')
const _AnvilDataComponents = Java.loadClass('net.minecraft.core.component.DataComponents')
const _AnvilMcComponent = Java.loadClass('net.minecraft.network.chat.Component')
const _AnvilInt = Java.loadClass('java.lang.Integer')

NativeEvents.onEvent(_AnvilUpdateEvent, event => {
  const left = event.getLeft()
  const right = event.getRight()
  if (left == null || left.isEmpty()) return

  const rawName = event.getName()
  const reqName = rawName == null ? '' : String(rawName).trim()
  const curName = String(left.getHoverName().getString())
  const hasCustomName = left.has(_AnvilDataComponents.CUSTOM_NAME)
  const wantsRename = reqName.length > 0 && reqName !== curName
  const wantsClearName = reqName.length === 0 && hasCustomName

  // Case 1: Pure rename (right slot empty) -> always 1 level, preserve existing RepairCost
  if (right == null || right.isEmpty()) {
    if (!wantsRename && !wantsClearName) return
    const out = left.copy()
    if (wantsRename) {
      out.set(_AnvilDataComponents.CUSTOM_NAME, _AnvilMcComponent.literal(reqName))
    } else {
      out.remove(_AnvilDataComponents.CUSTOM_NAME)
    }
    event.setOutput(out)
    event.setCost(1)
    event.setMaterialCost(0)
    return
  }

  // Case 2: Pure material repair (e.g. sword + iron/diamond/etc.) -> fair XP, no RepairCost escalation
  if (left.isDamageableItem() && left.isDamaged() && left.getItem().isValidRepairItem(left, right)) {
    const maxDmg = Number(left.getMaxDamage())
    let dmg = Number(left.getDamageValue())
    const perUnit = Math.max(1, Math.floor(maxDmg / 4))
    let used = 0
    const avail = Number(right.getCount())

    while (dmg > 0 && used < avail) {
      dmg = Math.max(0, dmg - perUnit)
      used++
    }
    if (used <= 0) return

    const out = left.copy()
    out.setDamageValue(dmg)
    if (wantsRename) {
      out.set(_AnvilDataComponents.CUSTOM_NAME, _AnvilMcComponent.literal(reqName))
    } else if (wantsClearName) {
      out.remove(_AnvilDataComponents.CUSTOM_NAME)
    }

    const priorObj = left.get(_AnvilDataComponents.REPAIR_COST)
    const prior = priorObj == null ? 0 : Number(priorObj)
    // Preserve prior RepairCost unchanged (never brick gear for repairing it with materials!)
    if (prior > 0) {
      out.set(_AnvilDataComponents.REPAIR_COST, _AnvilInt.valueOf(prior))
    }

    const renameAdd = (wantsRename || wantsClearName) ? 1 : 0
    const fairCost = Math.min(15, used + Math.min(prior, 11) + renameAdd)

    event.setOutput(out)
    event.setCost(fairCost)
    event.setMaterialCost(used)
  }
})
