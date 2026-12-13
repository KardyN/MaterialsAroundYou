ServerEvents.recipes((event) => {
  let recipes = [
    {
      output: Item.of("ae2:cable_anchor", 2),
      inputs: ["#c:tools/saw", "tfc:metal/rod/cast_iron"],
      id: "may:shapeless/cable_anchor",
    },
    {
      output: "create:cogwheel",
      inputs: ["create:shaft", "kubejs:wooden_gear"],
      id: "may:shapeless/cogwheel",
    },
    {
      output: "create:large_cogwheel",
      inputs: ["create:shaft", "kubejs:large_wooden_gear"],
      id: "may:shapeless/large_cogwheel",
    },
    {
      output: "create:hand_crank",
      inputs: ["create:andesite_alloy", "#tfc:lumber", "#c:rods"],
      id: "may:shapeless/hand_crank",
    },
    {
      output: "create:fluid_valve",
      inputs: ["create:fluid_pipe", "create:shaft", "#c:sheets"],
      id: "may:shapeless/fluid_valve",
    },
    {
      output: "immersiveengineering:basic_engineering",
      inputs: ["#immersiveengineering:treated_wood", "kubejs:light_frame"],
      id: "may:crafting/basic_engineering",
    },
    {
      output: "minecraft:honey_bottle",
      inputs: ["#tfc:glass_bottles", "firmalife:food/raw_honey"],
      id: "may:shapeless/honey_bottle",
    },
    {
      output: "minecraft:light_weighted_pressure_plate",
      inputs: ["tfc:metal/sheet/gold"],
      id: "may:shapeless/light_weighted_pressure_plate",
    },
    {
      output: "minecraft:heavy_weighted_pressure_plate",
      inputs: ["tfc:metal/sheet/wrought_iron"],
      id: "may:shapeless/heavy_weighted_pressure_plate",
    },
    {
      output: "tfc:fire_clay",
      inputs: [
        "tfc:powder/kaolinite",
        "tfc:powder/graphite",
        "minecraft:clay_ball",
      ],
      id: "may:shapeless/fire_clay",
    },
    {
      output: "kubejs:blend/black_bronze",
      inputs: [
        "2x tfc:powder/native_copper",
        "tfc:powder/native_gold",
        "tfc:powder/native_silver",
      ],
      id: "may:shapeless/blend/black_bronze",
    },
    {
      output: "6x minecraft:leather",
      inputs: ["kubejs:large_waterproof_hide", "#c:tools/knife"],
      id: "may:shapeless/large_waterproof_hide_to_leather_with_knives",
    },
    {
      output: "4x minecraft:leather",
      inputs: ["kubejs:medium_waterproof_hide", "#c:tools/knife"],
      id: "may:shapeless/medium_waterproof_hide_to_leather_with_knives",
    },
    {
      output: "2x minecraft:leather",
      inputs: ["kubejs:small_waterproof_hide", "#c:tools/knife"],
      id: "may:shapeless/small_waterproof_hide_to_leather_with_knives",
    },
    // cutting hides w/ shears
    {
      output: "6x minecraft:leather",
      inputs: ["kubejs:large_waterproof_hide", "#c:tools/shear"],
      id: "may:shapeless/large_waterproof_hide_to_leather_with_shears",
    },
    {
      output: "4x minecraft:leather",
      inputs: ["kubejs:medium_waterproof_hide", "#c:tools/shear"],
      id: "may:shapeless/medium_waterproof_hide_to_leather_with_shears",
    },
    {
      output: "2x minecraft:leather",
      inputs: ["kubejs:small_waterproof_hide", "#c:tools/shear"],
      id: "may:shapeless/small_waterproof_hide_to_leather_with_shears",
    },
  ];

  global.powderList.forEach((powder) => {
    recipes.push(
      {
        output: `4x ${powder.mod}:powder/${powder.name}`,
        inputs: [`kubejs:pile/${powder.name}`],
        id: `may:shapeless/pile_to_powder/${powder.name}`,
      },
      {
        output: `kubejs:pile/${powder.name}`,
        inputs: [`4x ${powder.mod}:powder/${powder.name}`],
        id: `may:shapeless/powder_to_pile/${powder.name}`,
      }
    );
  });

  global.sandColors.forEach((color) => {
    recipes.push({
      output: `tfc:sand/${color}`,
      inputs: [`4x kubejs:pile/${color}_sand`],
      id: `may:shapeless/${color}_sand`,
    });
  });

  recipes.forEach((recipe) => {
    event.shapeless(recipe.output, recipe.inputs).id(recipe.id);
  });
});
