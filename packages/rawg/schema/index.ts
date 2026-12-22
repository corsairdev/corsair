import { RawgCatalogEntity, RawgGameEntity } from './database';

export const RawgSchema = {
	version: '1.0.0',
	entities: {
		games: RawgGameEntity,
		genres: RawgCatalogEntity,
		platforms: RawgCatalogEntity,
		stores: RawgCatalogEntity,
		tags: RawgCatalogEntity,
		developers: RawgCatalogEntity,
		publishers: RawgCatalogEntity,
		creators: RawgCatalogEntity,
	},
} as const;
