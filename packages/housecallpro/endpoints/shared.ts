import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestAuth } from '../client';
import type { HousecallProContext } from '../index';
import { inputError } from './input-error';
import { refusals } from './reply';

export const id = z.string().regex(/^[A-Za-z0-9_-]+$/);
export const text = z.string().trim().min(1);
export const dateTime = z.iso.datetime({ local: true, offset: true });
export const number = z.union([
	z.number(),
	z.string().regex(/^-?\d+(\.\d+)?$/),
]);
export const record = z.looseObject({ id: text });
export const named = record.extend({ name: z.string().nullish() });
export const person = record.extend({
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	email: z.string().nullish(),
});
export const address = record.extend({
	street: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	zip: z.string().nullish(),
});
export const addressInput = z.strictObject({
	street: text,
	street_line_2: text.optional(),
	city: text,
	state: text,
	zip: text,
	country: text,
});
export const coordinate = z.union([z.number(), text]);
export const customerFields = {
	first_name: text.optional(),
	last_name: text.optional(),
	email: z.email().optional(),
	company: text.optional(),
	mobile_number: text.optional(),
	home_number: text.optional(),
	work_number: text.optional(),
	notifications_enabled: z.boolean().optional(),
	tags: z.array(text).optional(),
	lead_source: text.optional(),
	notes: text.optional(),
};
export const job = record.extend({
	invoice_number: z.union([z.string(), z.number()]).nullish(),
	work_status: z.string().nullish(),
	description: z.string().nullish(),
	total_amount: number.nullish(),
	customer: person.nullish(),
	address: address.nullish(),
});
export const lead = record.extend({
	number: number.nullish(),
	status: z.string().nullish(),
	total_amount: number.nullish(),
	customer: person.nullish(),
});
export const option = named.extend({
	option_number: z.union([z.string(), z.number()]).nullish(),
	total_amount: number.nullish(),
	approval_status: z.string().nullish(),
	status: z.string().nullish(),
});
export const estimate = record.extend({
	estimate_number: z.union([z.string(), z.number()]).nullish(),
	work_status: z.string().nullish(),
	customer: person.nullish(),
	options: z.array(option).nullish(),
});
export const invoice = record.extend({
	status: z.string().nullish(),
	amount: number.nullish(),
	due_amount: number.nullish(),
});
export const line = named.extend({
	quantity: number.nullish(),
	unit_price: number.nullish(),
});
/** The answers to a price form that works out the price of a line item. */
const pricingForm = z.strictObject({
	id,
	fields: z
		.array(
			z.strictObject({
				id,
				value: z.number().optional(),
				options: z.array(z.strictObject({ id })).optional(),
			}),
		)
		.optional(),
});
export const lineInput = z.strictObject({
	name: text,
	description: text.optional(),
	quantity: z.number().positive().optional(),
	unit_price: z.number().optional(),
	unit_cost: z.number().optional(),
	taxable: z.boolean().optional(),
});
/** What a line item can also say when it is not part of a new job or estimate. */
export const lineKind = {
	kind: z
		.enum([
			'materials',
			'labor',
			'fixed gratuity',
			'fixed discount',
			'percent discount',
		])
		.optional(),
	service_item_id: id.optional(),
	service_item_type: z
		.enum(['market_place', 'organizational', 'pricebook_material'])
		.optional(),
};
/** A line item of a new job or estimate, which a price form can price. */
export const newLine = lineInput.extend({
	pricing_form: pricingForm.optional(),
});
/** An address typed in, where an address ID would point to a saved one. */
export const looseAddress = z.strictObject({
	street: text.optional(),
	street_line_2: text.optional(),
	city: text.optional(),
	state: text.optional(),
	zip: text.optional(),
});
export const fieldIds = z.strictObject({
	job_type_id: id.optional(),
	business_unit_id: id.optional(),
});
export const note = record.extend({ content: z.string().nullish() });
export const appointment = record.extend({
	start_time: z.string().nullish(),
	end_time: z.string().nullish(),
	arrival_window_minutes: number.nullish(),
});
// Housecall Pro's Schedule schema expresses offsetless dates in UTC.
// Keep explicit offsets intact and send the original values to the API.
export function scheduleTime(value: string) {
	return Date.parse(/(?:Z|[+-]\d{2}:\d{2})$/.test(value) ? value : value + 'Z');
}
export const appointmentInput = z
	.strictObject({
		start_time: dateTime,
		end_time: dateTime,
		arrival_window_minutes: z.int().nonnegative().optional(),
		dispatched_employees_ids: z.array(id),
	})
	.refine((v) => scheduleTime(v.start_time) < scheduleTime(v.end_time));
export const inOrder = (v: { start_time: string; end_time?: string }) =>
	!v.end_time || scheduleTime(v.start_time) < scheduleTime(v.end_time);
export const tax = z
	.strictObject({
		taxable: z.boolean(),
		tax_rate: z.number().min(0).max(1).optional(),
		tax_name: text.optional(),
	})
	.refine((v) => !v.taxable || (v.tax_rate !== undefined && v.tax_name), {
		message: 'A taxable estimate needs tax_rate (0.0825 is 8.25%) and tax_name',
	});
export const decision = z.looseObject({
	status: text,
	last_updated_at: z.string().nullish(),
	copied_on_approval_to_job_id: z.string().nullish(),
});
export const dispatch = z.array(z.strictObject({ employee_id: id })).min(1);
export const catalog = z.looseObject({
	uuid: text,
	name: z.string().nullish(),
});
export const page = {
	page: number,
	page_size: number,
	total_pages: number.nullish(),
	total_items: number.nullish(),
	total_count: number.nullish(),
	total_pages_count: number.nullish(),
};

export function operation<I extends z.ZodType, O extends z.ZodType>(
	input: I,
	output: O,
	description: string,
	// A transport can return arbitrary JSON. The output schema for this operation checks it before returning.
	run: (auth: RequestAuth, args: z.output<I>) => Promise<unknown>,
	riskLevel: 'read' | 'write' | 'destructive' = 'read',
) {
	const endpoint: CorsairEndpoint<
		HousecallProContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) throw inputError('Housecall Pro', input, parsed.error);
		const reply = await run(ctx, parsed.data);
		// A change that went through is never reported as failed over its reply:
		// the caller would send it again, and may message the customer twice.
		const wrong = riskLevel === 'read' ? refusals(output, reply) : [];
		if (wrong.length)
			throw new Error(`Invalid Housecall Pro response at ${wrong.join(', ')}.`);
		// The reply of a change, and an optional field of any reply, keep what
		// Housecall Pro sent, so the type here says what the docs promise.
		return reply as z.output<O>;
	};
	return { endpoint, input, output, description, riskLevel };
}
