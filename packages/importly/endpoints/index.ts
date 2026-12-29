import {
	getBalance,
	getBasicMetadata,
	getCollection,
	getImport,
	getMetadata,
	getTranscript,
	startBasicMetadata,
	startCollection,
	startImport,
	startMetadata,
	startTranscript,
} from './operations';

export const Account = {
	balance: getBalance,
};

export const Media = {
	startImport,
	getImport,
};

export const Transcript = {
	start: startTranscript,
	get: getTranscript,
};

export const Metadata = {
	start: startMetadata,
	get: getMetadata,
	startBasic: startBasicMetadata,
	getBasic: getBasicMetadata,
};

export const Collection = {
	start: startCollection,
	get: getCollection,
};

export * from './types';
