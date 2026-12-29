import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { PracticebetterContext } from '../index';
import type { Route } from '../transport';
import { notSent, PracticebetterAPIError } from '../transport';
import { routes } from './routes';
import {
	practicebetterEndpointInputSchemas as inputs,
	practicebetterEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

/** Names from a request or reply as they go into an error. A name can be data, such as an email address, so only what looks like a field is repeated. */
const field = (name: PropertyKey) =>
	/^(\d{1,4}|[a-z_][\w-]{0,63})$/i.test(String(name))
		? String(name)
		: '(name left out)';
const place = (issue: z.core.$ZodIssue | undefined, top: string) =>
	issue?.path.map(field).join('.') || top;
const reason = (issue: z.core.$ZodIssue | undefined) =>
	issue?.code === 'unrecognized_keys'
		? `there is no field ${issue.keys.map(field).join(', ')}`
		: (issue?.message ?? 'not accepted');

/** `true`, an empty object or list, or an object that says no more than that it worked. */
// The reply has passed no schema yet.
const yes = (raw: unknown) =>
	raw === true ||
	(typeof raw === 'object' &&
		Object.entries(raw ?? {}).every(
			([name, value]) =>
				(['success', 'ok'].includes(name) && value === true) ||
				(name === 'status' && /^(ok|success)$/i.test(String(value))),
		));

/** A message on its own can be "Not saved", so it is no yes. A status beside it can make it one. */
// The reply has passed no schema yet.
const onlyWords = (raw: unknown) => {
	const names = Object.keys(Object(raw));
	// No record is only an id and a message: "Nothing was changed" can come with the id that was asked about.
	if (
		names.some(
			(name) =>
				/^(message|msg)$/i.test(name) && typeof Object(raw)[name] === 'string',
		) &&
		names.every((name) => /^(_?id|message|msg)$/i.test(name))
	)
		return true;
	return (
		names.some(
			(name) =>
				/^(message|msg|details?|description|reason)$/i.test(name) &&
				typeof Object(raw)[name] !== 'object',
		) &&
		names.every((name) =>
			/^(message|msg|details?|description|reason|title|type|code|status|timestamp|(request|trace|correlation)_?id)$/i.test(
				name,
			),
		) &&
		!/^(ok|success)$/i.test(String(Object(raw).status))
	);
};

/** Why a change that was accepted cannot be called done. */
// The reply has passed no schema yet.
function doubt(route: Route, raw: unknown) {
	if (route.riskLevel === 'read') return undefined;
	if (onlyWords(raw))
		return 'its reply is only a message, which does not say that it worked';
	const { id } = Object(raw);
	if (typeof id === 'string' && !id.trim()) return 'its reply has a blank id';
	return undefined;
}

const LOOK = ' Check the outcome before retrying.';

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<PracticebetterContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw notSent(
				id,
				`Invalid Practice Better ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const unclear = doubt(routes[id], raw);
		if (unclear)
			throw new PracticebetterAPIError(
				`Practice Better accepted ${id}, but ${unclear}.`,
				LOOK,
			);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change. Beside no answer, only a plain yes means that it is done.
		if (!output.success && empty && riskLevel !== 'read' && yes(raw))
			return null as Output<K>;
		if (!output.success) {
			const where = place(output.error.issues[0], 'the top level');
			throw riskLevel === 'read'
				? new PracticebetterAPIError(
						`Practice Better ${id} answered in a shape this operation does not know, at ${where}.`,
					)
				: new PracticebetterAPIError(
						`Practice Better accepted ${id}, but its reply has a shape this operation does not know, at ${where}.`,
						LOOK,
					);
		}
		// The schema for this id checked the value; indexing by id widened its type.
		return output.data as Output<K>;
	};
}

const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel, irreversible }: Route = routes[id];
		return [
			id,
			{ description, riskLevel, ...(irreversible && { irreversible }) },
		];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	clientPackages: {
		list: operation('clientPackages.list'),
		create: operation('clientPackages.create'),
		get: operation('clientPackages.get'),
		delete: operation('clientPackages.delete'),
		cancel: operation('clientPackages.cancel'),
	},
	clients: {
		updateTags: operation('clients.updateTags'),
		list: operation('clients.list'),
		create: operation('clients.create'),
		createAndInvite: operation('clients.createAndInvite'),
		get: operation('clients.get'),
		update: operation('clients.update'),
		updateContacts: operation('clients.updateContacts'),
		setPortalAccess: operation('clients.setPortalAccess'),
		delete: operation('clients.delete'),
	},
	sessions: {
		listSlots: operation('sessions.listSlots'),
		list: operation('sessions.list'),
		book: operation('sessions.book'),
		get: operation('sessions.get'),
		delete: operation('sessions.delete'),
		cancel: operation('sessions.cancel'),
		reschedule: operation('sessions.reschedule'),
	},
	consultants: {
		getProfile: operation('consultants.getProfile'),
		updateProfile: operation('consultants.updateProfile'),
		updateSocialLinks: operation('consultants.updateSocialLinks'),
		updateAvailability: operation('consultants.updateAvailability'),
		updateBookingSettings: operation('consultants.updateBookingSettings'),
		updatePrintSettings: operation('consultants.updatePrintSettings'),
		updateProtocolSettings: operation('consultants.updateProtocolSettings'),
		updateWebAnalytics: operation('consultants.updateWebAnalytics'),
		list: operation('consultants.list'),
	},
	dietLifestyle: {
		get: operation('dietLifestyle.get'),
		create: operation('dietLifestyle.create'),
		update: operation('dietLifestyle.update'),
	},
	formRequests: {
		list: operation('formRequests.list'),
		send: operation('formRequests.send'),
		get: operation('formRequests.get'),
		download: operation('formRequests.download'),
	},
	forms: { list: operation('forms.list') },
	insuranceClaims: {
		list: operation('insuranceClaims.list'),
		get: operation('insuranceClaims.get'),
		download: operation('insuranceClaims.download'),
	},
	invoices: {
		list: operation('invoices.list'),
		get: operation('invoices.get'),
		download: operation('invoices.download'),
	},
	journalEntries: { list: operation('journalEntries.list') },
	labRequests: {
		list: operation('labRequests.list'),
		get: operation('labRequests.get'),
		getAttachment: operation('labRequests.getAttachment'),
		downloadAttachment: operation('labRequests.downloadAttachment'),
	},
	bloodMeasurements: {
		list: operation('bloodMeasurements.list'),
		create: operation('bloodMeasurements.create'),
		update: operation('bloodMeasurements.update'),
		delete: operation('bloodMeasurements.delete'),
		get: operation('bloodMeasurements.get'),
	},
	bodyMeasurements: {
		list: operation('bodyMeasurements.list'),
		create: operation('bodyMeasurements.create'),
		update: operation('bodyMeasurements.update'),
		delete: operation('bodyMeasurements.delete'),
		get: operation('bodyMeasurements.get'),
	},
	files: { get: operation('files.get'), download: operation('files.download') },
	medicalHistory: {
		get: operation('medicalHistory.get'),
		create: operation('medicalHistory.create'),
		update: operation('medicalHistory.update'),
	},
	healthProducts: {
		list: operation('healthProducts.list'),
		create: operation('healthProducts.create'),
		update: operation('healthProducts.update'),
		delete: operation('healthProducts.delete'),
	},
	programs: {
		list: operation('programs.list'),
		get: operation('programs.get'),
		listForClient: operation('programs.listForClient'),
		listEnrollments: operation('programs.listEnrollments'),
		enroll: operation('programs.enroll'),
		unenroll: operation('programs.unenroll'),
		getEnrollment: operation('programs.getEnrollment'),
	},
	protocols: {
		list: operation('protocols.list'),
		get: operation('protocols.get'),
		download: operation('protocols.download'),
		getAttachment: operation('protocols.getAttachment'),
		downloadAttachment: operation('protocols.downloadAttachment'),
	},
	reference: {
		listProvinces: operation('reference.listProvinces'),
		listTimeZones: operation('reference.listTimeZones'),
	},
	reports: {
		getInsuranceClaims: operation('reports.getInsuranceClaims'),
		getPaymentHistory: operation('reports.getPaymentHistory'),
		getStatement: operation('reports.getStatement'),
		getSalesTax: operation('reports.getSalesTax'),
	},
	services: { list: operation('services.list') },
	packages: { list: operation('packages.list') },
	sessionNotes: {
		list: operation('sessionNotes.list'),
		get: operation('sessionNotes.get'),
		download: operation('sessionNotes.download'),
	},
	superbills: {
		list: operation('superbills.list'),
		get: operation('superbills.get'),
		download: operation('superbills.download'),
	},
	tags: {
		list: operation('tags.list'),
		create: operation('tags.create'),
		get: operation('tags.get'),
		delete: operation('tags.delete'),
	},
	tasks: { get: operation('tasks.get'), list: operation('tasks.list') },
	webhooks: {
		listDeliveries: operation('webhooks.listDeliveries'),
		list: operation('webhooks.list'),
		create: operation('webhooks.create'),
		listEventTypes: operation('webhooks.listEventTypes'),
		get: operation('webhooks.get'),
		delete: operation('webhooks.delete'),
	},
};
