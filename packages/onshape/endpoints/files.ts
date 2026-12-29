import type { CorsairEndpoint } from 'corsair/core';
import {
	FileInputSchema,
	FileOutputSchema,
	resolveFileInput,
	toFileOutput,
} from 'corsair/http';
import { z } from 'zod';
import type { Unchecked } from '../client';
import { send, withRenewal } from '../client';
import type { OnshapeContext } from '../index';
import type { Route } from './routes';
import {
	config,
	linked,
	modelId,
	onshapeId,
	segment,
	wvKind,
	wvmKind,
} from './types';

type Fields = Record<string, Unchecked>;
const MB = 1024 * 1024;
const text = z.string().min(1);
const positive = z.number().positive().optional();
const workspace = { did: onshapeId, wid: onshapeId };
const tab = { ...workspace, eid: onshapeId };
const model = {
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
};
const partOf = {
	...model,
	partid: modelId.describe('The ID of the part, such as JHD.'),
};
const view = { configuration: config, linkDocumentId: linked };
const partIds = text
	.optional()
	.describe('Only these parts, with commas between the IDs, such as JHK,JHD.');
const stl = {
	units: z
		.enum(['meter', 'centimeter', 'millimeter', 'inch', 'foot', 'yard'])
		.optional()
		.describe('An STL file does not say its unit. The default is inch.'),
	mode: z.enum(['text', 'binary']).optional().describe('The default is text.'),
	scale: positive.describe('The default is 1.'),
	grouping: z
		.boolean()
		.optional()
		.describe('false gives a zip with one file for each part.'),
	angleTolerance: positive.describe('In radians. Smaller is finer.'),
	chordTolerance: positive.describe('In meters. Smaller is finer.'),
	maxFacetWidth: positive.describe('In meters.'),
	minFacetWidth: positive.describe('In meters.'),
};
const gltf = {
	angleTolerance: stl.angleTolerance,
	chordTolerance: stl.chordTolerance,
	maxFacetWidth: stl.maxFacetWidth,
	outputFaceAppearances: z
		.boolean()
		.optional()
		.describe('true keeps the colors of single faces.'),
};
const parasolid = {
	version: z
		.string()
		.regex(/^\d+(\.\d+)?$/)
		.optional()
		.describe('The Parasolid version. 0, the default, is the latest.'),
};
const size = z
	.string()
	.regex(/^[1-9]\d{1,3}x[1-9]\d{1,3}$/)
	.describe('A size that the thumbnail has, such as 300x170.');

const PART = '/parts/d/{did}/{wvm}/{wvmid}/e/{eid}/partid/{partid}/';
const STUDIO = '/partstudios/d/{did}/{wvm}/{wvmid}/e/{eid}/';
const GLB = 'model/gltf-binary';
/** A file to read. The name is used when Onshape does not send one. */
const down = <S extends z.ZodRawShape>(
	path: string,
	description: string,
	fields: S,
	fallback: string,
	accept = '*/*',
) => ({
	path,
	description,
	fallback,
	accept,
	riskLevel: 'read' as const,
	input: z.strictObject(fields),
	output: FileOutputSchema,
});
const downloads = {
	'files.download': down(
		'/blobelements/d/{did}/w/{wid}/e/{eid}?contentDisposition=attachment',
		'Download the file of a file tab.',
		{ ...tab, linkDocumentId: linked },
		'{eid}',
	),
	'translations.download': down(
		'/documents/d/{did}/externaldata/{fid}',
		'Download the result of an export that is DONE.',
		{
			did: onshapeId,
			fid: segment.describe(
				'One of the resultExternalDataIds of translations.get.',
			),
		},
		'{fid}',
	),
	'comments.downloadAttachment': down(
		'/comments/{cid}/attachment/{fdid}.{ext}',
		'Download the attachment of a comment.',
		{
			cid: onshapeId,
			fdid: segment.describe('The file ID in the attachment of comments.get.'),
			ext: z
				.string()
				.regex(/^[A-Za-z0-9]{1,8}$/)
				.describe('Its ending, such as png.'),
		},
		'{fdid}.{ext}',
	),
	'thumbnails.download': down(
		'/thumbnails/d/{did}/{wv}/{wvid}/e/{eid}/s/{sz}',
		'Download the small picture of a tab.',
		{
			did: onshapeId,
			wv: wvKind,
			wvid: onshapeId,
			eid: onshapeId,
			sz: size,
			linkDocumentId: linked,
		},
		'{eid}.png',
	),
	'thumbnails.downloadForDocument': down(
		'/thumbnails/d/{did}/w/{wid}/s/{sz}',
		'Download the small picture of a document.',
		{ ...workspace, sz: size },
		'{did}.png',
	),
	'parts.downloadStl': down(
		PART + 'stl',
		'Download a part as STL.',
		{ ...partOf, ...stl, ...view },
		'{partid}.stl',
	),
	'parts.downloadGltf': down(
		PART + 'gltf',
		'Download a part as binary glTF.',
		{ ...partOf, ...gltf, ...view },
		'{partid}.glb',
		GLB,
	),
	'parts.downloadParasolid': down(
		PART + 'parasolid',
		'Download a part as Parasolid.',
		{ ...partOf, ...parasolid, ...view },
		'{partid}.x_t',
	),
	'partStudios.downloadStl': down(
		STUDIO + 'stl',
		'Download all parts of a Part Studio as STL.',
		{ ...model, partIds, ...stl, ...view },
		'{eid}.stl',
	),
	'partStudios.downloadGltf': down(
		STUDIO + 'gltf',
		'Download all parts of a Part Studio as binary glTF.',
		{ ...model, ...gltf, ...view },
		'{eid}.glb',
		GLB,
	),
	'partStudios.downloadParasolid': down(
		STUDIO + 'parasolid',
		'Download all parts of a Part Studio as Parasolid.',
		{ ...model, partIds, ...parasolid, ...view },
		'{eid}.x_t',
	),
};

const id = z.string().min(1);
const tabReply = z.looseObject({
	id: id.describe('The ID of the tab.'),
	name: z.string().nullish(),
	translationId: z.string().nullish(),
});
const importReply = z.looseObject({
	id: id.describe('For translations.get.'),
	requestState: z.string().nullish().describe('ACTIVE, DONE or FAILED.'),
	resultElementIds: z.array(z.string()).nullish(),
	failureReason: z.string().nullish(),
});
const uploads = {
	'files.upload': {
		path: '/blobelements/d/{did}/w/{wid}',
		description:
			'Upload any file of up to 100 MB as a tab of a document, as it is. To make parts from a CAD file use translations.import.',
		riskLevel: 'write' as const,
		input: z.strictObject({
			...workspace,
			file: FileInputSchema,
			locationElementId: onshapeId
				.optional()
				.describe('Put it after this tab.'),
		}),
		output: tabReply,
		fixed: { storeInDocument: 'true', translate: 'false' },
	},
	'files.replace': {
		path: '/blobelements/d/{did}/w/{wid}/e/{eid}',
		description:
			'Replace the file of a file tab. What uses the tab gets the new file.',
		riskLevel: 'destructive' as const,
		input: z.strictObject({ ...tab, file: FileInputSchema }),
		output: tabReply,
		fixed: { storeInDocument: 'true', translate: 'false' },
	},
	'translations.import': {
		path: '/translations/d/{did}/w/{wid}',
		description:
			'Import a CAD file of up to 100 MB, such as STEP or SOLIDWORKS, and make parts and assemblies from it. It runs for a while: follow it with translations.get.',
		riskLevel: 'write' as const,
		input: z.strictObject({
			...workspace,
			file: FileInputSchema,
			formatName: text
				.optional()
				.describe(
					'The format of the file, when its ending does not say it. See translations.listFormats.',
				),
			storeInDocument: z
				.boolean()
				.optional()
				.describe('true also keeps the file itself as a tab.'),
			flattenAssemblies: z
				.boolean()
				.optional()
				.describe('true makes one Part Studio of an assembly.'),
			yAxisIsUp: z
				.boolean()
				.optional()
				.describe('true for a file in which Y points up.'),
			allowFaultyParts: z
				.boolean()
				.optional()
				.describe('true also takes parts with faults.'),
			joinAdjacentSurfaces: z.boolean().optional(),
			importAppearances: z
				.boolean()
				.optional()
				.describe('true keeps the colors.'),
			importMaterialDensity: z.boolean().optional(),
			createComposite: z
				.boolean()
				.optional()
				.describe('true puts all parts in one composite part.'),
			unit: text
				.optional()
				.describe('For a mesh, which has no unit of its own.'),
		}),
		output: importReply,
		fixed: {},
		fault: {
			field: 'requestState',
			is: 'FAILED',
			say: 'The import failed. translations.get with the ID {id} has the reason in failureReason',
		},
	},
	'comments.attachImage': {
		path: '/comments/{cid}/attachment',
		description: 'Attach a JPEG, PNG or GIF to a comment.',
		riskLevel: 'write' as const,
		input: z.strictObject({ cid: onshapeId, file: FileInputSchema }),
		output: z.looseObject({ id }),
		fixed: {},
	},
	'materials.replaceLibrary': {
		path: '/materials/libraries/d/{did}/w/{wid}/e/{eid}/csv',
		description: 'Replace a material library with the materials in a CSV file.',
		riskLevel: 'destructive' as const,
		input: z.strictObject({ ...tab, file: FileInputSchema }),
		// The reference gives no shape for this reply, only that it worked.
		output: z.looseObject({}).nullable(),
		fixed: {},
	},
};
type Down = keyof typeof downloads;
type Up = keyof typeof uploads;
const all = { ...downloads, ...uploads };

const pick = <T>(value: (entry: (typeof all)[Down | Up]) => T) =>
	Object.fromEntries(
		Object.entries(all).map(([name, entry]) => [name, value(entry)]),
	);
// Both are built from the lists above, so every name is there. fromEntries only knows strings.
export const fileMeta = pick(({ description, riskLevel }) => ({
	description,
	riskLevel,
})) as { [K in Down | Up]: Pick<(typeof all)[K], 'description' | 'riskLevel'> };
export const fileSchemas = pick(({ input, output }) => ({ input, output })) as {
	[K in Down | Up]: Pick<(typeof all)[K], 'input' | 'output'>;
};

function check(name: Down | Up, args: Unchecked): Fields {
	const parsed = all[name].input.safeParse(args);
	if (parsed.success) return parsed.data;
	const issue = parsed.error.issues[0];
	throw new Error(
		'Invalid Onshape ' +
			name +
			' input at ' +
			(issue?.path.map(String).join('.') || 'request') +
			'.' +
			(issue?.code === 'custom' ? ' ' + issue.message + '.' : ''),
	);
}
const routeOf = (
	name: Down | Up,
	method: 'GET' | 'POST',
	query: string[],
): Route => ({
	method,
	path: all[name].path,
	query,
	riskLevel: all[name].riskLevel,
	description: '',
});

const download =
	<K extends Down>(
		name: K,
	): CorsairEndpoint<
		OnshapeContext,
		z.input<(typeof downloads)[K]['input']>,
		z.output<typeof FileOutputSchema>
	> =>
	async (ctx, args) => {
		const fields = check(name, args);
		const { path, accept, fallback } = downloads[name];
		const route: Route = {
			...routeOf(
				name,
				'GET',
				Object.keys(fields).filter((f) => !path.includes('{' + f + '}')),
			),
			accept,
			binary: true,
		};
		const found = z
			.object({
				base64: z.string(),
				contentType: z.string(),
				filename: z.string().optional(),
			})
			.parse(
				await withRenewal(ctx, 'read', (key) => send(key, name, fields, route)),
			);
		const bytes = Buffer.from(found.base64, 'base64');
		const named = fallback.replace(/\{(\w+)\}/g, (_, f: string) =>
			// The ID of a part can hold a slash.
			String(fields[f]).replace(/[^\w.-]/g, '_'),
		);
		return FileOutputSchema.parse(
			toFileOutput(bytes, found.contentType, {
				// Without a limit of its own, the core keeps files over 700,000 bytes back.
				maxBytes: 100 * MB,
				filename:
					found.filename ??
					// Several parts come as a zip, also under the address of one STL file.
					(bytes.subarray(0, 4).toString('latin1') === 'PK\x03\x04'
						? named + '.zip'
						: named),
			}),
		);
	};

const upload =
	<K extends Up>(
		name: K,
		maxBytes = 100 * MB,
		type?: RegExp,
	): CorsairEndpoint<
		OnshapeContext,
		z.input<(typeof uploads)[K]['input']>,
		z.output<(typeof uploads)[K]['output']>
	> =>
	async (ctx, args) => {
		const { file: source, ...fields } = check(name, args);
		const upload: (typeof uploads)[Up] & { fault?: Route['fault'] } =
			uploads[name];
		const { path, riskLevel, fixed, output, fault } = upload;
		const { file, filename, contentType } = await resolveFileInput(
			// The input schema checked it.
			FileInputSchema.parse(source),
			{ maxBytes, httpsOnly: true },
		);
		if (type && !type.test(contentType))
			throw new Error(
				'Onshape ' + name + ' sent nothing: the file has another type.',
			);
		const reply = await withRenewal(ctx, riskLevel, (key) => {
			// A form can be read once, so each try gets its own.
			const body = new FormData();
			for (const [field, value] of Object.entries({ ...fixed, ...fields }))
				if (!path.includes('{' + field + '}') && value !== undefined)
					body.append(field, String(value));
			body.append('file', file, filename);
			const route = { ...routeOf(name, 'POST', []), tells: ['id'], fault };
			return send(
				key,
				name,
				{ ...fields, body },
				name === 'materials.replaceLibrary' ? routeOf(name, 'POST', []) : route,
			);
		});
		const checked = output.safeParse(reply);
		if (!checked.success)
			throw new Error(
				'Onshape accepted ' +
					name +
					', but its reply was unexpected. Check the outcome before retrying.',
			);
		// The schema chosen by this name checked the value. Indexing by it widened the type.
		return checked.data as z.output<(typeof uploads)[K]['output']>;
	};

export const downloadFile = download('files.download');
export const downloadTranslation = download('translations.download');
export const downloadAttachment = download('comments.downloadAttachment');
export const downloadThumbnail = download('thumbnails.download');
export const downloadDocumentThumbnail = download(
	'thumbnails.downloadForDocument',
);
export const downloadPartStl = download('parts.downloadStl');
export const downloadPartGltf = download('parts.downloadGltf');
export const downloadPartParasolid = download('parts.downloadParasolid');
export const downloadStudioStl = download('partStudios.downloadStl');
export const downloadStudioGltf = download('partStudios.downloadGltf');
export const downloadStudioParasolid = download(
	'partStudios.downloadParasolid',
);
export const uploadFile = upload('files.upload');
export const replaceFile = upload('files.replace');
export const importFile = upload('translations.import');
export const attachImage = upload(
	'comments.attachImage',
	20 * MB,
	/^image\/(jpeg|png|gif)$/,
);
export const replaceMaterials = upload('materials.replaceLibrary', 20 * MB);
