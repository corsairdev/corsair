import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { BugbugContext } from '..';
import { bugbugId, bugbugRequest, projectNamed, projectRun } from '../client';
import {
	EmptyInput,
	NamedListOutput,
	RunIdInput,
	RunInput,
	RunOutput,
} from './types';

type Endpoint<I extends z.ZodType, O extends z.ZodType> = CorsairEndpoint<
	BugbugContext,
	z.input<I>,
	z.output<O>
>;

const listTests: Endpoint<typeof EmptyInput, typeof NamedListOutput> = async (
	ctx,
	raw,
) => {
	EmptyInput.parse(raw);
	const body = await bugbugRequest<unknown>({
		method: 'GET',
		path: '/v2/tests/',
		key: ctx.key,
	});
	return NamedListOutput.parse(projectNamed(body));
};

const listSuites: Endpoint<typeof EmptyInput, typeof NamedListOutput> = async (
	ctx,
	raw,
) => {
	EmptyInput.parse(raw);
	const body = await bugbugRequest<unknown>({
		method: 'GET',
		path: '/v2/suites/',
		key: ctx.key,
	});
	return NamedListOutput.parse(projectNamed(body));
};

const createRun: Endpoint<typeof RunInput, typeof RunOutput> = async (
	ctx,
	raw,
) => {
	const input = RunInput.parse(raw);
	const body = await bugbugRequest<unknown>({
		method: 'POST',
		path: '/v2/testruns/',
		key: ctx.key,
		body: { testId: bugbugId(input.test_id, 'test_id') },
	});
	return RunOutput.parse(projectRun(body));
};

const getRun: Endpoint<typeof RunIdInput, typeof RunOutput> = async (
	ctx,
	raw,
) => {
	const input = RunIdInput.parse(raw);
	const id = bugbugId(input.run_id, 'run_id');
	const body = await bugbugRequest<unknown>({
		method: 'GET',
		path: `/v2/testruns/${id}/`,
		key: ctx.key,
	});
	return RunOutput.parse(projectRun(body));
};

export const bugbugEndpointsNested = {
	tests: { list: listTests },
	suites: { list: listSuites },
	runs: { create: createRun, get: getRun },
} as const;
