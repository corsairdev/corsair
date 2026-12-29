import { lookupAsn } from './asn';
import { lookupFreeIp } from './free';
import { lookupIp } from './ip';

export const Ip = {
	lookup: lookupIp,
};

export const Asn = {
	lookup: lookupAsn,
};

export const Free = {
	lookup: lookupFreeIp,
};

export * from './types';
