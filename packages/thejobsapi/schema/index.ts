import { ThejobsapiJobEntity } from './database';

export const ThejobsapiSchema = {
	version: '1.0.0',
	entities: {
		jobs: ThejobsapiJobEntity,
	},
} as const;
