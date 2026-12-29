import { FormcarryRecordEntity } from './database';

export const FormcarrySchema = {
	version: '1.0.0',
	entities: { records: FormcarryRecordEntity },
} as const;
