import { logEventFromContext } from 'corsair/core';
import type { BrevoQuery } from '../client';
import { makeBrevoRequest } from '../client';
import type { BrevoEndpoints } from '../index';
import { cacheContacts, contactCacheFields } from './contact-cache';
import { callBrevo, runBrevo } from './request';
import { BrevoEndpointInputSchemas, BrevoEndpointOutputSchemas } from './types';

function isNumericIdentifier(identifier: string | number): boolean {
	return typeof identifier === 'number' || /^\d+$/.test(identifier);
}

export const list: BrevoEndpoints['contactsList'] = async (ctx, input) => {
	const parsed = BrevoEndpointInputSchemas.contactsList.parse(input);
	const query: BrevoQuery = {};
	if (parsed?.limit !== undefined) query.limit = parsed.limit;
	if (parsed?.offset !== undefined) query.offset = parsed.offset;
	if (parsed?.modifiedSince) query.modifiedSince = parsed.modifiedSince;
	if (parsed?.createdSince) query.createdSince = parsed.createdSince;
	if (parsed?.sort) query.sort = parsed.sort;
	if (parsed?.segmentId !== undefined) query.segmentId = parsed.segmentId;
	// Brevo filters on listIds only and ignores a listId parameter.
	const listIds = [
		...(parsed?.listIds ?? []),
		...(parsed?.listId !== undefined ? [parsed.listId] : []),
	];
	if (listIds.length > 0) query.listIds = [...new Set(listIds)];

	const raw = await makeBrevoRequest<unknown>('contacts', ctx.key, {
		method: 'GET',
		query,
	});
	const response = BrevoEndpointOutputSchemas.contactsList.parse(raw);

	await cacheContacts(ctx, response.contacts);

	await logEventFromContext(
		ctx,
		'brevo.contacts.list',
		{ count: response.count ?? response.contacts?.length ?? 0 },
		'completed',
	);

	return response;
};

export const get: BrevoEndpoints['contactsGet'] = async (ctx, input) => {
	const parsed = BrevoEndpointInputSchemas.contactsGet.parse(input);
	const encodedIdentifier = encodeURIComponent(String(parsed.identifier));
	const raw = await makeBrevoRequest<unknown>(
		`contacts/${encodedIdentifier}`,
		ctx.key,
		{
			method: 'GET',
		},
	);
	const response = BrevoEndpointOutputSchemas.contactsGet.parse(raw);

	if (response.id && ctx.db?.contacts) {
		try {
			await ctx.db.contacts.upsertByEntityId(
				String(response.id),
				contactCacheFields(response),
			);
		} catch (error) {
			console.warn('Failed to save contact to database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'brevo.contacts.get',
		{ id: response.id, email: response.email },
		'completed',
	);

	return response;
};

export const create: BrevoEndpoints['contactsCreate'] = async (ctx, input) => {
	const parsed = BrevoEndpointInputSchemas.contactsCreate.parse(input);
	const body: Record<string, unknown> = {};
	if (parsed.email !== undefined) body.email = parsed.email;
	if (parsed.ext_id !== undefined) body.ext_id = parsed.ext_id;
	if (parsed.attributes) body.attributes = parsed.attributes;
	if (parsed.emailBlacklisted !== undefined)
		body.emailBlacklisted = parsed.emailBlacklisted;
	if (parsed.smsBlacklisted !== undefined)
		body.smsBlacklisted = parsed.smsBlacklisted;
	if (parsed.listIds) body.listIds = parsed.listIds;
	if (parsed.updateEnabled !== undefined)
		body.updateEnabled = parsed.updateEnabled;
	if (parsed.smtpBlacklistSender)
		body.smtpBlacklistSender = parsed.smtpBlacklistSender;

	const raw = await makeBrevoRequest<unknown>('contacts', ctx.key, {
		method: 'POST',
		body,
		requireJson: true,
	});
	// 201 carries the new id. With requireJson only a 204, which Brevo sends for
	// an existing contact it updated, comes back undefined.
	const response = BrevoEndpointOutputSchemas.contactsCreate.parse(
		raw === undefined && parsed.updateEnabled ? { updated: true } : raw,
	);

	if (response.id && ctx.db?.contacts) {
		try {
			await ctx.db.contacts.upsertByEntityId(String(response.id), {
				id: response.id,
				email: parsed.email,
				emailBlacklisted: parsed.emailBlacklisted,
				smsBlacklisted: parsed.smsBlacklisted,
				attributes: parsed.attributes,
			});
		} catch (error) {
			console.warn('Failed to save contact to database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'brevo.contacts.create',
		{ id: response.id, email: parsed.email },
		'completed',
	);

	return response;
};

export const update: BrevoEndpoints['contactsUpdate'] = async (ctx, input) => {
	const parsed = BrevoEndpointInputSchemas.contactsUpdate.parse(input);
	const { identifier, ...fields } = parsed;
	const body: Record<string, unknown> = {};
	if (fields.attributes) body.attributes = fields.attributes;
	if (fields.emailBlacklisted !== undefined)
		body.emailBlacklisted = fields.emailBlacklisted;
	if (fields.smsBlacklisted !== undefined)
		body.smsBlacklisted = fields.smsBlacklisted;
	if (fields.listIds) body.listIds = fields.listIds;
	if (fields.unlinkListIds) body.unlinkListIds = fields.unlinkListIds;
	if (fields.smtpBlacklistSender)
		body.smtpBlacklistSender = fields.smtpBlacklistSender;

	const encodedIdentifier = encodeURIComponent(String(identifier));
	await makeBrevoRequest<unknown>(`contacts/${encodedIdentifier}`, ctx.key, {
		method: 'PUT',
		body,
	});

	const refreshed = BrevoEndpointOutputSchemas.contactsGet.parse(
		await makeBrevoRequest<unknown>(`contacts/${encodedIdentifier}`, ctx.key, {
			method: 'GET',
		}),
	);

	if (ctx.db?.contacts) {
		try {
			await ctx.db.contacts.upsertByEntityId(
				String(refreshed.id),
				contactCacheFields(refreshed),
			);
		} catch (error) {
			console.warn('Failed to save contact to database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'brevo.contacts.update',
		{ identifier: String(identifier) },
		'completed',
	);

	return BrevoEndpointOutputSchemas.contactsUpdate.parse({ success: true });
};

export const deleteContact: BrevoEndpoints['contactsDelete'] = async (
	ctx,
	input,
) => {
	const parsed = BrevoEndpointInputSchemas.contactsDelete.parse(input);
	const encodedIdentifier = encodeURIComponent(String(parsed.identifier));

	let cachedId: string;
	if (isNumericIdentifier(parsed.identifier)) {
		cachedId = String(parsed.identifier);
	} else {
		const existing = BrevoEndpointOutputSchemas.contactsGet.parse(
			await makeBrevoRequest<unknown>(
				`contacts/${encodedIdentifier}`,
				ctx.key,
				{ method: 'GET' },
			),
		);
		cachedId = String(existing.id);
	}

	await makeBrevoRequest<unknown>(`contacts/${encodedIdentifier}`, ctx.key, {
		method: 'DELETE',
	});

	if (ctx.db?.contacts) {
		try {
			await ctx.db.contacts.deleteByEntityId(cachedId);
		} catch (error) {
			console.warn('Failed to delete contact from database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'brevo.contacts.delete',
		{ identifier: String(parsed.identifier) },
		'completed',
	);

	return BrevoEndpointOutputSchemas.contactsDelete.parse({ success: true });
};

export const createDoubleOptIn: BrevoEndpoints['contactsCreateDoubleOptIn'] =
	async (ctx, input) => {
		const body =
			BrevoEndpointInputSchemas.contactsCreateDoubleOptIn.parse(input);
		return runBrevo(ctx, BrevoEndpointOutputSchemas.contactsCreateDoubleOptIn, {
			name: 'contacts.createDoubleOptIn',
			path: 'contacts/doubleOptinConfirmation',
			method: 'POST',
			body,
			log: { templateId: body.templateId, listIds: body.includeListIds },
		});
	};

export const importContacts: BrevoEndpoints['contactsImport'] = async (
	ctx,
	input,
) => {
	const body = BrevoEndpointInputSchemas.contactsImport.parse(input);
	return callBrevo(ctx, BrevoEndpointOutputSchemas.contactsImport, {
		name: 'contacts.import',
		path: 'contacts/import',
		method: 'POST',
		body,
		log: { listIds: body.listIds },
	});
};
