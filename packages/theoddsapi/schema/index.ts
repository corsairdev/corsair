import { OddsEventEntity, OddsSportEntity } from './database';

export const TheOddsApiSchema = {
	version: '1.0.0',
	entities: { sports: OddsSportEntity, events: OddsEventEntity },
} as const;
