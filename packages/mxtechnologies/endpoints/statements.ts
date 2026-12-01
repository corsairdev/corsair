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

export const listStatementsByMember: MXTechnologiesEndpoints['statementsListStatementsByMember'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'statementsListStatementsByMember'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.statementsListStatementsByMember,
			MXTechnologiesEndpointOutputSchemas.statementsListStatementsByMember,
			MXTechnologiesOperationDefinitions.statementsListStatementsByMember,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.statements.listStatementsByMember',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const aggregateStatements: MXTechnologiesEndpoints['statementsAggregateStatements'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'statementsAggregateStatements'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.statementsAggregateStatements,
			MXTechnologiesEndpointOutputSchemas.statementsAggregateStatements,
			MXTechnologiesOperationDefinitions.statementsAggregateStatements,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.statements.aggregateStatements',
			{ method: 'POST' },
			'completed',
		);
		return result;
	};

export const readStatementByMember: MXTechnologiesEndpoints['statementsReadStatementByMember'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'statementsReadStatementByMember'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.statementsReadStatementByMember,
			MXTechnologiesEndpointOutputSchemas.statementsReadStatementByMember,
			MXTechnologiesOperationDefinitions.statementsReadStatementByMember,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.statements.readStatementByMember',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const downloadStatementPDF: MXTechnologiesEndpoints['statementsDownloadStatementPDF'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'statementsDownloadStatementPDF'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.statementsDownloadStatementPDF,
			MXTechnologiesEndpointOutputSchemas.statementsDownloadStatementPDF,
			MXTechnologiesOperationDefinitions.statementsDownloadStatementPDF,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.statements.downloadStatementPDF',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};
