import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { PushbytechulusContext } from '..';
import { groupId, ok, pathKey, pushRequest } from '../client';
import { GroupInput, NoticeInput, OkOutput, TeamInput } from './types';

type Endpoint<I extends z.ZodType, O extends z.ZodType> = CorsairEndpoint<
	PushbytechulusContext,
	z.input<I>,
	z.output<O>
>;

function call<T>(
	ctx: PushbytechulusContext,
	args: Omit<Parameters<typeof pushRequest<T>>[0], 'key' | 'base'>,
): Promise<T> {
	return pushRequest<T>({
		...args,
		key: ctx.key,
		base: 'https://push.techulus.com',
	});
}

function notice(parsed: { title: string; body: string }) {
	return { title: parsed.title, body: parsed.body };
}

const send: Endpoint<typeof NoticeInput, typeof OkOutput> = async (
	ctx,
	raw,
) => {
	const parsed = NoticeInput.parse(raw);
	await call(ctx, {
		method: 'POST',
		path: '/api/v1/notify',
		body: notice(parsed),
	});
	return OkOutput.parse(ok());
};

const sendAsync: Endpoint<typeof NoticeInput, typeof OkOutput> = async (
	ctx,
	raw,
) => {
	const parsed = NoticeInput.parse(raw);
	await call(ctx, {
		method: 'POST',
		path: '/api/v1/notify-async',
		body: notice(parsed),
	});
	return OkOutput.parse(ok());
};

const sendToGroup: Endpoint<typeof GroupInput, typeof OkOutput> = async (
	ctx,
	raw,
) => {
	const parsed = GroupInput.parse(raw);
	await call(ctx, {
		method: 'POST',
		path: `/api/v1/notify/group/${groupId(parsed.group_id)}`,
		body: notice(parsed),
	});
	return OkOutput.parse(ok());
};

const webhook: Endpoint<typeof NoticeInput, typeof OkOutput> = async (
	ctx,
	raw,
) => {
	const parsed = NoticeInput.parse(raw);
	await call(ctx, {
		method: 'POST',
		path: `/api/v1/notify/${pathKey(ctx.key)}`,
		body: notice(parsed),
		header: false,
	});
	return OkOutput.parse(ok());
};

const invite: Endpoint<typeof TeamInput, typeof OkOutput> = async (
	ctx,
	raw,
) => {
	const parsed = TeamInput.parse(raw);
	await call(ctx, {
		method: 'POST',
		path: '/api/management/v1/teams/invite',
		body: { team: parsed.team, email: parsed.email },
	});
	return OkOutput.parse(ok());
};

const remove: Endpoint<typeof TeamInput, typeof OkOutput> = async (
	ctx,
	raw,
) => {
	const parsed = TeamInput.parse(raw);
	await call(ctx, {
		method: 'DELETE',
		path: '/api/management/v1/teams/invite',
		body: { team: parsed.team, email: parsed.email },
	});
	return OkOutput.parse(ok());
};

export const pushbytechulusEndpointsNested = {
	notifications: { send, sendAsync, sendToGroup, webhook },
	teams: { invite, remove },
} as const;
