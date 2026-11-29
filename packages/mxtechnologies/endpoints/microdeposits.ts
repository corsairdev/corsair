import { logEventFromContext } from 'corsair/core';
import type { MXTechnologiesEndpoints } from '..';
import {
	executeMXOperation,
	MXTechnologiesOperationDefinitions,
} from './runtime';
import {
	MXTechnologiesEndpointInputSchemas,
	MXTechnologiesEndpointOutputSchemas,
} from './types';

export const listUserMicrodeposits: MXTechnologiesEndpoints['microdepositsListUserMicrodeposits'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'microdepositsListUserMicrodeposits'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.microdepositsListUserMicrodeposits,
				MXTechnologiesEndpointOutputSchemas.microdepositsListUserMicrodeposits,
				MXTechnologiesOperationDefinitions.microdepositsListUserMicrodeposits,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.microdeposits.listUserMicrodeposits',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const createMicrodeposit: MXTechnologiesEndpoints['microdepositsCreateMicrodeposit'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'microdepositsCreateMicrodeposit'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.microdepositsCreateMicrodeposit,
			MXTechnologiesEndpointOutputSchemas.microdepositsCreateMicrodeposit,
			MXTechnologiesOperationDefinitions.microdepositsCreateMicrodeposit,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.microdeposits.createMicrodeposit',
			{ method: 'POST' },
			'completed',
		);
		return result;
	};

export const readUserMicrodeposit: MXTechnologiesEndpoints['microdepositsReadUserMicrodeposit'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'microdepositsReadUserMicrodeposit'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.microdepositsReadUserMicrodeposit,
				MXTechnologiesEndpointOutputSchemas.microdepositsReadUserMicrodeposit,
				MXTechnologiesOperationDefinitions.microdepositsReadUserMicrodeposit,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.microdeposits.readUserMicrodeposit',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const deleteMicrodeposit: MXTechnologiesEndpoints['microdepositsDeleteMicrodeposit'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'microdepositsDeleteMicrodeposit'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.microdepositsDeleteMicrodeposit,
			MXTechnologiesEndpointOutputSchemas.microdepositsDeleteMicrodeposit,
			MXTechnologiesOperationDefinitions.microdepositsDeleteMicrodeposit,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.microdeposits.deleteMicrodeposit',
			{ method: 'DELETE' },
			'completed',
		);
		return result;
	};

export const listUserVerifications: MXTechnologiesEndpoints['microdepositsListUserVerifications'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'microdepositsListUserVerifications'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.microdepositsListUserVerifications,
				MXTechnologiesEndpointOutputSchemas.microdepositsListUserVerifications,
				MXTechnologiesOperationDefinitions.microdepositsListUserVerifications,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.microdeposits.listUserVerifications',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const verifyMicrodeposit: MXTechnologiesEndpoints['microdepositsVerifyMicrodeposit'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'microdepositsVerifyMicrodeposit'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.microdepositsVerifyMicrodeposit,
			MXTechnologiesEndpointOutputSchemas.microdepositsVerifyMicrodeposit,
			MXTechnologiesOperationDefinitions.microdepositsVerifyMicrodeposit,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.microdeposits.verifyMicrodeposit',
			{ method: 'PUT' },
			'completed',
		);
		return result;
	};
