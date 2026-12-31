import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse } from 'corsair/http';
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

/** Convex's limit for one part, and for a file sent in one request. */
const PART_MAX_BYTES = 64 * 1024 * 1024;

/**
 * The most a backup may weigh to come back in the reply, when no host keeps
 * files. Base64 adds a third, and a string can't pass 512 MB.
 */
const BACKUP_MAX_BYTES = 256 * 1024 * 1024;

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
				'The file, up to 64 MB. Leave it out to send it with imports.uploadPart',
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
		description: 'Download a completed backup as a zip file',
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
		const resolved = await resolveFileInput(file, {
			maxBytes: PART_MAX_BYTES,
			fallbackName: 'import',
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
	const { file: bytes } = await resolveFileInput(file, {
		maxBytes: PART_MAX_BYTES,
		fallbackName: 'part',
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
