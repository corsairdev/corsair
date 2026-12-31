import { z } from 'zod';

const product = z.enum(['letter', 'postcard']);
const service = z
	.enum([
		'first_class',
		'certified',
		'certified_err',
		'certified_green_card',
		'certified_restricted',
		'priority',
		'priority_express',
	])
	.describe(
		'USPS service. first_class; certified (tracked and signed for); certified_err (Certified with the signed return receipt as a PDF); certified_green_card (Certified with the paper receipt); certified_restricted (only the named person can sign); priority; priority_express. Postcards take first_class only.',
	);
const options = z
	.strictObject({
		color: z.boolean().optional().describe('Letters: print in color'),
		duplex: z
			.boolean()
			.optional()
			.describe('Letters: print on both sides. First-Class and Certified only'),
		size: z
			.enum(['4x6', '6x9', '6x11'])
			.optional()
			.describe('Postcards: the size in inches. Required for a postcard'),
	})
	.describe('Letters take color and duplex, postcards take size');

const addressInput = z.strictObject({
	name: z
		.string()
		.max(40)
		.optional()
		.describe('Person. Give name, organization or both'),
	organization: z.string().min(1).optional().describe('Company'),
	line1: z.string().min(1).max(64).describe('Street address or PO Box'),
	line2: z.string().min(1).max(64).optional().describe('Apartment or suite'),
	city: z.string().min(1),
	state: z
		.string()
		.regex(/^[A-Z]{2}$/)
		.describe('Two capital letters, such as GA'),
	zip: z
		.string()
		.regex(/^\d{5}(-\d{4})?$/)
		.describe('5 digits or ZIP+4, as text'),
});

const pdf = {
	pdf_url: z
		.string()
		.optional()
		.describe('Public https link to a PDF of up to 10 MiB, fetched once'),
	pdf_base64: z.string().optional().describe('The PDF itself, up to 10 MiB'),
};
const side = z.strictObject({
	text: z.string().max(60_000).optional().describe('Back only'),
	...pdf,
});
const document = z
	.strictObject({
		text: z
			.string()
			.max(60_000)
			.optional()
			.describe(
				'The words of the letter, from the greeting to the signature. The sender, the date and the recipient are added above it',
			),
		html: z
			.string()
			.optional()
			.describe(
				'The letter as HTML, with pictures and fonts as data: addresses',
			),
		...pdf,
		docx_base64: z.string().min(1).optional().describe('A Word file'),
		attachments: z
			.array(
				z.union([
					z.strictObject({ pdf_url: z.string().min(1) }),
					z.strictObject({ pdf_base64: z.string().min(1) }),
				]),
			)
			.min(1)
			.max(10)
			.optional()
			.describe('Letters: PDFs or photos to print behind the letter'),
		front: side.optional().describe('Postcards: a one-page PDF or a picture'),
		back: side.optional().describe('Postcards: the message, or a one-page PDF'),
	})
	.describe(
		'A letter takes one of text, html, pdf_url, pdf_base64 or docx_base64. A postcard takes front and back',
	);

// Strict on purpose: the API also knows `send: true`, which mails from a prepaid
// balance without a person looking. This plugin refuses it, so that nothing
// prints until somebody approves and pays.
const mailCreateInput = z.strictObject({
	idempotency_key: z
		.string()
		.min(1)
		.max(255)
		.regex(/^[\w.:-]+$/)
		.describe(
			'Your own name for this piece, such as invoice-1042. The same key with the same input returns the same draft, so a retry never makes a second one. Without an API key it needs at least 16 characters, such as a UUID',
		),
	product,
	service,
	options: options.optional(),
	from: addressInput.describe('Sender. USPS returns the piece here'),
	to: addressInput.describe('Recipient, in the United States'),
	document,
	reference: z
		.string()
		.max(40)
		.optional()
		.describe('Your own number for the piece. Never printed'),
	send_date: z
		.string()
		.regex(/^\d{4}-\d{2}-\d{2}$/)
		.optional()
		.describe('The day it should go to USPS, YYYY-MM-DD, up to 180 days ahead'),
	notify_email: z
		.email()
		.max(254)
		.optional()
		.describe(
			'Emails the approval link to this person if nobody has opened it. For runs nobody is watching',
		),
	return_url: z
		.string()
		.max(500)
		.optional()
		.describe('Where the Back button leads after the person approved'),
	allow_edits: z
		.boolean()
		.optional()
		.describe('false: the person can approve the piece but not change it'),
});

const mailGetInput = z.strictObject({
	id: z
		.string()
		.regex(/^mp_[a-z2-7]{20}$/)
		.describe('The id that mail.create returned'),
	token: z
		.string()
		.min(1)
		.optional()
		.describe(
			'Only for a piece made without an API key: the value of t in its mail_url',
		),
});

const quotesCreateInput = z.strictObject({
	product,
	service,
	options: options.optional(),
	pages: z
		.number()
		.int()
		.min(1)
		.max(94)
		.optional()
		.describe('Pages of the letter. Leave out for a postcard or with document'),
	document: z
		.strictObject({
			text: z.string().max(60_000).optional(),
			pdf_base64: z.string().optional(),
		})
		.optional()
		.describe('The letter itself, to count its pages. Instead of pages'),
});

// Replies. Open objects and plain strings for states: the API adds fields and
// states over time, and a read should not fail over a new one.
const quote = z.looseObject({
	product: z.string(),
	service: z.string(),
	options: z.looseObject({}),
	pages: z.number().nullable(),
	line_items: z.array(
		z.looseObject({
			code: z.string(),
			label: z.string(),
			amount_cents: z.number(),
		}),
	),
	total_cents: z.number().describe('The whole price in US cents'),
	currency: z.string(),
});
const address = z.looseObject({
	name: z.string().optional(),
	organization: z.string().optional(),
	line1: z.string(),
	line2: z.string().optional(),
	city: z.string(),
	state: z.string(),
	zip: z.string(),
});
const warning = z.looseObject({ code: z.string(), message: z.string() });
const mailpiece = z.looseObject({
	id: z.string(),
	mode: z
		.string()
		.describe('test (nothing is printed, mailed or charged) or live'),
	state: z
		.string()
		.describe(
			'draft, paid, screening, review, submitted, printed, mailed, in_transit, delivered, receipt_ready, canceled, failed, returned or refunded',
		),
	status: z
		.looseObject({ label: z.string(), person: z.string() })
		.describe('The state in words: person is one sentence for the sender'),
	product: z.string(),
	service: z.string(),
	pages: z.number().nullable(),
	from: address,
	to: address.describe('With corrections from the address check'),
	to_as_given: address
		.nullable()
		.describe('What you sent, when the address check changed it'),
	address_status: z.string().describe('deliverable, corrected or unconfirmed'),
	address_warning: warning
		.optional()
		.describe('Show it to the person before they approve'),
	return_address_warning: warning.optional(),
	unfilled_blanks: z
		.array(z.string())
		.optional()
		.describe('Blanks such as [Your Name] that would print as they are'),
	quote,
	total_cents: z.number().describe('The whole price in US cents'),
	approval_url: z
		.string()
		.nullable()
		.describe(
			'Private page of this piece. Hand it to the person exactly as it is: they see every page there, approve and pay. null once that is done',
		),
	mail_url: z.string().describe('Private page that follows the piece'),
	preview_url: z.string().describe('PDF of what prints'),
	receipt_url: z
		.string()
		.nullable()
		.describe('PDF of the signed return receipt (certified_err)'),
	tracking_number: z.string().nullable().describe('USPS tracking number'),
	cancelable: z.boolean(),
	cancel_until: z
		.string()
		.nullable()
		.describe('Until then the person can cancel on mail_url'),
	reference: z.string().nullable(),
	replaced_by: z
		.string()
		.optional()
		.describe('The person changed the piece: follow this id from now on'),
	timeline: z.array(
		z.looseObject({ at: z.string(), type: z.string(), note: z.string() }),
	),
	created_at: z.string(),
	updated_at: z.string(),
});

export const MailmanApiEndpointInputSchemas = {
	mailCreate: mailCreateInput,
	mailGet: mailGetInput,
	quotesCreate: quotesCreateInput,
} as const;

export const MailmanApiEndpointOutputSchemas = {
	mailCreate: mailpiece,
	mailGet: mailpiece,
	quotesCreate: quote,
} as const;

export type MailmanApiEndpointInputs = {
	[K in keyof typeof MailmanApiEndpointInputSchemas]: z.input<
		(typeof MailmanApiEndpointInputSchemas)[K]
	>;
};
export type MailmanApiEndpointOutputs = {
	[K in keyof typeof MailmanApiEndpointOutputSchemas]: z.output<
		(typeof MailmanApiEndpointOutputSchemas)[K]
	>;
};
