import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { postCorsairPeople, recordsUsed } from '../client';
import type { CorsairPeopleContext } from '../index';
import type {
	CorsairPeopleEndpointInputs,
	CorsairPeopleEndpointOutputs,
} from './types';
import {
	Company,
	companiesEnrichInput,
	companiesListEmployeesInput,
	Person,
	peopleEnrichInput,
	peopleFindByEmailInput,
	peopleFindWorkEmailInput,
} from './types';

type Endpoint<Id extends keyof CorsairPeopleEndpointOutputs> = CorsairEndpoint<
	CorsairPeopleContext,
	CorsairPeopleEndpointInputs[Id],
	CorsairPeopleEndpointOutputs[Id]
>;

/** A found record, or null: the provider answers `found: false` (and no record) when it has none. */
function found<T>(
	data: Record<string, unknown>,
	field: string,
	schema: { parse: (v: unknown) => T },
): T | null {
	return data.found === true && data[field] != null
		? schema.parse(data[field])
		: null;
}

const usage = (data: unknown) => ({ records: recordsUsed(data) });

// Inputs and results are logged without their values: a LinkedIn URL or an email address is personal data.
const log = (ctx: CorsairPeopleContext, id: string) =>
	logEventFromContext(ctx, `corsairpeople.${id}`, {}, 'completed');

export const people_enrich: Endpoint<'people.enrich'> = async (ctx, input) => {
	const args = peopleEnrichInput.parse(input);
	const data = await postCorsairPeople(ctx.key, '/v2/enrichment/person', {
		person_linkedin_url: args.linkedin_url,
	});
	const person = found(data, 'person', Person);
	await log(ctx, 'people.enrich');
	return { found: person !== null, person, usage: usage(data) };
};

export const people_findByEmail: Endpoint<'people.findByEmail'> = async (
	ctx,
	input,
) => {
	const args = peopleFindByEmailInput.parse(input);
	const data = await postCorsairPeople(
		ctx.key,
		'/v2/enrichment/email-to-person',
		{
			email: args.email,
		},
	);
	const person = found(data, 'person', Person);
	await log(ctx, 'people.findByEmail');
	return { found: person !== null, person, usage: usage(data) };
};

export const people_findWorkEmail: Endpoint<'people.findWorkEmail'> = async (
	ctx,
	input,
) => {
	const args = peopleFindWorkEmailInput.parse(input);
	const data = await postCorsairPeople(ctx.key, '/v2/enrichment/email', {
		person_linkedin_url: args.linkedin_url,
	});
	const email =
		data.found === true && typeof data.email === 'string' ? data.email : null;
	// Mail-server records are the provider's detail, not the person's: left out.
	const all = Array.isArray(data.all_emails) ? data.all_emails : [];
	const all_emails = all.flatMap((entry) => {
		if (typeof entry !== 'object' || entry === null) return [];
		const {
			email: address,
			company_linkedin_url,
			email_domain,
		} = entry as Record<string, unknown>;
		return typeof address === 'string'
			? [
					{
						email: address,
						company_linkedin_url:
							typeof company_linkedin_url === 'string'
								? company_linkedin_url
								: null,
						email_domain:
							typeof email_domain === 'string' ? email_domain : null,
					},
				]
			: [];
	});
	await log(ctx, 'people.findWorkEmail');
	return { found: email !== null, email, all_emails, usage: usage(data) };
};

export const companies_enrich: Endpoint<'companies.enrich'> = async (
	ctx,
	input,
) => {
	const args = companiesEnrichInput.parse(input);
	const data = await postCorsairPeople(ctx.key, '/v2/enrichment/company', {
		company_linkedin_url: args.linkedin_url,
	});
	const parsed = found(data, 'company', Company);
	const company = parsed
		? (({ mx: _mx, ...rest }) => rest)(parsed as Record<string, unknown>)
		: null;
	await log(ctx, 'companies.enrich');
	return {
		found: company !== null,
		company: company as Company | null,
		usage: usage(data),
	};
};

export const companies_listEmployees: Endpoint<
	'companies.listEmployees'
> = async (ctx, input) => {
	const args = companiesListEmployeesInput.parse(input);
	const data = await postCorsairPeople(ctx.key, '/v2/search/employee-finder', {
		company_linkedin_url: args.company_linkedin_url,
		...(args.job_level ? { job_level: args.job_level } : {}),
		...(args.job_function ? { job_function: args.job_function } : {}),
		...(args.country_code ? { country_code: args.country_code } : {}),
		max_results: args.max_results,
		page: args.page,
	});
	const results = Array.isArray(data.results)
		? data.results.map((row) => Person.parse(row))
		: [];
	await log(ctx, 'companies.listEmployees');
	return {
		page: typeof data.page === 'number' ? data.page : args.page,
		total_pages: typeof data.total_pages === 'number' ? data.total_pages : null,
		results,
		usage: usage(data),
	};
};
