// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { executePermission } from 'corsair';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import {
	servicetitanEndpointSchemas as contracts,
	servicetitan,
} from './index';

const config = {
	key: 'test-secret',
	clientId: 'test-client',
	appKey: 'test-app',
	tenantId: '101',
};
const target = {
	accountId: 'default',
	tenantId: config.tenantId,
	environment: 'production',
} as const;
const create = () =>
	createCorsair({ plugins: [servicetitan(config)] }).servicetitan.api;
let api: ReturnType<typeof create>;
beforeEach(() => {
	api = create();
});
const mock = () =>
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ access_token: 'grant', expires_in: 900 }),
		);

type Name = keyof typeof contracts;
// Fixtures vary by endpoint. The individual schemas below check their input and response shapes.
const examples = (
	require('./plugin-docs.yaml') as {
		apiExamples: Record<Name, { args: unknown }>;
	}
).apiExamples;
const replies = require('./responses.json') as Record<Name, unknown>;
// This table mixes unrelated operations whose bodies and return types have no common shape.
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
	'customers.list': {
		invoke: () =>
			api.customers.list({ page: 1, pageSize: 10, includeTotal: true }),
		method: 'GET',
		path: 'https://api.servicetitan.io/crm/v2/tenant/101/customers',
		query: { page: '1', pageSize: '10', includeTotal: 'true' },
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'customers.get': {
		invoke: () => api.customers.get({ id: 123 }),
		method: 'GET',
		path: 'https://api.servicetitan.io/crm/v2/tenant/101/customers/123',
		query: {},
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'locations.list': {
		invoke: () =>
			api.locations.list({ page: 1, pageSize: 10, includeTotal: true }),
		method: 'GET',
		path: 'https://api.servicetitan.io/crm/v2/tenant/101/locations',
		query: { page: '1', pageSize: '10', includeTotal: 'true' },
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'locations.get': {
		invoke: () => api.locations.get({ id: 123 }),
		method: 'GET',
		path: 'https://api.servicetitan.io/crm/v2/tenant/101/locations/123',
		query: {},
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'bookings.list': {
		invoke: () =>
			api.bookings.list({ page: 1, pageSize: 10, includeTotal: true }),
		method: 'GET',
		path: 'https://api.servicetitan.io/crm/v2/tenant/101/bookings',
		query: { page: '1', pageSize: '10', includeTotal: 'true' },
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'bookings.get': {
		invoke: () => api.bookings.get({ id: 123 }),
		method: 'GET',
		path: 'https://api.servicetitan.io/crm/v2/tenant/101/bookings/123',
		query: {},
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'leads.list': {
		invoke: () => api.leads.list({ page: 1, pageSize: 10, includeTotal: true }),
		method: 'GET',
		path: 'https://api.servicetitan.io/crm/v2/tenant/101/leads',
		query: { page: '1', pageSize: '10', includeTotal: 'true' },
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'leads.get': {
		invoke: () => api.leads.get({ id: 123 }),
		method: 'GET',
		path: 'https://api.servicetitan.io/crm/v2/tenant/101/leads/123',
		query: {},
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'contacts.list': {
		invoke: () =>
			api.contacts.list({ page: 1, pageSize: 10, includeTotal: true }),
		method: 'GET',
		path: 'https://api.servicetitan.io/crm/v2/tenant/101/contacts',
		query: { page: '1', pageSize: '10', includeTotal: 'true' },
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'contacts.get': {
		invoke: () => api.contacts.get({ id: 123 }),
		method: 'GET',
		path: 'https://api.servicetitan.io/crm/v2/tenant/101/contacts/123',
		query: {},
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'jobs.list': {
		invoke: () => api.jobs.list({ page: 1, pageSize: 10, includeTotal: true }),
		method: 'GET',
		path: 'https://api.servicetitan.io/jpm/v2/tenant/101/jobs',
		query: { page: '1', pageSize: '10', includeTotal: 'true' },
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'jobs.get': {
		invoke: () => api.jobs.get({ id: 123 }),
		method: 'GET',
		path: 'https://api.servicetitan.io/jpm/v2/tenant/101/jobs/123',
		query: {},
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'appointments.list': {
		invoke: () =>
			api.appointments.list({ page: 1, pageSize: 10, includeTotal: true }),
		method: 'GET',
		path: 'https://api.servicetitan.io/jpm/v2/tenant/101/appointments',
		query: { page: '1', pageSize: '10', includeTotal: 'true' },
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'appointments.get': {
		invoke: () => api.appointments.get({ id: 123 }),
		method: 'GET',
		path: 'https://api.servicetitan.io/jpm/v2/tenant/101/appointments/123',
		query: {},
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'projects.list': {
		invoke: () =>
			api.projects.list({ page: 1, pageSize: 10, includeTotal: true }),
		method: 'GET',
		path: 'https://api.servicetitan.io/jpm/v2/tenant/101/projects',
		query: { page: '1', pageSize: '10', includeTotal: 'true' },
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'projects.get': {
		invoke: () => api.projects.get({ id: 123 }),
		method: 'GET',
		path: 'https://api.servicetitan.io/jpm/v2/tenant/101/projects/123',
		query: {},
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'jobTypes.list': {
		invoke: () =>
			api.jobTypes.list({ page: 1, pageSize: 10, includeTotal: true }),
		method: 'GET',
		path: 'https://api.servicetitan.io/jpm/v2/tenant/101/job-types',
		query: { page: '1', pageSize: '10', includeTotal: 'true' },
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'jobTypes.get': {
		invoke: () => api.jobTypes.get({ id: 123 }),
		method: 'GET',
		path: 'https://api.servicetitan.io/jpm/v2/tenant/101/job-types/123',
		query: {},
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'projectTypes.list': {
		invoke: () =>
			api.projectTypes.list({ page: 1, pageSize: 10, includeTotal: true }),
		method: 'GET',
		path: 'https://api.servicetitan.io/jpm/v2/tenant/101/project-types',
		query: { page: '1', pageSize: '10', includeTotal: 'true' },
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'projectTypes.get': {
		invoke: () => api.projectTypes.get({ id: 123 }),
		method: 'GET',
		path: 'https://api.servicetitan.io/jpm/v2/tenant/101/project-types/123',
		query: {},
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'projectStatuses.list': {
		invoke: () =>
			api.projectStatuses.list({ page: 1, pageSize: 10, includeTotal: true }),
		method: 'GET',
		path: 'https://api.servicetitan.io/jpm/v2/tenant/101/project-statuses',
		query: { page: '1', pageSize: '10', includeTotal: 'true' },
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'projectStatuses.get': {
		invoke: () => api.projectStatuses.get({ id: 123 }),
		method: 'GET',
		path: 'https://api.servicetitan.io/jpm/v2/tenant/101/project-statuses/123',
		query: {},
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'businessUnits.list': {
		invoke: () =>
			api.businessUnits.list({ page: 1, pageSize: 10, includeTotal: true }),
		method: 'GET',
		path: 'https://api.servicetitan.io/settings/v2/tenant/101/business-units',
		query: { page: '1', pageSize: '10', includeTotal: 'true' },
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'businessUnits.get': {
		invoke: () => api.businessUnits.get({ id: 123 }),
		method: 'GET',
		path: 'https://api.servicetitan.io/settings/v2/tenant/101/business-units/123',
		query: {},
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'technicians.list': {
		invoke: () =>
			api.technicians.list({ page: 1, pageSize: 10, includeTotal: true }),
		method: 'GET',
		path: 'https://api.servicetitan.io/settings/v2/tenant/101/technicians',
		query: { page: '1', pageSize: '10', includeTotal: 'true' },
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'technicians.get': {
		invoke: () => api.technicians.get({ id: 123 }),
		method: 'GET',
		path: 'https://api.servicetitan.io/settings/v2/tenant/101/technicians/123',
		query: {},
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'employees.list': {
		invoke: () =>
			api.employees.list({ page: 1, pageSize: 10, includeTotal: true }),
		method: 'GET',
		path: 'https://api.servicetitan.io/settings/v2/tenant/101/employees',
		query: { page: '1', pageSize: '10', includeTotal: 'true' },
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'employees.get': {
		invoke: () => api.employees.get({ id: 123 }),
		method: 'GET',
		path: 'https://api.servicetitan.io/settings/v2/tenant/101/employees/123',
		query: {},
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'tagTypes.list': {
		invoke: () =>
			api.tagTypes.list({ page: 1, pageSize: 10, includeTotal: true }),
		method: 'GET',
		path: 'https://api.servicetitan.io/settings/v2/tenant/101/tag-types',
		query: { page: '1', pageSize: '10', includeTotal: 'true' },
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'teams.list': {
		invoke: () => api.teams.list({ page: 1, pageSize: 10, includeTotal: true }),
		method: 'GET',
		path: 'https://api.servicetitan.io/dispatch/v2/tenant/101/teams',
		query: { page: '1', pageSize: '10', includeTotal: 'true' },
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'teams.get': {
		invoke: () => api.teams.get({ id: 123 }),
		method: 'GET',
		path: 'https://api.servicetitan.io/dispatch/v2/tenant/101/teams/123',
		query: {},
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'zones.list': {
		invoke: () => api.zones.list({ page: 1, pageSize: 10, includeTotal: true }),
		method: 'GET',
		path: 'https://api.servicetitan.io/dispatch/v2/tenant/101/zones',
		query: { page: '1', pageSize: '10', includeTotal: 'true' },
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'zones.get': {
		invoke: () => api.zones.get({ id: 123 }),
		method: 'GET',
		path: 'https://api.servicetitan.io/dispatch/v2/tenant/101/zones/123',
		query: {},
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'appointmentAssignments.list': {
		invoke: () =>
			api.appointmentAssignments.list({
				page: 1,
				pageSize: 10,
				includeTotal: true,
			}),
		method: 'GET',
		path: 'https://api.servicetitan.io/dispatch/v2/tenant/101/appointment-assignments',
		query: { page: '1', pageSize: '10', includeTotal: 'true' },
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'technicianShifts.list': {
		invoke: () =>
			api.technicianShifts.list({ page: 1, pageSize: 10, includeTotal: true }),
		method: 'GET',
		path: 'https://api.servicetitan.io/dispatch/v2/tenant/101/technician-shifts',
		query: { page: '1', pageSize: '10', includeTotal: 'true' },
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'technicianShifts.get': {
		invoke: () => api.technicianShifts.get({ id: 123 }),
		method: 'GET',
		path: 'https://api.servicetitan.io/dispatch/v2/tenant/101/technician-shifts/123',
		query: {},
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'arrivalWindows.list': {
		invoke: () =>
			api.arrivalWindows.list({ page: 1, pageSize: 10, includeTotal: true }),
		method: 'GET',
		path: 'https://api.servicetitan.io/dispatch/v2/tenant/101/arrival-windows',
		query: { page: '1', pageSize: '10', includeTotal: 'true' },
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'arrivalWindows.get': {
		invoke: () => api.arrivalWindows.get({ id: 123 }),
		method: 'GET',
		path: 'https://api.servicetitan.io/dispatch/v2/tenant/101/arrival-windows/123',
		query: {},
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'invoices.list': {
		invoke: () =>
			api.invoices.list({
				page: 1,
				pageSize: 10,
				includeTotal: true,
				statuses: ['Pending', 'Posted'],
				assignedToIds: [10, 20],
			}),
		method: 'GET',
		path: 'https://api.servicetitan.io/accounting/v2/tenant/101/invoices',
		query: {
			page: '1',
			pageSize: '10',
			includeTotal: 'true',
			statuses: ['Pending', 'Posted'],
			assignedToIds: ['10', '20'],
		},
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'payments.list': {
		invoke: () =>
			api.payments.list({ page: 1, pageSize: 10, includeTotal: true }),
		method: 'GET',
		path: 'https://api.servicetitan.io/accounting/v2/tenant/101/payments',
		query: { page: '1', pageSize: '10', includeTotal: 'true' },
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'paymentTypes.list': {
		invoke: () =>
			api.paymentTypes.list({ page: 1, pageSize: 10, includeTotal: true }),
		method: 'GET',
		path: 'https://api.servicetitan.io/accounting/v2/tenant/101/payment-types',
		query: { page: '1', pageSize: '10', includeTotal: 'true' },
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'paymentTypes.get': {
		invoke: () => api.paymentTypes.get({ id: 123 }),
		method: 'GET',
		path: 'https://api.servicetitan.io/accounting/v2/tenant/101/payment-types/123',
		query: {},
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'services.list': {
		invoke: () =>
			api.services.list({ page: 1, pageSize: 10, includeTotal: true }),
		method: 'GET',
		path: 'https://api.servicetitan.io/pricebook/v2/tenant/101/services',
		query: { page: '1', pageSize: '10', includeTotal: 'true' },
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'services.get': {
		invoke: () => api.services.get({ id: 123 }),
		method: 'GET',
		path: 'https://api.servicetitan.io/pricebook/v2/tenant/101/services/123',
		query: {},
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'materials.list': {
		invoke: () =>
			api.materials.list({ page: 1, pageSize: 10, includeTotal: true }),
		method: 'GET',
		path: 'https://api.servicetitan.io/pricebook/v2/tenant/101/materials',
		query: { page: '1', pageSize: '10', includeTotal: 'true' },
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'materials.get': {
		invoke: () => api.materials.get({ id: 123 }),
		method: 'GET',
		path: 'https://api.servicetitan.io/pricebook/v2/tenant/101/materials/123',
		query: {},
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'equipment.list': {
		invoke: () =>
			api.equipment.list({ page: 1, pageSize: 10, includeTotal: true }),
		method: 'GET',
		path: 'https://api.servicetitan.io/pricebook/v2/tenant/101/equipment',
		query: { page: '1', pageSize: '10', includeTotal: 'true' },
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'equipment.get': {
		invoke: () => api.equipment.get({ id: 123 }),
		method: 'GET',
		path: 'https://api.servicetitan.io/pricebook/v2/tenant/101/equipment/123',
		query: {},
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'customerNotes.list': {
		invoke: () =>
			api.customerNotes.list({
				id: 123,
				page: 1,
				pageSize: 10,
				includeTotal: true,
			}),
		method: 'GET',
		path: 'https://api.servicetitan.io/crm/v2/tenant/101/customers/123/notes',
		query: { page: '1', pageSize: '10', includeTotal: 'true' },
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'customerNotes.create': {
		invoke: () =>
			api.customerNotes.create({
				target,
				id: 123,
				body: { text: 'Follow up after inspection', pinToTop: false },
			}),
		method: 'POST',
		path: 'https://api.servicetitan.io/crm/v2/tenant/101/customers/123/notes',
		query: {},
		body: { text: 'Follow up after inspection', pinToTop: false },
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'customerNotes.delete': {
		invoke: () => api.customerNotes.delete({ target, id: 123, noteId: 123 }),
		method: 'DELETE',
		path: 'https://api.servicetitan.io/crm/v2/tenant/101/customers/123/notes/123',
		query: {},
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'customerContacts.list': {
		invoke: () =>
			api.customerContacts.list({
				id: 123,
				page: 1,
				pageSize: 10,
				includeTotal: true,
			}),
		method: 'GET',
		path: 'https://api.servicetitan.io/crm/v2/tenant/101/customers/123/contacts',
		query: { page: '1', pageSize: '10', includeTotal: 'true' },
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'locationNotes.list': {
		invoke: () =>
			api.locationNotes.list({
				id: 123,
				page: 1,
				pageSize: 10,
				includeTotal: true,
			}),
		method: 'GET',
		path: 'https://api.servicetitan.io/crm/v2/tenant/101/locations/123/notes',
		query: { page: '1', pageSize: '10', includeTotal: 'true' },
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'locationNotes.create': {
		invoke: () =>
			api.locationNotes.create({
				target,
				id: 123,
				body: { text: 'Follow up after inspection', pinToTop: false },
			}),
		method: 'POST',
		path: 'https://api.servicetitan.io/crm/v2/tenant/101/locations/123/notes',
		query: {},
		body: { text: 'Follow up after inspection', pinToTop: false },
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'locationNotes.delete': {
		invoke: () => api.locationNotes.delete({ target, id: 123, noteId: 123 }),
		method: 'DELETE',
		path: 'https://api.servicetitan.io/crm/v2/tenant/101/locations/123/notes/123',
		query: {},
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'locationContacts.list': {
		invoke: () =>
			api.locationContacts.list({
				id: 123,
				page: 1,
				pageSize: 10,
				includeTotal: true,
			}),
		method: 'GET',
		path: 'https://api.servicetitan.io/crm/v2/tenant/101/locations/123/contacts',
		query: { page: '1', pageSize: '10', includeTotal: 'true' },
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'jobNotes.list': {
		invoke: () =>
			api.jobNotes.list({ id: 123, page: 1, pageSize: 10, includeTotal: true }),
		method: 'GET',
		path: 'https://api.servicetitan.io/jpm/v2/tenant/101/jobs/123/notes',
		query: { page: '1', pageSize: '10', includeTotal: 'true' },
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'jobNotes.create': {
		invoke: () =>
			api.jobNotes.create({
				target,
				id: 123,
				body: { text: 'Follow up after inspection', pinToTop: false },
			}),
		method: 'POST',
		path: 'https://api.servicetitan.io/jpm/v2/tenant/101/jobs/123/notes',
		query: {},
		body: { text: 'Follow up after inspection', pinToTop: false },
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'leadNotes.list': {
		invoke: () =>
			api.leadNotes.list({
				id: 123,
				page: 1,
				pageSize: 10,
				includeTotal: true,
			}),
		method: 'GET',
		path: 'https://api.servicetitan.io/crm/v2/tenant/101/leads/123/notes',
		query: { page: '1', pageSize: '10', includeTotal: 'true' },
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'leadNotes.create': {
		invoke: () =>
			api.leadNotes.create({
				target,
				id: 123,
				body: { text: 'Follow up after inspection', pinToTop: false },
			}),
		method: 'POST',
		path: 'https://api.servicetitan.io/crm/v2/tenant/101/leads/123/notes',
		query: {},
		body: { text: 'Follow up after inspection', pinToTop: false },
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'projectNotes.list': {
		invoke: () =>
			api.projectNotes.list({
				id: 123,
				page: 1,
				pageSize: 10,
				includeTotal: true,
			}),
		method: 'GET',
		path: 'https://api.servicetitan.io/jpm/v2/tenant/101/projects/123/notes',
		query: { page: '1', pageSize: '10', includeTotal: 'true' },
		body: undefined,
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'projectNotes.create': {
		invoke: () =>
			api.projectNotes.create({
				target,
				id: 123,
				body: { text: 'Follow up after inspection', pinToTop: false },
			}),
		method: 'POST',
		path: 'https://api.servicetitan.io/jpm/v2/tenant/101/projects/123/notes',
		query: {},
		body: { text: 'Follow up after inspection', pinToTop: false },
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'customers.create': {
		invoke: () =>
			api.customers.create({
				target,
				body: {
					name: 'Example Industries',
					type: 'Commercial',
					address: {
						street: '100 Example St',
						city: 'New York',
						state: 'NY',
						zip: '10001',
						country: 'US',
					},
					locations: [
						{
							name: 'Main office',
							address: {
								street: '100 Example St',
								city: 'New York',
								state: 'NY',
								zip: '10001',
								country: 'US',
							},
						},
					],
				},
			}),
		method: 'POST',
		path: 'https://api.servicetitan.io/crm/v2/tenant/101/customers',
		query: {},
		body: {
			name: 'Example Industries',
			type: 'Commercial',
			address: {
				street: '100 Example St',
				city: 'New York',
				state: 'NY',
				zip: '10001',
				country: 'US',
			},
			locations: [
				{
					name: 'Main office',
					address: {
						street: '100 Example St',
						city: 'New York',
						state: 'NY',
						zip: '10001',
						country: 'US',
					},
				},
			],
		},
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'locations.create': {
		invoke: () =>
			api.locations.create({
				target,
				body: {
					customerId: 123,
					name: 'Main office',
					address: {
						street: '100 Example St',
						city: 'New York',
						state: 'NY',
						zip: '10001',
						country: 'US',
					},
				},
			}),
		method: 'POST',
		path: 'https://api.servicetitan.io/crm/v2/tenant/101/locations',
		query: {},
		body: {
			customerId: 123,
			name: 'Main office',
			address: {
				street: '100 Example St',
				city: 'New York',
				state: 'NY',
				zip: '10001',
				country: 'US',
			},
		},
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'customers.update': {
		invoke: () =>
			api.customers.update({ target, id: 123, body: { name: 'East office' } }),
		method: 'PATCH',
		path: 'https://api.servicetitan.io/crm/v2/tenant/101/customers/123',
		query: {},
		body: { name: 'East office' },
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'locations.update': {
		invoke: () =>
			api.locations.update({ target, id: 123, body: { name: 'East office' } }),
		method: 'PATCH',
		path: 'https://api.servicetitan.io/crm/v2/tenant/101/locations/123',
		query: {},
		body: { name: 'East office' },
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'jobs.create': {
		invoke: () =>
			api.jobs.create({
				target,
				body: {
					customerId: 12,
					locationId: 10,
					businessUnitId: 3,
					jobTypeId: 4,
					priority: 'Normal',
					campaignId: 9,
					appointments: [
						{ start: '2030-05-10T12:00:00Z', end: '2030-05-10T14:00:00Z' },
					],
					sendBookingConfirmation: false,
				},
			}),
		method: 'POST',
		path: 'https://api.servicetitan.io/jpm/v2/tenant/101/jobs',
		query: {},
		body: {
			customerId: 12,
			locationId: 10,
			businessUnitId: 3,
			jobTypeId: 4,
			priority: 'Normal',
			campaignId: 9,
			appointments: [
				{ start: '2030-05-10T12:00:00Z', end: '2030-05-10T14:00:00Z' },
			],
			sendBookingConfirmation: false,
		},
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'jobs.update': {
		invoke: () =>
			api.jobs.update({
				target,
				id: 123,
				body: { summary: 'Replace fan motor' },
			}),
		method: 'PATCH',
		path: 'https://api.servicetitan.io/jpm/v2/tenant/101/jobs/123',
		query: {},
		body: { summary: 'Replace fan motor' },
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
	'appointments.create': {
		invoke: () =>
			api.appointments.create({
				target,
				body: {
					jobId: 123,
					start: '2030-05-10T12:00:00Z',
					end: '2030-05-10T14:00:00Z',
				},
			}),
		method: 'POST',
		path: 'https://api.servicetitan.io/jpm/v2/tenant/101/appointments',
		query: {},
		body: {
			jobId: 123,
			start: '2030-05-10T12:00:00Z',
			end: '2030-05-10T14:00:00Z',
		},
		status: 200,
		headers: { 'st-app-key': 'test-app' },
	},
};
it('requires a complete target on every mutation and rejects old approval arguments', () => {
	const writes = (Object.keys(cases) as Name[]).filter(
		(name) => cases[name].method !== 'GET',
	);
	expect(writes).toHaveLength(14);
	for (const name of writes) {
		const input = contracts[name].input;
		const args = examples[name].args;
		if (!args || typeof args !== 'object') throw new Error(name);
		for (const invalid of [
			undefined,
			{ tenantId: '101', environment: 'production' },
			{ accountId: 'default', tenantId: '101' },
			{ accountId: 'default', environment: 'production' },
			{ ...target, tenantId: 'invalid' },
			{ ...target, environment: 'test' },
		]) {
			expect(input.safeParse({ ...args, target: invalid }).success).toBe(false);
		}
	}
});
it.each(['tenant', 'environment', 'account', 'neither'])(
	'checks the approval target on replay when the changed field is %s',
	async (change) => {
		const { db, cleanup } = createTestDatabase();
		try {
			await db.schema
				.createTable('corsair_permissions')
				.ifNotExists()
				.addColumn('id', 'text', (c) => c.primaryKey())
				.addColumn('created_at', 'integer', (c) => c.notNull())
				.addColumn('updated_at', 'integer', (c) => c.notNull())
				.addColumn('token', 'text', (c) => c.notNull())
				.addColumn('plugin', 'text', (c) => c.notNull())
				.addColumn('endpoint', 'text', (c) => c.notNull())
				.addColumn('args', 'text', (c) => c.notNull())
				.addColumn('tenant_id', 'text', (c) => c.notNull())
				.addColumn('status', 'text', (c) => c.notNull())
				.addColumn('expires_at', 'text', (c) => c.notNull())
				.addColumn('error', 'text')
				.execute();
			await createIntegrationAndAccount(db, 'servicetitan', 'default');
			const app = createCorsair({
				plugins: [servicetitan({ permissions: { mode: 'cautious' } })],
				database: db,
				multiTenancy: true,
				multiAccount: true,
				kek: Buffer.alloc(32, 2).toString('base64'),
			});
			const accountId = 'servicetitan-account';
			const account = app.withTenant('default', {
				accounts: { servicetitan: accountId },
			}).servicetitan;
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(config.key);
			await account.keys.set_client_id(config.clientId);
			await account.keys.set_app_key(config.appKey);
			await account.keys.set_tenant_id(config.tenantId);
			await account.keys.set_environment('production');
			const wire = mock().mockResolvedValueOnce(
				new Response(null, { status: 200 }),
			);
			jest.spyOn(console, 'log').mockImplementation(() => {});
			const args = { target: { ...target, accountId }, id: 123, noteId: 123 };
			await expect(
				account.api.customerNotes.delete(args),
			).rejects.toMatchObject({ reason: 'pending' });
			expect(wire).not.toHaveBeenCalled();
			const pending = await db
				.selectFrom('corsair_permissions')
				.select(['id', 'args', 'token'])
				.executeTakeFirstOrThrow();
			expect(JSON.parse(pending.args)).toEqual(args);
			if (change === 'tenant') await account.keys.set_tenant_id('202');
			else if (change === 'environment')
				await account.keys.set_environment('integration');
			else if (change === 'account') {
				// The replacement login has access to the same vendor tenant and environment.
				await db
					.updateTable('corsair_accounts')
					.set({ id: 'replacement' })
					.where('id', '=', accountId)
					.execute();
				const replacement = app.withTenant('default', {
					accounts: { servicetitan: 'replacement' },
				}).servicetitan;
				await replacement.keys.set_api_key('replacement-secret');
				await replacement.keys.set_client_id('replacement-client');
			}
			await db
				.updateTable('corsair_permissions')
				.set({ status: 'approved' })
				.where('id', '=', pending.id)
				.execute();
			const replay = await executePermission(app, pending.token);
			const deletes = wire.mock.calls.filter(
				([, init]) => init?.method === 'DELETE',
			).length;
			if (change === 'neither') {
				expect(deletes).toBe(1);
				expect(replay.result).toEqual({ status: 200 });
			} else {
				expect(deletes).toBe(0);
				expect(replay.error).toMatch(/write target/);
			}
		} finally {
			cleanup();
		}
	},
);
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
				: Response.json(value, { status: c.status }),
		);
		const result = await c.invoke();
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
		expect(headers.get('authorization')).toBe('Bearer grant');
		for (const [k, v] of Object.entries(c.headers))
			expect(headers.get(k)).toBe(v);
		const params = new URLSearchParams();
		for (const [k, v] of Object.entries(c.query))
			for (const val of [v].flat()) params.append(k, val);
		expect([...url.searchParams].sort()).toEqual([...params].sort());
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
		const failed = await cases['customerNotes.create']
			.invoke()
			// A rejected promise may carry a non-Error value.
			.catch((e: unknown) => e);
		expect(failed).toBeInstanceOf(ApiError);
		expect(failed).toMatchObject({ status, retryAfter: 4000 });
		expect(JSON.stringify(failed)).not.toContain('sensitive');
	}
	expect(
		wire.mock.calls.filter(
			([url]) => String(url) === cases['customerNotes.create'].path,
		),
	).toHaveLength(3);
});
it('rejects malformed results for every contract', () => {
	for (const op of Object.values(contracts)) {
		expect(op.output.safeParse({ invalid: true }).success).toBe(false);
		expect(op.input.safeParse({ unexpected: true }).success).toBe(false);
	}
});
it('sanitizes malformed JSON and transport failures', async () => {
	mock()
		.mockResolvedValueOnce(new Response('<sensitive>'))
		.mockRejectedValueOnce(new Error('sensitive'))
		.mockResolvedValueOnce(Response.json({ invalid: true }));
	for (let i = 0; i < 3; i++)
		await expect(cases['customers.list'].invoke()).rejects.toThrow(/response/);
});

it('coalesces concurrent grants and targets Integration', async () => {
	const wire = mock().mockImplementation(async () =>
		Response.json(replies['customers.list']),
	);
	const app = createCorsair({
		plugins: [servicetitan({ ...config, environment: 'integration' })],
	});
	await Promise.all([
		app.servicetitan.api.customers.list({}),
		app.servicetitan.api.customers.list({}),
	]);
	expect(wire).toHaveBeenCalledTimes(3);
	expect(wire.mock.calls[0]?.[0]).toBe(
		'https://auth-integration.servicetitan.io/connect/token',
	);
	expect(
		Object.fromEntries(
			new URLSearchParams(String(wire.mock.calls[0]?.[1]?.body)),
		),
	).toEqual({
		client_id: 'test-client',
		client_secret: 'test-secret',
		grant_type: 'client_credentials',
	});
	expect(wire.mock.calls[1]?.[0]).toBe(
		'https://api-integration.servicetitan.io/crm/v2/tenant/101/customers',
	);
});
it('renews a refused grant only for a read and preserves tenant and app key', async () => {
	const wire = mock()
		.mockResolvedValueOnce(Response.json({}, { status: 401 }))
		.mockResolvedValueOnce(
			Response.json({ access_token: 'renewed', expires_in: 900 }),
		)
		.mockResolvedValueOnce(Response.json(replies['jobs.list']));
	await api.jobs.list({});
	expect(wire.mock.calls[1]?.[0]).toBe(wire.mock.calls[3]?.[0]);
	expect(
		new Headers(wire.mock.calls[3]?.[1]?.headers).get('authorization'),
	).toBe('Bearer renewed');
	expect(new Headers(wire.mock.calls[3]?.[1]?.headers).get('st-app-key')).toBe(
		'test-app',
	);
});
it('rejects incomplete grants and avoids replay after a dropped job creation response', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ access_token: 'bad' }))
		.mockResolvedValueOnce(
			Response.json({ access_token: 'grant', expires_in: 100 }),
		)
		.mockRejectedValueOnce(new Error('sensitive'));
	await expect(api.jobs.list({})).rejects.toThrow(/authentication response/);
	await expect(cases['jobs.create'].invoke()).rejects.toThrow(/response/);
	expect(wire).toHaveBeenCalledTimes(3);
});
it('uses stored fields ahead of defaults only on the selected account', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'servicetitan', 'default');
		const app = createCorsair({
			plugins: [servicetitan(config)],
			database: db,
			multiTenancy: true,
			kek: Buffer.alloc(32, 2).toString('base64'),
		});
		const account = app.withTenant('default').servicetitan;
		const wire = mock().mockResolvedValueOnce(
			Response.json(replies['customers.list']),
		);
		await expect(
			app.withTenant('other').servicetitan.api.customers.list({}),
		).rejects.toBeInstanceOf(AuthMissingError);
		await expect(
			app
				.withTenant('default', { accounts: { servicetitan: 'other' } })
				.servicetitan.api.customers.list({}),
		).rejects.toThrow();
		expect(wire).not.toHaveBeenCalled();
		await account.keys.issue_new_dek();
		await account.keys.set_api_key('stored');
		await expect(account.api.customers.list({})).rejects.toBeInstanceOf(
			AuthMissingError,
		);
		expect(wire).not.toHaveBeenCalled();
		await account.keys.set_client_id(config.clientId);
		await account.keys.set_app_key(config.appKey);
		await account.keys.set_tenant_id(config.tenantId);
		await account.api.customers.list({});
		expect(String(wire.mock.calls[0]?.[1]?.body)).toContain(
			'client_secret=stored',
		);
		expect(
			new Headers(wire.mock.calls[1]?.[1]?.headers).get('st-app-key'),
		).toBe('test-app');
	} finally {
		cleanup();
	}
});

it('isolates cached grants by tenant, credential rotation and plugin instance', async () => {
	const { tokenCache } = await import('./client');
	const token = tokenCache();
	const settings = {
		clientId: 'client',
		secret: 'demo',
		appKey: 'app',
		tenant: '42',
		integration: true,
	};
	let count = 0;
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () =>
			Response.json({ expires_in: 3600, access_token: 'sample-' + ++count }),
		);
	try {
		expect(await token(settings, 'alpha')).toBe('sample-1');
		expect(await token(settings, 'alpha')).toBe('sample-1');
		expect(await token(settings, 'beta')).toBe('sample-2');
		expect(await token({ ...settings, secret: 'rotated' }, 'alpha')).toBe(
			'sample-3',
		);
		expect(
			await token(
				{ ...settings, secret: 'rotated', appKey: 'next-app' },
				'alpha',
			),
		).toBe('sample-4');
		expect(await token({ ...settings, integration: false }, 'alpha')).toBe(
			'sample-5',
		);
		expect(await tokenCache()(settings, 'alpha')).toBe('sample-6');
	} finally {
		spy.mockRestore();
	}
});

it('passes a listed CRM contact ID into get without treating it as a number', async () => {
	const contact = { id: 'crm:01-A' };
	const wire = mock()
		.mockResolvedValueOnce(
			Response.json({ page: 1, pageSize: 1, hasMore: false, data: [contact] }),
		)
		.mockResolvedValueOnce(Response.json(contact));
	const list = await api.contacts.list({ page: 1 });
	expect(await api.contacts.get({ id: list.data[0]!.id })).toEqual(contact);
	expect(String(wire.mock.calls.at(-1)?.[0])).toContain('/contacts/crm%3A01-A');
	for (const value of ['.', '..', '../foo', '?name=abc', '%2f'])
		expect(
			contracts['contacts.get'].input.safeParse({ id: value }).success,
		).toBe(false);
});
it('keeps typed postal and coordinate fields for customers and locations', () => {
	for (const op of ['customers.get', 'locations.get'] as const) {
		const record = contracts[op].output.parse(replies[op]);
		expect(record.address?.street).toBe('string');
		expect(record.address?.longitude).toBe(0);
	}
});

it('returns typed invoice lines and keeps additional provider fields', async () => {
	const invoice = {
		id: 1,
		customerAddress: { city: 'Seattle' },
		items: [
			{
				skuId: '123',
				quantity: '1.50',
				generalLedgerAccount: { name: 'Parts' },
				extra: true,
			},
		],
	};
	mock().mockResolvedValueOnce(
		Response.json({ page: 1, pageSize: 1, hasMore: false, data: [invoice] }),
	);
	const { data } = await api.invoices.list({});
	const line = data[0]?.items?.[0];
	expect(data[0]?.customerAddress?.city).toBe('Seattle');
	expect(line?.skuId).toBe('123');
	expect(line?.quantity).toBe('1.50');
	expect(line?.generalLedgerAccount?.name).toBe('Parts');
	expect(line?.extra).toBe(true);
});

it('expires cached tokens even when the eviction timer has not run', async () => {
	const { tokenCache } = await import('./client');
	const acquire = tokenCache();
	const cfg = {
		clientId: 'c',
		secret: 'sample',
		appKey: 'app',
		tenant: '42',
		integration: true,
	};
	const clock = jest.spyOn(Date, 'now').mockReturnValue(0);
	const wire = mock().mockResolvedValueOnce(
		Response.json({ access_token: 'fresh', expires_in: 900 }),
	);
	try {
		expect(await acquire(cfg, 'one')).toBe('grant');
		clock.mockReturnValue(901000);
		expect(await acquire(cfg, 'one')).toBe('fresh');
		expect(wire).toHaveBeenCalledTimes(2);
	} finally {
		clock.mockRestore();
	}
});
