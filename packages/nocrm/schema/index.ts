import { RecordEntity } from './database';

export const NocrmSchema = {
	version: '1.0.0',
	entities: { records: RecordEntity },
} as const;
