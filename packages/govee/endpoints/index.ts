import { randomUUID } from 'node:crypto';
import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { request } from '../client';
import type { GoveeContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	input: I,
	output: O,
	description: string,
	route: (args: z.output<I>) => Request,
	riskLevel: 'read' | 'write' | 'destructive' = 'read',
) {
	const endpoint: CorsairEndpoint<
		GoveeContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success)
			throw new Error(
				'Invalid Govee input at ' +
					(parsed.error.issues[0]?.path.join('.') || 'request'),
			);
		const changing = riskLevel !== 'read';
		const value = await request(ctx.key, route(parsed.data), changing);
		const result = output.safeParse(value);
		if (!result.success)
			throw new Error(
				'Invalid Govee response.' +
					(changing ? ' Check the outcome before retrying.' : ''),
			);
		return result.data;
	};
	return { input, output, description, riskLevel, endpoint };
}

const text = z.string().min(1);
const target = { sku: text, device: text };
const address = z.strictObject({ ...target, requestId: text.optional() });
const capability = z.looseObject({
	type: text,
	instance: text,
	parameters: z
		.looseObject({
			dataType: text.optional(),
			options: z.json().array().optional(),
		})
		.nullish(),
	state: z.looseObject({ value: z.json() }).nullish(),
});
const device = z.looseObject({
	...target,
	deviceName: z.string().nullish(),
	type: z.string().nullish(),
	capabilities: capability.array(),
});
const success = z.looseObject({ code: z.literal(200) });
const response = success.extend({ payload: device });
const control = address.extend({
	capability: z.strictObject({
		type: text.startsWith('devices.capabilities.'),
		instance: text,
		value: z.union([
			text,
			z.number(),
			z.boolean(),
			z.record(text, z.json()),
			z.json().array(),
		]),
	}),
});
function command(
	path: string,
	{
		requestId = randomUUID(),
		...payload
	}: z.output<typeof address> | z.output<typeof control>,
): Request {
	return { path, method: 'POST', body: { requestId, payload } };
}

const operations = {
	'devices.list': operation(
		z.strictObject({}),
		success.extend({ data: device.array() }),
		'List devices and existing groups. Use sku and device to read status. Each capability lists supported options, values or ranges.',
		() => ({ path: 'user/devices' }),
		'read',
	),
	'devices.getState': operation(
		address,
		response,
		'Read the latest reported state of a device. Check the online capability before acting on cached values.',
		(a) => command('device/state', a),
		'read',
	),
	'scenes.listDynamic': operation(
		address,
		response,
		'List dynamic scene options. Use the returned value object in a lightScene control.',
		(a) => command('device/scenes', a),
		'read',
	),
	'scenes.listDiy': operation(
		address,
		response,
		'Read custom scenes and their numeric diyScene values.',
		(a) => command('device/diy-scenes', a),
		'read',
	),
	'devices.control': operation(
		control,
		success,
		'Change a device or group immediately. Copy type and instance from devices.list and use a supported value. Confirm the target and read state before retrying.',
		(a) => command('device/control', a),
		'destructive',
	),
};
export const goveeEndpoints = {
	devices: {
		list: operations['devices.list'].endpoint,
		getState: operations['devices.getState'].endpoint,
		control: operations['devices.control'].endpoint,
	},
	scenes: {
		listDynamic: operations['scenes.listDynamic'].endpoint,
		listDiy: operations['scenes.listDiy'].endpoint,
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
export const goveeEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const goveeEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const goveeEndpointInputSchemas = project('input');
export const goveeEndpointOutputSchemas = project('output');
