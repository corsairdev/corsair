// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests'; // Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';

import { moodle } from './index';

type Id = keyof typeof endpointMeta;
type Case = {
	id: Id;
	args: Record<string, unknown>;
	response: unknown;
	path: string;
	method: string;
	status: number;
	risk: string;
};
const cases: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
const key = randomBytes(24).toString('hex');
const expected: Record<string, Record<string, string>> = JSON.parse(
	readFileSync(join(__dirname, 'form-cases.json'), 'utf8'),
);
const baseUrl = 'https://learn.example.org/sub/';
const plugin = moodle({
	key,
	baseUrl,
	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).moodle.api;
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function call(id: Id, args: object): Promise<unknown> {
	const [group, action] = id.split('.');
	if (!group || !action || !Object.hasOwn(api, group))
		throw new Error('Missing fixture group');
	const resource: unknown = Reflect.get(api, group);
	if (
		!resource ||
		typeof resource !== 'object' ||
		!Object.hasOwn(resource, action)
	)
		throw new Error('Missing fixture operation');
	const method: unknown = Reflect.get(resource, action);
	if (typeof method !== 'function') throw new Error('Expected an endpoint');
	return method(args);
}
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('Offline'));
afterEach(() => mock.mockReset().mockRejectedValue(new Error('Offline')));
afterAll(() => mock.mockRestore());
function reply(data: unknown, status: number) {
	return new Response(
		status === 204 || data === null ? null : JSON.stringify(data),
		{ status },
	);
}
it('has an independent transport case for every operation', () => {
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(endpointMeta).sort(),
	);
});
it.each(cases)(
	'$id validates the response, parameters, authorization and risk level',
	async (c) => {
		const files: Record<string, string> = {
			'files.download': 'application/pdf',
		};
		const mime = files[c.id];
		mock.mockResolvedValueOnce(
			mime
				? new Response(new Uint8Array([1, 2, 3]), {
						headers: { 'Content-Type': mime },
					})
				: reply(c.response, c.status),
		);
		const result = await call(c.id, c.args);
		expect(endpointSchemas[c.id].output.safeParse(result).success).toBe(true);
		if (mime)
			expect(result).toMatchObject({
				contentBase64: 'AQID',
				contentType: mime,
				byteLength: 3,
			});
		const [target, init] = mock.mock.calls[0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe(
			'https://learn.example.org/sub' + c.path,
		);
		expect(init).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		const h = new Headers(init?.headers);
		if (c.id === 'files.download') {
			expect(url.searchParams.get('token')).toBe(key);
			expect(init?.body).toBeUndefined();
		} else {
			expect(h.get('Content-Type')).toBe('application/x-www-form-urlencoded');
			expect(h.has('Authorization')).toBe(false);
			expect(url.search).toBe('');
			expect(
				Object.fromEntries(new URLSearchParams(String(init?.body))),
			).toEqual({ ...expected[c.id], wstoken: key });
		}
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
		mock.mockResolvedValueOnce(new Response(mime ? null : 'invalid JSON'));
		await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
		expect(mock).toHaveBeenCalledTimes(2);
	},
);

it('limits each credential fallback to an implicit default account', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object, op = 'site.info') =>
		plugin.keyBuilder!(
			{ ...s, keys, meteredOperationId: op } as never,
			'endpoint',
		);
	const saved = randomBytes(24).toString('hex');
	const stored = await resolve(scope, {
		get_api_key: async () => saved,
		get_base_url: async () => null,
	});
	expect(JSON.parse(stored)).toEqual({ key: saved, baseUrl });
	for (const s of [
		{},
		{ tenantId: 'default' },
		{ ...scope, tenantId: 'other' },
		{ ...scope, hasExplicitAccount: true },
	]) {
		await expect(resolve(s)).rejects.toThrow();
		await expect(
			resolve(s, { get_api_key: async () => null }),
		).rejects.toThrow();
	}

	expect(mock).not.toHaveBeenCalled();
});
it.each([401, 403, 429, 500])(
	'preserves HTTP %i, hides echoed credentials and never repeats a mutation',
	async (status) => {
		const c = (cases.find((x) => x.risk === 'destructive') ?? cases[0])!;
		mock.mockResolvedValueOnce(
			new Response(key, { status, headers: { 'Retry-After': '120' } }),
		);
		const error = await call(c.id, c.args).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, retryAfter: 120000 });
		expect(JSON.stringify(error)).not.toContain(key);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
it.each([
	[
		'a web page',
		() => new Response('<!DOCTYPE html><title>Log in</title>'),
		{ status: 404, says: 'opens a web page' },
	],
	[
		'a redirect to another host',
		() =>
			new Response(null, {
				status: 303,
				headers: { Location: 'https://campus.example.org/login?token=private' },
			}),
		{ status: 404, says: 'sends visitors to campus.example.org.' },
	],
	[
		'a redirect on the same host',
		() => new Response(null, { status: 303, headers: { Location: '/login/' } }),
		{ status: 404, says: 'not the address of the Moodle site' },
	],
	[
		'web services turned off',
		() => new Response('', { status: 403 }),
		{ status: 403, says: 'turn on web services' },
	],
	[
		'a function the service leaves out',
		() => reply({ errorcode: 'accessexception', message: 'private' }, 200),
		{ status: 403, says: 'not allowed to use this function' },
	],
	[
		'a code without its own words',
		() => reply({ errorcode: 'wsusercannotassign', message: 'private' }, 200),
		{ status: 400, says: 'Moodle refused the call (wsusercannotassign)' },
	],
] as const)(
	'says what is wrong for %s',
	async (_, response, { status, says }) => {
		mock.mockResolvedValueOnce(response());
		const error = await call('site.info', {}).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({
			status,
			body: { message: expect.stringContaining(says) },
		});
		expect(JSON.stringify(error)).not.toMatch(/private|<title>/);
	},
);
it.each([
	['a web page', () => new Response('<html></html>')],
	[
		'a redirect',
		() => new Response(null, { status: 303, headers: { Location: '/' } }),
	],
	[
		'an error from inside the function',
		() => reply({ errorcode: 'nopermissions' }, 200),
	],
] as const)(
	'treats a write answered with %s as one that may have run',
	async (_, response) => {
		const c = cases.find((x) => x.id === 'enrollments.enrol')!;
		mock.mockResolvedValueOnce(response());
		await expect(call(c.id, c.args)).rejects.toMatchObject({
			status: 408,
			body: { message: expect.stringContaining('Check the outcome') },
		});
	},
);
it('warns in the body when a write fails with a 5xx', async () => {
	const c = cases.find((x) => x.id === 'enrollments.enrol')!;
	mock.mockResolvedValueOnce(new Response('', { status: 502 }));
	await expect(call(c.id, c.args)).rejects.toMatchObject({
		status: 502,
		body: { message: expect.stringContaining('Check the outcome') },
	});
});
it('says that a write refused before the function did not run', async () => {
	const c = cases.find((x) => x.id === 'enrollments.enrol')!;
	mock.mockResolvedValueOnce(reply({ errorcode: 'accessexception' }, 200));
	await expect(call(c.id, c.args)).rejects.toMatchObject({ status: 403 });
});
it.each([
	['/course/index.php', '/course'],
	['/user/webservice/rest/server.php', '/user'],
	['/course/user/profile.php', '/course'],
	['/grade/mod/quiz/view.php', '/grade'],
	['/mod/h5pactivity/view.php', ''],
])('keeps the installation folder of %s', async (path, folder) => {
	const origin = 'https://learn.example.org';
	mock.mockResolvedValueOnce(reply(cases[0]!.response, 200));
	const account = createCorsair({
		plugins: [moodle({ key, baseUrl: origin + path })],
	}).moodle;
	await account.api.site.info({});
	expect(String(mock.mock.calls[0]?.[0])).toBe(
		origin + folder + '/webservice/rest/server.php',
	);
});
it('says a site that does not answer may have the wrong address', async () => {
	mock.mockRejectedValueOnce(new Error('getaddrinfo ENOTFOUND'));
	await expect(call('site.info', {})).rejects.toMatchObject({
		status: 503,
		body: { message: expect.stringContaining('Check its address') },
	});
});
it('rejects empty success bodies', async () => {
	const c = cases[0]!;
	mock.mockResolvedValueOnce(new Response(''));
	await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
});
it.each([
	'http://shop.example.org',
	'https://user@shop.example.org',
	'file:///tmp/test',
])('refuses unsafe server %s', async (baseUrl) => {
	const account = createCorsair({ plugins: [moodle({ key, baseUrl })] }).moodle;
	await expect(account.api.site.info({})).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});
it('removes the private file key and rejects application errors in HTTP 200', async () => {
	const c = cases[0]!;
	mock.mockResolvedValueOnce(
		reply({ ...(c.response as object), userprivateaccesskey: key }, 200),
	);
	expect(JSON.stringify(await call(c.id, {}))).not.toContain(key);
	mock.mockResolvedValueOnce(
		reply({ exception: 'webservice_access_exception', message: key }, 200),
	);
	await expect(call(c.id, {})).rejects.toThrow('request_failed');
});
it('rejects missing Moodle arguments and incorrect scalar response types', () => {
	for (const key of [
		'course.getModule',
		'course.editModule',
		'course.editSection',
		'tag.getTagindex',
		'tag.getTagindexPerArea',
		'tag.getTags',
		'tag.updateTags',
		'site.updateInplaceEditable',
	] as const)
		expect(endpointSchemas[key].input.safeParse({}).success).toBe(false);
	expect(
		endpointSchemas['course.duplicateCourse'].output.safeParse({
			id: [],
			shortname: 'Stats',
		}).success,
	).toBe(false);
	expect(
		endpointSchemas['site.updateInplaceEditable'].output.safeParse({
			displayvalue: [],
		}).success,
	).toBe(false);
});
const vendorCases: [Id, unknown][] = JSON.parse(
	readFileSync(join(__dirname, 'vendor-samples.json'), 'utf8'),
);
it.each(vendorCases)(
	'checks the documented %s shape through transport',
	async (id, value) => {
		const c = cases.find((x) => x.id === id)!;
		mock.mockResolvedValueOnce(reply(value, c.status));
		expect(await call(id, c.args)).toBeDefined();
	},
);
it('reports an oversized response explicitly', async () => {
	const c = cases[0]!;
	mock.mockResolvedValueOnce(
		new Response('{}', { headers: { 'Content-Length': '999999999' } }),
	);
	await expect(call(c.id, c.args)).rejects.toThrow(/too large/);
});
it('rejects missing response objects unless the API documents an empty success', () => {
	const allowed = new Set<string>([]);
	for (const { id } of cases)
		if (!allowed.has(id))
			expect({
				id,
				accepted: endpointSchemas[id].output.safeParse({}).success,
			}).toEqual({ id, accepted: false });
});
it('warns after a write loses its connection', async () => {
	const c = cases.find((x) => x.risk !== 'read' && x.method !== 'GET')!;
	mock.mockRejectedValueOnce(new Error('connection reset'));
	const error = await call(c.id, c.args).catch((e: unknown) => e);
	expect(String(error)).toContain('Check the outcome before retrying');
	expect(error).toMatchObject({
		status: 408,
		body: { message: expect.stringContaining('Check the outcome') },
	});
});
it('keeps vendor content and customer map keys while removing credential fields', async () => {
	const c = cases.find((x) => x.id === 'site.info')!;
	const content = {
		description: 'sample',
		request_body: 'request',
		headers: { title: 'test' },
		metadata: {
			token: 'label',
			'reset-password': 'notify',
			secret: 'preference',
		},
		flags: { userprivateaccesskey: true },
	};
	mock.mockResolvedValueOnce(
		reply(
			{ ...(c.response as object), ...content, userprivateaccesskey: key },
			200,
		),
	);
	const result = await call(c.id, c.args);
	expect(result).toMatchObject(content);
	expect(JSON.stringify(result)).not.toContain(key);
});
it('encodes punctuation in a single resource ID', async () => {
	const c = cases.find((x) => x.id === 'files.download')!;
	mock.mockResolvedValueOnce(reply(c.response, c.status));
	await call(c.id, { ...c.args, component: 'part%?#' });
	expect(String(mock.mock.calls[0]?.[0])).toContain('part%25%3F%23');
});
it.each([
	'/shop',
	'/shop/course/view.php?tab=1#section',
	'/shop/user/managetoken.php?lang=en',
	'/shop/user/profile.php?id=4',
	'/shop/mod/assign/view.php?id=9',
])('preserves the context of a pasted browser address', async (path) => {
	const c = cases[0]!;
	mock.mockResolvedValueOnce(reply(c.response, 200));
	const account = createCorsair({
		plugins: [moodle({ key, baseUrl: 'https://shop.example.org' + path })],
	}).moodle;
	await account.api.site.info({});
	expect(String(mock.mock.calls[0]?.[0])).toBe(
		'https://shop.example.org/shop/webservice/rest/server.php',
	);
	expect(String(mock.mock.calls[0]?.[0])).not.toMatch(/tab=|#section/);
});
it('runs the Connect read with a temporary stored account', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'moodle');
		const account = createCorsair({
			plugins: [moodle()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		}).moodle;
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		await account.keys.set_base_url(baseUrl);
		mock.mockResolvedValueOnce(reply(cases[0]!.response, 200));
		expect(await account.api.site.info({})).toBeDefined();
	} finally {
		cleanup();
	}
});
it('rejects a malformed credential without echoing it', async () => {
	const bad = key + '\ninvalid';
	const account = createCorsair({
		plugins: [moodle({ key: bad, baseUrl })],
	}).moodle;
	const error = await account.api.site.info({}).catch((e: unknown) => e);
	expect(error).toBeInstanceOf(Error);
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});
it('reports only fixed provider error codes', async () => {
	const c = cases[0]!;
	mock.mockResolvedValueOnce(
		reply({ code: 'bad_request', message: 'private customer' }, 400),
	);
	const error = await call(c.id, c.args).catch((e: unknown) => e);
	expect(String(error)).toContain('bad_request');
	expect(String(error)).not.toMatch(/private customer|Check the outcome/);
});
it('preserves customer text verbatim, including reset templates and codes', async () => {
	const c = cases.find((v) => v.id === 'site.info')!;
	const text =
		'https://example.com/reset-password/{{token}}?token=abc your verification code is 123456';
	mock.mockResolvedValueOnce(
		reply({ ...(c.response as object), detail: text }, 200),
	);
	expect(await call(c.id, c.args)).toMatchObject({ detail: text });
});

it.each([
	'site.updateInplaceEditable',
	'user.updateUserPreferences',
	'competency.removeCompetencyFromCourse',
	'competency.removeCompetencyFromTemplate',
	'competency.removeCompetencyFromPlan',
	'competency.completePlan',
	'competency.reopenPlan',
] as const)('R9 restricts %s', (k) =>
	expect(endpointMeta[k].riskLevel).toBe('destructive'),
);
it.each(['site.info', 'files.download'] as const)(
	'R9 surfaces a bad Moodle token from HTTP 200 on %s',
	async (id) => {
		mock.mockResolvedValueOnce(
			reply({ error: 'private data', errorcode: 'invalidtoken' }, 200),
		);
		const error = await call(id, cases.find((c) => c.id === id)!.args).catch(
			(e: unknown) => e,
		);
		expect(String(error)).toContain('invalidtoken');
		expect(String(error)).not.toContain('private data');
		expect(error).toMatchObject({ status: 401 });
	},
);
it.each([
	['course.createCourses', 'courses[0][visible]'],
	['course.duplicateCourse', 'visible'],
	['competency.createTemplate', 'template[visible]'],
	['competency.createFramework', 'competencyframework[visible]'],
] as const)('R9 sends hidden visibility for %s', async (id, field) => {
	const c = cases.find((x) => x.id === id)!;
	mock.mockResolvedValueOnce(reply(c.response, c.status));
	await call(id, c.args);
	const body = new URLSearchParams(String(mock.mock.calls[0]![1]?.body));
	expect(body.get(field)).toBe('0');
	if (id === 'course.duplicateCourse')
		expect(body.get('options[0][value]')).toBe('0');
});
it('R9 omits null summaries', async () => {
	const c = cases.find((x) => x.id === 'course.updateCourses')!;
	mock.mockResolvedValueOnce(reply(c.response, c.status));
	await call(c.id, { courses: [{ id: 2, summary: null }] });
	expect(String(mock.mock.calls[0]![1]?.body)).not.toContain('null');
});
it('R9 drops unsupported category visibility and sends numeric note formats', async () => {
	expect(Object.keys(endpointMeta)).not.toContain(
		'course.createCategoriesWithVisibility',
	);
	const c = cases.find((x) => x.id === 'notes.createNotes')!;
	mock.mockResolvedValueOnce(reply(c.response, c.status));
	await call(c.id, c.args);
	expect(
		new URLSearchParams(String(mock.mock.calls[0]![1]?.body)).get(
			'notes[0][format]',
		),
	).toBe('1');
});
it('R9 accepts same-site nested files, including empty ones, and refuses other sites', async () => {
	const id = 'files.download';
	const fileurl =
		baseUrl + 'pluginfile.php/2/course/overviewfiles/folder/one.txt';
	mock.mockResolvedValueOnce(
		new Response('', { headers: { 'Content-Type': 'text/plain' } }),
	);
	expect(await call(id, { fileurl })).toMatchObject({ byteLength: 0 });
	expect(new URL(String(mock.mock.calls[0]![0])).pathname).toContain(
		'/webservice/pluginfile.php/2/course/overviewfiles/folder/one.txt',
	);
	await expect(
		call(id, { fileurl: 'https://outside.example.org/pluginfile.php/1' }),
	).rejects.toThrow();
	expect(mock).toHaveBeenCalledTimes(1);
});
it('reports the first invalid input path without echoing its value', async () => {
	const c = cases.find((x) =>
		Object.keys(x.args).some(
			(k) =>
				typeof x.args[k] === 'string' &&
				routes[x.id].path.includes('{' + k + '}'),
		),
	);
	if (!c) return;
	const field = Object.keys(c.args).find((k) =>
		routes[c.id].path.includes('{' + k + '}'),
	)!;
	const error = String(
		await call(c.id, { ...c.args, [field]: { label: 'hidden-value' } }).catch(
			(err: unknown) => err,
		),
	);
	expect(error).toContain(field);
	expect(error).not.toContain('hidden-value');
	expect(mock).not.toHaveBeenCalled();
});
it.each(['invalidtoken', 'wsusercannotassign'])(
	'retains %s on an empty-result operation',
	async (errorcode) => {
		const c = cases.find((x) => x.id === 'enrollments.enrol')!;
		mock.mockResolvedValueOnce(reply({ errorcode, error: 'private' }, 200));
		await expect(call(c.id, c.args)).rejects.toThrow(errorcode);
	},
);
it.each([{ errorcode: 'chapter' }, { exception: 'case study' }])(
	'downloads ordinary JSON files %#',
	async (value) => {
		const c = cases.find((x) => x.id === 'files.download')!;
		mock.mockResolvedValueOnce(reply(value, 200));
		expect(
			await call(c.id, { ...c.args, filename: 'lesson.json' }),
		).toMatchObject({
			filename: 'lesson.json',
			byteLength: JSON.stringify(value).length,
		});
	},
);
it('supplies grade item zero and rejects nonzero status', async () => {
	const c = cases.find((x) => x.id === 'grades.update')!;
	mock.mockResolvedValueOnce(reply(1, 200));
	await expect(
		call(c.id, { ...c.args, itemnumber: undefined }),
	).rejects.toThrow('status 1');
	expect(
		new URLSearchParams(String(mock.mock.calls[0]![1]?.body)).get('itemnumber'),
	).toBe('0');
});
