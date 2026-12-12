import type { RequiredPluginEndpointSchemas } from 'corsair/core';
import { analyze, checkOutput, input, intelligenceOutput } from './activity';

export const endpoints = {
	activity: {
		check: analyze('/v1/activity-check', checkOutput),
		intelligence: analyze('/v1/activity-intelligence', intelligenceOutput),
	},
} as const;

export const endpointSchemas = {
	'activity.check': { input, output: checkOutput },
	'activity.intelligence': { input, output: intelligenceOutput },
} satisfies RequiredPluginEndpointSchemas<typeof endpoints>;

export const meta = {
	'activity.check': {
		riskLevel: 'read',
		description:
			'Read observable activity for one LinkedIn profile. A successful check costs two cents of vendor credit.',
	},
	'activity.intelligence': {
		riskLevel: 'read',
		description:
			'Read activity signals and an engagement summary for one LinkedIn profile. A successful analysis costs five cents of vendor credit.',
	},
} as const;
