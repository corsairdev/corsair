import { RecordEntity } from './database';

export const EversignSchema = {
	version: '1.0.0',
	entities: { records: RecordEntity },
} as const;
