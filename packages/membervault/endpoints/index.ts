import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { MembervaultContext } from '..';
import { membervaultHost, membervaultRequest, projectCourses } from '../client';
import {
	AddUserInput,
	CourseOutput,
	CourseUserInput,
	EmailInput,
	EmptyInput,
	OkOutput,
} from './types';

type Endpoint<I extends z.ZodType, O extends z.ZodType> = CorsairEndpoint<
	MembervaultContext,
	z.input<I>,
	z.output<O>
>;

function call<T>(
	ctx: MembervaultContext,
	args: Omit<Parameters<typeof membervaultRequest<T>>[0], 'key' | 'base'>,
): Promise<T> {
	return membervaultRequest<T>({
		...args,
		key: ctx.key,
		base: membervaultHost(ctx.options?.account),
	});
}

const listCourses: Endpoint<typeof EmptyInput, typeof CourseOutput> = async (
	ctx,
	raw,
) => {
	EmptyInput.parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'GET',
		path: '/api/get_courses',
	});
	return CourseOutput.parse(projectCourses(body));
};

const addUser: Endpoint<typeof AddUserInput, typeof OkOutput> = async (
	ctx,
	raw,
) => {
	const parsed = AddUserInput.parse(raw);
	await call<unknown>(ctx, {
		method: 'GET',
		path: '/api/add_user',
		query: {
			email: parsed.email,
			course_id: String(parsed.course_id),
			first_name: parsed.first_name,
			last_name: parsed.last_name,
		},
	});
	return OkOutput.parse({ ok: true });
};

const removeUser: Endpoint<typeof CourseUserInput, typeof OkOutput> = async (
	ctx,
	raw,
) => {
	const parsed = CourseUserInput.parse(raw);
	await call<unknown>(ctx, {
		method: 'GET',
		path: '/api/remove_user',
		query: {
			email: parsed.email,
			course_id: String(parsed.course_id),
		},
	});
	return OkOutput.parse({ ok: true });
};

const deleteUser: Endpoint<typeof EmailInput, typeof OkOutput> = async (
	ctx,
	raw,
) => {
	const parsed = EmailInput.parse(raw);
	await call<unknown>(ctx, {
		method: 'GET',
		path: '/api/delete_user',
		query: { email: parsed.email },
	});
	return OkOutput.parse({ ok: true });
};

export const membervaultEndpointsNested = {
	courses: { list: listCourses },
	users: { add: addUser, remove: removeUser, delete: deleteUser },
} as const;
