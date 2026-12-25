import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { SharetribeContext } from '../index';
import { fileMeta, fileSchemas, uploadFile, uploadImage } from './files';
import { routes } from './routes';
import {
	sharetribeEndpointInputSchemas as inputs,
	sharetribeEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Only names from the schema are shown. A key that someone chose, such as a phone
// number in a list of custom fields, becomes *.
const place = (schema: z.ZodType, issue?: { path: PropertyKey[] }) => {
	const names = JSON.stringify(
		z.toJSONSchema(schema, { io: 'input', unrepresentable: 'any' }),
	);
	return (
		issue?.path
			.map((part) =>
				typeof part === 'number' || names.includes(JSON.stringify(part) + ':')
					? String(part)
					: '*',
			)
			.join('.') || 'request'
	);
};

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<SharetribeContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Sharetribe ' +
					id +
					' input at ' +
					place(inputs[id], input.error.issues[0]) +
					'.',
			);
		const raw = await sendAuthorized(
			ctx,
			id,
			// Every input schema is an object. The client reads the fields its route names.
			input.data as Record<string, unknown>,
			routes[id],
		);
		const output = outputs[id].safeParse(raw);
		// Fields can be missing from a record, but a read that returns none has failed.
		const empty =
			routes[id].riskLevel === 'read' &&
			raw !== null &&
			typeof raw === 'object' &&
			!Array.isArray(raw) &&
			!Object.keys(raw).length;
		if (!output.success || empty)
			throw new Error(
				(routes[id].riskLevel === 'read'
					? 'Invalid or empty Sharetribe ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'Sharetribe accepted ' +
						id +
						', but its reply was unexpected at ') +
					place(outputs[id], output.error?.issues[0]) +
					'.' +
					(routes[id].riskLevel === 'read'
						? ''
						: ' Check the outcome before retrying.'),
			);
		// The schema chosen by this ID checked the value. Indexing by it widened the type.
		return output.data as Output<K>;
	};
}

// Object.keys and Object.fromEntries widen every key to string. Both maps are built
// from the routes themselves, so no operation can be missing or extra.
const ids = Object.keys(routes) as Id[];
export const endpointMeta = {
	...fileMeta,
	...(Object.fromEntries(
		ids.map((id) => {
			const { description, riskLevel } = routes[id];
			return [id, { description, riskLevel }];
		}),
	) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> }),
};
export const endpointSchemas = {
	...fileSchemas,
	...(Object.fromEntries(
		ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
	) as {
		[K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] };
	}),
};

export const endpoints = {
	marketplace: { get: operation('marketplace.get') },
	users: {
		list: operation('users.list'),
		get: operation('users.get'),
		updateProfile: operation('users.updateProfile'),
		updateProfileFiles: operation('users.updateProfileFiles'),
		approve: operation('users.approve'),
		updatePermissions: operation('users.updatePermissions'),
		verifyEmail: operation('users.verifyEmail'),
	},
	listings: {
		list: operation('listings.list'),
		get: operation('listings.get'),
		createPending: operation('listings.createPending'),
		create: operation('listings.create'),
		updateDetails: operation('listings.updateDetails'),
		update: operation('listings.update'),
		close: operation('listings.close'),
		open: operation('listings.open'),
		approve: operation('listings.approve'),
	},
	availabilityExceptions: {
		list: operation('availabilityExceptions.list'),
		create: operation('availabilityExceptions.create'),
		delete: operation('availabilityExceptions.delete'),
	},
	transactions: {
		list: operation('transactions.list'),
		get: operation('transactions.get'),
		transition: operation('transactions.transition'),
		simulateTransition: operation('transactions.simulateTransition'),
		updateMetadata: operation('transactions.updateMetadata'),
	},
	stock: { compareAndSet: operation('stock.compareAndSet') },
	stockAdjustments: {
		list: operation('stockAdjustments.list'),
		create: operation('stockAdjustments.create'),
	},
	stockReservations: { get: operation('stockReservations.get') },
	messages: { list: operation('messages.list') },
	files: {
		list: operation('files.list'),
		getDownloadUrl: operation('files.getDownloadUrl'),
		upload: uploadFile,
	},
	fileAttachments: { list: operation('fileAttachments.list') },
	events: { list: operation('events.list') },
	images: { upload: uploadImage },
};
