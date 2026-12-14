import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import type { NusiiProposalsContext, NusiiProposalsEndpointName } from '..';
import { makeNusiiProposalsRequest } from '../client';
import type {
	NusiiProposalsEndpointInputs,
	NusiiProposalsEndpointOutputs,
} from './types';
import {
	NusiiProposalsEndpointInputSchemas as inputSchemas,
	NusiiProposalsEndpointOutputSchemas as outputSchemas,
} from './types';

type Endpoint<
	K extends NusiiProposalsEndpointName & keyof NusiiProposalsEndpointOutputs,
> = CorsairEndpoint<
	NusiiProposalsContext,
	NusiiProposalsEndpointInputs[K],
	NusiiProposalsEndpointOutputs[K]
>;

async function callApi<S extends z.ZodType>(
	ctx: NusiiProposalsContext,
	operation: string,
	responseSchema: S,
	method: 'GET' | 'POST' | 'PUT' | 'DELETE',
	path: string,
	body?: object,
	query?: Record<
		string,
		string | number | boolean | Array<string | number> | undefined
	>,
): Promise<z.output<S>> {
	// The transport decodes provider JSON without a trustworthy static shape;
	// the operation's registered Zod response schema narrows it below.
	const response: unknown = await makeNusiiProposalsRequest<unknown>(
		path,
		ctx.key,
		{
			method,
			body,
			query,
		},
	);
	let parsed: z.output<S>;
	try {
		// Corsair's transport returns unsupported JSON media types as text. Nusii
		// documents JSON:API responses as application/vnd.api+json, so decode that
		// raw body here while keeping provider data unknown until Zod validates it.
		const decodedResponse: unknown =
			typeof response === 'string' ? JSON.parse(response) : response;
		parsed = responseSchema.parse(decodedResponse);
	} catch {
		// Parsing and schema errors can expose provider-controlled response data.
		throw new Error('Nusii API response did not match its documented schema');
	}
	await logEventFromContext(
		ctx,
		`nusiiproposals.${operation}`,
		{},
		'completed',
	);
	return parsed;
}

const idPath = (id: string | number) => encodeURIComponent(String(id));

export const accountMe: Endpoint<'accountMe'> = async (ctx, input) => {
	inputSchemas.accountMe.parse(input);
	return callApi(
		ctx,
		'account.me',
		outputSchemas.accountMe,
		'GET',
		'/account/me',
	);
};

export const clientsList: Endpoint<'clientsList'> = async (ctx, input) => {
	const parsed = inputSchemas.clientsList.parse(input);
	return callApi(
		ctx,
		'clients.list',
		outputSchemas.clientsList,
		'GET',
		'/clients',
		undefined,
		{
			page: parsed.page,
			per: parsed.per,
			query: parsed.query,
			email: parsed.email,
			emails: parsed.emails,
		},
	);
};

export const clientGet: Endpoint<'clientGet'> = async (ctx, input) => {
	const parsed = inputSchemas.clientGet.parse(input);
	return callApi(
		ctx,
		'clients.get',
		outputSchemas.clientGet,
		'GET',
		`/clients/${idPath(parsed.id)}`,
	);
};

export const clientCreate: Endpoint<'clientCreate'> = async (ctx, input) => {
	const parsed = inputSchemas.clientCreate.parse(input);
	return callApi(
		ctx,
		'clients.create',
		outputSchemas.clientCreate,
		'POST',
		'/clients',
		{ client: parsed },
	);
};

export const clientUpdate: Endpoint<'clientUpdate'> = async (ctx, input) => {
	const parsed = inputSchemas.clientUpdate.parse(input);
	return callApi(
		ctx,
		'clients.update',
		outputSchemas.clientUpdate,
		'PUT',
		`/clients/${idPath(parsed.id)}`,
		{
			client: parsed.client,
		},
	);
};

export const clientDelete: Endpoint<'clientDelete'> = async (ctx, input) => {
	const parsed = inputSchemas.clientDelete.parse(input);
	return callApi(
		ctx,
		'clients.delete',
		outputSchemas.clientDelete,
		'DELETE',
		`/clients/${idPath(parsed.id)}`,
	);
};

export const currenciesList: Endpoint<'currenciesList'> = async (
	ctx,
	input,
) => {
	inputSchemas.currenciesList.parse(input);
	return callApi(
		ctx,
		'currencies.list',
		outputSchemas.currenciesList,
		'GET',
		'/currencies',
	);
};

export const localesList: Endpoint<'localesList'> = async (ctx, input) => {
	inputSchemas.localesList.parse(input);
	return callApi(
		ctx,
		'locales.list',
		outputSchemas.localesList,
		'GET',
		'/locales',
	);
};

export const pdfPageSizesList: Endpoint<'pdfPageSizesList'> = async (
	ctx,
	input,
) => {
	inputSchemas.pdfPageSizesList.parse(input);
	return callApi(
		ctx,
		'pdfPageSizes.list',
		outputSchemas.pdfPageSizesList,
		'GET',
		'/pdf_page_sizes',
	);
};

export const proposalsList: Endpoint<'proposalsList'> = async (ctx, input) => {
	const parsed = inputSchemas.proposalsList.parse(input);
	return callApi(
		ctx,
		'proposals.list',
		outputSchemas.proposalsList,
		'GET',
		'/proposals',
		undefined,
		{
			page: parsed.page,
			per: parsed.per,
			status: parsed.status,
			'statuses[]': parsed.statuses,
			query: parsed.query,
			archived: parsed.archived,
			recipient_email: parsed.recipient_email,
			recipient_emails: parsed.recipient_emails,
			created_at_after: parsed.created_at_after,
			created_at_before: parsed.created_at_before,
			sent_at_after: parsed.sent_at_after,
			sent_at_before: parsed.sent_at_before,
			expires_at_after: parsed.expires_at_after,
			expires_at_before: parsed.expires_at_before,
			accepted_at_after: parsed.accepted_at_after,
			accepted_at_before: parsed.accepted_at_before,
			no_activity_client_view_proposal: parsed.no_activity_client_view_proposal,
		},
	);
};

export const proposalGet: Endpoint<'proposalGet'> = async (ctx, input) => {
	const parsed = inputSchemas.proposalGet.parse(input);
	return callApi(
		ctx,
		'proposals.get',
		outputSchemas.proposalGet,
		'GET',
		`/proposals/${idPath(parsed.id)}`,
	);
};

export const proposalCreate: Endpoint<'proposalCreate'> = async (
	ctx,
	input,
) => {
	const parsed = inputSchemas.proposalCreate.parse(input);
	return callApi(
		ctx,
		'proposals.create',
		outputSchemas.proposalCreate,
		'POST',
		'/proposals',
		{
			proposal: parsed,
		},
	);
};

export const proposalUpdate: Endpoint<'proposalUpdate'> = async (
	ctx,
	input,
) => {
	const parsed = inputSchemas.proposalUpdate.parse(input);
	return callApi(
		ctx,
		'proposals.update',
		outputSchemas.proposalUpdate,
		'PUT',
		`/proposals/${idPath(parsed.id)}`,
		parsed.proposal,
	);
};

export const proposalArchive: Endpoint<'proposalArchive'> = async (
	ctx,
	input,
) => {
	const parsed = inputSchemas.proposalArchive.parse(input);
	return callApi(
		ctx,
		'proposals.archive',
		outputSchemas.proposalArchive,
		'PUT',
		`/proposals/${idPath(parsed.id)}/archive`,
	);
};

export const proposalDelete: Endpoint<'proposalDelete'> = async (
	ctx,
	input,
) => {
	const parsed = inputSchemas.proposalDelete.parse(input);
	return callApi(
		ctx,
		'proposals.delete',
		outputSchemas.proposalDelete,
		'DELETE',
		`/proposals/${idPath(parsed.id)}`,
	);
};

export const proposalSend: Endpoint<'proposalSend'> = async (ctx, input) => {
	const parsed = inputSchemas.proposalSend.parse(input);
	const { id, ...body } = parsed;
	return callApi(
		ctx,
		'proposals.send',
		outputSchemas.proposalSend,
		'PUT',
		`/proposals/${idPath(id)}/send_proposal`,
		body,
	);
};

export const taxesList: Endpoint<'taxesList'> = async (ctx, input) => {
	const parsed = inputSchemas.taxesList.parse(input);
	return callApi(
		ctx,
		'taxes.list',
		outputSchemas.taxesList,
		'GET',
		`/proposals/${idPath(parsed.proposal_id)}/taxations`,
	);
};

export const taxCreate: Endpoint<'taxCreate'> = async (ctx, input) => {
	const parsed = inputSchemas.taxCreate.parse(input);
	const { proposal_id, ...body } = parsed;
	return callApi(
		ctx,
		'taxes.create',
		outputSchemas.taxCreate,
		'POST',
		`/proposals/${idPath(proposal_id)}/taxations`,
		body,
	);
};

export const taxUpdate: Endpoint<'taxUpdate'> = async (ctx, input) => {
	const parsed = inputSchemas.taxUpdate.parse(input);
	return callApi(
		ctx,
		'taxes.update',
		outputSchemas.taxUpdate,
		'PUT',
		`/proposals/${idPath(parsed.proposal_id)}/taxations/${idPath(parsed.id)}`,
		parsed.taxation,
	);
};

export const taxDelete: Endpoint<'taxDelete'> = async (ctx, input) => {
	const parsed = inputSchemas.taxDelete.parse(input);
	return callApi(
		ctx,
		'taxes.delete',
		outputSchemas.taxDelete,
		'DELETE',
		`/proposals/${idPath(parsed.proposal_id)}/taxations/${idPath(parsed.id)}`,
	);
};

export const sectionsList: Endpoint<'sectionsList'> = async (ctx, input) => {
	const parsed = inputSchemas.sectionsList.parse(input);
	return callApi(
		ctx,
		'sections.list',
		outputSchemas.sectionsList,
		'GET',
		'/sections',
		undefined,
		{
			page: parsed.page,
			per: parsed.per,
			proposal_id:
				parsed.proposal_id === undefined
					? undefined
					: String(parsed.proposal_id),
			template_id:
				parsed.template_id === undefined
					? undefined
					: String(parsed.template_id),
		},
	);
};

export const sectionGet: Endpoint<'sectionGet'> = async (ctx, input) => {
	const parsed = inputSchemas.sectionGet.parse(input);
	return callApi(
		ctx,
		'sections.get',
		outputSchemas.sectionGet,
		'GET',
		`/sections/${idPath(parsed.id)}`,
	);
};

export const sectionCreate: Endpoint<'sectionCreate'> = async (ctx, input) => {
	const parsed = inputSchemas.sectionCreate.parse(input);
	return callApi(
		ctx,
		'sections.create',
		outputSchemas.sectionCreate,
		'POST',
		'/sections',
		{ section: parsed },
	);
};

export const sectionUpdate: Endpoint<'sectionUpdate'> = async (ctx, input) => {
	const parsed = inputSchemas.sectionUpdate.parse(input);
	return callApi(
		ctx,
		'sections.update',
		outputSchemas.sectionUpdate,
		'PUT',
		`/sections/${idPath(parsed.id)}`,
		{
			section: parsed.section,
		},
	);
};

export const sectionDelete: Endpoint<'sectionDelete'> = async (ctx, input) => {
	const parsed = inputSchemas.sectionDelete.parse(input);
	return callApi(
		ctx,
		'sections.delete',
		outputSchemas.sectionDelete,
		'DELETE',
		`/sections/${idPath(parsed.id)}`,
	);
};

export const lineItemsList: Endpoint<'lineItemsList'> = async (ctx, input) => {
	const parsed = inputSchemas.lineItemsList.parse(input);
	return callApi(
		ctx,
		'lineItems.list',
		outputSchemas.lineItemsList,
		'GET',
		`/sections/${idPath(parsed.section_id)}/line_items`,
	);
};

export const lineItemGet: Endpoint<'lineItemGet'> = async (ctx, input) => {
	const parsed = inputSchemas.lineItemGet.parse(input);
	return callApi(
		ctx,
		'lineItems.get',
		outputSchemas.lineItemGet,
		'GET',
		`/line_items/${idPath(parsed.id)}`,
		undefined,
		{
			section_id:
				parsed.section_id === undefined ? undefined : String(parsed.section_id),
		},
	);
};

export const lineItemCreate: Endpoint<'lineItemCreate'> = async (
	ctx,
	input,
) => {
	const parsed = inputSchemas.lineItemCreate.parse(input);
	const { section_id, ...line_item } = parsed;
	return callApi(
		ctx,
		'lineItems.create',
		outputSchemas.lineItemCreate,
		'POST',
		`/sections/${idPath(section_id)}/line_items`,
		{
			line_item,
		},
	);
};

export const lineItemUpdate: Endpoint<'lineItemUpdate'> = async (
	ctx,
	input,
) => {
	const parsed = inputSchemas.lineItemUpdate.parse(input);
	return callApi(
		ctx,
		'lineItems.update',
		outputSchemas.lineItemUpdate,
		'PUT',
		`/line_items/${idPath(parsed.id)}`,
		{
			line_item: parsed.line_item,
		},
	);
};

export const sectionLineItemUpdate: Endpoint<'sectionLineItemUpdate'> = async (
	ctx,
	input,
) => {
	const parsed = inputSchemas.sectionLineItemUpdate.parse(input);
	return callApi(
		ctx,
		'lineItems.update',
		outputSchemas.sectionLineItemUpdate,
		'PUT',
		`/sections/${idPath(parsed.section_id)}/line_items/${idPath(parsed.id)}`,
		{
			line_item: parsed.line_item,
		},
	);
};

export const lineItemDelete: Endpoint<'lineItemDelete'> = async (
	ctx,
	input,
) => {
	const parsed = inputSchemas.lineItemDelete.parse(input);
	return callApi(
		ctx,
		'lineItems.delete',
		outputSchemas.lineItemDelete,
		'DELETE',
		`/line_items/${idPath(parsed.id)}`,
	);
};

export const templatesList: Endpoint<'templatesList'> = async (ctx, input) => {
	const parsed = inputSchemas.templatesList.parse(input);
	return callApi(
		ctx,
		'templates.list',
		outputSchemas.templatesList,
		'GET',
		'/templates',
		undefined,
		{
			page: parsed.page,
			per: parsed.per,
			public_templates: parsed.public_templates,
		},
	);
};

export const templateGet: Endpoint<'templateGet'> = async (ctx, input) => {
	const parsed = inputSchemas.templateGet.parse(input);
	return callApi(
		ctx,
		'templates.get',
		outputSchemas.templateGet,
		'GET',
		`/templates/${idPath(parsed.id)}`,
	);
};

export const proposalActivitiesList: Endpoint<
	'proposalActivitiesList'
> = async (ctx, input) => {
	const parsed = inputSchemas.proposalActivitiesList.parse(input);
	return callApi(
		ctx,
		'proposalActivities.list',
		outputSchemas.proposalActivitiesList,
		'GET',
		'/proposal_activities',
		undefined,
		{
			page: parsed.page,
			per: parsed.per,
			proposal_id:
				parsed.proposal_id === undefined
					? undefined
					: String(parsed.proposal_id),
			client_id:
				parsed.client_id === undefined ? undefined : String(parsed.client_id),
		},
	);
};

export const proposalActivityGet: Endpoint<'proposalActivityGet'> = async (
	ctx,
	input,
) => {
	const parsed = inputSchemas.proposalActivityGet.parse(input);
	return callApi(
		ctx,
		'proposalActivities.get',
		outputSchemas.proposalActivityGet,
		'GET',
		`/proposal_activities/${idPath(parsed.id)}`,
	);
};

export const usersList: Endpoint<'usersList'> = async (ctx, input) => {
	const parsed = inputSchemas.usersList.parse(input);
	return callApi(
		ctx,
		'users.list',
		outputSchemas.usersList,
		'GET',
		'/users',
		undefined,
		{
			page: parsed.page,
			per: parsed.per,
		},
	);
};

export const themesList: Endpoint<'themesList'> = async (ctx, input) => {
	inputSchemas.themesList.parse(input);
	return callApi(
		ctx,
		'themes.list',
		outputSchemas.themesList,
		'GET',
		'/themes',
	);
};
