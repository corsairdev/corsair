import { getVariables as environmentsGetVariables } from './environments';
import {
	attach as filesAttach,
	createDocument as filesCreateDocument,
	deleteFile as filesDelete,
	list as filesList,
	read as filesRead,
	replaceDocument as filesReplaceDocument,
} from './files';
import { get as groupsGet } from './groups';
import {
	archive as itemsArchive,
	create as itemsCreate,
	createAll as itemsCreateAll,
	deleteItem as itemsDelete,
	deleteAll as itemsDeleteAll,
	get as itemsGet,
	getAll as itemsGetAll,
	list as itemsList,
	update as itemsUpdate,
} from './items';
import { generate as passwordsGenerate } from './passwords';
import {
	resolve as secretsResolve,
	resolveAll as secretsResolveAll,
	validateReference as secretsValidateReference,
} from './secrets';
import {
	create as sharesCreate,
	getAccountPolicy as sharesGetAccountPolicy,
	validateRecipients as sharesValidateRecipients,
} from './shares';
import {
	create as vaultsCreate,
	deleteVault as vaultsDelete,
	get as vaultsGet,
	getAccess as vaultsGetAccess,
	grantGroupAccess as vaultsGrantGroupAccess,
	list as vaultsList,
	revokeGroupAccess as vaultsRevokeGroupAccess,
	update as vaultsUpdate,
	updateGroupAccess as vaultsUpdateGroupAccess,
} from './vaults';

export const Vaults = {
	get: vaultsGet,
	list: vaultsList,
	create: vaultsCreate,
	update: vaultsUpdate,
	delete: vaultsDelete,
	getAccess: vaultsGetAccess,
	grantGroupAccess: vaultsGrantGroupAccess,
	updateGroupAccess: vaultsUpdateGroupAccess,
	revokeGroupAccess: vaultsRevokeGroupAccess,
};

export const Items = {
	get: itemsGet,
	list: itemsList,
	create: itemsCreate,
	update: itemsUpdate,
	delete: itemsDelete,
	archive: itemsArchive,
	getAll: itemsGetAll,
	createAll: itemsCreateAll,
	deleteAll: itemsDeleteAll,
};

export const Secrets = {
	resolve: secretsResolve,
	resolveAll: secretsResolveAll,
	validateReference: secretsValidateReference,
};

export const Passwords = {
	generate: passwordsGenerate,
};

export const Shares = {
	getAccountPolicy: sharesGetAccountPolicy,
	validateRecipients: sharesValidateRecipients,
	create: sharesCreate,
};

export const Files = {
	list: filesList,
	read: filesRead,
	attach: filesAttach,
	delete: filesDelete,
	createDocument: filesCreateDocument,
	replaceDocument: filesReplaceDocument,
};

export const Groups = {
	get: groupsGet,
};

export const Environments = {
	getVariables: environmentsGetVariables,
};

export * from './types';
