/**
 * The named endpoint types of the hand-written plugin (0.1.x), kept so
 * `import type { DnsCreateInput } from '@corsair-dev/cloudflare'` still
 * compiles. Each is the current type of the same operation. Two shapes
 * changed with the full-API plugin: list outputs are now `{ result, result_info }` instead of
 * a bare array, and `WorkersGetResponse` is `{ text, contentType }`.
 * `WorkersUploadInput` also accepts the old
 * `{ script_content, bindings?, compatibility_date? }` input.
 */

import type {
	CloudflareEndpointInputs as Inputs,
	CloudflareEndpointOutputs as Outputs,
} from './endpoints/types';

/** @deprecated Use `CloudflareEndpointInputs['dns.create']`. */
export type DnsCreateInput = Inputs['dns.create'];
/** @deprecated Use `CloudflareEndpointOutputs['dns.create']`. */
export type DnsCreateResponse = Outputs['dns.create'];
/** @deprecated Use `CloudflareEndpointInputs['dns.delete']`. */
export type DnsDeleteInput = Inputs['dns.delete'];
/** @deprecated Use `CloudflareEndpointOutputs['dns.delete']`. */
export type DnsDeleteResponse = Outputs['dns.delete'];
/** @deprecated Use `CloudflareEndpointInputs['dns.edit']`. */
export type DnsEditInput = Inputs['dns.edit'];
/** @deprecated Use `CloudflareEndpointOutputs['dns.edit']`. */
export type DnsEditResponse = Outputs['dns.edit'];
/** @deprecated Use `CloudflareEndpointInputs['dns.get']`. */
export type DnsGetInput = Inputs['dns.get'];
/** @deprecated Use `CloudflareEndpointOutputs['dns.get']`. */
export type DnsGetResponse = Outputs['dns.get'];
/** @deprecated Use `CloudflareEndpointInputs['dns.list']`. */
export type DnsListInput = Inputs['dns.list'];
/** @deprecated Use `CloudflareEndpointOutputs['dns.list']`. */
export type DnsListResponse = Outputs['dns.list'];
/** @deprecated Use `CloudflareEndpointInputs['rulesets.create']`. */
export type RulesetsCreateInput = Inputs['rulesets.create'];
/** @deprecated Use `CloudflareEndpointOutputs['rulesets.create']`. */
export type RulesetsCreateResponse = Outputs['rulesets.create'];
/** @deprecated Use `CloudflareEndpointInputs['rulesets.delete']`. */
export type RulesetsDeleteInput = Inputs['rulesets.delete'];
/** @deprecated Use `CloudflareEndpointOutputs['rulesets.delete']`. */
export type RulesetsDeleteResponse = Outputs['rulesets.delete'];
/** @deprecated Use `CloudflareEndpointInputs['rulesets.get']`. */
export type RulesetsGetInput = Inputs['rulesets.get'];
/** @deprecated Use `CloudflareEndpointOutputs['rulesets.get']`. */
export type RulesetsGetResponse = Outputs['rulesets.get'];
/** @deprecated Use `CloudflareEndpointInputs['rulesets.list']`. */
export type RulesetsListInput = Inputs['rulesets.list'];
/** @deprecated Use `CloudflareEndpointOutputs['rulesets.list']`. */
export type RulesetsListResponse = Outputs['rulesets.list'];
/** @deprecated Use `CloudflareEndpointInputs['rulesets.update']`. */
export type RulesetsUpdateInput = Inputs['rulesets.update'];
/** @deprecated Use `CloudflareEndpointOutputs['rulesets.update']`. */
export type RulesetsUpdateResponse = Outputs['rulesets.update'];
/** @deprecated Use `CloudflareEndpointInputs['workers.routes.create']`. */
export type WorkerRoutesCreateInput = Inputs['workers.routes.create'];
/** @deprecated Use `CloudflareEndpointOutputs['workers.routes.create']`. */
export type WorkerRoutesCreateResponse = Outputs['workers.routes.create'];
/** @deprecated Use `CloudflareEndpointInputs['workers.routes.delete']`. */
export type WorkerRoutesDeleteInput = Inputs['workers.routes.delete'];
/** @deprecated Use `CloudflareEndpointOutputs['workers.routes.delete']`. */
export type WorkerRoutesDeleteResponse = Outputs['workers.routes.delete'];
/** @deprecated Use `CloudflareEndpointInputs['workers.routes.edit']`. */
export type WorkerRoutesEditInput = Inputs['workers.routes.edit'];
/** @deprecated Use `CloudflareEndpointOutputs['workers.routes.edit']`. */
export type WorkerRoutesEditResponse = Outputs['workers.routes.edit'];
/** @deprecated Use `CloudflareEndpointInputs['workers.routes.get']`. */
export type WorkerRoutesGetInput = Inputs['workers.routes.get'];
/** @deprecated Use `CloudflareEndpointOutputs['workers.routes.get']`. */
export type WorkerRoutesGetResponse = Outputs['workers.routes.get'];
/** @deprecated Use `CloudflareEndpointInputs['workers.routes.list']`. */
export type WorkerRoutesListInput = Inputs['workers.routes.list'];
/** @deprecated Use `CloudflareEndpointOutputs['workers.routes.list']`. */
export type WorkerRoutesListResponse = Outputs['workers.routes.list'];
/** @deprecated Use `CloudflareEndpointInputs['workers.scripts.delete']`. */
export type WorkersDeleteInput = Inputs['workers.scripts.delete'];
/** @deprecated Use `CloudflareEndpointOutputs['workers.scripts.delete']`. */
export type WorkersDeleteResponse = Outputs['workers.scripts.delete'];
/** @deprecated Use `CloudflareEndpointInputs['workers.scripts.get']`. */
export type WorkersGetInput = Inputs['workers.scripts.get'];
/** @deprecated Use `CloudflareEndpointOutputs['workers.scripts.get']`. */
export type WorkersGetResponse = Outputs['workers.scripts.get'];
/** @deprecated Use `CloudflareEndpointInputs['workers.scripts.list']`. */
export type WorkersListInput = Inputs['workers.scripts.list'];
/** @deprecated Use `CloudflareEndpointOutputs['workers.scripts.list']`. */
export type WorkersListResponse = Outputs['workers.scripts.list'];
/** @deprecated Use `CloudflareEndpointInputs['workers.scripts.upload']`. */
export type WorkersUploadInput =
	| Inputs['workers.scripts.upload']
	| LegacyWorkerUploadInput;
/** @deprecated Use `CloudflareEndpointOutputs['workers.scripts.upload']`. */
export type WorkersUploadResponse = Outputs['workers.scripts.upload'];
/** @deprecated Use `CloudflareEndpointInputs['zones.create']`. */
export type ZonesCreateInput = Inputs['zones.create'];
/** @deprecated Use `CloudflareEndpointOutputs['zones.create']`. */
export type ZonesCreateResponse = Outputs['zones.create'];
/** @deprecated Use `CloudflareEndpointInputs['zones.delete']`. */
export type ZonesDeleteInput = Inputs['zones.delete'];
/** @deprecated Use `CloudflareEndpointOutputs['zones.delete']`. */
export type ZonesDeleteResponse = Outputs['zones.delete'];
/** @deprecated Use `CloudflareEndpointInputs['zones.edit']`. */
export type ZonesEditInput = Inputs['zones.edit'];
/** @deprecated Use `CloudflareEndpointOutputs['zones.edit']`. */
export type ZonesEditResponse = Outputs['zones.edit'];
/** @deprecated Use `CloudflareEndpointInputs['zones.get']`. */
export type ZonesGetInput = Inputs['zones.get'];
/** @deprecated Use `CloudflareEndpointOutputs['zones.get']`. */
export type ZonesGetResponse = Outputs['zones.get'];
/** @deprecated Use `CloudflareEndpointInputs['zones.list']`. */
export type ZonesListInput = Inputs['zones.list'];
/** @deprecated Use `CloudflareEndpointOutputs['zones.list']`. */
export type ZonesListResponse = Outputs['zones.list'];

/** The older `workers.scripts.upload` input (sent as a Service Worker script). */
export type LegacyWorkerUploadInput = {
	account_id?: string;
	script_name: string;
	script_content: string;
	/** Worker bindings, as in the upload metadata. */
	// `unknown` because each binding type has its own fields.
	bindings?: Array<Record<string, unknown>>;
	compatibility_date?: string;
};
