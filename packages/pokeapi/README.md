# @corsair-dev/pokeapi

Look up Pokémon, moves, abilities, items, types, locations and evolutions from every main series game.

## Install

```bash
pnpm add @corsair-dev/pokeapi
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `abilities.get` | `pokeapi.api.abilities.get` | `read` | Read an ability: effect text, changes between games and every Pokémon that can have it. |
| `abilities.list` | `pokeapi.api.abilities.list` | `read` | List all abilities by name, page by page. |
| `berries.get` | `pokeapi.api.berries.get` | `read` | Read a berry: growth time, harvest, size, smoothness, flavors, firmness and Natural Gift power. growth_time is in hours for each growth stage, and size in millimetres. |
| `berries.list` | `pokeapi.api.berries.list` | `read` | List all berries by name, page by page. |
| `berryFirmnesses.get` | `pokeapi.api.berryFirmnesses.get` | `read` | Read a berry firmness: the berries with it. |
| `berryFirmnesses.list` | `pokeapi.api.berryFirmnesses.list` | `read` | List all berry firmnesses by name, page by page. |
| `berryFlavors.get` | `pokeapi.api.berryFlavors.get` | `read` | Read a berry flavor: the berries with it and their potency. |
| `berryFlavors.list` | `pokeapi.api.berryFlavors.list` | `read` | List all berry flavors by name, page by page. |
| `characteristics.get` | `pokeapi.api.characteristics.get` | `read` | Read a characteristic: the stat it belongs to, its possible values and its text. |
| `characteristics.list` | `pokeapi.api.characteristics.list` | `read` | List all characteristics as links. The number at the end of each link is the ID to read. |
| `colors.get` | `pokeapi.api.colors.get` | `read` | Read a Pokédex color: the species with it. |
| `colors.list` | `pokeapi.api.colors.list` | `read` | List all Pokédex colors by name, page by page. |
| `contestEffects.get` | `pokeapi.api.contestEffects.get` | `read` | Read a contest effect: appeal and jam values with the effect text. |
| `contestEffects.list` | `pokeapi.api.contestEffects.list` | `read` | List all contest effects as links. The number at the end of each link is the ID to read. |
| `contestTypes.get` | `pokeapi.api.contestTypes.get` | `read` | Read a contest type: its berry flavor and names. |
| `contestTypes.list` | `pokeapi.api.contestTypes.list` | `read` | List all contest types by name, page by page. |
| `currencies.get` | `pokeapi.api.currencies.get` | `read` | Read a currency: its names. |
| `currencies.list` | `pokeapi.api.currencies.list` | `read` | List all currencies by name, page by page. |
| `eggGroups.get` | `pokeapi.api.eggGroups.get` | `read` | Read an egg group: the species in it. |
| `eggGroups.list` | `pokeapi.api.eggGroups.list` | `read` | List all egg groups by name, page by page. |
| `encounterConditions.get` | `pokeapi.api.encounterConditions.get` | `read` | Read an encounter condition: its possible values. |
| `encounterConditions.list` | `pokeapi.api.encounterConditions.list` | `read` | List all encounter conditions by name, page by page. |
| `encounterConditionValues.get` | `pokeapi.api.encounterConditionValues.get` | `read` | Read an encounter condition value: the condition it belongs to. |
| `encounterConditionValues.list` | `pokeapi.api.encounterConditionValues.list` | `read` | List all encounter condition values by name, page by page. |
| `encounterMethods.get` | `pokeapi.api.encounterMethods.get` | `read` | Read an encounter method: its order and names. |
| `encounterMethods.list` | `pokeapi.api.encounterMethods.list` | `read` | List all encounter methods by name, page by page. |
| `evolutionChains.get` | `pokeapi.api.evolutionChains.get` | `read` | Read an evolution chain: the whole evolution tree with the level, item, trade or other condition of every step. percentage_chance is in percent. |
| `evolutionChains.list` | `pokeapi.api.evolutionChains.list` | `read` | List all evolution chains as links. The number at the end of each link is the ID to read. |
| `evolutionTriggers.get` | `pokeapi.api.evolutionTriggers.get` | `read` | Read an evolution trigger: the species that evolve through it. |
| `evolutionTriggers.list` | `pokeapi.api.evolutionTriggers.list` | `read` | List all evolution triggers by name, page by page. |
| `evolutionVariables.get` | `pokeapi.api.evolutionVariables.get` | `read` | Read an evolution variable: its name and use. |
| `evolutionVariables.list` | `pokeapi.api.evolutionVariables.list` | `read` | List all evolution variables by name, page by page. |
| `forms.get` | `pokeapi.api.forms.get` | `read` | Read a Pokémon form: types, sprites and whether it is a Mega or battle-only form. |
| `forms.list` | `pokeapi.api.forms.list` | `read` | List all Pokémon forms by name, page by page. |
| `genders.get` | `pokeapi.api.genders.get` | `read` | Read a gender: the species that can have it, with their rate, and those that need it to evolve. rate is the chance of being female in eighths, and -1 means no gender. |
| `genders.list` | `pokeapi.api.genders.list` | `read` | List all genders by name, page by page. |
| `generations.get` | `pokeapi.api.generations.get` | `read` | Read a generation: the species, moves, types, abilities, version groups and main region it added. |
| `generations.list` | `pokeapi.api.generations.list` | `read` | List all generations by name, page by page. |
| `growthRates.get` | `pokeapi.api.growthRates.get` | `read` | Read a growth rate: its formula, the experience for each level and its species. experience is in points. |
| `growthRates.list` | `pokeapi.api.growthRates.list` | `read` | List all growth rates by name, page by page. |
| `habitats.get` | `pokeapi.api.habitats.get` | `read` | Read a habitat: the species in it. |
| `habitats.list` | `pokeapi.api.habitats.list` | `read` | List all habitats by name, page by page. |
| `itemAttributes.get` | `pokeapi.api.itemAttributes.get` | `read` | Read an item attribute: its items and description. |
| `itemAttributes.list` | `pokeapi.api.itemAttributes.list` | `read` | List all item attributes by name, page by page. |
| `itemCategories.get` | `pokeapi.api.itemCategories.get` | `read` | Read an item category: its items and bag pocket. |
| `itemCategories.list` | `pokeapi.api.itemCategories.list` | `read` | List all item categories by name, page by page. |
| `itemFlingEffects.get` | `pokeapi.api.itemFlingEffects.get` | `read` | Read an item fling effect: its text and items. |
| `itemFlingEffects.list` | `pokeapi.api.itemFlingEffects.list` | `read` | List all item fling effects by name, page by page. |
| `itemPockets.get` | `pokeapi.api.itemPockets.get` | `read` | Read an item pocket: its item categories. |
| `itemPockets.list` | `pokeapi.api.itemPockets.list` | `read` | List all item pockets by name, page by page. |
| `items.get` | `pokeapi.api.items.get` | `read` | Read an item: prices, category, effect text, fling power, sprite and the wild Pokémon that hold it. prices has purchase_price and sell_price for each game, in the currency it names. A price is null when the item cannot be bought or sold there. |
| `items.list` | `pokeapi.api.items.list` | `read` | List all items by name, page by page. |
| `languages.get` | `pokeapi.api.languages.get` | `read` | Read a language: its ISO codes and names. |
| `languages.list` | `pokeapi.api.languages.list` | `read` | List all languages by name, page by page. |
| `locationAreas.get` | `pokeapi.api.locationAreas.get` | `read` | Read a location area: the wild Pokémon found there, with level ranges, chance, method and game version. chance and max_chance are in percent. |
| `locationAreas.list` | `pokeapi.api.locationAreas.list` | `read` | List all location areas by name, page by page. |
| `locations.get` | `pokeapi.api.locations.get` | `read` | Read a location: its region, areas and game indices. |
| `locations.list` | `pokeapi.api.locations.list` | `read` | List all locations by name, page by page. |
| `machines.get` | `pokeapi.api.machines.get` | `read` | Read a machine: the move it teaches, its item and version group. |
| `machines.list` | `pokeapi.api.machines.list` | `read` | List all machines as links. The number at the end of each link is the ID to read. |
| `meta.get` | `pokeapi.api.meta.get` | `read` | Read which build of the data is live and when it was deployed. |
| `moveAilments.get` | `pokeapi.api.moveAilments.get` | `read` | Read a move ailment: the moves that cause it. |
| `moveAilments.list` | `pokeapi.api.moveAilments.list` | `read` | List all move ailments by name, page by page. |
| `moveBattleStyles.get` | `pokeapi.api.moveBattleStyles.get` | `read` | Read a move battle style: its names. |
| `moveBattleStyles.list` | `pokeapi.api.moveBattleStyles.list` | `read` | List all move battle styles by name, page by page. |
| `moveCategories.get` | `pokeapi.api.moveCategories.get` | `read` | Read a move category: its moves and description. |
| `moveCategories.list` | `pokeapi.api.moveCategories.list` | `read` | List all move categories by name, page by page. |
| `moveDamageClasses.get` | `pokeapi.api.moveDamageClasses.get` | `read` | Read a move damage class: its moves and description. |
| `moveDamageClasses.list` | `pokeapi.api.moveDamageClasses.list` | `read` | List all move damage classes by name, page by page. |
| `moveLearnMethods.get` | `pokeapi.api.moveLearnMethods.get` | `read` | Read a move learn method: its description and version groups. |
| `moveLearnMethods.list` | `pokeapi.api.moveLearnMethods.list` | `read` | List all move learn methods by name, page by page. |
| `moves.get` | `pokeapi.api.moves.get` | `read` | Read a move: power, accuracy, PP, priority, type, damage class, effect text, machines and every Pokémon that learns it. accuracy, effect_chance, drain, healing and the chances in meta are in percent, and a negative drain is recoil. accuracy null means that the move does not check it. |
| `moves.list` | `pokeapi.api.moves.list` | `read` | List all moves by name, page by page. |
| `moveTargets.get` | `pokeapi.api.moveTargets.get` | `read` | Read a move target: its moves and description. |
| `moveTargets.list` | `pokeapi.api.moveTargets.list` | `read` | List all move targets by name, page by page. |
| `natures.get` | `pokeapi.api.natures.get` | `read` | Read a nature: the stats it raises and lowers, liked and disliked flavors. |
| `natures.list` | `pokeapi.api.natures.list` | `read` | List all natures by name, page by page. |
| `palParkAreas.get` | `pokeapi.api.palParkAreas.get` | `read` | Read a Pal Park area: its Pokémon with score and rate. |
| `palParkAreas.list` | `pokeapi.api.palParkAreas.list` | `read` | List all Pal Park areas by name, page by page. |
| `pokeathlonStats.get` | `pokeapi.api.pokeathlonStats.get` | `read` | Read a Pokéathlon stat: the natures that change it. |
| `pokeathlonStats.list` | `pokeapi.api.pokeathlonStats.list` | `read` | List all Pokéathlon stats by name, page by page. |
| `pokedexes.get` | `pokeapi.api.pokedexes.get` | `read` | Read a Pokédex: its Pokémon in Pokédex number order. |
| `pokedexes.list` | `pokeapi.api.pokedexes.list` | `read` | List all Pokédexes by name, page by page. |
| `pokemon.encounters` | `pokeapi.api.pokemon.encounters` | `read` | List where a Pokémon is found in the wild, with game version, method, level range and chance in percent. An empty list means that no wild encounter is recorded for this form. Another form, or an earlier stage that evolves into it, can have some. |
| `pokemon.get` | `pokeapi.api.pokemon.get` | `read` | Read a Pokémon: types, abilities, base stats, height, weight, moves with the level or method that teaches them, held items, cries and sprite image links. height is in decimetres and weight in hectograms, so divide both by 10 for metres and kilograms. A Pokémon whose forms differ is only found with its form, such as deoxys-normal: species.get lists them as varieties. |
| `pokemon.list` | `pokeapi.api.pokemon.list` | `read` | List all Pokémon by name, page by page. |
| `regions.get` | `pokeapi.api.regions.get` | `read` | Read a region: its locations, Pokédexes, generation and version groups. |
| `regions.list` | `pokeapi.api.regions.list` | `read` | List all regions by name, page by page. |
| `shapes.get` | `pokeapi.api.shapes.get` | `read` | Read a body shape: the species with it. |
| `shapes.list` | `pokeapi.api.shapes.list` | `read` | List all body shapes by name, page by page. |
| `species.get` | `pokeapi.api.species.get` | `read` | Read a Pokémon species: Pokédex texts, genera, evolution chain link, egg groups, catch rate, growth rate, habitat, legendary flags and varieties. gender_rate is the chance of being female in eighths, so 4 is half, and -1 means no gender. capture_rate goes up to 255, and higher is easier to catch. hatch_counter is in egg cycles, about 128 to 257 steps each. |
| `species.list` | `pokeapi.api.species.list` | `read` | List all Pokémon species by name, page by page. |
| `stats.get` | `pokeapi.api.stats.get` | `read` | Read a stat: the moves and natures that change it. |
| `stats.list` | `pokeapi.api.stats.list` | `read` | List all stats by name, page by page. |
| `superContestEffects.get` | `pokeapi.api.superContestEffects.get` | `read` | Read a super contest effect: its appeal value, text and moves. |
| `superContestEffects.list` | `pokeapi.api.superContestEffects.list` | `read` | List all super contest effects as links. The number at the end of each link is the ID to read. |
| `types.get` | `pokeapi.api.types.get` | `read` | Read a type: damage relations (double, half and no damage, both ways), its Pokémon and its moves. |
| `types.list` | `pokeapi.api.types.list` | `read` | List all types by name, page by page. |
| `versionGroups.get` | `pokeapi.api.versionGroups.get` | `read` | Read a version group: its versions, regions, Pokédexes and the ways Pokémon learn moves in it. |
| `versionGroups.list` | `pokeapi.api.versionGroups.list` | `read` | List all version groups by name, page by page. |
| `versions.get` | `pokeapi.api.versions.get` | `read` | Read a version: its name in each language and its version group. |
| `versions.list` | `pokeapi.api.versions.list` | `read` | List all versions by name, page by page. |

## Auth

Public access. No credentials are required.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/pokeapi

## License

Apache-2.0
