import { agencySchemas } from './schemas/agency';
import { coreSchemas } from './schemas/core';

export const EndpointInputSchemas = {
	agency: Object.fromEntries(
		Object.entries(agencySchemas).map(([name, schema]) => [name, schema.input]),
	),
	core: Object.fromEntries(
		Object.entries(coreSchemas).map(([name, schema]) => [name, schema.input]),
	),
} as const;

export const EndpointOutputSchemas = {
	agency: Object.fromEntries(
		Object.entries(agencySchemas).map(([name, schema]) => [
			name,
			schema.output,
		]),
	),
	core: Object.fromEntries(
		Object.entries(coreSchemas).map(([name, schema]) => [name, schema.output]),
	),
} as const;
