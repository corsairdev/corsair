import type { ZeroBounceEndpoints } from '..';
import {
	makeZeroBounceRequest,
	UPLOAD_TIMEOUT_MS,
	ZEROBOUNCE_BULK_BASE,
} from '../client';
import { call } from './call';
import { csvPart } from './files';
import {
	ZeroBounceEndpointInputSchemas as Inputs,
	ZeroBounceEndpointOutputSchemas as Outputs,
} from './types';

// The list evaluator samples a list for free and estimates how much of it is
// risky; sending the evaluated list on starts a paid bulk validation. All
// three paths end in a slash, as the docs write them.
// Reference: https://www.zerobounce.net/docs/list-evaluator-api

export const evaluate: ZeroBounceEndpoints['listEvaluatorEvaluate'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'listEvaluator.evaluate',
			input: Inputs.evaluateList,
			output: Outputs.evaluateList,
		},
		input,
		async (parsed) =>
			makeZeroBounceRequest(ctx.key, {
				kind: 'multipart',
				base: ZEROBOUNCE_BULK_BASE,
				path: '/v2/listevaluator/',
				fields: {
					file: await csvPart(parsed.file),
					email_address_column: parsed.email_address_column,
				},
				timeoutMs: UPLOAD_TIMEOUT_MS,
			}),
		(_, result) => ({ file_id: result.file_id }),
	);

export const get: ZeroBounceEndpoints['listEvaluatorGet'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'listEvaluator.get',
			input: Inputs.getListEvaluation,
			output: Outputs.getListEvaluation,
		},
		input,
		({ file_id }) =>
			makeZeroBounceRequest(ctx.key, {
				kind: 'query',
				base: ZEROBOUNCE_BULK_BASE,
				path: `/v2/listevaluator/${encodeURIComponent(file_id)}/`,
			}),
		({ file_id }, result) => ({
			file_id,
			status: result.status ?? undefined,
		}),
	);

// Returns a new bulk-validation `file_id`; follow it with
// validationFiles.getStatus and validationFiles.download.
export const sendForValidation: ZeroBounceEndpoints['listEvaluatorSendForValidation'] =
	(ctx, input) =>
		call(
			ctx,
			{
				event: 'listEvaluator.sendForValidation',
				input: Inputs.sendEvaluatedList,
				output: Outputs.sendEvaluatedList,
			},
			input,
			({ file_id }) =>
				makeZeroBounceRequest(ctx.key, {
					kind: 'multipart',
					base: ZEROBOUNCE_BULK_BASE,
					path: '/v2/send-evaluated-file/',
					fields: { file_id },
				}),
			({ file_id }, result) => ({
				evaluated_file_id: file_id,
				file_id: result.file_id,
			}),
		);
