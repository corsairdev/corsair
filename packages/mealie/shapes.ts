import type { Raw } from './transport';

// What the server sends has passed no schema yet; it is checked by the output schema after this.
type Loose = Record<string, Raw>;
export const record = (value: Raw): Loose =>
	value && typeof value === 'object' && !Array.isArray(value)
		? (value as Loose)
		: {};

// Fields that no one asks an agent for. `extras` is where other programs keep data of their own.
const LEFT_OUT = new Set([
	'groupId',
	'extras',
	'queryFilter',
	'labelSettings',
	'cacheKey',
	'exception',
	'next',
	'previous',
]);
/** Records that come along with another one, and what is said of them there. */
const SHORT: Record<string, string> = {
	unit: 'id name abbreviation',
	food: 'id name labelId',
	label: 'id name color',
	substituteFood: 'id name',
	referencedRecipe: 'id name slug',
	user: 'id username fullName',
	household: 'id name',
	// The server counts nothing here, so their recipeCount would say 0.
	recipeCategory: 'id name slug',
	tags: 'id name slug',
	tools: 'id name slug',
};
/** Accounts and settings hold tokens and addresses with passwords, so only named fields go on. */
const NAMED: Record<string, string> = {
	'users.getMe':
		'id username fullName email authMethod admin group groupSlug household householdId householdSlug canInvite canManage canManageHousehold canOrganize',
	'server.getInfo':
		'version production demoStatus allowSignup allowPasswordLogin enableOidc defaultGroupSlug defaultHouseholdSlug',
	'household.get': 'id name slug group users preferences',
	'household.listMembers':
		'id username fullName email admin canInvite canManage canManageHousehold canOrganize',
	'group.get': 'id name slug preferences',
	'group.listHouseholds': 'id name slug preferences',
	'group.listMembers': 'id username fullName householdId',
};
const PREFERENCES =
	'privateGroup privateHousehold lockRecipeEditsFromOtherHouseholds firstDayOfWeek recipePublic recipeShowNutrition recipeShowAssets recipeLandscapeView recipeDisableComments';

const take = (value: Raw, names: string): Loose =>
	Object.fromEntries(
		names
			.split(' ')
			.map((name) => [name, record(value)[name]])
			.filter(([, found]) => found !== undefined && found !== null),
	);

/** Only a record is cut down. Anything else goes on, and the output schema refuses it. */
const part = (value: Raw, cut: (item: Loose) => Loose) =>
	value && typeof value === 'object' && !Array.isArray(value)
		? cut(value as Loose)
		: value;

function tidy(value: Raw): Raw {
	if (Array.isArray(value)) return value.map(tidy);
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([name]) => !LEFT_OUT.has(name))
			.map(([name, item]) => {
				const names = Object.hasOwn(SHORT, name) ? SHORT[name] : undefined;
				if (!names || !item || typeof item !== 'object')
					return [name, tidy(item)];
				return [
					name,
					Array.isArray(item)
						? item.map((one) => part(one, (found) => take(found, names)))
						: take(item, names),
				];
			}),
	);
}

function named(value: Raw, names: string) {
	const { preferences, users, ...rest } = take(value, names);
	return {
		...rest,
		...(preferences !== undefined && {
			preferences: take(preferences, PREFERENCES),
		}),
		...(Array.isArray(users) && {
			users: users.map((user) => take(user, 'id fullName')),
		}),
	};
}

/** Gives a reply the form an agent can use. */
export function shape(id: string, reply: Raw): Raw {
	// The server answers these with the slug alone. Any other text is no slug, and the output schema refuses it.
	if (
		/^recipes\.create/.test(id) &&
		typeof reply === 'string' &&
		/^[a-z0-9][a-z0-9-]*$/.test(reply)
	)
		return { slug: reply };
	const names = Object.hasOwn(NAMED, id) ? NAMED[id] : undefined;
	if (names) {
		const { items, page, per_page, total, total_pages } = record(reply);
		return Array.isArray(items)
			? {
					page,
					per_page,
					total,
					total_pages,
					items: items.map((item) =>
						part(item, (found) => named(found, names)),
					),
				}
			: part(reply, (found) => named(found, names));
	}
	if (/^household\.(get|update)Preferences$/.test(id))
		return part(reply, (found) => take(found, PREFERENCES));
	return tidy(reply);
}
