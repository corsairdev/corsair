import { RecordEntity } from './database';

export const MailblusterSchema = {
	version: '1.0.0',
	entities: { records: RecordEntity },
} as const;
