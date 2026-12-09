import { mezmoEntities } from './database';

export const MezmoSchema = {
	version: '1.0.0',
	entities: mezmoEntities,
} as const;
