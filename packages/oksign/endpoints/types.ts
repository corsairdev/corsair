import { z } from 'zod';

const doc = z
	.string()
	.regex(
		/^\d{4,8}-[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$/,
	);
const signer = z.string().regex(/^bt_\d{8}-\d{4}-\d{4}-\d{4}-\d{12}$/);
const httpsOrEmpty = z
	.string()
	.refine((value) => value === '' || /^https:\/\/[^\s]{1,200}$/.test(value));

export const EndpointInputSchemas = {
	'documents.exists': z.object({ document_id: doc }),
	'documents.active': z.object({}),
	'documents.remove': z.object({ document_id: doc }),
	'documents.upload': z.object({
		filename: z.string().regex(/^[A-Za-z0-9._-]{1,60}\.pdf$/),
		pdf_base64: z
			.string()
			.min(8)
			.max(16777216)
			.describe('The PDF file, base64 encoded (at most 12 MB decoded).'),
	}),
	'documents.linked': z.object({ document_id: doc }),
	'forms.upload': z.object({
		document_id: doc,
		field_name: z.string().regex(/^[A-Za-z0-9_]{1,40}$/),
	}),
	'notifications.upload': z.object({
		document_id: doc,
		signer_id: signer,
		subject: z.string().trim().min(1).max(120),
		body: z.string().trim().min(1).max(500),
	}),
	'sessions.create': z.object({
		document_id: doc,
		return_url: httpsOrEmpty.optional(),
	}),
	'briefcases.retrieve': z.object({ document_id: doc }),
	'briefcases.remove': z.object({ document_id: doc }),
	'signexpress.remove': z.object({ token: doc }),
	'credits.retrieve': z.object({}),
	'contacts.retrieve': z.object({}),
	'contacts.upload': z.object({
		name: z.string().trim().min(1).max(80),
		email: z.string().trim().min(3).max(160),
	}),
	'contacts.remove': z.object({
		name: z.string().trim().min(1).max(80),
		email: z.string().trim().min(3).max(160),
	}),
	'users.retrieve': z.object({}),
	'tokens.update': z.object({
		callback_url: httpsOrEmpty,
		return_url: httpsOrEmpty,
		webhook_url: httpsOrEmpty,
	}),
} as const;

const id = z.object({ id: z.string() });
const ok = z.object({ ok: z.boolean() });
const count = z.object({ count: z.number() });

export const EndpointOutputSchemas = {
	'documents.exists': z.object({
		exists: z.boolean(),
		filename: z.string().optional(),
	}),
	'documents.active': z.object({
		documents: z.array(
			z.object({
				id: z.string(),
				filename: z.string(),
				status: z.number(),
				signatures_required: z.number(),
				signatures_valid: z.number(),
			}),
		),
	}),
	'documents.remove': ok,
	'documents.upload': id,
	'documents.linked': z.object({
		source_id: z.string(),
		signed_id: z.string().optional(),
	}),
	'forms.upload': ok,
	'notifications.upload': ok,
	'sessions.create': z.object({
		token: z.string(),
		url: z.string().optional(),
	}),
	'briefcases.retrieve': z.object({
		name: z.string(),
		document_ids: z.array(z.string()),
	}),
	'briefcases.remove': ok,
	'signexpress.remove': ok,
	'credits.retrieve': z.object({
		quantity: z.number(),
		subscription: z.string(),
		paid: z.boolean(),
		valid_until: z.string(),
	}),
	'contacts.retrieve': z.object({
		contacts: z.array(z.object({ name: z.string(), group: z.string() })),
	}),
	'contacts.upload': count,
	'contacts.remove': count,
	'users.retrieve': z.object({
		users: z.array(
			z.object({ name: z.string(), role: z.string(), status: z.string() }),
		),
	}),
	'tokens.update': ok,
} as const;
