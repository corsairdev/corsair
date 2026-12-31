import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse, FileInput } from 'corsair/http';
import {
	FileInputSchema,
	FileOutputSchema,
	resolveFileInput,
	toFileOutput,
} from 'corsair/http';
import { z } from 'zod';
import { ConvexAPIError, makeConvexRequest } from '../client';
import type { RouteEndpoint } from './route';
import {
	checkReply,
	deploymentTarget,
	parseInput,
	route,
	SLOW_CALL_TIMEOUT_MS,
} from './route';
import {
	DeploymentScopedLocationSchema,
	EmptyResponseSchema,
	SafePathSegmentSchema,
} from './types';

/** Convex's limit for one part of a file. */
const PART_MAX_BYTES = 64 * 1024 * 1024;

/**
 * The same limit holds for a whole request, and the form around a file needs a
 * little of it.
 */
const FORM_FILE_MAX_BYTES = PART_MAX_BYTES - 64 * 1024;

/** The most a backup may weigh to be read into memory and returned. */
const BACKUP_MAX_BYTES = 100 * 1024 * 1024;

/** Calls that carry a file, which the shared handler in route.ts does not send. */
export const fileRoutes = {
	'imports.create': route({
		api: 'deployment',
		method: 'POST',
		path: '/imports',
		riskLevel: 'write',
		description:
			'Start an import into a deployment, with the file in this call or in parts after it. Nothing changes until imports.confirm',
		input: z.strictObject({
			...DeploymentScopedLocationSchema,
			format: z.enum(['csv', 'jsonLines', 'zip']),
			mode: z
				.enum(['append', 'replace', 'replaceAll', 'requireEmpty'])
				.optional()
				.describe(
					'What to do with data that is already there. requireEmpty, the default, stops when a table has documents',
				),
			tableName: z
				.string()
				.optional()
				.describe('The table to import into. Leave it out for a zip'),
			componentPath: z
				.string()
				.optional()
				.describe('The component to import into. The app itself by default'),
			file: FileInputSchema.optional().describe(
				'The file, up to 63 MB. Leave it out to send it, or a bigger one, with imports.uploadPart',
			),
		}),
		output: z.looseObject({ importId: z.string() }),
	}),
	'imports.uploadPart': route({
		api: 'deployment',
		method: 'PUT',
		path: '/imports/{id}/parts/{number}',
		riskLevel: 'write',
		description:
			'Send one part of an import file. Every part but the last is 5 to 64 MB',
		input: z.strictObject({
			...DeploymentScopedLocationSchema,
			id: SafePathSegmentSchema.describe('The importId from imports.create'),
			number: z
				.number()
				.int()
				.min(1)
				.max(10_000)
				.describe('Where the part goes in the file, from 1'),
			file: FileInputSchema.describe('The part'),
		}),
		output: EmptyResponseSchema,
	}),
	'backups.download': route({
		api: 'deployment',
		method: 'GET',
		path: '/backups/{id}/download',
		riskLevel: 'read',
		description: 'Download a completed backup of up to 100 MB as a zip file',
		input: z.strictObject({
			...DeploymentScopedLocationSchema,
			id: SafePathSegmentSchema.describe('The backup ID'),
		}),
		output: FileOutputSchema,
	}),
} as const;

type FileRoute<Id extends keyof typeof fileRoutes> = RouteEndpoint<
	(typeof fileRoutes)[Id]
>;

/** Reads the caller's file. A failure here means that Convex got nothing. */
async function readFile(
	file: FileInput,
	{
		bigger,
		...limits
	}: { maxBytes: number; fallbackName: string; bigger: string },
) {
	try {
		return await resolveFileInput(file, limits);
	} catch (error) {
		const reason = error instanceof Error ? error.message : 'unreadable';
		throw new ConvexAPIError(
			`The file could not be used: ${reason}${/larger than/.test(reason) ? ` ${bigger}` : ''}`,
		);
	}
}

const createImport: FileRoute<'imports.create'> = async (ctx, input) => {
	const { subdomain, deploymentUrl, deployKey, file, ...options } = parseInput(
		'imports.create',
		fileRoutes['imports.create'].input,
		input,
	);
	const { key, ...target } = await deploymentTarget(
		ctx,
		{ subdomain, deploymentUrl, deployKey },
		'deployment',
	);
	let body: object = options;
	if (file) {
		const resolved = await readFile(file, {
			maxBytes: FORM_FILE_MAX_BYTES,
			fallbackName: 'import',
			bigger: 'Send a bigger one in parts with imports.uploadPart',
		});
		const form = new FormData();
		for (const [name, value] of Object.entries(options))
			if (value !== undefined) form.append(name, value);
		// Convex reads the options before the file.
		form.append('file', resolved.file, resolved.filename);
		body = form;
	}
	// `unknown` because Convex sent it: checkReply decides if it can be used.
	const answer = await makeConvexRequest<unknown>('/imports', key, {
		...target,
		method: 'POST',
		body,
		timeoutMs: SLOW_CALL_TIMEOUT_MS,
	});
	const reply = checkReply(
		'imports.create',
		fileRoutes['imports.create'],
		answer,
	);
	await logEventFromContext(
		ctx,
		'convex.imports.create',
		{ format: options.format, mode: options.mode },
		'completed',
	);
	return reply;
};

const uploadPart: FileRoute<'imports.uploadPart'> = async (ctx, input) => {
	const { id, number, file, ...where } = parseInput(
		'imports.uploadPart',
		fileRoutes['imports.uploadPart'].input,
		input,
	);
	const { key, ...target } = await deploymentTarget(ctx, where, 'deployment');
	const { file: bytes } = await readFile(file, {
		maxBytes: PART_MAX_BYTES,
		fallbackName: 'part',
		bigger: 'Split it into smaller parts',
	});
	await makeConvexRequest('/imports/{id}/parts/{number}', key, {
		...target,
		method: 'PUT',
		path: { id, number: String(number) },
		body: new Blob([bytes], { type: 'application/octet-stream' }),
		timeoutMs: SLOW_CALL_TIMEOUT_MS,
	});
	await logEventFromContext(
		ctx,
		'convex.imports.uploadPart',
		{ id, number },
		'completed',
	);
	return { success: true };
};

const downloadBackup: FileRoute<'backups.download'> = async (ctx, input) => {
	const { id, ...where } = parseInput(
		'backups.download',
		fileRoutes['backups.download'].input,
		input,
	);
	const { key, ...target } = await deploymentTarget(ctx, where, 'deployment');
	// The size comes first: a download is read into memory whole. Convex gives
	// one only for a completed backup.
	const { state, sizeBytes } = await makeConvexRequest<{
		state: string;
		sizeBytes?: number;
	}>('/backups/{id}', key, { ...target, path: { id } });
	if (typeof sizeBytes !== 'number')
		throw new ConvexAPIError(
			`This backup can't be downloaded: its state is ${state}, not complete`,
		);
	if (sizeBytes > BACKUP_MAX_BYTES)
		throw new ConvexAPIError(
			`This backup is ${Math.ceil(sizeBytes / 1024 / 1024)} MB, and this call returns up to 100 MB. Download it in the Convex dashboard`,
		);
	const reply = await makeConvexRequest<BinaryResponse>(
		'/backups/{id}/download',
		key,
		{
			...target,
			path: { id },
			responseType: 'binary',
			timeoutMs: SLOW_CALL_TIMEOUT_MS,
		},
	);
	if (!reply.bytes.byteLength)
		throw new ConvexAPIError('Convex sent an empty backup file', 502);
	await logEventFromContext(
		ctx,
		'convex.backups.download',
		{ id },
		'completed',
	);
	return toFileOutput(reply.bytes, 'application/zip', {
		filename: `convex-backup-${id}.zip`,
		maxBytes: BACKUP_MAX_BYTES,
	});
};

export const FileEndpoints = {
	'imports.create': createImport,
	'imports.uploadPart': uploadPart,
	'backups.download': downloadBackup,
} as const;
