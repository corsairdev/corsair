import {
	createDatabase as createByogDatabase,
	listCollections as listByogCollections,
	query as queryByog,
	queryManaged,
	removeCollection as removeByogCollection,
	removeDatabase as removeByogDatabase,
} from './byog';
import {
	configure,
	create as createConnector,
	createResource,
	discover,
	get as getConnector,
	list as listConnectors,
	listResources,
	pause,
	providers,
	remove as removeConnector,
	removeResource,
	resume,
	status as statusConnector,
	sync,
	update as updateConnector,
	updateResource,
} from './connectors';
import {
	get as getContext,
	getSubgraph,
	ingest,
	list as listContext,
	relations,
	remove as removeContext,
	status as statusContext,
	subgraph,
	updateMetadata,
} from './context';
import {
	create,
	getMetadataSchema,
	list,
	listCollections,
	remove,
	removeCollection,
	stats,
	status,
	updateMetadataSchema,
} from './databases';
import { create as createFeedback } from './feedback';
import { search } from './query';
import {
	disableSigningSecret,
	getDelivery,
	get as getWebhook,
	listDeliveries,
	register,
	remove as removeWebhook,
	retryDelivery,
	setSigningSecret,
	test,
} from './webhooks';

export const Byog = {
	queryManaged,
	listCollections: listByogCollections,
	deleteCollection: removeByogCollection,
	createDatabase: createByogDatabase,
	deleteDatabase: removeByogDatabase,
	query: queryByog,
};

export const Connectors = {
	list: listConnectors,
	create: createConnector,
	providers,
	get: getConnector,
	update: updateConnector,
	delete: removeConnector,
	configure,
	discover,
	pause,
	resume,
	status: statusConnector,
	sync,
	listResources,
	createResource,
	deleteResource: removeResource,
	updateResource,
};

export const Feedback = {
	create: createFeedback,
};

export const Databases = {
	list,
	create,
	delete: remove,
	listCollections,
	deleteCollection: removeCollection,
	stats,
	status,
	getMetadataSchema,
	updateMetadataSchema,
};

export const Context = {
	ingest,
	list: listContext,
	get: getContext,
	delete: removeContext,
	relations,
	status: statusContext,
	subgraph,
	getSubgraph,
	updateMetadata,
};

export const Query = {
	search,
};

export const Webhooks = {
	register,
	get: getWebhook,
	delete: removeWebhook,
	listDeliveries,
	getDelivery,
	retryDelivery,
	setSigningSecret,
	disableSigningSecret,
	test,
};

export * from './types';
