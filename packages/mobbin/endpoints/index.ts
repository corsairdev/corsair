import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { MobbinContext } from '..';
import { mobbinRequest, projectSearch } from '../client';
import { ScreensSearchInput, ScreensSearchOutput } from './types';

type Endpoint<I extends z.ZodType, O extends z.ZodType> = CorsairEndpoint<
	MobbinContext,
	z.input<I>,
	z.output<O>
>;

// `unknown` because the validated input has its own value types.
function defined(input: Record<string, unknown>): Record<string, unknown> {
	return Object.fromEntries(
		Object.entries(input).filter(([, value]) => value !== undefined),
	);
}

const searchScreens: Endpoint<
	typeof ScreensSearchInput,
	typeof ScreensSearchOutput
> = async (ctx, raw) => {
	const parsed = ScreensSearchInput.parse(raw);
	// `unknown` until projectSearch checks the reply against Mobbin's documented shape.
	const body = await mobbinRequest<unknown>(
		'POST',
		'/v1/screens/search',
		ctx.key,
		defined(parsed),
	);
	return ScreensSearchOutput.parse(projectSearch(body));
};

export const mobbinEndpointsNested = {
	screens: { search: searchScreens },
} as const;
