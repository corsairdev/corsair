import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { cvent, cventEndpointSchemas } from './index';
import type { Route } from './transport';

type Id = keyof typeof cventEndpointSchemas;
type Case = {
	id: Id;
	// Arguments differ per operation.
	args: Record<string, unknown>;
	method: string;
	path: string;
	query: string[][];
	// Request and reply bodies differ per operation.
	body: unknown;
	encode: string;
	/** A type the route wants although it has no body. */
	contentType?: string;
	accept: string;
	status: number;
	// Request and reply bodies differ per operation.
	response: unknown;
	// Set when the plugin leaves something out of the reply on purpose.
	expected?: unknown;
	/** The least the API says it answers to this request: what is always there, and what was sent. */
	plain?: unknown;
	risk: string;
	/** What the operation reads before it changes something: path and query, and the answer, which differs per operation. */
	before?: { url: string; reply: unknown }[];
};
// wire.json is made from the API reference, not from the plugin's routes.
const wire: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire.json'), 'utf8'),
);
// Request and reply bodies differ per operation.
const examples: { id: Id; input?: unknown; output?: unknown; vendor?: true }[] =
	JSON.parse(readFileSync(join(__dirname, 'examples.json'), 'utf8'));
const options = { clientId: 'fixture-id', clientSecret: 'fixture-secret' };
const plugin = cvent({ ...options, permissions: { mode: 'open' } });
// The cases name operations as text, so the typed tree is read by name.
const api = createCorsair({ plugins: [plugin] }).cvent.api as unknown as Record<
	string,
	Record<string, (args: unknown) => Promise<unknown>>
>;
// The cases name operations as text, so the typed tree is read by name.
const call = (id: string, args: unknown) => {
	const [group, verb] = id.split('.');
	return api[group!]![verb!]!(args);
};
const mock = jest.spyOn(globalThis, 'fetch');
// The plugin keeps one token, so the tests below see only their own request.
beforeAll(async () => {
	mock.mockImplementation(async (address, init) => {
		if (String(address) !== 'https://api-platform.cvent.com/ea/oauth2/token')
			return new Response(null, { status: 404 });
		expect(new Headers(init?.headers).get('Authorization')).toBe(
			`Basic ${Buffer.from('fixture-id:fixture-secret').toString('base64')}`,
		);
		expect(String(init?.body)).toBe(
			'grant_type=client_credentials&client_id=fixture-id',
		);
		return Response.json({
			access_token: 'granted',
			token_type: 'Bearer',
			expires_in: 3600,
		});
	});
	await call('account.getUsageTier', {}).catch(() => undefined);
	expect(mock).toHaveBeenCalledTimes(2);
});
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});

/** Queues the answers to what an operation reads first. */
const prepare = (c: Case) => {
	for (const { reply } of c.before ?? [])
		mock.mockResolvedValueOnce(Response.json(reply));
};

async function sent(init: RequestInit | undefined) {
	const body = init?.body;
	if (body === undefined || body === null) return null;
	if (typeof body === 'string') return JSON.parse(body);
	if (body instanceof URLSearchParams) return [...body];
	if (body instanceof FormData)
		return Promise.all(
			[...body].map(async ([name, value]) => [
				name,
				typeof value === 'string'
					? value
					: [value.name, value.type, await value.text()],
			]),
		);
	return Buffer.from(body as Uint8Array).toString('utf8');
}
// How a form carries one value, by the rules in the API reference.
// Form values differ per operation, and each part is a name with its text or file.
function form(name: string, value: unknown): unknown[] {
	if (value === null || value === undefined) return [];
	if (Array.isArray(value)) return value.flatMap((v) => form(`${name}[]`, v));
	if (typeof value !== 'object') return [[name, String(value)]];
	const file = value as {
		base64?: string;
		filename: string;
		contentType: string;
	};
	if (file.base64)
		return [
			[
				name,
				[
					file.filename,
					file.contentType,
					Buffer.from(file.base64, 'base64').toString('utf8'),
				],
			],
		];
	return Object.entries(value).flatMap(([k, v]) => form(`${name}[${k}]`, v));
}

it.each(wire)('$id sends $method $path', async (c) => {
	const plain =
		typeof c.response === 'string' && c.accept !== 'application/json';
	prepare(c);
	mock.mockResolvedValueOnce(
		new Response(
			c.response === null
				? null
				: plain
					? String(c.response)
					: JSON.stringify(c.response),
			{ status: c.status, headers: { 'Content-Type': c.accept } },
		),
	);
	const reply = await call(c.id, c.args);
	const reads = c.before ?? [];
	expect(mock).toHaveBeenCalledTimes(reads.length + 1);
	for (const [n, read] of reads.entries()) {
		const [asked, how] = mock.mock.calls[n]!;
		expect(String(asked)).toBe(`https://api-platform.cvent.com${read.url}`);
		expect(how?.method).toBe('GET');
	}
	const [address, init] = mock.mock.calls[reads.length]!;
	const url = new URL(String(address));
	expect(url.origin + url.pathname).toBe(
		`https://api-platform.cvent.com${c.path}`,
	);
	expect([...url.searchParams].sort()).toEqual([...[], ...c.query].sort());
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('error');
	const headers = new Headers(init?.headers);
	for (const [name, value] of Object.entries({
		Authorization: 'Bearer granted',
	}))
		expect(headers.get(name)).toBe(value);
	expect(headers.get('Accept')).toBe(c.accept);
	expect(headers.get('Content-Type')).toBe(
		c.contentType ?? (c.encode === 'json' ? 'application/json' : null),
	);
	expect(await sent(init)).toEqual(
		['form', 'multipart'].includes(c.encode)
			? Object.entries(c.body as object).flatMap(([k, v]) => form(k, v))
			: c.body,
	);
	if (plain && !c.expected && typeof reply === 'object')
		expect(reply).toMatchObject({ byteLength: 5, contentType: c.accept });
	else expect(reply).toEqual(c.expected ?? c.response);
	expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
});

it('covers every operation', () => {
	expect(wire.map((c) => c.id).sort()).toEqual(
		Object.keys(cventEndpointSchemas)
			.filter((id) => !UNSENT.includes(id))
			.sort(),
	);
});

it('accepts every example in the API reference', () => {
	// The vendor's own requests are in the list, not only the ones from our docs.
	expect(
		examples.filter((e) => e.vendor && 'input' in e).length,
	).toBeGreaterThanOrEqual(30);
	const refused: string[] = [];
	for (const example of examples) {
		const io = 'input' in example ? 'input' : 'output';
		// Read as plain schemas: the union of every operation is too large to infer.
		const schema: z.ZodType = cventEndpointSchemas[example.id][io];
		const parsed = schema.safeParse(example[io]);
		if (!parsed.success)
			refused.push(
				`${example.id} ${io}: ${JSON.stringify(parsed.error.issues[0])}`,
			);
	}
	expect(refused).toEqual([]);
});

it('refuses an unknown argument and a path that leaves its place', async () => {
	for (const c of wire) {
		await expect(call(c.id, { ...c.args, notAField: 1 })).rejects.toThrow(
			'notAField',
		);
		const named = call(c.id, { ...c.args, 'ann@example.com': 1 });
		await expect(named).rejects.toThrow('there is no field');
		await expect(named).rejects.not.toThrow('ann@');
		for (const name of Object.keys(c.args).filter((n) =>
			PATHS[c.id]?.includes(n),
		))
			for (const bad of [
				'..',
				'.',
				'a/b',
				'a\\b',
				'',
				'a\nb',
				'a b',
				'a?b',
				'a#b',
				'%2e%2e',
				'a%2Fb',
				'a%252Fb',
			])
				await expect(call(c.id, { ...c.args, [name]: bad })).rejects.toThrow(
					name,
				);
	}
	expect(mock).not.toHaveBeenCalled();
});

it('refuses a list reply without its list', async () => {
	const lists = wire.filter((c) => (LISTS as readonly string[]).includes(c.id));
	for (const c of lists) {
		prepare(c);
		mock.mockResolvedValueOnce(Response.json({}));
		await expect(call(c.id, c.args)).rejects.toThrow('shape');
	}
	expect(mock).toHaveBeenCalledTimes(lists.length);
});

it('takes a change without an answer as done, and says when it cannot read one', async () => {
	const quiet = wire.filter(
		(c) => c.risk !== 'read' && (routes[c.id] as Route).empty,
	);
	expect(quiet.length).toBeGreaterThan(0);
	for (const c of quiet) {
		for (const body of ['', ' \n', '{}', '[]', 'true', '{"success":true}']) {
			prepare(c);
			mock.mockResolvedValueOnce(new Response(body));
			await expect(call(c.id, c.args)).resolves.toBeDefined();
		}
		for (const [body, words] of [
			['<html></html>', 'its reply could not be read'],
			['{"id":', 'its reply could not be read'],
			['{"error":"private"}', 'the answer reports an error'],
			['{"status":"error"}', 'the answer reports an error'],
		] as const) {
			prepare(c);
			mock.mockResolvedValueOnce(new Response(body));
			const error: Error = await call(c.id, c.args).then(
				() => new Error('no failure'),
				(e) => e,
			);
			expect(error.message).toContain(words);
			expect(error.message).toContain('Check the outcome before retrying.');
			expect(error.message).not.toContain('private');
		}
		// Even beside an id, a failure is no success where nothing should come back.
		const record = { id: 7, status: 'failed' };
		if (
			!(cventEndpointSchemas[c.id].output as z.ZodType).safeParse(record)
				.success
		) {
			prepare(c);
			mock.mockResolvedValueOnce(Response.json(record));
			await expect(call(c.id, c.args)).rejects.toThrow(
				'Check the outcome before retrying.',
			);
		}
	}
});

it('takes no message, refusal in words or error code for a finished change', async () => {
	const changes = wire.filter(
		(c) => c.risk !== 'read' && c.accept === 'application/json',
	);
	expect(changes.length).toBeGreaterThan(0);
	for (const c of changes)
		for (const body of [
			{ message: 'Not saved' },
			{ message: 'Not saved', request_id: 'r1' },
			// Only a change that needs no answer at all is done with an empty record.
			...((routes[c.id] as Route).empty ? [] : [{}]),
			{ status: 'rejected' },
			{ status: 'declined', message: 'Not saved' },
			{ code: 400, message: 'Not saved' },
			{ status: 422 },
			{ id: '' },
			{ id: ' ' },
		]) {
			prepare(c);
			mock.mockResolvedValueOnce(Response.json(body));
			const error: Error & { body?: { message: string } } = await call(
				c.id,
				c.args,
			).then(
				() => new Error('no failure'),
				(e) => e,
			);
			// The body carries the same words, because a caller may read nothing else.
			for (const words of [error.message, error.body?.message]) {
				expect([c.id, body, words]).toEqual([
					c.id,
					body,
					expect.stringContaining('Check the outcome before retrying.'),
				]);
				expect(words).not.toContain('Not saved');
			}
		}
});

it('takes the plain reply to exactly what was sent', async () => {
	const changes = wire.filter((c) => c.plain);
	expect(changes.length).toBeGreaterThan(0);
	for (const c of changes) {
		prepare(c);
		mock.mockResolvedValueOnce(Response.json(c.plain));
		const words = await call(c.id, c.args).then(
			() => 'done',
			(e: Error) => e.message,
		);
		expect([c.id, words]).toEqual([c.id, 'done']);
	}
});

it('asks a reply to name the record and to show the values that were sent', async () => {
	const named = wire.flatMap((c) => {
		const { tells, shows }: Route = routes[c.id];
		return [
			...(tells ? [tells] : []),
			...Object.entries(shows ?? {}).flatMap(([place, name]) =>
				c.args[name] === undefined ? [] : [place],
			),
		].map((place) => ({ c, place }));
	});
	expect(named.length).toBeGreaterThan(0);
	for (const { c, place } of named)
		for (const wrong of [
			undefined,
			...((routes[c.id] as Route).tells === place ? [] : ['another']),
		]) {
			const reply = structuredClone(c.response) as object;
			const parts = place.split('.');
			const last = parts.pop()!;
			// The case for this route has a record at that place.
			const holder = parts.reduce<Record<string, unknown>>(
				(part, name) => part[name] as Record<string, unknown>,
				reply as Record<string, unknown>,
			);
			holder[last] = wrong;
			prepare(c);
			mock.mockResolvedValueOnce(Response.json(reply));
			await expect(call(c.id, c.args)).rejects.toThrow(
				'Check the outcome before retrying.',
			);
		}
});

it('asks for a line in the reply for each record that was sent', async () => {
	const listed = wire.filter((c) => (routes[c.id] as Route).lines);
	expect(listed.length).toBeGreaterThan(0);
	for (const c of listed) {
		// The case for this route has one record, and one line about it.
		const lines = c.response as unknown[];
		for (const some of [[], [...lines, lines[0]]]) {
			prepare(c);
			mock.mockResolvedValueOnce(Response.json(some));
			await expect(call(c.id, c.args)).rejects.toThrow(
				`its reply is about ${some.length} of 1`,
			);
		}
	}
});

it('does not take a bare false, 0 or word for a finished change', async () => {
	const changes = wire.filter(
		(c) =>
			c.risk !== 'read' &&
			c.accept === 'application/json' &&
			!SCALAR.includes(c.id),
	);
	expect(changes.length).toBeGreaterThan(0);
	for (const c of changes)
		for (const body of ['false', '0', '"Failed"']) {
			prepare(c);
			mock.mockResolvedValueOnce(new Response(body));
			await expect(call(c.id, c.args)).rejects.toThrow(
				'Check the outcome before retrying.',
			);
		}
});

it('says what went wrong without repeating the reply', async () => {
	const c = wire.find((v) => v.risk !== 'read') ?? wire[0]!;
	for (const [status, words] of [
		[404, 'no such record'],
		[503, 'server had a fault'],
	] as const) {
		prepare(c);
		mock.mockResolvedValueOnce(
			new Response('private customer text', { status }),
		);
		const error = await call(c.id, c.args).then(
			() => undefined,
			(e: Error) => e,
		);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({
			status,
			body: { message: expect.stringContaining(words) },
		});
		expect(error!.message).toContain(words);
		expect(JSON.stringify(error) + error!.message).not.toContain('private');
	}
});

it('takes no refusal inside a good status for a result', async () => {
	for (const c of wire) {
		const route: Route = routes[c.id];
		for (const body of [
			{ success: false },
			{ ok: false },
			...(route.mixed ? [] : [{ error: 'private' }, { errors: ['private'] }]),
		]) {
			prepare(c);
			mock.mockResolvedValueOnce(Response.json(body));
			const error: Error = await call(c.id, c.args).then(
				() => new Error('no failure'),
				(e) => e,
			);
			expect(error.message).toContain('the answer reports an error');
			expect(error.message).not.toContain('private');
		}
	}
});

it('tells a refused change from a record whose own status is "Failed"', async () => {
	const changes = wire.filter(
		(c) => c.risk !== 'read' && c.accept === 'application/json',
	);
	expect(changes.length).toBeGreaterThan(0);
	for (const c of changes) {
		for (const status of ['error', 'failed'])
			for (const more of [{}, { request_id: 'r1' }, { id: null }]) {
				prepare(c);
				mock.mockResolvedValueOnce(Response.json({ status, ...more }));
				await expect(call(c.id, c.args)).rejects.toThrow(
					'the answer reports an error',
				);
			}
		prepare(c);
		mock.mockResolvedValueOnce(Response.json({ id: 7, status: 'Failed' }));
		const words = await call(c.id, c.args).then(
			() => 'done',
			(e: Error) => e.message,
		);
		expect(words).not.toContain('the answer reports an error');
	}
});

it('warns about an unclear write and hides the cause', async () => {
	for (const c of wire.filter((v) => v.risk !== 'read')) {
		prepare(c);
		mock.mockRejectedValueOnce(new Error('private address'));
		const error: Error = await call(c.id, c.args).then(
			() => new Error('no failure'),
			(e) => e,
		);
		expect(error.message).toContain('Check the outcome before retrying.');
		expect(error.message).not.toContain('private');
	}
});

const build = (ctx: object) =>
	Promise.resolve(
		plugin.keyBuilder!(
			{ tenantId: 'default', authType: 'api_key', ...ctx } as never,
			'endpoint',
		),
	);
it('uses options only for the default account and refuses a broken key', async () => {
	const stored = await build({
		hasExplicitAccount: false,
		keys: {
			get_client_id: async () => 'stored',
			get_client_secret: async () => 'secret',
		},
	});
	expect(JSON.parse(String(stored))).toMatchObject({ clientId: 'stored' });
	for (const scope of [
		{},
		{ hasExplicitAccount: true },
		{ hasExplicitAccount: false, tenantId: 'other' },
		{ hasExplicitAccount: false, keys: { get_client_id: async () => 'a\nb' } },
	])
		await expect(build(scope)).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

const PATHS: Partial<Record<Id, readonly string[]>> = {
	'appointments.listAvailableTimes': ['appointmentEventId'],
	'appointments.listTypes': ['appointmentEventId'],
	'appointments.create': ['appointmentEventId'],
	'appointments.update': ['appointmentEventId', 'apptId'],
	'appointments.cancel': ['appointmentEventId', 'apptId'],
	'appointments.listLocations': ['appointmentEventId'],
	'appointments.get': ['appointmentId'],
	'attendees.getEngagement': ['insightId'],
	'attendees.get': ['attendeeId'],
	'attendees.update': ['attendeeId'],
	'attendees.setEmailSubscription': ['attendeeId'],
	'attendees.setInternalAnswer': ['attendeeId'],
	'attendees.listOptionalItems': ['attendeeId'],
	'segments.get': ['audienceSegmentId'],
	'segments.update': ['audienceSegmentId'],
	'segments.delete': ['audienceSegmentId'],
	'segments.listAttendees': ['audienceSegmentId'],
	'segments.addAttendee': ['audienceSegmentId', 'attendeeId'],
	'segments.removeAttendee': ['audienceSegmentId', 'attendeeId'],
	'contactGroups.get': ['groupId'],
	'contactGroups.delete': ['groupId'],
	'contactGroups.listContacts': ['groupId'],
	'contactGroups.addContact': ['groupId', 'contactId'],
	'contactGroups.removeContact': ['groupId', 'contactId'],
	'contacts.getObfuscationStatus': ['obfuscateId'],
	'contacts.getHistory': ['contactId'],
	'contacts.get': ['contactId'],
	'contacts.update': ['contactId'],
	'contacts.setOptOut': ['contactId'],
	'contacts.delete': ['contactId'],
	'contacts.setCustomField': ['contactId', 'customFieldId'],
	'contacts.merge': ['contactId'],
	'contacts.obfuscate': ['contactId'],
	'contacts.listRelated': ['contactId'],
	'contacts.addRelated': ['contactId', 'relatedContactId'],
	'contacts.removeRelated': ['contactId', 'relatedContactId'],
	'customFields.get': ['customFieldId'],
	'events.listQuestionChoices': ['questionId'],
	'eventRoles.unassign': ['assignmentId'],
	'events.getCreationStatus': ['eventCreationId'],
	'events.getCopyStatus': ['eventCopyId'],
	'emails.getSendStatus': ['emailRequestId'],
	'events.get': ['eventId'],
	'events.update': ['eventId'],
	'budgets.listItems': ['eventId'],
	'budgets.createItem': ['eventId'],
	'budgets.updateItem': ['eventId', 'budgetItemId'],
	'budgets.listTotals': ['eventId'],
	'events.checkIn': ['eventId'],
	'events.undoCheckIn': ['eventId', 'attendeeId'],
	'events.copy': ['eventId'],
	'events.setCustomField': ['eventId', 'customFieldId'],
	'discounts.list': ['eventId'],
	'discounts.create': ['eventId'],
	'discounts.listAgendaItems': ['eventId'],
	'discounts.update': ['eventId', 'discountId'],
	'discounts.linkAgendaItem': ['eventId', 'discountId', 'agendaItemId'],
	'discounts.unlinkAgendaItem': ['eventId', 'discountId', 'agendaItemId'],
	'events.listDonationItems': ['eventId'],
	'emails.listForEvent': ['eventId'],
	'travel.listFlights': ['eventId'],
	'travel.listAirRequests': ['eventId'],
	'travel.listHotelRequests': ['eventId'],
	'exhibitors.listCategories': ['eventId'],
	'exhibitors.assignCategory': [
		'eventId',
		'exhibitorCategoryId',
		'exhibitorId',
	],
	'exhibitors.removeCategory': [
		'eventId',
		'exhibitorCategoryId',
		'exhibitorId',
	],
	'exhibitors.listQuestions': ['eventId'],
	'exhibitors.list': ['eventId'],
	'exhibitors.create': ['eventId'],
	'exhibitors.get': ['eventId', 'exhibitorId'],
	'exhibitors.update': ['eventId', 'exhibitorId'],
	'exhibitors.delete': ['eventId', 'exhibitorId'],
	'exhibitors.listAdmins': ['eventId', 'exhibitorId'],
	'exhibitors.addAdmin': ['eventId', 'exhibitorId'],
	'exhibitors.listBoothStaff': ['eventId', 'exhibitorId'],
	'exhibitors.addBoothStaff': ['eventId', 'exhibitorId'],
	'exhibitors.removeBoothStaff': ['eventId', 'exhibitorId', 'boothstaffId'],
	'exhibitors.listAnswers': ['eventId', 'exhibitorId'],
	'events.listFeatures': ['eventId'],
	'events.setFeature': ['eventId', 'type'],
	'events.launchFeature': ['eventId', 'type'],
	'events.listFeeItems': ['eventId'],
	'events.listInvitationLists': ['eventId'],
	'events.listMembershipItems': ['eventId'],
	'orders.listForEvent': ['eventId'],
	'orders.listItemsForEvent': ['eventId'],
	'events.listPlanningDocuments': ['eventId'],
	'events.listQuantityItems': ['eventId'],
	'events.listRegistrationPaths': ['eventId'],
	'events.listRegistrationTypes': ['eventId'],
	'events.updateRegistrationType': ['eventId', 'registrationTypeId'],
	'seating.list': ['eventId'],
	'seating.listAssignments': ['eventId'],
	'seating.listTables': ['eventId', 'seatingId'],
	'sessions.listLocations': ['eventId'],
	'sessions.addLocation': ['eventId'],
	'exhibitors.listSponsorshipLevels': ['eventId'],
	'surveys.listForEvent': ['eventId'],
	'surveys.listEventQuestions': ['eventId', 'surveyId'],
	'surveys.listEventRespondents': ['eventId', 'surveyId'],
	'surveys.listEventResponses': ['eventId', 'surveyId'],
	'events.listTaxes': ['eventId'],
	'transactions.listForEvent': ['eventId'],
	'transactions.recordOffline': ['eventId'],
	'transactions.listItemsForEvent': ['eventId'],
	'events.listUserGroups': ['eventId'],
	'events.addUserGroup': ['eventId', 'userGroupId'],
	'events.removeUserGroup': ['eventId', 'userGroupId'],
	'events.listVouchers': ['eventId'],
	'events.listVoucherAttendees': ['eventId', 'voucherId'],
	'events.listWeblinks': ['eventId'],
	'meetingRequests.list': ['formId'],
	'meetingRequests.get': ['formId', 'requestId'],
	'orders.get': ['orderId'],
	'orders.listItems': ['orderId'],
	'orders.updateQuantityItem': ['quantityItemId'],
	'sessions.get': ['sessionId'],
	'sessions.update': ['sessionId'],
	'sessions.delete': ['sessionId'],
	'sessions.undoCheckIn': ['sessionId', 'attendeeId'],
	'sessions.checkIn': ['sessionId'],
	'sessions.updateCheckIn': ['sessionId'],
	'sessions.setCustomField': ['sessionId', 'customFieldId'],
	'sessions.listDocuments': ['sessionId'],
	'sessions.registerAttendee': ['sessionId', 'attendeeId'],
	'sessions.unregisterAttendee': ['sessionId', 'attendeeId'],
	'sessions.listSpeakers': ['sessionId'],
	'sessions.assignSpeaker': ['sessionId', 'speakerId'],
	'sessions.removeSpeaker': ['sessionId', 'speakerId'],
	'speakers.update': ['speakerId'],
	'speakers.delete': ['speakerId'],
	'speakers.listSessions': ['speakerId'],
	'surveys.listEmailTemplates': ['surveyId'],
	'surveys.listStandaloneQuestions': ['surveyId'],
	'surveys.listStandaloneRespondents': ['surveyId'],
	'surveys.sendEmail': ['surveyId', 'respondentId', 'emailTemplateId'],
	'transactions.get': ['transactionId'],
};
const LISTS: readonly Id[] = [
	'events.listAdmissionItems',
	'appointments.listAttendees',
	'appointments.listEvents',
	'appointments.listAvailableTimes',
	'appointments.listTypes',
	'appointments.listLocations',
	'appointments.list',
	'attendees.listDurations',
	'attendees.listEngagement',
	'attendees.list',
	'attendees.listActivities',
	'attendees.listActivityTypes',
	'attendees.listOptionalItems',
	'segments.list',
	'segments.listAttendees',
	'emails.listBounces',
	'budgets.listVendors',
	'contactGroups.list',
	'contactGroups.listContacts',
	'contacts.listTypes',
	'contacts.list',
	'contacts.getHistory',
	'contacts.listRelated',
	'customFields.list',
	'emails.list',
	'events.listQuestions',
	'events.listQuestionChoices',
	'eventRoles.list',
	'events.list',
	'budgets.listItems',
	'budgets.listTotals',
	'discounts.list',
	'discounts.listAgendaItems',
	'events.listDonationItems',
	'emails.listForEvent',
	'travel.listFlights',
	'travel.listAirRequests',
	'travel.listHotelRequests',
	'exhibitors.listCategories',
	'exhibitors.listQuestions',
	'exhibitors.list',
	'exhibitors.listAdmins',
	'exhibitors.listBoothStaff',
	'exhibitors.listAnswers',
	'events.listFeatures',
	'events.listFeeItems',
	'events.listInvitationLists',
	'events.listMembershipItems',
	'orders.listForEvent',
	'orders.listItemsForEvent',
	'events.listPlanningDocuments',
	'events.listQuantityItems',
	'events.listRegistrationPaths',
	'events.listRegistrationTypes',
	'seating.list',
	'seating.listAssignments',
	'seating.listTables',
	'sessions.listLocations',
	'exhibitors.listSponsorshipLevels',
	'surveys.listForEvent',
	'surveys.listEventQuestions',
	'surveys.listEventRespondents',
	'surveys.listEventResponses',
	'events.listTaxes',
	'transactions.listForEvent',
	'transactions.listItemsForEvent',
	'events.listUserGroups',
	'events.listVouchers',
	'events.listVoucherAttendees',
	'events.listWeblinks',
	'exhibitors.listLeads',
	'meetingRequests.listForms',
	'meetingRequests.list',
	'orders.list',
	'orders.listItems',
	'sessions.listCategories',
	'sessions.list',
	'sessions.listAttendance',
	'sessions.listRegistrants',
	'sessions.listDocuments',
	'sessions.listSpeakers',
	'speakers.listCategories',
	'speakers.list',
	'speakers.listSessions',
	'surveys.listStandalone',
	'surveys.listStandaloneResponses',
	'surveys.listEmailTemplates',
	'surveys.listStandaloneQuestions',
	'surveys.listStandaloneRespondents',
	'surveys.list',
	'transactions.list',
	'account.getUsage',
];
// Changes whose documented reply is a word or a number.
const SCALAR: readonly string[] = [];
// Checked in their own test file.
const UNSENT: readonly string[] = [];
