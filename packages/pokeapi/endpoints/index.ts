import { z } from 'zod';
import { segment } from '../client';
import { operation } from './operation';
import {
	Ability,
	Berry,
	BerryFirmness,
	BerryFlavor,
	Characteristic,
	ContestEffect,
	ContestType,
	Currency,
	EggGroup,
	EncounterCondition,
	EncounterConditionValue,
	EncounterMethod,
	EvolutionChain,
	EvolutionVariable,
	Gender,
	Generation,
	GrowthRate,
	Item,
	ItemAttribute,
	ItemCategory,
	ItemFlingEffect,
	ItemPocket,
	Language,
	Location,
	LocationArea,
	Machine,
	Move,
	MoveDamageClass,
	MoveLearnMethod,
	MoveMetaAilment,
	MoveMetaCategory,
	Nature,
	named,
	numbered,
	PalParkArea,
	PokeapiMetaResponse,
	PokeathlonStat,
	Pokedex,
	Pokemon,
	PokemonEncounterResponse,
	PokemonForm,
	PokemonShape,
	PokemonSpecies,
	Region,
	Stat,
	SuperContestEffect,
	Type,
	Version,
	VersionGroup,
} from './schemas';

// Every group takes the same inputs, so they are written once.
const count = z.number().int().nonnegative();
const idNumber = z.number().int().positive();
// Some names have two hyphens in a row, such as breakneck-blitz--physical.
const text = z
	.string()
	.regex(/^[a-z0-9]+(?:-+[a-z0-9]+)*$/, 'use lower case with hyphens');
const name = z.union([idNumber, text]);
// The IDs of these two groups start at -1 (unknown) and 0 (damage).
const ailmentName = z.union([z.number().int().min(-1), text]);
const categoryName = z.union([z.number().int().min(0), text]);

const operations = {
	'pokemon.list': operation(
		'List all Pokémon by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/pokemon/', query }),
	),
	'pokemon.get': operation(
		'Read a Pokémon: types, abilities, base stats, height, weight, moves with the level or method that teaches them, held items, cries and sprite image links. height is in decimetres and weight in hectograms, so divide both by 10 for metres and kilograms. A Pokémon whose forms differ is only found with its form, such as deoxys-normal: species.get lists them as varieties.',
		z.strictObject({
			id: name.describe(
				'Name in lower case with hyphens, such as pikachu, or the ID number.',
			),
		}),
		Pokemon,
		({ id }) => ({ path: `/api/v2/pokemon/${segment(id)}/` }),
	),
	'pokemon.encounters': operation(
		'List where a Pokémon is found in the wild, with game version, method, level range and chance in percent. An empty list means that no wild encounter is recorded for this form. Another form, or an earlier stage that evolves into it, can have some.',
		z.strictObject({
			id: name.describe(
				'Name in lower case with hyphens, such as pikachu, or the ID number.',
			),
		}),
		PokemonEncounterResponse.array(),
		({ id }) => ({ path: `/api/v2/pokemon/${segment(id)}/encounters` }),
	),
	'species.list': operation(
		'List all Pokémon species by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/pokemon-species/', query }),
	),
	'species.get': operation(
		'Read a Pokémon species: Pokédex texts, genera, evolution chain link, egg groups, catch rate, growth rate, habitat, legendary flags and varieties. gender_rate is the chance of being female in eighths, so 4 is half, and -1 means no gender. capture_rate goes up to 255, and higher is easier to catch. hatch_counter is in egg cycles, about 128 to 257 steps each.',
		z.strictObject({
			id: name.describe(
				'Name in lower case with hyphens, such as eevee, or the ID number.',
			),
		}),
		PokemonSpecies,
		({ id }) => ({ path: `/api/v2/pokemon-species/${segment(id)}/` }),
	),
	'forms.list': operation(
		'List all Pokémon forms by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/pokemon-form/', query }),
	),
	'forms.get': operation(
		'Read a Pokémon form: types, sprites and whether it is a Mega or battle-only form.',
		z.strictObject({
			id: name.describe(
				'Name in lower case with hyphens, such as pikachu-original-cap, or the ID number.',
			),
		}),
		PokemonForm,
		({ id }) => ({ path: `/api/v2/pokemon-form/${segment(id)}/` }),
	),
	'abilities.list': operation(
		'List all abilities by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/ability/', query }),
	),
	'abilities.get': operation(
		'Read an ability: effect text, changes between games and every Pokémon that can have it.',
		z.strictObject({
			id: name.describe(
				'Name in lower case with hyphens, such as static, or the ID number.',
			),
		}),
		Ability,
		({ id }) => ({ path: `/api/v2/ability/${segment(id)}/` }),
	),
	'moves.list': operation(
		'List all moves by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/move/', query }),
	),
	'moves.get': operation(
		'Read a move: power, accuracy, PP, priority, type, damage class, effect text, machines and every Pokémon that learns it. accuracy, effect_chance, drain, healing and the chances in meta are in percent, and a negative drain is recoil. accuracy null means that the move does not check it.',
		z.strictObject({
			id: name.describe(
				'Name in lower case with hyphens, such as thunderbolt, or the ID number.',
			),
		}),
		Move,
		({ id }) => ({ path: `/api/v2/move/${segment(id)}/` }),
	),
	'types.list': operation(
		'List all types by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/type/', query }),
	),
	'types.get': operation(
		'Read a type: damage relations (double, half and no damage, both ways), its Pokémon and its moves.',
		z.strictObject({
			id: name.describe(
				'Name in lower case with hyphens, such as electric, or the ID number.',
			),
		}),
		Type,
		({ id }) => ({ path: `/api/v2/type/${segment(id)}/` }),
	),
	'items.list': operation(
		'List all items by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/item/', query }),
	),
	'items.get': operation(
		'Read an item: prices, category, effect text, fling power, sprite and the wild Pokémon that hold it. prices has purchase_price and sell_price for each game, in the currency it names. A price is null when the item cannot be bought or sold there.',
		z.strictObject({
			id: name.describe(
				'Name in lower case with hyphens, such as master-ball, or the ID number.',
			),
		}),
		Item,
		({ id }) => ({ path: `/api/v2/item/${segment(id)}/` }),
	),
	'evolutionChains.list': operation(
		'List all evolution chains as links. The number at the end of each link is the ID to read.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		numbered,
		(query) => ({ path: '/api/v2/evolution-chain/', query }),
	),
	'evolutionChains.get': operation(
		'Read an evolution chain: the whole evolution tree with the level, item, trade or other condition of every step. percentage_chance is in percent.',
		z.strictObject({
			id: idNumber.describe('ID of the evolution chain, a number.'),
		}),
		EvolutionChain,
		({ id }) => ({ path: `/api/v2/evolution-chain/${segment(id)}/` }),
	),
	'locations.list': operation(
		'List all locations by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/location/', query }),
	),
	'locations.get': operation(
		'Read a location: its region, areas and game indices.',
		z.strictObject({
			id: name.describe(
				'Name in lower case with hyphens, such as mt-coronet, or the ID number.',
			),
		}),
		Location,
		({ id }) => ({ path: `/api/v2/location/${segment(id)}/` }),
	),
	'locationAreas.list': operation(
		'List all location areas by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/location-area/', query }),
	),
	'locationAreas.get': operation(
		'Read a location area: the wild Pokémon found there, with level ranges, chance, method and game version. chance and max_chance are in percent.',
		z.strictObject({
			id: name.describe(
				'Name in lower case with hyphens, such as trophy-garden-area, or the ID number.',
			),
		}),
		LocationArea,
		({ id }) => ({ path: `/api/v2/location-area/${segment(id)}/` }),
	),
	'regions.list': operation(
		'List all regions by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/region/', query }),
	),
	'regions.get': operation(
		'Read a region: its locations, Pokédexes, generation and version groups.',
		z.strictObject({
			id: name.describe(
				'Name in lower case with hyphens, such as kanto, or the ID number.',
			),
		}),
		Region,
		({ id }) => ({ path: `/api/v2/region/${segment(id)}/` }),
	),
	'pokedexes.list': operation(
		'List all Pokédexes by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/pokedex/', query }),
	),
	'pokedexes.get': operation(
		'Read a Pokédex: its Pokémon in Pokédex number order.',
		z.strictObject({
			id: name.describe(
				'Name in lower case with hyphens, such as kanto, or the ID number.',
			),
		}),
		Pokedex,
		({ id }) => ({ path: `/api/v2/pokedex/${segment(id)}/` }),
	),
	'versions.list': operation(
		'List all versions by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/version/', query }),
	),
	'versions.get': operation(
		'Read a version: its name in each language and its version group.',
		z.strictObject({
			id: name.describe(
				'Name in lower case with hyphens, such as red, or the ID number.',
			),
		}),
		Version,
		({ id }) => ({ path: `/api/v2/version/${segment(id)}/` }),
	),
	'versionGroups.list': operation(
		'List all version groups by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/version-group/', query }),
	),
	'versionGroups.get': operation(
		'Read a version group: its versions, regions, Pokédexes and the ways Pokémon learn moves in it.',
		z.strictObject({
			id: name.describe(
				'Name in lower case with hyphens, such as red-blue, or the ID number.',
			),
		}),
		VersionGroup,
		({ id }) => ({ path: `/api/v2/version-group/${segment(id)}/` }),
	),
	'generations.list': operation(
		'List all generations by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/generation/', query }),
	),
	'generations.get': operation(
		'Read a generation: the species, moves, types, abilities, version groups and main region it added.',
		z.strictObject({
			id: name.describe(
				'Name in lower case with hyphens, such as generation-i, or the ID number.',
			),
		}),
		Generation,
		({ id }) => ({ path: `/api/v2/generation/${segment(id)}/` }),
	),
	'berries.list': operation(
		'List all berries by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/berry/', query }),
	),
	'berries.get': operation(
		'Read a berry: growth time, harvest, size, smoothness, flavors, firmness and Natural Gift power. growth_time is in hours for each growth stage, and size in millimetres.',
		z.strictObject({
			id: name.describe(
				'Name in lower case with hyphens, such as cheri, or the ID number.',
			),
		}),
		Berry,
		({ id }) => ({ path: `/api/v2/berry/${segment(id)}/` }),
	),
	'berryFirmnesses.list': operation(
		'List all berry firmnesses by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/berry-firmness/', query }),
	),
	'berryFirmnesses.get': operation(
		'Read a berry firmness: the berries with it.',
		z.strictObject({
			id: name.describe(
				'Name in lower case with hyphens, such as soft, or the ID number.',
			),
		}),
		BerryFirmness,
		({ id }) => ({ path: `/api/v2/berry-firmness/${segment(id)}/` }),
	),
	'berryFlavors.list': operation(
		'List all berry flavors by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/berry-flavor/', query }),
	),
	'berryFlavors.get': operation(
		'Read a berry flavor: the berries with it and their potency.',
		z.strictObject({
			id: name.describe(
				'Name in lower case with hyphens, such as spicy, or the ID number.',
			),
		}),
		BerryFlavor,
		({ id }) => ({ path: `/api/v2/berry-flavor/${segment(id)}/` }),
	),
	'characteristics.list': operation(
		'List all characteristics as links. The number at the end of each link is the ID to read.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		numbered,
		(query) => ({ path: '/api/v2/characteristic/', query }),
	),
	'characteristics.get': operation(
		'Read a characteristic: the stat it belongs to, its possible values and its text.',
		z.strictObject({
			id: idNumber.describe('ID of the characteristic, a number.'),
		}),
		Characteristic,
		({ id }) => ({ path: `/api/v2/characteristic/${segment(id)}/` }),
	),
	'contestTypes.list': operation(
		'List all contest types by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/contest-type/', query }),
	),
	'contestTypes.get': operation(
		'Read a contest type: its berry flavor and names.',
		z.strictObject({
			id: name.describe(
				'Name in lower case with hyphens, such as cool, or the ID number.',
			),
		}),
		ContestType,
		({ id }) => ({ path: `/api/v2/contest-type/${segment(id)}/` }),
	),
	'contestEffects.list': operation(
		'List all contest effects as links. The number at the end of each link is the ID to read.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		numbered,
		(query) => ({ path: '/api/v2/contest-effect/', query }),
	),
	'contestEffects.get': operation(
		'Read a contest effect: appeal and jam values with the effect text.',
		z.strictObject({
			id: idNumber.describe('ID of the contest effect, a number.'),
		}),
		ContestEffect,
		({ id }) => ({ path: `/api/v2/contest-effect/${segment(id)}/` }),
	),
	'eggGroups.list': operation(
		'List all egg groups by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/egg-group/', query }),
	),
	'eggGroups.get': operation(
		'Read an egg group: the species in it.',
		z.strictObject({
			id: name.describe(
				'Name in lower case with hyphens, such as monster, or the ID number.',
			),
		}),
		EggGroup,
		({ id }) => ({ path: `/api/v2/egg-group/${segment(id)}/` }),
	),
	'encounterMethods.list': operation(
		'List all encounter methods by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/encounter-method/', query }),
	),
	'encounterMethods.get': operation(
		'Read an encounter method: its order and names.',
		z.strictObject({
			id: name.describe(
				'Name in lower case with hyphens, such as walk, or the ID number.',
			),
		}),
		EncounterMethod,
		({ id }) => ({ path: `/api/v2/encounter-method/${segment(id)}/` }),
	),
	'encounterConditions.list': operation(
		'List all encounter conditions by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/encounter-condition/', query }),
	),
	'encounterConditions.get': operation(
		'Read an encounter condition: its possible values.',
		z.strictObject({
			id: name.describe(
				'Name in lower case with hyphens, such as swarm, or the ID number.',
			),
		}),
		EncounterCondition,
		({ id }) => ({ path: `/api/v2/encounter-condition/${segment(id)}/` }),
	),
	'encounterConditionValues.list': operation(
		'List all encounter condition values by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/encounter-condition-value/', query }),
	),
	'encounterConditionValues.get': operation(
		'Read an encounter condition value: the condition it belongs to.',
		z.strictObject({
			id: name.describe(
				'Name in lower case with hyphens, such as swarm-yes, or the ID number.',
			),
		}),
		EncounterConditionValue,
		({ id }) => ({ path: `/api/v2/encounter-condition-value/${segment(id)}/` }),
	),
	'evolutionTriggers.list': operation(
		'List all evolution triggers by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/evolution-trigger/', query }),
	),
	'evolutionTriggers.get': operation(
		'Read an evolution trigger: the species that evolve through it.',
		z.strictObject({
			id: name.describe(
				'Name in lower case with hyphens, such as level-up, or the ID number.',
			),
		}),
		EggGroup,
		({ id }) => ({ path: `/api/v2/evolution-trigger/${segment(id)}/` }),
	),
	'evolutionVariables.list': operation(
		'List all evolution variables by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/evolution-variable/', query }),
	),
	'evolutionVariables.get': operation(
		'Read an evolution variable: its name and use.',
		z.strictObject({
			id: name.describe('Name in lower case with hyphens, or the ID number.'),
		}),
		EvolutionVariable,
		({ id }) => ({ path: `/api/v2/evolution-variable/${segment(id)}/` }),
	),
	'genders.list': operation(
		'List all genders by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/gender/', query }),
	),
	'genders.get': operation(
		'Read a gender: the species that can have it, with their rate, and those that need it to evolve. rate is the chance of being female in eighths, and -1 means no gender.',
		z.strictObject({
			id: name.describe(
				'Name in lower case with hyphens, such as female, or the ID number.',
			),
		}),
		Gender,
		({ id }) => ({ path: `/api/v2/gender/${segment(id)}/` }),
	),
	'growthRates.list': operation(
		'List all growth rates by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/growth-rate/', query }),
	),
	'growthRates.get': operation(
		'Read a growth rate: its formula, the experience for each level and its species. experience is in points.',
		z.strictObject({
			id: name.describe(
				'Name in lower case with hyphens, such as slow, or the ID number.',
			),
		}),
		GrowthRate,
		({ id }) => ({ path: `/api/v2/growth-rate/${segment(id)}/` }),
	),
	'itemCategories.list': operation(
		'List all item categories by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/item-category/', query }),
	),
	'itemCategories.get': operation(
		'Read an item category: its items and bag pocket.',
		z.strictObject({
			id: name.describe(
				'Name in lower case with hyphens, such as stat-boosts, or the ID number.',
			),
		}),
		ItemCategory,
		({ id }) => ({ path: `/api/v2/item-category/${segment(id)}/` }),
	),
	'itemAttributes.list': operation(
		'List all item attributes by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/item-attribute/', query }),
	),
	'itemAttributes.get': operation(
		'Read an item attribute: its items and description.',
		z.strictObject({
			id: name.describe(
				'Name in lower case with hyphens, such as countable, or the ID number.',
			),
		}),
		ItemAttribute,
		({ id }) => ({ path: `/api/v2/item-attribute/${segment(id)}/` }),
	),
	'itemFlingEffects.list': operation(
		'List all item fling effects by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/item-fling-effect/', query }),
	),
	'itemFlingEffects.get': operation(
		'Read an item fling effect: its text and items.',
		z.strictObject({
			id: name.describe(
				'Name in lower case with hyphens, such as badly-poison, or the ID number.',
			),
		}),
		ItemFlingEffect,
		({ id }) => ({ path: `/api/v2/item-fling-effect/${segment(id)}/` }),
	),
	'itemPockets.list': operation(
		'List all item pockets by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/item-pocket/', query }),
	),
	'itemPockets.get': operation(
		'Read an item pocket: its item categories.',
		z.strictObject({
			id: name.describe(
				'Name in lower case with hyphens, such as misc, or the ID number.',
			),
		}),
		ItemPocket,
		({ id }) => ({ path: `/api/v2/item-pocket/${segment(id)}/` }),
	),
	'currencies.list': operation(
		'List all currencies by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/currency/', query }),
	),
	'currencies.get': operation(
		'Read a currency: its names.',
		z.strictObject({
			id: name.describe('Name in lower case with hyphens, or the ID number.'),
		}),
		Currency,
		({ id }) => ({ path: `/api/v2/currency/${segment(id)}/` }),
	),
	'languages.list': operation(
		'List all languages by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/language/', query }),
	),
	'languages.get': operation(
		'Read a language: its ISO codes and names.',
		z.strictObject({
			id: name.describe(
				'Name in lower case with hyphens, such as en, or the ID number.',
			),
		}),
		Language,
		({ id }) => ({ path: `/api/v2/language/${segment(id)}/` }),
	),
	'machines.list': operation(
		'List all machines as links. The number at the end of each link is the ID to read.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		numbered,
		(query) => ({ path: '/api/v2/machine/', query }),
	),
	'machines.get': operation(
		'Read a machine: the move it teaches, its item and version group.',
		z.strictObject({ id: idNumber.describe('ID of the machine, a number.') }),
		Machine,
		({ id }) => ({ path: `/api/v2/machine/${segment(id)}/` }),
	),
	'moveAilments.list': operation(
		'List all move ailments by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/move-ailment/', query }),
	),
	'moveAilments.get': operation(
		'Read a move ailment: the moves that cause it.',
		z.strictObject({
			id: ailmentName.describe(
				'Name in lower case with hyphens, such as paralysis, or the ID number.',
			),
		}),
		MoveMetaAilment,
		({ id }) => ({ path: `/api/v2/move-ailment/${segment(id)}/` }),
	),
	'moveBattleStyles.list': operation(
		'List all move battle styles by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/move-battle-style/', query }),
	),
	'moveBattleStyles.get': operation(
		'Read a move battle style: its names.',
		z.strictObject({
			id: name.describe(
				'Name in lower case with hyphens, such as attack, or the ID number.',
			),
		}),
		Currency,
		({ id }) => ({ path: `/api/v2/move-battle-style/${segment(id)}/` }),
	),
	'moveCategories.list': operation(
		'List all move categories by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/move-category/', query }),
	),
	'moveCategories.get': operation(
		'Read a move category: its moves and description.',
		z.strictObject({
			id: categoryName.describe(
				'Name in lower case with hyphens, such as ailment, or the ID number.',
			),
		}),
		MoveMetaCategory,
		({ id }) => ({ path: `/api/v2/move-category/${segment(id)}/` }),
	),
	'moveDamageClasses.list': operation(
		'List all move damage classes by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/move-damage-class/', query }),
	),
	'moveDamageClasses.get': operation(
		'Read a move damage class: its moves and description.',
		z.strictObject({
			id: name.describe(
				'Name in lower case with hyphens, such as special, or the ID number.',
			),
		}),
		MoveDamageClass,
		({ id }) => ({ path: `/api/v2/move-damage-class/${segment(id)}/` }),
	),
	'moveLearnMethods.list': operation(
		'List all move learn methods by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/move-learn-method/', query }),
	),
	'moveLearnMethods.get': operation(
		'Read a move learn method: its description and version groups.',
		z.strictObject({
			id: name.describe(
				'Name in lower case with hyphens, such as level-up, or the ID number.',
			),
		}),
		MoveLearnMethod,
		({ id }) => ({ path: `/api/v2/move-learn-method/${segment(id)}/` }),
	),
	'moveTargets.list': operation(
		'List all move targets by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/move-target/', query }),
	),
	'moveTargets.get': operation(
		'Read a move target: its moves and description.',
		z.strictObject({
			id: name.describe(
				'Name in lower case with hyphens, such as selected-pokemon, or the ID number.',
			),
		}),
		MoveDamageClass,
		({ id }) => ({ path: `/api/v2/move-target/${segment(id)}/` }),
	),
	'natures.list': operation(
		'List all natures by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/nature/', query }),
	),
	'natures.get': operation(
		'Read a nature: the stats it raises and lowers, liked and disliked flavors.',
		z.strictObject({
			id: name.describe(
				'Name in lower case with hyphens, such as adamant, or the ID number.',
			),
		}),
		Nature,
		({ id }) => ({ path: `/api/v2/nature/${segment(id)}/` }),
	),
	'palParkAreas.list': operation(
		'List all Pal Park areas by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/pal-park-area/', query }),
	),
	'palParkAreas.get': operation(
		'Read a Pal Park area: its Pokémon with score and rate.',
		z.strictObject({
			id: name.describe(
				'Name in lower case with hyphens, such as forest, or the ID number.',
			),
		}),
		PalParkArea,
		({ id }) => ({ path: `/api/v2/pal-park-area/${segment(id)}/` }),
	),
	'colors.list': operation(
		'List all Pokédex colors by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/pokemon-color/', query }),
	),
	'colors.get': operation(
		'Read a Pokédex color: the species with it.',
		z.strictObject({
			id: name.describe(
				'Name in lower case with hyphens, such as yellow, or the ID number.',
			),
		}),
		EggGroup,
		({ id }) => ({ path: `/api/v2/pokemon-color/${segment(id)}/` }),
	),
	'habitats.list': operation(
		'List all habitats by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/pokemon-habitat/', query }),
	),
	'habitats.get': operation(
		'Read a habitat: the species in it.',
		z.strictObject({
			id: name.describe(
				'Name in lower case with hyphens, such as cave, or the ID number.',
			),
		}),
		EggGroup,
		({ id }) => ({ path: `/api/v2/pokemon-habitat/${segment(id)}/` }),
	),
	'shapes.list': operation(
		'List all body shapes by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/pokemon-shape/', query }),
	),
	'shapes.get': operation(
		'Read a body shape: the species with it.',
		z.strictObject({
			id: name.describe(
				'Name in lower case with hyphens, such as ball, or the ID number.',
			),
		}),
		PokemonShape,
		({ id }) => ({ path: `/api/v2/pokemon-shape/${segment(id)}/` }),
	),
	'pokeathlonStats.list': operation(
		'List all Pokéathlon stats by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/pokeathlon-stat/', query }),
	),
	'pokeathlonStats.get': operation(
		'Read a Pokéathlon stat: the natures that change it.',
		z.strictObject({
			id: name.describe(
				'Name in lower case with hyphens, such as speed, or the ID number.',
			),
		}),
		PokeathlonStat,
		({ id }) => ({ path: `/api/v2/pokeathlon-stat/${segment(id)}/` }),
	),
	'stats.list': operation(
		'List all stats by name, page by page.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		named,
		(query) => ({ path: '/api/v2/stat/', query }),
	),
	'stats.get': operation(
		'Read a stat: the moves and natures that change it.',
		z.strictObject({
			id: name.describe(
				'Name in lower case with hyphens, such as attack, or the ID number.',
			),
		}),
		Stat,
		({ id }) => ({ path: `/api/v2/stat/${segment(id)}/` }),
	),
	'superContestEffects.list': operation(
		'List all super contest effects as links. The number at the end of each link is the ID to read.',
		z.strictObject({
			limit: count
				.optional()
				.describe(
					'How many to return. The default is 20. Entries are only links, most with a name, so a high limit such as 5000 is fine. Start without offset: when next is null, you have them all.',
				),
			offset: count.optional().describe('How many entries to skip.'),
		}),
		numbered,
		(query) => ({ path: '/api/v2/super-contest-effect/', query }),
	),
	'superContestEffects.get': operation(
		'Read a super contest effect: its appeal value, text and moves.',
		z.strictObject({
			id: idNumber.describe('ID of the super contest effect, a number.'),
		}),
		SuperContestEffect,
		({ id }) => ({ path: `/api/v2/super-contest-effect/${segment(id)}/` }),
	),
	'meta.get': operation(
		'Read which build of the data is live and when it was deployed.',
		z.strictObject({}),
		PokeapiMetaResponse,
		() => ({ path: '/api/v2/meta/' }),
	),
};

export const pokeapiEndpoints = {
	pokemon: {
		list: operations['pokemon.list'].endpoint,
		get: operations['pokemon.get'].endpoint,
		encounters: operations['pokemon.encounters'].endpoint,
	},
	species: {
		list: operations['species.list'].endpoint,
		get: operations['species.get'].endpoint,
	},
	forms: {
		list: operations['forms.list'].endpoint,
		get: operations['forms.get'].endpoint,
	},
	abilities: {
		list: operations['abilities.list'].endpoint,
		get: operations['abilities.get'].endpoint,
	},
	moves: {
		list: operations['moves.list'].endpoint,
		get: operations['moves.get'].endpoint,
	},
	types: {
		list: operations['types.list'].endpoint,
		get: operations['types.get'].endpoint,
	},
	items: {
		list: operations['items.list'].endpoint,
		get: operations['items.get'].endpoint,
	},
	evolutionChains: {
		list: operations['evolutionChains.list'].endpoint,
		get: operations['evolutionChains.get'].endpoint,
	},
	locations: {
		list: operations['locations.list'].endpoint,
		get: operations['locations.get'].endpoint,
	},
	locationAreas: {
		list: operations['locationAreas.list'].endpoint,
		get: operations['locationAreas.get'].endpoint,
	},
	regions: {
		list: operations['regions.list'].endpoint,
		get: operations['regions.get'].endpoint,
	},
	pokedexes: {
		list: operations['pokedexes.list'].endpoint,
		get: operations['pokedexes.get'].endpoint,
	},
	versions: {
		list: operations['versions.list'].endpoint,
		get: operations['versions.get'].endpoint,
	},
	versionGroups: {
		list: operations['versionGroups.list'].endpoint,
		get: operations['versionGroups.get'].endpoint,
	},
	generations: {
		list: operations['generations.list'].endpoint,
		get: operations['generations.get'].endpoint,
	},
	berries: {
		list: operations['berries.list'].endpoint,
		get: operations['berries.get'].endpoint,
	},
	berryFirmnesses: {
		list: operations['berryFirmnesses.list'].endpoint,
		get: operations['berryFirmnesses.get'].endpoint,
	},
	berryFlavors: {
		list: operations['berryFlavors.list'].endpoint,
		get: operations['berryFlavors.get'].endpoint,
	},
	characteristics: {
		list: operations['characteristics.list'].endpoint,
		get: operations['characteristics.get'].endpoint,
	},
	contestTypes: {
		list: operations['contestTypes.list'].endpoint,
		get: operations['contestTypes.get'].endpoint,
	},
	contestEffects: {
		list: operations['contestEffects.list'].endpoint,
		get: operations['contestEffects.get'].endpoint,
	},
	eggGroups: {
		list: operations['eggGroups.list'].endpoint,
		get: operations['eggGroups.get'].endpoint,
	},
	encounterMethods: {
		list: operations['encounterMethods.list'].endpoint,
		get: operations['encounterMethods.get'].endpoint,
	},
	encounterConditions: {
		list: operations['encounterConditions.list'].endpoint,
		get: operations['encounterConditions.get'].endpoint,
	},
	encounterConditionValues: {
		list: operations['encounterConditionValues.list'].endpoint,
		get: operations['encounterConditionValues.get'].endpoint,
	},
	evolutionTriggers: {
		list: operations['evolutionTriggers.list'].endpoint,
		get: operations['evolutionTriggers.get'].endpoint,
	},
	evolutionVariables: {
		list: operations['evolutionVariables.list'].endpoint,
		get: operations['evolutionVariables.get'].endpoint,
	},
	genders: {
		list: operations['genders.list'].endpoint,
		get: operations['genders.get'].endpoint,
	},
	growthRates: {
		list: operations['growthRates.list'].endpoint,
		get: operations['growthRates.get'].endpoint,
	},
	itemCategories: {
		list: operations['itemCategories.list'].endpoint,
		get: operations['itemCategories.get'].endpoint,
	},
	itemAttributes: {
		list: operations['itemAttributes.list'].endpoint,
		get: operations['itemAttributes.get'].endpoint,
	},
	itemFlingEffects: {
		list: operations['itemFlingEffects.list'].endpoint,
		get: operations['itemFlingEffects.get'].endpoint,
	},
	itemPockets: {
		list: operations['itemPockets.list'].endpoint,
		get: operations['itemPockets.get'].endpoint,
	},
	currencies: {
		list: operations['currencies.list'].endpoint,
		get: operations['currencies.get'].endpoint,
	},
	languages: {
		list: operations['languages.list'].endpoint,
		get: operations['languages.get'].endpoint,
	},
	machines: {
		list: operations['machines.list'].endpoint,
		get: operations['machines.get'].endpoint,
	},
	moveAilments: {
		list: operations['moveAilments.list'].endpoint,
		get: operations['moveAilments.get'].endpoint,
	},
	moveBattleStyles: {
		list: operations['moveBattleStyles.list'].endpoint,
		get: operations['moveBattleStyles.get'].endpoint,
	},
	moveCategories: {
		list: operations['moveCategories.list'].endpoint,
		get: operations['moveCategories.get'].endpoint,
	},
	moveDamageClasses: {
		list: operations['moveDamageClasses.list'].endpoint,
		get: operations['moveDamageClasses.get'].endpoint,
	},
	moveLearnMethods: {
		list: operations['moveLearnMethods.list'].endpoint,
		get: operations['moveLearnMethods.get'].endpoint,
	},
	moveTargets: {
		list: operations['moveTargets.list'].endpoint,
		get: operations['moveTargets.get'].endpoint,
	},
	natures: {
		list: operations['natures.list'].endpoint,
		get: operations['natures.get'].endpoint,
	},
	palParkAreas: {
		list: operations['palParkAreas.list'].endpoint,
		get: operations['palParkAreas.get'].endpoint,
	},
	colors: {
		list: operations['colors.list'].endpoint,
		get: operations['colors.get'].endpoint,
	},
	habitats: {
		list: operations['habitats.list'].endpoint,
		get: operations['habitats.get'].endpoint,
	},
	shapes: {
		list: operations['shapes.list'].endpoint,
		get: operations['shapes.get'].endpoint,
	},
	pokeathlonStats: {
		list: operations['pokeathlonStats.list'].endpoint,
		get: operations['pokeathlonStats.get'].endpoint,
	},
	stats: {
		list: operations['stats.list'].endpoint,
		get: operations['stats.get'].endpoint,
	},
	superContestEffects: {
		list: operations['superContestEffects.list'].endpoint,
		get: operations['superContestEffects.get'].endpoint,
	},
	meta: {
		get: operations['meta.get'].endpoint,
	},
};

type Operations = typeof operations;
type OperationId = keyof Operations;
export type PokeApiEndpointInputs = {
	[Id in OperationId]: z.input<Operations[Id]['input']>;
};
export type PokeApiEndpointOutputs = {
	[Id in OperationId]: z.output<Operations[Id]['output']>;
};

// Object.fromEntries loses which ID belongs to which schema. Each entry below keeps its own ID, so the types still hold.
export const pokeapiEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { input, output }]) => [
		id,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const pokeapiEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([id, { description }]) => [
		id,
		{ riskLevel: 'read', description },
	]),
) as { [Id in OperationId]: { riskLevel: 'read'; description: string } };
export const pokeapiEndpointInputSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { input }]) => [id, input]),
) as { [Id in OperationId]: Operations[Id]['input'] };
export const pokeapiEndpointOutputSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { output }]) => [id, output]),
) as { [Id in OperationId]: Operations[Id]['output'] };
