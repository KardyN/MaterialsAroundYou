ServerEvents.recipes((event) => {
  let recipes = [
    {
      energy: 800,
      input: {
        item: "tfc:food/olive",
      },
      result: {
        count: 2,
        id: "tfc:olive_paste",
      },
      secondaries: [
        {
          chance: 0.5,
          output: {
            id: "tfc:olive_paste",
          },
        },
      ],
      id: "may:crusher/olive",
    },
  ];

  global.oreList.forEach((ore) => {
    recipes.push(
      {
        energy: 4000,
        input: {
          item: `${ore.mod}:ore/rich_${ore.name}`,
        },
        result: {
          id: `${ore.mod}:ore/small_${ore.name}`,
          count: 6,
        },
        id: `may:crusher/rich_${ore.name}`,
      },
      {
        energy: 3000,
        input: {
          item: `${ore.mod}:ore/normal_${ore.name}`,
        },
        result: {
          id: `${ore.mod}:ore/small_${ore.name}`,
          count: 4,
        },
        secondaries: [
          {
            chance: 0.5,
            output: {
              id: `${ore.mod}:ore/small_${ore.name}`,
            },
          },
        ],
        id: `may:crusher/normal_${ore.name}`,
      },
      {
        energy: 2000,
        input: {
          item: `${ore.mod}:ore/poor_${ore.name}`,
        },
        result: {
          id: `${ore.mod}:ore/small_${ore.name}`,
          count: 3,
        },
        id: `may:crusher/poor_${ore.name}`,
      }
    );
  });

  recipes.forEach((recipe) => {
    recipe.type = "immersiveengineering:crusher";
    event.custom(recipe).id(recipe.id);
  });
});
