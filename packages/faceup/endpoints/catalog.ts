import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { getStatistics, syncEmployees } from './operations';
import {
	statisticsInput,
	statisticsOutput,
	syncEmployeesInput,
	syncEmployeesOutput,
} from './schemas';

export const faceupEndpointsNested = {
	statistics: { get: getStatistics },
	employees: { sync: syncEmployees },
} as const;

export const faceupEndpointSchemas = {
	'statistics.get': { input: statisticsInput, output: statisticsOutput },
	'employees.sync': { input: syncEmployeesInput, output: syncEmployeesOutput },
} satisfies RequiredPluginEndpointSchemas<typeof faceupEndpointsNested>;

export const faceupEndpointMeta = {
	'statistics.get': {
		riskLevel: 'read',
		description:
			'Read aggregate case counts and trends for the chosen criteria.',
	},
	'employees.sync': {
		riskLevel: 'destructive',
		description:
			'Create or update employee directory records by email in an all-or-nothing batch.',
	},
} satisfies RequiredPluginEndpointMeta<typeof faceupEndpointsNested>;
