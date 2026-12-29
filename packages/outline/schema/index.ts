import { outlineEntities } from './database';

export const OutlineSchema = {
	version: '1.0.0',
	entities: outlineEntities,
} as const;
