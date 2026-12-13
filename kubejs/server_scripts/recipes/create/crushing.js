ServerEvents.recipes((event) => {
  let recipes = [
    {
      ingredients: [
        {
          item: "immersivepetroleum:petcoke",
        },
      ],
      processingTime: 100,
      results: [
        {
          count: 4,
          id: "kubejs:powder/petcoke",
        },
        {
          chance: 0.75,
          id: "kubejs:powder/petcoke",
        },
      ],
      id: "may:crushing/petcoke",
    },
    {
      ingredients: [
        {
          item: "immersiveengineering:coal_coke",
        },
      ],
      processingTime: 100,
      results: [
        {
          count: 4,
          id: "tfc:powder/coke",
        },
        {
          chance: 0.75,
          id: "tfc:powder/coke",
        },
      ],
      id: "may:crushing/coke",
    },
    {
      ingredients: [
        {
          item: "minecraft:charcoal",
        },
      ],
      processingTime: 100,
      results: [
        {
          count: 4,
          id: "tfc:powder/charcoal",
        },
        {
          chance: 0.75,
          id: "tfc:powder/charcoal",
        },
      ],
      id: "may:crushing/charcoal",
    },
    {
      ingredients: [
        {
          item: "tfc:ore/sylvite",
        },
      ],
      processingTime: 100,
      results: [
        {
          count: 4,
          id: "tfc:powder/sylvite",
        },
        {
          chance: 0.75,
          id: "tfc:powder/sylvite",
        },
      ],
      id: "may:crushing/sylvite",
    },
    {
      ingredients: [
        {
          item: "tfc:ore/graphite",
        },
      ],
      processingTime: 100,
      results: [
        {
          count: 4,
          id: "tfc:powder/graphite",
        },
        {
          chance: 0.75,
          id: "tfc:powder/graphite",
        },
      ],
      id: "may:crushing/graphite",
    },
    {
      ingredients: [
        {
          item: "tfc:ore/cryolite",
        },
      ],
      processingTime: 100,
      results: [
        {
          count: 4,
          id: "tfc:powder/cryolite",
        },
        {
          chance: 0.75,
          id: "tfc:powder/cryolite",
        },
      ],
      id: "may:crushing/cryolite",
    },
    {
      ingredients: [
        {
          item: "tfc:ore/cinnabar",
        },
      ],
      processingTime: 100,
      results: [
        {
          count: 4,
          id: "minecraft:redstone",
        },
        {
          chance: 0.75,
          id: "minecraft:redstone",
        },
      ],
      id: "may:crushing/cinnabar",
    },
  ];

  global.oreList.forEach((ore) => {
    recipes.push(
      {
        ingredients: [
          {
            item: `${ore.mod}:ore/rich_${ore.name}`,
          },
        ],
        processing_time: 600,
        results: [
          {
            count: 5,
            id: `${ore.mod}:ore/small_${ore.name}`,
          },
        ],
        id: `may:crushing/rich_${ore.name}`,
      },
      {
        ingredients: [
          {
            item: `${ore.mod}:ore/normal_${ore.name}`,
          },
        ],
        processing_time: 600,
        results: [
          {
            count: 3,
            id: `${ore.mod}:ore/small_${ore.name}`,
          },
          {
            chance: 0.75,
            id: `${ore.mod}:ore/small_${ore.name}`,
          },
        ],
        id: `may:crushing/normal_${ore.name}`,
      },
      {
        ingredients: [
          {
            item: `${ore.mod}:ore/poor_${ore.name}`,
          },
        ],
        processing_time: 600,
        results: [
          {
            count: 2,
            id: `${ore.mod}:ore/small_${ore.name}`,
          },
          {
            chance: 0.5,
            id: `${ore.mod}:ore/small_${ore.name}`,
          },
        ],
        id: `may:crushing/poor_${ore.name}`,
      }
    );
  });

  recipes.forEach((recipe) => {
    recipe.type = "create:crushing";
    event.custom(recipe).id(recipe.id);
  });
});
