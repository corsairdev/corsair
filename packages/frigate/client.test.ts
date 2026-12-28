import { send, server, tokens } from './client';
import { routes } from './endpoints/routes';
import {
	frigateEndpointInputSchemas as inputs,
	frigateEndpointOutputSchemas as outputs,
} from './index';

const ORIGIN = 'https://frigate.example.org';
const options = JSON.stringify({
	baseUrl: ORIGIN,
	username: 'robin',
	key: 'fixture-pass',
});
type Id = keyof typeof routes;
// The stand-in keeps whatever a test or a request puts there, as the server does; what comes out of it goes through the schemas.
type Loose = any;
type Change = (
	body: Loose,
	query: URLSearchParams,
) => Response | object | undefined | void;

/** A small Frigate: what each GET gives, and what each change does to that. */
let state: Record<string, Loose>;
let changes: Record<string, Change>;
// Each test checks its own body.
let calls: {
	at: string;
	query: URLSearchParams;
	body: Loose;
	token: string | null;
}[];
let logins: Loose[];
let login: () => Response;
const wrote = () =>
	calls
		.filter(
			({ at }) => !at.startsWith('GET') && !at.endsWith('/faces/recognize'),
		)
		.map(({ at, body }) => ({ at, body }));
const asked = (at: string) =>
	Object.fromEntries(calls.find((one) => one.at === at)!.query);
const no = (status: number, body: object | string) =>
	Response.json(body, { status });
const run = async (id: Id, args: object = {}) => {
	const result = await send(options, id, inputs[id].parse(args));
	expect(outputs[id].safeParse(result).error).toBeUndefined();
	return result;
};
const thrown = async (
	id: Id,
	args: object = {},
	as = options,
): Promise<Error & { status?: number; body?: Loose }> =>
	send(as, id, inputs[id].parse(args)).then(
		() => {
			throw new Error('The call was expected to fail');
		},
		(reason) => {
			// Whoever shows only the body of an error shows our words too.
			expect(reason.message).toContain(reason.body.message);
			return reason;
		},
	);
const failure = async (id: Id, args: object = {}, as = options) =>
	(await thrown(id, args, as)).message;
/** Refused before anything was changed, and the error says so. */
const refused = async (id: Id, args: object, why: string) => {
	const reason = await thrown(id, args);
	expect(reason.message).toContain(why);
	expect(reason.message).toContain('Nothing was changed');
	expect(reason.status).toBe(400);
	expect(wrote()).toEqual([]);
};
/** Something was changed, so the error has no status that says otherwise. */
const unclear = async (id: Id, args: object, why: string) => {
	const reason = await thrown(id, args);
	expect(reason.message).toContain(why);
	expect(reason.message).toContain('Check the outcome before retrying');
	expect(reason.status).toBeUndefined();
	expect(wrote()).not.toEqual([]);
};
const taken = (id: Id, args: object) => inputs[id].safeParse(args).success;
const sign = (exp: number) =>
	`h.${Buffer.from(JSON.stringify({ exp })).toString('base64url')}.s`;
const cookie = (token: string) =>
	new Response(null, {
		headers: { 'Set-Cookie': `any_name=${token}; HttpOnly; Path=/` },
	});

const E1 = '1798411763.989165-kwakaj';
const E2 = '1798411800.5-abc123';
const event = (id: string, more: object = {}, data: object = {}) => ({
	id,
	camera: 'front_door',
	label: 'person',
	sub_label: null,
	start_time: 1_798_411_763.98,
	end_time: 1_798_411_770,
	false_positive: null,
	zones: [],
	thumbnail: '',
	has_clip: true,
	has_snapshot: true,
	retain_indefinitely: false,
	plus_id: null,
	data: { type: 'object', score: 0.8, ...data },
	...more,
});
const review = (id: string, more: object = {}) => ({
	id,
	camera: 'front_door',
	start_time: 1_798_411_763,
	end_time: 1_798_411_790,
	has_been_reviewed: false,
	severity: 'alert',
	thumb_path: '/x',
	data: { objects: ['person'], detections: [E1] },
	...more,
});
const both = (enabled: boolean, enabled_in_config = enabled) => ({
	enabled,
	enabled_in_config,
});
const camera = () => ({
	...both(true),
	friendly_name: 'Front door',
	ffmpeg: {
		inputs: [{ path: 'rtsp://robin:cam-pass@10.0.0.2/live?token=abc' }],
	},
	detect: { enabled: true, width: 1280, height: 720, fps: 5 },
	motion: {
		enabled: true,
		improve_contrast: true,
		threshold: 30,
		contour_area: 10,
		mask: { tree: both(true) },
	},
	record: both(true),
	snapshots: { enabled: true },
	audio: both(false),
	audio_transcription: { live_enabled: false, enabled_in_config: false },
	notifications: both(true),
	review: { alerts: both(true), detections: both(true), genai: both(false) },
	objects: {
		track: ['person'],
		genai: both(true),
		mask: { global: both(true) },
		filters: {
			person: { mask: { global_global: both(true), street: both(false) } },
		},
	},
	onvif: {
		host: '10.0.0.2',
		password: 'onvif-pass',
		autotracking: both(false),
	},
	birdseye: { enabled: true, mode: 'objects' },
	zones: { driveway: both(true), gate: both(false) },
	profiles: {},
});
const exported = (id: string, more: object = {}) => ({
	id,
	camera: 'front_door',
	name: 'Parcel',
	date: 1_798_411_763,
	video_path: `/media/frigate/exports/${id}.mp4`,
	thumb_path: '/x',
	in_progress: false,
	export_case: null,
	...more,
});
const YES = { success: true, message: 'ok' };
const gone = (key: string, name: string) => (body: Loose) => {
	state[key] = state[key].filter((one: Loose) => !body[name].includes(one.id));
	return { ...YES, deleted_events: body[name], not_found_events: [] };
};
const edit =
	(change: (data: Loose, body: Loose) => object) => (body: Loose) => {
		const now = state[`/events/${E1}`];
		state[`/events/${E1}`] = { ...now, ...change(now.data, body) };
		return YES;
	};

beforeEach(() => {
	calls = [];
	logins = [];
	tokens.clear();
	login = () => cookie(sign(Date.now() / 1000 + 86_400));
	state = {
		'/profile': {
			username: 'robin',
			role: 'admin',
			allowed_cameras: ['front_door'],
		},
		'/config': {
			auth: { roles: { admin: [], viewer: [], family: ['front_door'] } },
			environment_vars: { CODE: 'env-secret' },
			cameras: { front_door: camera(), hidden: camera() },
		},
		'/stats': {
			cameras: { front_door: { camera_fps: 5, detection_fps: 1 } },
			cpu_usages: { 'frigate.full_system': { cpu: '12.5', mem: '40' } },
			service: { version: '0.18.4', uptime: 9, storage: {} },
			detectors: {},
		},
		[`/events/${E1}`]: event(E1),
		'/event_ids': [event(E1), event(E2)],
		'/classification/attributes': {
			clothing: ['red', 'blue'],
			helmet: ['yes', 'no'],
		},
		'/review_ids': [review(E1), review(E2)],
		'/review': [review(E1), review(E2)],
		'/exports': [
			exported('front_door_a1'),
			exported('front_door_b2', { export_case: 'case1' }),
		],
		'/jobs/export': [],
		'/cases': [
			{
				id: 'case1',
				name: 'Bicycle',
				description: 'Night',
				created_at: 1_798_411_763,
				updated_at: 1_798_411_763,
			},
		],
		'/cases/case1': {
			id: 'case1',
			name: 'Bicycle',
			description: 'Night',
			created_at: 1_798_411_763,
			updated_at: 1_798_411_763,
		},
		'/faces': { Kim: ['Kim_1.webp', 'Kim_2.webp'], train: ['x.webp'] },
		'/users': [
			{ username: 'robin', role: 'admin' },
			{ username: 'admin', role: 'admin' },
			{ username: 'kim', role: 'viewer' },
		],
		'/profiles': {
			profiles: [{ name: 'away', friendly_name: 'Away' }],
			active_profile: null,
			last_activated: { away: 1_798_411_763 },
		},
	};
	const set = (path: string, name: string) => {
		changes[`PUT /camera/front_door/set/${name}`] = ({ value }) => {
			const parts = path.split('.');
			const last = parts.pop()!;
			const at = parts.reduce(
				(one, part) => one[part],
				state['/config'].cameras.front_door,
			);
			at[last] =
				value === 'ON'
					? true
					: value === 'OFF'
						? false
						: /^\d+$/.test(value)
							? Number(value)
							: value.toLowerCase();
			return YES;
		};
	};
	changes = {
		[`POST /events/${E1}/retain`]: edit(() => ({ retain_indefinitely: true })),
		[`DELETE /events/${E1}/retain`]: edit(() => ({
			retain_indefinitely: false,
		})),
		[`POST /events/${E1}/sub_label`]: edit((data, body) => ({
			sub_label: body.subLabel || null,
			data: { ...data, sub_label_score: body.subLabelScore },
		})),
		[`POST /events/${E1}/recognized_license_plate`]: edit((data, body) => ({
			data: {
				...data,
				recognized_license_plate: body.recognizedLicensePlate || null,
				recognized_license_plate_score: body.recognizedLicensePlateScore,
			},
		})),
		[`POST /events/${E1}/description`]: edit((data, body) => ({
			data: { ...data, description: body.description },
		})),
		[`PUT /events/${E1}/end`]: edit(() => ({ end_time: 1_798_411_999 })),
		[`PUT /events/${E1}/description/regenerate`]: edit((data) => ({
			data: { ...data, description: 'A person at the door' },
		})),
		[`POST /events/${E1}/attributes`]: edit((data, { attributes }) => ({
			data: {
				type: data.type,
				...Object.fromEntries(
					Object.entries<string[]>(state['/classification/attributes']).flatMap(
						([model, values]) =>
							values
								.filter((one) => attributes.includes(one))
								.flatMap((one) => [
									[model, one],
									[`${model}_score`, 1],
								]),
					),
				),
			},
		})),
		'POST /events/front_door/doorbell/create': (body) => {
			state[`/events/${E2}`] = event(
				E2,
				{
					label: 'doorbell',
					sub_label: body.sub_label ?? null,
					end_time: body.duration ? 1_798_411_999 : null,
				},
				{ type: 'api' },
			);
			return { ...YES, event_id: E2 };
		},
		'DELETE /events/': gone('/event_ids', 'event_ids'),
		'POST /reviews/viewed': ({ ids, reviewed }) => {
			state['/review'] = state['/review'].map((one: Loose) =>
				ids.includes(one.id) ? { ...one, has_been_reviewed: reviewed } : one,
			);
			return YES;
		},
		'POST /reviews/delete': gone('/review', 'ids'),
		'POST /exports/delete': gone('/exports', 'ids'),
		'POST /exports/reassign': ({ ids, export_case_id }) => {
			state['/exports'] = state['/exports'].map((one: Loose) =>
				ids.includes(one.id) ? { ...one, export_case: export_case_id } : one,
			);
			return YES;
		},
		'PATCH /export/front_door_b2/rename': ({ name }) => {
			state['/exports'][1].name = name;
			return YES;
		},
		'PATCH /cases/case1': (body) => {
			Object.assign(state['/cases/case1'], body);
			return YES;
		},
		'DELETE /cases/case1': () => {
			state['/cases/case1'] = undefined;
			return YES;
		},
		'POST /faces/Kim/delete': ({ ids }) => {
			state['/faces'].Kim = state['/faces'].Kim.filter(
				(one: string) => !ids.includes(one),
			);
			return YES;
		},
		'PUT /faces/Kim/rename': ({ new_name }) => {
			const { Kim, ...rest } = state['/faces'];
			state['/faces'] = { ...rest, [new_name]: Kim };
			return YES;
		},
		'PUT /users/kim/role': ({ role }) => {
			state['/users'][2].role = role;
			return YES;
		},
		'DELETE /users/kim': () => {
			state['/users'].pop();
			return YES;
		},
		'PUT /camera/*/set/profile': ({ value }) => {
			state['/profiles'].active_profile = value === 'none' ? null : value;
			return YES;
		},
		'POST /restart': () => YES,
	};
	for (const [name, path] of Object.entries({
		enabled: 'enabled',
		detect: 'detect.enabled',
		motion: 'motion.enabled',
		recordings: 'record.enabled',
		notifications: 'notifications.enabled',
		birdseye_mode: 'birdseye.mode',
		motion_threshold: 'motion.threshold',
		'zone/driveway': 'zones.driveway.enabled',
		'object_mask/global': 'objects.mask.global.enabled',
	}))
		set(path, name);
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (address, init) => {
		const url = new URL(String(address));
		expect(url.origin).toBe(ORIGIN);
		expect(init?.redirect).toBe('error');
		const path = url.pathname.replace(/^\/api/, '');
		const body =
			typeof init?.body === 'string' ? JSON.parse(init.body) : undefined;
		if (path === '/login') {
			logins.push(body);
			return login();
		}
		const headers = new Headers(init?.headers);
		expect(headers.get('X-Cache-Bypass')).toBe('1');
		const at = `${init?.method} ${path}`;
		calls.push({
			at,
			query: url.searchParams,
			body,
			token: headers.get('Authorization'),
		});
		const answer =
			changes[at]?.(body, url.searchParams) ??
			(init?.method === 'GET' && state[path] !== undefined
				? state[path]
				: no(404, { success: false, message: 'none' }));
		// Later changes must not reach into what was sent.
		return answer instanceof Response ? answer : Response.json(answer);
	});
	// What waits for the server goes on at once.
	jest
		.spyOn(globalThis, 'setTimeout')
		.mockImplementation(((work: () => void) => setImmediate(work)) as Loose);
});
afterEach(() => jest.restoreAllMocks());

test.each([
	['https://frigate.example.org', ORIGIN],
	['frigate.example.org/', ORIGIN],
	['https://frigate.example.org/review?severity=alert', ORIGIN],
	['https://frigate.example.org/login', ORIGIN],
	['https://frigate.example.org/api/', ORIGIN],
	['https://frigate.example.org/api/events', ORIGIN],
	['https://frigate.example.org/#front_door', ORIGIN],
	['https://frigate.example.org:8971/settings', `${ORIGIN}:8971`],
	['https://example.org/frigate/', 'https://example.org/frigate'],
	['http://localhost:8971', 'http://localhost:8971'],
])('takes the address %s', (given, wanted) => {
	expect(server(given)).toBe(wanted);
});
test.each([
	'http://frigate.example.org',
	'http://10.0.0.2:5000',
	'https://a:b@frigate.example.org',
	'https://frigate.example.org\\@evil.example',
	'ftp://x.example',
	'https://',
])('refuses the address %s', (given) => {
	expect(() => server(given)).toThrow('Invalid server URL');
});

describe('signing in', () => {
	it('signs in once for calls at the same time and for later ones', async () => {
		await Promise.all([
			run('account.get'),
			run('faces.list'),
			run('users.list'),
		]);
		await run('account.get');
		expect(logins).toEqual([{ user: 'robin', password: 'fixture-pass' }]);
		expect(new Set(calls.map(({ token }) => token)).size).toBe(1);
	});
	it('signs in for each account', async () => {
		await run('account.get');
		await send(
			JSON.stringify({ baseUrl: ORIGIN, username: 'robin', key: 'another' }),
			'account.get',
			{},
		);
		await send(
			JSON.stringify({ baseUrl: ORIGIN, username: 'kim', key: 'fixture-pass' }),
			'account.get',
			{},
		);
		expect(logins).toHaveLength(3);
	});
	it('signs in again before the end of the session', async () => {
		login = () => cookie(sign(Date.now() / 1000 + 30));
		await run('account.get');
		await run('account.get');
		expect(logins).toHaveLength(2);
	});
	it('signs in again once when the session was refused, also for a change', async () => {
		let left = 1;
		const { '/profiles': profiles } = state;
		changes['PUT /camera/*/set/profile'] = ({ value }) => {
			if (left-- > 0) return no(401, '');
			profiles.active_profile = value;
			return YES;
		};
		expect(await run('profiles.activate', { profile: 'away' })).toEqual({
			active: 'away',
			changed: true,
		});
		expect(logins).toHaveLength(2);
	});
	it('gives up when the new session is refused too', async () => {
		changes['GET /profile'] = () => no(401, '');
		const error: Loose = await send(options, 'account.get', {}).catch(
			(reason: Loose) => reason,
		);
		expect(error.status).toBe(401);
		expect(logins).toHaveLength(2);
	});
	it('does not keep a sign-in that failed', async () => {
		login = () => no(401, { message: 'Login failed' });
		const error: Loose = await send(options, 'account.get', {}).catch(
			(reason: Loose) => reason,
		);
		expect(error.status).toBe(401);
		expect(error.message).toContain('the username or the password was refused');
		login = () => cookie(sign(Date.now() / 1000 + 86_400));
		await run('account.get');
		expect(calls).toHaveLength(1);
	});
	it.each([
		[
			() => no(404, { message: 'Authentication is disabled' }),
			'everybody who finds the address gets in',
		],
		[
			() => new Response('<html>Sign in</html>', { status: 401 }),
			'something in front of Frigate asks for a sign-in',
		],
		[
			() => new Response('<html>Hello</html>'),
			'there is no sign-in of Frigate at this address',
		],
		[
			() => new Response('x', { headers: { 'Set-Cookie': 'session=abc' } }),
			'there is no sign-in of Frigate at this address',
		],
		[() => no(502, 'x'), 'refused for now'],
	])('says why it did not work (%#)', async (answer, why) => {
		login = answer;
		expect(await failure('account.get')).toContain(why);
		expect(calls).toEqual([]);
	});
	it('keeps the password out of an error', async () => {
		login = () => {
			throw new Error('fetch failed: fixture-pass');
		};
		expect(await failure('account.get')).toBe(
			'Frigate account.get: no answer from the server at the sign-in. Nothing was changed.',
		);
	});
	it('keeps at most 500 sign-ins', async () => {
		for (let at = 0; at < 505; at++)
			await send(
				JSON.stringify({ baseUrl: ORIGIN, username: `u${at}`, key: 'x' }),
				'account.get',
				{},
			);
		expect(tokens.size).toBe(500);
	});
});

describe('cameras', () => {
	it('shows no address and no password', async () => {
		const text = JSON.stringify([
			await run('cameras.list'),
			await run('cameras.get', { camera: 'front_door' }),
		]);
		for (const secret of [
			'cam-pass',
			'onvif-pass',
			'token',
			'10.0.0.2',
			'env-secret',
			'hidden',
		])
			expect(text).not.toContain(secret);
	});
	it('refuses one that this user may not see', async () => {
		await expect(
			failure('cameras.get', { camera: 'hidden' }),
		).resolves.toContain(
			'there is no camera hidden, or this user may not see it',
		);
		await expect(
			failure('events.list', { cameras: ['hidden'] }),
		).resolves.toContain('there is no camera hidden');
		await refused(
			'cameras.updateSettings',
			{ camera: 'hidden', detect: false },
			'there is no camera hidden',
		);
		await refused(
			'cameras.delete',
			{ camera: 'hidden', delete_exports: false },
			'there is no camera hidden',
		);
	});
	it('sends only what is different, and motion after detection', async () => {
		expect(
			await run('cameras.updateSettings', {
				camera: 'front_door',
				motion: false,
				detect: false,
				recordings: true,
				motion_threshold: 40,
			}),
		).toMatchObject({
			settings: {
				motion: false,
				detect: false,
				recordings: true,
				motion_threshold: 40,
			},
			changed: true,
		});
		expect(wrote()).toEqual([
			{ at: 'PUT /camera/front_door/set/detect', body: { value: 'OFF' } },
			{ at: 'PUT /camera/front_door/set/motion', body: { value: 'OFF' } },
			{
				at: 'PUT /camera/front_door/set/motion_threshold',
				body: { value: '40' },
			},
		]);
		expect(
			await run('cameras.updateSettings', {
				camera: 'front_door',
				detect: false,
			}),
		).toMatchObject({ changed: false });
		expect(wrote()).toHaveLength(3);
	});
	it('ends a pause of notifications that nothing shows', async () => {
		expect(
			await run('cameras.updateSettings', {
				camera: 'front_door',
				notifications: true,
			}),
		).toMatchObject({ changed: false });
		expect(wrote()).toEqual([
			{ at: 'PUT /camera/front_door/set/notifications', body: { value: 'ON' } },
		]);
	});
	it('refuses what Frigate would do without saying that it did not', async () => {
		await refused(
			'cameras.updateSettings',
			{ camera: 'front_door', detect: false, audio: true },
			'audio is off in the configuration file',
		);
		await refused(
			'cameras.updateSettings',
			{ camera: 'front_door', motion: false },
			'motion can only be off while detect is off',
		);
		state['/config'].cameras.front_door.birdseye.enabled = false;
		await refused(
			'cameras.updateSettings',
			{ camera: 'front_door', birdseye_mode: 'motion' },
			'only counts while birdseye is on',
		);
		expect(taken('cameras.updateSettings', { camera: 'front_door' })).toBe(
			false,
		);
	});
	it('says what went through before a failure', async () => {
		changes['PUT /camera/front_door/set/recordings'] = () => no(500, 'x');
		await unclear(
			'cameras.updateSettings',
			{ camera: 'front_door', detect: false, recordings: false },
			'this was accepted, but only for detect. Then recordings failed: the server had a fault. Check the outcome before retrying.',
		);
		state['/config'].cameras.front_door.detect.enabled = true;
		changes['PUT /camera/front_door/set/recordings'] = () => no(403, 'x');
		await unclear(
			'cameras.updateSettings',
			{ camera: 'front_door', detect: false, recordings: false },
			'only for detect. Then recordings failed: the role of this user does not allow it',
		);
		calls = [];
		const refusal = await thrown('cameras.updateSettings', {
			camera: 'front_door',
			recordings: false,
		});
		expect(refusal.status).toBe(403);
	});
	it('does not take a change for done that does not show', async () => {
		changes['PUT /camera/front_door/set/detect'] = () => YES;
		await unclear(
			'cameras.updateSettings',
			{ camera: 'front_door', detect: false },
			'it shows other values than those sent',
		);
		changes['PUT /camera/front_door/set/detect'] = () => ({
			success: false,
			message: 'x',
		});
		expect(
			await failure('cameras.updateSettings', {
				camera: 'front_door',
				detect: false,
			}),
		).not.toContain('accepted');
	});
	it('switches zones and masks', async () => {
		expect(
			await run('cameras.setAreaEnabled', {
				camera: 'front_door',
				kind: 'zone',
				area: 'driveway',
				enabled: false,
			}),
		).toEqual({
			camera: 'front_door',
			kind: 'zone',
			area: 'driveway',
			enabled: false,
			changed: true,
		});
		expect(
			await run('cameras.setAreaEnabled', {
				camera: 'front_door',
				kind: 'object_mask',
				area: 'global',
				enabled: true,
			}),
		).toMatchObject({ changed: false });
		expect(wrote()).toEqual([
			{
				at: 'PUT /camera/front_door/set/zone/driveway',
				body: { value: 'OFF' },
			},
		]);
		calls = [];
		await refused(
			'cameras.setAreaEnabled',
			{ camera: 'front_door', kind: 'zone', area: 'gate', enabled: true },
			'it is off in the configuration file',
		);
		await refused(
			'cameras.setAreaEnabled',
			{
				camera: 'front_door',
				kind: 'motion_mask',
				area: 'gate',
				enabled: true,
			},
			'this camera has no motion mask with this name',
		);
		expect(
			taken('cameras.setAreaEnabled', {
				camera: 'front_door',
				kind: 'recordings',
				area: 'gate',
				enabled: true,
			}),
		).toBe(false);
	});
	it('gives no old picture', async () => {
		state['/stats'].cameras.front_door.camera_fps = 0;
		expect(
			await failure('cameras.getLatestImage', { camera: 'front_door' }),
		).toContain('the camera gives no picture now');
	});
	it('makes sure that a deleted one is gone', async () => {
		changes['DELETE /cameras/front_door'] = () => YES;
		expect(
			await failure('cameras.delete', {
				camera: 'front_door',
				delete_exports: false,
			}),
		).toContain('the camera is still there');
		expect(asked('DELETE /cameras/front_door')).toEqual({
			delete_exports: 'false',
		});
		changes['DELETE /cameras/front_door'] = () => {
			state['/config'].cameras = {};
			return YES;
		};
		expect(
			await run('cameras.delete', {
				camera: 'front_door',
				delete_exports: true,
			}),
		).toBeNull();
		expect(taken('cameras.delete', { camera: 'front_door' })).toBe(false);
	});
});

describe('deleting the last camera of a role', () => {
	const works = () => {
		changes['DELETE /cameras/front_door'] = () => {
			state['/config'].cameras = {};
			return YES;
		};
	};
	const args = { camera: 'front_door', delete_exports: false };
	it('is refused while somebody has that role, who would then see every camera', async () => {
		works();
		state['/users'].push(
			{ username: 'jo', role: 'family' },
			{ username: 'mia', role: 'family' },
		);
		await refused(
			'cameras.delete',
			args,
			'2 users have the role family, which Frigate deletes with its last camera. They would then see every camera. Give them another role first',
		);
		expect(await failure('cameras.delete', args)).not.toMatch(/\bjo\b|mia/);
		state['/config'].auth.roles.family = ['front_door', 'front_door'];
		state['/users'].pop();
		await refused('cameras.delete', args, '1 user has the role family');
	});
	it.each([
		['the camera first', true],
		['the role first', false],
	])(
		'leaves nobody with a role that is gone, when a user gets it at the same time: %s',
		async (_, first) => {
			changes['DELETE /cameras/front_door'] = () => {
				state['/config'].cameras = {};
				state['/config'].auth.roles = Object.fromEntries(
					Object.entries(state['/config'].auth.roles).filter(
						([name]) => name !== 'family',
					),
				);
				return YES;
			};
			const both = [
				() => run('cameras.delete', args),
				() => run('users.setRole', { username: 'kim', role: 'family' }),
			];
			const ends = await Promise.allSettled(
				(first ? both : both.reverse()).map((one) => one()),
			);
			expect(ends.map(({ status }) => status)).toEqual([
				'fulfilled',
				'rejected',
			]);
			expect(ends[1]).toMatchObject({
				reason: {
					status: 400,
					message: expect.stringContaining(
						first ? 'there is no such role' : '1 user has the role family',
					),
				},
			});
			const { role } = state['/users'].find(
				({ username }: { username: string }) => username === 'kim',
			);
			expect(Object.keys(state['/config'].auth.roles)).toContain(role);
			expect(wrote()).toHaveLength(1);
		},
	);
	it('goes on when nobody has the role, or when it has another camera', async () => {
		works();
		expect(await run('cameras.delete', args)).toBeNull();
		state['/config'].cameras.front_door = camera();
		state['/config'].auth.roles.family = ['front_door', 'hidden'];
		state['/users'].push({ username: 'jo', role: 'family' });
		expect(await run('cameras.delete', args)).toBeNull();
	});
	it('is refused when the roles or the users cannot be read', async () => {
		works();
		state['/config'].auth = {};
		await refused(
			'cameras.delete',
			args,
			'it could not be read which roles see this camera',
		);
		state['/config'].auth.roles = {};
		changes['GET /users'] = () => no(403, 'x');
		expect((await thrown('cameras.delete', args)).status).toBe(403);
		expect(wrote()).toEqual([]);
	});
});

describe('detections', () => {
	it('says so when the new values cannot be read', async () => {
		for (const answer of [401, 403, 404, 429, 503]) {
			state[`/events/${E1}`] = event(E1);
			changes[`GET /events/${E1}`] = () => undefined;
			changes[`POST /events/${E1}/retain`] = () => {
				changes[`GET /events/${E1}`] = () => no(answer, 'x');
				return YES;
			};
			await unclear(
				'events.keep',
				{ event_id: E1 },
				'this was accepted, but the new values could not be read: ',
			);
		}
	});
	it('sends the filters as Frigate names them', async () => {
		state['/events'] = [event(E1), event(E2), event('1798411801.5-zzz')];
		expect(
			await run('events.list', {
				cameras: ['front_door'],
				labels: ['person', 'car'],
				after: '2027-01-15T11:00:00+01:00',
				daily_from: '22:00',
				daily_to: '06:00',
				has_clip: false,
				kept: true,
				in_progress: false,
				limit: 2,
			}),
		).toMatchObject({
			has_more: true,
			events: [{ event_id: E1 }, { event_id: E2 }],
		});
		expect(asked('GET /events')).toEqual({
			cameras: 'front_door',
			labels: 'person,car',
			after: '1800007200',
			time_range: '22:00,06:00',
			timezone: 'UTC',
			has_clip: '0',
			favorites: '1',
			in_progress: '0',
			include_thumbnails: '0',
			limit: '3',
		});
	});
	it('refuses filters that Frigate would not honour', () => {
		expect(taken('events.list', { labels: ['person,car'] })).toBe(false);
		expect(taken('events.list', { daily_from: '22:00' })).toBe(false);
		expect(
			taken('events.list', { daily_from: '22:00', daily_to: '24:00' }),
		).toBe(false);
		expect(taken('events.list', { time_zone: 'Mars/Base' })).toBe(false);
		expect(taken('events.list', { after: '2027-01-15T11:00:00' })).toBe(false);
		expect(taken('events.search', {})).toBe(false);
		expect(taken('events.search', { query: 'x', similar_to: E1 })).toBe(false);
	});
	it('leaves the given one out of those that look like it', async () => {
		state['/events/search'] = [
			event(E1),
			{ ...event(E2), search_source: 'similarity' },
		];
		expect(
			await run('events.search', { similar_to: E1, limit: 1 }),
		).toMatchObject({ events: [{ event_id: E2, found_by: 'similarity' }] });
		expect(asked('GET /events/search')).toEqual({
			event_id: E1,
			search_type: 'similarity',
			include_thumbnails: '0',
			limit: '2',
		});
	});
	it('counts by day, camera, kind and name', async () => {
		const today = new Date().toISOString().slice(0, 10);
		state['/events/summary'] = [
			{
				day: today,
				camera: 'front_door',
				label: 'person',
				sub_label: null,
				count: 2,
			},
			{
				day: today,
				camera: 'front_door',
				label: 'person',
				sub_label: null,
				count: 3,
			},
			{
				day: today,
				camera: 'front_door',
				label: 'car',
				sub_label: null,
				count: 9,
			},
			{ day: '2020-01-01', camera: 'front_door', label: 'person', count: 7 },
		];
		expect(
			await run('events.summary', { labels: ['person'], days: 1 }),
		).toEqual({
			total: 5,
			counts: [{ day: today, camera: 'front_door', label: 'person', count: 5 }],
		});
	});
	it('keeps and lets go, and sends nothing twice', async () => {
		expect(await run('events.keep', { event_id: E1 })).toMatchObject({
			kept: true,
			changed: true,
		});
		expect(await run('events.keep', { event_id: E1 })).toMatchObject({
			kept: true,
			changed: false,
		});
		expect(await run('events.unkeep', { event_id: E1 })).toMatchObject({
			kept: false,
			changed: true,
		});
		expect(wrote()).toHaveLength(2);
	});
	it('gives a name of a person the score of a person, and takes it away with null', async () => {
		expect(
			await run('events.setSubLabel', { event_id: E1, sub_label: 'Kim' }),
		).toMatchObject({ sub_label: 'Kim', sub_label_score: 1, changed: true });
		expect(
			await run('events.setSubLabel', { event_id: E1, sub_label: null }),
		).not.toHaveProperty('sub_label');
		expect(
			await run('events.setPlate', { event_id: E1, license_plate: 'B-AB 123' }),
		).toMatchObject({ license_plate: 'B-AB 123', changed: true });
		expect(
			await run('events.setPlate', { event_id: E1, license_plate: null }),
		).not.toHaveProperty('license_plate');
		expect(
			await run('events.setDescription', {
				event_id: E1,
				description: 'Hello',
			}),
		).toMatchObject({ description: 'Hello', changed: true });
		expect(
			await run('events.setDescription', { event_id: E1, description: null }),
		).toMatchObject({ changed: true });
		expect(wrote().map(({ body }) => body)).toEqual([
			{ subLabel: 'Kim', subLabelScore: 1 },
			{ subLabel: '' },
			{ recognizedLicensePlate: 'B-AB 123', recognizedLicensePlateScore: 1 },
			{ recognizedLicensePlate: '' },
			{ description: 'Hello' },
			{ description: '' },
		]);
		expect(taken('events.setSubLabel', { event_id: E1, sub_label: '' })).toBe(
			false,
		);
	});
	it('sends the values of the other models back, which Frigate would clear', async () => {
		state[`/events/${E1}`] = event(
			E1,
			{},
			{ helmet: 'yes', helmet_score: 0.9 },
		);
		expect(
			await run('events.setAttributes', {
				event_id: E1,
				attributes: { clothing: 'red' },
			}),
		).toMatchObject({
			attributes: { clothing: 'red', helmet: 'yes' },
			changed: true,
		});
		expect(
			await run('events.setAttributes', {
				event_id: E1,
				attributes: { helmet: null },
			}),
		).toMatchObject({ attributes: { clothing: 'red' }, changed: true });
		expect(wrote().map(({ body }) => body.attributes.sort())).toEqual([
			['red', 'yes'],
			['red'],
		]);
	});
	it('refuses values that would change another model', async () => {
		await refused(
			'events.setAttributes',
			{ event_id: E1, attributes: { shoes: 'red' } },
			'there is no model shoes',
		);
		await refused(
			'events.setAttributes',
			{ event_id: E1, attributes: { clothing: 'green' } },
			'does not know this value. It knows red, blue',
		);
		state['/classification/attributes'].helmet = ['red', 'no'];
		await refused(
			'events.setAttributes',
			{ event_id: E1, attributes: { clothing: 'red' } },
			'two models know the same value',
		);
		expect(
			taken('events.setAttributes', { event_id: E1, attributes: {} }),
		).toBe(false);
	});
	it('ends only what was made by hand', async () => {
		await refused('events.end', { event_id: E1 }, 'was made by a camera');
		state[`/events/${E1}`] = event(E1, { end_time: null }, { type: 'api' });
		expect(await run('events.end', { event_id: E1 })).toMatchObject({
			in_progress: false,
			changed: true,
		});
		expect(await run('events.end', { event_id: E1 })).toMatchObject({
			changed: false,
		});
	});
	it('makes one that ends, or goes on only when asked to', async () => {
		expect(
			taken('events.create', { camera: 'front_door', label: 'doorbell' }),
		).toBe(false);
		expect(
			await run('events.create', {
				camera: 'front_door',
				label: 'doorbell',
				duration_seconds: null,
			}),
		).toMatchObject({ event_id: E2, in_progress: true });
		expect(wrote()[0]?.body).toEqual({
			duration: null,
			score: 0,
			include_recording: true,
		});
		changes['POST /events/front_door/doorbell/create'] = () => YES;
		await unclear(
			'events.create',
			{ camera: 'front_door', label: 'doorbell', duration_seconds: 5 },
			'it gave no id',
		);
	});
	it('tells whether the AI model has written', async () => {
		expect(
			await run('events.writeDescription', { event_id: E1, even_if_off: true }),
		).toMatchObject({ description: 'A person at the door', written: true });
		expect(asked(`PUT /events/${E1}/description/regenerate`)).toEqual({
			source: 'thumbnails',
			force: 'true',
		});
		expect(
			await run('events.writeDescription', { event_id: E1 }),
		).toMatchObject({ written: false });
	});
	it('deletes all of them or none', async () => {
		await refused(
			'events.delete',
			{ event_ids: [E1, '1798411999.5-zzz'] },
			'there is no detection with id 1798411999.5-zzz',
		);
		state['/event_ids'][1].end_time = null;
		await refused(
			'events.delete',
			{ event_ids: [E1, E2] },
			`the detection ${E2} is still going on`,
		);
		state['/event_ids'][1].end_time = 5;
		expect(await run('events.delete', { event_ids: [E1, E2, E1] })).toBeNull();
		expect(wrote()).toEqual([
			{ at: 'DELETE /events/', body: { event_ids: [E1, E2] } },
		]);
	});
	it('says so when some were left', async () => {
		changes['DELETE /events/'] = () => ({
			...YES,
			deleted_events: [E1],
			not_found_events: [E2],
		});
		await unclear(
			'events.delete',
			{ event_ids: [E1, E2] },
			'not all of them were deleted',
		);
		changes['DELETE /events/'] = () => ({
			...YES,
			deleted_events: [E1, E2],
			not_found_events: [],
		});
		await unclear(
			'events.delete',
			{ event_ids: [E1, E2] },
			'some are still there',
		);
	});
	it('refuses ids that lead elsewhere', () => {
		for (const event_id of [
			'..',
			'1798411763.98-a/../..',
			'1798411763.98-a%2f',
			'1798411763.98-a?x',
			'explore',
			'',
		])
			expect(taken('events.get', { event_id })).toBe(false);
	});
	it('does two changes of the same one after another', async () => {
		await Promise.all([
			run('events.setDescription', { event_id: E1, description: 'Hello' }),
			run('events.setSubLabel', { event_id: E1, sub_label: 'Kim' }),
		]);
		expect(state[`/events/${E1}`]).toMatchObject({
			sub_label: 'Kim',
			data: { description: 'Hello' },
		});
		expect(calls.map(({ at }) => at.split(' ')[0])).toEqual([
			'GET',
			'POST',
			'GET',
			'GET',
			'POST',
			'GET',
		]);
	});
});

describe('items of the Review page', () => {
	it('marks only what is not so', async () => {
		expect(
			await run('reviews.setReviewed', {
				review_ids: [E1, E2],
				reviewed: true,
			}),
		).toMatchObject({
			reviews: [{ reviewed: true }, { reviewed: true }],
			changed: true,
		});
		expect(
			await run('reviews.setReviewed', { review_ids: [E1], reviewed: true }),
		).toMatchObject({ changed: false });
		expect(wrote()).toEqual([
			{ at: 'POST /reviews/viewed', body: { ids: [E1, E2], reviewed: true } },
		]);
	});
	it('deletes none that is open or unknown', async () => {
		await refused(
			'reviews.delete',
			{ review_ids: ['1798411999.5-zzz'] },
			'there is no item with id',
		);
		state['/review_ids'][0].end_time = null;
		await refused('reviews.delete', { review_ids: [E1] }, 'still going on');
		expect(await failure('reviews.delete', { review_ids: [E1] })).toContain(
			'Nothing was changed',
		);
	});
});

describe('recordings', () => {
	const T = {
		start_time: '2027-01-15T10:00:00Z',
		end_time: '2027-01-15T10:02:00Z',
	};
	const at = 'DELETE /recordings/start/1800007200/end/1800007320';
	it('tells how many went', async () => {
		changes[at] = () => ({
			success: true,
			message: 'Successfully deleted 12 recording(s).',
		});
		expect(
			await run('recordings.delete', {
				...T,
				cameras: ['front_door'],
				keep: ['motion', 'object'],
			}),
		).toEqual({ deleted: 12 });
		expect(asked(at)).toEqual({ cameras: 'front_door', keep: 'motion,object' });
		changes[at] = () => ({
			success: true,
			message: 'No recordings found in the specified time range',
		});
		expect(
			await run('recordings.delete', { ...T, cameras: ['front_door'] }),
		).toEqual({ deleted: 0 });
	});
	it('does not delete those of every camera for one that is called all', async () => {
		state['/profile'].allowed_cameras.push('all');
		await refused(
			'recordings.delete',
			{ ...T, cameras: ['all'] },
			'takes the name all for every camera',
		);
	});
	it('needs cameras and a time that can be', () => {
		expect(taken('recordings.delete', T)).toBe(false);
		expect(taken('recordings.delete', { ...T, cameras: [] })).toBe(false);
		expect(
			taken('recordings.delete', {
				start_time: T.end_time,
				end_time: T.start_time,
				cameras: ['front_door'],
			}),
		).toBe(false);
	});
	it('does not take a reply for done that it cannot read', async () => {
		for (const [answer, why] of [
			[{ success: true, message: 'x' }, 'its reply could not be read'],
			[
				{
					success: true,
					message: 'Successfully deleted 3 recording(s). 2 errors',
				},
				'2 of the pieces could not be deleted',
			],
		] as const) {
			changes[at] = () => answer;
			expect(
				await failure('recordings.delete', { ...T, cameras: ['front_door'] }),
			).toContain(why);
		}
	});
});

describe('exports and cases', () => {
	it('finds one that is in a case, and tells how far one is', async () => {
		expect(
			await run('exports.get', { export_id: 'front_door_b2' }),
		).toMatchObject({ case_id: 'case1', status: 'done' });
		state['/jobs/export/front_door_c3'] = {
			status: 'running',
			progress_percent: 40,
			camera: 'front_door',
			request_start_time: 1_798_411_763,
		};
		expect(
			await run('exports.get', { export_id: 'front_door_c3' }),
		).toMatchObject({ status: 'running', progress_percent: 40 });
		expect(
			await failure('exports.getVideo', { export_id: 'front_door_c3' }),
		).toContain('still being made');
	});
	it('does not show one that was deleted, though its job is still there', async () => {
		state['/jobs/export/front_door_c3'] = { status: 'success' };
		expect(
			await failure('exports.get', { export_id: 'front_door_c3' }),
		).toContain('there is no such export');
	});
	it('makes none for a case that is not there', async () => {
		await refused(
			'exports.create',
			{
				camera: 'front_door',
				start_time: '2027-01-15T10:00:00Z',
				end_time: '2027-01-15T10:02:00Z',
				case_id: 'nosuch',
			},
			'there is no such case',
		);
	});
	it('moves and renames', async () => {
		expect(
			await run('exports.move', {
				export_ids: ['front_door_a1'],
				case_id: 'case1',
			}),
		).toMatchObject({ exports: [{ case_id: 'case1' }], changed: true });
		expect(
			await run('exports.move', {
				export_ids: ['front_door_a1', 'front_door_b2'],
				case_id: 'case1',
			}),
		).toMatchObject({ changed: false });
		expect(
			await run('exports.rename', { export_id: 'front_door_b2', name: 'New' }),
		).toMatchObject({ name: 'New', case_id: 'case1', changed: true });
		calls = [];
		await refused(
			'exports.move',
			{ export_ids: ['nosuch'], case_id: null },
			'there is no export with id nosuch',
		);
		expect(taken('exports.move', { export_ids: ['front_door_a1'] })).toBe(
			false,
		);
	});
	it('deletes none that is unknown or being made', async () => {
		await refused(
			'exports.delete',
			{ export_ids: ['front_door_a1', 'nosuch'] },
			'there is no export with id nosuch',
		);
		state['/exports'][0].in_progress = true;
		await refused(
			'exports.delete',
			{ export_ids: ['front_door_a1'] },
			'still being made',
		);
		expect(
			await run('exports.delete', { export_ids: ['front_door_b2'] }),
		).toBeNull();
	});
	it('changes only the fields that are given', async () => {
		expect(
			await run('cases.update', { case_id: 'case1', name: 'Bike' }),
		).toMatchObject({ name: 'Bike', description: 'Night', changed: true });
		expect(
			await run('cases.update', { case_id: 'case1', description: '' }),
		).not.toHaveProperty('description');
		expect(wrote().map(({ body }) => body)).toEqual([
			{ name: 'Bike' },
			{ description: '' },
		]);
	});
	it('keeps a case that an export still waits for', async () => {
		state['/jobs/export'] = [{ export_case_id: 'case1' }];
		await refused(
			'cases.delete',
			{ case_id: 'case1', delete_exports: false },
			'an export for it is still being made',
		);
		await refused('server.restart', {}, 'an export is being made');
		state['/jobs/export'] = [];
		expect(
			await run('cases.delete', { case_id: 'case1', delete_exports: false }),
		).toBeNull();
		expect(asked('DELETE /cases/case1')).toEqual({ delete_exports: 'false' });
		expect(taken('cases.delete', { case_id: 'case1' })).toBe(false);
	});
});

describe('faces', () => {
	const image = { base64: 'eA==', filename: 'x.png', contentType: 'image/png' };
	it('waits until Frigate has learned the faces', async () => {
		let left = 2;
		changes['POST /faces/recognize'] = () =>
			left-- > 0
				? no(400, { success: false, message: 'No face was recognized.' })
				: { success: true, face_name: 'Kim', score: 0.97 };
		expect(await run('faces.recognize', { image })).toEqual({
			recognized: true,
			name: 'Kim',
			score: 0.97,
		});
		changes['POST /faces/recognize'] = () =>
			no(400, { success: false, message: 'No face was recognized.' });
		expect(await failure('faces.recognize', { image })).toContain(
			'Frigate is still learning the faces',
		);
		state['/faces'] = { train: ['x.webp'] };
		expect(await run('faces.recognize', { image })).toEqual({
			recognized: false,
		});
	});
	it('does not name somebody who is no longer known', async () => {
		changes['POST /faces/recognize'] = () => ({
			success: true,
			face_name: 'Zoë',
			score: 0.97,
		});
		expect(await failure('faces.recognize', { image })).toContain(
			'Frigate still goes by the faces from before the last change',
		);
		changes['POST /faces/recognize'] = () => ({
			success: true,
			face_name: 'unknown',
			score: 0.2,
		});
		expect(await run('faces.recognize', { image })).toEqual({
			recognized: false,
			score: 0.2,
		});
	});
	it('tells no face from an unknown one', async () => {
		changes['POST /faces/recognize'] = () =>
			no(400, { success: false, message: 'No face was detected.' });
		expect(await failure('faces.recognize', { image })).toContain(
			'no face was found in the picture',
		);
	});
	it('adds under a name with spaces and letters of any language', async () => {
		changes["POST /faces/Zo%C3%AB%20O'Lee/register"] = () => {
			state['/faces']["Zoë O'Lee"] = ['Zoe_1.webp'];
			return YES;
		};
		expect(await run('faces.addImage', { name: "Zoë O'Lee", image })).toEqual({
			name: "Zoë O'Lee",
			images: ['Zoe_1.webp'],
			new_person: true,
		});
		calls = [];
		await refused(
			'faces.addImage',
			{ name: 'kim', image },
			'there is a person with this name already, written with other capitals. Write it as faces.list shows it',
		);
		expect(
			await failure('faces.addImage', { name: 'kim', image }),
		).not.toContain('Kim');
		for (const name of ['train', 'Train', '..', 'a/b', 'a%2fb', ' Kim', ''])
			expect(taken('faces.addImage', { name, image })).toBe(false);
	});
	it('renames, but does not mix two people', async () => {
		state['/faces'].Lee = ['Lee_1.webp'];
		await refused(
			'faces.rename',
			{ name: 'Kim', new_name: 'Lee' },
			'their pictures would be mixed',
		);
		await refused(
			'faces.rename',
			{ name: 'Kim', new_name: 'lee' },
			'there is a person with the new name already, or with other capitals in it',
		);
		expect(
			await failure('faces.rename', { name: 'Kim', new_name: 'lee' }),
		).not.toMatch(/Kim|Lee/i);
		await refused(
			'faces.rename',
			{ name: 'Nobody', new_name: 'Lee' },
			'there is no person with this name',
		);
		expect(
			await run('faces.rename', { name: 'Kim', new_name: 'Kim B' }),
		).toEqual({
			name: 'Kim B',
			images: ['Kim_1.webp', 'Kim_2.webp'],
			changed: true,
		});
	});
	it('deletes only pictures of this person', async () => {
		await refused(
			'faces.deleteImages',
			{ name: 'Kim', images: ['Kim_1.webp', 'Lee_1.webp'] },
			'picture 2 of 2 is not one of this person',
		);
		expect(
			await run('faces.deleteImages', { name: 'Kim', images: ['Kim_1.webp'] }),
		).toBeNull();
	});
});

describe('users', () => {
	it('shows no more than the role', async () => {
		state['/users'][0].password_hash = 'x';
		expect(await run('users.list')).toEqual({
			users: [
				{ username: 'robin', role: 'admin' },
				{ username: 'admin', role: 'admin' },
				{ username: 'kim', role: 'viewer' },
			],
		});
	});
	it('does not shut itself out', async () => {
		await refused(
			'users.setRole',
			{ username: 'robin', role: 'viewer' },
			'would shut itself out',
		);
		await refused(
			'users.delete',
			{ username: 'robin' },
			'would shut itself out',
		);
		await refused(
			'users.delete',
			{ username: 'admin' },
			'does not change the user admin',
		);
		state['/profile'].username = undefined;
		await refused(
			'users.delete',
			{ username: 'kim' },
			'it could not be read who is connected',
		);
	});
	it('gives a role that is there', async () => {
		await refused(
			'users.setRole',
			{ username: 'kim', role: 'king' },
			'This Frigate has admin, viewer, family',
		);
		expect(
			await run('users.setRole', { username: 'kim', role: 'viewer' }),
		).toEqual({ username: 'kim', role: 'viewer', changed: false });
		expect(
			await run('users.setRole', { username: 'kim', role: 'family' }),
		).toEqual({ username: 'kim', role: 'family', changed: true });
		expect(await run('users.delete', { username: 'kim' })).toBeNull();
	});
});

describe('the rest', () => {
	it('gives no list that has holes', async () => {
		for (const hole of [null, [], 7]) {
			state['/users'] = [hole];
			expect(await failure('users.list')).toContain(
				'the list could not be read',
			);
		}
	});
	it('goes back to the settings without a profile with null', async () => {
		expect(await run('profiles.activate', { profile: 'away' })).toEqual({
			active: 'away',
			changed: true,
		});
		expect(await run('profiles.activate', { profile: null })).toEqual({
			changed: true,
		});
		expect(wrote().map(({ body }) => body)).toEqual([
			{ value: 'away' },
			{ value: 'none' },
		]);
		calls = [];
		await refused(
			'profiles.activate',
			{ profile: 'home' },
			'there is no such profile',
		);
		expect(taken('profiles.activate', {})).toBe(false);
	});
	it('takes back single changes of a camera also when the profile stays the same', async () => {
		changes['PUT /camera/*/set/profile'] = () => {
			state['/config'].cameras.front_door.record.enabled = true;
			return YES;
		};
		state['/config'].cameras.front_door.record.enabled = false;
		expect(await run('profiles.activate', { profile: null })).toEqual({
			changed: true,
		});
		expect(await run('profiles.activate', { profile: null })).toEqual({
			changed: false,
		});
		expect(wrote()).toHaveLength(2);
	});
	it('keeps secrets out of logs', async () => {
		state['/logs/frigate'] = {
			totalLines: 3,
			lines: [
				'*** Password: 0a1b2c ***',
				'rtsp://robin:p@ss@10.0.0.2/live?token=abc failed',
				'all good',
			],
		};
		expect(
			await run('server.getLogs', { service: 'frigate', lines: 3 }),
		).toEqual({
			total: 3,
			lines: [
				'*** Password: [hidden]',
				'rtsp://[hidden]@10.0.0.2/[hidden] [hidden]',
				'all good',
			],
		});
		expect(asked('GET /logs/frigate')).toEqual({ start: '-3' });
		expect(taken('server.getLogs', { service: 'nginx/../../config' })).toBe(
			false,
		);
	});
	it('cancels only a search that goes on', async () => {
		const at = '/front_door/search/motion/676a4d56-2c0';
		state[at] = {
			status: 'success',
			results: [{ timestamp: 1_798_411_763, change_percentage: 12.5 }],
		};
		expect(
			await run('motionSearch.cancel', {
				camera: 'front_door',
				job_id: '676a4d56-2c0',
			}),
		).toMatchObject({
			status: 'done',
			found: [{ changed_percent: 12.5 }],
			changed: false,
		});
		state[at] = { status: 'running' };
		changes[`POST ${at}/cancel`] = () => {
			state[at] = { status: 'cancelled' };
			return YES;
		};
		expect(
			await run('motionSearch.cancel', {
				camera: 'front_door',
				job_id: '676a4d56-2c0',
			}),
		).toMatchObject({ status: 'cancelled', changed: true });
	});
	it('puts its own words in the place of what the server says', async () => {
		changes[`GET /events/${E1}`] = () =>
			no(404, 'Event /config/private.db not found');
		expect(await failure('events.get', { event_id: E1 })).toMatch(
			/there is no such detection/,
		);
		changes[`GET /events/${E1}`] = () => no(500, { message: 'secret thing' });
		expect(await failure('events.get', { event_id: E1 })).not.toContain(
			'secret',
		);
		changes['POST /restart'] = () => no(403, { detail: 'Access denied' });
		expect(await failure('server.restart')).toContain(
			'the role of this user does not allow it',
		);
	});
});

it('asks for the stronger approval where people can get a notification', () => {
	expect([
		routes['events.create'].riskLevel,
		routes['events.end'].riskLevel,
	]).toEqual(['destructive', 'destructive']);
});

it('declares the names, plates and descriptions of a detection and an item', async () => {
	state[`/events/${E1}`] = event(
		E1,
		{ sub_label: 'Kim' },
		{
			sub_label_score: 0.9,
			recognized_license_plate: 'B-AB 123',
			recognized_license_plate_score: 0.8,
		},
	);
	const { sub_label, sub_label_score, license_plate, license_plate_score } =
		outputs['events.get'].parse(await run('events.get', { event_id: E1 }));
	const shown: (string | number | null | undefined)[] = [
		sub_label,
		sub_label_score,
		license_plate,
		license_plate_score,
	];
	expect(shown).toEqual(['Kim', 0.9, 'B-AB 123', 0.8]);
	const R1 = '1798411763.98-abc123';
	state[`/review/${R1}`] = {
		id: R1,
		camera: 'front_door',
		severity: 'alert',
		start_time: 1_798_411_763,
		end_time: null,
		data: { metadata: { title: 'A parcel', other_concerns: ['late'] } },
	};
	const { description } = outputs['reviews.get'].parse(
		await run('reviews.get', { review_id: R1 }),
	);
	const title: string | number | null | undefined = description?.title;
	expect([title, description?.other_concerns]).toEqual(['A parcel', ['late']]);
	// What is declared is checked too.
	for (const wrong of [
		{ sub_label: {} },
		{ sub_label_score: [] },
		{ license_plate: {} },
		{ license_plate_score: [] },
	])
		expect(
			outputs['events.get'].safeParse({ ...event(E1), ...wrong }).success,
		).toBe(false);
	expect(
		outputs['reviews.get'].safeParse({ description: { title: {} } }).success,
	).toBe(false);
});
