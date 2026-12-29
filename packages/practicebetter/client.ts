import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { hidden, refuseHidden } from './address';
import { routes } from './endpoints/routes';
import {
	practicebetterEndpointInputSchemas as inputs,
	practicebetterEndpointOutputSchemas as outputs,
} from './endpoints/types';
import type { Credentials } from './signin';
import { forget, tokenFor } from './signin';
import type { Problem } from './transport';
import { notSent, PracticebetterAPIError, run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

const WORDS: Partial<Record<number, string>> = {
	421: 'this client is deactivated. clients.setPortalAccess lets them in again',
	423: 'the subscription of the account does not include this',
	461: 'the API key has no access to this part of the account',
};
const problem = (status: number, _body: unknown, id: string): Problem => ({
	text:
		status === 409 && id === 'sessions.book'
			? 'the time is probably taken in the calendar. sessions.listSlots shows free ones, and ignoreConflict books it all the same'
			: WORDS[status],
});

/** Sends one operation, and once more with a new token when the token was refused. */
async function request(resolved: string, id: Id, args: Loose) {
	const credentials: Credentials = JSON.parse(resolved);
	const once = (token: string) =>
		run(
			id,
			routes[id],
			{
				base: 'https://api.practicebetter.io',
				headers: { Authorization: `Bearer ${token}` },
				secrets: [token, credentials.clientSecret],
			},
			args,
			problem,
		);
	const token = await tokenFor(id, credentials);
	try {
		return await once(token);
	} catch (error) {
		// A refused token ran nothing.
		if (!(error instanceof ApiError) || error.status !== 401) throw error;
		forget(credentials, token);
		return once(await tokenFor(id, credentials));
	}
}

const given = (values: unknown) =>
	Object.fromEntries(
		Object.entries(Object(values)).filter(([, value]) => value !== undefined),
	);
const pick = (from: Loose, names: string[]) =>
	Object.fromEntries(
		names
			.filter((name) => from[name] !== undefined)
			.map((name) => [name, from[name]]),
	);
const isEmpty = (value: unknown) => value === undefined || value === null;

/** The group of settings each of these changes, by the name it has on the profile. */
const SETTINGS: Partial<Record<Id, string>> = {
	'consultants.updateSocialLinks': 'socialNetworkSettings',
	'consultants.updateAvailability': 'availabilitySettings',
	'consultants.updateBookingSettings': 'bookingSettings',
	'consultants.updatePrintSettings': 'printSettings',
	'consultants.updateProtocolSettings': 'protocolSettings',
	'consultants.updateWebAnalytics': 'webAnalyticsSettings',
};
/** Whether a value says anything. One that was never filled in can come as 0, "unknown" or an empty record. */
// Replies hold any shape here.
const says = (value: unknown): boolean =>
	typeof value === 'object'
		? Object.values(value ?? {}).some(says)
		: Boolean(value) && value !== 'unknown';
/** What a medication or supplement can hold and a save has no field for. */
const CLINICAL = [
	'dosage',
	'form',
	'route',
	'dose',
	'timeOfDay',
	'conditionsTreated',
];
/** Every consultant has these, so without them the profile was not read whole. */
const ALWAYS_THERE = ['availabilitySettings', 'bookingSettings'];

const person = z.looseObject({
	isActive: z.boolean(),
	profile: z.looseObject({
		firstName: z.string().min(1),
		lastName: z.string().min(1),
	}),
});
const consultant = z.looseObject({
	profile: z.looseObject({
		firstName: z.string().min(1),
		lastName: z.string().min(1),
	}),
});
const saved = z.looseObject({ id: z.union([z.string().min(1), z.number()]) });

/** Practice Better clears what a save leaves out, so a change starts from the record as it is now. */
async function whole(resolved: string, id: Id, args: Loose): Promise<Loose> {
	const { recordId } = args;
	const unread = () =>
		new PracticebetterAPIError(
			`Practice Better ${id}: what is saved now could not be read whole. Nothing was changed.`,
		);
	const read = async <T extends z.ZodType>(
		from: Id,
		input: Loose,
		shape: T,
	) => {
		const answer = await request(resolved, from, input);
		const found = shape.safeParse(answer);
		// Checked like a reply to a caller, so nothing odd in it is saved again.
		if (!found.success || !outputs[from].safeParse(answer).success)
			throw unread();
		return found.data;
	};
	switch (id) {
		case 'clients.update':
		case 'clients.updateContacts':
		case 'clients.setPortalAccess': {
			const { isActive, profile } = await read(
				'clients.get',
				{ recordId },
				person,
			);
			const change = given(args.profile);
			// Two values have an older field for the same thing. Sent along, it would contradict the new one.
			const old = { dayOfBirth: 'dateOfBirth', genderIdentity: 'gender' };
			const kept = Object.entries(profile).filter(
				([name]) =>
					!Object.entries(old).some(
						([now, before]) => name === before && now in change,
					),
			);
			return {
				recordId,
				isActive: args.isActive ?? isActive,
				profile: { ...Object.fromEntries(kept), ...change },
			};
		}
		case 'dietLifestyle.update':
		case 'medicalHistory.update': {
			const [group] = id.split('.') as ['dietLifestyle' | 'medicalHistory'];
			const found = await request(resolved, `${group}.get`, { recordId });
			// Without one the answer is empty, or holds only medications and no id.
			if (isEmpty(found) || isEmpty(Object(found).id))
				throw notSent(
					id,
					`This client has none yet. Nothing was changed. Use ${group}.create.`,
				);
			if (!outputs[`${group}.get`].safeParse(found).success) throw unread();
			return {
				...pick(Object(found), [
					'id',
					...Object.keys(inputs[`${group}.create`].shape),
				]),
				...given(args),
			};
		}
		case 'healthProducts.update': {
			const { medicationProducts, supplementProducts } = await read(
				'healthProducts.list',
				{ recordId },
				z.looseObject({}),
			);
			const entry = [medicationProducts, supplementProducts]
				.flat()
				.find((product) => String(Object(product).id) === String(args.id));
			if (!entry) throw unread();
			const lost = CLINICAL.filter((name) => says(Object(entry)[name]));
			if (lost.length)
				throw notSent(
					id,
					`This entry has values that a save would clear: ${lost.join(', ')}. Nothing was changed. Change it in Practice Better.`,
				);
			return args;
		}
		case 'bodyMeasurements.update':
		case 'bloodMeasurements.update': {
			const [group] = id.split('.') as [
				'bodyMeasurements' | 'bloodMeasurements',
			];
			const found = await read(
				`${group}.get`,
				{ recordId, measurementsId: args.id },
				saved.extend({ entryDate: z.string().min(1) }),
			);
			if (String(found.id) !== String(args.id))
				throw new PracticebetterAPIError(
					`Practice Better ${id}: another entry came back. Nothing was changed.`,
				);
			const {
				recordId: _,
				entryDate: __,
				...names
			} = inputs[`${group}.create`].shape;
			const next: Loose = {
				...pick(found, ['id', 'entryDate', ...Object.keys(names)]),
				...given(args),
			};
			if (Object.keys(names).every((name) => isEmpty(next[name])))
				throw notSent(
					id,
					`No value would be left, and an entry without values is deleted. Nothing was changed. Use ${group}.delete for that.`,
				);
			return next;
		}
		case 'bodyMeasurements.create':
		case 'bloodMeasurements.create': {
			const [group] = id.split('.') as [
				'bodyMeasurements' | 'bloodMeasurements',
			];
			const { items } = await read(
				`${group}.list`,
				{ recordId, entrydate_eq: args.entryDate, limit: 100 },
				z.looseObject({
					items: z.array(z.looseObject({ entryDate: z.string() })),
				}),
			);
			if (
				items.some(
					({ entryDate }) => !entryDate.startsWith(String(args.entryDate)),
				)
			)
				throw new PracticebetterAPIError(
					`Practice Better ${id}: entries of other days came back, so it is not clear if this day has one. Nothing was changed.`,
				);
			if (items.length)
				throw notSent(
					id,
					`There is an entry for ${args.entryDate} already, and it would be overwritten. Nothing was changed. Use ${group}.update.`,
				);
			return args;
		}
	}
	const group = SETTINGS[id];
	if (!group && id !== 'consultants.updateProfile') return args;
	const { asConsultantId } = args;
	const { profile } = await read(
		'consultants.getProfile',
		{ as_consultant: asConsultantId },
		consultant,
	);
	if (!group) {
		const { asConsultantId: _, ...names } =
			inputs[id as 'consultants.updateProfile'].shape;
		// null is a list that is empty. Left out, nobody knows what is in it, and a save would clear it.
		if (
			profile.professionalDesignations === undefined &&
			!args.professionalDesignations
		)
			throw unread();
		return {
			...pick(profile, Object.keys(names)),
			professionalDesignations: profile.professionalDesignations ?? [],
			...given(args),
		};
	}
	if (isEmpty(profile[group]) && ALWAYS_THERE.includes(group))
		throw new PracticebetterAPIError(
			`Practice Better ${id}: the settings there are now did not come back. Nothing was changed.`,
		);
	return {
		asConsultantId,
		[group]: { ...Object(profile[group]), ...given(args[group]) },
	};
}

/** Shows of a webhook only the server it goes to, and its signing secret only when it is made. */
// Replies have passed no schema yet, so anything can come in.
function shown(row: unknown, created = false) {
	if (typeof row !== 'object' || row === null) return row;
	const { plaintextSigningSecret: secret, ...rest } = row as Loose;
	return {
		...rest,
		...('endpointUrl' in rest && { endpointUrl: hidden(rest.endpointUrl) }),
		...(created && !isEmpty(secret) && { plaintextSigningSecret: secret }),
	};
}

/** Sends one operation with an API key. */
export async function send(resolved: string, id: Id, args: Loose) {
	if (id === 'webhooks.create')
		refuseHidden(id, args.endpointUrl, args.verificationToken);
	const reply = await request(resolved, id, await whole(resolved, id, args));
	switch (id) {
		case 'webhooks.create':
		case 'webhooks.get':
			return shown(reply, id === 'webhooks.create');
		case 'webhooks.list':
		case 'webhooks.listDeliveries': {
			const { items } = Object(reply);
			return Array.isArray(items)
				? { ...Object(reply), items: items.map((row) => shown(row)) }
				: reply;
		}
	}
	return reply;
}
