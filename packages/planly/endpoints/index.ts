import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { PlanlyContext } from '..';
import {
	assertConfirmed,
	planlyHttpsUrl,
	planlyId,
	planlyIds,
	planlyName,
	planlyPageSize,
	planlyRequest,
	projectCredits,
	projectIdName,
	projectMediaId,
	projectPage,
	projectTeam,
	projectTeamId,
	projectTexts,
	projectUsers,
} from '../client';
import {
	CompleteInput,
	CreditsInput,
	CreditsOutput,
	EmptyInput,
	IdInput,
	IdsInput,
	ImportInput,
	ItemsOutput,
	MediaOutput,
	NameInput,
	OkOutput,
	PageInput,
	PageOutput,
	RenameInput,
	StartInput,
	TeamIdInput,
	TeamIdOutput,
	TeamOutput,
	TextsOutput,
	UsersOutput,
} from './types';

type Endpoint<I extends z.ZodType, O extends z.ZodType> = CorsairEndpoint<
	PlanlyContext,
	z.input<I>,
	z.output<O>
>;

const MIME = /^[a-z0-9.+-]+\/[a-z0-9.+-]+$/;
const FILE = /^[^/\\]{1,120}$/;

function pageBody(
	teamId: string,
	pageSize: number | undefined,
	cursor: string | undefined,
) {
	const size = planlyPageSize(pageSize);
	const next = cursor?.trim();
	if (cursor !== undefined && (!next || next.length > 1000)) {
		throw new Error('cursor is invalid');
	}
	const pagination = {
		...(next ? { cursor: next } : {}),
		...(size === undefined ? {} : { pageSize: size }),
	};
	return Object.keys(pagination).length ? { teamId, pagination } : { teamId };
}

const credits: Endpoint<typeof CreditsInput, typeof CreditsOutput> = async (
	ctx,
	raw,
) => {
	const input = CreditsInput.parse(raw);
	const body = await planlyRequest<unknown>({
		method: 'GET',
		path: '/api/v2/ai/credits',
		query: { teamId: planlyId(input.team_id, 'team_id') },
		key: ctx.key,
	});
	return CreditsOutput.parse(projectCredits(body));
};

const complete: Endpoint<typeof CompleteInput, typeof TextsOutput> = async (
	ctx,
	raw,
) => {
	const input = CompleteInput.parse(raw);
	const prompt = input.prompt.trim();
	if (!prompt || prompt.length > 2000) throw new Error('prompt is invalid');
	if (!Number.isInteger(input.n) || input.n < 1 || input.n > 5) {
		throw new Error('n is invalid');
	}
	const body = await planlyRequest<unknown>({
		method: 'POST',
		path: '/api/v2/ai/complete',
		key: ctx.key,
		body: {
			teamId: planlyId(input.team_id, 'team_id'),
			prompt,
			n: input.n,
		},
	});
	return TextsOutput.parse(projectTexts(body));
};

const channels: Endpoint<typeof TeamIdInput, typeof ItemsOutput> = async (
	ctx,
	raw,
) => {
	const input = TeamIdInput.parse(raw);
	const body = await planlyRequest<unknown>({
		method: 'POST',
		path: '/api/v2/channels/list',
		key: ctx.key,
		body: { team_id: planlyId(input.team_id, 'team_id') },
	});
	return ItemsOutput.parse(
		projectIdName(body, (row) => ({
			...(typeof row.name === 'string' ? { name: row.name } : {}),
			...(typeof row.social_network === 'string'
				? { network: row.social_network }
				: {}),
		})),
	);
};

const start: Endpoint<typeof StartInput, typeof MediaOutput> = async (
	ctx,
	raw,
) => {
	const input = StartInput.parse(raw);
	const contentType = input.content_type?.trim().toLowerCase();
	const fileName = input.file_name?.trim();
	if (
		!Number.isInteger(input.content_length) ||
		input.content_length < 1 ||
		input.content_length > 10_737_418_240
	) {
		throw new Error('content_length is invalid');
	}
	if (contentType && !MIME.test(contentType)) {
		throw new Error('content_type is invalid');
	}
	if (fileName && !FILE.test(fileName)) throw new Error('file_name is invalid');
	if (!contentType && !fileName) throw new Error('content_type is invalid');
	const body = await planlyRequest<unknown>({
		method: 'POST',
		path: '/api/v2/media/start-upload',
		key: ctx.key,
		body: {
			teamId: planlyId(input.team_id, 'team_id'),
			contentLength: input.content_length,
			...(contentType ? { contentType } : {}),
			...(fileName ? { fileName } : {}),
		},
	});
	return MediaOutput.parse(projectMediaId(body));
};

const importMedia: Endpoint<typeof ImportInput, typeof MediaOutput> = async (
	ctx,
	raw,
) => {
	const input = ImportInput.parse(raw);
	const body = await planlyRequest<unknown>({
		method: 'POST',
		path: '/api/v2/media/import-from-url',
		key: ctx.key,
		body: {
			teamId: planlyId(input.team_id, 'team_id'),
			url: planlyHttpsUrl(input.url),
		},
	});
	return MediaOutput.parse(projectMediaId(body));
};

async function paged(
	ctx: PlanlyContext,
	raw: unknown,
	path: string,
	extra?: (row: Record<string, unknown>) => Record<string, unknown>,
) {
	const input = PageInput.parse(raw);
	const body = await planlyRequest<unknown>({
		method: 'POST',
		path,
		key: ctx.key,
		body: pageBody(
			planlyId(input.team_id, 'team_id'),
			input.page_size,
			input.cursor,
		),
	});
	return PageOutput.parse(projectPage(body, extra));
}

const mediaList: Endpoint<typeof PageInput, typeof PageOutput> = (ctx, raw) =>
	paged(ctx, raw, '/api/v2/media/list', (row) =>
		typeof row.mimeType === 'string' ? { mime_type: row.mimeType } : {},
	);

const removeMedia: Endpoint<typeof IdsInput, typeof OkOutput> = async (
	ctx,
	raw,
) => {
	const input = IdsInput.parse(raw);
	const body = await planlyRequest<unknown>({
		method: 'POST',
		path: '/api/v2/media/delete',
		key: ctx.key,
		body: { ids: planlyIds(input.ids) },
	});
	assertConfirmed(body);
	return OkOutput.parse({ ok: true });
};

const groups: Endpoint<typeof PageInput, typeof PageOutput> = (ctx, raw) =>
	paged(ctx, raw, '/api/v2/schedule-groups/list');

const schedules: Endpoint<typeof PageInput, typeof PageOutput> = (ctx, raw) =>
	paged(ctx, raw, '/api/v2/schedules/list', (row) => ({
		...(typeof row.status === 'number' ? { status: row.status } : {}),
	}));

const createTeam: Endpoint<typeof NameInput, typeof TeamIdOutput> = async (
	ctx,
	raw,
) => {
	const input = NameInput.parse(raw);
	const body = await planlyRequest<unknown>({
		method: 'POST',
		path: '/api/v2/team/create',
		key: ctx.key,
		body: { name: planlyName(input.name) },
	});
	return TeamIdOutput.parse(projectTeamId(body));
};

const teams: Endpoint<typeof EmptyInput, typeof ItemsOutput> = async (
	ctx,
	raw,
) => {
	EmptyInput.parse(raw);
	const body = await planlyRequest<unknown>({
		method: 'POST',
		path: '/api/teams/list',
		key: ctx.key,
	});
	return ItemsOutput.parse(
		projectIdName(body, (row) => ({
			...(typeof row.name === 'string' ? { name: row.name } : {}),
			...(typeof row.role === 'number' ? { role: row.role } : {}),
		})),
	);
};

const team: Endpoint<typeof IdInput, typeof TeamOutput> = async (ctx, raw) => {
	const input = IdInput.parse(raw);
	const body = await planlyRequest<unknown>({
		method: 'POST',
		path: '/api/v2/team/get',
		key: ctx.key,
		body: { id: planlyId(input.id) },
	});
	return TeamOutput.parse(projectTeam(body));
};

const edit: Endpoint<typeof RenameInput, typeof OkOutput> = async (
	ctx,
	raw,
) => {
	const input = RenameInput.parse(raw);
	await planlyRequest({
		method: 'POST',
		path: '/api/v2/team/edit',
		key: ctx.key,
		body: {
			teamId: planlyId(input.team_id, 'team_id'),
			name: planlyName(input.name),
		},
	});
	return OkOutput.parse({ ok: true });
};

const removeTeam: Endpoint<typeof IdInput, typeof OkOutput> = async (
	ctx,
	raw,
) => {
	const input = IdInput.parse(raw);
	const body = await planlyRequest<unknown>({
		method: 'POST',
		path: '/api/v2/team/delete',
		query: { id: planlyId(input.id) },
		key: ctx.key,
	});
	assertConfirmed(body);
	return OkOutput.parse({ ok: true });
};

const users: Endpoint<typeof IdInput, typeof UsersOutput> = async (
	ctx,
	raw,
) => {
	const input = IdInput.parse(raw);
	const body = await planlyRequest<unknown>({
		method: 'POST',
		path: '/api/v2/team/users',
		key: ctx.key,
		body: { id: planlyId(input.id) },
	});
	return UsersOutput.parse(projectUsers(body));
};

export const planlyEndpointsNested = {
	credits: { get: credits },
	prompts: { complete },
	channels: { list: channels },
	media: {
		start,
		import: importMedia,
		list: mediaList,
		delete: removeMedia,
	},
	groups: { list: groups },
	schedules: { list: schedules },
	teams: {
		create: createTeam,
		list: teams,
		get: team,
		edit,
		delete: removeTeam,
		users,
	},
} as const;
