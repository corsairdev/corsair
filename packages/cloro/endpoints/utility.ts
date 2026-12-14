import { logEventFromContext } from 'corsair/core';
import type { CloroEndpoints } from '..';
import { makeCloroRequest } from '../client';
import { CloroEndpointInputSchemas, CloroEndpointOutputSchemas } from './types';

export const countries: CloroEndpoints['utilityCountries'] = async (
	ctx,
	input,
) => {
	const { model } = CloroEndpointInputSchemas.utilityCountries.parse(
		input ?? {},
	);
	const result = CloroEndpointOutputSchemas.utilityCountries.parse(
		await makeCloroRequest('v1/countries', ctx.key, {
			query: { model },
		}),
	);
	await logEventFromContext(
		ctx,
		'cloro.utility.countries',
		{ model, count: result.length },
		'completed',
	);
	return result;
};

export const states: CloroEndpoints['utilityStates'] = async (ctx, input) => {
	const { country } = CloroEndpointInputSchemas.utilityStates.parse(input);
	const result = CloroEndpointOutputSchemas.utilityStates.parse(
		await makeCloroRequest('v1/states', ctx.key, {
			query: { country },
		}),
	);
	await logEventFromContext(
		ctx,
		'cloro.utility.states',
		{ country, count: result.length },
		'completed',
	);
	return result;
};

export const credits: CloroEndpoints['utilityCredits'] = async (ctx, input) => {
	// The balance belongs to the account behind the key: under managed pricing
	// that is Corsair's cloro account, not the caller's.
	if (ctx.options.authType === 'managed_pricing') {
		throw new Error(
			"cloro: utility.credits reads the cloro account behind the key, so it isn't available with authType 'managed_pricing'. Use your own key (authType 'api_key') to read your balance.",
		);
	}
	CloroEndpointInputSchemas.utilityCredits.parse(input ?? {});
	const result = CloroEndpointOutputSchemas.utilityCredits.parse(
		await makeCloroRequest('v1/credits', ctx.key),
	);
	await logEventFromContext(
		ctx,
		'cloro.utility.credits',
		{ remaining: result.remaining },
		'completed',
	);
	return result;
};
