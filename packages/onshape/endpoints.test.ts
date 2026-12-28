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
	/** The least that a finished change answers. */
	plain?: Json;
	status?: number;
	headers?: Record<string, string>;
	body?: Value;
	/** What the operation looks up before its change. */
	before?: { method: string; url: string; response: Value }[];
	/** What it reads again after its change. */
	after?: { method: string; url: string; response: Value }[];
};
const load = (file: string) =>
	JSON.parse(readFileSync(__dirname + '/' + file, 'utf8'));
const cases: Case[] = load('wire.json');
const examples: { requests: [string, Json][]; replies: [string, Value][] } =
	load('examples.json');
const key = 'mock-access';
const reply = (body: Value, init?: ResponseInit) =>
	body === null
		? new Response(null, { status: 204, ...init })
		: Response.json(body, init);

function call(id: string, args: Json, ctx: object = { key }): Promise<Value> {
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
	// A refused change reads nothing afterwards. Its answers would stay in the queue.
	const spy = mock().mockReset();
	for (const look of c.before ?? [])
		spy.mockResolvedValueOnce(reply(look.response));
	spy.mockResolvedValueOnce(response);
	for (const look of c.after ?? [])
		spy.mockResolvedValueOnce(reply(look.response));
	return spy;
}
// Resolves with the refusal, so its fields can be checked.
const refusal = (c: Case): Promise<ApiError> =>
	call(c.id, c.args).then(
		() => {
			throw new Error(c.id + ' was not refused');
		},
		(error: ApiError) => error,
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
	const calls = spy.mock.calls.map(([url, init]) => [
		init?.method,
		String(url),
	]);
	const own = c.before?.length ?? 0;
	expect(calls.slice(0, own)).toEqual(
		(c.before ?? []).map((look) => [look.method, look.url]),
	);
	expect(calls.slice(own + 1)).toEqual(
		(c.after ?? []).map((look) => [look.method, look.url]),
	);
	const [url, init] = spy.mock.calls[own]!;
	expect(String(url)).toBe(c.url);
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(headers.get('Accept')).toBe(
		byId[c.id]!.binary ? '*/*' : 'application/json',
	);
	expect(headers.get('Content-Type')).toBe(
		c.method === 'GET' || byId[c.id]!.form ? null : 'application/json',
	);
	for (const [name, value] of Object.entries(c.headers ?? {}))
		expect(headers.get(name)).toBe(value);
	const sent =
		init?.body instanceof FormData
			? Object.fromEntries(init.body)
			: init?.body && JSON.parse(String(init.body));
	expect(sent ?? undefined).toEqual(c.body);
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
		const error = await call(c.id, c.args, { key: bad }).catch((e) => e);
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
		// These have a file of their own.
		...([
			[
				'files.download',
				{
					did: 'e60c4803eaf2ac8be492c18e',
					wid: 'd2558da712764516cc9fec62',
					eid: '6bed6b43463f6a46a37b4a22',
				},
				'/blobelements/d/{did}/w/{wid}/e/{eid}',
			],
			[
				'translations.download',
				{ did: 'e60c4803eaf2ac8be492c18e', fid: '5f0c3b2a9d1e4c7788aa1122' },
				'/documents/d/{did}/externaldata/{fid}',
			],
			[
				'comments.downloadAttachment',
				{
					cid: '5f0c3b2a9d1e4c7788aa1122',
					fdid: '5f0c3b2a9d1e4c7788aa1122',
					ext: 'png',
				},
				'/comments/{cid}/attachment/{fdid}.{ext}',
			],
			[
				'thumbnails.download',
				{
					did: 'e60c4803eaf2ac8be492c18e',
					wv: 'w',
					wvid: 'd2558da712764516cc9fec62',
					eid: '6bed6b43463f6a46a37b4a22',
					sz: '300x170',
				},
				'/thumbnails/d/{did}/{wv}/{wvid}/e/{eid}/s/{sz}',
			],
			[
				'thumbnails.downloadForDocument',
				{
					did: 'e60c4803eaf2ac8be492c18e',
					wid: 'd2558da712764516cc9fec62',
					sz: '300x170',
				},
				'/thumbnails/d/{did}/w/{wid}/s/{sz}',
			],
			[
				'parts.downloadStl',
				{
					did: 'e60c4803eaf2ac8be492c18e',
					wvm: 'w',
					wvmid: 'd2558da712764516cc9fec62',
					eid: '6bed6b43463f6a46a37b4a22',
					partid: 'JHD',
					units: 'millimeter',
				},
				'/parts/d/{did}/{wvm}/{wvmid}/e/{eid}/partid/{partid}/stl',
			],
			[
				'parts.downloadGltf',
				{
					did: 'e60c4803eaf2ac8be492c18e',
					wvm: 'w',
					wvmid: 'd2558da712764516cc9fec62',
					eid: '6bed6b43463f6a46a37b4a22',
					partid: 'JHD',
				},
				'/parts/d/{did}/{wvm}/{wvmid}/e/{eid}/partid/{partid}/gltf',
			],
			[
				'parts.downloadParasolid',
				{
					did: 'e60c4803eaf2ac8be492c18e',
					wvm: 'w',
					wvmid: 'd2558da712764516cc9fec62',
					eid: '6bed6b43463f6a46a37b4a22',
					partid: 'JHD',
				},
				'/parts/d/{did}/{wvm}/{wvmid}/e/{eid}/partid/{partid}/parasolid',
			],
			[
				'partStudios.downloadStl',
				{
					did: 'e60c4803eaf2ac8be492c18e',
					wvm: 'w',
					wvmid: 'd2558da712764516cc9fec62',
					eid: '6bed6b43463f6a46a37b4a22',
					units: 'millimeter',
				},
				'/partstudios/d/{did}/{wvm}/{wvmid}/e/{eid}/stl',
			],
			[
				'partStudios.downloadGltf',
				{
					did: 'e60c4803eaf2ac8be492c18e',
					wvm: 'w',
					wvmid: 'd2558da712764516cc9fec62',
					eid: '6bed6b43463f6a46a37b4a22',
				},
				'/partstudios/d/{did}/{wvm}/{wvmid}/e/{eid}/gltf',
			],
			[
				'partStudios.downloadParasolid',
				{
					did: 'e60c4803eaf2ac8be492c18e',
					wvm: 'w',
					wvmid: 'd2558da712764516cc9fec62',
					eid: '6bed6b43463f6a46a37b4a22',
				},
				'/partstudios/d/{did}/{wvm}/{wvmid}/e/{eid}/parasolid',
			],
			[
				'files.upload',
				{
					did: 'e60c4803eaf2ac8be492c18e',
					wid: 'd2558da712764516cc9fec62',
					file: 'https://example.org/gear.step',
				},
				'/blobelements/d/{did}/w/{wid}',
			],
			[
				'files.replace',
				{
					did: 'e60c4803eaf2ac8be492c18e',
					wid: 'd2558da712764516cc9fec62',
					eid: '6bed6b43463f6a46a37b4a22',
					file: 'https://example.org/gear.step',
				},
				'/blobelements/d/{did}/w/{wid}/e/{eid}',
			],
			[
				'translations.import',
				{
					did: 'e60c4803eaf2ac8be492c18e',
					wid: 'd2558da712764516cc9fec62',
					file: 'https://example.org/gear.step',
				},
				'/translations/d/{did}/w/{wid}',
			],
			[
				'comments.attachImage',
				{
					cid: '5f0c3b2a9d1e4c7788aa1122',
					file: 'https://example.org/wall.png',
				},
				'/comments/{cid}/attachment',
			],
			[
				'materials.replaceLibrary',
				{
					did: 'e60c4803eaf2ac8be492c18e',
					wid: 'd2558da712764516cc9fec62',
					eid: '6bed6b43463f6a46a37b4a22',
					file: 'https://example.org/materials.csv',
				},
				'/materials/libraries/d/{did}/w/{wid}/e/{eid}/csv',
			],
		] as [string, Json, string][]),
	];
	// Parts, features and instances have IDs such as R/ED. The client encodes the slash.
	const slashed = new Set([
		'assemblies.updateFeature fid',
		'assemblies.deleteFeature fid',
		'assemblies.deleteInstance nid',
		'partStudios.updateFeature fid',
		'partStudios.deleteFeature fid',
		'parts.getBodyDetails partid',
		'parts.getBoundingBoxes partid',
		'parts.getMassProperties partid',
		'parts.listTessellatedEdges partid',
		'parts.listTessellatedFaces partid',
		'parts.getShadedViews partid',
		'parts.getBendTable partid',
		'sketches.getBoundingBoxes sid',
		'sketches.listTessellatedEntities sid',
		'metadata.getPart pid',
		'metadata.updatePart pid',
		'standardContent.getMetadata pid',
		'revisions.listForPart pid',
		'partStudios.updateFeatureFromDocument fid',
		'parts.downloadStl partid',
		'parts.downloadGltf partid',
		'parts.downloadParasolid partid',
	]);
	let checked = 0;
	for (const [id, args, path] of paths)
		for (const [, field] of path.matchAll(/\{(\w+)\}/g))
			for (const value of bad) {
				if (value === 'a/b' && slashed.has(id + ' ' + field)) continue;
				checked++;
				await expect(call(id, { ...args, [field!]: value })).rejects.toThrow(
					'input at ' + field,
				);
			}
	expect(checked).toBeGreaterThan(0);
	expect(spy).not.toHaveBeenCalled();
});
it('writes the calls the way the guides show them', async () => {
	const spy = mock().mockImplementation(async () => Response.json({ id: 'a' }));
	const ID = '5f0c3b2a9d1e4c7788aa1122';
	const did = 'e60c4803eaf2ac8be492c18e';
	const wid = 'd2558da712764516cc9fec62';
	const eid = '6bed6b43463f6a46a37b4a22';
	const properties = [{ propertyId: 'a1', value: 'Drill bit' }];
	for (const [id, args, path, body] of [
		[
			'metadata.updatePart',
			{ did, wid, eid, pid: 'JHD', body: { properties } },
			`/metadata/d/${did}/w/${wid}/e/${eid}/p/JHD`,
			{ jsonType: 'metadata-part', partId: 'JHD', properties },
		],
		[
			'metadata.getPart',
			{ did, wvm: 'w', wvmid: wid, eid, iden: 'p', pid: 'R/ED' },
			`/metadata/d/${did}/w/${wid}/e/${eid}/p/R%2FED`,
			undefined,
		],
		[
			'assemblies.deleteInstance',
			{ did, wid, eid, nid: 'MlkYv+BU/eAHqeuVn' },
			`/assemblies/d/${did}/w/${wid}/e/${eid}/instance/nodeid/MlkYv%2BBU%2FeAHqeuVn`,
			undefined,
		],
		[
			'versions.create',
			{ did, body: { name: 'V2', workspaceId: wid } },
			`/documents/d/${did}/versions`,
			{ documentId: did, workspaceId: wid, name: 'V2' },
		],
		[
			'releases.transition',
			{ rpid: ID, wfaction: 'RELEASE', body: {} },
			`/releasepackages/${ID}?action=UPDATE&wfaction=RELEASE`,
			{},
		],
		[
			'releases.removeItems',
			{ rpid: ID, body: { itemIds: ['a'] } },
			`/releasepackages/${ID}?action=REMOVE_ITEMS`,
			{ itemIds: ['a'] },
		],
		[
			'documents.create',
			{ body: { name: 'Gearbox' } },
			'/documents',
			{ name: 'Gearbox', isPublic: false },
		],
		[
			'documents.deleteForever',
			{ did },
			`/documents/${did}?forever=true`,
			undefined,
		],
		['documents.delete', { did }, `/documents/${did}`, undefined],
		[
			'assemblies.getBom',
			{
				did,
				wvm: 'v',
				wvmid: wid,
				eid,
				bomColumnIds: ['a', 'b'],
				configuration: 'List_a=_500_mm',
			},
			`/assemblies/d/${did}/v/${wid}/e/${eid}/bom?configuration=List_a%3D_500_mm&bomColumnIds=a&bomColumnIds=b`,
			undefined,
		],
	] as [string, Json, string, Json | undefined][]) {
		await call(id, args).catch(() => undefined);
		const [url, init] = spy.mock.calls.at(-1)!;
		expect(String(url)).toBe('https://cad.onshape.com/api/v17' + path);
		expect(init?.body && JSON.parse(String(init.body))).toEqual(body);
	}
});
it('says when the calls of the year are used up', async () => {
	mock().mockResolvedValueOnce(
		Response.json(
			{ message: 'private', status: 402, code: 0 },
			{ status: 402 },
		),
	);
	const { message } = await refusal(byRisk('read'));
	expect(message).toContain(
		'failed with 402. The API calls of this year are used up.',
	);
	expect(message).not.toContain('private');
});
it('takes a blank answer or a short yes where the reference gives no shape', async () => {
	const open = cases.filter(
		(c) => byId[c.id]!.riskLevel !== 'read' && byId[c.id]!.mayBeEmpty,
	);
	expect(open.length).toBeGreaterThan(20);
	for (const c of open) {
		for (const [body, result] of [
			['', null],
			['{}', {}],
			['{"status":"OK"}', { status: 'OK' }],
			[
				'{"href":"https://cad.onshape.com/api/a"}',
				{ href: 'https://cad.onshape.com/api/a' },
			],
		] as const) {
			answer(c, new Response(body));
			expect(await call(c.id, c.args)).toEqual(result);
		}
	}
});
it('reads a document again to see if it is private', async () => {
	const did = 'e60c4803eaf2ac8be492c18e';
	for (const [id, args, made] of [
		[
			'documents.copy',
			{ did, wid: did, body: { newName: 'a' } },
			{ newDocumentId: did },
		],
		[
			'documents.copyToFolder',
			{ did, wid: did, body: { newName: 'a', parentId: did } },
			{ newDocumentId: did },
		],
		['documents.setPublic', { did, body: { public: false } }, {}],
	] as [string, Json, Json][]) {
		for (const [found, text] of [
			[{ id: did, public: true }, 'is public: everyone can open and copy it'],
			[{ id: did }, 'could not be read afterwards'],
		] as [Json, string][]) {
			const spy = mock().mockReset();
			spy
				.mockResolvedValueOnce(Response.json(made))
				.mockResolvedValueOnce(Response.json(found));
			const error: ApiError = await call(id, args).then(
				() => Promise.reject(new Error('not refused')),
				(e) => e,
			);
			// With a 4xx the core would take it for a call that never ran.
			expect(error).not.toHaveProperty('status');
			expect(error.message).toContain(
				id + ' is done, but the document ' + did + ' ' + text,
			);
			expect(String(spy.mock.calls.at(-1)![0])).toBe(
				'https://cad.onshape.com/api/v17/documents/' + did,
			);
		}
	}
	const spy = mock().mockReset().mockResolvedValueOnce(Response.json({}));
	await call('documents.setPublic', { did, body: { public: true } });
	expect(spy).toHaveBeenCalledTimes(1);
});
it('brings in things from this document as a write, and from another one only with approval', async () => {
	const did = 'e60c4803eaf2ac8be492c18e';
	const other = 'a1b2c3d4e5f6a7b8c9d0e1f2';
	const pairs = [
		['elements.copy', 'elements.copyFromDocument'],
		['assemblies.insertInstance', 'assemblies.insertInstanceFromDocument'],
		['assemblies.insertInstances', 'assemblies.insertInstancesFromDocument'],
		['drawings.create', 'drawings.createFromDocument'],
		['elements.updateReferences', 'elements.updateReferencesToDocument'],
		['partStudios.addFeature', 'partStudios.addFeatureFromDocument'],
		['partStudios.updateFeature', 'partStudios.updateFeatureFromDocument'],
	] as const;
	for (const [near, far] of pairs) {
		expect([
			near,
			endpointMeta[near].riskLevel,
			endpointMeta[far].riskLevel,
		]).toEqual([near, 'write', 'destructive']);
		const c = cases.find((x) => x.id === far)!;
		expect(JSON.stringify(c.args)).toContain(other);
		await expect(call(near, c.args)).rejects.toThrow(
			'Use ' + far + ' for that, which asks for approval',
		);
		// The same request with this document in its place is a plain write.
		const own = JSON.parse(JSON.stringify(c.args).replaceAll(other, did));
		expect(endpointSchemas[near].input.safeParse(own).success).toBe(true);
	}
});
it('wants an approval when a part number or a revision picks the part', async () => {
	const did = 'e60c4803eaf2ac8be492c18e';
	const tab = {
		did,
		wid: 'd2558da712764516cc9fec62',
		eid: '6bed6b43463f6a46a37b4a22',
	};
	const { eid: elementId, ...workspace } = tab;
	const own = { documentId: did, elementId };
	const transform = [1, 0, 0, 0, 1, 0, 0, 0, 1];
	for (const [near, far, args] of [
		[
			'assemblies.insertInstance',
			'assemblies.insertInstanceFromDocument',
			(x: Json) => ({ ...tab, body: { ...own, ...x } }),
		],
		[
			'assemblies.insertInstances',
			'assemblies.insertInstancesFromDocument',
			(x: Json) => ({
				...tab,
				body: {
					transformGroups: [{ transform, instances: [own, { ...own, ...x }] }],
				},
			}),
		],
		[
			'drawings.create',
			'drawings.createFromDocument',
			(x: Json) => ({ ...workspace, body: { drawingName: 'a', ...x } }),
		],
		[
			'elements.updateReferences',
			'elements.updateReferencesToDocument',
			(x: Json) => ({
				...tab,
				body: {
					referenceUpdates: [
						{
							fromReference: { partNumber: 'PN-1', revision: 'A' },
							toReference: { elementId, ...x },
						},
					],
				},
			}),
		],
	] as [
		keyof typeof endpointSchemas,
		keyof typeof endpointSchemas,
		(x: Json) => Json,
	][]) {
		const spy = mock().mockClear();
		expect([
			near,
			endpointSchemas[near].input.safeParse(args({})).success,
		]).toEqual([near, true]);
		for (const x of [
			{ partNumber: 'PN-9' },
			{ revision: 'C' },
			{ partNumber: 'PN-9', revision: 'C' },
		] as Json[]) {
			await expect(call(near, args(x))).rejects.toThrow(
				'Use ' + far + ' for that, which asks for approval',
			);
			expect(endpointSchemas[far].input.safeParse(args(x)).success).toBe(true);
		}
		expect(spy).not.toHaveBeenCalled();
	}
});
it('wants the document of a version, a microversion or a workspace, or an approval', async () => {
	const did = 'e60c4803eaf2ac8be492c18e';
	const wid = 'd2558da712764516cc9fec62';
	const eid = '6bed6b43463f6a46a37b4a22';
	const id = '405ba186c3a70e0227ab2941';
	for (const [near, far, args, fields, field] of [
		[
			'elements.updateReferences',
			'elements.updateReferencesToDocument',
			(x: Json) => ({
				did,
				wid,
				eid,
				body: {
					referenceUpdates: [
						{
							fromReference: { documentId: did },
							toReference: { elementId: eid, ...x },
						},
					],
				},
			}),
			['versionId', 'workspaceId'],
			'documentId',
		],
		[
			'drawings.create',
			'drawings.createFromDocument',
			(x: Json) => ({
				did,
				wid,
				body: { drawingName: 'a', elementId: eid, ...x },
			}),
			[
				'externalDocumentVersionId',
				'documentMicroversionId',
				'elementMicroversionId',
				'workspaceId',
			],
			'externalDocumentId',
		],
	] as [
		keyof typeof endpointSchemas,
		keyof typeof endpointSchemas,
		(x: Json) => Json,
		string[],
		string,
	][]) {
		const spy = mock().mockClear();
		const takes = (name: keyof typeof endpointSchemas, x: Json) =>
			endpointSchemas[name].input.safeParse(args(x)).success;
		for (const name of fields) {
			const error = call(near, args({ [name]: id }));
			await expect(error).rejects.toThrow(
				'Give the ' + field + ' of this version',
			);
			await expect(error).rejects.toThrow(
				'Use ' + far + ' for that, which asks for approval',
			);
			expect([
				name,
				takes(near, { [name]: id, [field]: did }),
				takes(far, { [name]: id }),
			]).toEqual([name, true, true]);
		}
		// This workspace is in the address already.
		expect(takes(near, { workspaceId: wid })).toBe(true);
		expect(spy).not.toHaveBeenCalled();
	}
	// An instance always names its document.
	for (const name of ['versionId', 'microversionId']) {
		const instance = { elementId: eid, [name]: id };
		const transform = [1, 0, 0, 0, 1, 0, 0, 0, 1];
		await expect(
			call('assemblies.insertInstance', { did, wid, eid, body: instance }),
		).rejects.toThrow('body.documentId');
		await expect(
			call('assemblies.insertInstances', {
				did,
				wid,
				eid,
				body: { transformGroups: [{ transform, instances: [instance] }] },
			}),
		).rejects.toThrow('documentId');
	}
});
it('finds another document in every field of a feature', async () => {
	const did = 'e60c4803eaf2ac8be492c18e';
	const other = 'a1b2c3d4e5f6a7b8c9d0e1f2';
	const eid = '6bed6b43463f6a46a37b4a22';
	const tab = { did, wid: 'd2558da712764516cc9fec62', eid };
	const namespace = 'd' + other + '::v' + eid + '::e' + eid + '::m' + eid;
	const path = other + '/' + eid + '/' + eid;
	const one = (parameter: Json) => ({ parameters: [parameter] });
	const far: Json[] = [
		one({ namespace }),
		one({ namespace: 'd' + did + '::v1::' + namespace }),
		one({ value: [{ namespace }] }),
		one({ documentId: other, documentVersionId: eid, elementId: eid }),
		one({ imports: [{ importedExternalDocumentId: other }] }),
		one({ imports: [{ path }] }),
		one({ blobImport: { path } }),
		{ documentId: other, versionId: eid, elementId: eid },
		{ referenceNamespace: namespace },
		{ referenceParameter: { namespace } },
		{ parameterLibraries: [{ namespace }] },
		{ entities: [{ namespace }] },
		{ subFeatures: [{ namespace }] },
	];
	const near: Json[] = [
		{},
		one({ namespace: '' }),
		one({ namespace: 'e' + eid + '::m' + eid }),
		one({ namespace: 'd' + did + '::v1::e2::m3', documentId: did }),
		one({ documentId: '', path: eid }),
		one({
			imports: [
				{ path: did + '/' + eid + '/' + eid },
				{ path: 'onshape/std/geometry.fs' },
			],
		}),
		one({ queries: [{ path: ['MKhFHSrTd3p9Kn3aC'] }] }),
		// Only the code of a custom feature lives there.
		{ namespace },
	];
	const whole = { featureId: 'A', featureType: 'a', name: 'a' };
	const single = (feature: Json) => ({
		...tab,
		body: { feature: { ...whole, ...feature } },
	});
	for (const [id, args, text] of [
		[
			'partStudios.addFeature',
			single,
			'Use partStudios.addFeatureFromDocument for that',
		],
		[
			'partStudios.updateFeature',
			(f) => ({ ...single(f), fid: 'A' }),
			'Use partStudios.updateFeatureFromDocument for that',
		],
		[
			'partStudios.updateFeatures',
			(f) => ({ ...tab, body: { features: [whole, { ...whole, ...f }] } }),
			'Use partStudios.updateFeatureFromDocument for that',
		],
		[
			'assemblies.addFeature',
			single,
			'This feature names another document, which is not possible here',
		],
		[
			'assemblies.updateFeature',
			(f) => ({ ...single(f), fid: 'A' }),
			'This feature names another document, which is not possible here',
		],
	] as [keyof typeof endpointSchemas, (feature: Json) => Json, string][]) {
		const spy = mock().mockClear();
		for (const f of far) await expect(call(id, args(f))).rejects.toThrow(text);
		expect(spy).not.toHaveBeenCalled();
		for (const f of near)
			expect([
				id,
				f,
				endpointSchemas[id].input.safeParse(args(f)).success,
			]).toEqual([id, f, true]);
	}
});
it('shows a derived part with the parameters of the Derived feature', () => {
	const derived = cases
		.map((c) => (c.args.body as Json | undefined)?.feature as Json | undefined)
		.filter((f) => f?.featureType === 'importDerived');
	expect(derived.length).toBe(2);
	for (const f of derived) {
		expect(f).toMatchObject({
			btType: 'BTMFeature-134',
			parameters: expect.arrayContaining([
				expect.objectContaining({
					parameterId: 'partStudio',
					partQuery: {
						btType: 'BTMParameterQueryList-148',
						queries: [
							{ btType: 'BTMIndividualQuery-138', deterministicIds: ['JHD'] },
						],
					},
				}),
			]),
		});
		expect(f).not.toHaveProperty('entities');
		expect(f).not.toHaveProperty('constraints');
	}
});
it('takes a plain comment for a posted one', async () => {
	const plain = {
		id: 'a1',
		message: 'Make this wall 3 mm',
		documentId: 'd1',
		createdAt: '2026-12-27T10:00:00.000+00:00',
	};
	for (const id of [
		'comments.create',
		'comments.update',
		'comments.resolve',
		'comments.reopen',
	]) {
		const c = cases.find((x) => x.id === id)!;
		answer(c, Response.json(plain));
		expect(await call(id, c.args)).toEqual(plain);
	}
});
it('wants the ID of a release candidate', async () => {
	for (const id of ['releases.create', 'releases.createObsoletion']) {
		const c = cases.find((x) => x.id === id)!;
		for (const body of ['', '{}', '{"message":"Not saved","x":1}']) {
			answer(c, new Response(body));
			expect((await refusal(c)).message).toContain(
				'Check the outcome before retrying',
			);
		}
	}
});
it('says where a refused release ended', async () => {
	const c = cases.find((x) => x.id === 'releases.transition')!;
	answer(
		c,
		Response.json({
			id: 'a',
			workflowError: 'private',
			workflow: { state: { name: 'SETUP' } },
		}),
	);
	const error = await refusal(c);
	expect(error.message).toContain(
		'Onshape did not take this step. releases.get shows',
	);
	expect(error.message).not.toContain('private');
});
it('says when the last attempt to take a release step failed', async () => {
	const c = cases.find((x) => x.id === 'releases.transition')!;
	const entry = (
		sequenceNumber: number | null,
		summaryState: string | null,
		errorMessage: string | null = null,
	) => ({
		sequenceNumber,
		summaryState,
		errorMessage,
		lastStage: 'VERSION_CREATED',
	});
	const release = (...transitionStatus: Json[]) => ({
		id: 'a',
		workflow: { state: { name: 'PENDING' } },
		transitionStatus,
	});
	for (const [list, reported] of [
		[[entry(1, 'FAILED', 'private')], 'FAILED'],
		[[entry(1, 'FAILED_PRECOMMIT')], 'FAILED_PRECOMMIT'],
		[
			[
				entry(-2, 'HEALTHY'),
				entry(3, 'FAILED_POSTCOMMIT', 'private'),
				entry(1, 'HEALTHY'),
			],
			'FAILED_POSTCOMMIT',
		],
		[[entry(null, null, 'private')], 'an error'],
	] as [Json[], string][]) {
		// The older field for a refusal can stand beside it, and says less.
		for (const extra of [{}, { workflowError: 'private' }]) {
			answer(c, Response.json({ ...release(...list), ...extra }));
			const error = await refusal(c);
			// With a 4xx the core would take it for a call that never ran.
			expect(error).not.toHaveProperty('status');
			expect(error.message).toContain(
				'Onshape releases.transition: Onshape reports ' +
					reported +
					' for the last attempt. The step may have taken effect or not: look at workflow.state with releases.get before you try again.',
			);
			expect(error.message).not.toContain('private');
		}
	}
	for (const list of [
		[],
		[entry(4, 'HEALTHY'), entry(3, 'FAILED', 'private')],
		[entry(3, 'FAILED', 'private'), entry(4, 'IN_PROGRESS')],
		[entry(1, 'DEGRADED_POSTCOMMIT', 'private')],
	]) {
		answer(c, Response.json(release(...list)));
		expect(await call(c.id, c.args)).toEqual(release(...list));
	}
	// Another change of the candidate is no attempt, so an old failure in the list is not its own.
	for (const id of [
		'releases.update',
		'releases.addItems',
		'releases.removeItems',
	]) {
		const other = cases.find((x) => x.id === id)!;
		answer(other, Response.json(release(entry(1, 'FAILED', 'private'))));
		expect(await call(id, other.args)).toEqual(
			release(entry(1, 'FAILED', 'private')),
		);
	}
});
it('says when no part number was set, and gives all rows back when some were', async () => {
	const c = cases.find((x) => x.id === 'standardContent.setPartNumbers')!;
	const good = { error: 'NONE', errorMessage: null };
	const bad = { error: 'INVALID_PARAMETER_ID', errorMessage: 'private' };
	for (const [responses, text] of [
		[[bad], 'Onshape reports INVALID_PARAMETER_ID, so nothing was set.'],
		[
			[bad, { ...bad, error: 'INVALID_PARAMETER_VALUE' }],
			'Onshape reports INVALID_PARAMETER_ID for the first part and an error for every other one, so nothing was set.',
		],
		[
			[{ errorMessage: 'private' }],
			'Onshape reports an error, so nothing was set.',
		],
	] as [Json[], string][]) {
		answer(c, Response.json({ responses }));
		const error = await refusal(c);
		expect(error).not.toHaveProperty('status');
		expect(error.message).toContain(text);
		expect(error.message).not.toContain('private');
	}
	for (const responses of [
		[good],
		[bad, good],
		[good, bad, bad],
		[{ error: null, errorMessage: null }],
	]) {
		answer(c, Response.json({ responses }));
		expect(await call(c.id, c.args)).toEqual({ responses });
	}
});
it('says when the workflow of a task reports an error', async () => {
	for (const [id, text] of [
		[
			'tasks.create',
			'The task a1 was created, but Onshape reports an error in its workflow.',
		],
		['tasks.update', 'so the change may not be saved'],
		['tasks.transition', 'so the step may not be taken'],
	] as const) {
		const c = cases.find((x) => x.id === id)!;
		const task = {
			id: 'a1',
			name: 'Check the housing',
			workflowInfo: { workflowError: null },
		};
		answer(c, Response.json(task));
		expect(await call(id, c.args)).toEqual(task);
		answer(
			c,
			Response.json({ ...task, workflowInfo: { workflowError: 'private' } }),
		);
		const error = await refusal(c);
		expect(error).not.toHaveProperty('status');
		expect(error.message).toContain(text);
		expect(error.message).not.toContain('private');
	}
});
it('always says if an export stays out of the document and if events are collapsed', async () => {
	const starts = cases.filter((c) => /\.export/.test(c.id));
	expect(starts.length).toBe(10);
	for (const c of starts) {
		const { storeInDocument: _, ...body } = c.args.body as Json;
		const spy = answer(c, reply(c.response));
		await call(c.id, { ...c.args, body });
		expect(JSON.parse(String(spy.mock.calls.at(-1)![1]?.body))).toMatchObject({
			storeInDocument: false,
		});
	}
	const c = cases.find((x) => x.id === 'webhookSubscriptions.create')!;
	const { options: _, ...body } = c.args.body as Json;
	const spy = answer(c, reply(c.response));
	await call(c.id, { body });
	expect(JSON.parse(String(spy.mock.calls.at(-1)![1]?.body))).toMatchObject({
		options: { collapseEvents: false },
	});
});
it('takes an empty list for done where nothing had to change', async () => {
	for (const [id, field] of [
		['elements.updateToLatest', 'changedElements'],
		['assemblies.setMateValues', 'mateValues'],
	] as const) {
		const c = cases.find((x) => x.id === id)!;
		answer(c, Response.json({ [field]: [] }));
		expect(await call(id, c.args)).toEqual({ [field]: [] });
	}
});
it('gives null when a part number has no revision', async () => {
	mock().mockResolvedValueOnce(new Response(null, { status: 204 }));
	const c = cases.find((x) => x.id === 'revisions.getLatest')!;
	expect(await call(c.id, c.args)).toBeNull();
});
it('names an unknown field without sending it', async () => {
	const spy = mock();
	const c = byRisk('read');
	await expect(call(c.id, { ...c.args, unknownField: 1 })).rejects.toThrow(
		'Invalid Onshape',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{ message: 'private', status: 429, code: 4290 },
			{
				status: 429,
				headers: { 'Retry-After': '4' },
			},
		),
	);
	const error = await refusal(c);
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	// Our own sentence, never the words of the vendor.
	expect(error.body).toEqual({ message: error.message });
	expect(error.message).toContain('4290');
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
	mock().mockResolvedValueOnce(
		Response.json(
			{ error: { fields: { 'items.4.name': ['private'], 'a b': [] } } },
			{ status: 422 },
		),
	);
	const { message } = await refusal(byRisk('destructive'));
	expect(message).toContain('Fields: items.4.name.');
	expect(message).not.toContain('private');
});
it('does not take an empty answer or a refused token for a working sign-in', async () => {
	const check = cases.find((c) => c.id === 'account.get')!;
	mock()
		.mockResolvedValueOnce(new Response(''))
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(
			Response.json(
				{ error: 'invalid_token', error_description: 'invalid token' },
				{ status: 401 },
			),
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
		['"text"', 'but its reply was unexpected'],
		['{"id":', "but its reply couldn't be read"],
		['<html>', "but its reply couldn't be read"],
	];
	for (const [body, text] of replies) {
		mock().mockResolvedValueOnce(new Response(body));
		const { message } = await refusal(change);
		expect(message).toContain('Onshape accepted ' + change.id);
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
			expect(error).toMatchObject({ status });
			expect(error.message).toContain(c.id + ' failed with ' + status);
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
		];
		if (empty) words.push('false', '0', '"Failed"', '["x"]');
		else if (!mayBeEmpty) words.push('{}');
		for (const body of words) {
			answer(c, new Response(body));
			const { message } = await refusal(c);
			expect(message).toContain(c.id);
			expect(message).toContain('Check the outcome before retrying');
			expect(message).not.toContain('private');
		}
	}
});
it('takes a reply with only the ID or another proof for done, and no empty record', async () => {
	const saved = cases.filter((c) => byId[c.id]!.tells);
	expect(saved.length).toBeGreaterThan(0);
	for (const c of saved) {
		answer(c, Response.json(c.plain!));
		await expect(call(c.id, c.args)).resolves.toBeTruthy();
		const fields = byId[c.id]!.tells!.map((path) => path.split('.')[0]!);
		for (const body of [
			Object.fromEntries(fields.map((name) => [name, {}])),
			{
				errorMessage: 'private',
				workflowError: 'private',
				failureReason: 'private',
			},
		]) {
			answer(c, Response.json(body));
			const { message } = await refusal(c);
			// A documented field for errors has a sentence of its own.
			if (!byId[c.id]!.fault)
				expect(message).toContain('Check the outcome before retrying');
			expect(message).not.toContain('private');
		}
	}
});
it('keeps a saved record whose own status is a failure', async () => {
	const saved = cases.filter(
		(c) => byId[c.id]!.tells && !Array.isArray(c.response),
	);
	expect(saved.length).toBeGreaterThan(0);
	for (const c of saved) {
		// Every reply here is an object, which the filter above can't tell TypeScript.
		const { status: _, ...record } = c.response as Json;
		answer(c, Response.json({ ...record, state: 'failed' }));
		await expect(call(c.id, c.args)).resolves.toBeTruthy();
	}
});
it('hides every part of a saved address but its host', async () => {
	const c = cases.find((x) => byId[x.id]!.maskUrls)!;
	const field = byId[c.id]!.maskUrls![0]!.split('.').at(-1)!;
	for (const [saved, shown] of [
		['https://example.org', 'https://example.org'],
		['https://example.org/', 'https://example.org'],
		['https://example.org/private/..', 'https://example.org/***'],
		['https://example.org/private/%2e%2e/', 'https://example.org/***'],
		['https://user:private@example.org/', 'https://example.org/***'],
		['https://example.org/?key=private', 'https://example.org/***'],
		['https://example.org/#private', 'https://example.org/***'],
		['private', '***'],
	]) {
		const body = JSON.parse(JSON.stringify(c.response), (name, item) =>
			name === field && item ? saved : item,
		);
		answer(c, Response.json(body));
		const text = JSON.stringify(await call(c.id, c.args));
		expect(text).toContain(JSON.stringify(field) + ':' + JSON.stringify(shown));
		expect(text).not.toContain('private');
	}
});
it('says what went wrong when a 200 carries it', async () => {
	const some = cases.filter((c) => byId[c.id]!.fault);
	expect(some.length).toBeGreaterThan(0);
	for (const c of some) {
		const { field, is } = byId[c.id]!.fault!;
		const body = JSON.parse(JSON.stringify(c.response));
		const parts = field.split('.');
		const last = parts.pop()!;
		parts.reduce((node, name) => (node[name] ??= {}), body)[last] =
			is ?? 'private';
		answer(c, Response.json(body));
		const error = await refusal(c);
		// With a 4xx the core would take it for a call that never ran.
		expect(error).not.toHaveProperty('status');
		expect(error.message).toContain(c.id + ': ');
		expect(error.message).not.toMatch(/private|\{id\}/);
	}
});

// Each of these publishes, shares, or replaces or removes something saved.
it.each([
	'documents.createInFolder',
	'documents.createPublic',
	'documents.delete',
	'documents.deleteForever',
	'documents.share',
	'documents.unshare',
	'documents.setPublic',
	'documents.setLinkAccess',
	'documents.copyToFolder',
	'documents.copyPublic',
	'workspaces.delete',
	'workspaces.merge',
	'workspaces.restore',
	'elements.move',
	'elements.delete',
	'elements.replaceConfiguration',
	'folders.share',
	'folders.unshare',
	'assemblies.deleteFeature',
	'assemblies.deleteInstance',
	'partStudios.deleteFeature',
	'featureStudios.replace',
	'translations.delete',
	'variables.replaceAll',
	'variables.replaceReferences',
	'standardContent.updateMetadata',
	'standardContent.setPartNumbers',
	'tableTemplates.delete',
	'comments.create',
	'comments.delete',
	'comments.deleteAttachments',
	'releases.update',
	'releases.transition',
	'items.setState',
	'items.delete',
	'publications.addItems',
	'publications.removeItem',
	'publications.delete',
	'tasks.transition',
	'webhookSubscriptions.create',
	'webhookSubscriptions.update',
	'webhookSubscriptions.delete',
	'elements.copyFromDocument',
	'assemblies.insertInstanceFromDocument',
	'assemblies.insertInstancesFromDocument',
	'drawings.createFromDocument',
	'elements.updateReferencesToDocument',
	'partStudios.addFeatureFromDocument',
	'partStudios.updateFeatureFromDocument',
] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	[
		'elements.copy',
		{
			did: 'e60c4803eaf2ac8be492c18e',
			wid: 'd2558da712764516cc9fec62',
			body: {
				documentIdSource: 'a1b2c3d4e5f6a7b8c9d0e1f2',
				workspaceIdSource: 'd2558da712764516cc9fec62',
				elementIdSource: '6bed6b43463f6a46a37b4a22',
			},
		},
		'body.documentIdSource',
	],
	[
		'assemblies.insertInstance',
		{
			did: 'e60c4803eaf2ac8be492c18e',
			wid: 'd2558da712764516cc9fec62',
			eid: '6bed6b43463f6a46a37b4a22',
			body: {
				documentId: 'a1b2c3d4e5f6a7b8c9d0e1f2',
				elementId: '6bed6b43463f6a46a37b4a22',
				partId: 'JHD',
				versionId: '405ba186c3a70e0227ab2941',
			},
		},
		'body.documentId',
	],
	[
		'assemblies.insertInstances',
		{
			did: 'e60c4803eaf2ac8be492c18e',
			wid: 'd2558da712764516cc9fec62',
			eid: '6bed6b43463f6a46a37b4a22',
			body: {
				transformGroups: [
					{
						instances: [
							{
								documentId: 'a1b2c3d4e5f6a7b8c9d0e1f2',
								elementId: '6bed6b43463f6a46a37b4a22',
								partId: 'JHD',
								versionId: '405ba186c3a70e0227ab2941',
							},
						],
						transform: [1, 0, 0, 0.1, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1],
					},
				],
			},
		},
		'body.transformGroups',
	],
	[
		'drawings.create',
		{
			did: 'e60c4803eaf2ac8be492c18e',
			wid: 'd2558da712764516cc9fec62',
			body: {
				drawingName: 'Flywheel',
				externalDocumentId: 'a1b2c3d4e5f6a7b8c9d0e1f2',
				externalDocumentVersionId: '405ba186c3a70e0227ab2941',
				elementId: '6bed6b43463f6a46a37b4a22',
				partId: 'JiD',
				views: 'four',
			},
		},
		'body.externalDocumentId',
	],
	[
		'elements.updateReferences',
		{
			did: 'e60c4803eaf2ac8be492c18e',
			wid: 'd2558da712764516cc9fec62',
			eid: '6bed6b43463f6a46a37b4a22',
			body: {
				referenceUpdates: [
					{
						fromReference: {
							documentId: 'e60c4803eaf2ac8be492c18e',
							versionId: '405ba186c3a70e0227ab2941',
							elementId: '6bed6b43463f6a46a37b4a22',
						},
						toReference: {
							documentId: 'a1b2c3d4e5f6a7b8c9d0e1f2',
							versionId: '5f0c3b2a9d1e4c7788aa1122',
							elementId: '6bed6b43463f6a46a37b4a22',
						},
					},
				],
			},
		},
		'body.referenceUpdates',
	],
	[
		'partStudios.addFeature',
		{
			did: 'e60c4803eaf2ac8be492c18e',
			wid: 'd2558da712764516cc9fec62',
			eid: '6bed6b43463f6a46a37b4a22',
			body: {
				feature: {
					btType: 'BTMFeature-134',
					featureType: 'importDerived',
					name: 'Derived 1',
					parameters: [
						{
							btType: 'BTMParameterBoolean-144',
							parameterId: 'newUI',
							value: true,
						},
						{
							btType: 'BTMParameterReferencePartStudio-3302',
							parameterId: 'partStudio',
							namespace:
								'da1b2c3d4e5f6a7b8c9d0e1f2::v405ba186c3a70e0227ab2941::e6bed6b43463f6a46a37b4a22::m5f0c3b2a9d1e4c7788aa1122',
							partQuery: {
								btType: 'BTMParameterQueryList-148',
								queries: [
									{
										btType: 'BTMIndividualQuery-138',
										deterministicIds: ['JHD'],
									},
								],
							},
						},
						{
							btType: 'BTMParameterBoolean-144',
							parameterId: 'preserveActiveSheetMetal',
							value: false,
						},
						{
							btType: 'BTMParameterQueryList-148',
							parameterId: 'location',
							queries: [],
						},
						{
							btType: 'BTMParameterEnum-145',
							parameterId: 'placement',
							enumName: 'DerivedPlacementType',
							value: 'AT_ORIGIN',
						},
						{
							btType: 'BTMParameterBoolean-144',
							parameterId: 'includeMateConnectors',
							value: true,
						},
						{
							btType: 'BTMParameterBoolean-144',
							parameterId: 'includeProperties',
							value: true,
						},
					],
				},
			},
		},
		'body.feature',
	],
	[
		'partStudios.updateFeature',
		{
			did: 'e60c4803eaf2ac8be492c18e',
			wid: 'd2558da712764516cc9fec62',
			eid: '6bed6b43463f6a46a37b4a22',
			fid: 'FcQbS4mVHkgAWcm_0',
			body: {
				feature: {
					btType: 'BTMFeature-134',
					featureId: 'FcQbS4mVHkgAWcm_0',
					featureType: 'importDerived',
					name: 'Derived 1',
					parameters: [
						{
							btType: 'BTMParameterBoolean-144',
							parameterId: 'newUI',
							value: true,
						},
						{
							btType: 'BTMParameterReferencePartStudio-3302',
							parameterId: 'partStudio',
							namespace:
								'da1b2c3d4e5f6a7b8c9d0e1f2::v405ba186c3a70e0227ab2941::e6bed6b43463f6a46a37b4a22::m5f0c3b2a9d1e4c7788aa1122',
							partQuery: {
								btType: 'BTMParameterQueryList-148',
								queries: [
									{
										btType: 'BTMIndividualQuery-138',
										deterministicIds: ['JHD'],
									},
								],
							},
						},
						{
							btType: 'BTMParameterBoolean-144',
							parameterId: 'preserveActiveSheetMetal',
							value: false,
						},
						{
							btType: 'BTMParameterQueryList-148',
							parameterId: 'location',
							queries: [],
						},
						{
							btType: 'BTMParameterEnum-145',
							parameterId: 'placement',
							enumName: 'DerivedPlacementType',
							value: 'AT_ORIGIN',
						},
						{
							btType: 'BTMParameterBoolean-144',
							parameterId: 'includeMateConnectors',
							value: true,
						},
						{
							btType: 'BTMParameterBoolean-144',
							parameterId: 'includeProperties',
							value: true,
						},
					],
				},
			},
		},
		'body.feature',
	],
	[
		'partStudios.updateFeatures',
		{
			did: 'e60c4803eaf2ac8be492c18e',
			wid: 'd2558da712764516cc9fec62',
			eid: '6bed6b43463f6a46a37b4a22',
			body: {
				features: [
					{
						featureId: 'a',
						parameters: [
							{
								btType: 'BTMParameterBoolean-144',
								parameterId: 'newUI',
								value: true,
							},
							{
								btType: 'BTMParameterReferencePartStudio-3302',
								parameterId: 'partStudio',
								namespace:
									'da1b2c3d4e5f6a7b8c9d0e1f2::v405ba186c3a70e0227ab2941::e6bed6b43463f6a46a37b4a22::m5f0c3b2a9d1e4c7788aa1122',
								partQuery: {
									btType: 'BTMParameterQueryList-148',
									queries: [
										{
											btType: 'BTMIndividualQuery-138',
											deterministicIds: ['JHD'],
										},
									],
								},
							},
							{
								btType: 'BTMParameterBoolean-144',
								parameterId: 'preserveActiveSheetMetal',
								value: false,
							},
							{
								btType: 'BTMParameterQueryList-148',
								parameterId: 'location',
								queries: [],
							},
							{
								btType: 'BTMParameterEnum-145',
								parameterId: 'placement',
								enumName: 'DerivedPlacementType',
								value: 'AT_ORIGIN',
							},
							{
								btType: 'BTMParameterBoolean-144',
								parameterId: 'includeMateConnectors',
								value: true,
							},
							{
								btType: 'BTMParameterBoolean-144',
								parameterId: 'includeProperties',
								value: true,
							},
						],
					},
				],
			},
		},
		'body.features',
	],
	['documents.create', { body: { name: 'a', isPublic: true } }, 'body'],
	[
		'documents.create',
		{ body: { name: 'a', parentId: '5f0c3b2a9d1e4c7788aa1122' } },
		'body',
	],
	[
		'documents.create',
		{ body: { name: 'a', projectId: '5f0c3b2a9d1e4c7788aa1122' } },
		'body',
	],
	[
		'documents.copy',
		{
			did: 'e60c4803eaf2ac8be492c18e',
			wid: 'd2558da712764516cc9fec62',
			body: { newName: 'a', parentId: '5f0c3b2a9d1e4c7788aa1122' },
		},
		'body',
	],
	['documents.createInFolder', { body: { name: 'a' } }, 'body'],
	[
		'documents.copyToFolder',
		{
			did: 'e60c4803eaf2ac8be492c18e',
			wid: 'd2558da712764516cc9fec62',
			body: { newName: 'a' },
		},
		'body',
	],
	[
		'publications.create',
		{ body: { name: 'a', parentId: '5f0c3b2a9d1e4c7788aa1122' } },
		'body',
	],
	[
		'documents.update',
		{ did: 'e60c4803eaf2ac8be492c18e', body: { isPublic: true } },
		'body',
	],
	['documents.update', { did: 'e60c4803eaf2ac8be492c18e', body: {} }, 'body'],
	[
		'documents.delete',
		{ did: 'e60c4803eaf2ac8be492c18e', forever: true },
		'request',
	],
	['documents.get', { did: 'abc' }, 'did'],
	[
		'documents.share',
		{
			did: 'e60c4803eaf2ac8be492c18e',
			body: {
				permissionSet: ['READ'],
				entries: [{ entryType: 1, email: 'sam@example.org' }],
			},
		},
		'body.entries.0',
	],
	[
		'documents.share',
		{
			did: 'e60c4803eaf2ac8be492c18e',
			body: {
				permissionSet: ['READ'],
				entries: [
					{
						entryType: 0,
						email: 'sam@example.org',
						teamId: '5f0c3b2a9d1e4c7788aa1122',
					},
				],
			},
		},
		'body.entries.0',
	],
	[
		'documents.share',
		{
			did: 'e60c4803eaf2ac8be492c18e',
			body: {
				permissionSet: ['OWNER'],
				entries: [{ entryType: 0, userId: '5f0c3b2a9d1e4c7788aa1122' }],
			},
		},
		'body.permissionSet.0',
	],
	[
		'documents.setLinkAccess',
		{
			did: 'e60c4803eaf2ac8be492c18e',
			body: { anonymousAccessAllowed: false, anonymousAllowsExport: true },
		},
		'body.anonymousAllowsExport',
	],
	[
		'documents.copy',
		{
			did: 'e60c4803eaf2ac8be492c18e',
			wid: 'd2558da712764516cc9fec62',
			body: { newName: 'a', isPublic: true },
		},
		'body',
	],
	[
		'assemblies.modify',
		{
			did: 'e60c4803eaf2ac8be492c18e',
			wid: 'd2558da712764516cc9fec62',
			eid: '6bed6b43463f6a46a37b4a22',
			body: { deleteInstances: ['a'] },
		},
		'body',
	],
	[
		'parts.whereUsed',
		{
			documentId: 'e60c4803eaf2ac8be492c18e',
			elementId: '6bed6b43463f6a46a37b4a22',
		},
		'versionId',
	],
	[
		'assemblies.modify',
		{
			did: 'e60c4803eaf2ac8be492c18e',
			wid: 'd2558da712764516cc9fec62',
			eid: '6bed6b43463f6a46a37b4a22',
			body: { editDescription: 'a' },
		},
		'body',
	],
	[
		'assemblies.moveInstances',
		{
			did: 'e60c4803eaf2ac8be492c18e',
			wid: 'd2558da712764516cc9fec62',
			eid: '6bed6b43463f6a46a37b4a22',
			body: {
				occurrences: [{ path: ['a'] }],
				transform: [1, 2],
				isRelative: true,
			},
		},
		'body.transform',
	],
	[
		'partStudios.addFeature',
		{
			did: 'e60c4803eaf2ac8be492c18e',
			wid: 'd2558da712764516cc9fec62',
			eid: '6bed6b43463f6a46a37b4a22',
			body: {},
		},
		'body.feature',
	],
	[
		'partStudios.export',
		{
			did: 'e60c4803eaf2ac8be492c18e',
			wv: 'w',
			wvid: 'd2558da712764516cc9fec62',
			eid: '6bed6b43463f6a46a37b4a22',
			body: { formatName: 'STEP', emailTo: ['sam@example.org'] },
		},
		'body',
	],
	[
		'assemblies.exportStep',
		{
			did: 'e60c4803eaf2ac8be492c18e',
			wv: 'w',
			wvid: 'd2558da712764516cc9fec62',
			eid: '6bed6b43463f6a46a37b4a22',
			body: { emailExportOptions: {} },
		},
		'body',
	],
	[
		'partStudios.exportGltf',
		{
			did: 'e60c4803eaf2ac8be492c18e',
			wv: 'm',
			wvid: 'd2558da712764516cc9fec62',
			eid: '6bed6b43463f6a46a37b4a22',
			body: {},
		},
		'wv',
	],
	[
		'metadata.updateElement',
		{
			did: 'e60c4803eaf2ac8be492c18e',
			wid: 'd2558da712764516cc9fec62',
			eid: '6bed6b43463f6a46a37b4a22',
			body: { properties: [] },
		},
		'body.properties',
	],
	['releases.update', { rpid: '5f0c3b2a9d1e4c7788aa1122', body: {} }, 'body'],
	[
		'releases.update',
		{
			rpid: '5f0c3b2a9d1e4c7788aa1122',
			wfaction: 'RELEASE',
			body: { properties: [{ propertyId: 'a', value: 1 }] },
		},
		'request',
	],
	['items.list', {}, 'companyId'],
	[
		'items.update',
		{
			iid: '5f0c3b2a9d1e4c7788aa1122',
			body: { companyId: '5f0c3b2a9d1e4c7788aa1122' },
		},
		'body',
	],
	[
		'tasks.update',
		{
			tid: '5f0c3b2a9d1e4c7788aa1122',
			body: { companyId: '5f0c3b2a9d1e4c7788aa1122', nameParamValue: 'a' },
		},
		'body',
	],
	[
		'items.update',
		{
			iid: '5f0c3b2a9d1e4c7788aa1122',
			body: {
				companyId: '5f0c3b2a9d1e4c7788aa1122',
				name: 'a',
				publishState: 1,
			},
		},
		'body',
	],
	[
		'items.create',
		{
			body: {
				companyId: '5f0c3b2a9d1e4c7788aa1122',
				name: 'a',
				publishState: 1,
			},
		},
		'body',
	],
	[
		'partStudios.updateFeature',
		{
			did: 'e60c4803eaf2ac8be492c18e',
			wid: 'd2558da712764516cc9fec62',
			eid: '6bed6b43463f6a46a37b4a22',
			fid: 'A',
			body: { feature: { parameters: [] } },
		},
		'body.feature.featureId',
	],
	[
		'assemblies.updateFeature',
		{
			did: 'e60c4803eaf2ac8be492c18e',
			wid: 'd2558da712764516cc9fec62',
			eid: '6bed6b43463f6a46a37b4a22',
			fid: 'A',
			body: {
				feature: {
					btType: 'BTMFeature-134',
					featureType: 'extrude',
					featureId: 'A',
				},
			},
		},
		'body.feature.name',
	],
	[
		'partStudios.updateFeature',
		{
			did: 'e60c4803eaf2ac8be492c18e',
			wid: 'd2558da712764516cc9fec62',
			eid: '6bed6b43463f6a46a37b4a22',
			fid: 'A',
			body: {
				feature: {
					btType: 'BTMFeature-134',
					featureType: 'extrude',
					featureId: 'B',
					name: 'a',
				},
			},
		},
		'body.feature.featureId',
	],
	[
		'partStudios.updateFeatures',
		{
			did: 'e60c4803eaf2ac8be492c18e',
			wid: 'd2558da712764516cc9fec62',
			eid: '6bed6b43463f6a46a37b4a22',
			body: { features: [{ parameters: [] }] },
		},
		'body.features.0.featureId',
	],
	[
		'assemblies.moveInstances',
		{
			did: 'e60c4803eaf2ac8be492c18e',
			wid: 'd2558da712764516cc9fec62',
			eid: '6bed6b43463f6a46a37b4a22',
			body: {
				occurrences: [{ path: ['a'] }],
				transform: [1, 0, 0, 0, 1, 0, 0, 0, 1],
			},
		},
		'body.isRelative',
	],
	[
		'assemblies.modify',
		{
			did: 'e60c4803eaf2ac8be492c18e',
			wid: 'd2558da712764516cc9fec62',
			eid: '6bed6b43463f6a46a37b4a22',
			body: {
				transformDefinitions: [
					{
						occurrences: [{ path: ['a'] }],
						transform: [1, 0, 0, 0, 1, 0, 0, 0, 1],
					},
				],
			},
		},
		'body.transformDefinitions.0.isRelative',
	],
	[
		'assemblies.modify',
		{
			did: 'e60c4803eaf2ac8be492c18e',
			wid: 'd2558da712764516cc9fec62',
			eid: '6bed6b43463f6a46a37b4a22',
			body: {},
		},
		'body',
	],
	[
		'elements.updateReferences',
		{
			did: 'e60c4803eaf2ac8be492c18e',
			wid: 'd2558da712764516cc9fec62',
			eid: '6bed6b43463f6a46a37b4a22',
			body: { referenceUpdates: [{ fromReference: {}, toReference: {} }] },
		},
		'body.referenceUpdates.0.fromReference',
	],
	[
		'workspaces.create',
		{ did: 'e60c4803eaf2ac8be492c18e', body: { name: 'a' } },
		'body.versionId',
	],
	[
		'workspaces.merge',
		{
			did: 'e60c4803eaf2ac8be492c18e',
			wid: 'd2558da712764516cc9fec62',
			body: { id: 'd2558da712764516cc9fec62', type: 'version' },
		},
		'body.defaultMergeStrategy',
	],
	[
		'webhookSubscriptions.create',
		{
			body: { url: 'https://example.org', events: ['onshape.comment.create'] },
		},
		'body.documentId',
	],
	[
		'webhookSubscriptions.create',
		{
			body: {
				url: 'https://example.org',
				companyId: '5f0c3b2a9d1e4c7788aa1122',
				events: ['onshape.document.lifecycle.statechange'],
			},
		},
		'body.documentId',
	],
	[
		'webhookSubscriptions.create',
		{
			body: {
				url: 'https://example.org',
				companyId: '5f0c3b2a9d1e4c7788aa1122',
				events: ['onshape.user.lifecycle.updateappsettings'],
			},
		},
		'body.events.0',
	],
	[
		'webhookSubscriptions.create',
		{ body: { url: 'http://example.org', events: ['onshape.comment.create'] } },
		'body.url',
	],
	[
		'webhookSubscriptions.create',
		{
			body: {
				url: 'https://example.org/***',
				events: ['onshape.comment.create'],
			},
		},
		'body.url',
	],
	[
		'webhookSubscriptions.create',
		{ body: { url: 'https://example.org', events: ['onshape.other'] } },
		'body.events.0',
	],
	[
		'webhookSubscriptions.update',
		{ webhookid: '5f0c3b2a9d1e4c7788aa1122', body: {} },
		'body',
	],
	[
		'companies.listUsers',
		{ cid: '5f0c3b2a9d1e4c7788aa1122', afterDateAdded: '2026-02-30T00:00:00Z' },
		'afterDateAdded',
	],
	['documents.list', { limit: 0 }, 'limit'],
])('%s refuses %j', async (id, args, place) => {
	const spy = mock();
	await expect(call(id, args)).rejects.toThrow('input at ' + place + '.');
	expect(spy).not.toHaveBeenCalled();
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
it('renews a refused write once and gives up on the second refusal', async () => {
	const c = byRisk('destructive');
	const fresh = 'fresh';
	const refresh = jest.fn(async () => fresh);
	const spy = mock().mockImplementation(async () =>
		Response.json({}, { status: 401 }),
	);
	await expect(
		call(c.id, c.args, { key, _refreshAuth: refresh }),
	).rejects.toMatchObject({ status: 401 });
	expect(refresh).toHaveBeenCalledTimes(1);
	expect(spy).toHaveBeenCalledTimes(2);
	expect(new Headers(spy.mock.calls[1]![1]?.headers).get('Authorization')).toBe(
		'Bearer fresh',
	);
});
