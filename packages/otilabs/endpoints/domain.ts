import { logEventFromContext } from 'corsair/core';
import { checkInput, makeOtiLabsRequest } from '../client';
import type { OtiLabsEndpoints } from '../index';
import {
	OtiLabsEndpointInputSchemas as Inputs,
	OtiLabsEndpointOutputSchemas as Outputs,
} from './types';

// The domain stays out of the event payloads: it can be part of an
// investigation.

/** `GET /lookup/{domain}`: all five parts in one call. */
export const lookup: OtiLabsEndpoints['domainLookup'] = async (ctx, input) => {
	const { domain, wait } = checkInput(
		'domain.lookup',
		Inputs.domainLookup,
		input,
	);
	const response = await makeOtiLabsRequest(
		`lookup/${domain}`,
		ctx.key,
		Outputs.domainLookup,
		wait ? { wait: 1 } : undefined,
	);
	await logEventFromContext(ctx, 'otilabs.domain.lookup', {}, 'completed');
	return response;
};

/** `GET /domain/{domain}/whois` */
export const whois: OtiLabsEndpoints['domainWhois'] = async (ctx, input) => {
	const { domain } = checkInput('domain.whois', Inputs.domainWhois, input);
	const response = await makeOtiLabsRequest(
		`domain/${domain}/whois`,
		ctx.key,
		Outputs.domainWhois,
	);
	await logEventFromContext(ctx, 'otilabs.domain.whois', {}, 'completed');
	return response;
};

/** `GET /domain/{domain}/dns` */
export const dns: OtiLabsEndpoints['domainDns'] = async (ctx, input) => {
	const { domain } = checkInput('domain.dns', Inputs.domainDns, input);
	const response = await makeOtiLabsRequest(
		`domain/${domain}/dns`,
		ctx.key,
		Outputs.domainDns,
	);
	await logEventFromContext(ctx, 'otilabs.domain.dns', {}, 'completed');
	return response;
};

/** `GET /domain/{domain}/ssl` */
export const ssl: OtiLabsEndpoints['domainSsl'] = async (ctx, input) => {
	const { domain } = checkInput('domain.ssl', Inputs.domainSsl, input);
	const response = await makeOtiLabsRequest(
		`domain/${domain}/ssl`,
		ctx.key,
		Outputs.domainSsl,
	);
	await logEventFromContext(ctx, 'otilabs.domain.ssl', {}, 'completed');
	return response;
};

/** `GET /domain/{domain}/subdomains` */
export const subdomains: OtiLabsEndpoints['domainSubdomains'] = async (
	ctx,
	input,
) => {
	const { domain, wait } = checkInput(
		'domain.subdomains',
		Inputs.domainSubdomains,
		input,
	);
	const response = await makeOtiLabsRequest(
		`domain/${domain}/subdomains`,
		ctx.key,
		Outputs.domainSubdomains,
		wait ? { wait: 1 } : undefined,
	);
	await logEventFromContext(ctx, 'otilabs.domain.subdomains', {}, 'completed');
	return response;
};

/** `GET /domain/{domain}/email-security` */
export const emailSecurity: OtiLabsEndpoints['domainEmailSecurity'] = async (
	ctx,
	input,
) => {
	const { domain } = checkInput(
		'domain.emailSecurity',
		Inputs.domainEmailSecurity,
		input,
	);
	const response = await makeOtiLabsRequest(
		`domain/${domain}/email-security`,
		ctx.key,
		Outputs.domainEmailSecurity,
	);
	await logEventFromContext(
		ctx,
		'otilabs.domain.emailSecurity',
		{},
		'completed',
	);
	return response;
};
