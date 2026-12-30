// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { AuthMissingError, createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { call, UNREAD } from './client';
import { housecallproEndpointMeta } from './endpoints';
import {
	housecallproEndpointSchemas as contracts,
	housecallpro,
} from './index';

const api = createCorsair({ plugins: [housecallpro({ key: 'fixture' })] })
	.housecallpro.api;
const mock = () => jest.spyOn(globalThis, 'fetch');

type Name = keyof typeof contracts;
const examples = (
	require('./plugin-docs.yaml') as {
		apiExamples: Record<Name, { args: unknown }>;
	}
).apiExamples;
const replies = require('./responses.json') as Record<Name, unknown>;
const cases: Record<
	Name,
	{
		invoke: () => Promise<unknown>;
		method: string;
		path: string;
		query: Record<string, string | string[]>;
		body: unknown;
		status: number;
		headers: Record<string, string>;
	}
> = {
	'company.get': {
		invoke: () => api.company.get({}),
		method: 'GET',
		path: 'https://api.housecallpro.com/company',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'company.availability': {
		invoke: () => api.company.availability({}),
		method: 'GET',
		path: 'https://api.housecallpro.com/company/schedule_availability',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'company.bookingWindows': {
		invoke: () => api.company.bookingWindows({}),
		method: 'GET',
		path: 'https://api.housecallpro.com/company/schedule_availability/booking_windows',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'customers.list': {
		invoke: () => api.customers.list({ page: 1, page_size: 10 }),
		method: 'GET',
		path: 'https://api.housecallpro.com/customers',
		query: { page: '1', page_size: '10' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'employees.list': {
		invoke: () => api.employees.list({ page: 1, page_size: 10 }),
		method: 'GET',
		path: 'https://api.housecallpro.com/employees',
		query: { page: '1', page_size: '10' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'jobs.list': {
		invoke: () =>
			api.jobs.list({ page: 1, page_size: 10, expand: ['appointments'] }),
		method: 'GET',
		path: 'https://api.housecallpro.com/jobs',
		query: { page: '1', page_size: '10', 'expand[]': ['appointments'] },
		body: undefined,
		status: 200,
		headers: {},
	},
	'estimates.list': {
		invoke: () => api.estimates.list({ page: 1, page_size: 10 }),
		method: 'GET',
		path: 'https://api.housecallpro.com/estimates',
		query: { page: '1', page_size: '10' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'leads.list': {
		invoke: () => api.leads.list({ page: 1, page_size: 10 }),
		method: 'GET',
		path: 'https://api.housecallpro.com/leads',
		query: { page: '1', page_size: '10' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'invoices.list': {
		invoke: () => api.invoices.list({ page: 1, page_size: 10 }),
		method: 'GET',
		path: 'https://api.housecallpro.com/invoices',
		query: { page: '1', page_size: '10' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'events.list': {
		invoke: () => api.events.list({ page: 1, page_size: 10 }),
		method: 'GET',
		path: 'https://api.housecallpro.com/events',
		query: { page: '1', page_size: '10' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'tags.list': {
		invoke: () => api.tags.list({ page: 1, page_size: 10 }),
		method: 'GET',
		path: 'https://api.housecallpro.com/tags',
		query: { page: '1', page_size: '10' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'leadSources.list': {
		invoke: () => api.leadSources.list({ page: 1, page_size: 10 }),
		method: 'GET',
		path: 'https://api.housecallpro.com/lead_sources',
		query: { page: '1', page_size: '10' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'jobTypes.list': {
		invoke: () => api.jobTypes.list({}),
		method: 'GET',
		path: 'https://api.housecallpro.com/job_fields/job_types',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'serviceZones.list': {
		invoke: () => api.serviceZones.list({ page: 1, page_size: 10 }),
		method: 'GET',
		path: 'https://api.housecallpro.com/service_zones',
		query: { page: '1', page_size: '10' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'routes.list': {
		invoke: () => api.routes.list({ page: 1, per_page: 10 }),
		method: 'GET',
		path: 'https://api.housecallpro.com/routes',
		query: { page: '1', per_page: '10' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'pipeline.list': {
		invoke: () =>
			api.pipeline.list({ resource_type: 'job', page: 1, page_size: 10 }),
		method: 'GET',
		path: 'https://api.housecallpro.com/pipeline/statuses',
		query: { resource_type: 'job', page: '1', page_size: '10' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'services.list': {
		invoke: () => api.services.list({ page: 1, page_size: 10 }),
		method: 'GET',
		path: 'https://api.housecallpro.com/api/price_book/services',
		query: { page: '1', page_size: '10' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'materials.list': {
		invoke: () =>
			api.materials.list({
				material_category_uuid: 'cat_123',
				page: 1,
				page_size: 10,
			}),
		method: 'GET',
		path: 'https://api.housecallpro.com/api/price_book/materials',
		query: { material_category_uuid: 'cat_123', page: '1', page_size: '10' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'materialCategories.list': {
		invoke: () => api.materialCategories.list({ page: 1, page_size: 10 }),
		method: 'GET',
		path: 'https://api.housecallpro.com/api/price_book/material_categories',
		query: { page: '1', page_size: '10' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'leadItems.list': {
		invoke: () =>
			api.leadItems.list({ lead_id: 'ref_123', page: 1, page_size: 10 }),
		method: 'GET',
		path: 'https://api.housecallpro.com/leads/ref_123/line_items',
		query: { page: '1', page_size: '10' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'estimateItems.list': {
		invoke: () =>
			api.estimateItems.list({
				estimate_id: 'ref_123',
				option_id: 'ref_123',
				page: 1,
				page_size: 10,
			}),
		method: 'GET',
		path: 'https://api.housecallpro.com/estimates/ref_123/options/ref_123/line_items',
		query: { page: '1', page_size: '10' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'customers.get': {
		invoke: () => api.customers.get({ customer_id: 'ref_123' }),
		method: 'GET',
		path: 'https://api.housecallpro.com/customers/ref_123',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'jobs.get': {
		invoke: () => api.jobs.get({ id: 'ref_123' }),
		method: 'GET',
		path: 'https://api.housecallpro.com/jobs/ref_123',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'estimates.get': {
		invoke: () => api.estimates.get({ estimate_id: 'ref_123' }),
		method: 'GET',
		path: 'https://api.housecallpro.com/estimates/ref_123',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'leads.get': {
		invoke: () => api.leads.get({ id: 'ref_123' }),
		method: 'GET',
		path: 'https://api.housecallpro.com/leads/ref_123',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'events.get': {
		invoke: () => api.events.get({ event_id: 'ref_123' }),
		method: 'GET',
		path: 'https://api.housecallpro.com/events/ref_123',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'invoices.get': {
		invoke: () => api.invoices.get({ uuid: 'ref_123' }),
		method: 'GET',
		path: 'https://api.housecallpro.com/api/invoices/ref_123',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'addresses.get': {
		invoke: () =>
			api.addresses.get({ customer_id: 'ref_123', address_id: 'ref_123' }),
		method: 'GET',
		path: 'https://api.housecallpro.com/customers/ref_123/addresses/ref_123',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'addresses.list': {
		invoke: () =>
			api.addresses.list({ customer_id: 'ref_123', page: 1, page_size: 10 }),
		method: 'GET',
		path: 'https://api.housecallpro.com/customers/ref_123/addresses',
		query: { page: '1', page_size: '10' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'addresses.create': {
		invoke: () =>
			api.addresses.create({
				customer_id: 'ref_123',
				body: {
					street: '1 Example Ave',
					city: 'New York',
					state: 'NY',
					zip: '10001',
					country: 'US',
				},
			}),
		method: 'POST',
		path: 'https://api.housecallpro.com/customers/ref_123/addresses',
		query: {},
		body: {
			street: '1 Example Ave',
			city: 'New York',
			state: 'NY',
			zip: '10001',
			country: 'US',
		},
		status: 200,
		headers: {},
	},
	'customers.create': {
		invoke: () =>
			api.customers.create({
				body: {
					first_name: 'Example',
					last_name: 'Customer',
					notifications_enabled: false,
				},
			}),
		method: 'POST',
		path: 'https://api.housecallpro.com/customers',
		query: {},
		body: {
			first_name: 'Example',
			last_name: 'Customer',
			notifications_enabled: false,
		},
		status: 201,
		headers: {},
	},
	'customers.update': {
		invoke: () =>
			api.customers.update({
				customer_id: 'ref_123',
				body: { company: 'Example' },
			}),
		method: 'PUT',
		path: 'https://api.housecallpro.com/customers/ref_123',
		query: {},
		body: { company: 'Example' },
		status: 200,
		headers: {},
	},
	'tags.create': {
		invoke: () => api.tags.create({ body: { name: 'Referral' } }),
		method: 'POST',
		path: 'https://api.housecallpro.com/tags',
		query: {},
		body: { name: 'Referral' },
		status: 201,
		headers: {},
	},
	'tags.update': {
		invoke: () =>
			api.tags.update({ tag_id: 'ref_123', body: { name: 'Referral' } }),
		method: 'PUT',
		path: 'https://api.housecallpro.com/tags/ref_123',
		query: {},
		body: { name: 'Referral' },
		status: 200,
		headers: {},
	},
	'leadSources.create': {
		invoke: () => api.leadSources.create({ body: { name: 'Referral' } }),
		method: 'POST',
		path: 'https://api.housecallpro.com/lead_sources',
		query: {},
		body: { name: 'Referral' },
		status: 201,
		headers: {},
	},
	'leadSources.update': {
		invoke: () =>
			api.leadSources.update({
				lead_source_id: 'ref_123',
				body: { name: 'Referral' },
			}),
		method: 'PUT',
		path: 'https://api.housecallpro.com/lead_sources/ref_123',
		query: {},
		body: { name: 'Referral' },
		status: 200,
		headers: {},
	},
	'jobTypes.create': {
		invoke: () => api.jobTypes.create({ body: { name: 'Referral' } }),
		method: 'POST',
		path: 'https://api.housecallpro.com/job_fields/job_types',
		query: {},
		body: { name: 'Referral' },
		status: 200,
		headers: {},
	},
	'jobTypes.update': {
		invoke: () =>
			api.jobTypes.update({
				job_type_id: 'ref_123',
				body: { name: 'Referral' },
			}),
		method: 'PUT',
		path: 'https://api.housecallpro.com/job_fields/job_types/ref_123',
		query: {},
		body: { name: 'Referral' },
		status: 200,
		headers: {},
	},
	'jobs.invoices': {
		invoke: () => api.jobs.invoices({ job_id: 'ref_123' }),
		method: 'GET',
		path: 'https://api.housecallpro.com/jobs/ref_123/invoices',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'appointments.list': {
		invoke: () => api.appointments.list({ job_id: 'ref_123' }),
		method: 'GET',
		path: 'https://api.housecallpro.com/jobs/ref_123/appointments',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'jobItems.list': {
		invoke: () => api.jobItems.list({ job_id: 'ref_123' }),
		method: 'GET',
		path: 'https://api.housecallpro.com/jobs/ref_123/line_items',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'jobs.create': {
		invoke: () =>
			api.jobs.create({
				body: {
					customer_id: 'cus_1',
					address_id: 'adr_1',
					notes: 'Inspect fan',
				},
			}),
		method: 'POST',
		path: 'https://api.housecallpro.com/jobs',
		query: {},
		body: { customer_id: 'cus_1', address_id: 'adr_1', notes: 'Inspect fan' },
		status: 201,
		headers: {},
	},
	'leads.create': {
		invoke: () =>
			api.leads.create({
				body: { customer_id: 'cus_1', note: 'Estimate requested' },
			}),
		method: 'POST',
		path: 'https://api.housecallpro.com/leads',
		query: {},
		body: { customer_id: 'cus_1', note: 'Estimate requested' },
		status: 201,
		headers: {},
	},
	'jobItems.create': {
		invoke: () =>
			api.jobItems.create({
				job_id: 'ref_123',
				body: { name: 'Inspection', quantity: 1, unit_price: 5000 },
			}),
		method: 'POST',
		path: 'https://api.housecallpro.com/jobs/ref_123/line_items',
		query: {},
		body: { name: 'Inspection', quantity: 1, unit_price: 5000 },
		status: 201,
		headers: {},
	},
	'jobNotes.create': {
		invoke: () =>
			api.jobNotes.create({
				job_id: 'ref_123',
				body: { content: 'Inspection' },
			}),
		method: 'POST',
		path: 'https://api.housecallpro.com/jobs/ref_123/notes',
		query: {},
		body: { content: 'Inspection' },
		status: 201,
		headers: {},
	},
	'jobNotes.delete': {
		invoke: () =>
			api.jobNotes.delete({ job_id: 'ref_123', note_id: 'ref_123' }),
		method: 'DELETE',
		path: 'https://api.housecallpro.com/jobs/ref_123/notes/ref_123',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'jobItems.bulkUpdate': {
		invoke: () =>
			api.jobItems.bulkUpdate({
				job_id: 'ref_123',
				body: {
					line_items: [
						{
							id: 'item_1',
							name: 'Labor',
							quantity: 2,
							unit_price: 9000,
							kind: 'labor',
						},
					],
					append_line_items: true,
				},
			}),
		method: 'PUT',
		path: 'https://api.housecallpro.com/jobs/ref_123/line_items/bulk_update',
		query: {},
		body: {
			line_items: [
				{
					id: 'item_1',
					name: 'Labor',
					quantity: 2,
					unit_price: 9000,
					kind: 'labor',
				},
			],
			append_line_items: true,
		},
		status: 200,
		headers: {},
	},
	'jobItems.update': {
		invoke: () =>
			api.jobItems.update({
				job_id: 'ref_123',
				id: 'item_1',
				body: { name: 'Labor', quantity: 2, unit_price: 9000, kind: 'labor' },
			}),
		method: 'PUT',
		path: 'https://api.housecallpro.com/jobs/ref_123/line_items/item_1',
		query: {},
		body: { name: 'Labor', quantity: 2, unit_price: 9000, kind: 'labor' },
		status: 200,
		headers: {},
	},
	'jobItems.delete': {
		invoke: () => api.jobItems.delete({ job_id: 'ref_123', id: 'item_1' }),
		method: 'DELETE',
		path: 'https://api.housecallpro.com/jobs/ref_123/line_items/item_1',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'jobMaterials.list': {
		invoke: () => api.jobMaterials.list({ job_id: 'ref_123' }),
		method: 'GET',
		path: 'https://api.housecallpro.com/jobs/ref_123/job_input_materials',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'jobMaterials.bulkUpdate': {
		invoke: () =>
			api.jobMaterials.bulkUpdate({
				job_id: 'ref_123',
				body: {
					job_input_materials: [{ uuid: 'mat_1', name: 'Wire', quantity: 3 }],
				},
			}),
		method: 'PUT',
		path: 'https://api.housecallpro.com/jobs/ref_123/job_input_materials/bulk_update',
		query: {},
		body: {
			job_input_materials: [{ uuid: 'mat_1', name: 'Wire', quantity: 3 }],
		},
		status: 200,
		headers: {},
	},
	'jobLinks.create': {
		invoke: () =>
			api.jobLinks.create({
				job_id: 'ref_123',
				body: { title: 'Permit', url: 'https://example.com/permit' },
			}),
		method: 'POST',
		path: 'https://api.housecallpro.com/jobs/ref_123/links',
		query: {},
		body: { title: 'Permit', url: 'https://example.com/permit' },
		status: 201,
		headers: {},
	},
	'jobAttachments.create': {
		invoke: () =>
			api.jobAttachments.create({
				job_id: 'ref_123',
				file: {
					base64: 'aGk=',
					filename: 'panel.jpg',
					contentType: 'image/jpeg',
				},
			}),
		method: 'POST',
		path: 'https://api.housecallpro.com/jobs/ref_123/attachments',
		query: {},
		body: '[form]',
		status: 202,
		headers: {},
	},
	'jobs.lock': {
		invoke: () => api.jobs.lock({ job_id: 'ref_123' }),
		method: 'POST',
		path: 'https://api.housecallpro.com/jobs/ref_123/lock',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'jobs.lockRange': {
		invoke: () =>
			api.jobs.lockRange({
				body: {
					starting_at: '2030-04-01T00:00:00Z',
					ending_at: '2030-04-30T00:00:00Z',
					statuses: ['completed'],
				},
			}),
		method: 'POST',
		path: 'https://api.housecallpro.com/jobs/lock',
		query: {},
		body: {
			starting_at: '2030-04-01T00:00:00Z',
			ending_at: '2030-04-30T00:00:00Z',
			statuses: ['completed'],
		},
		status: 200,
		headers: {},
	},
	'estimateLinks.create': {
		invoke: () =>
			api.estimateLinks.create({
				estimate_id: 'ref_123',
				option_id: 'ref_123',
				body: { title: 'Permit', url: 'https://example.com/permit' },
			}),
		method: 'POST',
		path: 'https://api.housecallpro.com/estimates/ref_123/options/ref_123/links',
		query: {},
		body: { title: 'Permit', url: 'https://example.com/permit' },
		status: 201,
		headers: {},
	},
	'estimateAttachments.create': {
		invoke: () =>
			api.estimateAttachments.create({
				estimate_id: 'ref_123',
				option_id: 'ref_123',
				file: {
					base64: 'aGk=',
					filename: 'panel.jpg',
					contentType: 'image/jpeg',
				},
			}),
		method: 'POST',
		path: 'https://api.housecallpro.com/estimates/ref_123/options/ref_123/attachments',
		query: {},
		body: '[form]',
		status: 202,
		headers: {},
	},
	'leads.convert': {
		invoke: () =>
			api.leads.convert({ id: 'ref_123', body: { type: 'estimate' } }),
		method: 'POST',
		path: 'https://api.housecallpro.com/leads/ref_123/convert',
		query: {},
		body: { type: 'estimate' },
		status: 201,
		headers: {},
	},
	'checklists.list': {
		invoke: () =>
			api.checklists.list({ job_uuids: ['job_1'], page: 1, per_page: 10 }),
		method: 'GET',
		path: 'https://api.housecallpro.com/checklists',
		query: { 'job_uuids[]': ['job_1'], page: '1', per_page: '10' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'invoices.preview': {
		invoke: () => api.invoices.preview({ uuid: 'ref_123' }),
		method: 'GET',
		path: 'https://api.housecallpro.com/api/invoices/ref_123/preview',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'pipeline.update': {
		invoke: () =>
			api.pipeline.update({
				body: {
					resource_type: 'lead',
					resource_id: 'lea_1',
					status_id: 'status_1',
				},
			}),
		method: 'PUT',
		path: 'https://api.housecallpro.com/pipeline/statuses',
		query: {},
		body: {
			resource_type: 'lead',
			resource_id: 'lea_1',
			status_id: 'status_1',
		},
		status: 200,
		headers: {},
	},
	'company.updateAvailability': {
		invoke: () =>
			api.company.updateAvailability({
				body: {
					availability_buffer_in_days: 1,
					daily_schedule_windows: [
						{
							day_name: 'monday',
							schedule_windows: [{ start_time: '08:00', end_time: '17:00' }],
						},
					],
				},
			}),
		method: 'PUT',
		path: 'https://api.housecallpro.com/company/schedule_availability',
		query: {},
		body: {
			availability_buffer_in_days: 1,
			daily_schedule_windows: [
				{
					day_name: 'monday',
					schedule_windows: [{ start_time: '08:00', end_time: '17:00' }],
				},
			],
		},
		status: 200,
		headers: {},
	},
	'company.updateFranchise': {
		invoke: () =>
			api.company.updateFranchise({
				body: { metadata: { franchisee_identifier: 'F-12' } },
			}),
		method: 'PATCH',
		path: 'https://api.housecallpro.com/company/franchise_info',
		query: {},
		body: { metadata: { franchisee_identifier: 'F-12' } },
		status: 200,
		headers: {},
	},
	'application.get': {
		invoke: () => api.application.get({}),
		method: 'GET',
		path: 'https://api.housecallpro.com/application',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'materials.create': {
		invoke: () =>
			api.materials.create({
				body: {
					material_category_uuid: 'cat_1',
					name: 'Breaker',
					price: 2500,
					cost: 1200,
				},
			}),
		method: 'POST',
		path: 'https://api.housecallpro.com/api/price_book/materials',
		query: { material_category_uuid: 'cat_1' },
		body: {
			material_category_uuid: 'cat_1',
			name: 'Breaker',
			price: 2500,
			cost: 1200,
		},
		status: 200,
		headers: {},
	},
	'materials.update': {
		invoke: () =>
			api.materials.update({ uuid: 'mat_1', body: { price: 2600 } }),
		method: 'PUT',
		path: 'https://api.housecallpro.com/api/price_book/materials/mat_1',
		query: {},
		body: { price: 2600 },
		status: 200,
		headers: {},
	},
	'materials.delete': {
		invoke: () => api.materials.delete({ uuid: 'mat_1' }),
		method: 'DELETE',
		path: 'https://api.housecallpro.com/api/price_book/materials/mat_1',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'materialCategories.create': {
		invoke: () =>
			api.materialCategories.create({ body: { name: 'Electrical' } }),
		method: 'POST',
		path: 'https://api.housecallpro.com/api/price_book/material_categories',
		query: {},
		body: { name: 'Electrical' },
		status: 200,
		headers: {},
	},
	'materialCategories.update': {
		invoke: () =>
			api.materialCategories.update({
				uuid: 'cat_1',
				body: { name: 'Panels' },
			}),
		method: 'PUT',
		path: 'https://api.housecallpro.com/api/price_book/material_categories/cat_1',
		query: {},
		body: { name: 'Panels' },
		status: 200,
		headers: {},
	},
	'materialCategories.delete': {
		invoke: () => api.materialCategories.delete({ uuid: 'cat_1' }),
		method: 'DELETE',
		path: 'https://api.housecallpro.com/api/price_book/material_categories/cat_1',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'priceForms.list': {
		invoke: () => api.priceForms.list({}),
		method: 'GET',
		path: 'https://api.housecallpro.com/api/price_book/price_forms',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'priceForms.get': {
		invoke: () => api.priceForms.get({ uuid: 'form_1' }),
		method: 'GET',
		path: 'https://api.housecallpro.com/api/price_book/price_forms/form_1',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'priceForms.create': {
		invoke: () =>
			api.priceForms.create({
				body: {
					name: 'Fan install',
					fields_attributes: [
						{
							name: 'Ceiling height',
							kind: 'single_select',
							options_attributes: [{ name: 'Over 10 feet', price: 5000 }],
						},
					],
				},
			}),
		method: 'POST',
		path: 'https://api.housecallpro.com/api/price_book/price_forms',
		query: {},
		body: {
			name: 'Fan install',
			fields_attributes: [
				{
					name: 'Ceiling height',
					kind: 'single_select',
					options_attributes: [{ name: 'Over 10 feet', price: 5000 }],
				},
			],
		},
		status: 200,
		headers: {},
	},
	'priceForms.update': {
		invoke: () =>
			api.priceForms.update({ uuid: 'form_1', body: { taxable: true } }),
		method: 'PUT',
		path: 'https://api.housecallpro.com/api/price_book/price_forms/form_1',
		query: {},
		body: { taxable: true },
		status: 200,
		headers: {},
	},
	'priceForms.delete': {
		invoke: () => api.priceForms.delete({ uuid: 'form_1' }),
		method: 'DELETE',
		path: 'https://api.housecallpro.com/api/price_book/price_forms/form_1',
		query: {},
		body: undefined,
		status: 204,
		headers: {},
	},
	'estimates.create': {
		invoke: () =>
			api.estimates.create({
				body: {
					customer_id: 'cus_1',
					address_id: 'adr_1',
					note: 'Panel upgrade',
					options: [
						{
							name: 'Panel upgrade',
							line_items: [
								{ name: '200 amp panel', quantity: 1, unit_price: 250000 },
							],
						},
					],
					schedule: {
						start_time: '2030-04-09T14:00:00Z',
						end_time: '2030-04-09T15:00:00Z',
						notify_customer: false,
					},
				},
			}),
		method: 'POST',
		path: 'https://api.housecallpro.com/estimates',
		query: {},
		body: {
			customer_id: 'cus_1',
			address_id: 'adr_1',
			note: 'Panel upgrade',
			options: [
				{
					name: 'Panel upgrade',
					line_items: [
						{ name: '200 amp panel', quantity: 1, unit_price: 250000 },
					],
				},
			],
			schedule: {
				start_time: '2030-04-09T14:00:00Z',
				end_time: '2030-04-09T15:00:00Z',
				notify_customer: false,
			},
		},
		status: 200,
		headers: {},
	},
	'estimateOptions.create': {
		invoke: () =>
			api.estimateOptions.create({
				estimate_id: 'ref_123',
				body: {
					name: 'Panel and surge protection',
					line_items: [
						{ name: 'Surge protector', quantity: 1, unit_price: 30000 },
					],
					tax: { taxable: true, tax_rate: 0.0825, tax_name: 'Sales Tax' },
				},
			}),
		method: 'POST',
		path: 'https://api.housecallpro.com/estimates/ref_123/options',
		query: {},
		body: {
			name: 'Panel and surge protection',
			line_items: [{ name: 'Surge protector', quantity: 1, unit_price: 30000 }],
			tax: { taxable: true, tax_rate: 0.0825, tax_name: 'Sales Tax' },
		},
		status: 201,
		headers: {},
	},
	'estimateOptions.schedule': {
		invoke: () =>
			api.estimateOptions.schedule({
				estimate_id: 'ref_123',
				option_id: 'ref_123',
				body: {
					start_time: '2030-04-09T14:00:00Z',
					end_time: '2030-04-09T15:00:00Z',
					notify: false,
					notify_pro: false,
				},
			}),
		method: 'PUT',
		path: 'https://api.housecallpro.com/estimates/ref_123/options/ref_123/schedule',
		query: {},
		body: {
			start_time: '2030-04-09T14:00:00Z',
			end_time: '2030-04-09T15:00:00Z',
			notify: false,
			notify_pro: false,
		},
		status: 200,
		headers: {},
	},
	'estimateOptions.approve': {
		invoke: () =>
			api.estimateOptions.approve({ body: { option_ids: ['est_1'] } }),
		method: 'POST',
		path: 'https://api.housecallpro.com/estimates/options/approve',
		query: {},
		body: { option_ids: ['est_1'] },
		status: 200,
		headers: {},
	},
	'estimateOptions.decline': {
		invoke: () =>
			api.estimateOptions.decline({ body: { option_ids: ['est_1'] } }),
		method: 'POST',
		path: 'https://api.housecallpro.com/estimates/options/decline',
		query: {},
		body: { option_ids: ['est_1'] },
		status: 200,
		headers: {},
	},
	'estimateItems.bulkUpdate': {
		invoke: () =>
			api.estimateItems.bulkUpdate({
				estimate_id: 'ref_123',
				option_id: 'ref_123',
				body: {
					line_items: [
						{
							id: 'item_1',
							name: '200 amp panel',
							quantity: 1,
							unit_price: 260000,
						},
					],
				},
			}),
		method: 'PUT',
		path: 'https://api.housecallpro.com/estimates/ref_123/options/ref_123/line_items/bulk_update',
		query: {},
		body: {
			line_items: [
				{
					id: 'item_1',
					name: '200 amp panel',
					quantity: 1,
					unit_price: 260000,
				},
			],
		},
		status: 200,
		headers: {},
	},
	'estimateNotes.create': {
		invoke: () =>
			api.estimateNotes.create({
				estimate_id: 'ref_123',
				option_id: 'ref_123',
				body: { content: 'Inspection' },
			}),
		method: 'POST',
		path: 'https://api.housecallpro.com/estimates/ref_123/options/ref_123/notes',
		query: {},
		body: { content: 'Inspection' },
		status: 201,
		headers: {},
	},
	'estimateNotes.delete': {
		invoke: () =>
			api.estimateNotes.delete({
				estimate_id: 'ref_123',
				option_id: 'ref_123',
				note_id: 'ref_123',
			}),
		method: 'DELETE',
		path: 'https://api.housecallpro.com/estimates/ref_123/options/ref_123/notes/ref_123',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'jobTags.add': {
		invoke: () =>
			api.jobTags.add({ job_id: 'ref_123', body: { tag_id: 'tag_1' } }),
		method: 'POST',
		path: 'https://api.housecallpro.com/jobs/ref_123/tags',
		query: {},
		body: { tag_id: 'tag_1' },
		status: 201,
		headers: {},
	},
	'jobTags.remove': {
		invoke: () => api.jobTags.remove({ job_id: 'ref_123', tag_id: 'ref_123' }),
		method: 'DELETE',
		path: 'https://api.housecallpro.com/jobs/ref_123/tags/ref_123',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'appointments.create': {
		invoke: () =>
			api.appointments.create({
				job_id: 'ref_123',
				body: {
					start_time: '2030-04-09T14:00:00Z',
					end_time: '2030-04-09T15:00:00Z',
					dispatched_employees_ids: ['emp_1'],
				},
			}),
		method: 'POST',
		path: 'https://api.housecallpro.com/jobs/ref_123/appointments',
		query: {},
		body: {
			start_time: '2030-04-09T14:00:00Z',
			end_time: '2030-04-09T15:00:00Z',
			dispatched_employees_ids: ['emp_1'],
		},
		status: 201,
		headers: {},
	},
	'appointments.update': {
		invoke: () =>
			api.appointments.update({
				job_id: 'ref_123',
				appointment_id: 'ref_123',
				body: {
					start_time: '2030-04-09T14:00:00Z',
					end_time: '2030-04-09T15:00:00Z',
					dispatched_employees_ids: ['emp_1'],
				},
			}),
		method: 'PUT',
		path: 'https://api.housecallpro.com/jobs/ref_123/appointments/ref_123',
		query: {},
		body: {
			start_time: '2030-04-09T14:00:00Z',
			end_time: '2030-04-09T15:00:00Z',
			dispatched_employees_ids: ['emp_1'],
		},
		status: 200,
		headers: {},
	},
	'appointments.delete': {
		invoke: () =>
			api.appointments.delete({ job_id: 'ref_123', appointment_id: 'ref_123' }),
		method: 'DELETE',
		path: 'https://api.housecallpro.com/jobs/ref_123/appointments/ref_123',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'jobs.schedule': {
		invoke: () =>
			api.jobs.schedule({
				job_id: 'ref_123',
				body: {
					start_time: '2030-04-09T14:00:00Z',
					end_time: '2030-04-09T15:00:00Z',
					notify: false,
					notify_pro: false,
				},
			}),
		method: 'PUT',
		path: 'https://api.housecallpro.com/jobs/ref_123/schedule',
		query: {},
		body: {
			start_time: '2030-04-09T14:00:00Z',
			end_time: '2030-04-09T15:00:00Z',
			notify: false,
			notify_pro: false,
		},
		status: 200,
		headers: {},
	},
	'jobs.unschedule': {
		invoke: () => api.jobs.unschedule({ job_id: 'ref_123' }),
		method: 'DELETE',
		path: 'https://api.housecallpro.com/jobs/ref_123/schedule',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'jobs.dispatch': {
		invoke: () =>
			api.jobs.dispatch({
				job_id: 'ref_123',
				body: { dispatched_employees: [{ employee_id: 'emp_1' }] },
			}),
		method: 'PUT',
		path: 'https://api.housecallpro.com/jobs/ref_123/dispatch',
		query: {},
		body: { dispatched_employees: [{ employee_id: 'emp_1' }] },
		status: 200,
		headers: {},
	},
	'webhooks.subscribe': {
		invoke: () => api.webhooks.subscribe({}),
		method: 'POST',
		path: 'https://api.housecallpro.com/webhooks/subscription',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'webhooks.unsubscribe': {
		invoke: () => api.webhooks.unsubscribe({}),
		method: 'DELETE',
		path: 'https://api.housecallpro.com/webhooks/subscription',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
};
it.each(Object.keys(cases) as Name[])(
	'checks %s through createCorsair',
	async (name) => {
		const c = cases[name];
		expect(contracts[name].input.safeParse(examples[name].args).success).toBe(
			true,
		);
		const value = replies[name];
		const wire = mock().mockResolvedValueOnce(
			value === null
				? new Response(null, { status: c.status })
				: typeof value === 'string'
					? new Response(value, { status: c.status })
					: Response.json(value, { status: c.status }),
		);
		const result = await c.invoke();
		if (typeof value === 'string')
			expect(result).toMatchObject({ contentType: 'text/html', text: value });
		else
			expect(result).toEqual(
				contracts[name].output.parse(value ?? { status: c.status }),
			);
		const [target, init] = wire.mock.calls.at(-1) ?? [];
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe(c.path);
		expect(init).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		const headers = new Headers(init?.headers);
		expect(headers.get('authorization')).toBe('Token fixture');
		for (const [k, v] of Object.entries(c.headers))
			expect(headers.get(k)).toBe(v);
		const params = new URLSearchParams();
		for (const [k, v] of Object.entries(c.query))
			for (const val of [v].flat()) params.append(k, val);
		expect([...url.searchParams].sort()).toEqual([...params].sort());
		if (init?.body instanceof FormData) {
			expect(c.body).toBe('[form]');
			// A content type set by hand would lack the boundary of the form.
			expect(headers.has('content-type')).toBe(false);
			const file = init.body.get('file') as File;
			expect([file.name, file.type, await file.text()]).toEqual([
				'panel.jpg',
				'image/jpeg',
				'hi',
			]);
		} else
			expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
				c.body,
			);
	},
);
it('keeps status and retry delay without returning vendor errors or following redirects', async () => {
	const wire = mock();
	for (const status of [429, 302, 500]) {
		wire.mockResolvedValueOnce(
			Response.json(
				{ error: 'sensitive' },
				{
					status,
					headers: { 'Retry-After': '4', location: 'https://example.org/' },
				},
			),
		);
		const failed = await cases['addresses.create']
			.invoke()
			.catch((e: unknown) => e);
		expect(failed).toBeInstanceOf(ApiError);
		expect(failed).toMatchObject({ status, retryAfter: 4000 });
		expect(JSON.stringify(failed)).not.toContain('sensitive');
	}
	expect(
		wire.mock.calls.filter(
			([url]) => String(url) === cases['addresses.create'].path,
		),
	).toHaveLength(3);
});
it('rejects malformed results for every contract', () => {
	for (const op of Object.values(contracts)) {
		expect(op.output.safeParse({ invalid: true }).success).toBe(false);
		expect(op.input.safeParse({ unexpected: true }).success).toBe(false);
	}
});
const names = Object.keys(cases) as (keyof typeof cases)[];
const changes = names.filter(
	(name) => housecallproEndpointMeta[name].riskLevel !== 'read',
);
it('marks every action that is not a GET as a change', () => {
	expect(changes).toEqual(names.filter((name) => cases[name].method !== 'GET'));
	expect(changes.length).toBeGreaterThan(40);
});
it.each(changes)(
	'never reports %s as failed once Housecall Pro accepted it',
	async (name) => {
		// A 204 can't carry a body.
		const status = cases[name].status === 204 ? 200 : cases[name].status;
		for (const body of [{}, { something: 'else' }, [{ id: 7 }]]) {
			mock().mockResolvedValueOnce(Response.json(body, { status }));
			const reply = await cases[name].invoke();
			// Some deletes document no body and return the status alone.
			expect([body, { status }]).toContainEqual(reply);
		}
		for (const body of ['', 'null', '<html>']) {
			mock().mockResolvedValueOnce(new Response(body || null, { status }));
			expect(await cases[name].invoke()).toMatchObject({ status });
		}
		// A refusal is still an error.
		mock().mockResolvedValueOnce(Response.json({}, { status: 422 }));
		await expect(cases[name].invoke()).rejects.toMatchObject({ status: 422 });
	},
);
it('says that a scheduled visit was saved when the reply is empty', async () => {
	const visit = () =>
		api.estimateOptions.schedule({
			estimate_id: 'csr_1',
			option_id: 'est_1',
			body: {
				start_time: '2030-12-30T18:00:00Z',
				end_time: '2030-12-30T19:00:00Z',
				arrival_window_in_minutes: 60,
				notify: true,
				notify_pro: false,
				dispatched_employees: [{ employee_id: 'pro_1' }],
			},
		});
	mock().mockResolvedValueOnce(new Response(null, { status: 200 }));
	await expect(visit()).resolves.toEqual({ status: 200, note: UNREAD });
	const option = { id: 'est_1', schedule: { start_time: '2030-12-30T18:00Z' } };
	mock().mockResolvedValueOnce(Response.json(option));
	await expect(visit()).resolves.toEqual(option);
});
it('sanitizes malformed JSON and transport failures', async () => {
	mock()
		.mockResolvedValueOnce(new Response('<sensitive>'))
		.mockRejectedValueOnce(new Error('sensitive'))
		.mockResolvedValueOnce(Response.json({ invalid: true }));
	for (let i = 0; i < 3; i++)
		await expect(cases['company.get'].invoke()).rejects.toThrow(/response/);
});

it('accepts the second no-pipeline example from the v1 specification', () => {
	expect(
		contracts['pipeline.list'].output.safeParse({
			page: 1,
			page_size: 10,
			total_pages: 0,
			total_items: 0,
			statuses: [],
		}).success,
	).toBe(true);
});
it('does not reuse the default token across tenants or selected accounts', async () => {
	const app = createCorsair({
		plugins: [housecallpro({ key: 'personal' })],
		multiTenancy: true,
	});
	const wire = mock();
	await expect(
		app.withTenant('other').housecallpro.api.company.get({}),
	).rejects.toBeInstanceOf(AuthMissingError);
	await expect(
		app
			.withTenant('default', { accounts: { housecallpro: 'another' } })
			.housecallpro.api.company.get({}),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
});
it.each(['company.get', 'tags.create'] as const)(
	'refreshes partner OAuth grants once for %s without switching to token authentication',
	async (name) => {
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'housecallpro', 'north');
			const app = createCorsair({
				plugins: [housecallpro({ authType: 'oauth_2', key: 'personal' })],
				database: db,
				kek: Buffer.alloc(32, 4).toString('base64'),
				multiTenancy: true,
			});
			const account = app.withTenant('north').housecallpro;
			await app.keys.housecallpro.issue_new_dek();
			await app.keys.housecallpro.set_client_id('test-client');
			await app.keys.housecallpro.set_client_secret('test-secret');
			await app.keys.housecallpro.set_redirect_url('https://example.org/oauth');
			await account.keys.issue_new_dek();
			await account.keys.set_access_token('first');
			await account.keys.set_refresh_token('refresh');
			const wire = mock()
				.mockResolvedValueOnce(Response.json({}, { status: 401 }))
				.mockResolvedValueOnce(
					Response.json({
						access_token: 'second',
						refresh_token: 'rotated',
						expires_in: 3600,
					}),
				)
				.mockResolvedValueOnce(
					Response.json(replies[name], { status: cases[name].status }),
				);
			if (name === 'company.get') await account.api.company.get({});
			else await account.api.tags.create({ body: { name: 'Referral' } });
			expect(wire.mock.calls[0]?.[0]).toBe(cases[name].path);
			expect(wire.mock.calls[2]?.[0]).toBe(cases[name].path);
			expect(wire.mock.calls[2]?.[1]?.body).toEqual(
				wire.mock.calls[0]?.[1]?.body,
			);
			expect(wire.mock.calls[1]?.[0]).toBe(
				'https://api.housecallpro.com/oauth/token',
			);
			expect(JSON.parse(String(wire.mock.calls[1]?.[1]?.body))).toMatchObject({
				grant_type: 'refresh_token',
				redirect_uri: 'https://example.org/oauth',
			});
			expect(
				wire.mock.calls.map(([, init]) =>
					new Headers(init?.headers).get('authorization'),
				),
			).toEqual(['Bearer first', null, 'Bearer second']);
			expect(await account.keys.get_refresh_token()).toBe('rotated');
		} finally {
			cleanup();
		}
	},
);

it('preserves job and estimate customers, work status and invoice balances', async () => {
	mock()
		.mockResolvedValueOnce(Response.json(replies['jobs.get']))
		.mockResolvedValueOnce(Response.json(replies['estimates.get']))
		.mockResolvedValueOnce(Response.json(replies['invoices.get']));
	await expect(api.jobs.get({ id: 'ref_123' })).resolves.toMatchObject({
		work_status: 'scheduled',
		total_amount: 12500,
		customer: { id: 'cus_123', first_name: 'Casey', last_name: 'Lee' },
	});
	await expect(
		api.estimates.get({ estimate_id: 'ref_123' }),
	).resolves.toMatchObject({
		estimate_number: 'E-214',
		work_status: 'needs scheduling',
		customer: { id: 'cus_456', first_name: 'Sam', last_name: null },
	});
	await expect(api.invoices.get({ uuid: 'ref_123' })).resolves.toMatchObject({
		status: 'sent',
		amount: 12500,
		due_amount: 7500,
	});
});
it.each([
	'appointments.create',
	'appointments.update',
	'jobs.schedule',
] as const)(
	'validates %s independently of the local DST transition',
	(name) => {
		const check = (start_time: string, end_time: string) => {
			const args =
				name === 'jobs.schedule'
					? { notify: false, notify_pro: false }
					: { dispatched_employees_ids: ['emp_1'] };
			return contracts[name].input.safeParse({
				job_id: 'ref_123',
				...(name === 'appointments.update'
					? { appointment_id: 'ref_123' }
					: {}),
				body: { ...args, start_time, end_time },
			}).success;
		};
		expect(check('2030-03-10T02:30:00', '2030-03-10T03:00:00')).toBe(true);
		expect(check('2030-03-10T02:30:00', '2030-03-10T03:00:00Z')).toBe(true);
		expect(
			check('2030-03-10T02:30:00-05:00', '2030-03-10T03:00:00-04:00'),
		).toBe(false);
		expect(check('2030-03-10T03:00:00', '2030-03-10T03:00:00')).toBe(false);
	},
);

it('stops on a second OAuth refusal and never refreshes a write after an ambiguous failure', async () => {
	const auth = {
		key: 'Bearer first',
		_refreshAuth: jest.fn().mockResolvedValue('Bearer second'),
	};
	const write = () =>
		call(auth, '/tags', { method: 'POST', body: { name: 'Referral' } });
	const wire = mock()
		.mockResolvedValueOnce(new Response(null, { status: 401 }))
		.mockResolvedValueOnce(new Response(null, { status: 401 }))
		.mockRejectedValueOnce(new Error('offline'))
		.mockResolvedValueOnce(new Response(null, { status: 503 }))
		.mockResolvedValueOnce(new Response('not JSON'));
	await expect(write()).rejects.toMatchObject({ status: 401 });
	await expect(write()).rejects.toThrow(/response/);
	await expect(write()).rejects.toMatchObject({ status: 503 });
	// This one was accepted: an error would make the caller send it again.
	await expect(write()).resolves.toEqual({ status: 200, note: UNREAD });
	expect(auth._refreshAuth).toHaveBeenCalledTimes(1);
	expect(wire).toHaveBeenCalledTimes(5);
});

it('gives the option IDs of a new estimate to the next action', async () => {
	mock().mockResolvedValueOnce(Response.json(replies['estimates.create']));
	const created = await api.estimates.create({
		body: { customer_id: 'cus_1', options: [{ name: 'Panel upgrade' }] },
	});
	// Typed as well: this line needs no cast.
	const ids: string[] = (created.options ?? []).map((made) => made.id);
	expect(ids).toEqual(['est_1']);
});

it('checks an estimate before it reaches Housecall Pro', () => {
	const fits = (extra: object) =>
		contracts['estimates.create'].input.safeParse({
			body: { customer_id: 'cus_1', ...extra },
		}).success;
	const start_time = '2030-04-09T14:00:00Z';
	expect(fits({})).toBe(true);
	expect(fits({ tax: { taxable: false } })).toBe(true);
	expect(fits({ tax: { taxable: true } })).toBe(false);
	expect(
		fits({ tax: { taxable: true, tax_rate: 8.25, tax_name: 'Tax' } }),
	).toBe(false);
	// Whether to message the customer is never left to a default.
	expect(fits({ schedule: { start_time } })).toBe(false);
	expect(fits({ schedule: { start_time, notify_customer: false } })).toBe(true);
	expect(
		fits({
			schedule: { start_time, end_time: start_time, notify_customer: false },
		}),
	).toBe(false);
	// Housecall Pro has no such field, so nobody should think it was saved.
	expect(fits({ estimate_date: '2025-04-09' })).toBe(false);
});

it('says why Housecall Pro refused a request, on one line and never in full', async () => {
	const refused = async (body: object | string, status = 422) => {
		mock().mockResolvedValueOnce(
			typeof body === 'string'
				? new Response(body, { status })
				: Response.json(body, { status }),
		);
		return api.jobLinks
			.create({
				job_id: 'job_1',
				body: { title: 'Permit', url: 'https://example.com' },
			})
			.catch((e: ApiError) => e) as Promise<ApiError>;
	};
	const message =
		'Housecall Pro request failed (422): Address does not belong to customer';
	const error = await refused({
		error: { message: 'Address does not\n belong to customer' },
	});
	expect(error.message).toBe(message);
	// Hub shows an agent the words it finds here.
	expect(error.body).toEqual({ error: { message } });
	expect((await refused({ error: 'No such job' }, 404)).message).toBe(
		'Housecall Pro request failed (404): No such job',
	);
	expect(
		(await refused({ error: { message: 'No access. '.repeat(500) } })).message
			.length,
	).toBeLessThan(200);
	// One endless word says nothing, and must not keep the caller waiting.
	const from = performance.now();
	expect(
		(await refused({ error: { message: '1'.repeat(60_000) } })).message,
	).toBe('Housecall Pro request failed (422).');
	expect(performance.now() - from).toBeLessThan(500);
	// The long code shrinks to one word, so the first cut, five characters into
	// the address, would show. Half of an address no longer looks like one.
	const split = `${'a1'.repeat(497)} ada.lovelace@example.com`;
	expect((await refused({ error: { message: split } })).message).toBe(
		'Housecall Pro request failed (422): [redacted]',
	);
	for (const body of ['<html>sensitive</html>', { error: { code: 7 } }, {}])
		expect((await refused(body)).message).toBe(
			'Housecall Pro request failed (422).',
		);
});

it.each([
	['Email ada@example.com is taken', 'Email [redacted] is taken'],
	['Call (555) 010-4477 or +1 555.010.4478', 'Call [redacted] or [redacted]'],
	['Key fixture is not allowed', 'Key [redacted] is not allowed'],
	[
		'Token 0046421dc0ba47ec87bef0c089415380 expired',
		'Token [redacted] expired',
	],
	// The cut must not leave the start of an address behind.
	[
		`${'x'.repeat(150)} ada.lovelace@example.com`,
		`${'x'.repeat(150)} [redacted`,
	],
	// What a caller needs to put the request right stays.
	[
		'start_time 2030-04-09T14:00:00Z is after end_time 2030-04-09',
		'start_time 2030-04-09T14:00:00Z is after end_time 2030-04-09',
	],
	[
		'Invoice 1024 must be unique, price 250000 is too high',
		'Invoice 1024 must be unique, price 250000 is too high',
	],
])('keeps private details out of a refusal: %s', async (said, shown) => {
	mock().mockResolvedValueOnce(
		Response.json({ error: { message: said } }, { status: 422 }),
	);
	const error = (await api.jobs
		.get({ id: 'job_1' })
		.catch((e: ApiError) => e)) as ApiError;
	const message = `Housecall Pro request failed (422): ${shown}`;
	expect(error.message).toBe(message);
	expect(error.body).toEqual({ error: { message } });
});

it('checks the parts of a job, a lead and a line item that depend on each other', () => {
	const job = (schedule: object) =>
		contracts['jobs.create'].input.safeParse({
			body: { customer_id: 'cus_1', address_id: 'adr_1', schedule },
		}).success;
	expect(job({ scheduled_start: '2030-04-09T14:00:00' })).toBe(true);
	expect(job({ anytime: true, anytime_start_date: '2030-04-09' })).toBe(true);
	expect(job({ anytime: true })).toBe(false);
	expect(job({ arrival_window: 30 })).toBe(false);
	const lead = (body: object) =>
		contracts['leads.create'].input.safeParse({ body }).success;
	expect(lead({ customer_id: 'cus_1' })).toBe(true);
	expect(lead({ customer: { first_name: 'Ada' } })).toBe(true);
	expect(lead({})).toBe(false);
	expect(lead({ customer_id: 'cus_1', customer: { first_name: 'Ada' } })).toBe(
		false,
	);
	// Leaving line items out deletes them unless the caller says otherwise.
	expect(
		contracts['jobItems.bulkUpdate'].input.safeParse({
			job_id: 'job_1',
			body: { line_items: [{ name: 'Labor' }] },
		}).success,
	).toBe(false);
	expect(
		contracts['checklists.list'].input.safeParse({ page: 1 }).success,
	).toBe(false);
});
