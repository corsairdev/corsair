import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import { routes } from './endpoints/routes';
import type { Problem, Route } from './transport';
import { run } from './transport';

/** Accepts the address as people copy it, and returns it without a trailing slash or the page they were on. */
export function server(raw: string) {
	let url: URL;
	try {
		url = new URL(raw.includes('://') ? raw : `https://${raw}`);
	} catch {
		throw new Error('Invalid server URL');
	}
	const local =
		url.protocol === 'http:' &&
		['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (
		url.username ||
		url.password ||
		raw.includes('\\') ||
		(url.protocol !== 'https:' && !local)
	)
		throw new Error('Invalid server URL');
	return (
		url.origin +
		url.pathname
			.replace(/\/+$/, '')
			.replace(/\/(api(\/v1)?|login|swagger-ui(\/.*)?|settings(\/.*)?)$/, '')
	);
}

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;

// What the error codes of the server mean here.
const CODES: Record<string, string> = {
	E001: 'the PDF is damaged; pdfs.repair may help',
	E002: 'one of the PDFs is damaged; pdfs.repair may help',
	E003: 'the encryption of the PDF is damaged or not supported',
	E004: 'the PDF needs a password, or the password is wrong; security.removePassword makes a copy without one',
	E005: 'the PDF has no pages',
	E006: 'the file is not a PDF',
	E010: 'the file is not a CBR comic book, or a kind the server cannot read',
	E012: 'there are no images in the file',
	E014: 'the file is not a CBR comic book',
	E015: 'the file is not a CBZ comic book',
	E016: 'there are no images in the file',
	E018: 'the file is not a CBZ comic book or zip file',
	E020: 'the email file is empty',
	E021: 'the file is not an email the server can read',
	E032: 'the file is empty',
	E034: 'the image could not be read',
	E040: 'the server cannot read this language',
	E041: 'the server cannot read this language',
	E042: 'the server has no OCR program installed',
	E060: 'the PDF could not be converted to this standard',
	E061: 'the file is not an HTML or zip file',
	E063: 'the server is missing a program this needs',
	E064: 'the server is missing a program this needs',
	E074: 'the PDF does not follow the standard completely',
	E076: 'the PDF is too damaged to repair',
	E077: 'the server could not make sure that everything was removed, so it gave no file; convertPDFToImage or convertToImage may help',
	E083: 'the server could not make sure that everything was removed, so it gave no file; convertPDFToImage or convertToImage may help',
	E081: 'the pages are too large for this many dots per inch',
	E084: 'the pages are too large for this many dots per inch',
	E085: 'the image of all pages together would be too large',
	E086: 'an image in the PDF is too large for the server',
	E087: 'a part of the PDF is too large for the server',
	E088: 'the file is protected by rights management',
};
// What the server says in words, and what it means here.
const SAYS: readonly [says: RegExp, meaning: string][] = [
	[
		/^Invalid page selection/,
		'the PDF does not have these pages, or they are not written as in 1,3-5',
	],
	[
		/pages are numbered|page numbers must exist/,
		'the PDF does not have these pages',
	],
	[
		/^Invalid argument: pageNumbers must .* leave/,
		'at least one page has to stay',
	],
	[
		/^No valid SVG/,
		'the file is not an SVG drawing, or its name does not end in .svg',
	],
	[
		/^Attachment '.*' not found/s,
		'the PDF has no attached file with this name',
	],
	[/^No embedded attachments/, 'the PDF has no attached files'],
	[/^No AcroForm/, 'the PDF has no form'],
	[/^No PDF bookmarks/, 'the PDF has no bookmarks'],
	[/^No images detected/, 'no photo was found'],
	[/^Invalid regex/, 'one of the words is not a valid regular expression'],
	[/not a portfolio/, 'the PDF is not a portfolio'],
	[/exceeds maximum (size|of)/, 'the files are larger than the server allows'],
	[/^No installed font/, 'the server has no font with all the letters'],
	[
		/^(No server certificate|Server certificate)/,
		'the server has no certificate of its own',
	],
	[/^TSA URL is not/, 'the server does not allow this timestamp service'],
	[/^TSA |RFC 3161/, 'the timestamp service did not answer as it should'],
	[/^DPI value/, 'dpi is higher than the server allows'],
	[/^QR code content/, 'the text is too long for a QR code'],
	[
		/^No endpoint found/,
		'this server has no such tool; it may be an older version',
	],
	[
		/PasswordException|password.*(incorrect|wrong|invalid)|(incorrect|wrong|invalid).*password/is,
		'the password is missing or wrong',
	],
	[
		/keystore|PEM |private key/i,
		'the certificate or its key could not be read, or the password is wrong',
	],
];

// The body of a failed reply can be anything.
function problem(status: number, body: unknown): Problem {
	const { errorCode, detail, error } = Object(body);
	const said = String(
		[body, detail, error].find((item) => typeof item === 'string') ?? '',
	);
	return {
		text:
			SAYS.find(([says]) => says.test(said))?.[1] ??
			(Object.hasOwn(CODES, String(errorCode))
				? CODES[String(errorCode)]
				: undefined) ??
			(status === 403
				? 'the tool is turned off on this server, or the account may not use it'
				: undefined),
	};
}

const nothing = (id: string, why: string) =>
	new Error(`Stirling PDF ${id}: ${why}.`);

/** Some answers are in the status or the headers, beside a file that looks finished. */
function settle(id: string, response: Response) {
	const { status, headers } = response;
	if (id === 'pdfs.containsText' || id === 'pdfs.containsImage') {
		if (status === 204) return { found: false };
		if (headers.get('Content-Type')?.startsWith('application/pdf'))
			return { found: true };
	}
	if (status === 204 && id.startsWith('convert.tables'))
		throw nothing(id, 'no tables were found');
	if (id === 'security.redactText') {
		const matches = headers.get('X-Stirling-Redaction-Matches') ?? '';
		if (!/^\d+$/.test(matches))
			throw nothing(
				id,
				'the server did not say how many words it blacked out, so it is not known whether they are gone, and the file is not given. Stirling PDF says it since 3.4, unless something in between takes the header X-Stirling-Redaction-Matches away',
			);
		if (Number(matches) === 0)
			throw nothing(
				id,
				'none of the words was found, so nothing was blacked out',
			);
	}
	const skipped = headers.get('X-Stirling-Skipped-Field-Edits-Total');
	if (skipped !== null && !/^0+$/.test(skipped))
		throw nothing(
			id,
			'some of these fields do not exist or cannot be changed this way, so no file was made. forms.list gives their names',
		);
	return undefined;
}

// The server names what it skipped in a header, and sends none when it skipped nothing.
// A header can get lost on the way, so the fields are read before and after.
const EDITS = ['forms.addFields', 'forms.changeFields', 'forms.removeFields'];

/** What the list of fields shows of a change. The value a field starts with is not here: each kind writes it its own way. */
const SEEN = [
	'type',
	'required',
	'readOnly',
	'multiSelect',
	'multiline',
	'maxLength',
	'options',
	'tooltip',
] as const;

/** Stops when the new file does not show what was asked for. */
// Arguments the input schema has checked, and two replies that have passed no schema.
function edited(id: string, args: Loose, before: unknown, after: unknown) {
	const unsure = nothing(
		id,
		'the new file does not show every one of these changes, so it is not known whether they were made, and the file is not given. forms.listPositions gives the fields with their full names',
	);
	if (!Array.isArray(before) || !Array.isArray(after)) throw unsure;
	const named = (list: object[]) =>
		new Map(list.map((field) => [Object(field).name, Object(field)]));
	const [old, now] = [named(before), named(after)];
	if (id === 'forms.addFields') {
		if (after.length - before.length !== [args.fields].flat().length)
			throw unsure;
		return;
	}
	if (id === 'forms.removeFields') {
		const names = [args.names].flat();
		if (!names.every((name) => old.has(name) && !now.has(name))) throw unsure;
		return;
	}
	for (const change of [args.changes].flat().map(Object)) {
		const { targetName, name = targetName } = change;
		const field = now.get(name);
		// A new name can get a number or the name of its group, so there only the old one is looked for.
		if (
			!old.has(targetName) ||
			(name === targetName ? !field : now.has(targetName))
		)
			throw unsure;
		if (!field) continue;
		// Both are kept in one place, and the tooltip comes last.
		if (
			change.label !== undefined &&
			change.tooltip === undefined &&
			field.label !== change.label
		)
			throw unsure;
		for (const key of SEEN)
			if (
				change[key] !== undefined &&
				JSON.stringify(change[key]) !== JSON.stringify(field[key])
			)
				throw unsure;
		const [place, more] = field.widgets ?? [];
		if (!place || more) continue;
		const y = place.cropBoxHeight - place.y - place.height;
		const shown = { ...place, y };
		for (const key of ['x', 'y', 'width', 'height', 'fontSize'])
			if (
				change[key] !== undefined &&
				!(Math.abs(change[key] - shown[key]) < 1)
			)
				throw unsure;
	}
}

// These look at the file before they change it.
const LOOKS = [
	'forms.fill',
	'pdfs.addComments',
	'security.redactAreas',
	...EDITS,
];

export async function send(
	resolved: string,
	id: keyof typeof routes,
	args: Loose,
) {
	const { baseUrl, key } = JSON.parse(resolved);
	const target = {
		base: `${server(baseUrl)}/api/v1`,
		headers: { 'X-API-KEY': key },
		secrets: [key],
	};
	const call = (
		name: keyof typeof routes,
		sent: Loose,
		look?: (bytes: Buffer) => Promise<void>,
	) => {
		const route: Route = routes[name];
		return run(id, route, target, prepare(name, sent), problem, settle, look);
	};
	if (LOOKS.includes(id))
		// Loaded once, so that the file that is looked at is the one that is changed.
		args = {
			...args,
			// The input schema for this field is FileInputSchema.
			file: (
				await resolveFileInput(args.file as FileInput, {
					maxBytes: 100 * 1024 * 1024,
					httpsOnly: true,
				})
			).file,
		};
	if (id === 'forms.fill')
		args = {
			...args,
			values: fits(
				id,
				args.values,
				await call('forms.list', { file: args.file }),
			),
		};
	if (id === 'security.redactAreas')
		bare(id, args, await call('pdfs.getDetails', { file: args.file }));
	if (id === 'pdfs.addComments' || id === 'forms.addFields') {
		// The server drops a note for a page that is not there, and moves a field to the last page.
		const { pageCount } = Object(
			await call('pdfs.getBasicInfo', { file: args.file }),
		);
		const items = [args.comments ?? args.fields].flat();
		if (!items.every((item) => Object(item).pageIndex < pageCount))
			throw nothing(
				id,
				'the PDF does not have all of these pages, so nothing was added. pageIndex counts from 0',
			);
	}
	if (id === 'pdfs.recognizeText' && Array.isArray(args.languages)) {
		// The server leaves out a language it does not have, without a word.
		const { installed } = Object(await call('server.listOcrLanguages', {}));
		if (
			!Array.isArray(installed) ||
			!args.languages.every((name) => installed.includes(name))
		)
			throw nothing(
				id,
				'the server cannot read all of these languages, so nothing was done. server.listOcrLanguages gives the ones it can',
			);
	}
	if (!EDITS.includes(id)) return call(id, args);
	// The input schema of forms.listPositions takes the file as any other.
	const fields = (file: unknown) => call('forms.listPositions', { file });
	const before = await fields(args.file);
	// Looked at before the host can put a large file away and give only its id.
	return call(id, args, async (bytes) =>
		edited(
			id,
			args,
			before,
			await fields(new File([new Uint8Array(bytes)], 'new.pdf')),
		),
	);
}

/**
 * The server leaves out an area on a page that is not there. Comments, form fields and links
 * lie on top of a page, so they would stay readable over the black.
 */
// The input schema holds lists of pages and areas; the details have passed no schema.
function bare(id: string, args: Loose, details: unknown) {
	const pages = Object(Object(details).PerPageInfo);
	const count = Object(Object(details).BasicInfo)['Number of pages'];
	const { areas = [], wipePages = [], imagesOnPages = [] } = args;
	const touched = [
		...[areas].flat().map((area) => Object(area).pageIndex + 1),
		...[wipePages, imagesOnPages].flat(),
	];
	if (!touched.every((page) => page <= count))
		throw nothing(
			id,
			'the PDF does not have all of these pages, so nothing was blacked out. pageIndex counts from 0',
		);
	for (const page of touched) {
		const on = Object(
			Object(pages[`Page ${page}`]).Annotations,
		).AnnotationsCount;
		if (typeof on !== 'number')
			throw nothing(
				id,
				`page ${page} could not be read, so nothing was blacked out`,
			);
		if (on > 0)
			throw nothing(
				id,
				`page ${page} has comments, form fields or links, which would stay readable, so nothing was blacked out. Make images of the pages with pdfs.flattenToImages first and use that file, or take whole pages out with pages.remove`,
			);
	}
}

/** The server skips a field or choice it does not know and still gives a file. */
// The input schema holds values by name; the list of fields has passed no schema.
function fits(id: string, values: unknown, form: unknown) {
	const list = Object(form).fields;
	if (!Array.isArray(list)) throw nothing(id, 'the form could not be read');
	const fields = new Map(
		list.map((field) => [Object(field).name, Object(field)]),
	);
	const entries = Object.entries(Object(values));
	// A value is a text, a number or a list, by the kind of its field, and is checked against that below.
	const filled = new Map<string, unknown>(entries);
	for (const [index, [name, value]] of entries.entries()) {
		// The name of a field can say something about a person, so it is counted and not repeated.
		const refuse = (why: string) =>
			nothing(
				id,
				`${why} (number ${index + 1} in values). Nothing was filled in`,
			);
		const field = fields.get(name);
		if (!field) throw refuse('the form has no field with this name');
		if (['signature', 'button'].includes(field.type))
			throw refuse('this field cannot be filled in');
		if ((field.type === 'checkbox') !== (typeof value === 'boolean'))
			throw refuse('a checkbox takes true or false, and other fields do not');
		// The server passes over an empty text here, and PDF has this word for no choice.
		if (field.type === 'radio' && value === '') filled.set(name, 'Off');
		const choices = [value].flat();
		if (Array.isArray(value) && field.multiSelect !== true)
			throw refuse('this field takes one value');
		if (
			['combobox', 'listbox', 'radio'].includes(field.type) &&
			value !== '' &&
			!choices.every((choice) => field.options?.includes?.(String(choice)))
		)
			throw refuse('this is not one of the choices of the field');
		// Several choices go as one text with commas.
		if (
			field.multiSelect === true &&
			choices.some((choice) => String(choice).includes(','))
		)
			throw refuse('a choice with a comma cannot be picked in this field');
	}
	return Object.fromEntries(filled);
}

const PLACES = [
	'top-left',
	'top',
	'top-right',
	'left',
	'center',
	'right',
	'bottom-left',
	'bottom',
	'bottom-right',
];
/** The server wants colors here as one number. */
// Arguments are looked up by name in the helpers from here on. The input schema has checked each, and it can be left out.
const color = (value: unknown) =>
	value === undefined ? undefined : Number.parseInt(String(value).slice(1), 16);
// Any argument that goes out as JSON.
const json = (value: unknown) =>
	value === undefined ? undefined : JSON.stringify(value);
// One of the names the input schema allows, or left out.
const place = (value: unknown) =>
	value === undefined ? undefined : PLACES.indexOf(String(value)) + 1;
// A date the input schema has checked, or left out.
const date = (value: unknown) =>
	value === undefined
		? undefined
		: String(value).replaceAll('-', '/').replace('T', ' ');
// A list of texts the input schema has checked, or left out.
const lines = (value: unknown) =>
	Array.isArray(value) ? value.join('\n') : undefined;

/** Most tools call the PDF fileInput; those for forms call it file. */
function prepare(id: keyof typeof routes, args: Loose): Loose {
	const { file, files, ...rest } = named(id, args);
	const route: Route = routes[id];
	const [part] = route.files ?? [];
	return part && (file !== undefined || files !== undefined)
		? { [part]: file ?? files, ...rest }
		: rest;
}

function named(id: string, args: Loose): Loose {
	switch (id) {
		case 'pdfs.updateMetadata': {
			const { custom, creationDate, modificationDate, ...rest } = args;
			return {
				...rest,
				creationDate: date(creationDate),
				modificationDate: date(modificationDate),
				allRequestParams: json(custom),
				// Without this, everything left out would be removed.
				keepOmitted: true,
			};
		}
		case 'pdfs.clearMetadata':
			return { ...args, deleteAll: true };
		case 'pdfs.setBookmarks': {
			const { bookmarks, ...rest } = args;
			return { ...rest, bookmarkData: json(bookmarks) };
		}
		case 'pdfs.compress': {
			const { level, targetSize, ...rest } = args;
			return { ...rest, optimizeLevel: level, expectedOutputSize: targetSize };
		}
		case 'pdfs.changeColors': {
			const { textColor, backgroundColor, ...rest } = args;
			return {
				...rest,
				textColor: color(textColor),
				backGroundColor: color(backgroundColor),
			};
		}
		case 'pdfs.addWatermark': {
			const { text, image, ...rest } = args;
			return {
				...rest,
				watermarkType: image === undefined ? 'text' : 'image',
				watermarkText: text,
				watermarkImage: image,
			};
		}
		case 'pdfs.addStamp': {
			const { text, qrCode, image, position, x, y, ...rest } = args;
			return {
				...rest,
				stampType:
					image !== undefined ? 'image' : qrCode !== undefined ? 'qr' : 'text',
				stampText: text ?? qrCode,
				stampImage: image,
				position: place(position),
				overrideX: x,
				overrideY: y,
			};
		}
		case 'pdfs.addImage': {
			const { image, ...rest } = args;
			return { ...rest, imageFile: image };
		}
		case 'pdfs.addComments': {
			const { comments, ...rest } = args;
			return {
				...rest,
				comments: json(
					Array.isArray(comments)
						? comments.map((comment) => ({
								x: 72,
								y: 720,
								width: 20,
								height: 20,
								...comment,
							}))
						: undefined,
				),
			};
		}
		case 'pdfs.flattenToImages':
			return { ...args, flattenOnlyForms: false };
		case 'forms.flatten':
			return { ...args, flattenOnlyForms: true };
		case 'pages.merge':
			return { ...args, sortType: 'orderProvided' };
		case 'pages.splitEvenly': {
			const { pagesPerFile, parts, ...rest } = args;
			return {
				...rest,
				splitType: parts === undefined ? 1 : 2,
				splitValue: parts ?? pagesPerFile,
			};
		}
		case 'pages.splitBySize': {
			const { maxSize, ...rest } = args;
			return { ...rest, splitType: 0, splitValue: maxSize };
		}
		case 'pages.reorder': {
			const { order, copies, ...rest } = args;
			return { ...rest, customMode: order, pageNumbers: copies };
		}
		case 'pages.rotateSome': {
			const { pages, ...rest } = args;
			return { ...rest, pageRotations: json(pages) };
		}
		case 'pages.straighten':
			return { ...args, dryRun: false };
		case 'pages.checkRotation':
			return { ...args, dryRun: true };
		case 'pages.combineOnSheet':
			return { ...args, mode: args.rows === undefined ? 'DEFAULT' : 'CUSTOM' };
		case 'pages.makeBooklet':
			return args.gutterSize === undefined
				? args
				: { ...args, addGutter: true };
		case 'pages.overlay': {
			const { overlays, position, ...rest } = args;
			return {
				...rest,
				overlayFiles: overlays,
				overlayPosition: position === 'front' ? 0 : 1,
			};
		}
		case 'pages.addNumbers': {
			const { pageNumbers, position, ...rest } = args;
			return { ...rest, pagesToNumber: pageNumbers, position: place(position) };
		}
		case 'forms.fill': {
			const { values, ...rest } = args;
			return {
				...rest,
				data: JSON.stringify(values, (_, value) =>
					Array.isArray(value) ? value.join(',') : value,
				),
			};
		}
		case 'forms.addFields':
			return { ...args, fields: json(args.fields) };
		case 'forms.changeFields': {
			const { changes, ...rest } = args;
			return { ...rest, updates: json(changes) };
		}
		case 'forms.removeFields':
			return { ...args, names: json(args.names) };
		case 'security.addPassword': {
			const { currentPassword, ...rest } = args;
			// The server refuses limits it cannot hold only when this is there.
			return { ...rest, sourcePassword: currentPassword ?? '' };
		}
		case 'security.redactText': {
			const { words, ...rest } = args;
			return { ...rest, listOfText: lines(words) };
		}
		case 'security.redactAreas': {
			const {
				areas,
				imagesOnPages,
				color: bars,
				convertToImage,
				...rest
			} = args;
			return {
				...rest,
				imageBoxes: json(areas),
				redactImagePages: imagesOnPages,
				// The server only paints over areas and images, and leaves the text below in the file.
				style: json({
					color: bars,
					convertToImage:
						convertToImage === true ||
						areas !== undefined ||
						imagesOnPages !== undefined,
				}),
			};
		}
		case 'security.sign':
			return { ...args, showLogo: args.showWatermark ?? false };
		case 'convert.toAccessiblePdf':
			return {
				...args,
				altText:
					args.altText === undefined
						? undefined
						: lines(
								Object.entries(Object(args.altText)).map(
									([name, text]) => `${name}=${text}`,
								),
							),
			};
	}
	return args;
}
