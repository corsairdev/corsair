import { endpoints } from './endpoints';

// The handler reads only the token and the renewal from the bound context.
const ctx = () => ({ key: 'mock-access' }) as never;
const API = 'https://cad.onshape.com/api/v17';
const did = 'e60c4803eaf2ac8be492c18e';
const wid = 'd2558da712764516cc9fec62';
const eid = '6bed6b43463f6a46a37b4a22';
const part = { did, wvm: 'w' as const, wvmid: wid, eid, partid: 'JHD' };
const file = {
	base64: Buffer.from('ISO-10303-21;').toString('base64'),
	filename: 'part7.step',
	contentType: 'application/step',
};
const mock = () => jest.spyOn(globalThis, 'fetch');
const moved = (to: string) =>
	new Response(null, { status: 307, headers: { Location: to } });
const asked = (n: number) => {
	const [url, init] = mock().mock.calls[n]!;
	const headers = new Headers(init?.headers);
	return {
		call: init?.method + ' ' + String(url).replace(API, ''),
		token: headers.get('Authorization'),
		accept: headers.get('Accept'),
		type: headers.get('Content-Type'),
		form:
			init?.body instanceof FormData
				? Object.fromEntries(
						[...init.body].map(([k, v]) => [
							k,
							v instanceof Blob ? 'file:' + v.name : v,
						]),
					)
				: undefined,
	};
};

it('follows an export to another server of Onshape, with the token', async () => {
	const to = 'https://cad-usw2.onshape.com/api/parts/export?x=1';
	mock()
		.mockResolvedValueOnce(moved(to))
		.mockResolvedValueOnce(
			new Response('solid', {
				headers: { 'Content-Type': 'application/octet-stream' },
			}),
		);
	expect(
		await endpoints.parts.downloadStl(ctx(), {
			...part,
			units: 'millimeter',
			mode: 'text',
		}),
	).toMatchObject({
		filename: 'JHD.stl',
		contentBase64: Buffer.from('solid').toString('base64'),
	});
	expect(asked(0)).toMatchObject({
		call: `GET /parts/d/${did}/w/${wid}/e/${eid}/partid/JHD/stl?units=millimeter&mode=text`,
		token: 'Bearer mock-access',
	});
	expect(asked(1)).toMatchObject({
		call: 'GET ' + to,
		token: 'Bearer mock-access',
	});
});
it('follows a short address from the server that sent it, and closes what it leaves', async () => {
	const first = 'https://cad-usw2.onshape.com/api/parts/export?x=1';
	const open = (to: string) =>
		new Response('moved', { status: 307, headers: { Location: to } });
	const steps = [open(first), open('../files/7')];
	mock()
		.mockResolvedValueOnce(steps[0]!)
		.mockResolvedValueOnce(steps[1]!)
		.mockResolvedValueOnce(new Response('solid'));
	await endpoints.parts.downloadStl(ctx(), part);
	expect(asked(1).call).toBe('GET ' + first);
	expect(asked(2)).toMatchObject({
		call: 'GET https://cad-usw2.onshape.com/api/files/7',
		token: 'Bearer mock-access',
	});
	const away = open('https://example.org/file.stl');
	mock().mockReset().mockResolvedValueOnce(away);
	await expect(endpoints.parts.downloadStl(ctx(), part)).rejects.toThrow(
		'outside Onshape',
	);
	// A closed body has nothing left to read.
	for (const { body } of [...steps, away])
		expect((await body!.getReader().read()).done).toBe(true);
});
it('returns the content of a file over the usual limit', async () => {
	const bytes = new Uint8Array(800_000).fill(7);
	mock().mockResolvedValueOnce(
		new Response(bytes, { headers: { 'Content-Type': 'application/step' } }),
	);
	const found = await endpoints.files.download(ctx(), { did, wid, eid });
	expect(found.contentOmitted).toBeUndefined();
	expect(
		Buffer.from(found.contentBase64!, 'base64').equals(Buffer.from(bytes)),
	).toBe(true);
});
it('takes the ID of a part with a slash', async () => {
	mock().mockResolvedValueOnce(new Response('solid'));
	expect(
		await endpoints.parts.downloadStl(ctx(), { ...part, partid: 'R/ED' }),
	).toMatchObject({
		filename: 'R_ED.stl',
	});
	expect(asked(0).call).toBe(
		`GET /parts/d/${did}/w/${wid}/e/${eid}/partid/R%2FED/stl`,
	);
});
it('never takes the token to another company, to http or round in circles', async () => {
	for (const to of [
		'https://example.org/file.stl',
		'https://cad.onshape.com.example.org/a',
		'https://notonshape.com/a',
		'http://cad.onshape.com/a',
		'https://cad.onshape.com:8443/a',
		'https://user:pass@cad.onshape.com/a',
		'//example.org/a',
	]) {
		const spy = mock().mockReset().mockResolvedValue(moved(to));
		await expect(endpoints.parts.downloadStl(ctx(), part)).rejects.toThrow(
			'an address outside Onshape',
		);
		expect(spy).toHaveBeenCalledTimes(1);
	}
	const spy = mock()
		.mockReset()
		.mockImplementation(async () => moved('/api/again'));
	await expect(endpoints.parts.downloadStl(ctx(), part)).rejects.toThrow(
		'failed with 307',
	);
	expect(spy).toHaveBeenCalledTimes(4);
});
it('names files by what Onshape sends or by what was asked', async () => {
	const zip = Buffer.from('PK\x03\x04rest', 'latin1');
	mock()
		.mockResolvedValueOnce(
			new Response('data', {
				headers: {
					'Content-Disposition': 'attachment; filename="gear.pdf"',
					'Content-Type': 'application/pdf',
				},
			}),
		)
		.mockResolvedValueOnce(new Response('data'))
		.mockResolvedValueOnce(new Response(zip))
		.mockResolvedValueOnce(new Response('glb'))
		.mockResolvedValueOnce(
			new Response('png', { headers: { 'Content-Type': 'image/png' } }),
		);
	const ID = '5f0c3b2a9d1e4c7788aa1122';
	const names = [
		await endpoints.files.download(ctx(), { did, wid, eid }),
		await endpoints.translations.download(ctx(), { did, fid: ID }),
		await endpoints.partStudios.downloadStl(ctx(), {
			did,
			wvm: 'v',
			wvmid: wid,
			eid,
			grouping: false,
		}),
		await endpoints.partStudios.downloadGltf(ctx(), {
			did,
			wvm: 'v',
			wvmid: wid,
			eid,
		}),
		await endpoints.comments.downloadAttachment(ctx(), {
			cid: ID,
			fdid: ID,
			ext: 'png',
		}),
	].map((found) => found.filename);
	expect(names).toEqual([
		'gear.pdf',
		ID,
		eid + '.stl.zip',
		eid + '.glb',
		ID + '.png',
	]);
	expect(asked(0).call).toBe(
		`GET /blobelements/d/${did}/w/${wid}/e/${eid}?contentDisposition=attachment`,
	);
	expect(asked(1).call).toBe(`GET /documents/d/${did}/externaldata/${ID}`);
	expect(asked(3).accept).toBe('model/gltf-binary');
	expect(asked(4).call).toBe(`GET /comments/${ID}/attachment/${ID}.png`);
});
it.each([
	[
		"attachment; filename*=UTF-8''%46%55%45%4C%20%54%41%4E%4B%2E%70%64%66",
		'FUEL TANK.pdf',
	],
	[
		"attachment; filename*=UTF-8''Getriebegeh%C3%A4use.step",
		'Getriebegehäuse.step',
	],
	['attachment; filename="gear.pdf"', 'gear.pdf'],
	["attachment; filename*=UTF-8''%E0%A4%A", eid],
	["attachment; filename*=UTF-8''..%2F..%2Fetc%2Fpasswd", eid],
	['attachment', eid],
])('reads the file name in %s', async (header, name) => {
	mock().mockResolvedValueOnce(
		new Response('data', { headers: { 'Content-Disposition': header } }),
	);
	expect(
		(await endpoints.files.download(ctx(), { did, wid, eid })).filename,
	).toBe(name);
});
it('sends a file as a form and never makes it public', async () => {
	mock().mockImplementation(async () =>
		Response.json({ id: eid, requestState: 'ACTIVE' }),
	);
	await endpoints.files.upload(ctx(), { did, wid, file });
	await endpoints.translations.import(ctx(), {
		did,
		wid,
		file,
		yAxisIsUp: true,
	});
	await endpoints.files.replace(ctx(), { did, wid, eid, file });
	expect(asked(0)).toMatchObject({
		call: `POST /blobelements/d/${did}/w/${wid}`,
		// fetch adds the type itself, with the boundary of the form.
		type: null,
		form: {
			storeInDocument: 'true',
			translate: 'false',
			file: 'file:part7.step',
		},
	});
	expect(asked(1)).toMatchObject({
		call: `POST /translations/d/${did}/w/${wid}`,
		form: { yAxisIsUp: 'true', file: 'file:part7.step' },
	});
	expect(asked(2).call).toBe(`POST /blobelements/d/${did}/w/${wid}/e/${eid}`);
	await expect(
		// @ts-expect-error -- not an input of this operation
		endpoints.translations.import(ctx(), { did, wid, file, makePublic: true }),
	).rejects.toThrow('Invalid Onshape translations.import input');
	expect(mock()).toHaveBeenCalledTimes(3);
});
it('sends a new form when the token was renewed', async () => {
	mock()
		.mockResolvedValueOnce(Response.json({}, { status: 401 }))
		.mockResolvedValueOnce(Response.json({ id: eid }));
	const renewing = { key: 'old', _refreshAuth: async () => 'fresh' } as never;
	await endpoints.files.upload(renewing, { did, wid, file });
	expect(asked(1)).toMatchObject({
		token: 'Bearer fresh',
		form: { file: 'file:part7.step' },
	});
});
it('checks a file and a reply', async () => {
	const cid = '5f0c3b2a9d1e4c7788aa1122';
	await expect(
		endpoints.comments.attachImage(ctx(), { cid, file }),
	).rejects.toThrow('another type');
	expect(mock()).not.toHaveBeenCalled();
	mock().mockResolvedValueOnce(Response.json({ name: 'x' }));
	await expect(
		endpoints.files.upload(ctx(), { did, wid, file }),
	).rejects.toThrow(
		'Onshape answered files.upload in a way it does not document. Check the outcome before retrying.',
	);
	mock().mockResolvedValueOnce(
		Response.json({
			id: cid,
			requestState: 'FAILED',
			failureReason: 'private',
		}),
	);
	await expect(
		endpoints.translations.import(ctx(), { did, wid, file }),
	).rejects.toThrow(
		'The import failed. translations.get with the ID ' +
			cid +
			' has the reason in failureReason.',
	);
	mock().mockResolvedValueOnce(new Response(''));
	expect(
		await endpoints.materials.replaceLibrary(ctx(), { did, wid, eid, file }),
	).toBeNull();
});
it('downloads a file as large as one that can be uploaded', async () => {
	const big = new Uint8Array(33 * 1024 * 1024);
	mock().mockResolvedValueOnce(new Response(big));
	expect(
		(await endpoints.files.download(ctx(), { did, wid, eid })).byteLength,
	).toBe(big.length);
	mock().mockResolvedValueOnce(new Response(new Uint8Array(101 * 1024 * 1024)));
	await expect(
		endpoints.files.download(ctx(), { did, wid, eid }),
	).rejects.toThrow('over 100 MB');
});
