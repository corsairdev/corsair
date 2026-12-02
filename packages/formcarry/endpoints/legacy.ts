import { z } from 'zod';
import { operation } from './operation';

const formId = z
	.string()
	.min(1)
	.refine((value) => value !== '.' && value !== '..');
const acknowledgement = z
	.object({
		code: z.literal(200),
		type: z.literal('success'),
		title: z.string().nullish(),
		message: z.string().nullish(),
	})
	.passthrough();

export const legacyOperations = {
	'legacy.verify': operation(
		'legacy.verify',
		'GET',
		'/api/auth',
		z.object({}),
		z
			.object({ status: z.literal('success'), message: z.string().nullish() })
			.passthrough(),
		'read',
		'Call the legacy auth route. It answers success for any key, so use auth.verify to check a key',
		{ legacy: true },
	),
	'legacy.createForm': operation(
		'legacy.createForm',
		'PUT',
		'/api/form',
		z.object({
			body: z.object({
				name: z.string().min(1),
				email: z.string().optional(),
				returnUrl: z.url().optional(),
				failUrl: z.url().optional(),
				returnParams: z.boolean().optional(),
				googleRecaptcha: z.string().optional(),
				webhook: z.url().optional(),
				retention: z.boolean().optional(),
				thankYouPage_theme: z.enum(['Fancy', 'Formal', 'Sweet']).optional(),
				thankYouPage_headline: z.string().optional(),
				thankYouPage_message: z.string().optional(),
				thankYouPage_mode: z.enum(['Dark', 'System', 'Light']).optional(),
				thankYouPage_returnText: z.string().optional(),
				thankYouPage_returnUrl: z.url().optional(),
				selfEmail_theme: z.enum(['Fancy', 'Formal', 'Custom']).optional(),
				selfEmail_code: z.string().optional(),
				selfEmail_from: z.string().optional(),
				selfEmail_subject: z.string().optional(),
				selfEmail_sendOnSpam: z.boolean().optional(),
				autoResponse: z.boolean().optional(),
				autoResponse_from: z.string().optional(),
				autoResponse_theme: z.enum(['Fancy', 'Formal', 'Custom']).optional(),
				autoResponse_subject: z.string().optional(),
				autoResponse_message: z.string().optional(),
				autoResponse_code: z.string().optional(),
			}),
		}),
		acknowledgement.extend({ formUrl: z.string().nullish() }),
		'write',
		'Create a form with the legacy API',
		{ legacy: true, json: true },
	),
	'legacy.deleteForm': operation(
		'legacy.deleteForm',
		'DELETE',
		'/api/form/{form_id}',
		z.object({ form_id: formId }),
		acknowledgement,
		'destructive',
		'Delete a form with the legacy API',
		{ legacy: true, path: ['form_id'], remove: 'form' },
	),
	'legacy.listSubmissions': operation(
		'legacy.listSubmissions',
		'GET',
		'/api/form/{form_id}/submissions',
		z.object({
			form_id: formId,
			page: z.number().int().positive().optional(),
			limit: z.number().int().positive().max(50).optional(),
			sort: z.string().optional(),
			filter: z.string().optional(),
		}),
		z
			.object({
				form: z.string().nullish(),
				results: z.number().nullish(),
				pagination: z
					.object({
						current_page: z.number().nullish(),
						previous_page: z.number().nullish(),
						next_page: z.number().nullish(),
						total_page: z.number().nullish(),
						total_submissions: z.number().nullish(),
					})
					.passthrough()
					.nullish(),
				submissions: z.array(
					z.object({ _id: z.string().nullish() }).passthrough(),
				),
			})
			.passthrough(),
		'read',
		'List form submissions with legacy page numbers',
		{
			legacy: true,
			path: ['form_id'],
			query: ['page', 'limit', 'sort', 'filter'],
		},
	),
} as const;
