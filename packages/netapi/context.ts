import type { CorsairPluginContext } from 'corsair/core';
import type { NetapiSchema } from './schema';

// Options stay off this type, as in the other lookup plugins: wiring them here
// pulls the endpoint tree back into the schema.
export type NetapiContext = CorsairPluginContext<typeof NetapiSchema>;
