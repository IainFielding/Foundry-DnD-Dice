/**
 * The sets that leave something, by set, and what. Sizes and distances are measured against the size of the die.
 *
 * - `kind`     "powder" is soft and grainy, "ember" burns out, "slime" is wet, "ring" spreads out, and "icon" is one of `icons`
 * - `colours`  each mark is somewhere between the two
 * - `size`     how wide each mark is, and `every`, how far apart they are
 * - `life`     how many seconds each lasts
 * - `strong`   how solid it is, up to 1
 * - `spread`   how far to the side it can land
 * - `walk`     that they're footprints: left, then right, facing the way it's going
 * - `grow`     how much bigger it gets
 * - `glow`     how much of its light spills out
 * - `dull`     that slime has no spots of wet shine on it
 * - `kinds`    what's different for each of the set's kinds, by number, such as { 1: { colours: [...] } }, or null for none
 * - `also`     something else now and then, with how often
 * - `off`      that it only leaves one if a player turns it on
 */
export const TRAILS = {
  manythings: { kind: "icon", icons: ["card-random", "card-joker"], colours: ["f6ead0", "f0c860"], size: 0.85, every: 1.1, life: 6, strong: 1, spread: 0.35 },
  hoard: { kind: "icon", icons: ["two-coins"], colours: ["e8a828", "ffe078"], size: 0.7, every: 1.0, life: 6, strong: 1, spread: 0.45, off: true },
  cauldron: { kind: "slime", colours: ["4c9c14", "a8f030"], size: 1.0, every: 0.32, life: 4.5, strong: 0.85, spread: 0.2, glow: 0.12, dull: true }
};
