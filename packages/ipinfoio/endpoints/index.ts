import {
	coreLookup,
	liteBatch,
	liteField,
	liteLookup,
	maxLookup,
	plusLookup,
} from './lookups';

export const Lite = {
	lookup: liteLookup,
	field: liteField,
	batch: liteBatch,
};

export const Core = {
	lookup: coreLookup,
};

export const Plus = {
	lookup: plusLookup,
};

export const Max = {
	lookup: maxLookup,
};

export * from './types';
