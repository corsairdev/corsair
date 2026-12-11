import { Ip2locationLookupEntity } from './database';

export const Ip2locationSchema = {
	version: '1.0.0',
	entities: {
		lookups: Ip2locationLookupEntity,
	},
} as const;
