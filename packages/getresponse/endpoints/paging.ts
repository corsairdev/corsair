import type {
	GetResponseOperationId,
	GetResponseOperationOutputs,
} from './operation-types';

/**
 * The list routes that send GetResponse's paging headers (`CurrentPage`,
 * `TotalPages`, `TotalCount`) with each page. Core's transport returns the
 * body only, so these go through `makeGetResponsePagedRequest` and their
 * output wraps the documented list as `{ items, currentPage, totalPages,
 * totalCount }`.
 */
export const GETRESPONSE_PAGED_OPERATIONS = [
	'abTests.list',
	'accounts.listIndustries',
	'accounts.listLoginHistory',
	'addresses.list',
	'autoresponders.getStatistics',
	'autoresponders.list',
	'autoresponders.listStatistics',
	'campaigns.list',
	'campaigns.listContacts',
	'carts.list',
	'categories.list',
	'clickTracks.list',
	'contacts.list',
	'contacts.listActivities',
	'customEvents.list',
	'customFields.list',
	'customReports.list',
	'files.list',
	'folders.list',
	'forms.list',
	'fromFields.list',
	'gdprFields.list',
	'images.list',
	'imports.list',
	'landingPages.list',
	'legacyForms.list',
	'legacyLandingPages.list',
	'metaFields.list',
	'newsletters.getStatistics',
	'newsletters.list',
	'newsletters.listStatistics',
	'orders.list',
	'popups.list',
	'predefinedFields.list',
	'productVariants.list',
	'products.list',
	'rssNewsletters.getStatistics',
	'rssNewsletters.list',
	'rssNewsletters.listStatistics',
	'searchContacts.list',
	'searchContacts.listContacts',
	'shops.list',
	'sms.list',
	'smsAutomations.list',
	'splitTests.list',
	'suppressions.list',
	'tags.list',
	'taxes.list',
	'transactionalEmailTemplates.list',
	'transactionalEmails.list',
	'webinars.list',
	'websites.list',
	'workflows.list',
] as const satisfies readonly GetResponseOperationId[];

export type GetResponsePagedOperationId =
	(typeof GETRESPONSE_PAGED_OPERATIONS)[number];

const PAGED: ReadonlySet<string> = new Set(GETRESPONSE_PAGED_OPERATIONS);

export function isGetResponsePagedOperation(
	id: string,
): id is GetResponsePagedOperationId {
	return PAGED.has(id);
}

/** GetResponse's paging headers on one page of a list. */
export type GetResponsePage = {
	/** The page this is (`CurrentPage`). */
	currentPage?: number;
	/** How many pages the list has at this `perPage` (`TotalPages`). */
	totalPages?: number;
	/** How many items the list holds in all (`TotalCount`). */
	totalCount?: number;
};

/** One page of a header-paged list. */
export type GetResponseListPage<T> = {
	/** This page of the list. */
	items: T;
} & GetResponsePage;

/** Every operation's output, with the header-paged lists wrapped. */
export type GetResponseOutputs = {
	[Id in GetResponseOperationId]: Id extends GetResponsePagedOperationId
		? GetResponseListPage<GetResponseOperationOutputs[Id]>
		: GetResponseOperationOutputs[Id];
};
