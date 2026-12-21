import type { CorsairEndpoint } from 'corsair/core';
import { get } from '../client';
import type { RORContext } from '../index';
import type {
	ROREndpointInputs,
	ROREndpointOutputs,
	ROROperation,
} from './types';
import { ROREndpointInputSchemas, ROREndpointOutputSchemas } from './types';

type Endpoint<K extends ROROperation> = CorsairEndpoint<
	RORContext,
	ROREndpointInputs[K],
	ROREndpointOutputs[K]
>;
function operation<K extends ROROperation>(
	id: K,
	// A transport can return arbitrary JSON. The output schema for this operation checks it before returning.
	run: (args: ROREndpointInputs[K]) => Promise<unknown>,
): Endpoint<K> {
	return async (_ctx, args) => {
		const input = ROREndpointInputSchemas[id].safeParse(args);
		if (!input.success) throw new Error('Invalid input for ROR ' + id);
		// Parsing through an indexed union loses the relationship to the operation ID.
		const data = await run(input.data as ROREndpointInputs[K]);
		const output = ROREndpointOutputSchemas[id].safeParse(data);
		if (!output.success) throw new Error('Unexpected response for ROR ' + id);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as ROREndpointOutputs[K];
	};
}

function bare(id: string) {
	return id.replace('https://ror.org/', '');
}
// Standard search takes literal names or external IDs. Advanced queries keep their operators.
function literal(value: string) {
	return value.replace(
		/\b(?:AND|OR|NOT)\b|&&|\|\||[+\-=><!(){}[\]^"~*?:\\/]/g,
		(term) => '\\' + term,
	);
}
type Filters = Omit<ROREndpointInputs['organizations.search'], 'query'>;
function directory(a: Filters, query?: string, advanced?: string) {
	const filters = [];
	if (a.type) filters.push('types:' + a.type);
	if (a.countryCode)
		filters.push(
			'locations.geonames_details.country_code:' + a.countryCode.toUpperCase(),
		);
	if (a.continentCode)
		filters.push(
			'locations.geonames_details.continent_code:' + a.continentCode,
		);
	if (a.status) filters.push('status:' + a.status);
	return get('/organizations', {
		query,
		'query.advanced': advanced,
		filter: filters.length ? filters.join(',') : undefined,
		all_status: a.allStatus ? '' : undefined,
		page: a.page,
	});
}

export const rorEndpoints = {
	organizations: {
		get: operation('organizations.get', (a) =>
			get('/organizations/' + bare(a.rorId)),
		),
		list: operation('organizations.list', (a) => directory(a)),
		search: operation('organizations.search', (a) =>
			directory(a, literal(a.query)),
		),
		advanced: operation('organizations.advanced', (a) =>
			directory(a, undefined, a.expression),
		),
		related: operation('organizations.related', (a) =>
			directory(
				a,
				undefined,
				'relationships.id:' + literal('https://ror.org/' + bare(a.rorId)),
			),
		),
		changes: operation('organizations.changes', (a) =>
			directory(
				a,
				undefined,
				'admin.' +
					(a.field ?? 'last_modified') +
					'.date:[' +
					a.from +
					' TO ' +
					a.until +
					']',
			),
		),
	},
	affiliations: {
		match: operation('affiliations.match', (a) =>
			get('/organizations', { affiliation: a.affiliation }),
		),
	},
} as const;
