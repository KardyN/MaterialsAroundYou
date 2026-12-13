ServerEvents.recipes((event) => {
  let recipes = [];

  global.oreList.forEach((ore) => {
    recipes.push({
      energy: 4000,
      input: {
        item: `${ore.mod}:ore/small_${ore.name}`,
      },
      result: {
        item: `kubejs:dirty_dust/${ore.name}`,
      },
      time: 20,
      id: `may:ballmill/${ore.name}`,
    });
  });

  recipes.forEach((recipe) => {
    recipe.type = "immersivegeology:ballmill";
    event.custom(recipe).id(recipe.id);
  });
});
