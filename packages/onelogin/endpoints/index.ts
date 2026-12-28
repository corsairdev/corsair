import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { OneloginContext } from '../index';
import type { Route } from './routes';
import { routes } from './routes';
import {
	oneloginEndpointInputSchemas as inputs,
	oneloginEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Only names from the schema are shown. A key that someone chose, such as a phone
// number in a list of custom fields, becomes *.
const isOurs = (schema: z.ZodType) => {
	const names = JSON.stringify(
		z.toJSONSchema(schema, { io: 'input', unrepresentable: 'any' }),
	);
	return (name: PropertyKey) => names.includes(JSON.stringify(name) + ':');
};
const place = (schema: z.ZodType, issue?: { path: PropertyKey[] }) => {
	const ours = isOurs(schema);
	return (
		issue?.path
			.map((part) =>
				typeof part === 'number' || ours(part) ? String(part) : '*',
			)
			.join('.') || 'request'
	);
};

// What is wrong, in our own words. Values and the messages about them stay out, and so
// does a name the schema doesn't have: it can be a customer's.
const reason = (schema: z.ZodType, issue?: z.core.$ZodIssue) => {
	if (issue?.code === 'custom' && issue.message !== 'Invalid input')
		return ' ' + issue.message + '.';
	if (issue?.code !== 'unrecognized_keys') return '';
	const names = issue.keys.filter(isOurs(schema)).slice(0, 5);
	return names.length
		? ' It does not take ' + names.join(', ') + ' here.'
		: ' It has a field that this does not know.';
};

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<OneloginContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid OneLogin ' +
					id +
					' input at ' +
					place(inputs[id], input.error.issues[0]) +
					'.' +
					reason(inputs[id], input.error.issues[0]),
			);
		const raw = await sendAuthorized(
			ctx,
			id,
			// Every input schema is an object. The client reads the fields its route names.
			input.data as Record<string, unknown>,
		);
		const route: Route = routes[id];
		const output = outputs[id].safeParse(raw);
		// Fields can be missing from a record, but a read that returns none has failed.
		const empty =
			routes[id].riskLevel === 'read' &&
			!route.mayBeEmpty &&
			raw !== null &&
			typeof raw === 'object' &&
			!Array.isArray(raw) &&
			!Object.keys(raw).length;
		if (!output.success || empty)
			throw new Error(
				(routes[id].riskLevel === 'read'
					? 'Invalid or empty OneLogin ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'OneLogin accepted ' + id + ', but its reply was unexpected at ') +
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
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

const users = {
	list: operation('users.list'),
	get: operation('users.get'),
	create: operation('users.create'),
	update: operation('users.update'),
	delete: operation('users.delete'),
	unlock: operation('users.unlock'),
	lock: operation('users.lock'),
	logOut: operation('users.logOut'),
	logOutMany: operation('users.logOutMany'),
	setState: operation('users.setState'),
	addRoles: operation('users.addRoles'),
	removeRoles: operation('users.removeRoles'),
	sendInvite: operation('users.sendInvite'),
	listApps: operation('users.listApps'),
	listPrivileges: operation('users.listPrivileges'),
	listEffectivePrivileges: operation('users.listEffectivePrivileges'),
	listCustomAttributes: operation('users.listCustomAttributes'),
	getCustomAttribute: operation('users.getCustomAttribute'),
	createCustomAttribute: operation('users.createCustomAttribute'),
	updateCustomAttribute: operation('users.updateCustomAttribute'),
	deleteCustomAttribute: operation('users.deleteCustomAttribute'),
};
const groups = {
	list: operation('groups.list'),
	get: operation('groups.get'),
	create: operation('groups.create'),
	update: operation('groups.update'),
	delete: operation('groups.delete'),
};
const roles = {
	list: operation('roles.list'),
	get: operation('roles.get'),
	create: operation('roles.create'),
	rename: operation('roles.rename'),
	delete: operation('roles.delete'),
	listApps: operation('roles.listApps'),
	setApps: operation('roles.setApps'),
	listUsers: operation('roles.listUsers'),
	addUsers: operation('roles.addUsers'),
	removeUsers: operation('roles.removeUsers'),
	listAdmins: operation('roles.listAdmins'),
	addAdmins: operation('roles.addAdmins'),
	removeAdmins: operation('roles.removeAdmins'),
};
const apps = {
	list: operation('apps.list'),
	get: operation('apps.get'),
	create: operation('apps.create'),
	update: operation('apps.update'),
	delete: operation('apps.delete'),
	deleteParameter: operation('apps.deleteParameter'),
	listUsers: operation('apps.listUsers'),
};
const connectors = { list: operation('connectors.list') };
const appRules = {
	list: operation('appRules.list'),
	get: operation('appRules.get'),
	create: operation('appRules.create'),
	update: operation('appRules.update'),
	delete: operation('appRules.delete'),
	sort: operation('appRules.sort'),
	listConditions: operation('appRules.listConditions'),
	listOperators: operation('appRules.listOperators'),
	listConditionValues: operation('appRules.listConditionValues'),
	listActions: operation('appRules.listActions'),
	listActionValues: operation('appRules.listActionValues'),
};
const mappings = {
	list: operation('mappings.list'),
	get: operation('mappings.get'),
	create: operation('mappings.create'),
	update: operation('mappings.update'),
	delete: operation('mappings.delete'),
	sort: operation('mappings.sort'),
	listConditions: operation('mappings.listConditions'),
	listOperators: operation('mappings.listOperators'),
	listConditionValues: operation('mappings.listConditionValues'),
	listActions: operation('mappings.listActions'),
	listActionValues: operation('mappings.listActionValues'),
	test: operation('mappings.test'),
};
const policies = {
	list: operation('policies.list'),
	get: operation('policies.get'),
	create: operation('policies.create'),
	update: operation('policies.update'),
	setDefault: operation('policies.setDefault'),
	delete: operation('policies.delete'),
};
const mfa = {
	listFactors: operation('mfa.listFactors'),
	listAvailable: operation('mfa.listAvailable'),
	listDevices: operation('mfa.listDevices'),
	enroll: operation('mfa.enroll'),
	enrollAndShow: operation('mfa.enrollAndShow'),
	confirmEnrollment: operation('mfa.confirmEnrollment'),
	getEnrollment: operation('mfa.getEnrollment'),
	removeDevice: operation('mfa.removeDevice'),
	sendChallenge: operation('mfa.sendChallenge'),
	checkCode: operation('mfa.checkCode'),
	getChallenge: operation('mfa.getChallenge'),
};
const hardwareTokens = {
	list: operation('hardwareTokens.list'),
	get: operation('hardwareTokens.get'),
	delete: operation('hardwareTokens.delete'),
};
const events = {
	list: operation('events.list'),
	get: operation('events.get'),
	listTypes: operation('events.listTypes'),
};
const reports = {
	list: operation('reports.list'),
	run: operation('reports.run'),
	emailResult: operation('reports.emailResult'),
};
const riskRules = {
	list: operation('riskRules.list'),
	get: operation('riskRules.get'),
	create: operation('riskRules.create'),
	update: operation('riskRules.update'),
	delete: operation('riskRules.delete'),
	getScores: operation('riskRules.getScores'),
};
const privileges = {
	list: operation('privileges.list'),
	get: operation('privileges.get'),
	create: operation('privileges.create'),
	update: operation('privileges.update'),
	delete: operation('privileges.delete'),
	listRoles: operation('privileges.listRoles'),
	addRoles: operation('privileges.addRoles'),
	removeRole: operation('privileges.removeRole'),
	listUsers: operation('privileges.listUsers'),
	addUsers: operation('privileges.addUsers'),
	removeUser: operation('privileges.removeUser'),
};
const hooks = {
	list: operation('hooks.list'),
	get: operation('hooks.get'),
	create: operation('hooks.create'),
	update: operation('hooks.update'),
	delete: operation('hooks.delete'),
	listVariables: operation('hooks.listVariables'),
	createVariable: operation('hooks.createVariable'),
	setVariable: operation('hooks.setVariable'),
	deleteVariable: operation('hooks.deleteVariable'),
};
const authServers = {
	list: operation('authServers.list'),
	get: operation('authServers.get'),
	create: operation('authServers.create'),
	update: operation('authServers.update'),
	delete: operation('authServers.delete'),
	listScopes: operation('authServers.listScopes'),
	addScope: operation('authServers.addScope'),
	updateScope: operation('authServers.updateScope'),
	deleteScope: operation('authServers.deleteScope'),
	listClaims: operation('authServers.listClaims'),
	addClaim: operation('authServers.addClaim'),
	updateClaim: operation('authServers.updateClaim'),
	deleteClaim: operation('authServers.deleteClaim'),
	listClients: operation('authServers.listClients'),
	addClient: operation('authServers.addClient'),
	updateClient: operation('authServers.updateClient'),
	removeClient: operation('authServers.removeClient'),
};
const brands = {
	list: operation('brands.list'),
	get: operation('brands.get'),
	create: operation('brands.create'),
	update: operation('brands.update'),
	delete: operation('brands.delete'),
	listApps: operation('brands.listApps'),
};
const messageTemplates = {
	list: operation('messageTemplates.list'),
	get: operation('messageTemplates.get'),
	create: operation('messageTemplates.create'),
	update: operation('messageTemplates.update'),
	delete: operation('messageTemplates.delete'),
};
const signUpForms = {
	list: operation('signUpForms.list'),
	get: operation('signUpForms.get'),
	create: operation('signUpForms.create'),
	update: operation('signUpForms.update'),
	delete: operation('signUpForms.delete'),
	addField: operation('signUpForms.addField'),
	removeField: operation('signUpForms.removeField'),
};
const childAccounts = {
	list: operation('childAccounts.list'),
	get: operation('childAccounts.get'),
	update: operation('childAccounts.update'),
};
const account = { getRateLimit: operation('account.getRateLimit') };

export const endpoints = {
	users,
	groups,
	roles,
	apps,
	connectors,
	appRules,
	mappings,
	policies,
	mfa,
	hardwareTokens,
	events,
	reports,
	riskRules,
	privileges,
	hooks,
	authServers,
	brands,
	messageTemplates,
	signUpForms,
	childAccounts,
	account,
};
