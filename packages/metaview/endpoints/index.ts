import { definitions } from './types';

export { definitions } from './types';

export const metaviewEndpoints = {
	workspace: { getContext: definitions['workspace.getContext'].endpoint },
	fields: {
		list: definitions['fields.list'].endpoint,
		listValues: definitions['fields.listValues'].endpoint,
	},
	conversations: {
		search: definitions['conversations.search'].endpoint,
		group: definitions['conversations.group'].endpoint,
		chart: definitions['conversations.chart'].endpoint,
	},
	reports: { create: definitions['reports.create'].endpoint },
	noteTemplates: {
		listGroups: definitions['noteTemplates.listGroups'].endpoint,
	},
	applicationReviews: { list: definitions['applicationReviews.list'].endpoint },
	sourcing: {
		listSearches: definitions['sourcing.listSearches'].endpoint,
		getSearch: definitions['sourcing.getSearch'].endpoint,
		getMessages: definitions['sourcing.getMessages'].endpoint,
	},
} as const;
