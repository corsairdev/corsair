import type { z } from 'zod';
import type { HeyPocketContext } from '..';
import { requestHeyPocket } from '../client';
import {
	additionalEndpoints,
	additionalMeta,
	additionalSchemas,
} from './additional';
import {
	HeyPocketEndpointInputSchemas as inputs,
	HeyPocketEndpointOutputSchemas as outputs,
} from './types';

async function listRecordings(
	ctx: HeyPocketContext,
	input: z.input<typeof inputs.listRecordings>,
) {
	const args = inputs.listRecordings.parse(input);
	return requestHeyPocket(
		ctx.key,
		{
			method: 'GET',
			url: '/public/recordings',
			query: {
				start_date: args.startDate,
				end_date: args.endDate,
				tag_ids: args.tagIds?.join(','),
				page: args.page,
				limit: args.limit,
			},
		},
		outputs.listRecordings,
	);
}

async function get(
	ctx: HeyPocketContext,
	input: z.input<typeof inputs.getRecording>,
) {
	const args = inputs.getRecording.parse(input);
	return requestHeyPocket(
		ctx.key,
		{
			method: 'GET',
			url: '/public/recordings/{id}',
			path: { id: args.id },
			query: {
				include_transcript: args.includeTranscript,
				include_summarizations: args.includeSummarizations,
				summarization_id: args.summarizationId,
			},
		},
		outputs.getRecording,
	);
}

async function listFolders(
	ctx: HeyPocketContext,
	input: z.input<typeof inputs.listFolders>,
) {
	inputs.listFolders.parse(input);
	return requestHeyPocket(
		ctx.key,
		{ method: 'GET', url: '/public/folders' },
		outputs.listFolders,
	);
}

export const endpoints = {
	...additionalEndpoints,
	recordings: { ...additionalEndpoints.recordings, list: listRecordings, get },
	folders: { list: listFolders },
} as const;

export const endpointSchemas = {
	...additionalSchemas,
	'recordings.list': {
		input: inputs.listRecordings,
		output: outputs.listRecordings,
	},
	'recordings.get': {
		input: inputs.getRecording,
		output: outputs.getRecording,
	},
	'folders.list': { input: inputs.listFolders, output: outputs.listFolders },
} as const;

export const endpointMeta = {
	...additionalMeta,
	'recordings.list': {
		riskLevel: 'read',
		description: 'List recordings by date or tags with page-based pagination.',
	},
	'recordings.get': {
		riskLevel: 'read',
		description:
			'Read a recording with optional transcript segments and summaries.',
	},
	'folders.list': {
		riskLevel: 'read',
		description: 'List the Pocket folder hierarchy and recording counts.',
	},
} as const;
