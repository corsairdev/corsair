import { RawgRecordEntity } from './database';

export const RawgSchema = {
	version: '1.0.0',
	entities: {
		records: RawgRecordEntity,
	},
} as const;
