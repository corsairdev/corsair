import { GtResourceEntity } from './database';

export const GtmetrixSchema = {
	version: '1.0.0',
	entities: { resources: GtResourceEntity },
} as const;
