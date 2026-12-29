// EMI 1.1.24 cannot consume Chipped 4.0.2's JEI 19.76 positioned scroll grid.
// Supply the category before JEMI inspects the recipe types. Display only.
// The actual seven workbench recipes and all their ingredient tags stay intact.
RecipeViewerEvents.addInformation('item', event => {
  if (!Platform.isLoaded('emi') || !Platform.isLoaded('chipped') || Client.level == null) return
  const Index = Java.loadClass('dev.emi.emi.registry.EmiRecipes')
  const Category = Java.loadClass('dev.emi.emi.api.recipe.EmiRecipeCategory')
  const Stack = Java.loadClass('dev.emi.emi.api.stack.EmiStack')
  const Choice = Java.loadClass('dev.emi.emi.api.stack.EmiIngredient')
  const RL = Java.loadClass('net.minecraft.resources.ResourceLocation')
  const Rows = Java.loadClass('java.util.ArrayList')
  const manager = Client.level.getRecipeManager()
  const benches = ['mason_table','carpenters_table','alchemy_bench','glassblower','loom_table','tinkering_table','botanist_workbench']
  const category = new Category(RL.parse('chipped:workbench'), Stack['of(net.minecraft.world.item.ItemStack)'](Item.of('chipped:mason_table')))
  const pages = []
  const counters = { groups: 0, outputs: 0 }
  // The local scope keeps each page and its filters independent.
  const makePage = (bench, name, index, group, page, outputs) => {
    const supplies = new Rows()
    supplies.add(Choice['of(net.minecraft.world.item.crafting.Ingredient)'](group))
    const tools = new Rows()
    tools.add(bench)
    const rid = RL.parse('chipped:/orrery/'+name+'/'+index+'/'+page)
    const height = 22 + 18 * Math.ceil(outputs.size()/7)
    return {
      getCategory: () => category, getId: () => rid,
      getInputs: () => supplies, getOutputs: () => outputs, getCatalysts: () => tools,
      getDisplayWidth: () => 126, getDisplayHeight: () => height,
      supportsRecipeTree: () => false, hideCraftable: () => true, getBackingRecipe: () => null,
      addWidgets: widgets => {
        widgets.addSlot(supplies.get(0),0,0)
        widgets.addSlot(bench,21,0)
        widgets['addText(net.minecraft.network.chat.Component,int,int,int,boolean)'](Text.of('Choose one'),45,5,0x484848,false)
        for(let j=0;j<outputs.size();j++) widgets.addSlot(outputs.get(j),18*(j%7),22+18*Math.floor(j/7))
      }
    }
  }
  const addGroup = (bench,name,group,index) => {
    const list = group.getStackArray()
    if(!list.length) return
    counters.groups++
    counters.outputs += list.length
    for(let first=0;first<list.length;first+=35) {
      let outputs = new Rows()
      for(let j=first;j<Math.min(first+35,list.length);j++) outputs.add(Stack['of(net.minecraft.world.item.ItemStack)'](list[j]))
      pages.push(makePage(bench,name,index,group,Math.floor(first/35),outputs))
    }
  }
  const stations = []
  benches.forEach(name => {
    const holder = manager.byKey(RL.parse('chipped:'+name))
    if(!holder.isPresent()) return
    const bench = Stack['of(net.minecraft.world.item.ItemStack)'](Item.of('chipped:'+name))
    stations.push(bench)
    const groups = holder.get().value().ingredients()
    for(let i=0;i<groups.size();i++) addGroup(bench,name,groups.get(i),i)
  })
  if(!pages.length) return
  Index.addCategory(category)
  stations.forEach(bench=>Index.addWorkstation(category,bench))
  pages.forEach(p=>Index.addRecipe(p))
  console.info('Chipped workbench groups '+counters.groups+' pages '+pages.length+' variants '+counters.outputs)
})
