import { getQuota } from './account';
import { get as getAsn } from './asn';
import { getRanges, listHosted } from './domains';
import {
	batch,
	getResidentialProxy,
	lookup,
	lookupCore,
	lookupLite,
} from './ip';

export const Ip = {
	lookup,
	lookupLite,
	lookupCore,
	batch,
	getResidentialProxy,
};

export const Asn = {
	get: getAsn,
};

export const Domains = {
	listHosted,
	getRanges,
};

export const Account = {
	getQuota,
};

export * from './types';
