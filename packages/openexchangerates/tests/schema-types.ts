import type { z } from 'zod';
import type {
	openexchangeratesEndpointInputSchemas,
	openexchangeratesEndpointOutputSchemas,
	openexchangeratesEndpointSchemas,
	openexchangeratesEndpoints,
} from '../endpoints';

// A schema lookup must be as specific as the endpoint selected by the same key.
type Endpoints = typeof openexchangeratesEndpoints;
type Input = typeof openexchangeratesEndpointInputSchemas;
type Output = typeof openexchangeratesEndpointOutputSchemas;
type Pairs = typeof openexchangeratesEndpointSchemas;
type Check<T extends true> = T;
type Matches<K extends keyof Input> =
	K extends `${infer Group extends keyof Endpoints}.${infer Action}`
		? Action extends keyof Endpoints[Group]
			? Endpoints[Group][Action] extends (
					ctx: infer _Ctx,
					args: infer Args,
				) => Promise<infer Result>
				? [
						z.input<Input[K]>,
						z.output<Output[K]>,
						z.input<Pairs[K]['input']>,
						z.output<Pairs[K]['output']>,
					] extends [Args, Result, Args, Result]
					? true
					: false
				: false
			: false
		: false;
export type SchemaCheck = Check<Matches<keyof Input>>;
