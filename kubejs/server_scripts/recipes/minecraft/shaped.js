ServerEvents.recipes((event) => {
  let recipes = [
    {
      output: "create:clipboard",
      pattern: ["A", "B", "C"],
      key: {
        A: "tfc:brass_mechanisms",
        B: "minecraft:paper",
        C: "#tfc:lumber",
      },
      id: "may:shaped/clipboard",
    },
    {
      output: "create:wrench",
      pattern: ["CC ", "CB ", " A "],
      key: {
        A: "immersiveengineering:stick_treated",
        B: "create:cogwheel",
        C: "tfc:brass_mechanisms",
      },
      id: "may:shaped/wrench",
    },
    {
      output: "create:weighted_ejector",
      pattern: ["A", "B", "C"],
      key: {
        A: "tfc:metal/block/gold_slab",
        B: "create:depot",
        C: "create:cogwheel",
      },
      id: "may:shaped/weighted_ejector",
    },
    {
      output: "create:clutch",
      pattern: [" C ", "BAB", " D "],
      key: {
        A: "create:andesite_casing",
        B: "create:cogwheel",
        C: "create:andesite_alloy",
        D: "create:shaft",
      },
      id: "may:shaped/clutch",
    },
    {
      output: "create:gearshift",
      pattern: [" C ", "BAB", " B "],
      key: {
        A: "create:andesite_casing",
        B: "create:cogwheel",
        C: "create:andesite_alloy",
      },
      id: "may:shaped/gearshift",
    },
    {
      output: "create:encased_chain_drive",
      pattern: ["A", "B", "C"],
      key: {
        A: "#c:chains",
        B: "create:cogwheel",
        C: "create:andesite_casing",
      },
      id: "may:shaped/encased_chain_drive",
    },
    {
      output: "create:chain_conveyor",
      pattern: [" A ", "ABA", " A "],
      key: {
        A: "create:andesite_casing",
        B: "create:large_cogwheel",
      },
      id: "may:shaped/chain_conveyor",
    },
    {
      output: "create:water_wheel",
      pattern: ["BBB", "BAB", "BBB"],
      key: {
        A: "create:shaft",
        B: "tfc_ie_addon:treated_wood_lumber",
      },
      id: "may:shaped/water_wheel",
    },
    {
      output: "create:large_water_wheel",
      pattern: ["BCB", "CAC", "BCB"],
      key: {
        A: "create:shaft",
        B: "tfc_ie_addon:treated_wood_lumber",
        C: "immersiveengineering:treated_wood_horizontal",
      },
      id: "may:shaped/large_water_wheel",
    },
    {
      output: "create:large_water_wheel",
      pattern: [" B ", "BAB", " B "],
      key: {
        A: "create:water_wheel",
        B: "immersiveengineering:treated_wood_horizontal",
      },
      id: "may:shaped/large_water_wheel_from_small",
    },
    {
      output: "create:nozzle",
      pattern: [" A ", "BBB", " A "],
      key: {
        A: "create:sail_frame",
        B: "tfc:silk_cloth",
      },
      id: "may:shaped/nozzle",
    },
    {
      output: "create:turntable",
      pattern: ["A", "B"],
      key: {
        A: "#tfc:lumber",
        B: "create:andesite_alloy",
      },
      id: "may:shaped/turntable",
    },
    {
      output: "create:millstone",
      pattern: ["A", "B", "C"],
      key: {
        A: "create:cogwheel",
        B: "tfc:handstone",
        C: "tfc:quern",
      },
      id: "may:shaped/millstone",
    },
    {
      output: "create:mechanical_press",
      pattern: ["A", "B", "C"],
      key: {
        A: "create:shaft",
        B: "create:andesite_casing",
        C: "tfc:metal/double_ingot/wrought_iron",
      },
      id: "may:shaped/mechanical_press",
    },
    {
      output: Item.of("create:metal_bracket", 4),
      pattern: [" A ", "AAA"],
      key: {
        A: "create:andesite_alloy",
      },
      id: "may:shaped/metal_bracket",
    },
    {
      output: Item.of("create:fluid_pipe", 6),
      pattern: ["AAA", "   ", "AAA"],
      key: {
        A: "tfc:metal/sheet/copper",
      },
      id: "may:shaped/fluid_pipe",
    },
    {
      output: Item.of("create:fluid_pipe", 6),
      pattern: ["A A", "A A", "A A"],
      key: {
        A: "tfc:metal/sheet/copper",
      },
      id: "may:shaped/fluid_pipe_vertical",
    },
    {
      output: "create:copper_valve_handle",
      pattern: ["AAA", " B "],
      key: {
        A: "tfc:metal/rod/copper",
        B: "create:shaft",
      },
      id: "may:shaped/copper_valve_handle",
    },
    {
      output: "create:fluid_tank",
      pattern: [" B ", "BAB", " B "],
      key: {
        A: "#tfc:barrels",
        B: "tfc:metal/sheet/copper",
      },
      id: "may:shaped/fluid_tank",
    },
    {
      output: "create:hose_pulley",
      pattern: [" B ", "BAB", " B "],
      key: {
        A: "create:copper_casing",
        B: "afc:rubber_bar",
      },
      id: "may:shaped/hose_pulley",
    },
    {
      output: "create:item_drain",
      pattern: ["A", "B"],
      key: {
        A: "#may:bars",
        B: "create:copper_casing",
      },
      id: "may:shaped/item_drain",
    },
    {
      output: "create:belt_connector",
      pattern: ["AAA", "AAA"],
      key: {
        A: "afc:rubber_bar",
      },
      id: "may:shaped/belt_connector",
    },
    {
      output: "create:crushing_wheel",
      pattern: ["AAA", "ABA", "AAA"],
      key: {
        A: "tfc:metal/sheet/wrought_iron",
        B: "create:andesite_casing",
      },
      id: "may:shaped/crushing_wheel",
    },
    {
      output: "immersiveengineering:ingot_hop_graphite",
      pattern: ["AAA", "AAA", "AAA"],
      key: {
        A: "immersiveengineering:dust_hop_graphite",
      },
      id: "may:shaped/ingot_hop_graphite",
    },
    {
      output: "immersiveengineering:light_engineering",
      pattern: ["BCB", "DAD", "BDB"],
      key: {
        A: "kubejs:light_frame",
        B: "immersiveengineering:wire_copper",
        C: "immersiveengineering:component_electronic",
        D: "kubejs:small_motor",
      },
      id: "may:shaped/light_engineering",
    },
    {
      output: "immersiveengineering:rs_engineering",
      pattern: ["BCB", "DAD", "BCB"],
      key: {
        A: "kubejs:light_frame",
        B: "immersiveengineering:wire_electrum",
        C: "immersiveengineering:component_electronic",
        D: "immersiveengineering:wirecoil_redstone",
      },
      id: "may:shaped/rs_engineering",
    },
    {
      output: "immersiveengineering:heavy_engineering",
      pattern: ["BCB", "DAE", "BFB"],
      key: {
        A: "kubejs:heavy_frame",
        B: "immersivegeology:wire_gold",
        C: "immersiveengineering:component_electronic_adv",
        D: "tfc:calendar_clock",
        E: "tfc:thermometer",
        F: "kubejs:large_motor",
      },
      id: "may:shaped/heavy_engineering",
    },
    {
      output: "immersivegeology:engineering_block_hastelloy",
      pattern: ["BCB", "DAE", "BFB"],
      key: {
        A: "kubejs:inert_frame",
        B: "immersivegeology:wire_gold",
        C: "pneumaticcraft:printed_circuit_board",
        D: "tfc:calendar_clock",
        E: "tfc:thermometer",
        F: "kubejs:high_speed_motor",
      },
      id: "may:shaped/chemical_engineering",
    },
    {
      output: "immersivegeology:engineering_block_tungsten",
      pattern: ["BBB", "BAB", "BBB"],
      key: {
        A: "kubejs:super_heavy_frame",
        B: "kubejs:metal/sheet/tungsten",
      },
      id: "may:shaped/thermal_engineering",
    },
    {
      output: "immersiveengineering:generator",
      pattern: ["B", "A"],
      key: {
        A: "kubejs:heavy_frame",
        B: "immersiveengineering:coil_mv",
      },
      id: "may:shaped/generator",
    },
    {
      output: "immersiveengineering:radiator",
      pattern: ["BBB", "CAC", "BBB"],
      key: {
        A: "kubejs:heavy_frame",
        B: "tfc_ie_addon:metal/sheet/constantan",
        C: "tfc:metal/rod/copper",
      },
      id: "may:shaped/radiator",
    },
    {
      output: "kubejs:small_motor",
      pattern: ["ABC"],
      key: {
        A: "tfc:metal/sheet/wrought_iron",
        B: "tfc:metal/rod/wrought_iron",
        C: "immersiveengineering:wirecoil_copper",
      },
      id: "may:shaped/small_motor",
    },
    {
      output: "kubejs:step_motor",
      pattern: [" D ", "ABC"],
      key: {
        A: "tfc:metal/sheet/black_steel",
        B: "tfc:metal/rod/steel",
        C: "immersiveengineering:wirecoil_electrum",
        D: "immersiveengineering:component_electronic",
      },
      id: "may:shaped/step_motor",
    },
    {
      output: "kubejs:large_motor",
      pattern: ["ACC", "ABB", "ACC"],
      key: {
        A: "tfc:metal/sheet/black_steel",
        B: "tfc:metal/rod/steel",
        C: "immersiveengineering:wirecoil_copper",
      },
      id: "may:shaped/large_motor",
    },
    {
      output: "kubejs:high_speed_motor",
      pattern: [" D ", "ABC"],
      key: {
        A: "kubejs:metal/sheet/hastelloy",
        B: "firmalife:metal/rod/stainless_steel",
        C: "immersiveengineering:wirecoil_copper",
        D: "immersiveengineering:component_electronic",
      },
      id: "may:shaped/high_speed_motor",
    },
    {
      output: "kubejs:high_temperature_motor",
      pattern: ["ABC"],
      key: {
        A: "kubejs:metal/sheet/tungsten",
        B: "kubejs:metal/rod/cobalt",
        C: "immersiveengineering:wirecoil_electrum",
      },
      id: "may:shaped/high_temperature_motor",
    },
    {
      output: "farmersdelight:cutting_board",
      pattern: ["AB"],
      key: {
        A: "#c:handle/stick",
        B: "#tfc:lumber",
      },
      id: "may:shaped/cutting_board",
    },
    {
      output: "minecraft:honeycomb_block",
      pattern: ["AA", "AA"],
      key: {
        A: "#firmalife:bee_bait",
      },
      id: "may:shaped/honeycomb_block",
    },
    {
      output: "minecraft:honey_block",
      pattern: ["AA", "AA"],
      key: {
        A: "firmalife:food/raw_honey",
      },
      id: "may:shaped/honey_block",
    },
    {
      output: Item.of("minecraft:item_frame", 4),
      pattern: ["AAA", "ABA", "AAA"],
      key: {
        A: "#tfc:lumber",
        B: "#may:book_cover_material",
      },
      id: "may:shaped/item_frame",
    },
    {
      output: "minecraft:book",
      pattern: ["AA", "AB"],
      key: {
        A: "minecraft:paper",
        B: "#may:book_cover_material",
      },
      id: "may:shaped/book",
    },
    {
      output: "minecraft:scaffolding",
      pattern: ["ABA", "A A", "A A"],
      key: {
        A: "#tfc:bamboo",
        B: "farmersdelight:canvas",
      },
      id: "may:shaped/scaffolding",
    },
    {
      output: "minecraft:calcite",
      pattern: ["AA", "AA"],
      key: {
        A: "tfc:calcite",
      },
      id: "may:shaped/calcite",
    },
    {
      output: Item.of("tfc:fire_bricks", 4),
      pattern: ["ABA", "BAB", "ABA"],
      key: {
        A: "tfc:ceramic/fire_brick",
        B: "tfc:mortar",
      },
      id: "may:shaped/fire_bricks",
    },
    {
      output: "kubejs:metal/spindle/wrought_iron",
      pattern: ["A", "B"],
      key: {
        A: "kubejs:metal/spindle_head/wrought_iron",
        B: "#c:rods/wooden",
      },
      id: "may:shaped/spindle/wrought_iron",
    },
    {
      output: "kubejs:metal/spindle/bronze",
      pattern: ["A", "B"],
      key: {
        A: "kubejs:metal/spindle_head/bronze",
        B: "#c:rods/wooden",
      },
      id: "may:shaped/spindle/bronze",
    },
    {
      output: "kubejs:metal/spindle/copper",
      pattern: ["A", "B"],
      key: {
        A: "kubejs:metal/spindle_head/copper",
        B: "#c:rods/wooden",
      },
      id: "may:shaped/spindle/copper",
    },
    {
      output: "tfc:bloomery",
      pattern: ["A A", "A A", "A A"],
      key: {
        A: "tfc:metal/double_sheet/copper",
      },
      id: "may:shaped/bloomery",
    },
    {
      output: "immersiveengineering:hammer",
      pattern: ["A", "B"],
      key: {
        A: "tfc_ie_addon:tool_head/ie_hammer",
        B: "immersiveengineering:stick_treated",
      },
      id: "may:shaped/ie_hammer",
    },
    {
      output: "kubejs:metal/fishing_rod/osmirite",
      pattern: ["  A", " AC", "ABC"],
      key: {
        A: "immersiveengineering:stick_treated",
        B: "kubejs:metal/fish_hook/osmirite",
        C: "#c:strings",
      },
      id: "may:shaped/metal/fishing_rod/osmirite",
    },
    {
      output: "kubejs:metal/propick/osmirite",
      pattern: ["ABC", "EDE", "E E"],
      key: {
        A: "kubejs:metal/propick_head/osmirite",
        B: "kubejs:metal/prospector_hammer_head/osmirite",
        C: "kubejs:metal/prospector_drill_head/osmirite",
        D: "kubejs:metal/mineral_prospector_head/osmirite",
        E: "immersiveengineering:stick_treated",
      },
      id: "may:shaped/metal/propick/osmirite",
    },
    {
      output: "kubejs:metal/anvil/osmirite",
      pattern: ["AAA", " A ", "AAA"],
      key: {
        A: "kubejs:metal/double_ingot/osmirite",
      },
      id: "may:shaped/metal/anvil/osmirite",
    },
  ];

  [
    "pickaxe",
    "axe",
    "shovel",
    "hoe",
    "chisel",
    "hammer",
    "saw",
    "knife",
    "scythe",
    "javelin",
    "sword",
    "mace",
  ].forEach((tool) => {
    recipes.push({
      output: `kubejs:metal/${tool}/osmirite`,
      pattern: ["A", "B"],
      key: {
        A: `kubejs:metal/${tool}_head/osmirite`,
        B: "immersiveengineering:stick_treated",
      },
      id: `may:shaped/metal/${tool}/osmirite`,
    });
  });

  global.woodList.forEach((wood) => {
    recipes.push(
      {
        output: wood.splice(4, "wood/clutch/"),
        pattern: [" C ", "BAB"],
        key: {
          A: wood.splice(4, "wood/encased_axle/"),
          B: "kubejs:wooden_gear",
          C: "tfc:glue",
        },
        id: "may:shaped/clutch/" + wood.slice(4),
      },
      {
        output: wood.splice(4, "wood/gear_box/"),
        pattern: ["CB ", "BAB", " B "],
        key: {
          A: wood.splice(4, "wood/encased_axle/"),
          B: "kubejs:wooden_gear",
          C: "tfc:glue",
        },
        id: "may:shaped/gear_box/" + wood.slice(4),
      }
    );
  });

  recipes.forEach((recipe) => {
    event.shaped(recipe.output, recipe.pattern, recipe.key).id(recipe.id);
  });
});
