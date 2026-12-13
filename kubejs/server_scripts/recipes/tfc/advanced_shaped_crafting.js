ServerEvents.recipes((event) => {
  let recipes = [
    {
      pattern: ["AAA", "ABA", "AAA"],
      key: {
        A: { tag: "c:rods/aluminum" },
        B: { tag: "c:tools/hammer" },
      },
      input_column: 2,
      remainder: { modifiers: [{ type: "tfc:damage_crafting_remainder" }] },
      result: { id: "kubejs:super_light_frame" },
      id: "may:advanced_shaped/super_light_frame",
    },
    {
      pattern: ["AAA", "ABA", "AAA"],
      key: {
        A: { tag: "c:rods/steel" },
        B: { tag: "c:tools/hammer" },
      },
      input_column: 2,
      remainder: { modifiers: [{ type: "tfc:damage_crafting_remainder" }] },
      result: { id: "kubejs:light_frame" },
      id: "may:advanced_shaped/light_frame",
    },
    {
      pattern: ["AAA", "ABA", "AAA"],
      key: {
        A: { tag: "c:rods/black_steel" },
        B: { tag: "c:tools/hammer" },
      },
      input_column: 2,
      remainder: { modifiers: [{ type: "tfc:damage_crafting_remainder" }] },
      result: { id: "kubejs:heavy_frame" },
      id: "may:advanced_shaped/heavy_frame",
    },
    {
      pattern: ["AAA", "ABA", "AAA"],
      key: {
        A: { tag: "c:rods/tungsten" },
        B: { tag: "c:tools/hammer" },
      },
      input_column: 2,
      remainder: { modifiers: [{ type: "tfc:damage_crafting_remainder" }] },
      result: { id: "kubejs:super_heavy_frame" },
      id: "may:advanced_shaped/super_heavy_frame",
    },
    {
      pattern: ["AAA", "ABA", "AAA"],
      key: {
        A: { tag: "c:rods/hastelloy" },
        B: { tag: "c:tools/hammer" },
      },
      input_column: 2,
      remainder: { modifiers: [{ type: "tfc:damage_crafting_remainder" }] },
      result: { id: "kubejs:inert_frame" },
      id: "may:advanced_shaped/inert_frame",
    },
    {
      pattern: ["AAA", "ABA", "AAA"],
      key: {
        A: { tag: "c:rods/stainless_steel" },
        B: { tag: "c:tools/hammer" },
      },
      input_column: 2,
      remainder: { modifiers: [{ type: "tfc:damage_crafting_remainder" }] },
      result: { id: "kubejs:sturdy_frame" },
      id: "may:advanced_shaped/sturdy_frame",
    },
  ];

  recipes.forEach((recipe) => {
    recipe.type = "tfc:advanced_shaped_crafting";
    event.custom(recipe).id(recipe.id);
  });
});
