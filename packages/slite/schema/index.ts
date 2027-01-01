import { SliteEntities } from './database';

export const SliteSchema = {
	version: '1.0.0',
	entities: SliteEntities,
} as const;

/** A sign-in's operations keep no local records. */
export const SliteSignInSchema = { version: '1.0.0', entities: {} } as const;
