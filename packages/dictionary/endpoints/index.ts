import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { DictionaryContext } from '..';
import { dictionaryRequest, dictionaryWord, projectEntry } from '../client';
import { DefineInput, DefineOutput } from './types';

type Endpoint<I extends z.ZodType, O extends z.ZodType> = CorsairEndpoint<
	DictionaryContext,
	z.input<I>,
	z.output<O>
>;

const defineWord: Endpoint<typeof DefineInput, typeof DefineOutput> = async (
	ctx,
	raw,
) => {
	const input = DefineInput.parse(raw);
	const body = await dictionaryRequest<unknown>({
		word: dictionaryWord(input.word),
		key: ctx.key,
	});
	return DefineOutput.parse(projectEntry(body));
};

export const dictionaryEndpointsNested = {
	words: { define: defineWord },
} as const;
