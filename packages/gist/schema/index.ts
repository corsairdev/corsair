import { RecordEntity } from './database';

export const GistSchema = {
	version: '1.0.0',
	entities: { records: RecordEntity },
} as const;
