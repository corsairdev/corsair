import type { CorsairEndpoint } from 'corsair/core';
import { callAdaptivePlanning, methodDetails } from '../client';
import type { WorkdayAdaptivePlanningContext } from '../index';
import { methods } from './methods';
import {
	getWorkdayAdaptivePlanningInputSchema,
	maskedIssuePath,
} from './openapi-schema';
import type {
	WorkdayAdaptivePlanningOperationId,
	WorkdayAdaptivePlanningOperationInputs,
	WorkdayAdaptivePlanningOperationOutputs,
} from './operation-types';

export type WorkdayAdaptivePlanningOperationEndpoint<
	Id extends WorkdayAdaptivePlanningOperationId,
> = CorsairEndpoint<
	WorkdayAdaptivePlanningContext,
	WorkdayAdaptivePlanningOperationInputs[Id],
	WorkdayAdaptivePlanningOperationOutputs[Id]
>;

export function createWorkdayAdaptivePlanningOperation<
	Id extends WorkdayAdaptivePlanningOperationId,
>(id: Id): WorkdayAdaptivePlanningOperationEndpoint<Id> {
	return async (ctx, input) => {
		const validated = getWorkdayAdaptivePlanningInputSchema(id).safeParse(
			input ?? {},
		);
		if (!validated.success) {
			const paths = validated.error.issues
				.slice(0, 4)
				.map((issue) => maskedIssuePath(id, issue.path, 'input') || 'input');
			throw new Error(
				`Invalid Workday Adaptive Planning input for ${id}: ${paths.join(', ')}`,
			);
		}
		const method = methods[id];
		const request = methodDetails(method, validated.data);
		return callAdaptivePlanning(ctx, method, request);
	};
}
