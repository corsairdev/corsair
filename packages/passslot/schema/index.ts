import { PassslotRecordEntity } from './database';

export const PassslotSchema = {
	version: '1.0.0',
	entities: { records: PassslotRecordEntity },
} as const;
