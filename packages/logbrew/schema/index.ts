import { LogBrewIssue, LogBrewProject } from './database';

export const LogBrewSchema = {
	version: '1.0.0',
	entities: {
		projects: LogBrewProject,
		issues: LogBrewIssue,
	},
} as const;
