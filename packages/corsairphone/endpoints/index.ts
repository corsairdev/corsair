import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { FALLBACK, lookup, PRIMARY, parsePhoneKeys } from '../client';
import type { CorsairPhoneContext } from '../index';
import type {
	CorsairPhoneEndpointInputs,
	CorsairPhoneEndpointOutputs,
} from './types';
import { PHONE_CREDITS, phonesFindInput } from './types';

type Endpoint<Id extends keyof CorsairPhoneEndpointOutputs> = CorsairEndpoint<
	CorsairPhoneContext,
	CorsairPhoneEndpointInputs[Id],
	CorsairPhoneEndpointOutputs[Id]
>;

type Phone = CorsairPhoneEndpointOutputs['phones.find']['phones'][number];

/** The standard search answers `{ found, phone }`. */
function standardPhones(data: Record<string, unknown> | null): Phone[] {
	if (
		!data ||
		data.found !== true ||
		typeof data.phone !== 'string' ||
		!data.phone
	)
		return [];
	return [{ number: data.phone, do_not_call: null }];
}

/** The deep search answers `phone_numbers`, and `phones` with a `dnc` flag where a registry lists one. */
function deepPhones(data: Record<string, unknown> | null): Phone[] {
	if (!data) return [];
	const numbers = Array.isArray(data.phone_numbers)
		? data.phone_numbers.filter(
				(n): n is string => typeof n === 'string' && n !== '',
			)
		: [];
	const details = Array.isArray(data.phones) ? data.phones : [];
	return numbers.map((number) => {
		const detail = details.find(
			(d) =>
				typeof d === 'object' &&
				d !== null &&
				(d as { number?: unknown }).number === number,
		) as { dnc?: { listed?: unknown; registries?: unknown } } | undefined;
		const registries =
			detail?.dnc?.listed === true && Array.isArray(detail.dnc.registries)
				? detail.dnc.registries.filter(
						(r): r is string => typeof r === 'string',
					)
				: null;
		return { number, do_not_call: registries };
	});
}

export const phones_find: Endpoint<'phones.find'> = async (ctx, input) => {
	const args = phonesFindInput.parse(input);
	const keys = parsePhoneKeys(ctx.key);
	const secrets = [keys.primary, keys.fallback ?? ''];
	const standard = standardPhones(
		await lookup(
			new URL(PRIMARY.route, PRIMARY.base),
			{
				method: 'POST',
				key: keys.primary,
				body: { person_linkedin_url: args.linkedin_url },
			},
			secrets,
		),
	);
	// The profile URL and the numbers found are personal data: logged without them.
	if (standard.length > 0) {
		await logEventFromContext(
			ctx,
			'corsairphone.phones.find',
			{ search: 'standard' },
			'completed',
		);
		return {
			found: true,
			phones: standard,
			search: 'standard',
			usage: { credits: PHONE_CREDITS.standard },
		};
	}
	if (args.deep && keys.fallback) {
		const url = new URL(FALLBACK.route, FALLBACK.base);
		url.searchParams.set('social_url', args.linkedin_url);
		const deep = deepPhones(
			await lookup(url, { method: 'GET', key: keys.fallback }, secrets),
		);
		if (deep.length > 0) {
			await logEventFromContext(
				ctx,
				'corsairphone.phones.find',
				{ search: 'deep' },
				'completed',
			);
			return {
				found: true,
				phones: deep,
				search: 'deep',
				usage: { credits: PHONE_CREDITS.deep },
			};
		}
	}
	await logEventFromContext(
		ctx,
		'corsairphone.phones.find',
		{ search: null },
		'completed',
	);
	return { found: false, phones: [], search: null, usage: { credits: 0 } };
};
