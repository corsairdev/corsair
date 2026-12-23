import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { request } from '../client';
import type { LifxContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	input: I,
	output: O,
	description: string,
	route: (args: z.output<I>) => Request,
	riskLevel: 'read' | 'write' | 'destructive' = 'read',
) {
	const endpoint: CorsairEndpoint<
		LifxContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success)
			throw new Error(
				'Invalid Lifx input at ' +
					(parsed.error.issues[0]?.path.join('.') || 'request'),
			);
		const changing = riskLevel !== 'read';
		const value = await request(ctx.key, route(parsed.data), changing);
		const result = output.safeParse(value);
		if (!result.success)
			throw new Error(
				'Invalid Lifx response.' +
					(changing ? ' Check the outcome before retrying.' : ''),
			);
		return result.data;
	};
	if (riskLevel === 'write')
		description +=
			' A LIFX Switch relay can power equipment other than a lamp.';
	return { input, output, description, riskLevel, endpoint };
}

const text = z.string().min(1);
const selector = text.refine((value) => {
	const targets = value.split(',');
	return (
		targets.length <= 25 &&
		targets.every((part) => {
			const [target, ...zones] = part.split('|');
			if (
				!target ||
				!/^(?:all|(?:label|id|group_id|group|location_id|location|scene_id):.+)$/.test(
					target,
				)
			)
				return false;
			return zones.every((zone) => {
				if (!/^\d{1,3}(?:-\d{1,3})?$/.test(zone)) return false;
				const [start, end = start] = zone.split('-').map(Number);
				return (
					start !== undefined && end !== undefined && start <= end && end <= 255
				);
			});
		})
	);
});
const unit = z.number().min(0).max(1);
const power = z.enum(['on', 'off']);
const duration = z.number().min(0).max(3155760000);
const state = z.strictObject({
	power: power.optional(),
	color: text.optional(),
	brightness: unit.optional(),
	duration: duration.optional(),
	infrared: unit.optional(),
});
const color = z.looseObject({
	hue: z.number().nullish(),
	saturation: z.number().nullish(),
	brightness: z.number().nullish(),
	kelvin: z.number().nullish(),
});
const group = z.looseObject({ id: text, name: z.string().nullish() });
const capabilities = z.looseObject({
	has_color: z.boolean().nullish(),
	has_variable_color_temp: z.boolean().nullish(),
	has_ir: z.boolean().nullish(),
	has_hev: z.boolean().nullish(),
	has_chain: z.boolean().nullish(),
	has_multizone: z.boolean().nullish(),
	has_relays: z.boolean().nullish(),
	has_buttons: z.boolean().nullish(),
	has_matrix: z.boolean().nullish(),
	min_kelvin: z.number().nullish(),
	max_kelvin: z.number().nullish(),
	relay_count: z.int().nullish(),
	button_count: z.int().nullish(),
});
const zones = z.looseObject({
	count: z.int().nullish(),
	zones: color.extend({ zone: z.int() }).array().nullish(),
});
const relays = z.looseObject({
	count: z.int().nullish(),
	relays: z
		.looseObject({
			index: z.int(),
			label: z.string().nullish(),
			power: z.string().nullish(),
			mode: z.string().nullish(),
		})
		.array()
		.nullish(),
});
const chain = z.looseObject({
	count: z.int().nullish(),
	children: z
		.looseObject({
			index: z.int(),
			height: z.number().nullish(),
			width: z.number().nullish(),
			user_x: z.number().nullish(),
			user_y: z.number().nullish(),
		})
		.array()
		.nullish(),
});
const lights = z
	.looseObject({
		id: text,
		label: z.string().nullish(),
		connected: z.boolean().nullish(),
		power: z.string().nullish(),
		brightness: z.number().nullish(),
		color: color.nullish(),
		group: group.nullish(),
		location: group.nullish(),
		product: z
			.looseObject({
				name: z.string().nullish(),
				identifier: z.string().nullish(),
				company: z.string().nullish(),
				product_id: z.int().nullish(),
				vendor_id: z.int().nullish(),
				capabilities: capabilities.nullish(),
			})
			.nullish(),
		zones: zones.nullish(),
		relays: relays.nullish(),
		chain: chain.nullish(),
	})
	.array();
const scenes = z
	.looseObject({
		uuid: text,
		name: z.string().nullish(),
		states: z
			.looseObject({
				selector: text.optional(),
				brightness: z.number().nullish(),
				power: z.string().nullish(),
				color: color.nullish(),
			})
			.array()
			.nullish(),
	})
	.array();
const result = z.looseObject({
	status: text,
	id: z.string().nullish(),
	label: z.string().nullish(),
});
const accepted = z.looseObject({ accepted: z.literal(true) });
const changes = z.union([accepted, z.looseObject({ results: result.array() })]);
const batch = z.union([
	accepted,
	z.looseObject({
		results: z
			.union([
				result,
				z.looseObject({
					operation: z.json().optional(),
					results: result.array(),
				}),
				accepted,
				z.looseObject({ error: text }),
			])
			.array(),
	}),
]);

const operations = {
	'scenes.activate': operation(
		z.strictObject({
			scene_uuid: z.uuid(),
			duration: duration.optional(),
			ignore: z
				.enum([
					'power',
					'infrared',
					'duration',
					'intensity',
					'hue',
					'saturation',
					'brightness',
					'kelvin',
				])
				.array()
				.optional(),
			overrides: state.optional(),
			fast: z.boolean().optional(),
		}),
		changes,
		'Apply a scene by UUID to its lights. Use scenes.list to find the UUID.',
		({ scene_uuid, ...body }) => ({
			path: 'scenes/scene_id:' + scene_uuid + '/activate',
			method: 'PUT',
			body,
		}),
		'write',
	),
	'scenes.list': operation(
		z.strictObject({}),
		scenes,
		'List available scenes and their saved device states.',
		() => ({ path: 'scenes' }),
		'read',
	),
	'lights.list': operation(
		z.strictObject({ selector: selector.optional() }),
		lights,
		'Inspect lights, groups and device capabilities. Defaults to all lights.',
		(a) => ({ path: 'lights/' + encodeURIComponent(a.selector ?? 'all') }),
		'read',
	),
	'colors.validate': operation(
		z.strictObject({ string: text }),
		color.refine((c) =>
			Object.keys(color.shape).some((key) => Object.hasOwn(c, key)),
		),
		'Parse a LIFX color expression without changing a light.',
		(a) => ({ path: 'color', query: a }),
		'read',
	),
	'lights.setState': operation(
		z.strictObject({
			selector,
			power: power.optional(),
			color: text.optional(),
			brightness: unit.optional(),
			duration: duration.optional(),
			infrared: unit.optional(),
			fast: z.boolean().optional(),
		}),
		changes,
		'Set power, color, brightness or infrared on selected lights.',
		({ selector, ...body }) => ({
			path: 'lights/' + encodeURIComponent(selector) + '/state',
			method: 'PUT',
			body,
		}),
		'write',
	),
	'lights.setStates': operation(
		z.strictObject({
			states: state.extend({ selector }).array().min(1).max(50),
			defaults: state.optional(),
			fast: z.boolean().optional(),
		}),
		batch,
		'Set up to 50 states. Check each operation and its device results for partial failures.',
		(body) => ({ path: 'lights/states', method: 'PUT', body }),
		'write',
	),
	'lights.adjustState': operation(
		z.strictObject({
			selector,
			power: power.optional(),
			duration: duration.optional(),
			infrared: unit.optional(),
			hue: z.number().min(-360).max(360).optional(),
			saturation: z.number().optional(),
			brightness: z.number().optional(),
			kelvin: z.int().optional(),
			fast: z.boolean().optional(),
		}),
		changes,
		'Adjust brightness, saturation, hue or kelvin relative to current state.',
		({ selector, ...body }) => ({
			path: 'lights/' + encodeURIComponent(selector) + '/state/delta',
			method: 'POST',
			body,
		}),
		'write',
	),
	'lights.cycle': operation(
		z.strictObject({
			selector,
			states: state.array().min(2).max(10),
			defaults: state.optional(),
			direction: z.enum(['forward', 'backward']).optional(),
		}),
		changes,
		'Advance or reverse through two to ten states.',
		({ selector, ...body }) => ({
			path: 'lights/' + encodeURIComponent(selector) + '/cycle',
			method: 'POST',
			body,
		}),
		'write',
	),
	'lights.clean': operation(
		z.strictObject({
			selector,
			stop: z.boolean().optional(),
			duration: z.int().nonnegative().optional(),
		}),
		changes,
		'Start clean mode for a duration in seconds or stop it on compatible devices.',
		({ selector, ...body }) => ({
			path: 'lights/' + encodeURIComponent(selector) + '/clean',
			method: 'POST',
			body,
		}),
		'destructive',
	),
	'lights.togglePower': operation(
		z.strictObject({ selector, duration: duration.optional() }),
		changes,
		'Reverse power on selected lights. Check state before repeating.',
		({ selector, ...body }) => ({
			path: 'lights/' + encodeURIComponent(selector) + '/toggle',
			method: 'POST',
			body,
		}),
		'write',
	),
	'effects.stop': operation(
		z.strictObject({ selector, power_off: z.boolean().optional() }),
		changes,
		'Stop effects on selected devices.',
		({ selector, ...body }) => ({
			path: 'lights/' + encodeURIComponent(selector) + '/effects/off',
			method: 'POST',
			body,
		}),
		'write',
	),
	'effects.breathe': operation(
		z.strictObject({
			selector,
			color: text,
			from_color: text.optional(),
			period: z.number().nonnegative().optional(),
			cycles: z.number().nonnegative().optional(),
			persist: z.boolean().optional(),
			power_on: z.boolean().optional(),
			peak: unit.optional(),
		}),
		changes,
		'Run the breathe effect on supported devices. Timing is in seconds. The effect may switch lights on.',
		({ selector, ...body }) => ({
			path: 'lights/' + encodeURIComponent(selector) + '/effects/breathe',
			method: 'POST',
			body,
		}),
		'write',
	),
	'effects.pulse': operation(
		z.strictObject({
			selector,
			color: text,
			from_color: text.optional(),
			period: z.number().nonnegative().optional(),
			cycles: z.number().nonnegative().optional(),
			persist: z.boolean().optional(),
			power_on: z.boolean().optional(),
		}),
		changes,
		'Run the pulse effect on supported devices. Timing is in seconds. The effect may switch lights on.',
		({ selector, ...body }) => ({
			path: 'lights/' + encodeURIComponent(selector) + '/effects/pulse',
			method: 'POST',
			body,
		}),
		'write',
	),
	'effects.clouds': operation(
		z.strictObject({
			selector,
			period: z.number().nonnegative().optional(),
			duration: duration.optional(),
			power_on: z.boolean().optional(),
			min_saturation: unit.optional(),
			fast: z.boolean().optional(),
		}),
		changes,
		'Run the clouds effect on supported devices. Timing is in seconds. The effect may switch lights on.',
		({ selector, ...body }) => ({
			path: 'lights/' + encodeURIComponent(selector) + '/effects/clouds',
			method: 'POST',
			body,
		}),
		'write',
	),
	'effects.flame': operation(
		z.strictObject({
			selector,
			period: z.number().nonnegative().optional(),
			duration: duration.optional(),
			power_on: z.boolean().optional(),
			fast: z.boolean().optional(),
		}),
		changes,
		'Run the flame effect on supported devices. Timing is in seconds. The effect may switch lights on.',
		({ selector, ...body }) => ({
			path: 'lights/' + encodeURIComponent(selector) + '/effects/flame',
			method: 'POST',
			body,
		}),
		'write',
	),
	'effects.morph': operation(
		z.strictObject({
			selector,
			period: z.number().nonnegative().optional(),
			duration: duration.optional(),
			palette: text.array().optional(),
			power_on: z.boolean().optional(),
			fast: z.boolean().optional(),
		}),
		changes,
		'Run the morph effect on supported devices. Timing is in seconds. The effect may switch lights on.',
		({ selector, ...body }) => ({
			path: 'lights/' + encodeURIComponent(selector) + '/effects/morph',
			method: 'POST',
			body,
		}),
		'write',
	),
	'effects.move': operation(
		z.strictObject({
			selector,
			direction: z.enum(['forward', 'backward']).optional(),
			period: z.number().nonnegative().optional(),
			cycles: z.number().nonnegative().optional(),
			power_on: z.boolean().optional(),
			fast: z.boolean().optional(),
		}),
		changes,
		'Run the move effect on supported devices. Timing is in seconds. The effect may switch lights on.',
		({ selector, ...body }) => ({
			path: 'lights/' + encodeURIComponent(selector) + '/effects/move',
			method: 'POST',
			body,
		}),
		'write',
	),
	'effects.sunrise': operation(
		z.strictObject({
			selector,
			duration: duration.optional(),
			persist: z.boolean().optional(),
			fast: z.boolean().optional(),
		}),
		changes,
		'Run the sunrise effect on supported devices. Timing is in seconds. The effect may switch lights on.',
		({ selector, ...body }) => ({
			path: 'lights/' + encodeURIComponent(selector) + '/effects/sunrise',
			method: 'POST',
			body,
		}),
		'write',
	),
	'effects.sunset': operation(
		z.strictObject({
			selector,
			duration: duration.optional(),
			soft_off: z.boolean().optional(),
			power_on: z.boolean().optional(),
			fast: z.boolean().optional(),
		}),
		changes,
		'Run the sunset effect on supported devices. Timing is in seconds. The effect may switch lights on.',
		({ selector, ...body }) => ({
			path: 'lights/' + encodeURIComponent(selector) + '/effects/sunset',
			method: 'POST',
			body,
		}),
		'write',
	),
};
export const lifxEndpoints = {
	scenes: {
		activate: operations['scenes.activate'].endpoint,
		list: operations['scenes.list'].endpoint,
	},
	lights: {
		list: operations['lights.list'].endpoint,
		setState: operations['lights.setState'].endpoint,
		setStates: operations['lights.setStates'].endpoint,
		adjustState: operations['lights.adjustState'].endpoint,
		cycle: operations['lights.cycle'].endpoint,
		clean: operations['lights.clean'].endpoint,
		togglePower: operations['lights.togglePower'].endpoint,
	},
	colors: { validate: operations['colors.validate'].endpoint },
	effects: {
		stop: operations['effects.stop'].endpoint,
		breathe: operations['effects.breathe'].endpoint,
		pulse: operations['effects.pulse'].endpoint,
		clouds: operations['effects.clouds'].endpoint,
		flame: operations['effects.flame'].endpoint,
		morph: operations['effects.morph'].endpoint,
		move: operations['effects.move'].endpoint,
		sunrise: operations['effects.sunrise'].endpoint,
		sunset: operations['effects.sunset'].endpoint,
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
export const lifxEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const lifxEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const lifxEndpointInputSchemas = project('input');
export const lifxEndpointOutputSchemas = project('output');
