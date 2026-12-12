import { logEventFromContext } from 'corsair/core';
import { makeTypeformRequest } from '../client';
import type { TypeformEndpoints } from '../index';
import type { TypeformEndpointOutputs } from './types';

/**
 * Build the webhook path with each dynamic segment encoded.
 *
 * The request layer only encodes `{placeholder}` path params, so values already
 * interpolated into the URL keep any `/`, `#`, `?` or `%` they contain. Typeform
 * accepts arbitrary webhook tags, so build the path here instead.
 */
const webhookPath = (formId: string, tag?: string): string => {
	const path = `/forms/${encodeURIComponent(formId)}/webhooks`;
	return tag === undefined ? path : `${path}/${encodeURIComponent(tag)}`;
};

export const list: TypeformEndpoints['webhooksConfigList'] = async (
	ctx,
	input,
) => {
	const response = await makeTypeformRequest<
		TypeformEndpointOutputs['webhooksConfigList']
	>(webhookPath(input.form_id), ctx.key);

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
	>(webhookPath(input.form_id, input.tag), ctx.key);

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
		>(webhookPath(form_id, tag), ctx.key, {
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
		// A form can hold several local rows for the same tag: a webhook deleted
		// while the pre-#1845 key bug was live left its row behind, and one
		// deleted from the Typeform dashboard then recreated under the same tag
		// is stored under a new webhook id. `search` returns rows in no
		// guaranteed order, so collect every match and remove them all once the
		// remote delete succeeds.
		const webhookEntityIds = new Set<string>();
		if (ctx.db.webhookConfigs) {
			try {
				const existing = await ctx.db.webhookConfigs.search({
					data: { tag: input.tag, form_id: input.form_id },
				});
				for (const row of existing) {
					if (row.entity_id) {
						webhookEntityIds.add(row.entity_id);
					}
				}
			} catch (error) {
				console.warn('Failed to look up webhook config in database:', error);
			}
		}

		const response = await makeTypeformRequest<
			TypeformEndpointOutputs['webhooksConfigDelete']
		>(webhookPath(input.form_id, input.tag), ctx.key, {
			method: 'DELETE',
		});

		if (ctx.db.webhookConfigs) {
			for (const entityId of webhookEntityIds) {
				try {
					const deleted =
						await ctx.db.webhookConfigs.deleteByEntityId(entityId);
					if (!deleted) {
						console.warn(
							`Typeform webhook config ${entityId} was not found in the local store; nothing to delete.`,
						);
					}
				} catch (error) {
					console.warn('Failed to delete webhook config from database:', error);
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
