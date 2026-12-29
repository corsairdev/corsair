import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { virtuousEndpointSchemas as schemas, virtuous } from './index';

type Id = keyof typeof schemas;
// The fixtures span different operations. Each uses its own schema below.
type Sample = {
	id: Id;
	// Every operation takes its own fields. Its input schema checks them when the test calls it.
	args: Record<string, unknown>;
	// Every operation has its own reply, which its output schema checks.
	response: unknown;
	// What the caller gets, where the plugin leaves a part of the reply out. Its shape differs per operation too.
	expected?: unknown;
	url: string;
	method: string;
	status: number;
	risk: string;
	sent?: string;
	type?: string | null;
	accept?: string;
	file?: string;
	form?: Record<string, string>;
};
const wire: Sample[] = JSON.parse(
	readFileSync(join(__dirname, 'wire.json'), 'utf8'),
);
const opts = { key: 'fixture' };
const plugin = virtuous({ ...opts, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// Each operation has a distinct signature. Dynamic lookup is limited to the test harness.
const api = app.virtuous.api as unknown as Record<
	string,
	Record<string, (args: object) => Promise<unknown>>
>;
function call(id: Id, args: object) {
	const [g, v] = id.split('.');
	return api[g!]![v!]!(args);
}
function intercept() {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('unexpected request'));

	return mock;
}
it('covers each registered operation once', () =>
	expect(wire.map((t) => t.id).sort()).toEqual(Object.keys(schemas).sort()));
it.each(wire)('$id sends the documented request', async (t) => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		t.file
			? new Response(Buffer.from(t.file, 'base64'), { status: t.status })
			: t.response === null
				? new Response(null, { status: t.status })
				: Response.json(t.response, { status: t.status }),
	);
	const result = await call(t.id, t.args);
	expect(result).toEqual(t.expected === undefined ? t.response : t.expected);
	expect(endpointMeta[t.id].riskLevel).toBe(t.risk);
	const [url, init] = mock.mock.calls.at(-1)!;
	expect(String(url)).toBe(t.url);
	expect(init).toMatchObject({ method: t.method, redirect: 'error' });
	const headers = new Headers(init?.headers);
	expect(headers.get('accept')).toBe(t.accept ?? 'application/json');
	expect(headers.get('content-type')).toBe(
		t.type !== undefined
			? t.type
			: t.args.body === undefined
				? null
				: 'application/json',
	);
	expect(headers.get('authorization')).toBe('Bearer fixture');
	if (t.form) {
		if (!(init?.body instanceof FormData)) throw new Error('Expected a form');
		expect(
			Object.fromEntries(
				[...init.body].map(([k, v]) => [
					k,
					typeof v === 'string' ? v : v.name + ' ' + v.type + ' ' + v.size,
				]),
			),
		).toEqual(t.form);
	} else if (t.sent !== undefined) expect(String(init?.body)).toBe(t.sent);
	else
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			t.args.body,
		);
});
const first = wire.find((t) => t.id === 'organizations.getCurrent')!;
it('does not turn malformed lists into empty accounts', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(call(first.id, {})).rejects.toThrow();
});
it('keeps the status and retry delay without echoing the error body', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{ error: { code: 'slow_down', message: 'private', details: [] } },
			{ status: 429, headers: { 'Retry-After': '90' } },
		),
	);
	const e = await call(first.id, {}).catch((err) => err);
	if (!(e instanceof ApiError)) throw new Error('Expected an ApiError');
	expect(e).toMatchObject({ status: 429, retryAfter: 90000 });
	expect(e.message).toContain('slow_down');
	expect(e.message).not.toContain('private');
});
it('does not replay or expose an ambiguous change', async () => {
	const mock = intercept();
	const t = wire.find((x) => x.risk !== 'read')!;
	mock.mockRejectedValueOnce(new Error('private'));
	await expect(call(t.id, t.args)).rejects.toThrow(
		/check the outcome before retrying/i,
	);
	expect(mock.mock.calls.filter(([url]) => String(url) === t.url)).toHaveLength(
		1,
	);
});
it('honors stored fields and permits per-field fallback only in confirmed default scope', async () => {
	const build = plugin.keyBuilder!;
	const keys = { get_api_key: async () => 'stored' };
	const ctx = {
		tenantId: 'default',
		hasExplicitAccount: false,
		keys,
		authType: 'api_key',
	};
	expect(JSON.parse(await build(ctx as never, 'endpoint'))).toMatchObject({
		...opts,
		key: 'stored',
	});
	for (const c of [
		{ tenantId: 'default' },
		{ tenantId: 'default', hasExplicitAccount: true },
		{ tenantId: 'other', hasExplicitAccount: false },
	]) {
		await expect(build(c as never, 'endpoint')).rejects.toThrow();
	}
	for (const key of ['', '\nprivate', 'é', 'has space']) {
		await expect(
			build(
				{ ...ctx, keys: { ...keys, get_api_key: async () => key } } as never,
				'endpoint',
			),
		).rejects.toThrow();
	}
});

it('names the field Virtuous refuses, in its new and its old error form', async () => {
	const mock = intercept();
	const args = wire.find((t) => t.id === 'tasks.create')!.args;
	mock.mockResolvedValueOnce(
		Response.json(
			{
				error: {
					code: 'VALIDATION_FAILED',
					message: 'private',
					details: [
						{ field: 'dueDateTime', code: 'REQUIRED', message: 'private' },
					],
				},
			},
			{ status: 422 },
		),
	);
	await expect(call('tasks.create', args)).rejects.toThrow(
		'Virtuous tasks.create invalid fields 422 (VALIDATION_FAILED, field dueDateTime)',
	);
	mock.mockResolvedValueOnce(
		Response.json(
			{
				message: 'The request is invalid.',
				modelState: { 'model.DueDateTime': ['private'] },
			},
			{ status: 400 },
		),
	);
	await expect(call('tasks.create', args)).rejects.toThrow(
		'Virtuous tasks.create invalid request 400 (field model.DueDateTime)',
	);
});
it('pages with skip and take, and accepts an empty list', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json({ list: [], total: 0 }));
	expect(
		await call('contacts.query', {
			skip: 1000,
			take: 1000,
			body: { groups: [] },
		}),
	).toEqual({ list: [], total: 0 });
	expect(String(mock.mock.calls.at(-1)![0])).toBe(
		'https://api.virtuoussoftware.com/api/Contact/Query?skip=1000&take=1000',
	);
});
it('never opts anyone in, subscribes them or publishes a project from a plain write', async () => {
	await expect(
		call('contactMethods.create', {
			body: {
				contactIndividualId: 1,
				type: 'Home Email',
				value: 'a@example.com',
				isOptedIn: true,
			},
		}),
	).rejects.toThrow('isOptedIn');
	await expect(
		call('contacts.createTransaction', { body: { emailLists: ['News'] } }),
	).rejects.toThrow('Invalid Virtuous');
	await expect(
		call('contacts.update', { contactId: 1, body: { isPrivate: false } }),
	).rejects.toThrow('isPrivate');
	await expect(
		call('projects.create', { body: { name: 'x', isPublic: true } }),
	).rejects.toThrow('Invalid Virtuous');
});
it('masks secrets in webhook addresses and refuses to save the mask', async () => {
	const mock = intercept();
	const payloadUrl = 'https://me:pa@ss@example.com/hook?token=abc';
	mock.mockResolvedValueOnce(
		Response.json({ id: 1, payloadUrl, active: true }),
	);
	const hook = await call('webhooks.get', { webhookId: 1 });
	expect(hook).toMatchObject({ payloadUrl: 'https://example.com/***' });
	await expect(
		call('webhooks.replace', { webhookId: 1, body: hook as object }),
	).rejects.toThrow('payloadUrl');
});
it('never passes on a signing secret, from any webhook call', async () => {
	const mock = intercept();
	const hook = {
		id: 1,
		payloadUrl: 'https://example.org/a/b',
		secret: 'whsec',
		active: true,
	};
	for (const t of wire.filter(
		(t) => t.id.startsWith('webhooks.') && t.id !== 'webhooks.remove',
	))
		for (const reply of t.id === 'webhooks.list'
			? [[hook], { list: [hook] }]
			: [hook]) {
			mock.mockResolvedValueOnce(Response.json(reply));
			const said = JSON.stringify(await call(t.id, t.args));
			expect(said).toContain('https://example.org/***');
			expect(said).not.toContain('whsec');
		}
});
it('asks for approval where a change replaces data, emails someone or shows a donor to more people', () => {
	for (const id of [
		'gifts.replaceDesignations',
		'gifts.replace',
		'tasks.setStatus',
		'projects.updateMany',
		'projects.setBalance',
		'organizationGroups.addContact',
		'organizationGroups.removeContact',
		'recurringGifts.cancel',
		'emails.send',
		'emailLists.addIndividuals',
		'webhooks.create',
	] as const)
		expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it('keeps designations, recurring gifts and incomplete records out of plain writes', async () => {
	const tx = wire.find((t) => t.id === 'gifts.createTransaction')!.args
		.body as object;
	const hook = wire.find((t) => t.id === 'webhooks.create')!.args
		.body as object;
	const refused: [Id, object][] = [
		['gifts.update', { giftId: 1, body: { giftDesignations: [] } }],
		[
			'gifts.replaceDesignations',
			{ giftId: 1, body: { giftDesignations: [] } },
		],
		[
			'gifts.replaceDesignations',
			{ giftId: 1, body: { giftDesignations: [{ projectId: 1 }] } },
		],
		['gifts.createTransaction', { body: {} }],
		['gifts.createTransaction', { body: { ...tx, cancelDate: '2026-12-25' } }],
		[
			'gifts.createTransaction',
			{ body: { ...tx, recurringGiftTransactionUpdate: true } },
		],
		['gifts.createTransaction', { body: { ...tx, amount: 'abc' } }],
		['gifts.createTransactions', { body: { transactions: [] } }],
		[
			'gifts.createTransactions',
			{ body: { transactions: [{ ...tx, cancelDate: '2026-12-25' }] } },
		],
		[
			'contacts.createImport',
			{ body: { referenceSource: 'Stripe', contacts: [] } },
		],
		['projectExpenses.createMany', { body: { projectExpenses: [] } }],
		['gifts.replace', { giftId: 1, body: {} }],
		['recurringGifts.replace', { recurringGiftId: 1, body: {} }],
		['projects.setBalance', { projectId: 1, body: { currentBalance: 5 } }],
		[
			'projects.holdStatus',
			{ projectId: 1, inventoryStatus: 'None', durationMinutes: 0 },
		],
		['contactNotes.replace', { noteId: 1, body: { type: 'Call', note: 'x' } }],
		[
			'webhooks.create',
			{
				body: {
					payloadUrl: 'https://example.org',
					secret: 'a-long-random-secret',
				},
			},
		],
	];
	for (const [id, args] of refused)
		await expect(call(id, args)).rejects.toThrow('Invalid Virtuous');
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json({ id: 1 }));
	await call('webhooks.create', { body: { ...hook, active: undefined } });
	expect(JSON.parse(String(mock.mock.calls.at(-1)![1]?.body)).active).toBe(
		true,
	);
});
// A record as Virtuous returns it. Its fields differ per operation, and the schema of the replace checks them.
type Saved = Record<string, string | number | boolean | null | object>;
// Fields a read shows under another name than the replace takes, as the descriptions say.
const RENAMED: Record<string, Record<string, string>> = {
	'addresses.replace': { setAsPrimary: 'isPrimary' },
	'contactMethods.replace': { setAsPrimary: 'isPrimary' },
	'individuals.replace': {
		setAsPrimary: 'isPrimary',
		setAsSecondary: 'isSecondary',
	},
	'contactNotes.replace': { private: 'isPrivate', noteDateTime: 'noteDate' },
	'projectNotes.replace': { private: 'isPrivate' },
	'gifts.replace': { acknowledgeeId: 'acknowledgeeIndividualId' },
	'grants.replace': {
		dueDate: 'dueDateUtc',
		submissionDate: 'submissionDateUtc',
		anticipatedAwardDate: 'anticipatedAwardDateUtc',
		awardedDate: 'awardedDateUtc',
	},
	'campaigns.replace': {
		startDate: 'startDateTimeUtc',
		endDate: 'endDateTimeUtc',
	},
	'plannedGifts.replace': { plannedGiftType: 'pkannedGiftType' },
};
// Values a read shows in another form than the replace takes, as the descriptions say.
type Row = {
	id?: number;
	projectId?: number;
	amountDesignated?: number;
	actualAmount?: number;
	expectedPaymentDate?: string;
	expectedAmount?: number;
	name?: string;
	value?: string;
};
const custom = (rows: Row[]) =>
	rows.map(({ name, value }) => ({ name: name!, value: value! }));
const split = (rows: Row[]) =>
	rows.map((r) => ({ projectId: r.projectId!, amount: r.amountDesignated! }));
// Each converter knows the type of its own field, so the table can only name the result.
const CONVERT: Record<
	string,
	Record<string, (v: never) => string | number | boolean | object>
> = {
	'gifts.replace': {
		giftDesignations: split,
		pledgePayments: (rows: Row[]) =>
			rows.map((r) => ({ id: r.id!, amount: r.actualAmount! })),
	},
	'giftAsks.replace': { askType: () => 'FixedAsk', customFields: custom },
	'plannedGifts.replace': {
		anticipatedAmount: Number,
		currentValue: Number,
		frequency: () => 'Once',
		thankYouDate: () => '2026-09-15',
	},
	'pledges.replace': {
		customFields: custom,
		payments: (rows: Row[]) =>
			rows.map((r) => ({
				expectedPaymentDate: r.expectedPaymentDate!,
				expectedAmount: r.expectedAmount!,
			})),
	},
	'recurringGifts.replace': {
		designations: (rows: Row[]) =>
			rows.map((r) => ({
				projectId: r.projectId!,
				amountDesignated: r.amountDesignated!,
			})),
	},
	'projects.replace': {
		customFields: (map: object) =>
			Object.entries(map).map(([name, value]) => ({ name, value })),
	},
	'eventAttendees.replace': {
		invited: Boolean,
		rsvp: Boolean,
		attended: Boolean,
	},
};
// Required, and not shown by the read.
const EXTRA: Record<string, Saved> = {
	'webhooks.replace': { payloadUrl: 'https://example.com/virtuous' },
};
const NEEDED: string[] = [
	'askType',
	'giftType',
	'giftDate',
	'amount',
	'active',
	'name',
	'startDate',
	'endDate',
	'ownerId',
	'taskType',
	'task',
	'dueDateTime',
	'payloadUrl',
	'referenceId',
	'askAmount',
	'status',
	'amountPledged',
	'frequency',
	'pledgeDate',
	'expectedFulfillmentDate',
	'isPrivate',
	'private',
];
it('sends back every value a read returned, and refuses a cleared required one', () => {
	const failures: string[] = [];
	let nested = 0;
	for (const put of wire.filter((t) => t.id.endsWith('.replace'))) {
		const get = wire.find((g) => g.id === put.id.replace('.replace', '.get'));
		if (!get) continue;
		const record = { ...(get.response as Saved) };
		if (Array.isArray(record.customFields) && !record.customFields.length)
			record.customFields = [
				{ name: 'Source', value: 'Gala', displayName: 'Source' },
			];
		// Everything comes from the read, under the names and in the forms the replace takes. Nothing comes from the fixture of the write.
		const names = Object.fromEntries(Object.keys(record).map((k) => [k, k]));
		for (const [k, from] of Object.entries(RENAMED[put.id] ?? {}))
			if (from in record) names[k] = from;
		const all = Object.fromEntries(
			Object.entries(names).map(([k, from]) => {
				const v = record[from]!;
				const convert = CONVERT[put.id]?.[k];
				return [k, convert && v !== null ? convert(v as never) : v];
			}),
		);
		const parse = (body: Saved) =>
			schemas[put.id].input.safeParse({ ...put.args, body });
		// Totals, links and names are read only, so the replace has no field for them.
		const readOnly = new Set(
			parse({ ...all, ...EXTRA[put.id] }).error?.issues.flatMap((e) =>
				e.code === 'unrecognized_keys' && e.path.join('.') === 'body'
					? e.keys
					: [],
			),
		);
		const body: Saved = {
			...Object.fromEntries(
				Object.entries(all).filter(([k]) => !readOnly.has(k)),
			),
			...EXTRA[put.id],
		};
		const renamed = Object.keys(RENAMED[put.id] ?? {}).filter((k) =>
			readOnly.has(k),
		);
		if (renamed.length)
			failures.push(put.id + ' does not take ' + renamed.join(','));
		const r = parse(body);
		if (!r.success) {
			failures.push(
				put.id +
					' ' +
					r.error.issues.map((e) => e.path.join('.') + ' ' + e.code).join(','),
			);
			continue;
		}
		// What goes out is what was read, value for value.
		expect((r.data as { body: Saved }).body).toEqual(body);
		nested += Object.values(body).filter(
			(v) => Array.isArray(v) && v.length,
		).length;
		for (const k of Object.keys(body))
			if (!parse({ ...body, [k]: null }).success && !NEEDED.includes(k))
				failures.push(put.id + ' ' + k + ' cannot be cleared');
	}
	expect(failures).toEqual([]);
	expect(nested).toBeGreaterThan(8);
});
it('refuses designations in the shape of the read, so no amount gets lost', async () => {
	const put = wire.find((t) => t.id === 'gifts.replace')!;
	const get = wire.find((t) => t.id === 'gifts.get')!.response as {
		giftDesignations: object[];
	};
	expect(get.giftDesignations.length).toBeGreaterThan(0);
	await expect(
		call('gifts.replace', {
			...put.args,
			body: {
				...(put.args.body as object),
				giftDesignations: get.giftDesignations,
			},
		}),
	).rejects.toThrow('body.giftDesignations');
});
it('returns what every read found', () => {
	for (const t of wire.filter((t) => t.risk === 'read'))
		expect(schemas[t.id].output.safeParse(null).success).toBe(false);
});
it('takes amounts with cents, and sends no consent for a new contact method', async () => {
	const mock = intercept();
	const put = wire.find((t) => t.id === 'gifts.replace')!;
	mock.mockResolvedValueOnce(Response.json(put.response));
	await call('gifts.replace', {
		...put.args,
		body: {
			...(put.args.body as object),
			amount: 12.5,
			giftDesignations: [{ projectId: 1, amount: 12.5 }],
		},
	});
	expect(
		JSON.parse(String(mock.mock.calls.at(-1)![1]?.body)).giftDesignations,
	).toEqual([{ projectId: 1, amount: 12.5 }]);
	mock.mockResolvedValueOnce(Response.json({ id: 1 }));
	await call('contactMethods.create', {
		body: {
			contactIndividualId: 1,
			type: 'Home Email',
			value: 'a@example.com',
		},
	});
	expect(JSON.parse(String(mock.mock.calls.at(-1)![1]?.body)).isOptedIn).toBe(
		false,
	);
	await expect(
		call('projects.updateMany', { body: [{ id: 1, currentBalance: 0 }] }),
	).rejects.toThrow('Invalid Virtuous');
});
it('keeps custom fields whole, whatever they are called', async () => {
	const customFields = [{ name: 'secret', value: 's', displayName: 'Token' }];
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json({ id: 1, customFields }));
	expect(await call('contacts.get', { contactId: 1 })).toMatchObject({
		customFields,
	});
});
it('refuses dates that do not exist', async () => {
	await expect(
		call('gifts.createReversal', {
			body: { reversedGiftId: 1, giftDate: '2026-02-30' },
		}),
	).rejects.toThrow('giftDate');
});

it('reports a refused key on the connection check as 401, and an empty reply as a failure', async () => {
	const check = wire.find((t) => t.id === 'organizations.getCurrent')!;
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{ message: 'Authorization has been denied for this request.' },
			{ status: 401 },
		),
	);
	await expect(call(check.id, check.args)).rejects.toMatchObject({
		status: 401,
	});
	mock.mockResolvedValueOnce(new Response('', { status: 200 }));
	await expect(call(check.id, check.args)).rejects.toThrow('unreadable');
});

it('keeps a finished change apart from a failed one, whatever the reply looks like', async () => {
	const reply = async (t: Sample, body: string) => {
		const mock = intercept();

		mock.mockResolvedValueOnce(new Response(body, { status: 200 }));
		return call(t.id, t.args).finally(() => mock.mockRestore());
	};
	const writes = wire.filter((t) => t.risk !== 'read');
	// Cut off or not JSON: the change may have gone through.
	for (const t of writes)
		for (const body of ['<html>', '{"id":'])
			await expect(reply(t, body)).rejects.toThrow(
				/ accepted .+, but its reply couldn't be read\. Check the outcome before retrying/,
			);
	// Readable, but not what the reference describes.
	for (const t of writes.filter(
		(t) =>
			!schemas[t.id].output.safeParse([[]]).success &&
			![
				'contacts.updateMany',
				'contacts.archive',
				'contacts.toggleFollow',
				'contacts.removeCollection',
				'contacts.createTransaction',
				'contacts.createImport',
				'individuals.remove',
				'individuals.removeCollection',
				'addresses.remove',
				'addresses.archive',
				'addresses.unarchive',
				'contactMethods.remove',
				'contactMethods.archive',
				'contactMethods.unarchive',
				'contactNotes.remove',
				'references.remove',
				'contactTags.remove',
				'organizationGroups.removeContact',
				'relationships.remove',
				'gifts.remove',
				'gifts.updateMany',
				'gifts.createTransaction',
				'gifts.createTransactions',
				'projects.updateMany',
				'projects.holdStatus',
				'projectExpenses.createMany',
				'projectNotes.remove',
				'projectRoles.remove',
				'events.remove',
				'eventAttendees.remove',
				'eventOrganizers.remove',
				'grants.remove',
				'volunteerOpportunities.remove',
				'volunteers.remove',
				'volunteerAttendance.remove',
				'volunteerOrganizers.remove',
				'emails.send',
				'emailLists.addIndividuals',
				'webhooks.remove',
			].includes(t.id),
	))
		await expect(reply(t, '[[]]')).rejects.toThrow(
			/ accepted .+Check the outcome before retrying/,
		);
	// No documented reply: blank or any JSON is a finished change.
	for (const t of writes.filter((t) =>
		[
			'contacts.updateMany',
			'contacts.archive',
			'contacts.toggleFollow',
			'contacts.removeCollection',
			'contacts.createTransaction',
			'contacts.createImport',
			'individuals.remove',
			'individuals.removeCollection',
			'addresses.remove',
			'addresses.archive',
			'addresses.unarchive',
			'contactMethods.remove',
			'contactMethods.archive',
			'contactMethods.unarchive',
			'contactNotes.remove',
			'references.remove',
			'contactTags.remove',
			'organizationGroups.removeContact',
			'relationships.remove',
			'gifts.remove',
			'gifts.updateMany',
			'gifts.createTransaction',
			'gifts.createTransactions',
			'projects.updateMany',
			'projects.holdStatus',
			'projectExpenses.createMany',
			'projectNotes.remove',
			'projectRoles.remove',
			'events.remove',
			'eventAttendees.remove',
			'eventOrganizers.remove',
			'grants.remove',
			'volunteerOpportunities.remove',
			'volunteers.remove',
			'volunteerAttendance.remove',
			'volunteerOrganizers.remove',
			'emails.send',
			'emailLists.addIndividuals',
			'webhooks.remove',
		].includes(t.id),
	))
		for (const body of ['', '{}', 'true', '{"id":"1"}'])
			expect(await reply(t, body)).toBeNull();
});

it('does not take an error in a success reply for a finished change', async () => {
	const t = wire.find((x) => x.id === 'contacts.updateMany')!;
	for (const body of [{ error: 'private' }, { success: false }]) {
		const mock = intercept();
		mock.mockResolvedValueOnce(Response.json(body));
		await expect(call(t.id, t.args)).rejects.toThrow();
	}
});

it('refuses an ID that could reach another address, whatever way it is written', async () => {
	const mock = intercept();
	const before = mock.mock.calls.length;
	let checked = 0;
	for (const t of wire)
		for (const [, name] of routes[t.id].path.matchAll(/\{([\w-]+)\}/g)) {
			checked++;
			for (const bad of [
				'',
				'.',
				'..',
				'%2e%2e',
				'%252e%252e',
				'%2E.',
				'a/b',
				'../a',
				'a\\b',
				'a%2Fb',
				'a%252Fb',
				'a%5Cb',
				'a?b=1',
				'a#b',
				' ',
				'a\tb',
				'a\nb',
				' a',
			])
				await expect(call(t.id, { ...t.args, [name!]: bad })).rejects.toThrow(
					'Invalid ',
				);
		}
	expect(checked).toBeGreaterThan(0);
	expect(mock.mock.calls).toHaveLength(before);
});
