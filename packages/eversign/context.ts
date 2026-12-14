import type { CorsairPluginContext, PickAuth } from 'corsair/core';
import type { EversignSchema } from './schema';

/** The options endpoints read, kept apart from the plugin options type so the
 * context does not pull the endpoint tree back into itself. */
export type EversignContextOptions = {
	authType?: PickAuth<'api_key'>;
	/** Business to act in when a call gives none; else the primary business. */
	businessId?: number;
	/**
	 * Create every document and template in sandbox mode (not legally
	 * binding, marked "[test-only-not-binding]"). A call can still set
	 * sandbox itself.
	 */
	sandbox?: boolean;
};

export type EversignContext = CorsairPluginContext<
	typeof EversignSchema,
	EversignContextOptions
>;
