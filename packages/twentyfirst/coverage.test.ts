import { createCorsair } from 'corsair';
import { twentyfirst } from './index';

const plugin = twentyfirst({ key: 'test-key', permissions: { mode: 'open' } });
const { api } = createCorsair({
	plugins: [plugin],
	encryptDataAtRest: false,
}).twentyfirst;
afterEach(() => jest.restoreAllMocks());

const metadata = {
	name: 'Example',
	description: 'Example',
	runtime: 'react' as const,
	registry: 'ui' as const,
	visibility: 'private' as const,
	demos: [
		{ name: 'Default', slug: 'default', file_index: 0, preview_index: 0 },
	],
};
const source = {
	metadata,
	componentCode: {
		filename: 'example.tsx',
		content: 'export const Example = () => null;',
	},
	demoFiles: [
		{ filename: 'default.tsx', content: 'export default () => null;' },
	],
	previewImages: [
		{ filename: 'cover.png', base64: 'iVBORw==', contentType: 'image/png' },
	],
};
const draftId = 'draft_1';
const themeId = '0b6f1a52-6c1b-4bb0-9d0b-0c5a1f1e9c11';

type Call = (a: typeof api) => Promise<unknown>;
type Case = {
	op: string;
	call: Call;
	method: string;
	path: string;
	query?: Record<string, string>;
	json?: unknown;
	multipart?: boolean;
	response?: unknown;
};

const cases: Case[] = [
	{
		op: 'account.get',
		call: (a) => a.account.get({}),
		method: 'GET',
		path: '/me',
	},
	{
		op: 'account.getRegistry',
		call: (a) => a.account.getRegistry({}),
		method: 'GET',
		path: '/registry/me',
	},
	{
		op: 'teams.getInviteLink',
		call: (a) => a.teams.getInviteLink({}),
		method: 'GET',
		path: '/team/invite-link',
		query: {},
	},
	{
		op: 'teams.rotateInviteLink',
		call: (a) => a.teams.rotateInviteLink({}),
		method: 'GET',
		path: '/team/invite-link',
		query: { refresh: '1' },
	},
	{
		op: 'teams.createInviteLink',
		call: (a) => a.teams.createInviteLink({}),
		method: 'POST',
		path: '/team/invite-link',
	},
	{
		op: 'libraries.list',
		call: (a) => a.libraries.list({}),
		method: 'GET',
		path: '/libraries',
		response: { libraries: [] },
	},
	{
		op: 'libraries.create',
		call: (a) => a.libraries.create({ body: { name: 'Kit', slug: 'kit' } }),
		method: 'POST',
		path: '/libraries',
		json: { name: 'Kit', slug: 'kit' },
	},
	{
		op: 'libraries.get',
		call: (a) => a.libraries.get({ slug: 'kit' }),
		method: 'GET',
		path: '/libraries/kit',
	},
	{
		op: 'libraries.update',
		call: (a) =>
			a.libraries.update({
				slug: 'kit',
				body: { description: 'New', public_page: false },
			}),
		method: 'PATCH',
		path: '/libraries/kit',
		json: { description: 'New', public_page: false },
	},
	{
		op: 'libraries.update (logo upload)',
		call: (a) =>
			a.libraries.update({
				slug: 'kit',
				body: { name: 'Kit', logo: { filename: 'logo.png', base64: 'YQ==' } },
			}),
		method: 'PATCH',
		path: '/libraries/kit',
		multipart: true,
	},
	{
		op: 'components.search',
		call: (a) => a.components.search({ q: 'card', scope: 'mine' }),
		method: 'GET',
		path: '/components/search',
		query: { q: 'card', scope: 'mine' },
		response: { query: 'card', scope: 'mine', results: [] },
	},
	{
		op: 'components.getInstallPackage',
		call: (a) =>
			a.components.getInstallPackage({ username: '@me', slug: 'card' }),
		method: 'GET',
		path: '/components/install/me/card',
		response: { files: [] },
	},
	{
		op: 'components.publish',
		call: (a) => a.components.publish({ body: source }),
		method: 'POST',
		path: '/components/publish',
		multipart: true,
	},
	{
		op: 'components.update',
		call: (a) =>
			a.components.update({ slug: 'card', body: { visibility: 'private' } }),
		method: 'PATCH',
		path: '/components/card',
		json: { visibility: 'private' },
	},
	{
		op: 'components.unpublish',
		call: (a) => a.components.unpublish({ slug: 'card' }),
		method: 'DELETE',
		path: '/components/card',
	},
	{
		op: 'components.submitReview',
		call: (a) =>
			a.components.submitReview({ slug: 'card', body: { action: 'withdraw' } }),
		method: 'POST',
		path: '/components/card/review',
		json: { action: 'withdraw' },
	},
	{
		op: 'templates.publish',
		call: (a) =>
			a.templates.publish({
				body: {
					name: 'Site',
					website_preview_url: 'https://example.com',
					preview_url: 'https://example.com/p.png',
				},
			}),
		method: 'POST',
		path: '/templates/publish',
		json: {
			name: 'Site',
			website_preview_url: 'https://example.com',
			preview_url: 'https://example.com/p.png',
		},
	},
	{
		op: 'templates.update',
		call: (a) => a.templates.update({ id: 25, body: { price: 0 } }),
		method: 'PATCH',
		path: '/templates/25',
		json: { price: 0 },
	},
	{
		op: 'templates.delete',
		call: (a) => a.templates.delete({ id: 25 }),
		method: 'DELETE',
		path: '/templates/25',
	},
	{
		op: 'themes.publish',
		call: (a) =>
			a.themes.publish({
				body: { name: 'Mono', css: ':root{} .dark{}', tags: ['mono'] },
			}),
		method: 'POST',
		path: '/themes/publish',
		json: { name: 'Mono', css: ':root{} .dark{}', tags: ['mono'] },
	},
	{
		op: 'themes.update',
		call: (a) =>
			a.themes.update({ id: themeId, body: { visibility: 'private' } }),
		method: 'PATCH',
		path: `/themes/${themeId}`,
		json: { visibility: 'private' },
	},
	{
		op: 'themes.unpublish',
		call: (a) => a.themes.unpublish({ id: themeId }),
		method: 'DELETE',
		path: `/themes/${themeId}`,
	},
	{
		op: 'profile.get',
		call: (a) => a.profile.get({}),
		method: 'GET',
		path: '/profile',
	},
	{
		op: 'profile.replaceBento',
		call: (a) => a.profile.replaceBento({ body: { enabled: false } }),
		method: 'PUT',
		path: '/profile/bento',
		json: { enabled: false },
	},
	{
		op: 'profile.uploadMedia',
		call: (a) =>
			a.profile.uploadMedia({
				body: { dataUrl: 'data:image/png;base64,YQ==' },
			}),
		method: 'POST',
		path: '/profile/media',
		json: { dataUrl: 'data:image/png;base64,YQ==' },
	},
	{
		op: 'drafts.listWorkspaces',
		call: (a) =>
			a.drafts.listWorkspaces({ limit: 5, status: 'draft', draftCursor: 'c2' }),
		method: 'GET',
		path: '/component-workspaces',
		query: { limit: '5', status: 'draft', draft_cursor: 'c2' },
	},
	{
		op: 'drafts.createRevision',
		call: (a) => a.drafts.createRevision({ componentId: 7 }),
		method: 'POST',
		path: '/component-workspaces/7/revision',
	},
	{
		op: 'drafts.create',
		call: (a) =>
			a.drafts.create({
				body: {
					...source,
					draftRequestId: '6f1c3a0e-8d2b-4c1e-9a7f-2b3c4d5e6f70',
				},
			}),
		method: 'POST',
		path: '/components/drafts',
		multipart: true,
	},
	{
		op: 'drafts.get',
		call: (a) => a.drafts.get({ draftId }),
		method: 'GET',
		path: `/components/drafts/${draftId}`,
	},
	{
		op: 'drafts.delete',
		call: (a) => a.drafts.delete({ draftId }),
		method: 'DELETE',
		path: `/components/drafts/${draftId}`,
	},
	{
		op: 'drafts.publish',
		call: (a) => a.drafts.publish({ draftId, body: source }),
		method: 'POST',
		path: `/components/drafts/${draftId}/publish`,
		multipart: true,
	},
	{
		op: 'drafts.getReview',
		call: (a) => a.drafts.getReview({ draftId }),
		method: 'GET',
		path: `/components/drafts/${draftId}/review`,
	},
	{
		op: 'drafts.requestReview',
		call: (a) =>
			a.drafts.requestReview({ draftId, body: { action: 'ensure_media' } }),
		method: 'POST',
		path: `/components/drafts/${draftId}/review`,
		json: { action: 'ensure_media' },
	},
	{
		op: 'drafts.updateSource',
		call: (a) => a.drafts.updateSource({ draftId, body: source }),
		method: 'POST',
		path: `/components/drafts/${draftId}/source`,
		multipart: true,
	},
];

it('registers all 33 operations with their risk levels', () => {
	const ops = Object.keys(plugin.endpointSchemas ?? {});
	expect(ops).toHaveLength(33);
	const tested = new Set(cases.map((c) => c.op.split(' ')[0]));
	expect([...tested].sort()).toEqual([...ops].sort());
	const risk = (op: string) =>
		(plugin.endpointMeta as Record<string, { riskLevel: string }>)[op]
			?.riskLevel;
	expect(risk('components.publish')).toBe('destructive');
	expect(risk('drafts.delete')).toBe('destructive');
	expect(risk('teams.rotateInviteLink')).toBe('destructive');
	expect(risk('profile.replaceBento')).toBe('destructive');
	expect(risk('teams.getInviteLink')).toBe('read');
	expect(risk('libraries.list')).toBe('read');
});

it.each(cases)(
	'$op sends $method $path',
	async ({ call, method, path, query, json, multipart, response }) => {
		const fetchMock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(response ?? { ok: true }));
		await expect(call(api)).resolves.toBeDefined();
		const [url, init] = fetchMock.mock.calls[0] ?? [];
		const sent = new URL(String(url));
		expect(sent.origin + sent.pathname).toBe(`https://21st.dev/api/v1${path}`);
		expect(init?.method).toBe(method);
		expect(new Headers(init?.headers).get('authorization')).toBe(
			'Bearer test-key',
		);
		if (query) expect(Object.fromEntries(sent.searchParams)).toEqual(query);
		if (json !== undefined) {
			expect(new Headers(init?.headers).get('content-type')).toContain(
				'application/json',
			);
			expect(JSON.parse(String(init?.body))).toEqual(json);
		}
		if (multipart) expect(init?.body).toBeInstanceOf(FormData);
	},
);

it('sends the component in the multipart fields the 21st CLI uses', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ success: true, component_id: 1 }));
	await expect(
		api.components.publish({ body: { ...source, expectedComponentId: 1 } }),
	).resolves.toMatchObject({ success: true, component_id: 1 });
	const form = fetchMock.mock.calls[0]?.[1]?.body as FormData;
	expect([...new Set(form.keys())].sort()).toEqual([
		'component_code',
		'demo_files',
		'expected_component_id',
		'metadata',
		'preview_images',
	]);
	expect(JSON.parse(String(form.get('metadata')))).toEqual(metadata);
	const code = form.get('component_code') as File;
	expect(code.name).toBe('example.tsx');
	expect(code.type).toBe('text/plain');
	await expect(code.text()).resolves.toBe('export const Example = () => null;');
	const demo = form.getAll('demo_files') as File[];
	expect(demo.map((f) => f.name)).toEqual(['default.tsx']);
	const cover = form.get('preview_images') as File;
	expect(cover.type).toBe('image/png');
	expect(Buffer.from(await cover.arrayBuffer()).toString('base64')).toBe(
		'iVBORw==',
	);
	expect(form.get('expected_component_id')).toBe('1');
});

it('sends a draft request id, generating one when omitted', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ state: 'draft', draft_id: 'd1' }));
	await api.drafts.create({ body: source });
	const generated = (fetchMock.mock.calls[0]?.[1]?.body as FormData).get(
		'draft_request_id',
	);
	expect(String(generated)).toMatch(/^[0-9a-f-]{36}$/);
});

it('rejects a file with both or neither of content and base64', async () => {
	const fetchMock = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.components.publish({
			body: { ...source, componentCode: { filename: 'a.tsx' } },
		}),
	).rejects.toThrow();
	await expect(
		api.components.publish({
			body: {
				...source,
				componentCode: { filename: 'a.tsx', content: 'a', base64: 'YQ==' },
			},
		}),
	).rejects.toThrow();
	expect(fetchMock).not.toHaveBeenCalled();
});

it('sends a library logo upload as a multipart file part', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ library: { slug: 'kit' } }));
	await api.libraries.update({
		slug: 'kit',
		body: {
			public_page: true,
			logo: { filename: 'logo.png', base64: 'YQ==', contentType: 'image/png' },
		},
	});
	const form = fetchMock.mock.calls[0]?.[1]?.body as FormData;
	expect(form.get('public_page')).toBe('true');
	const logo = form.get('logo') as File;
	expect(logo.name).toBe('logo.png');
	expect(logo.type).toBe('image/png');
});

it('keeps 21st error codes but not the request body in errors', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				error: 'invalid_request',
				message: 'A library needs a name and a slug.',
				status: 400,
				retryable: false,
				request_id: 'req_1',
				details: { echoed: 'secret-body-value' },
			},
			{ status: 400 },
		),
	);
	const error = await api.libraries
		.create({ body: { name: 'secret-body-value', slug: 'x' } })
		.catch((e: unknown) => e);
	expect(error).toMatchObject({
		status: 400,
		body: { error: 'invalid_request', request_id: 'req_1' },
	});
	expect(String((error as Error).message)).toBe(
		'21st request failed (HTTP 400 invalid_request): A library needs a name and a slug.',
	);
	expect(JSON.stringify(error)).not.toContain('secret-body-value');
});

it('keeps status and retryAfter on a 429 after sanitizing the error', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () =>
			Response.json(
				{ error: 'rate_limit_exceeded', message: 'Slow down', status: 429 },
				{ status: 429, headers: { 'Retry-After': '1' } },
			),
		);
	const error = await api.profile.get({}).catch((e: unknown) => e);
	expect(error).toMatchObject({
		status: 429,
		body: { error: 'rate_limit_exceeded' },
	});
	expect((error as { retryAfter?: number }).retryAfter).toBeGreaterThan(0);
}, 20_000);

it('rejects an invalid bento block instead of sending it', async () => {
	const fetchMock = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.profile.replaceBento({
			// @ts-expect-error not a 21st block type
			body: { blocks: [{ type: 'invalid' }] },
		}),
	).rejects.toThrow();
	await expect(api.profile.replaceBento({ body: {} })).rejects.toThrow();
	expect(fetchMock).not.toHaveBeenCalled();
});

it('accepts clear and enabled bento bodies', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () =>
			Response.json({ enabled: true, blocks: [] }),
		);
	await api.profile.replaceBento({ body: { clear: true } });
	await api.profile.replaceBento({ body: { enabled: true } });
	expect(fetchMock.mock.calls.map((c) => String(c[1]?.body))).toEqual([
		'{"clear":true}',
		'{"enabled":true}',
	]);
});
