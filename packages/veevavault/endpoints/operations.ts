import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { FileInput } from 'corsair/http';
import { resolveFileInput, toFileOutput } from 'corsair/http';
import {
	cleanVaultOutput,
	credentialsFrom,
	sendVaultRequest,
	VAULT_FILE_MAX_BYTES,
	vaultOrigin,
	vaultPageUrl,
} from '../client';
import type { VeevaVaultContext } from '../index';
import {
	getVeevaVaultInputSchema,
	getVeevaVaultOutputSchema,
	maskedIssuePath,
	veevavaultInputFields,
	veevavaultOperationFor,
} from './openapi-schema';
import type {
	VeevaVaultOperationId,
	VeevaVaultOperationInputs,
	VeevaVaultOperationOutputs,
} from './operation-types';

export type VeevaVaultOperationEndpoint<Id extends VeevaVaultOperationId> =
	CorsairEndpoint<
		VeevaVaultContext,
		VeevaVaultOperationInputs[Id],
		VeevaVaultOperationOutputs[Id]
	>;

function fieldsFor(fields: unknown, standard: Record<string, unknown>) {
	if (!fields || typeof fields !== 'object') return standard;
	const extras = Object.entries(fields);
	if (
		extras.some(
			([name]) =>
				!/^[A-Za-z][A-Za-z0-9_.]*$/.test(name) ||
				Object.hasOwn(standard, name) ||
				['file', 'fromTemplate', 'createDraft'].includes(name),
		)
	) {
		throw new Error(
			'Vault custom fields must use API names and cannot override standard parameters',
		);
	}
	return { ...standard, ...Object.fromEntries(extras) };
}

export function createVeevaVaultOperation<Id extends VeevaVaultOperationId>(
	id: Id,
): VeevaVaultOperationEndpoint<Id> {
	return async (ctx, input) => {
		const definition = veevavaultOperationFor(id);
		const data = getVeevaVaultInputSchema(id).safeParse(input ?? {});
		if (!data.success) {
			const issues = data.error.issues
				.slice(0, 4)
				.map(
					(issue) =>
						`${maskedIssuePath(id, issue.path, 'input') || 'input'}: ${issue.code}`,
				)
				.join(', ');
			throw new Error(`Invalid input for Veeva Vault ${id}: ${issues}`);
		}
		const creds = credentialsFrom(ctx.key);
		const origin = vaultOrigin(creds.domain);
		const path = definition.path.replace(/\{(\w+)\}/g, (_, name: string) => {
			const value = String(data.data[name]);
			if (value === '.' || value === '..')
				throw new Error('Invalid Vault route parameter');
			return encodeURIComponent(value);
		});
		const target =
			id === 'query.getPage'
				? vaultPageUrl(String(data.data.page), origin)
				: new URL(path, origin);
		const inputFields: Record<string, unknown> = {};
		for (const field of veevavaultInputFields(id)) {
			const value = data.data[field.name];
			if (value === undefined || value === null) continue;
			if (field.in === 'query')
				target.searchParams.set(field.wire, String(value));
			if (field.in === 'body' || field.in === 'rawBody')
				inputFields[field.wire] = value;
		}
		if (id === 'documents.createVersion') {
			if (inputFields.createDraft === 'uploadedContent' && !inputFields.file) {
				throw new Error('The Vault uploadedContent draft requires a file');
			}
			if (inputFields.createDraft === 'latestContent' && inputFields.file) {
				throw new Error('Omit the file when using Vault latestContent');
			}
		}
		if (id === 'workflows.list' || id === 'workflows.listTasks') {
			const selector = id === 'workflows.list' ? 'participant' : 'assignee__v';
			const hasRecord = target.searchParams.get('record_id__v');
			const hasObject = target.searchParams.get('object__v');
			if (!target.searchParams.get(selector) && !(hasRecord && hasObject)) {
				throw new Error(`Pass ${selector} or both object__v and record_id__v`);
			}
		}
		if (
			id.startsWith('records.') &&
			(id === 'records.update' ||
				id === 'records.delete' ||
				target.searchParams.has('idParam'))
		) {
			const key = target.searchParams.get('idParam') ?? 'id';
			const records = inputFields.records as Record<string, unknown>[];
			const identifiers = records.map((record) => {
				const value = record[key];
				return typeof value === 'number' || typeof value === 'string'
					? String(value).trim()
					: '';
			});
			if (
				identifiers.some((value) => !value) ||
				new Set(identifiers).size !== identifiers.length
			) {
				throw new Error(
					'Every Vault record needs a unique, nonempty identifier',
				);
			}
		}
		let body: string | FormData | URLSearchParams | undefined;
		if (definition.request === 'json') {
			body = JSON.stringify(
				definition.bodyField ? inputFields[definition.bodyField] : inputFields,
			);
		} else if (
			definition.request === 'form' ||
			definition.request === 'multipart'
		) {
			const { file, fields, ...standard } = inputFields;
			const scalar = fieldsFor(fields, standard);
			if (id === 'documents.create') {
				const linkedDocument = Boolean(scalar.source_document_id__v);
				const linkedVault = Boolean(scalar.source_vault_id__v);
				if (linkedDocument !== linkedVault) {
					throw new Error('A Vault CrossLink requires both source IDs');
				}
				if (
					[file, scalar.fromTemplate, linkedDocument].filter(Boolean).length > 1
				) {
					throw new Error(
						'Choose a file, a template, or a linked source to create a Vault document',
					);
				}
				if (
					!scalar.name__v &&
					!(
						file &&
						scalar.type__v === 'undefined__v' &&
						scalar.lifecycle__v === 'unclassified__v'
					)
				) {
					throw new Error('Pass name__v to create a Vault document');
				}
			}
			const form =
				definition.request === 'multipart'
					? new FormData()
					: new URLSearchParams();
			for (const [name, value] of Object.entries(scalar))
				form.append(name, String(value));
			if (file !== undefined && form instanceof FormData) {
				const resolved = await resolveFileInput(file as FileInput, {
					maxBytes: VAULT_FILE_MAX_BYTES,
				}).catch(() => {
					throw new Error(
						'Could not prepare the Vault file. Supply a readable, nonempty file of up to 25 MiB.',
					);
				});
				form.append('file', resolved.file, resolved.filename);
			}
			if (definition.request === 'form' && !Object.keys(scalar).length) {
				throw new Error('Pass at least one Vault field');
			}
			body = form;
		}
		const read =
			definition.method === 'GET' ||
			id.startsWith('query.') ||
			id === 'documentTypes.getCommonFields';
		const answer = await sendVaultRequest(creds, {
			method: definition.method,
			url: target,
			route: definition.path,
			body,
			json: definition.request === 'json',
			file: definition.response === 'file',
			read,
		});
		let output: unknown;
		if (answer.bytes) {
			output = toFileOutput(answer.bytes, answer.contentType, {
				text: id === 'documents.getVersionText',
				maxBytes: VAULT_FILE_MAX_BYTES,
			});
		} else if (!read && answer.status === 204 && answer.value === undefined) {
			output = { success: true, status: answer.status };
		} else {
			output = cleanVaultOutput(answer.value);
		}
		const schema = getVeevaVaultOutputSchema(id);
		let result = schema.safeParse(output);
		if (!result.success && !read) {
			result = schema.safeParse({
				success: true,
				status: answer.status,
				responseUnrecognized: true,
			});
		}
		if (!result.success)
			throw new Error(`Vault returned an invalid response for ${id}`);
		if (ctx.database) {
			await logEventFromContext(
				ctx,
				'veevavault.operation',
				{ operationId: id },
				'completed',
			);
		}
		return result.data as VeevaVaultOperationOutputs[Id];
	};
}
