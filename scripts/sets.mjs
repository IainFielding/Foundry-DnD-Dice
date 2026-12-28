/** Which sets this module has. What the rest of the code needs to know about them is in scripts/looks. */

export const MODULE_ID = "sogrom-dnd-dice";

/** The sets, by the series they're from. Each is a folder under `assets/dice`. */
export const GROUPS = {
  PlayersHandbook: ["arcane", "primal", "divine"],
  DungeonMastersGuide: ["greyhawk", "greatwheel", "manythings"],
  MonsterManual: ["lairactions", "hoard", "bestiary"],
  TashasCauldron: ["cauldron", "laughter", "tattoos"],
  HeroesOfTheBorderlands: ["keep", "chaoscaves", "borderwilds"]
};
