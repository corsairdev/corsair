import type { Item, ItemCategory } from '@1password/sdk';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse } from 'corsair/http';
import { ApiError } from 'corsair/http';
import type { OnePasswordEndpoints } from '..';
import { makeOnePasswordRequest, OnePasswordAPIError } from '../client';
import {
	decodeContent,
	encodeContent,
	findFileAttributes,
	getServiceAccountClient,
	itemFiles,
	requireServiceAccount,
	toConnectItem,
} from '../sdk-client';
import type { FileInfo, OnePasswordEndpointOutputs } from './types';

// Files attached to items, and DOCUMENT items. Connect can list and read
// files; writing them needs a service account. Event logs carry ids and
// sizes only: never content, file names or titles (the caller's own text).

type ConnectFile = {
	id: string;
	name: string;
	size: number;
	content?: string;
	section?: { id: string };
};

function fromConnectFile(file: ConnectFile): FileInfo {
	return {
		id: file.id,
		name: file.name,
		size: file.size,
		...(file.section ? { section: { id: file.section.id } } : {}),
	};
}

export const list: OnePasswordEndpoints['filesList'] = async (ctx, input) => {
	let response: OnePasswordEndpointOutputs['filesList'];
	if (ctx.options.connectUrl) {
		const files = await makeOnePasswordRequest<ConnectFile[]>(
			ctx.options.connectUrl,
			`v1/vaults/${input.vaultId}/items/${input.itemId}/files`,
			ctx.key,
			{ method: 'GET' },
		);
		response = files.map(fromConnectFile);
	} else {
		const client = await getServiceAccountClient(ctx.key);
		response = itemFiles(await client.items.get(input.vaultId, input.itemId));
	}

	await logEventFromContext(ctx, 'onepassword.files.list', input, 'completed');
	return response;
};

export const read: OnePasswordEndpoints['filesRead'] = async (ctx, input) => {
	const encoding = input.encoding ?? 'base64';
	let response: OnePasswordEndpointOutputs['filesRead'];
	if (ctx.options.connectUrl) {
		const connectUrl = ctx.options.connectUrl;
		const path = `v1/vaults/${input.vaultId}/items/${input.itemId}/files/${input.fileId}`;
		// inline_files puts the content in the reply, base64-encoded, but only
		// up to the server's OP_MAX_INLINE_FILE_SIZE_KB: above it Connect leaves
		// content out (or answers 413), and the bytes come from /content.
		let file: ConnectFile;
		try {
			file = await makeOnePasswordRequest<ConnectFile>(
				connectUrl,
				path,
				ctx.key,
				{ method: 'GET', query: { inline_files: true } },
			);
		} catch (error) {
			if (!(error instanceof ApiError && error.status === 413)) throw error;
			file = await makeOnePasswordRequest<ConnectFile>(
				connectUrl,
				path,
				ctx.key,
				{ method: 'GET' },
			);
		}
		const bytes =
			typeof file.content === 'string'
				? new Uint8Array(Buffer.from(file.content, 'base64'))
				: (
						await makeOnePasswordRequest<BinaryResponse>(
							connectUrl,
							`${path}/content`,
							ctx.key,
							{ method: 'GET', responseType: 'binary' },
						)
					).bytes;
		response = {
			...fromConnectFile(file),
			encoding,
			content: encodeContent(bytes, encoding),
		};
	} else {
		const client = await getServiceAccountClient(ctx.key);
		const item = await client.items.get(input.vaultId, input.itemId);
		const attributes = findFileAttributes(item, input.fileId);
		const bytes = await client.items.files.read(
			input.vaultId,
			input.itemId,
			attributes,
		);
		const info = itemFiles(item).find((file) => file.id === input.fileId);
		response = {
			...(info ?? {
				id: attributes.id,
				name: attributes.name,
				size: attributes.size,
			}),
			encoding,
			content: encodeContent(bytes, encoding),
		};
	}

	await logEventFromContext(
		ctx,
		'onepassword.files.read',
		{ vaultId: input.vaultId, itemId: input.itemId, fileId: input.fileId },
		'completed',
	);
	return response;
};

function slug(name: string): string {
	return (
		name
			.toLowerCase()
			.replace(/[^a-z0-9]+/g, '_')
			.replace(/^_+|_+$/g, '') || 'file'
	);
}

/** A field id not yet used by a field or file on the item. */
function freeFieldId(item: Item, wanted: string): string {
	const used = new Set([
		...item.fields.map((field) => field.id),
		...(item.files ?? []).map((file) => file.fieldId),
	]);
	let id = wanted;
	let n = 2;
	while (used.has(id)) id = `${wanted}_${n++}`;
	return id;
}

export const attach: OnePasswordEndpoints['filesAttach'] = async (
	ctx,
	input,
) => {
	requireServiceAccount(ctx.options.connectUrl, 'files.attach');
	const content = decodeContent(input.content, input.encoding);
	const client = await getServiceAccountClient(ctx.key);
	const item = await client.items.get(input.vaultId, input.itemId);
	const sectionId = input.sectionId ?? 'attachments';
	const fieldId = input.fieldId ?? freeFieldId(item, slug(input.name));
	// attach() refuses an item that differs from the stored one ("cannot
	// update items through other functions than Items.Put"), so a missing
	// section is saved with put() first; attach() then takes the item put()
	// returns. Without this, 1Password would add the section with no title.
	const target: Item = item.sections.some((s) => s.id === sectionId)
		? item
		: await client.items.put({
				...item,
				sections: [
					...item.sections,
					{ id: sectionId, title: input.sectionTitle ?? 'Attachments' },
				],
			});
	const updated = await client.items.files.attach(target, {
		name: input.name,
		content,
		sectionId,
		fieldId,
	});
	const file = itemFiles(updated).find(
		(f) => f.fieldId === fieldId && f.section?.id === sectionId,
	);

	await logEventFromContext(
		ctx,
		'onepassword.files.attach',
		{
			vaultId: input.vaultId,
			itemId: input.itemId,
			size: content.byteLength,
		},
		'completed',
	);
	return { item: toConnectItem(updated), ...(file ? { file } : {}) };
};

export const deleteFile: OnePasswordEndpoints['filesDelete'] = async (
	ctx,
	input,
) => {
	requireServiceAccount(ctx.options.connectUrl, 'files.delete');
	const client = await getServiceAccountClient(ctx.key);
	const item = await client.items.get(input.vaultId, input.itemId);
	const file = item.files?.find((f) => f.attributes.id === input.fileId);
	if (!file) {
		if (item.document?.id === input.fileId) {
			throw new OnePasswordAPIError(
				"This is a DOCUMENT item's own file, which can't be removed: replace it with files.replaceDocument or delete the item.",
				'DOCUMENT_FILE',
			);
		}
		throw new OnePasswordAPIError(
			`Item ${item.id} has no file ${input.fileId}. files.list shows the item's files.`,
			'FILE_NOT_FOUND',
		);
	}
	await client.items.files.delete(item, file.sectionId, file.fieldId);

	await logEventFromContext(
		ctx,
		'onepassword.files.delete',
		input,
		'completed',
	);
	return { success: true };
};

export const createDocument: OnePasswordEndpoints['filesCreateDocument'] =
	async (ctx, input) => {
		requireServiceAccount(ctx.options.connectUrl, 'files.createDocument');
		const content = decodeContent(input.content, input.encoding);
		const client = await getServiceAccountClient(ctx.key);
		const item = await client.items.create({
			category: 'Document' as ItemCategory,
			vaultId: input.vaultId,
			title: input.title,
			document: { name: input.name, content },
		});
		const file = itemFiles(item).find((f) => f.document);

		await logEventFromContext(
			ctx,
			'onepassword.files.createDocument',
			{
				vaultId: input.vaultId,
				itemId: item.id,
				size: content.byteLength,
			},
			'completed',
		);
		return { item: toConnectItem(item), ...(file ? { file } : {}) };
	};

export const replaceDocument: OnePasswordEndpoints['filesReplaceDocument'] =
	async (ctx, input) => {
		requireServiceAccount(ctx.options.connectUrl, 'files.replaceDocument');
		const content = decodeContent(input.content, input.encoding);
		const client = await getServiceAccountClient(ctx.key);
		const item = await client.items.get(input.vaultId, input.itemId);
		if (String(item.category) !== 'Document') {
			throw new OnePasswordAPIError(
				'files.replaceDocument works on DOCUMENT items only. To add a file to another item, use files.attach.',
				'NOT_A_DOCUMENT',
			);
		}
		const updated = await client.items.files.replaceDocument(item, {
			name: input.name,
			content,
		});
		const file = itemFiles(updated).find((f) => f.document);

		await logEventFromContext(
			ctx,
			'onepassword.files.replaceDocument',
			{
				vaultId: input.vaultId,
				itemId: input.itemId,
				size: content.byteLength,
			},
			'completed',
		);
		return { item: toConnectItem(updated), ...(file ? { file } : {}) };
	};
