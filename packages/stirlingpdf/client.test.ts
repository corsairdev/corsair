import { createCorsair } from 'corsair/core';
import { setFileSink } from 'corsair/http';
import { send, server } from './client';
import type { routes } from './endpoints/routes';
import {
	stirlingpdfEndpointInputSchemas as inputs,
	stirlingpdf,
} from './index';

const options = JSON.stringify({
	baseUrl: 'https://pdf.example.org',
	key: 'fixture',
});
type Id = keyof typeof routes;
const file = { base64: 'JVBERi0xLjQK', filename: 'lease.pdf' };
let calls: { url: string; body: Record<string, (string | File)[]> }[];
let replies: Response[];
// Some replies are broken on purpose.
const json = (body: unknown, status = 200) =>
	new Response(JSON.stringify(body), { status });
const pdf = (headers: Record<string, string> = {}) =>
	new Response('%PDF-1.4', {
		headers: { 'Content-Type': 'application/pdf', ...headers },
	});
const failure = async <T>(call: Promise<T>): Promise<Error> =>
	call.then(
		() => {
			throw new Error('The call was expected to fail');
		},
		(error) => error,
	);

beforeEach(() => {
	calls = [];
	replies = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
		const body: (typeof calls)[number]['body'] = {};
		if (init?.body instanceof FormData)
			for (const [name, value] of init.body) (body[name] ??= []).push(value);
		calls.push({
			url: String(url).replace('https://pdf.example.org/api/v1/', ''),
			body,
		});
		return replies.shift() ?? pdf();
	});
});
afterEach(() => jest.restoreAllMocks());

const sent = async (id: Id, args: object) => {
	calls = [];
	await send(options, id, { file, ...args });
	const { fileInput: _, ...body } = calls.at(-1)?.body ?? {};
	return body;
};
const accepts = (id: keyof typeof inputs, args: object) =>
	inputs[id].safeParse({ file, ...args }).success;

test.each([
	['https://pdf.example.org', 'https://pdf.example.org'],
	['pdf.example.org/', 'https://pdf.example.org'],
	['https://pdf.example.org/login?x=1#y', 'https://pdf.example.org'],
	['https://pdf.example.org/swagger-ui/index.html', 'https://pdf.example.org'],
	['https://pdf.example.org/settings/api-keys', 'https://pdf.example.org'],
	['https://pdf.example.org/api/v1/', 'https://pdf.example.org'],
	['https://example.org/pdf/', 'https://example.org/pdf'],
	['http://localhost:8080', 'http://localhost:8080'],
])('reads the server address %s', (raw, expected) => {
	expect(server(raw)).toBe(expected);
});

test.each([
	'http://pdf.example.org',
	'https://user:pass@pdf.example.org',
	'https://pdf.example.org\\@evil.example',
	'ftp://pdf.example.org',
	'https://',
])('refuses the server address %s', (raw) => {
	expect(() => server(raw)).toThrow('Invalid server URL');
});

test.each([
	[401, {}, 'credentials were not accepted'],
	[403, {}, 'turned off on this server'],
	[400, { errorCode: 'E004', detail: 'private words' }, 'needs a password'],
	[
		400,
		{ errorCode: 'constructor', detail: 'private words' },
		'400): the request was not accepted',
	],
	[
		400,
		{ detail: 'Invalid page selection: private' },
		'does not have these pages',
	],
	[400, 'No valid SVG files were found', 'does not end in .svg'],
	[
		500,
		{ error: 'Job failed: InvalidPasswordException: private' },
		'password is missing or wrong',
	],
	[413, {}, 'too large'],
])('explains a %i', async (status, body, words) => {
	replies = [
		typeof body === 'string'
			? new Response(body, { status })
			: json(body, status),
	];
	const error = await failure(
		send(options, 'pages.remove', { file, pageNumbers: '1' }),
	);
	expect(error).toMatchObject({ status });
	expect(error.message).toContain(words);
	expect(error.message).not.toContain('private');
});

test('finding words answers with a status or the PDF', async () => {
	replies = [new Response(null, { status: 204 }), pdf()];
	const ask = () => send(options, 'pdfs.containsText', { file, text: 'rent' });
	expect(await ask()).toEqual({ found: false });
	expect(await ask()).toEqual({ found: true });
});

test('a refusal is not an answer to whether words are there', async () => {
	replies = [json({ error: 'private' })];
	await failure(send(options, 'pdfs.containsText', { file, text: 'rent' }));
});

test('says when no tables were found', async () => {
	replies = [new Response(null, { status: 204 })];
	const error = await failure(send(options, 'convert.tablesToCsv', { file }));
	expect(error.message).toContain('no tables were found');
});

test.each([
	['0', 'nothing was blacked out'],
	['x', 'it is not known whether they are gone'],
	['-1', 'it is not known whether they are gone'],
	['', 'it is not known whether they are gone'],
	[undefined, 'it is not known whether they are gone'],
])('gives no redacted file when the count is %j', async (matches, words) => {
	replies = [
		pdf(
			matches === undefined ? {} : { 'X-Stirling-Redaction-Matches': matches },
		),
	];
	const error = await failure(
		send(options, 'security.redactText', { file, words: ['Sam'] }),
	);
	expect(error.message).toContain(words);
	expect(error.message).toContain(
		matches === '0' ? 'none of the words' : 'the file is not given',
	);
});

test('words to black out go one to a line', async () => {
	replies = [pdf({ 'X-Stirling-Redaction-Matches': '2' })];
	expect(
		await sent('security.redactText', { words: ['Sam Reed', '415, 555'] }),
	).toEqual({ listOfText: ['Sam Reed\n415, 555'] });
	expect(accepts('security.redactText', { words: ['a\nb'] })).toBe(false);
	expect(accepts('security.redactText', { words: [] })).toBe(false);
	expect(accepts('security.redactText', { words: [''] })).toBe(false);
});

test('gives no file when a field could not be changed', async () => {
	for (const skipped of ['1', 'x', '']) {
		replies = [
			json([{ name: 'tenant' }]),
			pdf({ 'X-Stirling-Skipped-Field-Edits-Total': skipped }),
		];
		const error = await failure(
			send(options, 'forms.removeFields', { file, names: ['tenant'] }),
		);
		expect(error.message).toContain('no file was made');
	}
});

const placed = {
	name: 'tenant',
	type: 'text',
	label: 'Tenant',
	required: true,
	widgets: [
		{ pageIndex: 0, x: 72, y: 322, width: 200, height: 20, cropBoxHeight: 842 },
	],
};
const tenant = {
	name: 'tenant',
	type: 'text',
	pageIndex: 0,
	x: 72,
	y: 500,
	width: 200,
	height: 20,
};
const change = {
	targetName: 'tenant',
	label: 'Tenant',
	required: true,
	y: 500,
};
type Edit = 'forms.addFields' | 'forms.changeFields' | 'forms.removeFields';
// The lists stand for replies of the server, and some are broken.
const edit = (id: Edit, args: object, before: unknown, after: unknown) => {
	calls = [];
	replies = [json(before), pdf(), json(after)];
	if (id === 'forms.addFields') replies.unshift(json({ pageCount: 1 }));
	return send(options, id, { file, ...args });
};
// The lists stand for replies of the server.
test.each<[Edit, object, unknown, unknown]>([
	['forms.addFields', { fields: [tenant] }, [], [placed]],
	[
		'forms.addFields',
		{ fields: [tenant] },
		[placed],
		[placed, { ...placed, name: 'tenant_1' }],
	],
	[
		'forms.removeFields',
		{ names: ['tenant'] },
		[placed, { name: 'pets' }],
		[{ name: 'pets' }],
	],
	['forms.changeFields', { changes: [change] }, [{ name: 'tenant' }], [placed]],
	[
		'forms.changeFields',
		{ changes: [{ ...change, name: 'who' }] },
		[{ name: 'tenant' }],
		[{ ...placed, name: 'who' }],
	],
	[
		'forms.changeFields',
		{ changes: [{ targetName: 'form.a', name: 'b' }] },
		[{ name: 'form.a' }],
		[{ name: 'form.b' }],
	],
])(
	'%s %j gives the file when the fields show it',
	async (id, args, before, after) => {
		expect(await edit(id, args, before, after)).toMatchObject({
			contentType: 'application/pdf',
		});
		expect(calls.at(-1)?.url).toBe('form/fields-with-coordinates');
	},
);

test('a new file that the host keeps is looked at first', async () => {
	setFileSink(() => () => 'held_1', { inlineMaxBytes: 1 });
	try {
		const names = { names: ['tenant'] };
		expect(await edit('forms.removeFields', names, [placed], [])).toMatchObject(
			{ fileId: 'held_1' },
		);
		const [seen] = calls.at(-1)?.body.file ?? [];
		expect(seen instanceof File && (await seen.text())).toBe('%PDF-1.4');
		const error = await failure(
			edit('forms.removeFields', names, [placed], [placed]),
		);
		expect(error.message).toContain('the file is not given');
	} finally {
		setFileSink(() => undefined);
	}
});

// Here the lists do not fit the request, or are no lists.
test.each<[Edit, object, unknown, unknown]>([
	['forms.addFields', { fields: [tenant] }, [], []],
	['forms.addFields', { fields: [tenant] }, [placed], [placed]],
	['forms.addFields', { fields: [tenant] }, [], {}],
	['forms.removeFields', { names: ['tenant'] }, [placed], [placed]],
	['forms.removeFields', { names: ['tenant', 'typo'] }, [placed], []],
	['forms.changeFields', { changes: [change] }, [placed], []],
	['forms.changeFields', { changes: [change] }, [], [placed]],
	[
		'forms.changeFields',
		{ changes: [change] },
		[placed],
		[{ ...placed, required: false }],
	],
	[
		'forms.changeFields',
		{ changes: [change] },
		[placed],
		[{ ...placed, label: 'Other' }],
	],
	[
		'forms.changeFields',
		{ changes: [{ ...change, y: 400 }] },
		[placed],
		[placed],
	],
	[
		'forms.changeFields',
		{ changes: [{ ...change, name: 'who' }] },
		[placed],
		[placed],
	],
])(
	'%s %j is not called done when the fields do not show it (%#)',
	async (id, args, before, after) => {
		const error = await failure(edit(id, args, before, after));
		expect(error.message).toContain(
			'it is not known whether they were made, and the file is not given',
		);
	},
);

const form = {
	fields: [
		{ name: 'tenant', type: 'text' },
		{ name: 'pets', type: 'checkbox' },
		{ name: 'pay', type: 'combobox', options: ['Monthly', 'Yearly'] },
		{
			name: 'rooms',
			type: 'listbox',
			options: ['Kitchen', 'Hall', 'Bath, small'],
			multiSelect: true,
		},
		{ name: 'sign', type: 'signature' },
		{ name: 'plan', type: 'radio', options: ['A', 'B'] },
	],
};
test('fills in a form after reading its fields', async () => {
	replies = [json(form)];
	const values = {
		tenant: 'Sam',
		pets: true,
		pay: 'Yearly',
		rooms: ['Kitchen', 'Hall'],
	};
	await send(options, 'forms.fill', { file, values });
	expect(calls.map(({ url }) => url)).toEqual(['form/fields', 'form/fill']);
	expect(JSON.parse(String(calls[1]?.body.data))).toEqual({
		...values,
		rooms: 'Kitchen,Hall',
	});
	// The server passes over an empty text for a radio button.
	calls = [];
	replies = [json(form)];
	await send(options, 'forms.fill', {
		file,
		values: { plan: '', pay: '', tenant: '' },
	});
	expect(JSON.parse(String(calls[1]?.body.data))).toEqual({
		plan: 'Off',
		pay: '',
		tenant: '',
	});
});

test.each([
	[{ nope: 'x' }, 'no field with this name'],
	[{ plan: ' ' }, 'not one of the choices'],
	[{ constructor: 'x' }, 'no field with this name'],
	[{ pay: 'Weekly' }, 'not one of the choices'],
	[{ rooms: ['Kitchen', 'Attic'] }, 'not one of the choices'],
	[{ rooms: ['Bath, small'] }, 'with a comma'],
	[{ tenant: ['a', 'b'] }, 'takes one value'],
	[{ tenant: true }, 'a checkbox takes true or false'],
	[{ pets: 'Yes' }, 'a checkbox takes true or false'],
	[{ sign: 'Sam' }, 'cannot be filled in'],
])('fills in nothing for %j', async (values, words) => {
	replies = [json(form)];
	const error = await failure(
		send(options, 'forms.fill', { file, values: { ...values } }),
	);
	expect(error.message).toContain(words);
	expect(error.message).toContain('number 1 in values');
	expect(error.message).not.toContain(Object.keys(values)[0]);
	expect(calls).toHaveLength(1);
});

test('fills in nothing when the fields cannot be read', async () => {
	replies = [json({ fields: 'private' })];
	await failure(
		send(options, 'forms.fill', { file, values: { tenant: 'Sam' } }),
	);
	expect(calls).toHaveLength(1);
});

test('reads the text of scans only in languages the server has', async () => {
	const args = { file, languages: ['eng', 'deu'] };
	replies = [json({ installed: ['eng'] })];
	const error = await failure(send(options, 'pdfs.recognizeText', args));
	expect(error.message).toContain('nothing was done');
	expect(calls).toHaveLength(1);
	replies = [json({ installed: ['eng', 'deu'] })];
	expect((await sent('pdfs.recognizeText', args)).languages).toEqual([
		'eng',
		'deu',
	]);
});

const comment = { pageIndex: 2, text: 'Check' };
const field = {
	name: 'a',
	type: 'text',
	pageIndex: 2,
	x: 1,
	y: 1,
	width: 9,
	height: 9,
};
test.each([
	['pdfs.addComments', { comments: [{ ...comment, pageIndex: 0 }, comment] }],
	['forms.addFields', { fields: [field] }],
] as const)('%s adds nothing to a page that is not there', async (id, args) => {
	for (const reply of [{ pageCount: 2 }, {}, []]) {
		calls = [];
		replies = [json(reply)];
		const error = await failure(send(options, id, { file, ...args }));
		expect(error.message).toContain('nothing was added');
		expect(calls).toHaveLength(1);
	}
	calls = [];
	replies = [json({ pageCount: 3 })];
	if (id === 'forms.addFields') replies.push(json([]), pdf(), json([field]));
	await send(options, id, { file, ...args });
	expect(calls).toHaveLength(id === 'forms.addFields' ? 4 : 2);
});

const area = { pageIndex: 0, x1: 0, y1: 700, x2: 595, y2: 842 };
const details = (...counts: (number | string)[]) => ({
	BasicInfo: { 'Number of pages': counts.length },
	PerPageInfo: Object.fromEntries(
		counts.map((AnnotationsCount, i) => [
			`Page ${i + 1}`,
			{ Annotations: { AnnotationsCount } },
		]),
	),
});
test.each([
	['forms.fill', { values: { tenant: 'Sam' } }, form],
	['pdfs.addComments', { comments: [comment] }, { pageCount: 3 }],
	['forms.addFields', { fields: [field] }, { pageCount: 3 }],
	['security.redactAreas', { areas: [area] }, details(0)],
] as const)('%s changes the file it looked at', async (id, args, reply) => {
	replies = [json(reply)];
	if (id === 'forms.addFields') replies.push(json([]), pdf(), json([field]));
	let read = 0;
	const lease = new File(['%PDF-1.4'], 'lease.pdf');
	jest.spyOn(lease, 'arrayBuffer').mockImplementation(async () => {
		read += 1;
		return new TextEncoder().encode(`copy ${read}`).buffer;
	});
	await send(options, id, { file: lease, ...args });
	const texts = await Promise.all(
		calls
			.map(({ body }) => [body.file ?? body.fileInput].flat()[0])
			.map((part) => part instanceof File && part.text()),
	);
	expect(texts.slice(0, 2)).toEqual(['copy 1', 'copy 1']);
	// The new file is looked at in the end.
	expect(texts.slice(2)).toEqual(
		id === 'forms.addFields' ? ['copy 1', '%PDF-1.4'] : [],
	);
});

test.each([
	[{ areas: [area] }, true],
	[{ imagesOnPages: [1] }, true],
	[{ areas: [area], wipePages: [2] }, true],
	[{ wipePages: [2] }, false],
	[{ wipePages: [2], convertToImage: true }, true],
])('blacks out %j with pages as images: %s', async (args, convertToImage) => {
	replies = [json(details(0, 0, 4))];
	const { style } = await sent('security.redactAreas', args);
	expect(JSON.parse(String(style))).toEqual({ convertToImage });
	expect(calls.map(({ url }) => url)).toEqual([
		'security/get-info-on-pdf',
		'security/redact-execute',
	]);
});

test.each([
	[
		{ areas: [{ ...area, pageIndex: 3 }] },
		details(0, 0, 0),
		'does not have all',
	],
	[{ wipePages: [4] }, details(0, 0, 0), 'does not have all'],
	[{ wipePages: [1] }, {}, 'does not have all'],
	[{ areas: [area] }, details(1, 0), 'page 1 has comments'],
	[{ wipePages: [2] }, details(0, 2), 'page 2 has comments'],
	[{ imagesOnPages: [2] }, details(0, 'x'), 'could not be read'],
	[
		{ areas: [area] },
		{ BasicInfo: { 'Number of pages': 2 } },
		'could not be read',
	],
])('blacks out nothing for %j', async (args, reply, words) => {
	replies = [json(reply)];
	const error = await failure(
		send(options, 'security.redactAreas', { file, ...args }),
	);
	expect(error.message).toContain(words);
	expect(error.message).toContain('nothing was blacked out');
	expect(calls).toHaveLength(1);
});

test('an area has a size, and does not stay text', () => {
	expect(accepts('security.redactAreas', { areas: [area] })).toBe(true);
	expect(accepts('security.redactAreas', { areas: [{ ...area, x2: 0 }] })).toBe(
		false,
	);
	expect(accepts('security.redactAreas', { areas: [{ ...area, y2: 1 }] })).toBe(
		false,
	);
	expect(
		accepts('security.redactAreas', { areas: [area], convertToImage: false }),
	).toBe(false);
	expect(
		accepts('security.redactAreas', { wipePages: [1], convertToImage: false }),
	).toBe(true);
});

test('a key goes only with its own kind of certificate', () => {
	const sign = (args: object) => accepts('security.sign', args);
	expect(sign({ certType: 'SERVER' })).toBe(true);
	expect(sign({ certType: 'SERVER', privateKeyFile: file })).toBe(false);
	expect(sign({ certType: 'PKCS12', p12File: file })).toBe(true);
	expect(sign({ certType: 'PKCS12', p12File: file, jksFile: file })).toBe(
		false,
	);
	expect(
		sign({
			certType: 'PEM',
			certFile: file,
			privateKeyFile: file,
			p12File: file,
		}),
	).toBe(false);
});

test('JSON is not a file', async () => {
	replies = [json({ status: 'rejected' })];
	replies[0]?.headers.set('Content-Type', 'application/json');
	await failure(send(options, 'pages.rotate', { file, angle: 90 }));
});

test('files over the limit together are not sent', async () => {
	const half = new Blob([new Uint8Array(51 * 1024 * 1024)]);
	const error = await failure(
		send(options, 'pages.merge', { files: [half, half] }),
	);
	expect(error.message).toContain('100 MB together');
	expect(calls).toHaveLength(0);
});

test('a refused reply is not read any further', async () => {
	const reply = pdf({ 'X-Stirling-Redaction-Matches': '0' });
	const cancel = jest.spyOn(reply.body as ReadableStream, 'cancel');
	replies = [reply];
	await failure(send(options, 'security.redactText', { file, words: ['Sam'] }));
	expect(cancel).toHaveBeenCalled();
});

test('bookmarks can be sent back as they were read', () => {
	const level = (left: number): object => ({
		title: left === 5 ? '' : 'Rent',
		pageNumber: 1,
		children: left > 1 ? [level(left - 1)] : [],
	});
	expect(accepts('pdfs.setBookmarks', { bookmarks: [level(5)] })).toBe(true);
	expect(accepts('pdfs.setBookmarks', { bookmarks: [level(6)] })).toBe(false);
});

test('dates have no time zone', () => {
	const creationDate = '2026-12-25T10:00:00';
	expect(accepts('pdfs.updateMetadata', { creationDate })).toBe(true);
	expect(
		accepts('pdfs.updateMetadata', { creationDate: `${creationDate}Z` }),
	).toBe(false);
});

test('notes have a place and a size', async () => {
	replies = [json({ pageCount: 3 })];
	const { comments } = await sent('pdfs.addComments', {
		comments: [{ ...comment, x: 5 }],
	});
	expect(JSON.parse(String(comments))).toEqual([
		{ x: 5, y: 720, width: 20, height: 20, ...comment },
	]);
	expect(
		accepts('pdfs.addComments', { comments: [{ pageIndex: 0, text: ' ' }] }),
	).toBe(false);
});

test('file names come back with their letters', async () => {
	replies = [
		pdf({ 'Content-Disposition': 'attachment; filename="M%C3%A4rz%20a.pdf"' }),
		pdf({ 'Content-Disposition': 'attachment; filename="100%.pdf"' }),
		pdf({ 'Content-Disposition': 'attachment; filename="..%2Fa.pdf"' }),
	];
	const get = () => send(options, 'pages.rotate', { file, angle: 90 });
	expect(await get()).toMatchObject({ filename: 'März a.pdf' });
	expect(await get()).toMatchObject({ filename: '100%.pdf' });
	expect(await get()).not.toMatchObject({
		filename: expect.stringContaining('/'),
	});
});

test('changing details keeps the ones that are left out', async () => {
	expect(
		await sent('pdfs.updateMetadata', {
			title: 'Lease',
			creationDate: '2026-12-25T10:00:00',
			custom: { Client: 'Sam' },
		}),
	).toEqual({
		title: ['Lease'],
		creationDate: ['2026/12/25 10:00:00'],
		allRequestParams: ['{"Client":"Sam"}'],
		keepOmitted: ['true'],
	});
	expect(accepts('pdfs.updateMetadata', {})).toBe(false);
	expect(accepts('pdfs.updateMetadata', { custom: { Title: 'x' } })).toBe(
		false,
	);
});

test('places, colors and kinds go in the words of the server', async () => {
	expect(
		await sent('pdfs.addStamp', {
			qrCode: 'https://example.org',
			position: 'bottom-right',
		}),
	).toEqual({
		stampType: ['qr'],
		stampText: ['https://example.org'],
		position: ['9'],
	});
	expect(
		await sent('pages.addNumbers', {
			position: 'top-left',
			pageNumbers: '2-3',
		}),
	).toEqual({
		position: ['1'],
		pagesToNumber: ['2-3'],
	});
	expect(
		await sent('pdfs.changeColors', {
			replaceAndInvertOption: 'CUSTOM_COLOR',
			textColor: '#000001',
			backgroundColor: '#FFFFFF',
		}),
	).toMatchObject({ textColor: ['1'], backGroundColor: ['16777215'] });
	expect(await sent('pages.splitEvenly', { parts: 3 })).toEqual({
		splitType: ['2'],
		splitValue: ['3'],
	});
	expect(await sent('pages.splitEvenly', { pagesPerFile: 3 })).toEqual({
		splitType: ['1'],
		splitValue: ['3'],
	});
	expect(
		await sent('pages.combineOnSheet', { rows: 2, cols: 2 }),
	).toMatchObject({ mode: ['CUSTOM'] });
	expect(await sent('security.addPassword', { password: 'a' })).toMatchObject({
		sourcePassword: [''],
	});
	expect(await sent('forms.flatten', {})).toEqual({
		flattenOnlyForms: ['true'],
	});
	expect(await sent('pdfs.flattenToImages', {})).toMatchObject({
		flattenOnlyForms: ['false'],
	});
	expect(
		await sent('convert.toAccessiblePdf', { altText: { '0:1': 'A house' } }),
	).toEqual({ altText: ['0:1=A house'] });
});

test('one image does not become a watermark and a text as well', () => {
	expect(accepts('pdfs.addWatermark', { text: 'DRAFT', image: file })).toBe(
		false,
	);
	expect(accepts('pdfs.addWatermark', {})).toBe(false);
	expect(accepts('pdfs.addStamp', { text: 'a', qrCode: 'b' })).toBe(false);
	expect(accepts('pages.crop', { autoCrop: true, x: 1 })).toBe(false);
	expect(accepts('pages.crop', { x: 1, y: 1, width: 5 })).toBe(false);
	expect(accepts('pages.scale', { pageSize: 'CUSTOM', customWidth: 5 })).toBe(
		false,
	);
	expect(accepts('pages.reorder', { order: 'REVERSE_ORDER', copies: 2 })).toBe(
		false,
	);
	expect(
		accepts('pages.combineOnSheet', { pagesPerSheet: 4, rows: 2, cols: 2 }),
	).toBe(false);
	expect(
		accepts('security.addPassword', { password: 'a', preventPrinting: true }),
	).toBe(false);
	expect(accepts('security.addPassword', {})).toBe(false);
	expect(accepts('security.redactAreas', {})).toBe(false);
	expect(accepts('security.sign', { certType: 'PEM', certFile: file })).toBe(
		false,
	);
	expect(accepts('forms.fill', { values: {} })).toBe(false);
});

test('repeats no names of the caller in an error', async () => {
	const { api } = createCorsair({
		plugins: [
			stirlingpdf({ baseUrl: 'https://pdf.example.org', key: 'fixture' }),
		],
	}).stirlingpdf;
	// Wrong on purpose, so the types are left behind.
	const wrong = (call: unknown, args: object) =>
		failure((call as (args: object) => Promise<unknown>)(args));
	for (const [call, args, says] of [
		[
			api.pdfs.updateMetadata,
			{ file, custom: { 'Sam-Reed': 123 } },
			'at custom.(name left out)',
		],
		[
			api.forms.fill,
			{ file, values: { Sam_Reed: {} } },
			'at values.(name left out)',
		],
		[
			api.pdfs.updateMetadata,
			{ file, Sam_Reed: 'x' },
			'a field that does not belong there',
		],
		[api.pdfs.updateMetadata, { file, title: 5 }, 'at title'],
		[
			api.pdfs.addComments,
			{ file, comments: [{ pageIndex: 'x' }] },
			'at comments.0.pageIndex',
		],
	] as const) {
		const { message } = await wrong(call, args);
		expect(message).toContain(says);
		expect(message).not.toMatch(/Sam.Reed/);
	}
	expect(calls).toEqual([]);
});
