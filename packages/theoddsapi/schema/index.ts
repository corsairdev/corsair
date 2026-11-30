import { OddsEventEntity } from './database';

export const TheOddsApiSchema = {
	version: '1.0.0',
	entities: { events: OddsEventEntity },
} as const;
