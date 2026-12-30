import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestAuth } from '../client';
import { call } from '../client';
import type { HousecallProContext } from '../index';
import { inputError } from './input-error';
import { refusals } from './reply';

const id = z.string().regex(/^[A-Za-z0-9_-]+$/);
const text = z.string().trim().min(1);
const dateTime = z.iso.datetime({ local: true, offset: true });
const number = z.union([z.number(), z.string().regex(/^-?\d+(\.\d+)?$/)]);
const record = z.looseObject({ id: text });
const named = record.extend({ name: z.string().nullish() });
const person = record.extend({
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	email: z.string().nullish(),
});
const address = record.extend({
	street: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	zip: z.string().nullish(),
});
const addressInput = z.strictObject({
	street: text,
	street_line_2: text.optional(),
	city: text,
	state: text,
	zip: text,
	country: text,
});
const customerFields = {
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
const job = record.extend({
	invoice_number: z.union([z.string(), z.number()]).nullish(),
	work_status: z.string().nullish(),
	description: z.string().nullish(),
	total_amount: number.nullish(),
	customer: person.nullish(),
	address: address.nullish(),
});
const lead = record.extend({
	number: number.nullish(),
	status: z.string().nullish(),
	total_amount: number.nullish(),
	customer: person.nullish(),
});
const option = named.extend({
	option_number: z.union([z.string(), z.number()]).nullish(),
	total_amount: number.nullish(),
	approval_status: z.string().nullish(),
	status: z.string().nullish(),
});
const estimate = record.extend({
	estimate_number: z.union([z.string(), z.number()]).nullish(),
	work_status: z.string().nullish(),
	customer: person.nullish(),
	options: z.array(option).nullish(),
});
const invoice = record.extend({
	status: z.string().nullish(),
	amount: number.nullish(),
	due_amount: number.nullish(),
});
const line = named.extend({
	quantity: number.nullish(),
	unit_price: number.nullish(),
});
const lineInput = z.strictObject({
	name: text,
	description: text.optional(),
	quantity: z.number().positive().optional(),
	unit_price: z.number().optional(),
	unit_cost: z.number().optional(),
	taxable: z.boolean().optional(),
});
const note = record.extend({ content: z.string().nullish() });
const appointment = record.extend({
	start_time: z.string().nullish(),
	end_time: z.string().nullish(),
	arrival_window_minutes: number.nullish(),
});
// Housecall Pro's Schedule schema expresses offsetless dates in UTC.
// Keep explicit offsets intact and send the original values to the API.
function scheduleTime(value: string) {
	return Date.parse(/(?:Z|[+-]\d{2}:\d{2})$/.test(value) ? value : value + 'Z');
}
const appointmentInput = z
	.strictObject({
		start_time: dateTime,
		end_time: dateTime,
		arrival_window_minutes: z.int().nonnegative().optional(),
		dispatched_employees_ids: z.array(id),
	})
	.refine((v) => scheduleTime(v.start_time) < scheduleTime(v.end_time));
const inOrder = (v: { start_time: string; end_time?: string }) =>
	!v.end_time || scheduleTime(v.start_time) < scheduleTime(v.end_time);
const tax = z
	.strictObject({
		taxable: z.boolean(),
		tax_rate: z.number().min(0).max(1).optional(),
		tax_name: text.optional(),
	})
	.refine((v) => !v.taxable || (v.tax_rate !== undefined && v.tax_name), {
		message: 'A taxable estimate needs tax_rate (0.0825 is 8.25%) and tax_name',
	});
const decision = z.looseObject({
	status: text,
	last_updated_at: z.string().nullish(),
	copied_on_approval_to_job_id: z.string().nullish(),
});
const dispatch = z.array(z.strictObject({ employee_id: id })).min(1);
const catalog = z.looseObject({ uuid: text, name: z.string().nullish() });
const page = {
	page: number,
	page_size: number,
	total_pages: number.nullish(),
	total_items: number.nullish(),
	total_count: number.nullish(),
	total_pages_count: number.nullish(),
};

function operation<I extends z.ZodType, O extends z.ZodType>(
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
		const wrong = refusals(output, reply);
		if (wrong.length)
			throw new Error(
				`Invalid Housecall Pro response at ${wrong.join(', ')}. Check the account before resubmitting a change.`,
			);
		// Every required part passed. An optional field keeps what Housecall Pro sent,
		// so its type here says what the docs promise.
		return reply as z.output<O>;
	};
	return { endpoint, input, output, description, riskLevel };
}

const operations = {
	'company.get': operation(
		z.strictObject({}),
		named.extend({ time_zone: z.string().nullish() }),
		'Get Company.',
		(key, _args) => call(key, `/company`),
		'read',
	),
	'company.availability': operation(
		z.strictObject({}),
		z.looseObject({
			daily_availabilities: z.looseObject({
				data: z.array(
					z.looseObject({
						day_name: z.string().nullish(),
						schedule_windows: z.array(z.looseObject({})).nullish(),
					}),
				),
			}),
			availability_buffer_in_days: number.nullish(),
		}),
		'Schedule Windows.',
		(key, _args) => call(key, `/company/schedule_availability`),
		'read',
	),
	'company.bookingWindows': operation(
		z.strictObject({
			show_for_days: z.int().positive().optional(),
			start_date: text.optional(),
			service_id: text.optional(),
			service_duration: z.int().positive().optional(),
			price_form_id: text.optional(),
			employee_ids: z.array(text).min(1).optional(),
		}),
		z.looseObject({
			booking_windows: z.array(z.looseObject({})),
			start_date: z.string().nullish(),
		}),
		'Booking Windows.',
		(key, query) =>
			call(key, `/company/schedule_availability/booking_windows`, { query }),
		'read',
	),
	'customers.list': operation(
		z.strictObject({
			q: text.optional(),
			page: z.int().positive().optional(),
			page_size: z.int().positive().optional(),
			sort_by: text.optional(),
			sort_direction: z.enum(['asc', 'desc']).optional(),
			location_ids: z.array(text).min(1).optional(),
			expand: z
				.array(z.enum(['attachments', 'do_not_service']))
				.min(1)
				.optional(),
		}),
		z.looseObject({
			...page,
			customers: z.array(
				person
					.extend({ id: text.optional() })
					.refine(
						(v) =>
							v.id !== undefined ||
							v.first_name !== undefined ||
							v.last_name !== undefined ||
							v.email !== undefined,
					),
			),
		}),
		'Get Customers.',
		(key, query) => call(key, `/customers`, { query }),
		'read',
	),
	'employees.list': operation(
		z.strictObject({
			page: z.int().positive().optional(),
			page_size: z.int().positive().optional(),
			sort_by: text.optional(),
			sort_direction: text.optional(),
			location_ids: z.array(text).min(1).optional(),
		}),
		z.looseObject({ ...page, employees: z.array(person) }),
		'Get Employees.',
		(key, query) => call(key, `/employees`, { query }),
		'read',
	),
	'jobs.list': operation(
		z.strictObject({
			scheduled_start_min: text.optional(),
			scheduled_start_max: text.optional(),
			scheduled_end_min: text.optional(),
			scheduled_end_max: text.optional(),
			employee_ids: z.array(text).min(1).optional(),
			customer_id: text.optional(),
			page: z.int().positive().optional(),
			work_status: z
				.array(
					z.enum([
						'unscheduled',
						'scheduled',
						'in_progress',
						'completed',
						'canceled',
					]),
				)
				.min(1)
				.optional(),
			page_size: z.int().positive().optional(),
			sort_direction: z.enum(['asc', 'desc']).optional(),
			location_ids: z.array(text).min(1).optional(),
			expand: z
				.array(z.enum(['attachments', 'appointments']))
				.min(1)
				.optional(),
			sort_by: z
				.enum([
					'created_at',
					'updated_at',
					'invoice_number',
					'id',
					'description',
					'work_status',
				])
				.optional(),
		}),
		z.looseObject({ ...page, jobs: z.array(job) }),
		'Get Jobs.',
		(key, query) => call(key, `/jobs`, { query }),
		'read',
	),
	'estimates.list': operation(
		z.strictObject({
			scheduled_start_min: text.optional(),
			scheduled_start_max: text.optional(),
			scheduled_end_min: text.optional(),
			scheduled_end_max: text.optional(),
			employee_ids: z.array(text).min(1).optional(),
			customer_id: text.optional(),
			page: z.int().positive().optional(),
			work_status: z
				.array(
					z.enum([
						'unscheduled',
						'scheduled',
						'in_progress',
						'completed',
						'canceled',
					]),
				)
				.min(1)
				.optional(),
			page_size: z.int().positive().optional(),
			sort_direction: z.enum(['asc', 'desc']).optional(),
			location_ids: z.array(text).min(1).optional(),
			expand: z
				.array(z.enum(['attachments']))
				.min(1)
				.optional(),
			sort_by: z.enum(['created_at', 'updated_at', 'id']).optional(),
		}),
		z.looseObject({ ...page, estimates: z.array(estimate) }),
		'Get Estimates.',
		(key, query) => call(key, `/estimates`, { query }),
		'read',
	),
	'leads.list': operation(
		z.strictObject({
			employee_ids: z.array(text).min(1).optional(),
			customer_id: text.optional(),
			page: z.int().positive().optional(),
			status: z.enum(['lost', 'open', 'won']).optional(),
			page_size: z.int().positive().optional(),
			sort_direction: z.enum(['asc', 'desc']).optional(),
			tag_ids: z.array(text).min(1).optional(),
			lead_source: z.array(text).min(1).optional(),
			location_ids: z.array(text).min(1).optional(),
			sort_by: z.enum(['created_at', 'updated_at', 'id', 'status']).optional(),
		}),
		z.looseObject({ ...page, leads: z.array(lead) }),
		'Get Leads.',
		(key, query) => call(key, `/leads`, { query }),
		'read',
	),
	'invoices.list': operation(
		z.strictObject({
			location_ids: z.array(text).min(1).optional(),
			status: z
				.array(
					z.enum([
						'open',
						'pending_payment',
						'paid',
						'voided',
						'uncollectible',
						'canceled',
					]),
				)
				.min(1)
				.optional(),
			customer_uuid: z.array(text).min(1).optional(),
			created_at_min: text.optional(),
			created_at_max: text.optional(),
			due_at_min: text.optional(),
			due_at_max: text.optional(),
			paid_at_min: text.optional(),
			paid_at_max: text.optional(),
			amount_due_min: z.number().optional(),
			amount_due_max: z.number().optional(),
			payment_method: z
				.array(
					z.enum([
						'consumer_financing',
						'credit_card',
						'ach',
						'external',
						'mobile_check_deposit',
					]),
				)
				.min(1)
				.optional(),
			page: z.int().positive().optional(),
			page_size: z.int().positive().optional(),
			sort_by: z
				.enum([
					'amount',
					'created_at',
					'due_amount',
					'due_at',
					'invoice_number',
					'paid_at',
					'sent_at',
					'status',
					'updated_at',
				])
				.optional(),
			sort_direction: z.enum(['asc', 'desc']).optional(),
		}),
		z.looseObject({ ...page, invoices: z.array(invoice) }),
		'Get Invoices.',
		(key, query) => call(key, `/invoices`, { query }),
		'read',
	),
	'events.list': operation(
		z.strictObject({
			page: z.int().positive().optional(),
			page_size: z.int().positive().optional(),
			sort_by: z
				.enum([
					'name',
					'note',
					'created_at',
					'updated_at',
					'street',
					'street_line_2',
					'city',
					'state',
					'zip',
				])
				.optional(),
			sort_direction: z.enum(['asc', 'desc']).optional(),
			location_ids: z.array(text).min(1).optional(),
		}),
		z.looseObject({ ...page, events: z.array(named) }),
		'Get Events.',
		(key, query) => call(key, `/events`, { query }),
		'read',
	),
	'tags.list': operation(
		z.strictObject({
			page: z.int().positive().optional(),
			page_size: z.int().positive().optional(),
			sort_by: z.enum(['created_at', 'name']).optional(),
			sort_direction: z.enum(['asc', 'desc']).optional(),
		}),
		z.looseObject({ ...page, tags: z.array(named) }),
		'Get tags.',
		(key, query) => call(key, `/tags`, { query }),
		'read',
	),
	'leadSources.list': operation(
		z.strictObject({
			q: text.optional(),
			page: z.int().positive().optional(),
			page_size: z.int().positive().optional(),
			sort_direction: z.enum(['asc', 'desc']).optional(),
		}),
		z.looseObject({ ...page, lead_sources: z.array(named) }),
		'Get Lead Sources.',
		(key, query) => call(key, `/lead_sources`, { query }),
		'read',
	),
	'jobTypes.list': operation(
		z.strictObject({ name: text.optional() }),
		z.looseObject({ ...page, job_types: z.array(named) }),
		'Get Job Types.',
		(key, query) => call(key, `/job_fields/job_types`, { query }),
		'read',
	),
	'serviceZones.list': operation(
		z.strictObject({
			page: z.int().positive().optional(),
			page_size: z.int().positive().optional(),
			zip_code: text.optional(),
			address: text.optional(),
		}),
		z.looseObject({ ...page, service_zones: z.array(named) }),
		'Get Service Zones.',
		(key, query) => call(key, `/service_zones`, { query }),
		'read',
	),
	'routes.list': operation(
		z.strictObject({
			date: text.optional(),
			page: z.int().positive().optional(),
			per_page: z.int().positive().optional(),
		}),
		z.looseObject({ ...page, routes: z.array(named) }),
		'Get Routes.',
		(key, query) => call(key, `/routes`, { query }),
		'read',
	),
	'pipeline.list': operation(
		z.strictObject({
			resource_type: z.enum(['lead', 'job', 'estimate']),
			page: z.int().positive().optional(),
			page_size: z.int().positive().optional(),
		}),
		z.looseObject({ ...page, statuses: z.array(named) }),
		'Get Pipeline Statuses.',
		(key, query) => call(key, `/pipeline/statuses`, { query }),
		'read',
	),
	'services.list': operation(
		z.strictObject({
			page: z.int().positive().optional(),
			page_size: z.int().positive().optional(),
			sort_by: text.optional(),
			sort_direction: z.enum(['asc', 'desc']).optional(),
			q: text.optional(),
			expand: z
				.array(z.enum(['service_materials', 'service_labor_rates']))
				.min(1)
				.optional(),
		}),
		z.looseObject({ ...page, data: z.array(catalog) }),
		'Get Price Book Services.',
		(key, query) => call(key, `/api/price_book/services`, { query }),
		'read',
	),
	'materials.list': operation(
		z.strictObject({
			material_category_uuid: text,
			page: z.int().positive().optional(),
			page_size: z.int().positive().optional(),
			sort_by: z.enum(['name', 'updated_at', 'created_at']).optional(),
			sort_direction: z.enum(['asc', 'desc']).optional(),
		}),
		z.looseObject({ ...page, data: z.union([z.array(catalog), catalog]) }),
		'Get Materials.',
		(key, query) => call(key, `/api/price_book/materials`, { query }),
		'read',
	),
	'materialCategories.list': operation(
		z.strictObject({
			parent_uuid: text.optional(),
			page: z.int().positive().optional(),
			page_size: z.int().positive().optional(),
			sort_by: z.enum(['name', 'updated_at', 'created_at']).optional(),
			sort_direction: z.enum(['asc', 'desc']).optional(),
		}),
		z.looseObject({ ...page, data: z.union([z.array(catalog), catalog]) }),
		'Get Material Categories.',
		(key, query) => call(key, `/api/price_book/material_categories`, { query }),
		'read',
	),
	'leadItems.list': operation(
		z.strictObject({
			lead_id: id,
			page: z.int().positive().optional(),
			page_size: z.int().positive().optional(),
		}),
		z.looseObject({ ...page, line_items: z.array(line) }),
		'Lists all line items for a lead.',
		(key, { lead_id, ...query }) =>
			call(key, `/leads/${lead_id}/line_items`, { query }),
		'read',
	),
	'estimateItems.list': operation(
		z.strictObject({
			estimate_id: id,
			option_id: id,
			page: z.int().positive().optional(),
			page_size: z.int().positive().optional(),
		}),
		z.looseObject({ ...page, line_items: z.array(line) }),
		'List estimate option line items.',
		(key, { estimate_id, option_id, ...query }) =>
			call(key, `/estimates/${estimate_id}/options/${option_id}/line_items`, {
				query,
			}),
		'read',
	),
	'customers.get': operation(
		z.strictObject({
			customer_id: id,
			expand: z
				.array(z.enum(['attachments', 'do_not_service']))
				.min(1)
				.optional(),
		}),
		person,
		'Get Customer.',
		(key, { customer_id, ...query }) =>
			call(key, `/customers/${customer_id}`, { query }),
		'read',
	),
	'jobs.get': operation(
		z.strictObject({
			id: id,
			expand: z
				.array(z.enum(['attachments', 'appointments']))
				.min(1)
				.optional(),
		}),
		job,
		'Get a Job.',
		(key, { id, ...query }) => call(key, `/jobs/${id}`, { query }),
		'read',
	),
	'estimates.get': operation(
		z.strictObject({
			estimate_id: id,
			expand: z
				.array(z.enum(['attachments']))
				.min(1)
				.optional(),
		}),
		estimate,
		'Get a single estimate by ID.',
		(key, { estimate_id, ...query }) =>
			call(key, `/estimates/${estimate_id}`, { query }),
		'read',
	),
	'leads.get': operation(
		z.strictObject({ id: id }),
		lead,
		'Get Lead.',
		(key, { id }) => call(key, `/leads/${id}`),
		'read',
	),
	'events.get': operation(
		z.strictObject({ event_id: id }),
		named,
		'Get the event via ID.',
		(key, { event_id }) => call(key, `/events/${event_id}`),
		'read',
	),
	'invoices.get': operation(
		z.strictObject({ uuid: id }),
		invoice,
		'Get Invoice by UUID.',
		(key, { uuid }) => call(key, `/api/invoices/${uuid}`),
		'read',
	),
	'addresses.get': operation(
		z.strictObject({ customer_id: id, address_id: id }),
		address,
		"Get a Customer's Address.",
		(key, { customer_id, address_id }) =>
			call(key, `/customers/${customer_id}/addresses/${address_id}`),
		'read',
	),
	'addresses.list': operation(
		z.strictObject({
			customer_id: id,
			page: z.int().positive().optional(),
			page_size: z.int().positive().optional(),
			sort_by: z.enum(['created_at', 'updated_at']).optional(),
			sort_direction: z.enum(['desc', 'asc']).optional(),
		}),
		z.looseObject({ ...page, addresses: z.array(address) }),
		"Get All of a Customer's Addresses.",
		(key, { customer_id, ...query }) =>
			call(key, `/customers/${customer_id}/addresses`, { query }),
		'read',
	),
	'addresses.create': operation(
		z.strictObject({ customer_id: id, body: addressInput }),
		address,
		'Create an Address on a Customer.',
		(key, { customer_id, body }) =>
			call(key, `/customers/${customer_id}/addresses`, {
				method: 'POST',
				body,
			}),
		'write',
	),
	'customers.create': operation(
		z.strictObject({
			body: z
				.strictObject({
					...customerFields,
					addresses: z.array(addressInput).optional(),
				})
				.refine((v) => !!(v.first_name || v.last_name || v.company)),
		}),
		person,
		'Create Customer.',
		(key, { body }) => call(key, `/customers`, { method: 'POST', body }),
		'write',
	),
	'customers.update': operation(
		z.strictObject({
			customer_id: id,
			body: z
				.strictObject(customerFields)
				.refine((v) => Object.values(v).some((x) => x !== undefined)),
		}),
		person,
		'Update Customer.',
		(key, { customer_id, body }) =>
			call(key, `/customers/${customer_id}`, { method: 'PUT', body }),
		'write',
	),
	'tags.create': operation(
		z.strictObject({ body: z.strictObject({ name: text }) }),
		named,
		'Create a tag.',
		(key, { body }) => call(key, `/tags`, { method: 'POST', body }),
		'write',
	),
	'tags.update': operation(
		z.strictObject({ tag_id: id, body: z.strictObject({ name: text }) }),
		named,
		'Update a tag.',
		(key, { tag_id, body }) =>
			call(key, `/tags/${tag_id}`, { method: 'PUT', body }),
		'write',
	),
	'leadSources.create': operation(
		z.strictObject({ body: z.strictObject({ name: text }) }),
		named,
		'Create lead source.',
		(key, { body }) => call(key, `/lead_sources`, { method: 'POST', body }),
		'write',
	),
	'leadSources.update': operation(
		z.strictObject({
			lead_source_id: id,
			body: z.strictObject({ name: text }),
		}),
		named,
		'Update Lead Source.',
		(key, { lead_source_id, body }) =>
			call(key, `/lead_sources/${lead_source_id}`, { method: 'PUT', body }),
		'write',
	),
	'jobTypes.create': operation(
		z.strictObject({ body: z.strictObject({ name: text }) }),
		named,
		'Create Job Type.',
		(key, { body }) =>
			call(key, `/job_fields/job_types`, { method: 'POST', body }),
		'write',
	),
	'jobTypes.update': operation(
		z.strictObject({ job_type_id: id, body: z.strictObject({ name: text }) }),
		named,
		'Update a Job Type.',
		(key, { job_type_id, body }) =>
			call(key, `/job_fields/job_types/${job_type_id}`, {
				method: 'PUT',
				body,
			}),
		'write',
	),
	'jobs.invoices': operation(
		z.strictObject({ job_id: id }),
		z.looseObject({ invoices: z.array(invoice) }),
		'Get Job Invoices.',
		(key, { job_id }) => call(key, `/jobs/${job_id}/invoices`),
		'read',
	),
	'appointments.list': operation(
		z.strictObject({ job_id: id }),
		z.looseObject({ appointments: z.array(appointment) }),
		'Get Appointments.',
		(key, { job_id }) => call(key, `/jobs/${job_id}/appointments`),
		'read',
	),
	'jobItems.list': operation(
		z.strictObject({ job_id: id }),
		z.looseObject({ data: z.array(line) }),
		'Lists all line items for a job.',
		(key, { job_id }) => call(key, `/jobs/${job_id}/line_items`),
		'read',
	),
	'jobs.create': operation(
		z.strictObject({
			body: z.strictObject({
				customer_id: id,
				address_id: id,
				assigned_employee_ids: z.array(id).optional(),
				line_items: z.array(lineInput).optional(),
				notes: text.optional(),
				tags: z.array(text).optional(),
				lead_source: text.optional(),
				schedule: z
					.strictObject({ scheduled_start: dateTime, scheduled_end: dateTime })
					.optional(),
			}),
		}),
		job,
		'Create a Job.',
		(key, { body }) => call(key, `/jobs`, { method: 'POST', body }),
		'destructive',
	),
	'leads.create': operation(
		z.strictObject({
			body: z.strictObject({
				customer_id: id,
				address_id: id.optional(),
				assigned_employee_id: id.optional(),
				note: text.optional(),
				tags: z.array(text).optional(),
				lead_source: text.optional(),
			}),
		}),
		lead,
		'Create Lead.',
		(key, { body }) => call(key, `/leads`, { method: 'POST', body }),
		'write',
	),
	'jobItems.create': operation(
		z.strictObject({ job_id: id, body: lineInput }),
		line,
		'Add a line item to a Job.',
		(key, { job_id, body }) =>
			call(key, `/jobs/${job_id}/line_items`, { method: 'POST', body }),
		'write',
	),
	'jobNotes.create': operation(
		z.strictObject({ job_id: id, body: z.strictObject({ content: text }) }),
		note,
		'Add job note.',
		(key, { job_id, body }) =>
			call(key, `/jobs/${job_id}/notes`, { method: 'POST', body }),
		'write',
	),
	'jobNotes.delete': operation(
		z.strictObject({ job_id: id, note_id: id }),
		z.object({ status: z.literal(200) }),
		'Delete job note.',
		(key, { job_id, note_id }) =>
			call(key, `/jobs/${job_id}/notes/${note_id}`, {
				method: 'DELETE',
				emptyStatus: 200,
			}),
		'destructive',
	),
	'estimates.create': operation(
		z.strictObject({
			body: z.strictObject({
				customer_id: id,
				address_id: id.optional(),
				address: z
					.strictObject({
						street: text.optional(),
						street_line_2: text.optional(),
						city: text.optional(),
						state: text.optional(),
						zip: text.optional(),
					})
					.optional(),
				estimate_number: z.int().positive().optional(),
				note: text.optional(),
				message: text.optional(),
				lead_source: text.optional(),
				assigned_employee_ids: z.array(id).optional(),
				options: z
					.array(
						z.strictObject({
							name: text.optional(),
							tags: z.array(text).optional(),
							line_items: z.array(lineInput.omit({ taxable: true })).optional(),
						}),
					)
					.min(1)
					.optional(),
				tax: tax.optional(),
				schedule: z
					.strictObject({
						start_time: dateTime,
						end_time: dateTime.optional(),
						arrival_window_in_minutes: z.int().nonnegative().optional(),
						notify_customer: z.boolean(),
					})
					.refine(inOrder)
					.optional(),
				estimate_fields: z
					.strictObject({
						job_type_id: id.optional(),
						business_unit_id: id.optional(),
					})
					.optional(),
			}),
		}),
		estimate,
		'Create an estimate with its options and line items. Prices are in cents. Housecall Pro has no field for the date of the estimate itself, such as a past date.',
		(key, { body }) => call(key, `/estimates`, { method: 'POST', body }),
		'destructive',
	),
	'estimateOptions.create': operation(
		z.strictObject({
			estimate_id: id,
			body: z.strictObject({
				name: text,
				line_items: z
					.array(
						lineInput.extend({
							unit_price: z.int().optional(),
							unit_cost: z.int().optional(),
						}),
					)
					.optional(),
				tax: tax.optional(),
			}),
		}),
		option,
		'Add an option to an estimate. Prices are in cents.',
		(key, { estimate_id, body }) =>
			call(key, `/estimates/${estimate_id}/options`, { method: 'POST', body }),
		'write',
	),
	'estimateOptions.schedule': operation(
		z.strictObject({
			estimate_id: id,
			option_id: id,
			body: z
				.strictObject({
					start_time: dateTime,
					end_time: dateTime.optional(),
					arrival_window_in_minutes: z.int().nonnegative().optional(),
					notify: z.boolean(),
					notify_pro: z.boolean(),
					dispatched_employees: dispatch.optional(),
				})
				.refine(inOrder),
		}),
		z.looseObject({
			start_time: text,
			end_time: z.string().nullish(),
			assigned_employees: z.array(person).nullish(),
		}),
		'Set when an estimate option is scheduled. This is the visit, not the date of the estimate.',
		(key, { estimate_id, option_id, body }) =>
			call(key, `/estimates/${estimate_id}/options/${option_id}/schedule`, {
				method: 'PUT',
				body,
			}),
		'destructive',
	),
	'estimateOptions.approve': operation(
		z.strictObject({
			body: z.strictObject({ option_ids: z.array(id).min(1) }),
		}),
		decision,
		'Mark estimate options as approved by the business. Housecall Pro may copy them to a new job, depending on the company settings.',
		(key, { body }) =>
			call(key, `/estimates/options/approve`, { method: 'POST', body }),
		'destructive',
	),
	'estimateOptions.decline': operation(
		z.strictObject({
			body: z.strictObject({ option_ids: z.array(id).min(1) }),
		}),
		decision,
		'Mark estimate options as declined by the business.',
		(key, { body }) =>
			call(key, `/estimates/options/decline`, { method: 'POST', body }),
		'destructive',
	),
	'estimateItems.bulkUpdate': operation(
		z.strictObject({
			estimate_id: id,
			option_id: id,
			body: z.strictObject({
				line_items: z
					.array(
						lineInput.extend({
							id: id.optional(),
							service_item_id: id.optional(),
							service_item_type: z
								.enum(['market_place', 'organizational', 'pricebook_material'])
								.optional(),
							kind: z
								.enum([
									'materials',
									'labor',
									'fixed gratuity',
									'fixed discount',
									'percent discount',
								])
								.optional(),
						}),
					)
					.min(1),
			}),
		}),
		z.looseObject({ line_items: z.array(line) }),
		'Change the line items of an estimate option. A line item without an ID is added as new. Send every line item to keep: the docs do not say what happens to the ones left out.',
		(key, { estimate_id, option_id, body }) =>
			call(
				key,
				`/estimates/${estimate_id}/options/${option_id}/line_items/bulk_update`,
				{ method: 'PUT', body },
			),
		'destructive',
	),
	'estimateNotes.create': operation(
		z.strictObject({
			estimate_id: id,
			option_id: id,
			body: z.strictObject({ content: text }),
		}),
		note,
		'Create Estimate option note.',
		(key, { estimate_id, option_id, body }) =>
			call(key, `/estimates/${estimate_id}/options/${option_id}/notes`, {
				method: 'POST',
				body,
			}),
		'write',
	),
	'estimateNotes.delete': operation(
		z.strictObject({ estimate_id: id, option_id: id, note_id: id }),
		z.object({ status: z.literal(200) }),
		'Delete estimate option note.',
		(key, { estimate_id, option_id, note_id }) =>
			call(
				key,
				`/estimates/${estimate_id}/options/${option_id}/notes/${note_id}`,
				{ method: 'DELETE', emptyStatus: 200 },
			),
		'destructive',
	),
	'jobTags.add': operation(
		z.strictObject({ job_id: id, body: z.strictObject({ tag_id: id }) }),
		z.looseObject({ tags: z.array(named) }),
		'Add job tag.',
		(key, { job_id, body }) =>
			call(key, `/jobs/${job_id}/tags`, { method: 'POST', body }),
		'write',
	),
	'jobTags.remove': operation(
		z.strictObject({ job_id: id, tag_id: id }),
		z.looseObject({ tags: z.array(named) }),
		'Remove job tag.',
		(key, { job_id, tag_id }) =>
			call(key, `/jobs/${job_id}/tags/${tag_id}`, { method: 'DELETE' }),
		'destructive',
	),
	'appointments.create': operation(
		z.strictObject({ job_id: id, body: appointmentInput }),
		appointment,
		'Create appointment.',
		(key, { job_id, body }) =>
			call(key, `/jobs/${job_id}/appointments`, { method: 'POST', body }),
		'destructive',
	),
	'appointments.update': operation(
		z.strictObject({ job_id: id, appointment_id: id, body: appointmentInput }),
		appointment,
		'Update Appointment.',
		(key, { job_id, appointment_id, body }) =>
			call(key, `/jobs/${job_id}/appointments/${appointment_id}`, {
				method: 'PUT',
				body,
			}),
		'destructive',
	),
	'appointments.delete': operation(
		z.strictObject({ job_id: id, appointment_id: id }),
		z.object({ status: z.literal(200) }),
		'Delete appointment.',
		(key, { job_id, appointment_id }) =>
			call(key, `/jobs/${job_id}/appointments/${appointment_id}`, {
				method: 'DELETE',
				emptyStatus: 200,
			}),
		'destructive',
	),
	'jobs.schedule': operation(
		z.strictObject({
			job_id: id,
			body: z
				.strictObject({
					start_time: dateTime,
					end_time: dateTime,
					arrival_window_in_minutes: z.int().nonnegative().optional(),
					notify: z.boolean(),
					notify_pro: z.boolean(),
					dispatched_employees: dispatch.optional(),
				})
				.refine((v) => scheduleTime(v.start_time) < scheduleTime(v.end_time)),
		}),
		z.looseObject({
			start_time: text,
			end_time: z.string().nullish(),
			assigned_employees: z.array(person).nullish(),
		}),
		'Update job schedule.',
		(key, { job_id, body }) =>
			call(key, `/jobs/${job_id}/schedule`, { method: 'PUT', body }),
		'destructive',
	),
	'jobs.unschedule': operation(
		z.strictObject({ job_id: id }),
		z.looseObject({ deleted: z.boolean(), object: z.literal('schedule') }),
		'Delete job schedule.',
		(key, { job_id }) =>
			call(key, `/jobs/${job_id}/schedule`, { method: 'DELETE' }),
		'destructive',
	),
	'jobs.dispatch': operation(
		z.strictObject({
			job_id: id,
			body: z.strictObject({ dispatched_employees: dispatch }),
		}),
		z.looseObject({ assigned_employees: z.array(person) }),
		'Dispatch job to employees.',
		(key, { job_id, body }) =>
			call(key, `/jobs/${job_id}/dispatch`, { method: 'PUT', body }),
		'destructive',
	),
	'webhooks.subscribe': operation(
		z.strictObject({}),
		z.object({ status: z.literal(200) }),
		'Create a Webhook Subscription.',
		(key, _args) =>
			call(key, `/webhooks/subscription`, { method: 'POST', emptyStatus: 200 }),
		'destructive',
	),
	'webhooks.unsubscribe': operation(
		z.strictObject({}),
		z.object({ status: z.literal(200) }),
		'Delete a Webhook Subscription.',
		(key, _args) =>
			call(key, `/webhooks/subscription`, {
				method: 'DELETE',
				emptyStatus: 200,
			}),
		'destructive',
	),
};
export const housecallproEndpoints = {
	company: {
		get: operations['company.get'].endpoint,
		availability: operations['company.availability'].endpoint,
		bookingWindows: operations['company.bookingWindows'].endpoint,
	},
	customers: {
		list: operations['customers.list'].endpoint,
		get: operations['customers.get'].endpoint,
		create: operations['customers.create'].endpoint,
		update: operations['customers.update'].endpoint,
	},
	employees: { list: operations['employees.list'].endpoint },
	jobs: {
		list: operations['jobs.list'].endpoint,
		get: operations['jobs.get'].endpoint,
		invoices: operations['jobs.invoices'].endpoint,
		create: operations['jobs.create'].endpoint,
		schedule: operations['jobs.schedule'].endpoint,
		unschedule: operations['jobs.unschedule'].endpoint,
		dispatch: operations['jobs.dispatch'].endpoint,
	},
	estimates: {
		list: operations['estimates.list'].endpoint,
		get: operations['estimates.get'].endpoint,
		create: operations['estimates.create'].endpoint,
	},
	estimateOptions: {
		create: operations['estimateOptions.create'].endpoint,
		schedule: operations['estimateOptions.schedule'].endpoint,
		approve: operations['estimateOptions.approve'].endpoint,
		decline: operations['estimateOptions.decline'].endpoint,
	},
	leads: {
		list: operations['leads.list'].endpoint,
		get: operations['leads.get'].endpoint,
		create: operations['leads.create'].endpoint,
	},
	invoices: {
		list: operations['invoices.list'].endpoint,
		get: operations['invoices.get'].endpoint,
	},
	events: {
		list: operations['events.list'].endpoint,
		get: operations['events.get'].endpoint,
	},
	tags: {
		list: operations['tags.list'].endpoint,
		create: operations['tags.create'].endpoint,
		update: operations['tags.update'].endpoint,
	},
	leadSources: {
		list: operations['leadSources.list'].endpoint,
		create: operations['leadSources.create'].endpoint,
		update: operations['leadSources.update'].endpoint,
	},
	jobTypes: {
		list: operations['jobTypes.list'].endpoint,
		create: operations['jobTypes.create'].endpoint,
		update: operations['jobTypes.update'].endpoint,
	},
	serviceZones: { list: operations['serviceZones.list'].endpoint },
	routes: { list: operations['routes.list'].endpoint },
	pipeline: { list: operations['pipeline.list'].endpoint },
	services: { list: operations['services.list'].endpoint },
	materials: { list: operations['materials.list'].endpoint },
	materialCategories: { list: operations['materialCategories.list'].endpoint },
	leadItems: { list: operations['leadItems.list'].endpoint },
	estimateItems: {
		list: operations['estimateItems.list'].endpoint,
		bulkUpdate: operations['estimateItems.bulkUpdate'].endpoint,
	},
	addresses: {
		get: operations['addresses.get'].endpoint,
		list: operations['addresses.list'].endpoint,
		create: operations['addresses.create'].endpoint,
	},
	appointments: {
		list: operations['appointments.list'].endpoint,
		create: operations['appointments.create'].endpoint,
		update: operations['appointments.update'].endpoint,
		delete: operations['appointments.delete'].endpoint,
	},
	jobItems: {
		list: operations['jobItems.list'].endpoint,
		create: operations['jobItems.create'].endpoint,
	},
	jobNotes: {
		create: operations['jobNotes.create'].endpoint,
		delete: operations['jobNotes.delete'].endpoint,
	},
	estimateNotes: {
		create: operations['estimateNotes.create'].endpoint,
		delete: operations['estimateNotes.delete'].endpoint,
	},
	jobTags: {
		add: operations['jobTags.add'].endpoint,
		remove: operations['jobTags.remove'].endpoint,
	},
	webhooks: {
		subscribe: operations['webhooks.subscribe'].endpoint,
		unsubscribe: operations['webhooks.unsubscribe'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the relationship between each ID and its field.
// Each projection keeps the original ID and reads only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Preserve each ID's exact input/output pair after Object.fromEntries widens the keys.
// The input map defines the complete operation set. Each entry joins the
// input and output at the same key, a relationship fromEntries cannot infer.
export const housecallproEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const housecallproEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const housecallproEndpointInputSchemas = project('input');
export const housecallproEndpointOutputSchemas = project('output');
