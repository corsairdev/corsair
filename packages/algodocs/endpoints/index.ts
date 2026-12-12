import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { AlgodocsContext } from '..';
import {
	algodocsRequest,
	projectFolders,
	projectNamed,
	projectUser,
} from '../client';
import {
	EmptyInput,
	FoldersOutput,
	NamedListOutput,
	UserOutput,
} from './types';

type Endpoint<I extends z.ZodType, O extends z.ZodType> = CorsairEndpoint<
	AlgodocsContext,
	z.input<I>,
	z.output<O>
>;

function call<T>(ctx: AlgodocsContext, path: string): Promise<T> {
	return algodocsRequest<T>({
		method: 'GET',
		path,
		key: ctx.key,
		base: 'https://api.algodocs.com',
	});
}

const getAccount: Endpoint<typeof EmptyInput, typeof UserOutput> = async (
	ctx,
	raw,
) => {
	EmptyInput.parse(raw);
	const body = await call<unknown>(ctx, '/v1/me');
	return UserOutput.parse(projectUser(body));
};

const listExtractors: Endpoint<
	typeof EmptyInput,
	typeof NamedListOutput
> = async (ctx, raw) => {
	EmptyInput.parse(raw);
	const body = await call<unknown>(ctx, '/v1/extractors');
	return NamedListOutput.parse(projectNamed(body));
};

const listFolders: Endpoint<typeof EmptyInput, typeof FoldersOutput> = async (
	ctx,
	raw,
) => {
	EmptyInput.parse(raw);
	const body = await call<unknown>(ctx, '/v1/folders');
	return FoldersOutput.parse(projectFolders(body));
};

export const algodocsEndpointsNested = {
	account: { get: getAccount },
	extractors: { list: listExtractors },
	folders: { list: listFolders },
} as const;
