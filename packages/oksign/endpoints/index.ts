import type { OksignContext } from '..';
import {
	docIdPattern,
	oksignCall,
	oksignDocId,
	oksignEmail,
	oksignKey,
	oksignName,
	oksignOk,
	oksignPdf,
	oksignRecord,
	oksignSignerId,
	oksignUrl,
} from '../client';
import { EndpointInputSchemas } from './types';

function text(value: unknown, max = 80): string {
	return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

function count(value: unknown): number {
	return typeof value === 'number' && Number.isFinite(value) ? value : 0;
}

function rows(value: unknown): unknown[] {
	return Array.isArray(value) ? value : [];
}

function idOrEmpty(value: unknown): string {
	return typeof value === 'string' && docIdPattern.test(value) ? value : '';
}

async function read(
	ctx: OksignContext,
	path: string,
	headers: Record<string, string> = {},
): Promise<Record<string, unknown>> {
	return oksignOk(
		await oksignCall({
			key: oksignKey(ctx.key),
			method: 'GET',
			path,
			headers,
		}),
	);
}

export const oksignEndpointsNested = {
	documents: {
		exists: async (ctx: OksignContext, input: { document_id: string }) => {
			const body = await oksignCall({
				key: oksignKey(ctx.key),
				method: 'GET',
				path: '/document/exists',
				headers: { 'x-oksign-docid': oksignDocId(input.document_id) },
			});
			const row = oksignRecord(body);
			if (!row) throw new Error('OKSign response is invalid');
			if (row.status === 'FAILED') return { exists: false };
			const reason = oksignRecord(row.reason);
			const filename = text(reason?.filename, 80);
			return filename ? { exists: true, filename } : { exists: true };
		},
		active: async (ctx: OksignContext) => {
			const row = await read(ctx, '/documents/active');
			const documents = rows(row.reason).flatMap((item) => {
				const doc = oksignRecord(item);
				const id = idOrEmpty(doc?.docid);
				if (!id) return [];
				return [
					{
						id,
						filename: text(doc?.filename, 80),
						status: count(doc?.status),
						signatures_required: count(doc?.nbrOfSigaturesRequired),
						signatures_valid: count(doc?.nbrOfSigaturesValid),
					},
				];
			});
			return { documents };
		},
		remove: async (ctx: OksignContext, input: { document_id: string }) => {
			oksignOk(
				await oksignCall({
					key: oksignKey(ctx.key),
					method: 'DELETE',
					path: '/document/remove',
					headers: { 'x-oksign-docid': oksignDocId(input.document_id) },
				}),
			);
			return { ok: true };
		},
		upload: async (
			ctx: OksignContext,
			input: { filename: string; pdf_base64: string },
		) => {
			const parsed = EndpointInputSchemas['documents.upload'].parse(input);
			const row = oksignOk(
				await oksignCall({
					key: oksignKey(ctx.key),
					method: 'POST',
					path: '/document/upload',
					headers: { 'x-oksign-filename': parsed.filename },
					body: oksignPdf(parsed.pdf_base64),
					mediaType: 'application/pdf',
				}),
			);
			const id = idOrEmpty(row.reason);
			if (!id) throw new Error('OKSign request failed');
			return { id };
		},
		linked: async (ctx: OksignContext, input: { document_id: string }) => {
			const row = await read(ctx, '/linkedlist/retrieve', {
				'x-oksign-docid': oksignDocId(input.document_id),
			});
			const reason = oksignRecord(row.reason);
			const source = idOrEmpty(reason?.source_docid);
			const signed = idOrEmpty(reason?.signed_docid);
			if (!source) throw new Error('OKSign request failed');
			return signed
				? { source_id: source, signed_id: signed }
				: { source_id: source };
		},
	},
	forms: {
		upload: async (
			ctx: OksignContext,
			input: { document_id: string; field_name: string },
		) => {
			oksignOk(
				await oksignCall({
					key: oksignKey(ctx.key),
					method: 'POST',
					path: '/formdesc/upload',
					headers: { 'x-oksign-docid': oksignDocId(input.document_id) },
					body: {
						reusable: false,
						fields: [
							{
								inputtype: 'Text',
								name: input.field_name,
								required: true,
								pagenbr: 0,
								posX: 100,
								posY: 100,
								width: 200,
								height: 20,
							},
						],
					},
					mediaType: 'application/json',
				}),
			);
			return { ok: true };
		},
	},
	notifications: {
		upload: async (
			ctx: OksignContext,
			input: {
				document_id: string;
				signer_id: string;
				subject: string;
				body: string;
			},
		) => {
			oksignOk(
				await oksignCall({
					key: oksignKey(ctx.key),
					method: 'POST',
					path: '/notifications/upload',
					headers: { 'x-oksign-docid': oksignDocId(input.document_id) },
					body: {
						notifications: {
							smtp: {
								to: [oksignSignerId(input.signer_id)],
								subject: input.subject.trim(),
								body: input.body.trim(),
								delay: 0,
								repeat: 0,
							},
						},
					},
					mediaType: 'application/json',
				}),
			);
			return { ok: true };
		},
	},
	sessions: {
		create: async (
			ctx: OksignContext,
			input: { document_id: string; return_url?: string },
		) => {
			const row = oksignOk(
				await oksignCall({
					key: oksignKey(ctx.key),
					method: 'POST',
					path: '/editorexpress/create',
					body: {
						list: [oksignDocId(input.document_id)],
						...(input.return_url === undefined
							? {}
							: { returnurl: oksignUrl(input.return_url) }),
					},
					mediaType: 'application/json',
				}),
			);
			const reason = oksignRecord(row.reason);
			const token = idOrEmpty(reason?.token);
			if (!token) throw new Error('OKSign request failed');
			const url =
				typeof reason?.url === 'string' &&
				reason.url.startsWith('https://www.oksign.be/')
					? reason.url
					: undefined;
			return url ? { token, url } : { token };
		},
	},
	briefcases: {
		retrieve: async (ctx: OksignContext, input: { document_id: string }) => {
			const row = await read(ctx, '/briefcase/retrieve', {
				'x-oksign-docid': oksignDocId(input.document_id),
			});
			const reason = oksignRecord(row.reason);
			return {
				name: text(reason?.packagename, 120),
				document_ids: rows(reason?.list).flatMap((item) => {
					const id = idOrEmpty(item);
					return id ? [id] : [];
				}),
			};
		},
		remove: async (ctx: OksignContext, input: { document_id: string }) => {
			oksignOk(
				await oksignCall({
					key: oksignKey(ctx.key),
					method: 'DELETE',
					path: '/briefcase/remove',
					headers: { 'x-oksign-docid': oksignDocId(input.document_id) },
				}),
			);
			return { ok: true };
		},
	},
	signexpress: {
		remove: async (ctx: OksignContext, input: { token: string }) => {
			oksignOk(
				await oksignCall({
					key: oksignKey(ctx.key),
					method: 'DELETE',
					path: '/signexpress/remove',
					headers: { 'x-oksign-token': oksignDocId(input.token) },
				}),
			);
			return { ok: true };
		},
	},
	credits: {
		retrieve: async (ctx: OksignContext) => {
			const row = await read(ctx, '/credits/retrieve');
			const reason = oksignRecord(row.reason) ?? row;
			return {
				quantity: count(reason.quantity),
				subscription: text(reason.subscription, 20),
				paid: reason.paid === true,
				valid_until: text(reason.validuntil, 40),
			};
		},
	},
	contacts: {
		retrieve: async (ctx: OksignContext) => {
			const row = await read(ctx, '/contacts/retrieve');
			return {
				contacts: rows(row.reason).flatMap((item) => {
					const contact = oksignRecord(item);
					const name = text(contact?.name, 80);
					if (!name) return [];
					return [{ name, group: text(contact?.group, 40) }];
				}),
			};
		},
		upload: async (
			ctx: OksignContext,
			input: { name: string; email: string },
		) => {
			const row = oksignOk(
				await oksignCall({
					key: oksignKey(ctx.key),
					method: 'POST',
					path: '/contacts/upload',
					body: [
						{ name: oksignName(input.name), email: oksignEmail(input.email) },
					],
					mediaType: 'application/json',
				}),
			);
			return { count: count(row.reason) };
		},
		remove: async (
			ctx: OksignContext,
			input: { name: string; email: string },
		) => {
			const row = oksignOk(
				await oksignCall({
					key: oksignKey(ctx.key),
					method: 'POST',
					path: '/contacts/remove',
					body: [
						{ name: oksignName(input.name), email: oksignEmail(input.email) },
					],
					mediaType: 'application/json',
				}),
			);
			return { count: count(row.reason) };
		},
	},
	users: {
		retrieve: async (ctx: OksignContext) => {
			const row = await read(ctx, '/users/retrieve');
			return {
				users: rows(row.reason).flatMap((item) => {
					const user = oksignRecord(item);
					const name = text(user?.name, 80);
					if (!name) return [];
					return [
						{
							name,
							role: text(user?.role, 20),
							status: text(user?.status, 20),
						},
					];
				}),
			};
		},
	},
	tokens: {
		update: async (
			ctx: OksignContext,
			input: { callback_url: string; return_url: string; webhook_url: string },
		) => {
			oksignOk(
				await oksignCall({
					key: oksignKey(ctx.key),
					method: 'POST',
					path: '/orgtokeninfo/update',
					body: {
						callbackurl: oksignUrl(input.callback_url),
						returnurl: oksignUrl(input.return_url),
						webhookurl: oksignUrl(input.webhook_url),
					},
					mediaType: 'application/json',
				}),
			);
			return { ok: true };
		},
	},
} as const;
