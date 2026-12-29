import type { CorsairPluginContext } from 'corsair/core';
import type { NocrmContextOptions, nocrmAuthConfig } from './auth';
import type { NocrmSchema } from './schema';

export type NocrmContext = CorsairPluginContext<
	typeof NocrmSchema,
	NocrmContextOptions,
	undefined,
	typeof nocrmAuthConfig
>;
