import { timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import type { PaylocityContext } from '../index';
import { asRecord, maskOutput } from '../privacy';

const companyId = z.string().min(1).max(9);
const company = z.looseObject({ companyId });
const employee = company.extend({ employeeId: z.string().min(1).max(10) });

const payloads = {
	'employee.changed': employee,
	'employee.hired': employee.extend({ employeeHireDate: z.string().nullish() }),
	'employee.terminated': employee.extend({
		employeeTerminationDate: z.string().nullish(),
	}),
	'payroll.processed': company.extend({
		processId: z.number().int(),
		checkDate: z.string().nullish(),
	}),
	'timeOff.approved': employee.extend({
		timeOffStartDate: z.string().nullish(),
		timeOffEndDate: z.string().nullish(),
	}),
} as const;

type Event = keyof typeof payloads;

function bodyFields(body: unknown) {
	if (typeof body !== 'string') return asRecord(body);
	try {
		return asRecord(JSON.parse(body));
	} catch {
		return {};
	}
}

function eventOf(request: RawWebhookRequest): Event | undefined {
	const fields = bodyFields(request.body);
	if (!companyId.safeParse(fields.companyId).success) return undefined;
	if ('processId' in fields) return 'payroll.processed';
	if (typeof fields.employeeId !== 'string') return undefined;
	if ('timeOffStartDate' in fields || 'timeOffEndDate' in fields)
		return 'timeOff.approved';
	if ('employeeTerminationDate' in fields) return 'employee.terminated';
	if ('employeeHireDate' in fields) return 'employee.hired';
	return 'employee.changed';
}

function receivedAuthorization(headers: RawWebhookRequest['headers']) {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === 'authorization',
	)?.[1];
	return typeof value === 'string'
		? /^Basic ([A-Za-z0-9+/]+={0,2})$/i.exec(value)?.[1]
		: undefined;
}

function validDelivery(
	key: string,
	fields: Record<string, unknown>,
	headers: RawWebhookRequest['headers'],
) {
	if (!key) return false;
	const stored = z
		.tuple([companyId, z.string().min(1), z.string().min(1)])
		.safeParse(JSON.parse(key));
	const received = receivedAuthorization(headers);
	if (!stored.success || fields.companyId !== stored.data[0] || !received)
		return false;
	const actual = Buffer.from(received, 'base64');
	const expected = Buffer.from(`${stored.data[1]}:${stored.data[2]}`, 'utf8');
	return actual.length === expected.length && timingSafeEqual(actual, expected);
}

function webhook(event: Event): CorsairWebhook<PaylocityContext, unknown> {
	return {
		match: (request) => eventOf(request) === event,
		handler: async (ctx, request) => {
			const fields = bodyFields(request.payload);
			if (
				!request.hubVerified &&
				!validDelivery(ctx.key, fields, request.headers)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Paylocity webhook credentials',
				};
			}
			const parsed = payloads[event].safeParse(maskOutput(fields, true));
			if (!parsed.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Paylocity webhook payload',
				};
			return { success: true, data: parsed.data };
		},
	};
}

export const paylocityWebhooks = {
	employee: {
		changed: webhook('employee.changed'),
		hired: webhook('employee.hired'),
		terminated: webhook('employee.terminated'),
	},
	payroll: { processed: webhook('payroll.processed') },
	timeOff: { approved: webhook('timeOff.approved') },
};

export const paylocityWebhookSchemas = {
	'employee.changed': {
		description: 'WebLink reports a change to an employee record.',
		payload: payloads['employee.changed'],
	},
	'employee.hired': {
		description: 'A new hire becomes current in WebLink.',
		payload: payloads['employee.hired'],
	},
	'employee.terminated': {
		description: 'An employee termination becomes current in WebLink.',
		payload: payloads['employee.terminated'],
	},
	'payroll.processed': {
		description: 'WebLink reports that a pay run was processed.',
		payload: payloads['payroll.processed'],
	},
	'timeOff.approved': {
		description: 'WebLink reports that a time-off request was approved.',
		payload: payloads['timeOff.approved'],
	},
};

export const matchPaylocity = (request: RawWebhookRequest) =>
	receivedAuthorization(request.headers) !== undefined &&
	eventOf(request) !== undefined;

export function matchPaylocityCompany(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const result = companyId.safeParse(bodyFields(request.body).companyId);
	return result.success
		? { linkType: 'company_id', externalId: result.data }
		: null;
}
