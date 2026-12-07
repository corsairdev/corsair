import {
	get,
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
import { search } from './query';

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
	get,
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

export * from './types';
