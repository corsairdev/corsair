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

export const createOauthAuthorizationUrl: MXTechnologiesEndpoints['widgetsCreateOauthAuthorizationUrl'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'widgetsCreateOauthAuthorizationUrl'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.widgetsCreateOauthAuthorizationUrl,
				MXTechnologiesEndpointOutputSchemas.widgetsCreateOauthAuthorizationUrl,
				MXTechnologiesOperationDefinitions.widgetsCreateOauthAuthorizationUrl,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.widgets.createOauthAuthorizationUrl',
			{ method: 'POST' },
			'completed',
		);
		return result;
	};

export const requestWidgetURL: MXTechnologiesEndpoints['widgetsRequestWidgetURL'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'widgetsRequestWidgetURL'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.widgetsRequestWidgetURL,
			MXTechnologiesEndpointOutputSchemas.widgetsRequestWidgetURL,
			MXTechnologiesOperationDefinitions.widgetsRequestWidgetURL,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.widgets.requestWidgetURL',
			{ method: 'POST' },
			'completed',
		);
		return result;
	};
