import type { ZeroBounceEndpoints } from '..';
import {
	BATCH_TIMEOUT_MS,
	mainBase,
	makeZeroBounceRequest,
	VALIDATE_TIMEOUT_MS,
} from '../client';
import { call, domainOf } from './call';
import {
	ZeroBounceEndpointInputSchemas as Inputs,
	ZeroBounceEndpointOutputSchemas as Outputs,
} from './types';

// Reference: https://www.zerobounce.net/docs/email-validation-api-quickstart/v2-validate-emails
// Sent as a form POST so the key and the address stay out of the URL.
export const validate: ZeroBounceEndpoints['validationValidate'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'validation.validate',
			input: Inputs.validate,
			output: Outputs.validate,
		},
		input,
		(parsed) =>
			makeZeroBounceRequest(ctx.key, {
				kind: 'form',
				base: mainBase(ctx.options.region),
				path: '/v2/validate',
				params: {
					email: parsed.email,
					ip_address: parsed.ip_address,
					timeout: parsed.timeout,
					activity_data: parsed.activity_data,
					verify_plus: parsed.verify_plus,
					domain_info: parsed.domain_info,
					await: parsed.await,
				},
				timeoutMs: VALIDATE_TIMEOUT_MS,
			}),
		({ email }, result) => ({
			domain: domainOf(email),
			status: result.status,
			sub_status: result.sub_status ?? undefined,
		}),
	);

// Reference: https://www.zerobounce.net/docs/email-validation-api-quickstart/v2-batch-validate-emails
// The key travels inside the JSON body, and `timeout` must be a string:
// ZeroBounce answers a numeric one with "Invalid API Key".
export const validateBatch: ZeroBounceEndpoints['validationValidateBatch'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'validation.validateBatch',
			input: Inputs.validateBatch,
			output: Outputs.validateBatch,
		},
		input,
		(parsed) =>
			makeZeroBounceRequest(ctx.key, {
				kind: 'json',
				base: mainBase(ctx.options.region),
				path: '/v2/validatebatch',
				body: {
					email_batch: parsed.email_batch.map((entry) => ({
						email_address: entry.email_address,
						ip_address: entry.ip_address ?? null,
					})),
					...(parsed.timeout !== undefined
						? { timeout: String(parsed.timeout) }
						: {}),
					...(parsed.activity_data !== undefined
						? { activity_data: parsed.activity_data }
						: {}),
					...(parsed.verify_plus !== undefined
						? { verify_plus: parsed.verify_plus }
						: {}),
				},
				timeoutMs: BATCH_TIMEOUT_MS,
			}),
		({ email_batch }, result) => ({
			sent: email_batch.length,
			validated: result.email_batch.length,
			errors: result.errors?.length ?? 0,
		}),
	);
