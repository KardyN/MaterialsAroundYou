// priority: 100

RecipeViewerEvents.removeEntries("item", (event) => {
  jei.items.remove.forEach((removed_item) => {
    event.remove(removed_item);
  });
});

RecipeViewerEvents.removeEntries("fluid", (event) => {
  jei.fluids.remove.forEach((removed_fluid) => {
    event.remove(removed_fluid);
  });
});

RecipeViewerEvents.addEntries("item", (event) => {
  jei.items.add.forEach((added_item) => {
    event.add(added_item);
  });
});

KubeJEIEvents.denyCategory((event) => {
  jei.categories.deny.forEach((category) => {
    event.deny(category);
  });
});

KubeJEIEvents.denyRecipe((event) => {
  jei.categories.deny.forEach((category) => {
    event.denyAllInCategory(category);
  });
});
