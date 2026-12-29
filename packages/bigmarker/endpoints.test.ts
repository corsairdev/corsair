import { readFileSync } from 'node:fs';
import type { ApiError } from 'corsair/http';
import type { z } from 'zod';
import {
	endpointMeta,
	endpointSchemas,
	endpoints as endpointTree,
} from './endpoints';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';
import { errorHandlers } from './error-handlers';

// Requests and replies differ by operation. Each one goes through its own schema.
type Value = z.infer<ReturnType<typeof z.json>>;
type Json = Record<string, Value>;
type Case = {
	id: string;
	method: string;
	url: string;
	args: Json;
	response: Value;
	/** Set when the plugin leaves a credential out of the reply. */
	result?: Value;
	status?: number;
	headers?: Record<string, string>;
	body?: Value;
	/** What the operation looks up before its change. */
	before?: { method: string; url: string; response: Value }[];
};
const load = (file: string) =>
	JSON.parse(readFileSync(__dirname + '/' + file, 'utf8'));
const cases: Case[] = load('wire.json');
const examples: { requests: [string, Json][]; replies: [string, Value][] } =
	load('examples.json');
const key = 'mock-access';
const credential = (key: string) =>
	JSON.stringify({ key, base: 'https://www.bigmarker.com' });
const reply = (body: Value, init?: ResponseInit) =>
	body === null
		? new Response(null, { status: 204, ...init })
		: Response.json(body, init);

function call(
	id: string,
	args: Json,
	ctx: object = { key: credential(key) },
): Promise<Value> {
	const [group, action] = id.split('.') as [string, string];
	// The fixture names the operation, so its input type is only known at run time.
	const tree = endpointTree as unknown as Record<
		string,
		Record<string, (ctx: object, args: Json) => Promise<Value>>
	>;
	return tree[group]![action]!(ctx, args);
}
const mock = () => jest.spyOn(globalThis, 'fetch');
const byId: Record<string, Route> = routes;
const byRisk = (risk: string) =>
	cases.find((c) => byId[c.id]!.riskLevel === risk && !c.before)!;
// Lets every look-up before a change succeed, then answers the change itself.
function answer(c: Case, response: Response) {
	const spy = mock();
	for (const look of c.before ?? [])
		spy.mockResolvedValueOnce(reply(look.response));
	return spy.mockResolvedValueOnce(response);
}
// Resolves with the refusal, so its fields can be checked.
const refusal = (c: Case): Promise<ApiError> =>
	call(c.id, c.args).then(
		() => {
			throw new Error(c.id + ' was not refused');
		},
		(error: ApiError) => {
			// A caller gets to see the body. An error without a status says that the change went
			// out, so an approval for one call is not given back.
			if (error.status !== undefined)
				expect(error.body).toEqual({ message: error.message });
			else
				expect(error.message).toMatch(/Check the outcome|Look at the record/);
			return error;
		},
	);

it('has a request fixture for every route', () => {
	expect(cases.map((c) => c.id).sort()).toEqual(Object.keys(routes).sort());
	expect(Object.keys(endpointMeta).sort()).toEqual(
		Object.keys(endpointSchemas).sort(),
	);
});

it.each(cases)('$id sends $method and reads the reply', async (c) => {
	const spy = answer(
		c,
		reply(c.response, c.status ? { status: c.status } : undefined),
	);
	expect(await call(c.id, c.args)).toEqual(
		byId[c.id]!.empty ? null : (c.result ?? c.response),
	);
	expect(
		spy.mock.calls
			.slice(0, -1)
			.map(([url, init]) => [init?.method, String(url)]),
	).toEqual((c.before ?? []).map((look) => [look.method, look.url]));
	// fetch refuses what a mock takes, such as a GET with a body.
	for (const [sentTo, options] of spy.mock.calls)
		expect(() => new Request(sentTo, options)).not.toThrow();
	const [url, init] = spy.mock.calls.at(-1)!;
	expect(String(url)).toBe(c.url);
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('API-KEY')).toBe(key);
	expect(headers.get('Accept')).toBe(
		byId[c.id]!.binary ? '*/*' : 'application/json',
	);
	expect(headers.get('Content-Type')).toBe(
		byId[c.id]!.form
			? 'application/x-www-form-urlencoded'
			: c.method === 'GET'
				? null
				: 'application/json',
	);
	for (const [name, value] of Object.entries(c.headers ?? {}))
		expect(headers.get(name)).toBe(value);
	const text = String(init?.body ?? '');
	const sent = byId[c.id]!.form
		? Object.fromEntries(new URLSearchParams(text))
		: text && JSON.parse(text);
	expect(sent || undefined).toEqual(c.body);
});

it('takes the request examples in the reference', () => {
	expect(examples.requests.length).toBeGreaterThan(0);
	for (const [id, args] of examples.requests) {
		const { input } = endpointSchemas[id as keyof typeof endpointSchemas];
		expect([id, input.safeParse(args).error?.issues]).toEqual([id, undefined]);
	}
});
it('takes the reply examples in the reference', () => {
	expect(examples.replies.length).toBeGreaterThan(0);
	for (const [id, body] of examples.replies) {
		const { output } = endpointSchemas[id as keyof typeof endpointSchemas];
		expect([id, output.safeParse(body).error?.issues]).toEqual([id, undefined]);
	}
});

it('refuses a malformed token before a request and never repeats it', async () => {
	const spy = mock();
	const c = byRisk('read');
	for (const bad of ['bad key', 'bad\nkey', 'clé', '']) {
		const error = await call(c.id, c.args, { key: credential(bad) }).catch(
			(e) => e,
		);
		expect(error).toBeInstanceOf(Error);
		if (bad) expect(String(error)).not.toContain(bad);
	}
	expect(spy).not.toHaveBeenCalled();
});
it('keeps path values inside their segment', async () => {
	const spy = mock();
	const bad = [
		...['', '.', '..', '%2e%2e', '%252e%252e', '%2E.', 'a/b', '../a', 'a\\b'],
		...['a%2Fb', 'a%252Fb', 'a%5Cb', 'a?b=1', 'a#b', ' ', 'a\tb', 'a\nb', ' a'],
	];
	const paths: [string, Json, string][] = [
		...cases.map((c): [string, Json, string] => [
			c.id,
			c.args,
			byId[c.id]!.path,
		]),
	];
	let checked = 0;
	for (const [id, args, path] of paths)
		for (const [, field] of path.matchAll(/\{(\w+)\}/g))
			for (const value of bad) {
				checked++;
				await expect(call(id, { ...args, [field!]: value })).rejects.toThrow(
					'input at ' + field,
				);
			}
	expect(checked).toBeGreaterThan(0);
	expect(spy).not.toHaveBeenCalled();
});
const find = (id: string) => cases.find((c) => c.id === id)!;
const lastBody = (spy: ReturnType<typeof mock>) =>
	String(spy.mock.calls.at(-1)![1]?.body);
it('keeps a refusal apart from a key that is not accepted', async () => {
	const c = find('conferences.get');
	for (const [body, status, text] of [
		[{ error: 'Missing or invalid API key' }, 401, 'The key is not accepted'],
		[{ error: 'Missing or invalid API key.' }, 401, 'The key is not accepted'],
		[
			{ error: 'You don’t have access to this channel' },
			403,
			"You don't have access",
		],
		[
			{ error: 'This is not a recurring conference.' },
			409,
			'This is not a recurring conference',
		],
		[
			{ error: 'This recording is already published.' },
			409,
			'already published',
		],
		[
			{ type: 'premium_channel_required', message: 'x' },
			402,
			'upgrade your account',
		],
		[
			{ type: 'conference_already_cancelled', message: 'x' },
			409,
			'has already been cancelled',
		],
		[
			{
				error:
					"The presenter email you provided is not in our system. To create a new presenter profile, please provide the presenter's first name, last name, and temporary password.",
			},
			403,
			'Send new_to_bigmarker',
		],
		[{ error: 'private words' }, 403, 'Your user is not allowed'],
		// Three sentences share this code, so none of them is picked.
		[
			{ type: 'conflicting_auto_unpublish_params' },
			403,
			'says conflicting_auto_unpublish_params',
		],
	] as const) {
		mock().mockResolvedValueOnce(Response.json(body, { status: 401 }));
		const error = await refusal(c);
		expect(error).toMatchObject({ status });
		expect(error.message).toContain(text);
		expect(error.message).not.toContain('private');
	}
	for (const body of ['', '<html>', '{}']) {
		mock().mockResolvedValueOnce(new Response(body, { status: 401 }));
		const error = await refusal(c);
		expect(error).toMatchObject({ status: 401 });
		expect(error.message).toContain('gave no reason. The key can be wrong');
	}
	mock().mockResolvedValueOnce(
		Response.json({ error: { type: 'conference_ended' } }, { status: 400 }),
	);
	expect((await refusal(find('conferences.cancel'))).message).toContain(
		'ended',
	);
});
it.each<[string, Json]>([
	[
		'conferences.cancel',
		{ conference_id: 'a1b2c3d4e5f6', status: 'scheduled' },
	],
	[
		'registrations.cancel',
		{ registration_id: 'r1', registration_status: 'confirmed' },
	],
	['registrations.setWaitlistStatus', { waitlist_status: 'denied' }],
	['registrations.checkIn', { status: 'checked_out' }],
	['registrations.undoCheckIn', { status: 'checked_in' }],
	[
		'recordings.publish',
		{ published_status: 'Your recording is now unpublished.' },
	],
	['registrationLists.enable', { block_list: 'enable', allow_list: 'disable' }],
	['polls.setState', { status: 'failed', message: 'x' }],
	['reports.refresh', { status: 'failed' }],
])('does not take the wrong outcome of %s for done', async (id, body) => {
	mock().mockResolvedValueOnce(Response.json(body));
	expect((await refusal(find(id))).message).toContain('Check the outcome');
});
it('reads the sentence that BigMarker sends for added sessions', async () => {
	const c = find('series.addSessions');
	const said =
		'{ "Sessions s1, s2 have been succesfully added to Series New Series" }';
	mock().mockResolvedValueOnce(new Response(said));
	expect(await call(c.id, c.args)).toBeNull();
	mock().mockResolvedValueOnce(new Response('{ "Nothing was added" }'));
	expect((await refusal(c)).message).toContain("couldn't be read");
	mock().mockResolvedValueOnce(new Response(said, { status: 500 }));
	expect(await refusal(c)).toMatchObject({ status: 500 });
});
it('sends each call in the format the reference shows', async () => {
	const spy = mock().mockImplementation(async () => new Response(''));
	const type = () =>
		new Headers(spy.mock.calls.at(-1)![1]?.headers).get('Content-Type');
	await call('registrations.create', {
		id: 'a1',
		email: 'jane+x@acme.test',
		first_name: 'Jane',
		last_name: 'Doe',
		custom_fields: { a924c219b209: 'yes & no' },
		show_full_data: true,
	}).catch(() => {});
	expect(type()).toBe('application/x-www-form-urlencoded');
	expect(lastBody(spy)).toBe(
		'id=a1&email=jane%2Bx%40acme.test&first_name=Jane&last_name=Doe&custom_fields=%7B%22a924c219b209%22%3A%22yes+%26+no%22%7D&show_full_data=true',
	);
	// Reading the list and adding to it share an address: only emails makes the difference.
	await call('registrationLists.list', {
		conference_id: 'a1',
		list_type: 'allow_list',
	}).catch(() => {});
	expect(lastBody(spy)).toBe('list_type=allow_list');
	await call('registrationLists.remove', {
		conference_id: 'a1',
		list_type: 'allow_list',
		emails: ['a@acme.test', '*@acme.test'],
	});
	expect(lastBody(spy)).toBe(
		'list_type=allow_list&emails=a%40acme.test%2C*%40acme.test',
	);
});
it('emails a new presenter only when asked, and never shows the password it makes', async () => {
	const spy = mock().mockImplementation(async () =>
		Response.json({ member_id: 'm1' }),
	);
	const body = {
		conference_id: 'a1',
		name: 'Jane',
		presenter_email: 'jane@acme.test',
	};
	const off = {
		send_presenter_invitation_email_on_create: false,
		schedule_presenter_reminder_email_on_create: false,
		add_to_channel_subscriber_list: false,
	};
	await call('presenters.create', { body });
	expect(JSON.parse(lastBody(spy))).toEqual({ ...off, ...body });
	await call('presenters.create', {
		body: { ...body, send_presenter_invitation_email_on_create: true },
	});
	expect(JSON.parse(lastBody(spy))).toEqual({
		...off,
		...body,
		send_presenter_invitation_email_on_create: true,
	});
	const made = new Set<string>();
	for (let i = 0; i < 2; i++) {
		const reply = await call('presenters.create', {
			body: {
				...body,
				presenter_first_name: 'Jane',
				presenter_last_name: 'Doe',
				new_to_bigmarker: true,
			},
		});
		const { presenter_temporary_password: password, ...rest } = JSON.parse(
			lastBody(spy),
		);
		expect(password).toHaveLength(26);
		made.add(password);
		expect(rest.new_to_bigmarker).toBeUndefined();
		expect(JSON.stringify(reply)).not.toContain(password);
	}
	expect(made.size).toBe(2);
});
it('deletes only a channel that is under the one it is given', async () => {
	const c = find('channels.deleteSubchannel');
	const [look] = c.before!;
	for (const args of [
		{ channel_url: 'my-channel', parent_channel_url: 'my-channel' },
		{ channel_url: 'other', parent_channel_url: 'my-channel' },
	]) {
		const spy = mock();
		spy.mockClear();
		spy.mockResolvedValueOnce(Response.json(look!.response));
		await expect(call(c.id, args)).rejects.toThrow('sent nothing');
		expect(spy.mock.calls.map(([, init]) => init?.method)).toEqual(['GET']);
	}
});
it('tries the second address of a file only when the first is not there', async () => {
	const c = find('files.delete');
	const spy = mock();
	spy.mockClear();
	spy
		.mockResolvedValueOnce(
			Response.json({ error: 'Not Found!' }, { status: 404 }),
		)
		.mockResolvedValueOnce(Response.json(c.response));
	expect(await call(c.id, c.args)).toBeNull();
	expect(spy.mock.calls.map(([url]) => String(url))).toEqual([
		c.url,
		c.url.replace('/upload_file', ''),
	]);
	spy.mockResolvedValueOnce(Response.json({}, { status: 500 }));
	expect(await refusal(c)).toMatchObject({ status: 500 });
});
it('sends the saved privacy and recording access along with every change', async () => {
	for (const id of ['conferences.update', 'conferences.setWebhooks']) {
		const c = find(id);
		const saved = c.before![0]!.response as Json;
		const spy = mock();
		// What the change itself names wins over what is saved.
		if (id === 'conferences.update') {
			answer(c, Response.json({ id: c.args.conference_id! }));
			await call(id, {
				...c.args,
				body: { privacy: 'public', duration_minutes: 30 },
			});
			expect(JSON.parse(lastBody(spy))).toMatchObject({
				privacy: 'public',
				duration_minutes: 30,
				who_can_watch_recording: 'channel_admin_only',
			});
		}
		for (const name of ['privacy', 'who_can_watch_recording']) {
			spy.mockClear();
			spy.mockResolvedValueOnce(Response.json({ ...saved, [name]: null }));
			const error = await refusal(c);
			expect(error).toMatchObject({ status: 400, statusText: 'Not sent' });
			expect(error.message).toContain('does not show ' + name);
			expect(spy.mock.calls.map(([, init]) => init?.method)).toEqual(['GET']);
		}
		// A room that is always open has no length that an update takes.
		answer(
			{
				...c,
				before: [{ ...c.before![0]!, response: { ...saved, duration: 1440 } }],
			},
			Response.json(c.response),
		);
		await call(id, c.args);
		expect(JSON.parse(lastBody(spy)).duration_minutes).toBeUndefined();
	}
});
it('takes the webhooks that should stay together with another change', async () => {
	const c = find('conferences.update');
	const hook = 'https://hooks.acme.test/bigmarker';
	const hooks = {
		enable_new_reg_webhook: true,
		new_reg_webhook_url: hook,
		webhook_url: hook,
	};
	const spy = mock();
	answer(
		c,
		Response.json({
			id: c.args.conference_id!,
			title: 'New',
			webhook_url: hook,
		}),
	);
	expect(
		await call(c.id, { ...c.args, body: { title: 'New', ...hooks } }),
	).toMatchObject({
		webhook_url: 'https://hooks.acme.test/***',
	});
	expect(JSON.parse(lastBody(spy))).toMatchObject({
		title: 'New',
		privacy: 'private',
		...hooks,
	});
});
it('sends back only settings that the update takes', async () => {
	const c = find('conferences.update');
	const look = c.before![0]!;
	const saved = look.response as Json;
	const spy = mock();
	const change = (settings: Json, body: Json = { title: 'New' }) => {
		const args = { ...c.args, body };
		// Also drops the reply that a change which never went out has left over.
		spy.mockReset();
		const before = [{ ...look, response: { ...saved, ...settings } }];
		answer(
			{ ...c, before },
			Response.json({ id: c.args.conference_id!, webcast_mode: 'require' }),
		);
		return {
			done: () => call(c.id, args),
			refused: () => refusal({ ...c, args }),
		};
	};
	// The two ways the reference writes a value.
	await change({
		webcast_mode: 'require',
		send_reminder_emails_to_presenters: 'false',
	}).done();
	expect(JSON.parse(lastBody(spy))).toMatchObject({
		webcast_mode: 'required',
		send_reminder_emails_to_presenters: false,
	});
	for (const [name, value] of [
		['who_can_watch_recording', 'some new group'],
		['privacy', 'unlisted'],
		['privacy', { unexpected: 'object' }],
		['webcast_mode', 'other'],
		['registration_required_to_view_recording', 'sometimes'],
	] as [string, Value][]) {
		const error = await change({ [name]: value }).refused();
		expect(error).toMatchObject({ status: 400, statusText: 'Not sent' });
		expect(error.message).toMatch(
			typeof value === 'object'
				? /could not be read/
				: new RegExp('the saved ' + name),
		);
		expect(spy.mock.calls.map(([, init]) => init?.method)).toEqual(['GET']);
	}
	// A record beside a refusal is not what is saved.
	for (const no of [
		{ errors: ['private'] },
		{ success: 'false' },
		{ error: 'private' },
	] as Json[]) {
		const error = await change(no).refused();
		expect(error).toMatchObject({ status: 400, statusText: 'Not sent' });
		expect(spy.mock.calls.map(([, init]) => init?.method)).toEqual(['GET']);
	}
	await change({ errors: [], success: 'true' }).done();
	// What the person gives takes the place of the odd value.
	await change({ privacy: 'unlisted' }, { privacy: 'private' }).done();
	expect(JSON.parse(lastBody(spy)).privacy).toBe('private');
});
it('says that nothing was sent when the read before a change fails', async () => {
	for (const id of [
		'conferences.update',
		'conferences.setWebhooks',
		'meetingSpaces.update',
		'channels.deleteSubchannel',
	]) {
		const c = find(id);
		for (const [response, status] of [
			[Response.json({}, { status: 503 }), 400],
			[new Response('<html>'), 400],
			[Response.json({}, { status: 404 }), 404],
			[Response.json({}, { status: 429 }), 429],
		] as const) {
			const spy = mock();
			spy.mockClear();
			spy.mockResolvedValueOnce(response);
			const error = await refusal(c);
			expect(error).toMatchObject({ status });
			expect(spy).toHaveBeenCalledTimes(1);
			// Trying it again could take longer than an approval lasts.
			if (status === 429)
				expect(await errorHandlers.RATE_LIMIT.handler(error)).toEqual({
					maxRetries: 0,
				});
		}
	}
});
it('asks for the key when the saved one can not be used', async () => {
	const spy = mock();
	spy.mockClear();
	await expect(
		call('conferences.update', find('conferences.update').args, {
			key: credential('a b'),
		}),
	).rejects.toThrow('auth-missing:bigmarker');
	expect(spy).not.toHaveBeenCalled();
});
it.each<[string, Json, Json, string]>([
	['conferences.update', { title: 'New' }, { title: 'Old' }, 'title'],
	[
		'conferences.update',
		{ title: 'New' },
		{ who_can_watch_recording: 'everyone' },
		'who_can_watch_recording',
	],
	[
		'conferences.create',
		{ channel_id: 'c1', title: 'Demo', privacy: 'private' },
		{ privacy: 'public' },
		'privacy',
	],
	[
		'meetingSpaces.update',
		{ title: 'Room', url: 'acme-team', knock_to_enter: 'Closed' },
		{ knock_to_enter: 'Open' },
		'knock_to_enter',
	],
	[
		'presenters.setRights',
		{ can_manage: false },
		{ can_manage: true },
		'can_manage',
	],
])(
	'%s with %j is not done when the reply shows %j',
	async (id, body, shown, name) => {
		const c = find(id);
		answer(
			c,
			Response.json({
				...(c.response as Json),
				title: (body.title ?? null) as Value,
				...shown,
			}),
		);
		const error = await refusal({ ...c, args: { ...c.args, body } });
		// The change went out, so an approval for it must stay used.
		expect(error.status).toBeUndefined();
		expect(error.message).toContain('now shows another ' + name + '. Look at');
	},
);
it('takes only the documented words for a finished deletion', async () => {
	for (const c of cases.filter((x) => byId[x.id]!.empty)) {
		for (const success of [
			'Nothing was deleted',
			'Not deleted',
			'false',
			'Your handout has not been deleted!',
			'x',
		]) {
			answer(c, Response.json({ success }));
			expect((await refusal(c)).message).toContain('Check the outcome');
		}
		for (const success of [
			'Your handout has been deleted!',
			'Your file has been successfully deleted!',
			'Successfully added!',
		]) {
			answer(c, Response.json({ success }));
			expect(await call(c.id, c.args)).toBeNull();
		}
	}
});
const JOIN = 'https://www.bigmarker.com/acme/tour?bmid=private';
it('shows no personal link or BMID in any read', async () => {
	const person = {
		email: 'jane@acme.test',
		enter_url: JOIN,
		bmid: 'private',
		BMID: 'private',
	};
	for (const [id, args, body] of [
		[
			'registrations.list',
			{ conference_id: 'a1' },
			{ registrations: [person] },
		],
		[
			'registrations.listWithFields',
			{ conference_id: 'a1' },
			{ registrations: [person] },
		],
		[
			'registrations.listForChannel',
			{ channel_url: 'acme' },
			{ registrations: [person] },
		],
		[
			'admins.list',
			{ channel_url: 'acme' },
			[{ admin_id: 'd1', bmid: 'private' }],
		],
		[
			'presenters.list',
			{ conference_id: 'a1' },
			{ presenters: [{ presenter_id: 'p1', presenter_url: JOIN }] },
		],
		[
			'reports.registrations',
			{ conference_id: 'a1' },
			{ registrations: [person] },
		],
		[
			'reports.chats',
			{ conference_id: 'a1' },
			{ chats: [{ ...person, chat: 'hi' }] },
		],
	] as [string, Json, Value][]) {
		mock().mockResolvedValueOnce(Response.json(body));
		expect(JSON.stringify(await call(id, args))).not.toContain('private');
	}
	// Someone who is registered here gets their link from the one who registers them.
	const c = find('registrations.create');
	mock().mockResolvedValueOnce(
		Response.json({ conference_url: JOIN, conference_registration: person }),
	);
	expect(await call(c.id, c.args)).toEqual({
		conference_url: JOIN,
		conference_registration: { email: 'jane@acme.test' },
	});
});
it('gives the link of the one person who was asked for', async () => {
	const args = { conference_id: 'a1', email: 'jane@acme.test' };
	const other = {
		email: 'xjane@acme.test',
		enter_url: 'https://www.bigmarker.com/private',
	};
	const jane = {
		email: 'Jane@acme.test',
		enter_url: JOIN,
		conference_id: 'a1',
	};
	mock().mockResolvedValueOnce(Response.json({ registrations: [other, jane] }));
	expect(await call('registrations.revealJoinLink', args)).toEqual({
		links: [{ conference_id: 'a1', enter_url: JOIN }],
	});
	for (const registrations of [[], [other], [{ email: 'jane@acme.test' }]]) {
		mock().mockResolvedValueOnce(Response.json({ registrations }));
		const error = await call('registrations.revealJoinLink', args).catch(
			(e) => e,
		);
		expect(error).toMatchObject({ status: 404 });
		expect(String(error)).not.toContain('jane');
	}
});
it.each<[string, Json, string, Value[], Value[]]>([
	[
		'conferences.update',
		{ conference_id: 'a1', body: {} },
		'auto_unpublish_after',
		['never', 'specific', '48'],
		['soon', '2 days', '-1'],
	],
	[
		'conferences.update',
		{ conference_id: 'a1', body: {} },
		'banner_filter_percentage',
		['0', '0.6', '0.25'],
		['0.7', '1', '60%'],
	],
	[
		'conferences.update',
		{ conference_id: 'a1', body: {} },
		'sub_url',
		['product-tour', 'tour_2'],
		['a b', 'a/b', 'ü'],
	],
	[
		'conferences.update',
		{ conference_id: 'a1', body: {} },
		'duration_minutes',
		[1, 720, '45'],
		[0, 721, '45 min'],
	],
	[
		'conferences.update',
		{ conference_id: 'a1', body: {} },
		'recurring_start_times',
		[['2027-01-20 15:00:00+02:00'], ['2027-01-20 15:00-05:00']],
		[['2027-01-20 15:00'], ['2027-02-30 15:00:00+02:00'], []],
	],
	[
		'meetingSpaces.update',
		{ meeting_space_id: 'm1', body: { title: 'Room', knock_to_enter: 'Open' } },
		'url',
		['acme', 'acme-team-2', 'A'],
		['-acme', 'acme-', 'acme.team', ''],
	],
	[
		'series.addSessions',
		{ body: { series_id: 's1' } },
		'session_ids',
		['a1', 'a1,b2', 'a1 , b2'],
		['', 'a1,', 'a1 b2'],
	],
	[
		'channels.addToList',
		{ channel_id: 'c1', body: { list_type: 'block_list' } },
		'emails',
		['a@acme.test', '*@acme.test, b@acme.test'],
		['*', '*@*', '*@*.*', 'a@*.*', 'acme.test', ''],
	],
])('%s with %j checks %s', (id, args, field, good, bad) => {
	const { input } = endpointSchemas[id as keyof typeof endpointSchemas];
	const takes = (value: Value) =>
		input.safeParse({
			...args,
			body: { ...(args.body as Json), [field]: value },
		}).success;
	expect(good.filter((value) => !takes(value))).toEqual([]);
	expect(bad.filter(takes)).toEqual([]);
});
it('takes a time zone by its full name only', () => {
	const { input } = endpointSchemas['channels.listLogins'];
	const takes = (time_zone: string) =>
		input.safeParse({ channel_id: 'acme', time_zone }).success;
	expect(
		[
			'UTC',
			'America/New_York',
			'America/Argentina/Buenos_Aires',
			'Etc/GMT+5',
		].filter((z) => !takes(z)),
	).toEqual([]);
	expect(['CST', 'America', 'New York'].filter(takes)).toEqual([]);
});
it('keeps its own defaults when a field is given as undefined', async () => {
	const spy = mock().mockImplementation(async () =>
		Response.json({ member_id: 'm1' }),
	);
	const input = {
		conference_id: 'a1',
		name: 'Jane',
		presenter_email: 'jane@acme.test',
	};
	const body = { ...input, add_to_channel_subscriber_list: undefined };
	// A caller in JavaScript can send undefined, which JSON does not have.
	await call('presenters.create', { body } as unknown as Json);
	expect(JSON.parse(lastBody(spy)).add_to_channel_subscriber_list).toBe(false);
});
it('hides what lets someone in as a presenter, and where webhooks go', async () => {
	const hook = 'https://hooks.acme.test/private';
	const page = {
		current_page: 1,
		conferences: [
			{
				id: 'a1',
				webhook_url: hook,
				new_reg_webhook_url: hook + '/..',
				presenters: [{ presenter_dial_in_passcode: 'private' }],
			},
			{
				id: 'a2',
				webhook_url: 'https://user:private@hooks.acme.test/',
				webinar_end_webhook_url: '',
			},
		],
	};
	mock().mockResolvedValueOnce(Response.json(page));
	const reply = await call('conferences.list', { page: 1 });
	expect(JSON.stringify(reply)).not.toContain('private');
	expect(reply).toMatchObject({
		conferences: [
			{
				webhook_url: 'https://hooks.acme.test/***',
				new_reg_webhook_url: 'https://hooks.acme.test/***',
			},
			{ webhook_url: 'https://hooks.acme.test/***' },
		],
	});
});
it('takes a page wherever the reply shows pages', async () => {
	const paged = cases.filter(
		(c) =>
			c.response &&
			/"(current_page|total_pages|page_count)":/.test(
				JSON.stringify(c.response),
			),
	);
	expect(paged.length).toBeGreaterThan(14);
	for (const c of paged)
		expect(
			Object.keys(
				endpointSchemas[c.id as keyof typeof endpointSchemas].input.shape,
			),
		).toEqual(
			expect.arrayContaining([expect.stringMatching(/^(current_)?page$/)]),
		);
	const list = find('registrationLists.list');
	const spy = mock();
	spy.mockResolvedValueOnce(
		Response.json({ ...(list.response as Json), current_page: 2 }),
	);
	await call(list.id, { ...list.args, page: 2, per_page: 50 });
	expect(Object.fromEntries(new URLSearchParams(lastBody(spy)))).toEqual({
		list_type: 'allow_list',
		page: '2',
		per_page: '50',
	});
});
it('does not pass on another page than the one that was asked for', async () => {
	const paged = cases.filter((c) =>
		Object.values(byId[c.id]!.matches ?? {}).includes('current_page'),
	);
	expect(paged.length).toBeGreaterThan(10);
	for (const c of paged) {
		const ask =
			'current_page' in
			endpointSchemas[c.id as keyof typeof endpointSchemas].input.shape
				? 'current_page'
				: 'page';
		mock().mockResolvedValueOnce(
			Response.json({ ...(c.response as Json), current_page: 1 }),
		);
		await expect(call(c.id, { ...c.args, [ask]: 2 })).rejects.toThrow(
			'does not fit ' + ask,
		);
	}
});
it('writes to nobody at a placeholder address', async () => {
	const spy = mock();
	spy.mockClear();
	const mailers = cases.filter((c) => byId[c.id]!.mails);
	expect(mailers).toHaveLength(7);
	for (const c of mailers) {
		const args = JSON.parse(
			JSON.stringify(c.args).replace(/@[\w.]+/, '@mail.example.org'),
		);
		await expect(call(c.id, args)).rejects.toThrow('sent nothing');
	}
	expect(spy).not.toHaveBeenCalled();
});
it('names an unknown field without sending it', async () => {
	const spy = mock();
	const c = byRisk('read');
	await expect(call(c.id, { ...c.args, unknownField: 1 })).rejects.toThrow(
		'Invalid BigMarker',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{ error: 'limit_reached', message: 'private' },
			{
				status: 429,
				headers: { 'Retry-After': '4' },
			},
		),
	);
	const error = await refusal(c);
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	expect(error.message).toContain('limit_reached');
	expect(error.message).not.toContain('private');
	expect(await errorHandlers.RATE_LIMIT.handler(error)).toMatchObject({
		maxRetries: 3,
		headersRetryAfterMs: 4000,
	});
});
it('keeps the status and the wait of an error whose text breaks off', async () => {
	const broken = new ReadableStream({
		start: (stream) => stream.error(new Error('private')),
	});
	mock().mockResolvedValueOnce(
		new Response(broken, { status: 429, headers: { 'Retry-After': '4' } }),
	);
	const error = await refusal(byRisk('read'));
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	expect(error.message).not.toContain('private');
});
it('names the refused fields and keeps their messages out', async () => {
	const c = cases.find(
		(x) => x.args.body && !Array.isArray(x.args.body) && !x.before,
	)!;
	const [name] = Object.keys(c.args.body as Json);
	// Sam_Doe is no field of ours, so it can be a customer's.
	const fields = {
		['4.' + name]: ['private'],
		Sam_Doe: [],
		['Sam_Doe.' + name]: [],
	};
	mock().mockResolvedValueOnce(
		Response.json({ error: { fields } }, { status: 422 }),
	);
	const { message } = await refusal(c);
	expect(message).toContain('Fields: 4.' + name + '.');
	expect(message).not.toMatch(/private|Sam_Doe/);
});
it('does not take an empty answer or a refused token for a working sign-in', async () => {
	const check = cases.find((c) => c.id === 'channels.list')!;
	mock()
		.mockResolvedValueOnce(new Response(''))
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(
			Response.json({ error: 'Missing or invalid API key' }, { status: 401 }),
		);
	for (let i = 0; i < 2; i++)
		await expect(call(check.id, check.args)).rejects.toThrow(
			'Invalid or empty',
		);
	expect(await refusal(check)).toMatchObject({ status: 401 });
});
it('never reports a finished change as failed', async () => {
	const change = cases.find(
		(c) => byId[c.id]!.riskLevel !== 'read' && !byId[c.id]!.empty && !c.before,
	)!;
	// One reply is not what the reference shows, the others can't be read at all.
	const replies: [string, string][] = [
		['{"unexpected":1}', 'Check the outcome'],
		['{"id":', "but its reply couldn't be read"],
		['<html>', "but its reply couldn't be read"],
	];
	for (const [body, text] of replies) {
		mock().mockResolvedValueOnce(new Response(body));
		const { message } = await refusal(change);
		expect(message).toContain(change.id);
		expect(message).toContain(text);
		expect(message).toContain('Check the outcome before retrying');
	}
});
it('does not return a refusal inside a 200 as a record', async () => {
	const some = cases.filter((c) => !byId[c.id]!.accept && !byId[c.id]!.binary);
	const write = some.find(
		(c) => byId[c.id]!.riskLevel !== 'read' && !byId[c.id]!.empty && !c.before,
	)!;
	const read = some.find((c) => byId[c.id]!.riskLevel === 'read')!;
	for (const c of [write, read])
		for (const [body, status] of [
			[{ status: 422, success: false, message: 'private' }, 422],
			[{ success: false }, 400],
			[{ error: { code: 'no_stock', message: 'private' } }, 400],
		] as const) {
			mock().mockResolvedValueOnce(Response.json(body));
			const error = await refusal(c);
			if (c === read) {
				expect(error).toMatchObject({ status });
				expect(error.message).toContain(c.id + ' failed with ' + status);
			} else {
				expect(error.status).toBeUndefined();
				expect(error.message).toContain(c.id + ' with a refusal');
			}
			expect(error.message).not.toContain('private');
		}
});
it('takes only the documented answer to a change for done', async () => {
	const changes = cases.filter((c) => byId[c.id]!.riskLevel !== 'read');
	expect(changes.length).toBeGreaterThan(0);
	for (const c of changes) {
		const { empty, mayBeEmpty } = byId[c.id]!;
		const words = [
			'{"status":"rejected"}',
			'{"message":"Not saved"}',
			'{"status":"error","message":"private"}',
			'{"id":1,"status":"FAILED"}',
			'{"id":1,"message":"Not saved"}',
			...['false', '0', '"Failed"', '["x"]'],
		];
		// Beside the record that the reference shows, a refusal counts as well. Without an
		// error in them, the same fields refuse nothing.
		if (
			c.response &&
			typeof c.response === 'object' &&
			!Array.isArray(c.response)
		) {
			for (const no of [
				{ errors: ['private'] },
				{ success: 'false' },
				{ success: true, errors: { name: 'private' } },
			])
				words.push(JSON.stringify({ ...c.response, ...no }));
			answer(c, Response.json({ ...c.response, errors: {}, error: '' }));
			await expect(call(c.id, c.args)).resolves.toBeDefined();
		}
		if (empty) words.push('{"id":0}');
		else if (!mayBeEmpty) words.push('{}');
		for (const body of words) {
			answer(c, new Response(body));
			const error = await refusal(c);
			const { message } = error;
			expect(error.status).toBeUndefined();
			expect(message).toContain(c.id);
			expect(message).toContain('Check the outcome before retrying');
			expect(message).not.toContain('private');
		}
	}
});
it('does not take an error beside a record for done', async () => {
	for (const c of cases.filter((x) => byId[x.id]!.riskLevel !== 'read')) {
		answer(c, Response.json({ id: 1, error: 'private words' }));
		const { message } = await refusal(c);
		expect(message).toContain('Check the outcome');
		expect(message).not.toContain('private');
	}
});
it('keeps a saved record whose own status is a failure', async () => {
	const saved = cases.filter(
		(c) =>
			byId[c.id]!.tells &&
			!byId[c.id]!.proof &&
			!byId[c.id]!.proves &&
			!Array.isArray(c.response),
	);
	expect(saved.length).toBeGreaterThan(0);
	for (const c of saved) {
		// Every reply here is an object, which the filter above can't tell TypeScript.
		const { status: _, ...record } = c.response as Json;
		answer(c, Response.json({ ...record, state: 'failed' }));
		await expect(call(c.id, c.args)).resolves.toBeTruthy();
	}
});

// Each of these publishes, shares, or replaces or removes something saved.
it.each([
	'channels.createSubchannel',
	'channels.deleteSubchannel',
	'channels.addSubscriber',
	'channels.removeSubscriber',
	'channels.deletePersonData',
	'channels.addToList',
	'channels.removeFromList',
	'admins.create',
	'admins.delete',
	'conferences.create',
	'conferences.update',
	'conferences.setWebhooks',
	'conferences.cancel',
	'conferences.delete',
	'conferences.createEntryLink',
	'files.delete',
	'handouts.create',
	'handouts.update',
	'handouts.delete',
	'recordings.publish',
	'recordings.unpublish',
	'series.create',
	'series.update',
	'series.addSessions',
	'series.removeSessions',
	'registrations.revealJoinLink',
	'registrations.create',
	'registrations.createOrUpdate',
	'registrations.delete',
	'registrations.cancel',
	'registrations.setWaitlistStatus',
	'registrationLists.add',
	'registrationLists.remove',
	'registrationLists.enable',
	'presenters.create',
	'presenters.setRights',
	'presenters.delete',
	'polls.update',
	'polls.setState',
	'polls.delete',
	'polls.updateChoice',
	'polls.deleteChoice',
	'categories.delete',
	'meetingSpaces.create',
	'meetingSpaces.update',
	'automations.createAttendanceMonitor',
] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	[
		'conferences.create',
		{ body: { channel_id: 'c1', title: 'Demo' } },
		'body.privacy',
	],
	[
		'conferences.create',
		{
			body: {
				channel_id: 'c1',
				title: 'Demo',
				privacy: 'private',
				start_time: '2027-01-20 15:00',
			},
		},
		'body.time_zone',
	],
	[
		'conferences.create',
		{
			body: {
				channel_id: 'c1',
				title: 'Demo',
				privacy: 'private',
				start_time: '2027-02-30 15:00',
				time_zone: 'UTC',
			},
		},
		'body.start_time',
	],
	[
		'conferences.create',
		{
			body: {
				channel_id: 'c1',
				title: 'Demo',
				privacy: 'private',
				start_time: '2027-01-20 15:00',
				time_zone: 'America/New_York',
			},
		},
		'body.time_zone',
	],
	[
		'conferences.create',
		{
			body: {
				channel_id: 'c1',
				title: 'Demo',
				privacy: 'private',
				schedule_type: 'one_time',
			},
		},
		'body.start_time',
	],
	[
		'conferences.create',
		{
			body: {
				channel_id: 'c1',
				title: 'Demo',
				privacy: 'private',
				schedule_type: 'multiple_times',
			},
		},
		'body.recurring_start_times',
	],
	[
		'conferences.create',
		{
			body: {
				channel_id: 'c1',
				title: 'Demo',
				privacy: 'private',
				duration_minutes: 721,
			},
		},
		'body.duration_minutes',
	],
	[
		'conferences.create',
		{
			body: {
				channel_id: 'c1',
				title: 'Demo',
				privacy: 'private',
				webhook_url: 'https://a.test',
			},
		},
		'body',
	],
	['conferences.update', { conference_id: 'a1', body: {} }, 'body'],
	[
		'conferences.update',
		{ conference_id: 'a1', body: { start_time: '2027-01-20 15:00' } },
		'body.time_zone',
	],
	[
		'conferences.update',
		{ conference_id: 'a1', body: { new_reg_webhook_url: 'https://a.test' } },
		'body',
	],
	[
		'conferences.setWebhooks',
		{ conference_id: 'a1', body: { enable_new_reg_webhook: true } },
		'body',
	],
	[
		'conferences.setWebhooks',
		{
			conference_id: 'a1',
			body: { webhook_url: 'https://hooks.acme.test/***' },
		},
		'body.webhook_url',
	],
	[
		'conferences.setWebhooks',
		{ conference_id: 'a1', body: { webhook_url: 'http://hooks.acme.test/a' } },
		'body.webhook_url',
	],
	[
		'conferences.createEntryLink',
		{
			body: { id: 'a1', attendee_name: 'Jane', attendee_email: 'a@acme.test' },
		},
		'body.role',
	],
	['conferences.list', { start_time: 1548893746000 }, 'start_time'],
	['conferences.delete', { conference_id: 'register' }, 'conference_id'],
	[
		'channels.deleteSubchannel',
		{ channel_url: 'block_list', parent_channel_url: 'main' },
		'channel_url',
	],
	[
		'conferences.cancel',
		{ conference_id: 'cancel_registration' },
		'conference_id',
	],
	[
		'channels.addSubscriber',
		{
			channel_id: 'Block_List',
			body: { first_name: 'A', last_name: 'B', email: 'a@acme.test' },
		},
		'channel_id',
	],
	[
		'channels.addToList',
		{
			channel_id: 'add_subscriber',
			body: { list_type: 'block_list', emails: 'a@acme.test' },
		},
		'channel_id',
	],
	[
		'registrations.create',
		{
			id: 'a1',
			email: 'a@acme.test',
			first_name: 'A',
			last_name: 'B',
			temporary_password: 'x',
		},
		'request',
	],
	[
		'registrations.setWaitlistStatus',
		{ conference_id: 'a1', status: 'accepted' },
		'email',
	],
	[
		'registrations.setWaitlistStatus',
		{
			conference_id: 'a1',
			status: 'accepted',
			bmid: 'b1',
			email: 'a@acme.test',
		},
		'email',
	],
	['registrations.checkIn', { conference_id: 'a1', body: {} }, 'body.email'],
	[
		'registrationLists.list',
		{ conference_id: 'a1', list_type: 'allow_list', emails: 'a@acme.test' },
		'request',
	],
	[
		'registrationLists.add',
		{ conference_id: 'a1', list_type: 'block_list', emails: ['*@*.*'] },
		'emails.0',
	],
	[
		'registrationLists.add',
		{ conference_id: 'a1', list_type: 'block_list', emails: [] },
		'emails',
	],
	[
		'channels.addToList',
		{
			channel_id: 'c1',
			body: { list_type: 'block_list', emails: 'a@acme.test, *' },
		},
		'body.emails',
	],
	[
		'presenters.create',
		{
			body: {
				conference_id: 'a1',
				name: 'Jane',
				presenter_email: 'a@acme.test',
				new_to_bigmarker: true,
			},
		},
		'body.presenter_first_name',
	],
	[
		'presenters.create',
		{
			body: {
				conference_id: 'a1',
				name: 'Jane',
				presenter_email: 'a@acme.test',
				presenter_temporary_password: 'x',
			},
		},
		'body',
	],
	[
		'presenters.update',
		{ presenter_id: 'p1', body: { can_manage: true } },
		'body',
	],
	['presenters.setRights', { presenter_id: 'p1', body: {} }, 'body'],
	[
		'admins.create',
		{
			body: { channel_id: 'c1', email: 'a@acme.test', temporary_password: 'x' },
		},
		'body',
	],
	[
		'polls.create',
		{
			body: {
				conference_id: 'a1',
				question: 'Which?',
				allow_answer_poll_on_landing_page: true,
			},
		},
		'body',
	],
	['polls.update', { body: { poll_id: 'q1', action: 'open' } }, 'body'],
	['polls.update', { body: { poll_id: 'q1' } }, 'body'],
	['polls.setState', { body: { action: 'open' } }, 'body.poll_ids'],
	['polls.delete', { body: {} }, 'body.poll_id'],
	[
		'handouts.create',
		{ conference_id: 'a1', body: { title: 'Slides' } },
		'body',
	],
	[
		'meetingSpaces.create',
		{ body: { channel_id: 'c1', title: 'Room', url: 'acme' } },
		'body.knock_to_enter',
	],
	['emails.getStatistics', {}, 'conference_id'],
	[
		'series.update',
		{ body: { id: 's1', title: 'Summit' } },
		'body.series_format',
	],
])('%s refuses %j', async (id, args, place) => {
	const spy = mock();
	await expect(call(id, args)).rejects.toThrow('input at ' + place + '.');
	expect(spy).not.toHaveBeenCalled();
});

it('takes a blank answer where the reply says nothing', async () => {
	const change = cases.find((c) => byId[c.id]!.empty && !c.before)!;
	for (const body of ['', ' ', '{}', 'true', 'null']) {
		mock().mockResolvedValueOnce(new Response(body));
		expect(await call(change.id, change.args)).toBeNull();
	}
	for (const body of ['false', '0', '"Failed"']) {
		mock().mockResolvedValueOnce(new Response(body));
		expect((await refusal(change)).message).toContain(
			'in a way it does not document. Check the outcome before retrying',
		);
	}
	for (const body of ['<html>', '{"id":']) {
		mock().mockResolvedValueOnce(new Response(body));
		expect((await refusal(change)).message).toContain(
			'accepted ' + change.id + ", but its reply couldn't be read",
		);
	}
	mock().mockResolvedValueOnce(
		Response.json({ error: { message: 'private' } }),
	);
	const { message } = await refusal(change);
	expect(message).toContain(change.id + ' with a refusal');
	expect(message).not.toContain('private');
});

it('repeats no name that this plugin does not know', async () => {
	const c = cases.find((x) => x.args.body && !Array.isArray(x.args.body))!;
	const wrong = { ...(c.args.body as Json), 'jo@acme.test': 1, Sam_Doe: 1 };
	const error = await call(c.id, { ...c.args, body: wrong }).catch((e) => e);
	expect(error.message).toContain('has a field that this does not know');
	expect(error.message).not.toMatch(/acme|Sam/);
});
it('never retries a throttled write and warns after an uncertain one', async () => {
	const c = byRisk('destructive');
	mock()
		.mockResolvedValueOnce(Response.json({}, { status: 429 }))
		.mockRejectedValueOnce(new Error('private'))
		.mockResolvedValueOnce(Response.json({}, { status: 502 }));
	const error = await refusal(c);
	expect(await errorHandlers.RATE_LIMIT.handler(error)).toEqual({
		maxRetries: 0,
	});
	for (let i = 0; i < 2; i++)
		await expect(call(c.id, c.args)).rejects.toThrow(
			'Check the outcome before retrying',
		);
});
