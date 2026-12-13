ServerEvents.recipes((event) => {
  let recipes = [];

  global.oreList.forEach((ore) => {
    recipes.push({
      byproduct: {
        id: "kubejs:shlam",
      },
      byproduct_chance: 0.33,
      input: {
        item: `kubejs:dirty_dust/${ore.name}`,
      },
      result: {
        id:
          ore.name == "chromite"
            ? `kubejs:powder/${ore.name}`
            : `${ore.mod}:powder/${ore.name}`,
        count: 4,
      },
      time: 20,
      water: 50,
      id: `may:gravity_separator/dirty_dust/${ore.name}`,
    });
  });

  recipes.forEach((recipe) => {
    recipe.type = "immersivegeology:gravity_separator";
    event.custom(recipe).id(recipe.id);
  });
});
