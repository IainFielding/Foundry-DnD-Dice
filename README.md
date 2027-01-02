# Sogrom's D&D Dice

<img src="assets/cover.webp" alt="Some of the dice">

Roll with dice from the rulebooks of Dungeons & Dragons in Foundry VTT. There are 15 sets for [Dice So Nice](https://foundryvtt.com/packages/dice-so-nice): one series each for the Player's Handbook, the Dungeon Master's Guide, the Monster Manual, Tasha's Cauldron of Everything and Heroes of the Borderlands. They all move while they're on the table, 4 glow, and 3 can leave a trail as they roll.

> **For personal use only.** You're welcome to install the module and roll its dice in your own games. Please don't copy, reuse, share or republish any of it. Only Foundry Gaming, which makes Foundry VTT, may distribute it. This isn't an open source project, and contributions aren't accepted. See the [LICENSE](LICENSE).

[The dice](#the-dice) · [Installing](#installing) · [Choosing your dice](#choosing-your-dice) · [Settings](#settings) · [Coins](#coins) · [Hidden rolls](#hidden-rolls) · [Sogrom's other dice](#sogroms-other-dice)

## The dice

Every set has a d2, d4, d6, d8, d10, d12, d20, d100, a Fate die (`/roll 1df`) and a coin. These are the d20s, as they look in Foundry. Sets marked 🔆 also glow, and sets marked 🐾 can leave a trail.

[Player's Handbook](#players-handbook) · [Dungeon Master's Guide](#dungeon-masters-guide) · [Monster Manual](#monster-manual) · [Tasha's Cauldron of Everything](#tashas-cauldron-of-everything) · [Heroes of the Borderlands](#heroes-of-the-borderlands)

### Player's Handbook

<table>
  <tr>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/arcane.webp" width="190" alt="Arcane Magic d20"><br>
      <b>Arcane Magic 🔆</b><br>Circles of power, turning deep inside
    </td>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/primal.webp" width="190" alt="Primal Magic d20"><br>
      <b>Primal Magic</b><br>Oak leaves falling through a forest
    </td>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/divine.webp" width="190" alt="Divine Magic d20"><br>
      <b>Divine Magic 🔆</b><br>Slow rays of holy light
    </td>
  </tr>
</table>

### Dungeon Master's Guide

<table>
  <tr>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/greyhawk.webp" width="190" alt="Greyhawk d20"><br>
      <b>Greyhawk</b><br>The Flanaess hex map, under passing clouds
    </td>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/greatwheel.webp" width="190" alt="The Great Wheel d20"><br>
      <b>The Great Wheel</b><br>The rings of planes, turning round the Outlands
    </td>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/manythings.webp" width="190" alt="Deck of Many Things d20"><br>
      <b>Deck of Many Things 🐾</b><br>Cards tumbling over and over
    </td>
  </tr>
</table>

### Monster Manual

<table>
  <tr>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/lairactions.webp" width="190" alt="Lair Actions d20"><br>
      <b>Lair Actions 🔆</b><br>The floor breaks open, on initiative count 20
    </td>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/hoard.webp" width="190" alt="Treasure Hoard d20"><br>
      <b>Treasure Hoard 🐾</b><br>Coins and gems, sliding down the pile
    </td>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/bestiary.webp" width="190" alt="The Bestiary d20"><br>
      <b>The Bestiary</b><br>Monsters inked onto the page, one after another
    </td>
  </tr>
</table>

### Tasha's Cauldron of Everything

<table>
  <tr>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/cauldron.webp" width="190" alt="Bubbling Cauldron d20"><br>
      <b>Bubbling Cauldron 🔆 🐾</b><br>A rolling boil of bubbles
    </td>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/laughter.webp" width="190" alt="Hideous Laughter d20"><br>
      <b>Hideous Laughter</b><br>Laughter that gets louder
    </td>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/tattoos.webp" width="190" alt="Spellwrought Tattoos d20"><br>
      <b>Spellwrought Tattoos</b><br>Magic running through the ink
    </td>
  </tr>
</table>

### Heroes of the Borderlands

<table>
  <tr>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/keep.webp" width="190" alt="Keep on the Borderlands d20"><br>
      <b>Keep on the Borderlands</b><br>Castle walls by torchlight
    </td>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/chaoscaves.webp" width="190" alt="Caves of Chaos d20"><br>
      <b>Caves of Chaos</b><br>Something grins as the torch goes past
    </td>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/borderwilds.webp" width="190" alt="The Wilderness d20"><br>
      <b>The Wilderness</b><br>Pines in the morning mist
    </td>
  </tr>
</table>

## Installing

You need Foundry VTT v14 and Dice So Nice 7.0.0 or later. You don't need the books or modules the dice are named after.

1. On Foundry's setup screen, open **Add-on Modules** and choose **Install Module**.
2. Paste this into **Manifest URL**, and choose **Install**:

   ```
   https://github.com/IainFielding/Foundry-DnD-Dice/releases/latest/download/module.json
   ```

3. Turn on **Sogrom's D&D Dice** and **Dice So Nice** in your world.

It's about 30 MB. To update, choose **Update** beside the module on the setup screen.

> **If you use the Beholder, Gelatinous Cube or Mimic,** they're in [Sogrom's D&D Dice - Monsters](https://github.com/IainFielding/Foundry-DnD-Dice-Monsters) now. Install it, and players don't need to pick their dice again.

> **If you had version 1.2.1 or earlier,** every set was in this module. Most have modules of their own now: see [Sogrom's other dice](#sogroms-other-dice). Install the ones you use, and players don't need to pick their dice again.

## Choosing your dice

Open Dice So Nice's settings and pick a set under **D&D: Core Books**. Each player picks their own, for all their dice or for each type.

## Settings

These are in Dice So Nice's settings: choose the cog beside your dice pack. Each set has its own, and everyone sees what you pick. Only **Animated dice** starts turned on, so the rest are yours to turn on if you'd like them.

- **Animated dice:** turn it off to have a set's dice stay still.
- **The highest side:** to have the D&D dragon ampersand in place of the highest number, such as the 20 on a d20, use **Highest side**. The d4 and the coin stay as they are. It's only in D&D worlds, as the ampersand comes from the D&D system.
- **Trails:** sets marked 🐾 can leave a trail as they roll. It starts turned off. To turn it on for a set, use **Trail on the table**.
- **Reacting to the roll:** every set can react when a die rolls its highest number, or its lowest. Sets marked 🔆 shine brighter, or dim. On the others a bright gleam crosses the die, or its colour drains away. It starts turned off. To turn it on for a set, use **React to the highest and lowest numbers**. Coins, d2s, d4s and hidden rolls never react, and nor do any dice while **Animated dice** is off.
- **Seeing them for longer:** Dice So Nice clears dice away two seconds after they land. To give them longer, raise **Millisecs Before Hiding** or turn off **Automatically Hide** in its settings.
- **Seeing the glow:** turn on **Realistic lighting** and **Glowing lights** in Dice So Nice's settings.

If dice slow your computer down, turn down the shadows and the other graphics in Dice So Nice's settings.

## Coins

Flip a coin with `/roll 1dc`. It's gold in every set, with the set's own emblem engraved on heads and Foundry's logo on tails. A d2 is a coin with numbers, in the set's own look.

## Hidden rolls

Each set has its own ghost dice, with "?" on every side, so a hidden roll doesn't give its result away. They don't move, glow or leave a trail. Turn on **Show Ghost dice for hidden rolls** in Dice So Nice's settings.

## Sogrom's other dice

They all work together, and none of the sets are the same:

- [Sogrom's D&D Dice - Forgotten Realms](https://github.com/IainFielding/Foundry-DnD-Dice-Forgotten-Realms) has 39 sets, for Faerûn and its adventures
- [Sogrom's D&D Dice - Eberron](https://github.com/IainFielding/Foundry-DnD-Dice-Eberron) has 9 sets, for Eberron
- [Sogrom's D&D Dice - Other Worlds](https://github.com/IainFielding/Foundry-DnD-Dice-Other-Worlds) has 18 sets, for Ravenloft, Theros, the Feywild and beyond
- [Sogrom's D&D Dice - World of Warcraft](https://github.com/IainFielding/Foundry-DnD-Dice-World-of-Warcraft) has 12 sets, for World of Warcraft
- [Sogrom's D&D Dice - Classes](https://github.com/IainFielding/Foundry-DnD-Dice-Classes) has 13 sets, for the classes
- [Sogrom's D&D Dice - Dragons](https://github.com/IainFielding/Foundry-DnD-Dice-Dragons) has 15 sets, for chromatic, metallic and gem dragons
- [Sogrom's D&D Dice - Species](https://github.com/IainFielding/Foundry-DnD-Dice-Species) has 31 sets, for the species, from the Aasimar to the Worgen
- [Sogrom's D&D Dice - Monsters](https://github.com/IainFielding/Foundry-DnD-Dice-Monsters) has 17 sets, for monsters, from the Beholder to the Tarrasque
- [Sogrom's D&D Dice - Damage Types](https://github.com/IainFielding/Foundry-DnD-Dice-Damage-Types) has 13 sets, one for each type of damage
- [Sogrom's D&D Dice - Legends & Villains](https://github.com/IainFielding/Foundry-DnD-Dice-Legends-Villains) has 24 sets, for famous heroes and villains

## Credits

Most of the symbols are from [game-icons.net](https://game-icons.net), by its contributors, under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). This module isn't affiliated with or endorsed by Wizards of the Coast. See [LICENSE](LICENSE).

What's new is on the [releases page](https://github.com/IainFielding/Foundry-DnD-Dice/releases).
