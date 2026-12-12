import { logEventFromContext } from 'corsair/core';
import { makeTypeformRequest } from '../client';
import type { TypeformEndpoints } from '../index';
import type { TypeformEndpointOutputs } from './types';

const webhooksPath = (formId: string, tag?: string) => {
	const base = `/forms/${encodeURIComponent(formId)}/webhooks`;
	return tag === undefined ? base : `${base}/${encodeURIComponent(tag)}`;
};

export const list: TypeformEndpoints['webhooksConfigList'] = async (
	ctx,
	input,
) => {
	const response = await makeTypeformRequest<
		TypeformEndpointOutputs['webhooksConfigList']
	>(webhooksPath(input.form_id), ctx.key);

	if (response.webhooks && ctx.db.webhookConfigs) {
		for (const webhook of response.webhooks) {
			const id = webhook.id;
			if (id) {
				try {
					// id narrowed to string; spread + override to satisfy DB entity requirement
					await ctx.db.webhookConfigs.upsertByEntityId(id, { ...webhook, id });
				} catch (error) {
					console.warn('Failed to save webhook config to database:', error);
				}
			}
		}
	}

	await logEventFromContext(
		ctx,
		'typeform.webhooksConfig.list',
		{ form_id: input.form_id },
		'completed',
	);

	return response;
};

export const get: TypeformEndpoints['webhooksConfigGet'] = async (
	ctx,
	input,
) => {
	const response = await makeTypeformRequest<
		TypeformEndpointOutputs['webhooksConfigGet']
	>(webhooksPath(input.form_id, input.tag), ctx.key);

	const id = response.id;
	if (id && ctx.db.webhookConfigs) {
		try {
			// id narrowed to string; spread + override to satisfy DB entity requirement
			await ctx.db.webhookConfigs.upsertByEntityId(id, { ...response, id });
		} catch (error) {
			console.warn('Failed to save webhook config to database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'typeform.webhooksConfig.get',
		{ form_id: input.form_id, tag: input.tag },
		'completed',
	);

	return response;
};

export const createOrUpdate: TypeformEndpoints['webhooksConfigCreateOrUpdate'] =
	async (ctx, input) => {
		const { form_id, tag, ...body } = input;
		const response = await makeTypeformRequest<
			TypeformEndpointOutputs['webhooksConfigCreateOrUpdate']
		>(webhooksPath(form_id, tag), ctx.key, {
			method: 'PUT',
			body: body,
		});

		const id = response.id;
		if (id && ctx.db.webhookConfigs) {
			try {
				// id narrowed to string; spread + override to satisfy DB entity requirement
				await ctx.db.webhookConfigs.upsertByEntityId(id, { ...response, id });
			} catch (error) {
				console.warn('Failed to save webhook config to database:', error);
			}
		}

		await logEventFromContext(
			ctx,
			'typeform.webhooksConfig.createOrUpdate',
			{ form_id, tag },
			'completed',
		);

		return response;
	};

export const deleteWebhookConfig: TypeformEndpoints['webhooksConfigDelete'] =
	async (ctx, input) => {
		// Look up DB entity IDs before deletion so we can remove every matching local row.
		let webhookEntityIds: string[] = [];
		if (ctx.db.webhookConfigs) {
			try {
				const existing = await ctx.db.webhookConfigs.search({
					data: { tag: input.tag, form_id: input.form_id },
				});
				webhookEntityIds = existing
					.map((row) => row.entity_id)
					.filter((entityId): entityId is string => Boolean(entityId));
			} catch {
				// ignore — best-effort pre-fetch
			}
		}

		const response = await makeTypeformRequest<
			TypeformEndpointOutputs['webhooksConfigDelete']
		>(webhooksPath(input.form_id, input.tag), ctx.key, {
			method: 'DELETE',
		});

		if (ctx.db.webhookConfigs) {
			for (const entityId of webhookEntityIds) {
				try {
					const deleted =
						await ctx.db.webhookConfigs.deleteByEntityId(entityId);
					if (!deleted) {
						console.warn(
							`Webhook config entity ${entityId} was not deleted from the database`,
						);
					}
				} catch (error) {
					console.warn(
						'Failed to delete webhook config from database:',
						error,
					);
				}
			}
		}

		await logEventFromContext(
			ctx,
			'typeform.webhooksConfig.delete',
			{ form_id: input.form_id, tag: input.tag },
			'completed',
		);

		return response;
	};
