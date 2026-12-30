import { z } from 'zod';

// PokéAPI leaves these parts open, so they are passed on unchecked.
const open = z.unknown();
const NamedLink = z.looseObject({ name: z.string(), url: z.string() });
const PokemonAbility = z.looseObject({
	is_hidden: z.boolean().nullish(),
	slot: z.number().nullish(),
	ability: NamedLink.nullish(),
});
const PokemonPastAbility = z.looseObject({
	abilities: PokemonAbility.array().nullish(),
	generation: NamedLink.nullish(),
});
const PokemonGameIndex = z.looseObject({
	game_index: z.number().nullish(),
	version: NamedLink.nullish(),
});
const PokemonHeldItemVersion = z.looseObject({
	rarity: z.number().nullish(),
	version: NamedLink.nullish(),
});
const PokemonHeldItemSummary = z.looseObject({
	item: NamedLink.nullish(),
	version_details: PokemonHeldItemVersion.array().nullish(),
});
const PokemonMoveVersionGroup = z.looseObject({
	level_learned_at: z.number().nullish(),
	move_learn_method: NamedLink.nullish(),
	version_group: NamedLink.nullish(),
	order: z.number().nullish(),
	enhancement_level: z.number().nullish(),
});
const PokemonMove = z.looseObject({
	move: NamedLink.nullish(),
	version_group_details: PokemonMoveVersionGroup.array().nullish(),
});
const PokemonSpritesOtherDreamWorld = z.looseObject({
	front_default: z.string().nullish(),
	front_female: z.string().nullish(),
});
const PokemonSpritesOtherHome = z.looseObject({
	front_default: z.string().nullish(),
	front_female: z.string().nullish(),
	front_shiny: z.string().nullish(),
	front_shiny_female: z.string().nullish(),
});
const PokemonSpritesOtherShowdown = z.looseObject({
	front_default: z.string().nullish(),
	front_female: z.string().nullish(),
	front_shiny: z.string().nullish(),
	front_shiny_female: z.string().nullish(),
	back_default: z.string().nullish(),
	back_female: z.string().nullish(),
	back_shiny: z.string().nullish(),
	back_shiny_female: z.string().nullish(),
});
const PokemonSpritesOtherOfficialArtwork = z.looseObject({
	front_default: z.string().nullish(),
	front_shiny: z.string().nullish(),
	versions: z.record(z.string(), z.record(z.string(), open)).nullish(),
});
const PokemonSpritesOther = z.looseObject({
	dream_world: PokemonSpritesOtherDreamWorld.nullish(),
	home: PokemonSpritesOtherHome.nullish(),
	showdown: PokemonSpritesOtherShowdown.nullish(),
	'official-artwork': PokemonSpritesOtherOfficialArtwork.nullish(),
});
const PokemonSprites = z.looseObject({
	front_default: z.string().nullish(),
	front_shiny: z.string().nullish(),
	front_female: z.string().nullish(),
	front_shiny_female: z.string().nullish(),
	back_default: z.string().nullish(),
	back_shiny: z.string().nullish(),
	back_female: z.string().nullish(),
	back_shiny_female: z.string().nullish(),
	other: PokemonSpritesOther.nullish(),
	versions: z.record(z.string(), z.record(z.string(), open)).nullish(),
});
const PokemonCries = z.looseObject({
	latest: z.string().nullish(),
	legacy: z.string().nullish(),
});
const PokemonStat = z.looseObject({
	base_stat: z.number().nullish(),
	effort: z.number().nullish(),
	stat: NamedLink.nullish(),
});
const PokemonPastStat = z.looseObject({
	generation: NamedLink.nullish(),
	stats: PokemonStat.array().nullish(),
});
const PokemonType = z.looseObject({
	slot: z.number().nullish(),
	type: NamedLink.nullish(),
});
const PokemonPastType = z.looseObject({
	generation: NamedLink.nullish(),
	types: PokemonType.array().nullish(),
});
export const Pokemon = z.looseObject({
	id: z.number(),
	name: z.string(),
	base_experience: z.number().nullish(),
	height: z.number().nullish(),
	is_default: z.boolean().nullish(),
	order: z.number().nullish(),
	weight: z.number().nullish(),
	abilities: PokemonAbility.array().nullish(),
	past_abilities: PokemonPastAbility.array().nullish(),
	forms: NamedLink.array().nullish(),
	game_indices: PokemonGameIndex.array().nullish(),
	held_items: PokemonHeldItemSummary.array().nullish(),
	location_area_encounters: z.string().nullish(),
	moves: PokemonMove.array().nullish(),
	species: NamedLink.nullish(),
	sprites: PokemonSprites.nullish(),
	cries: PokemonCries.nullish(),
	stats: PokemonStat.array().nullish(),
	past_stats: PokemonPastStat.array().nullish(),
	types: PokemonType.array().nullish(),
	past_types: PokemonPastType.array().nullish(),
});
const PokemonEncounterDetailResponse = z.looseObject({
	chance: z.number().nullish(),
	condition_values: NamedLink.array().nullish(),
	max_level: z.number().nullish(),
	method: NamedLink.nullish(),
	min_level: z.number().nullish(),
});
const PokemonEncounterVersionDetailResponse = z.looseObject({
	version: NamedLink.nullish(),
	max_chance: z.number().nullish(),
	encounter_details: PokemonEncounterDetailResponse.array().nullish(),
});
export const PokemonEncounterResponse = z.looseObject({
	location_area: NamedLink.nullish(),
	version_details: PokemonEncounterVersionDetailResponse.array().nullish(),
});
const PokemonDexEntry = z.looseObject({
	entry_number: z.number().nullish(),
	pokedex: NamedLink.nullish(),
});
const UrlLink = z.looseObject({ url: z.string() });
const PokemonSpeciesName = z.looseObject({
	name: z.string(),
	language: NamedLink.nullish(),
});
const PokemonSpeciesPalParkEncounter = z.looseObject({
	base_score: z.number().nullish(),
	rate: z.number().nullish(),
	area: NamedLink.nullish(),
});
const PokemonSpeciesDescription = z.looseObject({
	description: z.string().nullish(),
	language: NamedLink.nullish(),
});
const PokemonSpeciesFlavorText = z.looseObject({
	flavor_text: z.string().nullish(),
	language: NamedLink.nullish(),
	version: NamedLink.nullish(),
});
const PokemonSpeciesGenus = z.looseObject({
	genus: z.string().nullish(),
	language: NamedLink.nullish(),
});
const PokemonSpeciesVariety = z.looseObject({
	is_default: z.boolean().nullish(),
	pokemon: NamedLink.nullish(),
});
export const PokemonSpecies = z.looseObject({
	id: z.number(),
	name: z.string(),
	order: z.number().nullish(),
	gender_rate: z.number().nullish(),
	capture_rate: z.number().nullish(),
	base_happiness: z.number().nullish(),
	is_baby: z.boolean().nullish(),
	is_legendary: z.boolean().nullish(),
	is_mythical: z.boolean().nullish(),
	hatch_counter: z.number().nullish(),
	has_gender_differences: z.boolean().nullish(),
	forms_switchable: z.boolean().nullish(),
	growth_rate: NamedLink.nullish(),
	pokedex_numbers: PokemonDexEntry.array().nullish(),
	egg_groups: NamedLink.array().nullish(),
	color: NamedLink.nullish(),
	shape: NamedLink.nullish(),
	evolves_from_species: NamedLink.nullish(),
	evolution_chain: UrlLink.nullish(),
	habitat: NamedLink.nullish(),
	generation: NamedLink.nullish(),
	names: PokemonSpeciesName.array().nullish(),
	pal_park_encounters: PokemonSpeciesPalParkEncounter.array().nullish(),
	form_descriptions: PokemonSpeciesDescription.array().nullish(),
	flavor_text_entries: PokemonSpeciesFlavorText.array().nullish(),
	genera: PokemonSpeciesGenus.array().nullish(),
	varieties: PokemonSpeciesVariety.array().nullish(),
});
const PokemonFormTriggerCondition = z.looseObject({
	trigger: z.string().nullish(),
	name: z.string().nullish(),
	url: z.string().nullish(),
	base_form: NamedLink.nullish(),
});
export const PokemonForm = z.looseObject({
	id: z.number(),
	name: z.string(),
	order: z.number().nullish(),
	form_order: z.number().nullish(),
	is_default: z.boolean().nullish(),
	is_battle_only: z.boolean().nullish(),
	is_mega: z.boolean().nullish(),
	form_name: z.string().nullish(),
	pokemon: NamedLink.nullish(),
	sprites: PokemonSprites.nullish(),
	version_group: NamedLink.nullish(),
	form_names: PokemonSpeciesName.array().nullish(),
	names: PokemonSpeciesName.array().nullish(),
	types: PokemonType.array().nullish(),
	trigger_conditions: PokemonFormTriggerCondition.array().nullish(),
	flavor_text_entries: PokemonSpeciesFlavorText.array().nullish(),
});
const AbilityEffectText = z.looseObject({
	effect: z.string().nullish(),
	short_effect: z.string().nullish(),
	language: NamedLink.nullish(),
});
const AbilityChangeEffectText = z.looseObject({
	effect: z.string().nullish(),
	language: NamedLink.nullish(),
});
const AbilityChange = z.looseObject({
	version_group: NamedLink.nullish(),
	effect_entries: AbilityChangeEffectText.array().nullish(),
});
const AbilityFlavorText = z.looseObject({
	flavor_text: z.string().nullish(),
	language: NamedLink.nullish(),
	version_group: NamedLink.nullish(),
});
const AbilityPokemon = z.looseObject({
	is_hidden: z.boolean().nullish(),
	slot: z.number().nullish(),
	pokemon: NamedLink.nullish(),
});
export const Ability = z.looseObject({
	id: z.number(),
	name: z.string(),
	is_main_series: z.boolean().nullish(),
	generation: NamedLink.nullish(),
	names: PokemonSpeciesName.array().nullish(),
	effect_entries: AbilityEffectText.array().nullish(),
	effect_changes: AbilityChange.array().nullish(),
	flavor_text_entries: AbilityFlavorText.array().nullish(),
	pokemon: AbilityPokemon.array().nullish(),
});
const MoveComboUsage = z.looseObject({
	use_before: NamedLink.array().nullish(),
	use_after: NamedLink.array().nullish(),
});
const MoveCombos = z.looseObject({
	normal: MoveComboUsage.nullish(),
	super: MoveComboUsage.nullish(),
});
const MoveMeta = z.looseObject({
	ailment: NamedLink.nullish(),
	category: NamedLink.nullish(),
	min_hits: z.number().nullish(),
	max_hits: z.number().nullish(),
	min_turns: z.number().nullish(),
	max_turns: z.number().nullish(),
	drain: z.number().nullish(),
	healing: z.number().nullish(),
	crit_rate: z.number().nullish(),
	ailment_chance: z.number().nullish(),
	flinch_chance: z.number().nullish(),
	stat_chance: z.number().nullish(),
});
const MoveChange = z.looseObject({
	accuracy: z.number().nullish(),
	power: z.number().nullish(),
	pp: z.number().nullish(),
	effect_chance: z.number().nullish(),
	effect_entries: AbilityEffectText.array().nullish(),
	type: NamedLink.nullish(),
	version_group: NamedLink.nullish(),
});
const MoveMetaStatChange = z.looseObject({
	change: z.number().nullish(),
	stat: NamedLink.nullish(),
});
const ItemMachine = z.looseObject({
	machine: UrlLink.nullish(),
	version_group: NamedLink.nullish(),
});
export const Move = z.looseObject({
	id: z.number(),
	name: z.string(),
	accuracy: z.number().nullish(),
	effect_chance: z.number().nullish(),
	pp: z.number().nullish(),
	priority: z.number().nullish(),
	power: z.number().nullish(),
	contest_combos: MoveCombos.nullish(),
	contest_type: NamedLink.nullish(),
	contest_effect: UrlLink.nullish(),
	damage_class: NamedLink.nullish(),
	effect_entries: AbilityEffectText.array().nullish(),
	effect_changes: AbilityChange.array().nullish(),
	generation: NamedLink.nullish(),
	meta: MoveMeta.nullish(),
	names: PokemonSpeciesName.array().nullish(),
	past_values: MoveChange.array().nullish(),
	stat_changes: MoveMetaStatChange.array().nullish(),
	super_contest_effect: UrlLink.nullish(),
	target: NamedLink.nullish(),
	type: NamedLink.nullish(),
	machines: ItemMachine.array().nullish(),
	flavor_text_entries: AbilityFlavorText.array().nullish(),
	learned_by_pokemon: NamedLink.array().nullish(),
});
const TypeRelationships = z.looseObject({
	no_damage_to: NamedLink.array().nullish(),
	half_damage_to: NamedLink.array().nullish(),
	double_damage_to: NamedLink.array().nullish(),
	no_damage_from: NamedLink.array().nullish(),
	half_damage_from: NamedLink.array().nullish(),
	double_damage_from: NamedLink.array().nullish(),
});
const TypePastRelationships = z.looseObject({
	generation: NamedLink.nullish(),
	damage_relations: TypeRelationships.nullish(),
});
const TypeGameIndex = z.looseObject({
	game_index: z.number().nullish(),
	generation: NamedLink.nullish(),
});
const TypePokemon = z.looseObject({
	slot: z.number().nullish(),
	pokemon: NamedLink.nullish(),
});
const TypeGameSprite = z.looseObject({
	name_icon: z.string().nullish(),
	symbol_icon: z.string().nullish(),
});
export const Type = z.looseObject({
	id: z.number(),
	name: z.string(),
	damage_relations: TypeRelationships.nullish(),
	past_damage_relations: TypePastRelationships.array().nullish(),
	game_indices: TypeGameIndex.array().nullish(),
	generation: NamedLink.nullish(),
	move_damage_class: NamedLink.nullish(),
	names: PokemonSpeciesName.array().nullish(),
	pokemon: TypePokemon.array().nullish(),
	moves: NamedLink.array().nullish(),
	sprites: z.record(z.string(), z.record(z.string(), TypeGameSprite)).nullish(),
});
const ItemFlavorText = z.looseObject({
	text: z.string().nullish(),
	version_group: NamedLink.nullish(),
	language: NamedLink.nullish(),
});
const ItemPrice = z.looseObject({
	purchase_price: z.number().nullish(),
	sell_price: z.number().nullish(),
	currency: NamedLink.nullish(),
	version_group: NamedLink.nullish(),
});
const PokemonHeldItem = z.looseObject({
	pokemon: NamedLink.nullish(),
	version_details: PokemonHeldItemVersion.array().nullish(),
});
const ItemSprites = z.looseObject({ default: z.string().nullish() });
export const Item = z.looseObject({
	id: z.number(),
	name: z.string(),
	fling_power: z.number().nullish(),
	fling_effect: NamedLink.nullish(),
	attributes: NamedLink.array().nullish(),
	category: NamedLink.nullish(),
	effect_entries: AbilityEffectText.array().nullish(),
	flavor_text_entries: ItemFlavorText.array().nullish(),
	game_indices: TypeGameIndex.array().nullish(),
	prices: ItemPrice.array().nullish(),
	names: PokemonSpeciesName.array().nullish(),
	held_by_pokemon: PokemonHeldItem.array().nullish(),
	sprites: ItemSprites.nullish(),
	baby_trigger_for: UrlLink.nullish(),
	machines: ItemMachine.array().nullish(),
});
const EvolutionConditionExpression = z.looseObject({
	expression: z.string().nullish(),
	percentage_chance: z.number().nullish(),
	variables: NamedLink.array().nullish(),
});
const PokemonEvolution = z.looseObject({
	version_group: NamedLink.nullish(),
	is_default: z.boolean().nullish(),
	item: NamedLink.nullish(),
	trigger: NamedLink.nullish(),
	gender: z.number().nullish(),
	held_item: NamedLink.nullish(),
	known_move: NamedLink.nullish(),
	known_move_type: NamedLink.nullish(),
	location: NamedLink.nullish(),
	min_level: z.number().nullish(),
	min_happiness: z.number().nullish(),
	min_beauty: z.number().nullish(),
	min_affection: z.number().nullish(),
	near_special_rock: z.boolean().nullish(),
	needs_multiplayer: z.boolean().nullish(),
	needs_overworld_rain: z.boolean().nullish(),
	party_species: NamedLink.nullish(),
	party_type: NamedLink.nullish(),
	relative_physical_stats: z.number().nullish(),
	time_of_day: z.string().nullish(),
	trade_species: NamedLink.nullish(),
	turn_upside_down: z.boolean().nullish(),
	region: NamedLink.nullish(),
	required_pokemon_form: NamedLink.nullish(),
	evolved_pokemon_form: NamedLink.nullish(),
	used_move: NamedLink.nullish(),
	min_move_count: z.number().nullish(),
	min_steps: z.number().nullish(),
	min_damage_taken: z.number().nullish(),
	allowed_natures: NamedLink.array().nullish(),
	condition_expression: EvolutionConditionExpression.nullish(),
});
const evolutionStep = z.looseObject({
	is_baby: z.boolean().nullish(),
	species: NamedLink.nullish(),
	evolution_details: PokemonEvolution.array().nullish(),
});
// An evolution can evolve again, so a step holds more steps. A schema that contains itself needs its type written out.
type EvolutionStep = z.output<typeof evolutionStep> & {
	evolves_to?: EvolutionStep[] | null;
};
const nextStep: z.ZodType<EvolutionStep> = z.lazy(() => EvolutionChainLink);
const EvolutionChainLink = evolutionStep.extend({
	evolves_to: nextStep.array().nullish(),
});
export const EvolutionChain = z.looseObject({
	id: z.number(),
	baby_trigger_item: NamedLink.nullish(),
	chain: EvolutionChainLink.nullish(),
});
export const Location = z.looseObject({
	id: z.number(),
	name: z.string(),
	region: NamedLink.nullish(),
	names: PokemonSpeciesName.array().nullish(),
	game_indices: TypeGameIndex.array().nullish(),
	areas: NamedLink.array().nullish(),
});
const LocationAreaEncounterVersion = z.looseObject({
	rate: z.number().nullish(),
	version: NamedLink.nullish(),
});
const LocationAreaEncounterRate = z.looseObject({
	encounter_method: NamedLink.nullish(),
	version_details: LocationAreaEncounterVersion.array().nullish(),
});
const EncounterPokemon = z.looseObject({
	min_perfect_ivs: z.number().nullish(),
	always_shiny: z.boolean().nullish(),
	never_shiny: z.boolean().nullish(),
	is_alpha: z.boolean().nullish(),
});
const LocationAreaEncounter = z.looseObject({
	min_level: z.number().nullish(),
	max_level: z.number().nullish(),
	chance: z.number().nullish(),
	method: NamedLink.nullish(),
	condition_values: NamedLink.array().nullish(),
	pokemon_details: EncounterPokemon.nullish(),
});
const LocationAreaPokemonEncounterVersion = z.looseObject({
	version: NamedLink.nullish(),
	max_chance: z.number().nullish(),
	encounter_details: LocationAreaEncounter.array().nullish(),
});
const LocationAreaPokemonEncounter = z.looseObject({
	pokemon: NamedLink.nullish(),
	version_details: LocationAreaPokemonEncounterVersion.array().nullish(),
});
export const LocationArea = z.looseObject({
	id: z.number(),
	name: z.string(),
	game_index: z.number().nullish(),
	encounter_method_rates: LocationAreaEncounterRate.array().nullish(),
	location: NamedLink.nullish(),
	names: PokemonSpeciesName.array().nullish(),
	pokemon_encounters: LocationAreaPokemonEncounter.array().nullish(),
});
export const Region = z.looseObject({
	id: z.number(),
	name: z.string(),
	locations: NamedLink.array().nullish(),
	main_generation: NamedLink.nullish(),
	names: PokemonSpeciesName.array().nullish(),
	pokedexes: NamedLink.array().nullish(),
	version_groups: NamedLink.array().nullish(),
});
const PokemonDexNumber = z.looseObject({
	entry_number: z.number().nullish(),
	pokemon_species: NamedLink.nullish(),
});
export const Pokedex = z.looseObject({
	id: z.number(),
	name: z.string(),
	is_main_series: z.boolean().nullish(),
	descriptions: PokemonSpeciesDescription.array().nullish(),
	names: PokemonSpeciesName.array().nullish(),
	pokemon_entries: PokemonDexNumber.array().nullish(),
	region: NamedLink.nullish(),
	version_groups: NamedLink.array().nullish(),
});
export const Version = z.looseObject({
	id: z.number(),
	name: z.string(),
	names: PokemonSpeciesName.array().nullish(),
	version_group: NamedLink.nullish(),
});
export const VersionGroup = z.looseObject({
	id: z.number(),
	name: z.string(),
	order: z.number().nullish(),
	generation: NamedLink.nullish(),
	move_learn_methods: NamedLink.array().nullish(),
	pokedexes: NamedLink.array().nullish(),
	regions: NamedLink.array().nullish(),
	versions: NamedLink.array().nullish(),
});
export const Generation = z.looseObject({
	id: z.number(),
	name: z.string(),
	abilities: NamedLink.array().nullish(),
	main_region: NamedLink.nullish(),
	moves: NamedLink.array().nullish(),
	names: PokemonSpeciesName.array().nullish(),
	pokemon_species: NamedLink.array().nullish(),
	types: NamedLink.array().nullish(),
	version_groups: NamedLink.array().nullish(),
});
const BerryFlavorMap = z.looseObject({
	potency: z.number().nullish(),
	flavor: NamedLink.nullish(),
});
export const Berry = z.looseObject({
	id: z.number(),
	name: z.string(),
	growth_time: z.number().nullish(),
	max_harvest: z.number().nullish(),
	natural_gift_power: z.number().nullish(),
	size: z.number().nullish(),
	smoothness: z.number().nullish(),
	soil_dryness: z.number().nullish(),
	firmness: NamedLink.nullish(),
	flavors: BerryFlavorMap.array().nullish(),
	item: NamedLink.nullish(),
	natural_gift_type: NamedLink.nullish(),
});
export const BerryFirmness = z.looseObject({
	id: z.number(),
	name: z.string(),
	berries: NamedLink.array().nullish(),
	names: PokemonSpeciesName.array().nullish(),
});
const BerryFlavorBerryMap = z.looseObject({
	potency: z.number().nullish(),
	berry: NamedLink.nullish(),
});
export const BerryFlavor = z.looseObject({
	id: z.number(),
	name: z.string(),
	berries: BerryFlavorBerryMap.array().nullish(),
	contest_type: NamedLink.nullish(),
	names: PokemonSpeciesName.array().nullish(),
});
export const Characteristic = z.looseObject({
	id: z.number(),
	gene_modulo: z.number().nullish(),
	possible_values: z.number().array().nullish(),
	highest_stat: NamedLink.nullish(),
	descriptions: PokemonSpeciesDescription.array().nullish(),
});
const ContestTypeName = z.looseObject({
	name: z.string(),
	color: z.string().nullish(),
	language: NamedLink.nullish(),
});
export const ContestType = z.looseObject({
	id: z.number(),
	name: z.string(),
	berry_flavor: NamedLink.nullish(),
	names: ContestTypeName.array().nullish(),
});
const ContestEffectFlavorText = z.looseObject({
	flavor_text: z.string().nullish(),
	language: NamedLink.nullish(),
});
export const ContestEffect = z.looseObject({
	id: z.number(),
	appeal: z.number().nullish(),
	jam: z.number().nullish(),
	effect_entries: AbilityChangeEffectText.array().nullish(),
	flavor_text_entries: ContestEffectFlavorText.array().nullish(),
});
export const EggGroup = z.looseObject({
	id: z.number(),
	name: z.string(),
	names: PokemonSpeciesName.array().nullish(),
	pokemon_species: NamedLink.array().nullish(),
});
export const EncounterMethod = z.looseObject({
	id: z.number(),
	name: z.string(),
	order: z.number().nullish(),
	names: PokemonSpeciesName.array().nullish(),
});
export const EncounterCondition = z.looseObject({
	id: z.number(),
	name: z.string(),
	values: NamedLink.array().nullish(),
	names: PokemonSpeciesName.array().nullish(),
});
export const EncounterConditionValue = z.looseObject({
	id: z.number(),
	name: z.string(),
	condition: NamedLink.nullish(),
	names: PokemonSpeciesName.array().nullish(),
});
export const EvolutionVariable = z.looseObject({
	id: z.number(),
	name: z.string(),
	symbol: z.string().nullish(),
	data_type: z.string().nullish(),
	source: z.string().nullish(),
	version_group: NamedLink.nullish(),
	names: PokemonSpeciesName.array().nullish(),
	descriptions: PokemonSpeciesDescription.array().nullish(),
});
const GenderPokemonSpecies = z.looseObject({
	rate: z.number().nullish(),
	pokemon_species: NamedLink.nullish(),
});
export const Gender = z.looseObject({
	id: z.number(),
	name: z.string(),
	pokemon_species_details: GenderPokemonSpecies.array().nullish(),
	required_for_evolution: NamedLink.array().nullish(),
});
const Experience = z.looseObject({
	level: z.number().nullish(),
	experience: z.number().nullish(),
});
export const GrowthRate = z.looseObject({
	id: z.number(),
	name: z.string(),
	formula: z.string().nullish(),
	descriptions: PokemonSpeciesDescription.array().nullish(),
	levels: Experience.array().nullish(),
	pokemon_species: NamedLink.array().nullish(),
});
export const ItemCategory = z.looseObject({
	id: z.number(),
	name: z.string(),
	items: NamedLink.array().nullish(),
	names: PokemonSpeciesName.array().nullish(),
	pocket: NamedLink.nullish(),
});
export const ItemAttribute = z.looseObject({
	id: z.number(),
	name: z.string(),
	descriptions: PokemonSpeciesDescription.array().nullish(),
	items: NamedLink.array().nullish(),
	names: PokemonSpeciesName.array().nullish(),
});
export const ItemFlingEffect = z.looseObject({
	id: z.number(),
	name: z.string(),
	effect_entries: AbilityChangeEffectText.array().nullish(),
	items: NamedLink.array().nullish(),
});
export const ItemPocket = z.looseObject({
	id: z.number(),
	name: z.string(),
	categories: NamedLink.array().nullish(),
	names: PokemonSpeciesName.array().nullish(),
});
export const Currency = z.looseObject({
	id: z.number(),
	name: z.string(),
	names: PokemonSpeciesName.array().nullish(),
});
export const Language = z.looseObject({
	id: z.number(),
	name: z.string(),
	official: z.boolean().nullish(),
	iso639: z.string().nullish(),
	iso3166: z.string().nullish(),
	names: PokemonSpeciesName.array().nullish(),
});
export const Machine = z.looseObject({
	id: z.number(),
	item: NamedLink.nullish(),
	version_group: NamedLink.nullish(),
	move: NamedLink.nullish(),
});
export const MoveMetaAilment = z.looseObject({
	id: z.number(),
	name: z.string(),
	moves: NamedLink.array().nullish(),
	names: PokemonSpeciesName.array().nullish(),
});
export const MoveMetaCategory = z.looseObject({
	id: z.number(),
	name: z.string(),
	descriptions: PokemonSpeciesDescription.array().nullish(),
	moves: NamedLink.array().nullish(),
});
export const MoveDamageClass = z.looseObject({
	id: z.number(),
	name: z.string(),
	descriptions: PokemonSpeciesDescription.array().nullish(),
	moves: NamedLink.array().nullish(),
	names: PokemonSpeciesName.array().nullish(),
});
export const MoveLearnMethod = z.looseObject({
	id: z.number(),
	name: z.string(),
	names: PokemonSpeciesName.array().nullish(),
	descriptions: PokemonSpeciesDescription.array().nullish(),
	version_groups: NamedLink.array().nullish(),
});
const NaturePokeathlonStat = z.looseObject({
	max_change: z.number().nullish(),
	pokeathlon_stat: NamedLink.nullish(),
});
const NatureBattleStylePreference = z.looseObject({
	low_hp_preference: z.number().nullish(),
	high_hp_preference: z.number().nullish(),
	move_battle_style: NamedLink.nullish(),
});
export const Nature = z.looseObject({
	id: z.number(),
	name: z.string(),
	decreased_stat: NamedLink.nullish(),
	increased_stat: NamedLink.nullish(),
	likes_flavor: NamedLink.nullish(),
	hates_flavor: NamedLink.nullish(),
	pokeathlon_stat_changes: NaturePokeathlonStat.array().nullish(),
	move_battle_style_preferences: NatureBattleStylePreference.array().nullish(),
	names: PokemonSpeciesName.array().nullish(),
});
const PalParkEncounter = z.looseObject({
	base_score: z.number().nullish(),
	rate: z.number().nullish(),
	pokemon_species: NamedLink.nullish(),
});
export const PalParkArea = z.looseObject({
	id: z.number(),
	name: z.string(),
	names: PokemonSpeciesName.array().nullish(),
	pokemon_encounters: PalParkEncounter.array().nullish(),
});
const PokemonShapeAwesomeName = z.looseObject({
	awesome_name: z.string().nullish(),
	language: NamedLink.nullish(),
});
export const PokemonShape = z.looseObject({
	id: z.number(),
	name: z.string(),
	awesome_names: PokemonShapeAwesomeName.array().nullish(),
	names: PokemonSpeciesName.array().nullish(),
	pokemon_species: NamedLink.array().nullish(),
});
const PokeathlonStatAffectingNature = z.looseObject({
	max_change: z.number().nullish(),
	nature: NamedLink.nullish(),
});
const PokeathlonStatAffectingNatures = z.looseObject({
	increase: PokeathlonStatAffectingNature.array().nullish(),
	decrease: PokeathlonStatAffectingNature.array().nullish(),
});
export const PokeathlonStat = z.looseObject({
	id: z.number(),
	name: z.string(),
	affecting_natures: PokeathlonStatAffectingNatures.nullish(),
	names: PokemonSpeciesName.array().nullish(),
});
const MoveStatChange = z.looseObject({
	change: z.number().nullish(),
	move: NamedLink.nullish(),
});
const StatAffectingMoves = z.looseObject({
	increase: MoveStatChange.array().nullish(),
	decrease: MoveStatChange.array().nullish(),
});
const StatAffectingNatures = z.looseObject({
	increase: NamedLink.array().nullish(),
	decrease: NamedLink.array().nullish(),
});
export const Stat = z.looseObject({
	id: z.number(),
	name: z.string(),
	game_index: z.number().nullish(),
	is_battle_only: z.boolean().nullish(),
	affecting_moves: StatAffectingMoves.nullish(),
	affecting_natures: StatAffectingNatures.nullish(),
	affecting_items: NamedLink.array().nullish(),
	characteristics: UrlLink.array().nullish(),
	move_damage_class: NamedLink.nullish(),
	names: PokemonSpeciesName.array().nullish(),
});
export const SuperContestEffect = z.looseObject({
	id: z.number(),
	appeal: z.number().nullish(),
	flavor_text_entries: ContestEffectFlavorText.array().nullish(),
	moves: NamedLink.array().nullish(),
});
export const PokeapiMetaResponse = z.looseObject({
	deploy_date: z.string().nullish(),
	hash: z.string().nullish(),
	tag: z.string().nullish(),
});
const page = {
	count: z.number(),
	next: z.string().nullable(),
	previous: z.string().nullable(),
};
export const named = z.looseObject({
	...page,
	results: z.looseObject({ name: z.string(), url: z.string() }).array(),
});
export const numbered = z.looseObject({
	...page,
	results: z.looseObject({ url: z.string() }).array(),
});
