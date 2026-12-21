import { z } from 'zod';
import {
	command,
	device,
	id,
	name,
	numericId,
	ok,
	operation as op,
	page,
} from './operation';

const jsonObject = z.record(z.string(), z.json());
const rulePath = '/v2.0/cloud/scene/rule';
const ruleId = z.strictObject({ rule_id: id });
const kind = z.enum(['scene', 'automation']);
const clock = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/);
const week = z.string().regex(/^[01]{7}$/);
const condition = z.strictObject({
	entity_id: name,
	entity_type: z.enum(['timer', 'weather', 'device_report']),
	code: z.number().int(),
	expr: jsonObject,
});
const action = z.strictObject({
	entity_id: name,
	action_executor: z.enum(['device_issue', 'device_group_issue', 'delay']),
	executor_property: jsonObject,
});
const ruleFields = z.strictObject({
	space_id: id,
	name,
	decision_expr: name,
	conditions: z.array(condition).min(1).max(10).optional(),
	actions: z.array(action).min(1).max(150),
	effective_time: z
		.strictObject({ start: clock, end: clock, loops: week, time_zone_id: name })
		.optional(),
});
const ruleInfo = z.object({
	id,
	name,
	space_id: id,
	type: kind,
	status: z.string().nullish(),
	running_mode: z.string().nullish(),
});
const ids = z.array(id).min(1);

export const rules = {
	list: op(
		'read',
		'List cloud tap-to-run scenes or automations in a project space.',
		z.strictObject({ space_id: id, type: kind.optional(), ...page }),
		z.object({
			list: z.array(ruleInfo),
			has_more: z.boolean(),
			total: z.number(),
		}),
		(query) => ({ path: rulePath, query }),
	),
	get: op(
		'read',
		'Read a cloud rule, including its actions and conditions.',
		ruleId,
		ruleInfo.extend({
			actions: z.array(jsonObject),
			conditions: z.array(jsonObject).nullish(),
			effective_time: jsonObject.nullish(),
			decision_expr: z.string().nullish(),
		}),
		(a) => ({ path: rulePath + '/' + a.rule_id }),
	),
	create: op(
		'destructive',
		'Create a cloud scene or automation. Automations need conditions and can control physical devices unattended.',
		ruleFields
			.extend({ type: kind })
			.refine((a) => a.type === 'scene' || !!a.conditions),
		z.object({ id }),
		(body) => ({ path: rulePath, body }),
	),
	update: op(
		'destructive',
		'Update a cloud rule and its actions, conditions or active hours.',
		// A name-only PUT returns Tuya 1109. Supply the current actions and decision expression.
		ruleFields.extend({ rule_id: id }),
		ok,
		({ rule_id, ...body }) => ({
			path: rulePath + '/' + rule_id,
			method: 'PUT',
			body,
		}),
	),
	trigger: op(
		'destructive',
		'Run a cloud tap-to-run scene after confirming its actions.',
		ruleId,
		ok,
		(a) => ({
			path: rulePath + '/' + a.rule_id + '/actions/trigger',
			method: 'POST',
		}),
	),
	setEnabled: op(
		'destructive',
		'Enable or disable cloud automation rules in a space.',
		z.strictObject({
			space_id: id.optional(),
			rule_ids: ids,
			enabled: z.boolean(),
		}),
		ok,
		(a) => ({
			path: rulePath + '/state',
			method: 'PUT',
			query: { space_id: a.space_id },
			body: { ids: a.rule_ids.join(','), is_enable: a.enabled },
		}),
	),
	delete: op(
		'destructive',
		'Delete specified cloud rules in a space.',
		z.strictObject({ space_id: id, rule_ids: ids }),
		ok,
		(a) => ({
			path: rulePath,
			method: 'DELETE',
			query: { space_id: a.space_id, ids: a.rule_ids.join(',') },
		}),
	),
};

// The separate Smart Home Scene Linkage service addresses mobile app homes, not cloud project spaces.
const legacy = ' Requires Smart Home Scene Linkage (legacy).';
const home = z.strictObject({ home_id: numericId });
const scene = home.extend({ scene_id: id });
const automation = home.extend({ automation_id: id });
const appRule = z.object({
	name,
	enabled: z.boolean().nullish(),
	background: z.string().nullish(),
	status: z.string().nullish(),
	actions: z.array(jsonObject).nullish(),
});
const appScene = appRule.extend({ scene_id: id });
const appAutomation = appRule.extend({
	automation_id: id,
	conditions: z.array(jsonObject).nullish(),
	preconditions: z.array(jsonObject).nullish(),
	match_type: z.number().nullish(),
	condition_rule: z.string().nullish(),
});
const sceneFields = home.extend({
	name,
	background: name,
	actions: z
		.array(
			z.strictObject({
				entity_id: id.optional(),
				action_executor: name,
				executor_property: jsonObject.optional(),
			}),
		)
		.min(1),
});
const automationFields = sceneFields.extend({
	conditions: z.array(jsonObject).min(1),
	preconditions: z.array(jsonObject).optional(),
	match_type: z.number().int().min(1).max(3),
	condition_rule: name.optional(),
});
const validMatch = (a: z.output<typeof automationFields>) =>
	a.match_type !== 3 || !!a.condition_rule;
const homePath = (homeId: string | number) => '/v1.0/homes/' + homeId;

export const scenes = {
	list: op(
		'read',
		'List tap-to-run scenes in a Smart Life or Tuya Smart home.' + legacy,
		home,
		z.array(appScene),
		(a) => ({ path: '/v1.1/homes/' + a.home_id + '/scenes' }),
	),
	trigger: op(
		'destructive',
		'Run an app scene after confirming its actions.' + legacy,
		scene,
		ok,
		(a) => ({
			path: homePath(a.home_id) + '/scenes/' + a.scene_id + '/trigger',
			method: 'POST',
		}),
	),
	backgrounds: op(
		'read',
		'List default background images for app scenes.' + legacy,
		z.strictObject({}),
		z.array(name),
		() => ({ path: '/v1.0/scenes/default-pictures' }),
	),
	create: op(
		'destructive',
		'Create a tap-to-run app scene.' + legacy,
		sceneFields,
		id,
		({ home_id, ...body }) => ({ path: homePath(home_id) + '/scenes', body }),
	),
	update: op(
		'destructive',
		'Replace the name, background and actions of an app scene.' + legacy,
		sceneFields.extend({ scene_id: id }),
		ok,
		({ home_id, scene_id, ...body }) => ({
			path: homePath(home_id) + '/scenes/' + scene_id,
			method: 'PUT',
			body,
		}),
	),
	delete: op(
		'destructive',
		'Delete a tap-to-run app scene.' + legacy,
		scene,
		ok,
		(a) => ({
			path: homePath(a.home_id) + '/scenes/' + a.scene_id,
			method: 'DELETE',
		}),
	),
};
export const automations = {
	list: op(
		'read',
		'List app automations in a home.' + legacy,
		home,
		z.array(appAutomation),
		(a) => ({ path: '/v1.1/homes/' + a.home_id + '/automations' }),
	),
	get: op(
		'read',
		'Read an app automation and its triggers.' + legacy,
		automation,
		z.union([appAutomation, z.array(appAutomation)]),
		(a) => ({ path: homePath(a.home_id) + '/automations/' + a.automation_id }),
	),
	create: op(
		'destructive',
		'Create an app automation that can control devices unattended.' + legacy,
		automationFields.refine(validMatch),
		id,
		({ home_id, ...body }) => ({
			path: homePath(home_id) + '/automations',
			body,
		}),
	),
	update: op(
		'destructive',
		'Replace an app automation and its triggers.' + legacy,
		automationFields.extend({ automation_id: id }).refine(validMatch),
		ok,
		({ home_id, automation_id, ...body }) => ({
			path: homePath(home_id) + '/automations/' + automation_id,
			method: 'PUT',
			body,
		}),
	),
	setEnabled: op(
		'destructive',
		'Enable or disable an app automation.' + legacy,
		automation.extend({ enabled: z.boolean() }),
		ok,
		(a) => ({
			path:
				homePath(a.home_id) +
				'/automations/' +
				a.automation_id +
				'/actions/' +
				(a.enabled ? 'enable' : 'disable'),
			method: 'PUT',
		}),
	),
	delete: op(
		'destructive',
		'Delete an app automation.' + legacy,
		automation,
		ok,
		(a) => ({
			path: homePath(a.home_id) + '/automations/' + a.automation_id,
			method: 'DELETE',
		}),
	),
};
const timerData = device.extend({
	category: id,
	loops: week,
	time_zone: name,
	timezone_id: name,
	alias_name: name.optional(),
	instruct: z
		.array(
			z.strictObject({
				time: clock,
				date: z
					.string()
					.regex(/^\d{8}$/)
					.optional(),
				functions: z.array(command).min(1),
			}),
		)
		.min(1),
});
const timerRef = device.extend({ category: id, group_id: id });
const timerOutput = z.object({
	category: z.object({ category: name, status: z.number() }),
	groups: z.array(
		z.object({
			id,
			timers: z.array(
				z.looseObject({ time: name, functions: z.array(jsonObject) }),
			),
		}),
	),
});
const timerPath = (deviceId: string) => '/v1.0/devices/' + deviceId + '/timers';
const groupPath = (a: z.output<typeof timerRef>) =>
	timerPath(a.device_id) +
	'/categories/' +
	a.category +
	'/groups/' +
	a.group_id;
export const timers = {
	list: op(
		'read',
		'List scheduled commands for a device.' + legacy,
		device,
		z.array(timerOutput),
		(a) => ({ path: timerPath(a.device_id) }),
	),
	create: op(
		'destructive',
		'Schedule device commands with explicit time zone, days and times.' +
			legacy,
		timerData,
		z.object({ group_id: id }),
		({ device_id, ...body }) => ({ path: timerPath(device_id), body }),
	),
	update: op(
		'destructive',
		'Replace a scheduled device command group.' + legacy,
		timerData.extend({ group_id: id }),
		ok,
		({ device_id, group_id, ...body }) => ({
			path: timerPath(device_id) + '/groups/' + group_id,
			method: 'PUT',
			body,
		}),
	),
	setEnabled: op(
		'destructive',
		'Enable or disable a scheduled device command group.' + legacy,
		timerRef.extend({ enabled: z.boolean() }),
		ok,
		(a) => ({
			path: groupPath(a) + '/status',
			method: 'PUT',
			body: { value: a.enabled ? '1' : '0' },
		}),
	),
	delete: op(
		'destructive',
		'Delete a scheduled device command group.' + legacy,
		timerRef,
		ok,
		(a) => ({ path: groupPath(a), method: 'DELETE' }),
	),
};
