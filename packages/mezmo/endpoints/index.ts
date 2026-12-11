import { createMezmoOperation } from './operation';
import { MezmoEndpointInputSchemas, MezmoEndpointOutputSchemas } from './types';

export const AccessToken = {
	list: createMezmoOperation(
		'accessToken.list',
		MezmoEndpointInputSchemas['accessToken.list'],
		MezmoEndpointOutputSchemas['accessToken.list'],
	),
	create: createMezmoOperation(
		'accessToken.create',
		MezmoEndpointInputSchemas['accessToken.create'],
		MezmoEndpointOutputSchemas['accessToken.create'],
	),
	update: createMezmoOperation(
		'accessToken.update',
		MezmoEndpointInputSchemas['accessToken.update'],
		MezmoEndpointOutputSchemas['accessToken.update'],
	),
	delete: createMezmoOperation(
		'accessToken.delete',
		MezmoEndpointInputSchemas['accessToken.delete'],
		MezmoEndpointOutputSchemas['accessToken.delete'],
	),
};

export const Account = {
	list: createMezmoOperation(
		'account.list',
		MezmoEndpointInputSchemas['account.list'],
		MezmoEndpointOutputSchemas['account.list'],
	),
	get: createMezmoOperation(
		'account.get',
		MezmoEndpointInputSchemas['account.get'],
		MezmoEndpointOutputSchemas['account.get'],
	),
};

export const Archiving = {
	get: createMezmoOperation(
		'archiving.get',
		MezmoEndpointInputSchemas['archiving.get'],
		MezmoEndpointOutputSchemas['archiving.get'],
	),
	create: createMezmoOperation(
		'archiving.create',
		MezmoEndpointInputSchemas['archiving.create'],
		MezmoEndpointOutputSchemas['archiving.create'],
	),
	update: createMezmoOperation(
		'archiving.update',
		MezmoEndpointInputSchemas['archiving.update'],
		MezmoEndpointOutputSchemas['archiving.update'],
	),
	delete: createMezmoOperation(
		'archiving.delete',
		MezmoEndpointInputSchemas['archiving.delete'],
		MezmoEndpointOutputSchemas['archiving.delete'],
	),
};

export const Board = {
	list: createMezmoOperation(
		'board.list',
		MezmoEndpointInputSchemas['board.list'],
		MezmoEndpointOutputSchemas['board.list'],
	),
};

export const Enterprise = {
	get: createMezmoOperation(
		'enterprise.get',
		MezmoEndpointInputSchemas['enterprise.get'],
		MezmoEndpointOutputSchemas['enterprise.get'],
	),
	accounts: {
		create: createMezmoOperation(
			'enterprise.accounts.create',
			MezmoEndpointInputSchemas['enterprise.accounts.create'],
			MezmoEndpointOutputSchemas['enterprise.accounts.create'],
		),
		get: createMezmoOperation(
			'enterprise.accounts.get',
			MezmoEndpointInputSchemas['enterprise.accounts.get'],
			MezmoEndpointOutputSchemas['enterprise.accounts.get'],
		),
		attach: createMezmoOperation(
			'enterprise.accounts.attach',
			MezmoEndpointInputSchemas['enterprise.accounts.attach'],
			MezmoEndpointOutputSchemas['enterprise.accounts.attach'],
		),
		detach: createMezmoOperation(
			'enterprise.accounts.detach',
			MezmoEndpointInputSchemas['enterprise.accounts.detach'],
			MezmoEndpointOutputSchemas['enterprise.accounts.detach'],
		),
	},
	pipelines: {
		list: createMezmoOperation(
			'enterprise.pipelines.list',
			MezmoEndpointInputSchemas['enterprise.pipelines.list'],
			MezmoEndpointOutputSchemas['enterprise.pipelines.list'],
		),
		usageMetrics: createMezmoOperation(
			'enterprise.pipelines.usageMetrics',
			MezmoEndpointInputSchemas['enterprise.pipelines.usageMetrics'],
			MezmoEndpointOutputSchemas['enterprise.pipelines.usageMetrics'],
		),
		listNodes: createMezmoOperation(
			'enterprise.pipelines.listNodes',
			MezmoEndpointInputSchemas['enterprise.pipelines.listNodes'],
			MezmoEndpointOutputSchemas['enterprise.pipelines.listNodes'],
		),
	},
};

export const Exclusions = {
	list: createMezmoOperation(
		'exclusions.list',
		MezmoEndpointInputSchemas['exclusions.list'],
		MezmoEndpointOutputSchemas['exclusions.list'],
	),
	create: createMezmoOperation(
		'exclusions.create',
		MezmoEndpointInputSchemas['exclusions.create'],
		MezmoEndpointOutputSchemas['exclusions.create'],
	),
	get: createMezmoOperation(
		'exclusions.get',
		MezmoEndpointInputSchemas['exclusions.get'],
		MezmoEndpointOutputSchemas['exclusions.get'],
	),
	update: createMezmoOperation(
		'exclusions.update',
		MezmoEndpointInputSchemas['exclusions.update'],
		MezmoEndpointOutputSchemas['exclusions.update'],
	),
	delete: createMezmoOperation(
		'exclusions.delete',
		MezmoEndpointInputSchemas['exclusions.delete'],
		MezmoEndpointOutputSchemas['exclusions.delete'],
	),
};

export const Export = {
	v2: createMezmoOperation(
		'export.v2',
		MezmoEndpointInputSchemas['export.v2'],
		MezmoEndpointOutputSchemas['export.v2'],
	),
};

export const IndexRateAlert = {
	get: createMezmoOperation(
		'indexRateAlert.get',
		MezmoEndpointInputSchemas['indexRateAlert.get'],
		MezmoEndpointOutputSchemas['indexRateAlert.get'],
	),
	update: createMezmoOperation(
		'indexRateAlert.update',
		MezmoEndpointInputSchemas['indexRateAlert.update'],
		MezmoEndpointOutputSchemas['indexRateAlert.update'],
	),
};

export const Investigations = {
	list: createMezmoOperation(
		'investigations.list',
		MezmoEndpointInputSchemas['investigations.list'],
		MezmoEndpointOutputSchemas['investigations.list'],
	),
	get: createMezmoOperation(
		'investigations.get',
		MezmoEndpointInputSchemas['investigations.get'],
		MezmoEndpointOutputSchemas['investigations.get'],
	),
};

export const Keys = {
	list: createMezmoOperation(
		'keys.list',
		MezmoEndpointInputSchemas['keys.list'],
		MezmoEndpointOutputSchemas['keys.list'],
	),
	create: createMezmoOperation(
		'keys.create',
		MezmoEndpointInputSchemas['keys.create'],
		MezmoEndpointOutputSchemas['keys.create'],
	),
	get: createMezmoOperation(
		'keys.get',
		MezmoEndpointInputSchemas['keys.get'],
		MezmoEndpointOutputSchemas['keys.get'],
	),
	update: createMezmoOperation(
		'keys.update',
		MezmoEndpointInputSchemas['keys.update'],
		MezmoEndpointOutputSchemas['keys.update'],
	),
	delete: createMezmoOperation(
		'keys.delete',
		MezmoEndpointInputSchemas['keys.delete'],
		MezmoEndpointOutputSchemas['keys.delete'],
	),
};

export const Members = {
	list: createMezmoOperation(
		'members.list',
		MezmoEndpointInputSchemas['members.list'],
		MezmoEndpointOutputSchemas['members.list'],
	),
	create: createMezmoOperation(
		'members.create',
		MezmoEndpointInputSchemas['members.create'],
		MezmoEndpointOutputSchemas['members.create'],
	),
	get: createMezmoOperation(
		'members.get',
		MezmoEndpointInputSchemas['members.get'],
		MezmoEndpointOutputSchemas['members.get'],
	),
	update: createMezmoOperation(
		'members.update',
		MezmoEndpointInputSchemas['members.update'],
		MezmoEndpointOutputSchemas['members.update'],
	),
	delete: createMezmoOperation(
		'members.delete',
		MezmoEndpointInputSchemas['members.delete'],
		MezmoEndpointOutputSchemas['members.delete'],
	),
};

export const ParsingTemplates = {
	list: createMezmoOperation(
		'parsingTemplates.list',
		MezmoEndpointInputSchemas['parsingTemplates.list'],
		MezmoEndpointOutputSchemas['parsingTemplates.list'],
	),
	get: createMezmoOperation(
		'parsingTemplates.get',
		MezmoEndpointInputSchemas['parsingTemplates.get'],
		MezmoEndpointOutputSchemas['parsingTemplates.get'],
	),
};

export const Roles = {
	permissions: createMezmoOperation(
		'roles.permissions',
		MezmoEndpointInputSchemas['roles.permissions'],
		MezmoEndpointOutputSchemas['roles.permissions'],
	),
	list: createMezmoOperation(
		'roles.list',
		MezmoEndpointInputSchemas['roles.list'],
		MezmoEndpointOutputSchemas['roles.list'],
	),
	create: createMezmoOperation(
		'roles.create',
		MezmoEndpointInputSchemas['roles.create'],
		MezmoEndpointOutputSchemas['roles.create'],
	),
	get: createMezmoOperation(
		'roles.get',
		MezmoEndpointInputSchemas['roles.get'],
		MezmoEndpointOutputSchemas['roles.get'],
	),
	update: createMezmoOperation(
		'roles.update',
		MezmoEndpointInputSchemas['roles.update'],
		MezmoEndpointOutputSchemas['roles.update'],
	),
	delete: createMezmoOperation(
		'roles.delete',
		MezmoEndpointInputSchemas['roles.delete'],
		MezmoEndpointOutputSchemas['roles.delete'],
	),
	users: createMezmoOperation(
		'roles.users',
		MezmoEndpointInputSchemas['roles.users'],
		MezmoEndpointOutputSchemas['roles.users'],
	),
};

export const Screens = {
	list: createMezmoOperation(
		'screens.list',
		MezmoEndpointInputSchemas['screens.list'],
		MezmoEndpointOutputSchemas['screens.list'],
	),
	create: createMezmoOperation(
		'screens.create',
		MezmoEndpointInputSchemas['screens.create'],
		MezmoEndpointOutputSchemas['screens.create'],
	),
	get: createMezmoOperation(
		'screens.get',
		MezmoEndpointInputSchemas['screens.get'],
		MezmoEndpointOutputSchemas['screens.get'],
	),
	delete: createMezmoOperation(
		'screens.delete',
		MezmoEndpointInputSchemas['screens.delete'],
		MezmoEndpointOutputSchemas['screens.delete'],
	),
};

export const ServiceAccounts = {
	list: createMezmoOperation(
		'serviceAccounts.list',
		MezmoEndpointInputSchemas['serviceAccounts.list'],
		MezmoEndpointOutputSchemas['serviceAccounts.list'],
	),
	create: createMezmoOperation(
		'serviceAccounts.create',
		MezmoEndpointInputSchemas['serviceAccounts.create'],
		MezmoEndpointOutputSchemas['serviceAccounts.create'],
	),
	get: createMezmoOperation(
		'serviceAccounts.get',
		MezmoEndpointInputSchemas['serviceAccounts.get'],
		MezmoEndpointOutputSchemas['serviceAccounts.get'],
	),
	update: createMezmoOperation(
		'serviceAccounts.update',
		MezmoEndpointInputSchemas['serviceAccounts.update'],
		MezmoEndpointOutputSchemas['serviceAccounts.update'],
	),
	delete: createMezmoOperation(
		'serviceAccounts.delete',
		MezmoEndpointInputSchemas['serviceAccounts.delete'],
		MezmoEndpointOutputSchemas['serviceAccounts.delete'],
	),
	roles: createMezmoOperation(
		'serviceAccounts.roles',
		MezmoEndpointInputSchemas['serviceAccounts.roles'],
		MezmoEndpointOutputSchemas['serviceAccounts.roles'],
	),
	rotateKey: createMezmoOperation(
		'serviceAccounts.rotateKey',
		MezmoEndpointInputSchemas['serviceAccounts.rotateKey'],
		MezmoEndpointOutputSchemas['serviceAccounts.rotateKey'],
	),
};

export const Suspensions = {
	getStatus: createMezmoOperation(
		'suspensions.getStatus',
		MezmoEndpointInputSchemas['suspensions.getStatus'],
		MezmoEndpointOutputSchemas['suspensions.getStatus'],
	),
	begin: createMezmoOperation(
		'suspensions.begin',
		MezmoEndpointInputSchemas['suspensions.begin'],
		MezmoEndpointOutputSchemas['suspensions.begin'],
	),
	confirm: createMezmoOperation(
		'suspensions.confirm',
		MezmoEndpointInputSchemas['suspensions.confirm'],
		MezmoEndpointOutputSchemas['suspensions.confirm'],
	),
	resume: createMezmoOperation(
		'suspensions.resume',
		MezmoEndpointInputSchemas['suspensions.resume'],
		MezmoEndpointOutputSchemas['suspensions.resume'],
	),
};

export const Usage = {
	totals: createMezmoOperation(
		'usage.totals',
		MezmoEndpointInputSchemas['usage.totals'],
		MezmoEndpointOutputSchemas['usage.totals'],
	),
	apps: {
		list: createMezmoOperation(
			'usage.apps.list',
			MezmoEndpointInputSchemas['usage.apps.list'],
			MezmoEndpointOutputSchemas['usage.apps.list'],
		),
		get: createMezmoOperation(
			'usage.apps.get',
			MezmoEndpointInputSchemas['usage.apps.get'],
			MezmoEndpointOutputSchemas['usage.apps.get'],
		),
	},
	hosts: {
		list: createMezmoOperation(
			'usage.hosts.list',
			MezmoEndpointInputSchemas['usage.hosts.list'],
			MezmoEndpointOutputSchemas['usage.hosts.list'],
		),
		get: createMezmoOperation(
			'usage.hosts.get',
			MezmoEndpointInputSchemas['usage.hosts.get'],
			MezmoEndpointOutputSchemas['usage.hosts.get'],
		),
	},
	tags: {
		list: createMezmoOperation(
			'usage.tags.list',
			MezmoEndpointInputSchemas['usage.tags.list'],
			MezmoEndpointOutputSchemas['usage.tags.list'],
		),
		get: createMezmoOperation(
			'usage.tags.get',
			MezmoEndpointInputSchemas['usage.tags.get'],
			MezmoEndpointOutputSchemas['usage.tags.get'],
		),
	},
};

export const Users = {
	list: createMezmoOperation(
		'users.list',
		MezmoEndpointInputSchemas['users.list'],
		MezmoEndpointOutputSchemas['users.list'],
	),
	create: createMezmoOperation(
		'users.create',
		MezmoEndpointInputSchemas['users.create'],
		MezmoEndpointOutputSchemas['users.create'],
	),
	get: createMezmoOperation(
		'users.get',
		MezmoEndpointInputSchemas['users.get'],
		MezmoEndpointOutputSchemas['users.get'],
	),
	update: createMezmoOperation(
		'users.update',
		MezmoEndpointInputSchemas['users.update'],
		MezmoEndpointOutputSchemas['users.update'],
	),
	delete: createMezmoOperation(
		'users.delete',
		MezmoEndpointInputSchemas['users.delete'],
		MezmoEndpointOutputSchemas['users.delete'],
	),
	replaceRoles: createMezmoOperation(
		'users.replaceRoles',
		MezmoEndpointInputSchemas['users.replaceRoles'],
		MezmoEndpointOutputSchemas['users.replaceRoles'],
	),
};

export * from './types';
