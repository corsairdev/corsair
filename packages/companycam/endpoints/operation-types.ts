// Generated from CompanyCam's OpenAPI spec (https://developers.companycam.com/openapi/public_api_v1.yaml,
// fetched 2026-12-11); companycam-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type CompanyCamJsonValue =
	| null
	| boolean
	| number
	| string
	| CompanyCamJsonValue[]
	| { [key: string]: CompanyCamJsonValue | undefined };

export const COMPANYCAM_OPERATION_IDS = [
	'accessTokens.verify',
	'boardProjects.move',
	'boards.create',
	'boards.get',
	'boards.list',
	'checklistTemplates.create',
	'checklistTemplates.delete',
	'checklistTemplates.get',
	'checklistTemplates.list',
	'checklistTemplates.update',
	'companies.get',
	'companies.getCurrent',
	'conditionalChecklists.list',
	'customFieldDefinitions.create',
	'customFieldDefinitions.delete',
	'customFieldDefinitions.list',
	'customFieldDefinitions.update',
	'customerContacts.create',
	'customerContacts.delete',
	'customerContacts.list',
	'customerContacts.update',
	'customers.create',
	'customers.delete',
	'customers.get',
	'customers.list',
	'customers.update',
	'documentFolders.delete',
	'documentFolders.get',
	'documentFolders.list',
	'documentFolders.update',
	'documents.get',
	'documents.getContent',
	'documents.list',
	'documents.restore',
	'documents.update',
	'groupProjects.create',
	'groupProjects.delete',
	'groupProjects.list',
	'groups.create',
	'groups.delete',
	'groups.get',
	'groups.list',
	'groups.update',
	'integrations.list',
	'invoiceLineItems.create',
	'invoiceLineItems.delete',
	'invoiceLineItems.get',
	'invoiceLineItems.list',
	'invoiceLineItems.update',
	'invoices.create',
	'invoices.delete',
	'invoices.get',
	'invoices.list',
	'invoices.markPaid',
	'invoices.open',
	'invoices.send',
	'invoices.update',
	'invoices.void',
	'labels.list',
	'legacyChecklistTemplates.get',
	'legacyChecklistTemplates.list',
	'legacyChecklists.list',
	'pages.delete',
	'pages.get',
	'pages.list',
	'pages.update',
	'phaseProjects.list',
	'photoComments.create',
	'photoComments.list',
	'photoDescriptions.create',
	'photoTags.create',
	'photoTags.list',
	'photos.delete',
	'photos.get',
	'photos.list',
	'photos.restore',
	'photos.update',
	'priceBookItems.create',
	'priceBookItems.delete',
	'priceBookItems.get',
	'priceBookItems.list',
	'priceBookItems.update',
	'projectAssignedUsers.delete',
	'projectAssignedUsers.list',
	'projectAssignedUsers.update',
	'projectChecklists.attachMedia',
	'projectChecklists.create',
	'projectChecklists.createFromTemplate',
	'projectChecklists.delete',
	'projectChecklists.detachMedia',
	'projectChecklists.get',
	'projectChecklists.list',
	'projectChecklists.reorderMedia',
	'projectChecklists.update',
	'projectChecklists.updateAssignees',
	'projectChecklists.updateDetails',
	'projectChecklists.updateFieldAssignees',
	'projectChecklists.updateStructure',
	'projectCollaborators.list',
	'projectComments.create',
	'projectComments.list',
	'projectCustomFields.delete',
	'projectCustomFields.list',
	'projectCustomFields.update',
	'projectCustomer.delete',
	'projectCustomer.get',
	'projectCustomer.update',
	'projectDocumentFolders.create',
	'projectDocuments.create',
	'projectDocuments.list',
	'projectGroups.create',
	'projectGroups.delete',
	'projectGroups.get',
	'projectGroups.list',
	'projectGroups.update',
	'projectInvitations.create',
	'projectInvitations.list',
	'projectLabels.create',
	'projectLabels.delete',
	'projectLabels.list',
	'projectLegacyChecklists.get',
	'projectLegacyChecklists.list',
	'projectPages.create',
	'projectPages.list',
	'projectPhotoTags.list',
	'projectPhotos.create',
	'projectPhotos.list',
	'projectPhotos.upload',
	'projectProjectTasks.create',
	'projectProjectTasks.delete',
	'projectProjectTasks.get',
	'projectProjectTasks.list',
	'projectProjectTasks.update',
	'projectProjectTemplate.get',
	'projectProjectTemplate.update',
	'projectTemplates.create',
	'projectTemplates.get',
	'projectTemplates.list',
	'projectTemplates.update',
	'projectVideos.list',
	'projects.archive',
	'projects.create',
	'projects.delete',
	'projects.get',
	'projects.list',
	'projects.restore',
	'projects.search',
	'projects.unarchive',
	'projects.update',
	'projects.updateDescription',
	'proposalLineItems.create',
	'proposalLineItems.delete',
	'proposalLineItems.get',
	'proposalLineItems.list',
	'proposalLineItems.saveToPriceBook',
	'proposalLineItems.update',
	'proposalPhotos.create',
	'proposalPhotos.delete',
	'proposalPhotos.list',
	'proposals.create',
	'proposals.delete',
	'proposals.duplicate',
	'proposals.get',
	'proposals.list',
	'proposals.send',
	'proposals.update',
	'tags.create',
	'tags.delete',
	'tags.get',
	'tags.list',
	'tags.update',
	'timeEntries.get',
	'timeEntries.list',
	'timeEntries.summarize',
	'uploads.send',
	'users.create',
	'users.delete',
	'users.get',
	'users.getCurrent',
	'users.list',
	'users.reactivate',
	'users.update',
	'videos.get',
	'videos.list',
	'webhookDeliveries.get',
	'webhookDeliveries.list',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.list',
	'webhooks.update',
	'workTypes.list',
] as const;

export type CompanyCamOperationId = (typeof COMPANYCAM_OPERATION_IDS)[number];

export type CompanyCamProjectIntegration = {
	type?: string | null;
	status?: string | null;
	last_error?: string | null;
};

export type CompanyCamOperationInputs = {
	'accessTokens.verify': Record<string, never>;
	'boardProjects.move': {
		board_id: number;
		id: number;
		phase_id: string;
	};
	'boards.create': {
		board: {
			name: string;
			phases: Array<{
				name: string;
				color: string;
				position: string;
			}>;
		};
	};
	'boards.get': {
		id: number;
		projects_per_phase?: number | string;
	};
	'boards.list': Record<string, never>;
	'checklistTemplates.create': {
		title: string;
		description: string;
	};
	'checklistTemplates.delete': {
		id: string;
	};
	'checklistTemplates.get': {
		id: string;
	};
	'checklistTemplates.list': Record<string, never>;
	'checklistTemplates.update': {
		id: string;
		fields: Array<{
			id: string;
			position: number;
		}>;
	};
	'companies.get': {
		id: number;
	};
	'companies.getCurrent': Record<string, never>;
	'conditionalChecklists.list': {
		after?: string;
		/** Maximum number of records per page. Defaults to 50; values above 100 are clamped to 100. */
		limit?: number;
		updated_since?: string;
	};
	'customFieldDefinitions.create': {
		custom_field_definition: {
			name: string;
			type: string;
			options?: Array<string>;
			currency?: string;
		};
	};
	'customFieldDefinitions.delete': {
		id: number;
	};
	'customFieldDefinitions.list': {
		after?: string;
		/** Maximum number of records per page. Defaults to 50; values above 100 are clamped to 100. */
		limit?: number;
	};
	'customFieldDefinitions.update': {
		id: number;
		custom_field_definition: {
			name?: string;
			options?: Array<string>;
			currency?: string | null;
		};
	};
	'customerContacts.create': {
		customer_id: number;
		contact: {
			name?: string;
			email?: string;
			phone_number?: string;
			role?: string;
			notes?: string;
			first_name?: string;
			last_name?: string;
		};
	};
	'customerContacts.delete': {
		customer_id: number;
		id: number;
	};
	'customerContacts.list': {
		customer_id: number;
	};
	'customerContacts.update': {
		customer_id: number;
		id: number;
		contact: {
			first_name: string;
			last_name: string;
		};
	};
	'customers.create': {
		customer: {
			name: string;
			email?: string;
			phone_number?: string;
			is_company?: string;
			notes?: string;
			address?: {
				street_address_1: string;
				city: string;
				state: string;
			};
			contacts?: Array<{
				name: string;
				email?: string;
			}>;
		};
	};
	'customers.delete': {
		id: number;
	};
	'customers.get': {
		id: number;
	};
	'customers.list': {
		q?: string;
	};
	'customers.update': {
		id: number;
		customer: {
			name?: string;
			notes?: string;
			address?: {
				city?: string;
				postal_code?: string;
			};
		};
	};
	'documentFolders.delete': {
		id: number;
	};
	'documentFolders.get': {
		id: number;
	};
	'documentFolders.list': {
		project_id?: number;
	};
	'documentFolders.update': {
		id: number;
		document_folder: {
			name: string;
		};
	};
	'documents.get': {
		id: number;
	};
	'documents.getContent': {
		id: number;
		/** Maximum number of characters to return. Defaults to 50000, which is also the maximum. */
		limit?: number;
		/** Number of characters to skip from the start of the extracted text. */
		offset?: number;
	};
	'documents.list': Record<string, never>;
	'documents.restore': {
		id: number;
	};
	'documents.update': {
		id: number;
		document: {
			access_limited: string;
		};
	};
	'groupProjects.create': {
		project_group_id: number;
		project_id: string;
	};
	'groupProjects.delete': {
		id: number;
		project_group_id: number;
	};
	'groupProjects.list': {
		project_group_id: number;
	};
	'groups.create': {
		group: {
			name: string;
			users?: Array<string>;
		};
	};
	'groups.delete': {
		id: number;
	};
	'groups.get': {
		id: number;
	};
	'groups.list': {
		/** Maximum number of records per page. Defaults to 50; values above 100 are clamped to 100. */
		limit?: number;
	};
	'groups.update': {
		id: number;
		group: {
			name?: string;
			users?: Array<string>;
		};
	};
	'integrations.list': {
		after?: string;
		/** Maximum number of records per page. Defaults to 50; values above 100 are clamped to 100. */
		limit?: number;
	};
	'invoiceLineItems.create': {
		invoice_id: number;
		line_item: {
			name?: string;
			quantity: string;
			unit_cost_in_cents?: string;
			description?: string;
			unit_type?: string;
			price_book_item_id?: string;
			tax_exempt?: string;
			markup?: string;
			position?: string;
		};
	};
	'invoiceLineItems.delete': {
		id: number;
		invoice_id: number;
	};
	'invoiceLineItems.get': {
		id: number;
		invoice_id: number;
	};
	'invoiceLineItems.list': {
		invoice_id: number;
	};
	'invoiceLineItems.update': {
		id: number;
		invoice_id: number;
		line_item: {
			quantity: string;
			unit_cost_in_cents?: string;
			position?: string;
		};
	};
	'invoices.create': {
		invoice: {
			project_id: string;
			memo?: string;
			customer_message?: string;
			contact_name?: string;
			contact_email?: string;
			proposal_id?: string;
			invoice_type?: string;
			allocation_in_cents?: string;
			identifier?: string;
			tax_percentage?: string;
			contact_phone_number?: string;
			contact_address_line_1?: string;
			contact_address_line_2?: string;
			contact_city?: string;
			contact_state?: string;
			contact_postal_code?: string;
			issue_date?: string;
			due_date?: string;
			pass_processing_fee_to_client?: string;
			is_payment_ach_enabled?: string;
			is_payment_card_enabled?: string;
			is_payment_offline_enabled?: string;
		};
	};
	'invoices.delete': {
		id: number;
	};
	'invoices.get': {
		id: number;
	};
	'invoices.list': {
		after?: string;
		/** Maximum number of records per page. Defaults to 50; values above 100 are clamped to 100. */
		limit?: number;
		project_id?: number;
		updated_since?: string;
	};
	'invoices.markPaid': {
		invoice_id: number;
	};
	'invoices.open': {
		invoice_id: number;
	};
	'invoices.send': {
		invoice_id: number;
		document_send: {
			recipients: Array<string>;
			subject: string;
		};
	};
	'invoices.update': {
		id: number;
		invoice: {
			contact_name?: string;
			contact_email?: string;
			tax_percentage?: string;
			memo?: string;
			customer_message?: string;
			allocation_in_cents?: string;
			issue_date?: string;
			due_date?: string;
			pass_processing_fee_to_client?: string;
			is_payment_offline_enabled?: string;
			identifier?: string;
			contact_phone_number?: string;
			contact_address_line_1?: string;
			contact_address_line_2?: string;
			contact_city?: string;
			contact_state?: string;
			contact_postal_code?: string;
			is_payment_ach_enabled?: string;
			is_payment_card_enabled?: string;
		};
	};
	'invoices.void': {
		invoice_id: number;
	};
	'labels.list': Record<string, never>;
	'legacyChecklistTemplates.get': {
		id: number;
	};
	'legacyChecklistTemplates.list': Record<string, never>;
	'legacyChecklists.list': {
		updated_since?: string;
	};
	'pages.delete': {
		id: number;
	};
	'pages.get': {
		id: number;
		include?: string;
	};
	'pages.list': {
		after?: string;
		draft?: string;
		include?: string;
		/** Maximum number of records per page. Defaults to 50; values above 100 are clamped to 100. */
		limit?: number;
		project_id?: number;
		type?: string;
	};
	'pages.update': {
		id: number;
		title?: string;
		draft?: boolean;
		tiptap_content?: {
			type: string;
			content: Array<{
				type: string;
				attrs: {
					sectionType: string;
				};
				content: Array<{
					type: string;
					attrs?: {
						level: number;
					} | null;
					content: Array<{
						type: string;
						text?: string | null;
						attrs?: {
							photoId: string;
						} | null;
					}>;
				}>;
			}>;
		};
		folder_id?: number | null;
	};
	'phaseProjects.list': {
		board_id: number;
		phase_id: number;
	};
	'photoComments.create': {
		photo_id: number;
		comment: {
			content: string;
			metadata?: {
				/** Who to tag, as in the v2 comment create. `metadata.mentions` is accepted as another name for `users`; send either, neither is required. */
				users?: Array<{
					/** Where the name starts in `content`, in UTF-16 code units. */
					start: number;
					/** How long the name is in `content`, in UTF-16 code units. */
					len: number;
					/** Defaults to `User`. */
					type?: 'User' | 'Group';
					/** The user or group id. */
					value: number;
				}>;
				/** Who to tag, as in the v2 comment create. `metadata.mentions` is accepted as another name for `users`; send either, neither is required. */
				mentions?: Array<{
					/** Where the name starts in `content`, in UTF-16 code units. */
					start: number;
					/** How long the name is in `content`, in UTF-16 code units. */
					len: number;
					/** Defaults to `User`. */
					type?: 'User' | 'Group';
					/** The user or group id. */
					value: number;
				}>;
			};
		};
	};
	'photoComments.list': {
		photo_id: number;
	};
	'photoDescriptions.create': {
		photo_id: number;
		description: {
			content: string;
		};
	};
	'photoTags.create': {
		photo_id: number;
		tags: Array<string>;
	};
	'photoTags.list': {
		photo_id: number;
	};
	'photos.delete': {
		id: number;
	};
	'photos.get': {
		id: number;
		include?: string;
	};
	'photos.list': {
		after?: string;
		before?: string;
		end_date?: string;
		group_ids?: Array<string>;
		include?: string;
		include_total?: string;
		/** Maximum number of records per page. Defaults to 50; values above 100 are clamped to 100. */
		limit?: number;
		project_ids?: Array<string>;
		start_date?: string | number;
		tag_ids?: Array<string>;
		user_ids?: Array<string>;
	};
	'photos.restore': {
		id: number;
		include?: string;
	};
	'photos.update': {
		id: number;
		photo: {
			internal: string;
		};
	};
	'priceBookItems.create': {
		price_book_item: {
			name: string;
			description?: string;
			unit_cost_in_cents: string;
			markup: string;
			unit_type?: string;
			tax_exempt?: string;
		};
	};
	'priceBookItems.delete': {
		id: number;
	};
	'priceBookItems.get': {
		id: number;
	};
	'priceBookItems.list': {
		q?: string;
	};
	'priceBookItems.update': {
		id: number;
		price_book_item: {
			name: string;
			unit_cost_in_cents: string;
			markup: string;
		};
	};
	'projectAssignedUsers.delete': {
		id: number;
		project_id: number;
	};
	'projectAssignedUsers.list': {
		after?: string;
		/** Maximum number of records per page. Defaults to 50; values above 100 are clamped to 100. */
		limit?: number;
		project_id: number;
	};
	'projectAssignedUsers.update': {
		id: number;
		project_id: number;
	};
	'projectChecklists.attachMedia': {
		conditional_checklist_id: string;
		id: string;
		project_id: number;
		media: Array<{
			id: string | number;
			type: string;
		}>;
	};
	'projectChecklists.create': {
		project_id: number;
		view?: string;
		title: string;
		description?: string;
		/** Optional user IDs to assign when the checklist is created. Each assignee is notified and added to the project. IDs outside the current company are ignored. */
		assignee_ids?: Array<string>;
	};
	'projectChecklists.createFromTemplate': {
		project_id: number;
		checklist_template_id: string;
		/** Optional user IDs to assign when the checklist is created. Each assignee is notified and added to the project. IDs outside the current company are ignored. */
		assignee_ids?: Array<string>;
	};
	'projectChecklists.delete': {
		id: string;
		project_id: number;
	};
	'projectChecklists.detachMedia': {
		conditional_checklist_id: string;
		id: string;
		media_id: number | string;
		media_type: string;
		project_id: number;
	};
	'projectChecklists.get': {
		id: string;
		project_id: number;
		view?: string;
	};
	'projectChecklists.list': {
		project_id: number;
	};
	'projectChecklists.reorderMedia': {
		conditional_checklist_id: string;
		id: string;
		project_id: number;
		media: Array<{
			id: string | number;
			type: string;
		}>;
	};
	'projectChecklists.update': {
		id: string;
		project_id: number;
		view?: string;
		/** Batch of existing fields to update. Each entry needs `id` plus `field_response` and/or `completed`. Optional `expected_updated_at` (ISO 8601 from a prior read's `updated_at`) refuses a stale overwrite with 409; unparseable values return 400. Omission keeps last-write-wins. Setting `completed` to… */
		fields: Array<{
			id: string;
			field_response?: {
				value: string | boolean | Array<number> | number;
			};
			completed?: boolean | null;
			expected_updated_at?: string;
		}>;
	};
	'projectChecklists.updateAssignees': {
		id: string;
		project_id: number;
		view?: string;
		/** User IDs to assign. Each new assignee is notified and added to the project. Does not remove existing assignees. IDs outside the current company are ignored. IDs also listed in remove_assignee_ids are ignored. */
		add_assignee_ids?: Array<string>;
		/** User IDs to unassign. Only removes the listed users. IDs outside the current company are ignored. IDs also listed in add_assignee_ids are ignored. */
		remove_assignee_ids?: Array<string>;
	};
	'projectChecklists.updateDetails': {
		id: string;
		project_id: number;
		view?: string;
		/** Instance title. Required to be non-blank when sent. Max 255 characters. */
		title?: string;
		/** Instance description. Send null to clear. Omit the key to leave unchanged. */
		description?: string | null;
	};
	'projectChecklists.updateFieldAssignees': {
		conditional_checklist_id: string;
		id: string;
		project_id: number;
		view?: string;
		/** User IDs to assign to this field or section. Each new assignee is notified and added to the project. Does not remove existing assignees. IDs outside the current company are ignored. IDs also listed in remove_assignee_ids are ignored. */
		add_assignee_ids?: Array<string>;
		/** User IDs to unassign from this field or section. Only removes the listed users. IDs outside the current company are ignored. IDs also listed in add_assignee_ids are ignored. */
		remove_assignee_ids?: Array<string>;
	};
	'projectChecklists.updateStructure': {
		id: string;
		project_id: number;
		fields: Array<{
			id?: string;
			field_type?: string;
			title?: string;
			parent_field_id?: string | null;
			required?: boolean;
			position?: number;
			_destroy?: boolean;
		}>;
	};
	'projectCollaborators.list': {
		project_id: number;
	};
	'projectComments.create': {
		project_id: number;
		comment: {
			content: string;
			metadata?: {
				/** Who to tag, as in the v2 comment create. `metadata.mentions` is accepted as another name for `users`; send either, neither is required. */
				users?: Array<{
					/** Where the name starts in `content`, in UTF-16 code units. */
					start: number;
					/** How long the name is in `content`, in UTF-16 code units. */
					len: number;
					/** Defaults to `User`. */
					type?: 'User' | 'Group';
					/** The user or group id. */
					value: number;
				}>;
				/** Who to tag, as in the v2 comment create. `metadata.mentions` is accepted as another name for `users`; send either, neither is required. */
				mentions?: Array<{
					/** Where the name starts in `content`, in UTF-16 code units. */
					start: number;
					/** How long the name is in `content`, in UTF-16 code units. */
					len: number;
					/** Defaults to `User`. */
					type?: 'User' | 'Group';
					/** The user or group id. */
					value: number;
				}>;
			};
		};
	};
	'projectComments.list': {
		project_id: number;
	};
	'projectCustomFields.delete': {
		key: string;
		project_id: number;
	};
	'projectCustomFields.list': {
		after?: string;
		/** Maximum number of records per page. Defaults to 50; values above 100 are clamped to 100. */
		limit?: number;
		project_id: number;
	};
	'projectCustomFields.update': {
		key: string;
		project_id: number;
		custom_field: {
			/** Cast to the field's `type`. Send a `currency` amount as whole minor units, matching the field's `currency` code. Null, or an empty string, clears the field, the same as a DELETE. Omitting the key is rejected rather than read as a clear. */
			value: (string | number | boolean) | null;
		};
	};
	'projectCustomer.delete': {
		project_id: number;
	};
	'projectCustomer.get': {
		project_id: number;
	};
	'projectCustomer.update': {
		project_id: number;
		customer_id: string;
	};
	'projectDocumentFolders.create': {
		project_id: number;
		document_folder: {
			name: string;
		};
	};
	'projectDocuments.create': {
		project_id: number;
		document: {
			name: string;
			attachment: string;
			folder_id?: string;
			access_limited?: CompanyCamJsonValue | null;
		};
	};
	'projectDocuments.list': {
		project_id: number;
	};
	'projectGroups.create': {
		project_group: {
			name: string;
			description?: string;
		};
	};
	'projectGroups.delete': {
		id: number;
	};
	'projectGroups.get': {
		id: number;
	};
	'projectGroups.list': {
		/** Pass meta.next_cursor from the previous page to continue. */
		after?: string;
		/** Pass meta.prev_cursor to retrieve the previous page. */
		before?: string;
		/** Maximum number of records per page. Defaults to 50; values above 100 are clamped to 100. */
		limit?: number;
	};
	'projectGroups.update': {
		id: number;
		project_group: {
			name?: string;
			description?: string;
		};
	};
	'projectInvitations.create': {
		project_id: number;
		invitation?: {
			can_view_content: string;
			can_add_content: string;
		};
	};
	'projectInvitations.list': {
		project_id: number;
	};
	'projectLabels.create': {
		project_id: number;
		project: {
			labels: Array<string>;
		};
	};
	'projectLabels.delete': {
		id: number;
		project_id: number;
	};
	'projectLabels.list': {
		project_id: number;
	};
	'projectLegacyChecklists.get': {
		id: number;
		project_id: number;
	};
	'projectLegacyChecklists.list': {
		project_id: number;
	};
	'projectPages.create': {
		project_id: number;
		title: string;
		tiptap_content?: {
			type: string;
			content: Array<{
				type: string;
				attrs: {
					sectionType: string;
				};
				content: Array<{
					type: string;
					attrs?: {
						level: number;
					} | null;
					content: Array<{
						type: string;
						text?: string | null;
						attrs?: {
							photoId: string;
						} | null;
					}>;
				}>;
			}>;
		};
		draft?: boolean;
		folder_id?: number | null;
	};
	'projectPages.list': {
		after?: string;
		draft?: string;
		/** Maximum number of records per page. Defaults to 50; values above 100 are clamped to 100. */
		limit?: number;
		project_id: number;
		type?: string;
	};
	'projectPhotoTags.list': {
		project_id: number;
	};
	'projectPhotos.create': {
		/** Optional. Email of an active user in the token's company to attribute the photo to instead of the token owner. Only tokens owned by an admin may send it (403 otherwise); an unknown, deactivated, or other-company email returns 422. */
		actingUserEmail?: string;
		project_id: number;
		photo: {
			uri?: string;
			captured_at?: string;
			coordinates?: {
				lat: string;
				lon: string;
			};
			tags?: Array<string>;
			description?: string;
			upload_id?: string;
		};
	};
	'projectPhotos.list': {
		after?: string;
		before?: string;
		end_date?: string;
		group_ids?: Array<string>;
		include_total?: string;
		/** Maximum number of records per page. Defaults to 50; values above 100 are clamped to 100. */
		limit?: number;
		project_id: number;
		start_date?: string | number;
		tag_ids?: Array<string>;
		user_ids?: Array<string>;
	};
	'projectPhotos.upload': {
		/** Optional. Email of an active user in the token's company to attribute the photo to instead of the token owner. Only tokens owned by an admin may send it (403 otherwise); an unknown, deactivated, or other-company email returns 422. */
		actingUserEmail?: string;
		project_id: number;
		photo_data: FileInput;
		captured_at?: string;
	};
	'projectProjectTasks.create': {
		project_id: number;
		project_task: {
			details: string;
			assignees?: Array<{
				id: string;
			}>;
			status?: string;
		};
	};
	'projectProjectTasks.delete': {
		id: number;
		project_id: number;
	};
	'projectProjectTasks.get': {
		id: number;
		project_id: number;
	};
	'projectProjectTasks.list': {
		project_id: number;
	};
	'projectProjectTasks.update': {
		id: number;
		project_id: number;
		project_task: {
			status?: string;
			details?: string;
			assignees?: Array<{
				id: string;
				_destroy?: string;
			}>;
		};
	};
	'projectProjectTemplate.get': {
		project_id: number;
	};
	'projectProjectTemplate.update': {
		project_id: number;
		project_template_id: string;
	};
	'projectTemplates.create': {
		/** The template's name. Must not be blank. */
		name: string;
		/** Optional free text. Send an empty string or null to clear it. */
		description?: string | null;
		/** Whether new projects use this template by default. Setting it true replaces the company's previous default. */
		default?: boolean;
		/** Project label ids, from `GET /labels`. Ids may be sent as strings or numbers, up to 100 per array and 100 in total (on update, counted separately for the add_ arrays and the remove_ arrays). Null is treated as omitted. */
		label_ids?: Array<string | number> | null;
		/** Classic checklist template ids, from `GET /templates/legacy_checklists`. Ids may be sent as strings or numbers, up to 100 per array and 100 in total (on update, counted separately for the add_ arrays and the remove_ arrays). Null is treated as omitted. */
		legacy_checklist_template_ids?: Array<string | number> | null;
		/** Advanced checklist template ids (UUIDs), from `GET /templates/conditional_checklists`. Ids may be sent as strings or numbers, up to 100 per array and 100 in total (on update, counted separately for the add_ arrays and the remove_ arrays). Null is treated as omitted. */
		conditional_checklist_template_ids?: Array<string | number> | null;
		/** Document template ids, reused from an existing template's `components`. Ids may be sent as strings or numbers, up to 100 per array and 100 in total (on update, counted separately for the add_ arrays and the remove_ arrays). Null is treated as omitted. */
		document_template_ids?: Array<string | number> | null;
		/** Page template ids, reused from an existing template's `components`. Ids may be sent as strings or numbers, up to 100 per array and 100 in total (on update, counted separately for the add_ arrays and the remove_ arrays). Null is treated as omitted. */
		page_template_ids?: Array<string | number> | null;
	};
	'projectTemplates.get': {
		id: string;
	};
	'projectTemplates.list': {
		after?: string;
		before?: string;
		include_total?: string;
		/** Maximum number of records per page. Defaults to 50; values above 100 are clamped to 100. */
		limit?: number;
	};
	'projectTemplates.update': {
		id: string;
		/** The template's name. Must not be blank. */
		name?: string;
		/** Optional free text. Send an empty string or null to clear it. */
		description?: string | null;
		/** Whether new projects use this template by default. Setting it true replaces the company's previous default. */
		default?: boolean;
		/** Project label ids, from `GET /labels`. Ids to add; each must not already be in the template. Ids may be sent as strings or numbers, up to 100 per array and 100 in total (on update, counted separately for the add_ arrays and the remove_ arrays). Null is treated as omitted. */
		add_label_ids?: Array<string | number> | null;
		/** Project label ids, from `GET /labels`. Ids to remove; each must be in the template. Ids may be sent as strings or numbers, up to 100 per array and 100 in total (on update, counted separately for the add_ arrays and the remove_ arrays). Null is treated as omitted. */
		remove_label_ids?: Array<string | number> | null;
		/** Classic checklist template ids, from `GET /templates/legacy_checklists`. Ids to add; each must not already be in the template. Ids may be sent as strings or numbers, up to 100 per array and 100 in total (on update, counted separately for the add_ arrays and the remove_ arrays). Null is treated… */
		add_legacy_checklist_template_ids?: Array<string | number> | null;
		/** Classic checklist template ids, from `GET /templates/legacy_checklists`. Ids to remove; each must be in the template. Ids may be sent as strings or numbers, up to 100 per array and 100 in total (on update, counted separately for the add_ arrays and the remove_ arrays). Null is treated as omitted. */
		remove_legacy_checklist_template_ids?: Array<string | number> | null;
		/** Advanced checklist template ids (UUIDs), from `GET /templates/conditional_checklists`. Ids to add; each must not already be in the template. Ids may be sent as strings or numbers, up to 100 per array and 100 in total (on update, counted separately for the add_ arrays and the remove_ arrays).… */
		add_conditional_checklist_template_ids?: Array<string | number> | null;
		/** Advanced checklist template ids (UUIDs), from `GET /templates/conditional_checklists`. Ids to remove; each must be in the template. Ids may be sent as strings or numbers, up to 100 per array and 100 in total (on update, counted separately for the add_ arrays and the remove_ arrays). Null is… */
		remove_conditional_checklist_template_ids?: Array<string | number> | null;
		/** Document template ids, reused from an existing template's `components`. Ids to add; each must not already be in the template. Ids may be sent as strings or numbers, up to 100 per array and 100 in total (on update, counted separately for the add_ arrays and the remove_ arrays). Null is treated as… */
		add_document_template_ids?: Array<string | number> | null;
		/** Document template ids, reused from an existing template's `components`. Ids to remove; each must be in the template. Ids may be sent as strings or numbers, up to 100 per array and 100 in total (on update, counted separately for the add_ arrays and the remove_ arrays). Null is treated as omitted. */
		remove_document_template_ids?: Array<string | number> | null;
		/** Page template ids, reused from an existing template's `components`. Ids to add; each must not already be in the template. Ids may be sent as strings or numbers, up to 100 per array and 100 in total (on update, counted separately for the add_ arrays and the remove_ arrays). Null is treated as… */
		add_page_template_ids?: Array<string | number> | null;
		/** Page template ids, reused from an existing template's `components`. Ids to remove; each must be in the template. Ids may be sent as strings or numbers, up to 100 per array and 100 in total (on update, counted separately for the add_ arrays and the remove_ arrays). Null is treated as omitted. */
		remove_page_template_ids?: Array<string | number> | null;
	};
	'projectVideos.list': {
		project_id: number;
	};
	'projects.archive': {
		id: number;
	};
	'projects.create': {
		project: {
			name: string;
			street_address_1: string;
			city: string;
			state: string;
			postal_code: string;
			country: string;
			coordinates?: {
				lat: string;
				lon: string;
			};
			geofence?: Array<{
				lat: string;
				lon: string;
			}>;
			primary_contact?: {
				name: string;
				email: string;
				phone_number: string;
			};
			customer_id?: string;
		};
		project_template_id?: string;
	};
	'projects.delete': {
		id: number;
	};
	'projects.get': {
		id: number;
		include?: string;
	};
	'projects.list': {
		after?: string;
		archived?: string;
		asc?: string;
		/** Comma-separated user ids, for example `assigned_user_ids=1,2`. Only projects assigned to at least one of these users are returned. `assigned_user_ids[]=1&assigned_user_ids[]=2` also works. Repeating the bare key (`assigned_user_ids=1&assigned_user_ids=2`) keeps only the last value. A value that… */
		assigned_user_ids?: string;
		before?: string;
		customer_id?: number;
		include?: string;
		include_total?: string;
		/** Comma-separated label ids, for example `label_ids=1,2`. Only projects carrying at least one of these labels are returned. `label_ids[]=1&label_ids[]=2` also works. Repeating the bare key (`label_ids=1&label_ids=2`) keeps only the last value. */
		label_ids?: string;
		/** Maximum number of records per page. Defaults to 50; values above 100 are clamped to 100. */
		limit?: number;
		project_template_id?: number;
		sort_by?: string;
		status?: string;
	};
	'projects.restore': {
		id: number;
	};
	'projects.search': {
		after?: string;
		archived?: string;
		asc?: string;
		/** Comma-separated user ids, for example `assigned_user_ids=1,2`. Only projects assigned to at least one of these users are returned. `assigned_user_ids[]=1&assigned_user_ids[]=2` also works. Repeating the bare key (`assigned_user_ids=1&assigned_user_ids=2`) keeps only the last value. A value that… */
		assigned_user_ids?: string;
		before?: string;
		/** Comma-separated label ids, for example `label_ids=1,2`. Only projects carrying at least one of these labels are returned. `label_ids[]=1&label_ids[]=2` also works. Repeating the bare key (`label_ids=1&label_ids=2`) keeps only the last value. */
		label_ids?: string;
		/** Maximum number of records per page. Defaults to 50; values above 100 are clamped to 100. */
		limit?: number;
		project_template_id?: number;
		query?: string;
		sort_by?: string;
		status?: string;
	};
	'projects.unarchive': {
		id: number;
	};
	'projects.update': {
		id: number;
		project: {
			name?: string;
			street_address_1?: string;
			city?: string;
			state?: string;
			primary_contact?: {
				name: string;
				email?: string;
				phone_number?: string;
			};
		};
	};
	'projects.updateDescription': {
		id: number;
		/** Project Description content. Accepts text or basic formatting HTML; unsupported tags are stripped and bare URLs become links. Same field as the legacy public API's notepad. Pass an empty string to clear. */
		description: string;
	};
	'proposalLineItems.create': {
		proposal_id: number;
		line_item: {
			name?: string;
			quantity: string;
			unit_cost_in_cents?: string;
			description?: string;
			unit_type?: string;
			price_book_item_id?: string;
			position?: string;
		};
	};
	'proposalLineItems.delete': {
		id: number;
		proposal_id: number;
	};
	'proposalLineItems.get': {
		id: number;
		proposal_id: number;
	};
	'proposalLineItems.list': {
		after?: string;
		/** Maximum number of records per page. Defaults to 50; values above 100 are clamped to 100. */
		limit?: number;
		proposal_id: number;
	};
	'proposalLineItems.saveToPriceBook': {
		id: number;
		proposal_id: number;
	};
	'proposalLineItems.update': {
		id: number;
		proposal_id: number;
		line_item: {
			quantity: string;
			unit_cost_in_cents: string;
			position: string;
		};
	};
	'proposalPhotos.create': {
		proposal_id: number;
		photo_ids: Array<string>;
	};
	'proposalPhotos.delete': {
		id: number;
		proposal_id: number;
	};
	'proposalPhotos.list': {
		after?: string;
		/** Maximum number of records per page. Defaults to 50; values above 100 are clamped to 100. */
		limit?: number;
		proposal_id: number;
	};
	'proposals.create': {
		proposal: {
			project_id: string;
			title?: string;
			tax_percentage?: string;
			deposit_amount_in_cents?: string;
			scope_original?: string;
			terms_and_conditions?: string;
			hide_line_item_prices?: string;
			contact_name?: string;
			contact_email?: string;
			current_status?: string;
			discount_percentage?: string;
			discount_in_cents?: string;
		};
	};
	'proposals.delete': {
		id: number;
	};
	'proposals.duplicate': {
		id: number;
	};
	'proposals.get': {
		id: number;
	};
	'proposals.list': {
		after?: string;
		/** Maximum number of records per page. Defaults to 50; values above 100 are clamped to 100. */
		limit?: number;
		project_id?: number;
		updated_since?: string;
	};
	'proposals.send': {
		proposal_id: number;
		document_send: {
			recipients: Array<string>;
			subject: string;
			message?: Array<string>;
			reply_to?: string;
		};
	};
	'proposals.update': {
		id: number;
		proposal: {
			contact_name?: string;
			contact_email?: string;
			tax_percentage?: string;
			deposit_amount_in_cents?: string;
			terms_and_conditions?: string;
			scope_original?: string;
			deposit_percentage?: string;
			title?: string;
			project_id?: string;
			current_status?: string;
			subtotal_markup?: string;
			accepted_at?: CompanyCamJsonValue | null;
			decline_reason?: CompanyCamJsonValue | null;
			identifier?: string;
			discount_percentage?: string;
			discount_amount_in_cents?: string;
			discount_in_cents?: string;
		};
	};
	'tags.create': {
		tag: {
			display_value: string;
		};
	};
	'tags.delete': {
		id: number;
	};
	'tags.get': {
		id: number;
	};
	'tags.list': {
		/** Maximum number of records per page. Defaults to 50; values above 100 are clamped to 100. */
		limit?: number;
	};
	'tags.update': {
		id: number;
		tag: {
			display_value: string;
		};
	};
	'timeEntries.get': {
		id: string;
	};
	'timeEntries.list': {
		after?: string;
		end_date?: string;
		/** Maximum number of records per page. Defaults to 50; values above 100 are clamped to 100. */
		limit?: number;
		project_ids?: Array<string>;
		since?: string;
		start_date?: string;
		status?: string;
		time_zone?: string;
		user_ids?: Array<string>;
		work_type_ids?: Array<string>;
	};
	'timeEntries.summarize': {
		end_date?: string;
		group_by?: string;
		project_ids?: Array<string>;
		start_date?: string;
		time_zone?: string;
		user_ids?: Array<string>;
	};
	'uploads.send': {
		file: FileInput;
	};
	'users.create': {
		user: {
			first_name: string;
			last_name: string;
			email_address: string;
			password: string;
			user_role?: string;
		};
	};
	'users.delete': {
		id: number;
	};
	'users.get': {
		id: number;
	};
	'users.getCurrent': Record<string, never>;
	'users.list': {
		after?: string;
		before?: string;
		/** ISO 8601 timestamp. Only users created at or after this time. The year must be between 1900 and 9999. */
		created_after?: string;
		/** ISO 8601 timestamp. Only users deactivated at or after this time, which also leaves out active users. The year must be between 1900 and 9999. */
		deactivated_after?: string;
		/** Maximum number of records per page. Defaults to 50; values above 100 are clamped to 100. */
		limit?: number;
		/** Sort order. `name` (the default) orders by first then last name, `created_at_desc` returns recently joined users first, and `deactivated_at_desc` returns recently deactivated users first and only includes deactivated users, so combining it with `status=active` returns nothing. A cursor is only… */
		sort?: 'name' | 'created_at_desc' | 'deactivated_at_desc';
		/** Narrows the list. `invited` returns users with a pending invitation and is limited to managers and admins. `active` returns accepted, non-deactivated users. Omit it for the default list of accepted users, including deactivated ones. */
		status?: 'active' | 'invited';
	};
	'users.reactivate': {
		id: number;
	};
	'users.update': {
		id: number;
		user: {
			first_name?: string;
			last_name?: string;
			user_role?: string;
			job_title?: string;
		};
	};
	'videos.get': {
		id: number;
		include?: string;
	};
	'videos.list': {
		after?: string;
		before?: string;
		end_date?: string;
		group_ids?: Array<string>;
		include?: string;
		/** Maximum number of records per page. Defaults to 50; values above 100 are clamped to 100. */
		limit?: number;
		project_ids?: Array<string>;
		start_date?: string;
		tag_ids?: Array<string>;
		user_ids?: Array<string>;
	};
	'webhookDeliveries.get': {
		id: number;
		webhook_id: number;
	};
	'webhookDeliveries.list': {
		after?: string;
		created_after?: string;
		created_before?: string;
		event?: string;
		include_total?: string;
		/** Maximum number of records per page. Defaults to 50; values above 100 are clamped to 100. */
		limit?: number;
		response_status?: number;
		success?: boolean;
		webhook_id: number;
	};
	'webhooks.create': {
		webhook: {
			url: string;
			scopes: Array<
				| 'project.created'
				| 'project.updated'
				| 'project.label_added'
				| 'project.label_removed'
				| 'project.stage_changed'
				| 'project.contact_created'
				| 'project.contact_updated'
				| 'project.merged'
				| 'project.archived'
				| 'project.deleted'
				| 'photo.created'
				| 'photo.updated'
				| 'photo.tag_added'
				| 'photo.tag_removed'
				| 'photo.description_updated'
				| 'comment.created'
				| 'custom_field.updated'
				| 'custom_field.definition_created'
				| 'custom_field.definition_updated'
				| 'custom_field.definition_deleted'
				| 'document.created'
				| 'document.updated'
				| 'document.signed'
				| 'company.admin_removed'
				| 'video.created'
				| 'video.updated'
				| 'todo_list.created'
				| 'todo_list.completed'
				| 'todo_list.deleted'
				| 'task.completed'
				| 'project_task.created'
				| 'project_task.completed'
				| 'user.created'
				| 'user.updated'
				| 'user.deactivated'
				| 'user.reactivated'
				| 'user_group.created'
				| 'user_group.updated'
				| 'user_group.deleted'
				| 'user_group.member_added'
				| 'user_group.member_removed'
				| 'walkthrough.completed'
				| 'checklist.assigned'
				| 'checklist.created'
				| 'checklist.completed'
				| 'checklist.reopened'
				| 'checklist.deleted'
				| 'time_entry.created'
				| 'time_entry.updated'
				| 'time_entry.clocked_out'
				| 'time_entry.deleted'
				| 'customer.created'
				| 'customer.updated'
				| 'customer.deleted'
				| 'customer.contact_created'
				| 'customer.contact_updated'
				| 'customer.contact_removed'
				| 'proposal.accepted'
				| 'proposal.declined'
				| 'invoice.paid'
				| 'appointment.created'
				| 'appointment.updated'
				| 'appointment.booked'
				| 'appointment.cancelled'
				| 'appointment.rescheduled'
				| 'service_request.created'
				| 'service_request.updated'
				| 'service_request.submitted'
				| 'service_request.resolved'
				| '*'
				| 'appointment.*'
				| 'checklist.*'
				| 'comment.*'
				| 'company.*'
				| 'custom_field.*'
				| 'customer.*'
				| 'document.*'
				| 'invoice.*'
				| 'photo.*'
				| 'project.*'
				| 'project_task.*'
				| 'proposal.*'
				| 'service_request.*'
				| 'task.*'
				| 'time_entry.*'
				| 'todo_list.*'
				| 'user.*'
				| 'user_group.*'
				| 'video.*'
				| 'walkthrough.*'
			>;
		};
	};
	'webhooks.delete': {
		id: number;
	};
	'webhooks.get': {
		id: number;
	};
	'webhooks.list': {
		/** Maximum number of records per page. Defaults to 50; values above 100 are clamped to 100. */
		limit?: number;
	};
	'webhooks.update': {
		id: number;
		webhook: {
			enabled?: string;
			scopes?: Array<
				| 'project.created'
				| 'project.updated'
				| 'project.label_added'
				| 'project.label_removed'
				| 'project.stage_changed'
				| 'project.contact_created'
				| 'project.contact_updated'
				| 'project.merged'
				| 'project.archived'
				| 'project.deleted'
				| 'photo.created'
				| 'photo.updated'
				| 'photo.tag_added'
				| 'photo.tag_removed'
				| 'photo.description_updated'
				| 'comment.created'
				| 'custom_field.updated'
				| 'custom_field.definition_created'
				| 'custom_field.definition_updated'
				| 'custom_field.definition_deleted'
				| 'document.created'
				| 'document.updated'
				| 'document.signed'
				| 'company.admin_removed'
				| 'video.created'
				| 'video.updated'
				| 'todo_list.created'
				| 'todo_list.completed'
				| 'todo_list.deleted'
				| 'task.completed'
				| 'project_task.created'
				| 'project_task.completed'
				| 'user.created'
				| 'user.updated'
				| 'user.deactivated'
				| 'user.reactivated'
				| 'user_group.created'
				| 'user_group.updated'
				| 'user_group.deleted'
				| 'user_group.member_added'
				| 'user_group.member_removed'
				| 'walkthrough.completed'
				| 'checklist.assigned'
				| 'checklist.created'
				| 'checklist.completed'
				| 'checklist.reopened'
				| 'checklist.deleted'
				| 'time_entry.created'
				| 'time_entry.updated'
				| 'time_entry.clocked_out'
				| 'time_entry.deleted'
				| 'customer.created'
				| 'customer.updated'
				| 'customer.deleted'
				| 'customer.contact_created'
				| 'customer.contact_updated'
				| 'customer.contact_removed'
				| 'proposal.accepted'
				| 'proposal.declined'
				| 'invoice.paid'
				| 'appointment.created'
				| 'appointment.updated'
				| 'appointment.booked'
				| 'appointment.cancelled'
				| 'appointment.rescheduled'
				| 'service_request.created'
				| 'service_request.updated'
				| 'service_request.submitted'
				| 'service_request.resolved'
				| '*'
				| 'appointment.*'
				| 'checklist.*'
				| 'comment.*'
				| 'company.*'
				| 'custom_field.*'
				| 'customer.*'
				| 'document.*'
				| 'invoice.*'
				| 'photo.*'
				| 'project.*'
				| 'project_task.*'
				| 'proposal.*'
				| 'service_request.*'
				| 'task.*'
				| 'time_entry.*'
				| 'todo_list.*'
				| 'user.*'
				| 'user_group.*'
				| 'video.*'
				| 'walkthrough.*'
			>;
			url?: string;
		};
	};
	'workTypes.list': {
		after?: string;
		/** Maximum number of records per page. Defaults to 50; values above 100 are clamped to 100. */
		limit?: number;
	};
};

type CompanyCamDocumentedOutputs = {
	'accessTokens.verify': {
		data?: {
			message?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'boardProjects.move': {
		data?: {
			project_id?: string | null;
			board_id?: string | null;
			phase_id?: string | null;
			tag_id?: string | null;
			phase_name?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'boards.create': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			name?: string | null;
			position?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			phases?: Array<{
				id?: string | null;
				position?: number | null;
				tag_id?: string | null;
				tag_name?: string | null;
				tag_color?: string | null;
				name?: string | null;
				color?: string | null;
				is_default_entry?: boolean | null;
			}> | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'boards.get': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			name?: string | null;
			position?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			phases?: Array<{
				id?: string | null;
				position?: number | null;
				tag_id?: string | null;
				tag_name?: string | null;
				tag_color?: string | null;
				project_count?: number | null;
				has_more_projects?: boolean | null;
				projects?: Array<{
					id?: string | null;
					name?: string | null;
					display_title?: string | null;
					display_subtitle?: string | null;
					address?: string | null;
					coordinates?: {
						lat?: number | null;
						lon?: number | null;
					} | null;
					customer_name?: CompanyCamJsonValue | null;
					customer_is_company?: CompanyCamJsonValue | null;
					created_at?: string | null;
					updated_at?: string | null;
				}> | null;
				name?: string | null;
				color?: string | null;
				is_default_entry?: boolean | null;
			}> | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'boards.list': {
		data?: Array<{
			id?: string | null;
			company_id?: string | null;
			name?: string | null;
			position?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			phases?: Array<{
				id?: string | null;
				position?: number | null;
				tag_id?: string | null;
				tag_name?: string | null;
				tag_color?: string | null;
				name?: string | null;
				color?: string | null;
				is_default_entry?: boolean | null;
			}> | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: CompanyCamJsonValue | null;
			prev_cursor?: CompanyCamJsonValue | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'checklistTemplates.create': {
		data?: {
			id?: string | null;
			name?: string | null;
			description?: string | null;
			owner_type?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			fields_count?: number | null;
			fields?: Array<CompanyCamJsonValue> | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'checklistTemplates.delete': {
		/** CompanyCam accepted the call; it answered with no body. */
		success: true;
	};
	'checklistTemplates.get': {
		data?: {
			id?: string | null;
			name?: string | null;
			description?: CompanyCamJsonValue | null;
			owner_type?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			fields_count?: number | null;
			fields?: Array<{
				id?: string | null;
				title?: string | null;
				description?: CompanyCamJsonValue | null;
				position?: number | null;
				field_type?: string | null;
				parent_field_id?: string | null;
				child_field_uuids?: Array<string> | null;
				required?: boolean | null;
				field_config?: CompanyCamJsonValue | null;
				logic?: CompanyCamJsonValue | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'checklistTemplates.list': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
			description?: string | null;
			owner_type?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: CompanyCamJsonValue | null;
			prev_cursor?: CompanyCamJsonValue | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'checklistTemplates.update': {
		data?: {
			id?: string | null;
			name?: string | null;
			description?: string | null;
			owner_type?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			fields_count?: number | null;
			fields?: Array<{
				id?: string | null;
				title?: string | null;
				description?: CompanyCamJsonValue | null;
				position?: number | null;
				field_type?: string | null;
				parent_field_id?: string | null;
				child_field_uuids?: Array<string> | null;
				required?: boolean | null;
				field_config?: CompanyCamJsonValue | null;
				logic?: CompanyCamJsonValue | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'companies.get': {
		data?: {
			id?: string | null;
			name?: string | null;
			status?: string | null;
			address?: {
				street_address_1?: string | null;
				street_address_2?: CompanyCamJsonValue | null;
				city?: string | null;
				state?: string | null;
				postal_code?: string | null;
				country?: string | null;
			} | null;
			logo?: Array<{
				type?: string | null;
				uri?: string | null;
				url?: string | null;
			}> | null;
			documents_enabled?: boolean | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'companies.getCurrent': {
		data?: {
			id?: string | null;
			name?: string | null;
			status?: string | null;
			address?: {
				street_address_1?: string | null;
				street_address_2?: CompanyCamJsonValue | null;
				city?: string | null;
				state?: string | null;
				postal_code?: string | null;
				country?: string | null;
			} | null;
			logo?: Array<{
				type?: string | null;
				uri?: string | null;
				url?: string | null;
			}> | null;
			documents_enabled?: boolean | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'conditionalChecklists.list': {
		data?: Array<{
			id?: string | null;
			title?: string | null;
			description?: CompanyCamJsonValue | null;
			checklist_type?: string | null;
			creator_id?: string | null;
			creator_type?: string | null;
			instantiated_from_id?: string | null;
			is_populating?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			assigned_users?: Array<{
				id?: string | null;
				first_name?: string | null;
				last_name?: string | null;
			}> | null;
			project_name?: string | null;
			fields_count?: number | null;
			fields_completed_count?: number | null;
			total_fields_count?: number | null;
			total_fields_answered_count?: number | null;
			completed_at?: CompanyCamJsonValue | null;
			project_id?: string | null;
			applicable_fields_count?: number | null;
			outstanding_fields_count?: number | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: CompanyCamJsonValue | null;
			prev_cursor?: string | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'customFieldDefinitions.create': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			key?: string | null;
			name?: string | null;
			type?: string | null;
			/** A dropdown field's choices, in order. Empty for every other type. */
			options?: Array<string> | null;
			/** ISO 4217 code a `currency` field's values are read against. Null for every other type. */
			currency?: string | null;
			position?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** What the field hangs off. Only a `project` field can be set through the project custom fields endpoints. */
			applies_to?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'customFieldDefinitions.delete': {
		/** CompanyCam accepted the call; it answered with no body. */
		success: true;
	};
	'customFieldDefinitions.list': {
		data?: Array<{
			id?: string | null;
			company_id?: string | null;
			key?: string | null;
			name?: string | null;
			type?: string | null;
			/** A dropdown field's choices, in order. Empty for every other type. */
			options?: Array<string> | null;
			/** ISO 4217 code a `currency` field's values are read against. Null for every other type. */
			currency?: string | null;
			position?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** What the field hangs off. Only a `project` field can be set through the project custom fields endpoints. */
			applies_to?: string | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: CompanyCamJsonValue | null;
			prev_cursor?: string | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'customFieldDefinitions.update': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			key?: string | null;
			name?: string | null;
			type?: string | null;
			/** A dropdown field's choices, in order. Empty for every other type. */
			options?: Array<string> | null;
			/** ISO 4217 code a `currency` field's values are read against. Null for every other type. */
			currency?: string | null;
			position?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** What the field hangs off. Only a `project` field can be set through the project custom fields endpoints. */
			applies_to?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'customerContacts.create': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			name?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			email?: string | null;
			phone_number?: string | null;
			role?: string | null;
			notes?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'customerContacts.delete': {
		/** CompanyCam accepted the call; it answered with no body. */
		success: true;
	};
	'customerContacts.list': {
		data?: Array<{
			id?: string | null;
			company_id?: string | null;
			name?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			email?: string | null;
			phone_number?: string | null;
			role?: CompanyCamJsonValue | null;
			notes?: CompanyCamJsonValue | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: CompanyCamJsonValue | null;
			prev_cursor?: CompanyCamJsonValue | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'customerContacts.update': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			name?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			email?: string | null;
			phone_number?: string | null;
			role?: CompanyCamJsonValue | null;
			notes?: CompanyCamJsonValue | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'customers.create': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			creator_id?: string | null;
			name?: string | null;
			is_company?: boolean | null;
			email?: string | null;
			phone_number?: string | null;
			notes?: string | null;
			source?: CompanyCamJsonValue | null;
			address?: {
				street_address_1?: string | null;
				street_address_2?: CompanyCamJsonValue | null;
				city?: string | null;
				state?: string | null;
				postal_code?: CompanyCamJsonValue | null;
				country?: CompanyCamJsonValue | null;
			} | null;
			contacts?: Array<{
				id?: string | null;
				company_id?: string | null;
				name?: string | null;
				first_name?: string | null;
				last_name?: string | null;
				email?: string | null;
				phone_number?: string | null;
				role?: CompanyCamJsonValue | null;
				notes?: CompanyCamJsonValue | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'customers.delete': {
		/** CompanyCam accepted the call; it answered with no body. */
		success: true;
	};
	'customers.get': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			creator_id?: string | null;
			name?: string | null;
			is_company?: boolean | null;
			email?: string | null;
			phone_number?: string | null;
			notes?: CompanyCamJsonValue | null;
			source?: CompanyCamJsonValue | null;
			address?: {
				street_address_1?: string | null;
				street_address_2?: CompanyCamJsonValue | null;
				city?: string | null;
				state?: string | null;
				postal_code?: string | null;
				country?: string | null;
			} | null;
			contacts?: Array<{
				id?: string | null;
				company_id?: string | null;
				name?: string | null;
				first_name?: string | null;
				last_name?: string | null;
				email?: string | null;
				phone_number?: string | null;
				role?: CompanyCamJsonValue | null;
				notes?: CompanyCamJsonValue | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'customers.list': {
		data?: Array<{
			id?: string | null;
			company_id?: string | null;
			creator_id?: string | null;
			name?: string | null;
			is_company?: boolean | null;
			email?: string | null;
			phone_number?: string | null;
			notes?: CompanyCamJsonValue | null;
			source?: CompanyCamJsonValue | null;
			address?: {
				street_address_1?: string | null;
				street_address_2?: CompanyCamJsonValue | null;
				city?: string | null;
				state?: string | null;
				postal_code?: string | null;
				country?: string | null;
			} | null;
			contacts?: Array<{
				id?: string | null;
				company_id?: string | null;
				name?: string | null;
				first_name?: string | null;
				last_name?: string | null;
				email?: string | null;
				phone_number?: string | null;
				role?: CompanyCamJsonValue | null;
				notes?: CompanyCamJsonValue | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: CompanyCamJsonValue | null;
			prev_cursor?: CompanyCamJsonValue | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'customers.update': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			creator_id?: string | null;
			name?: string | null;
			is_company?: boolean | null;
			email?: string | null;
			phone_number?: string | null;
			notes?: string | null;
			source?: CompanyCamJsonValue | null;
			address?: {
				street_address_1?: string | null;
				street_address_2?: CompanyCamJsonValue | null;
				city?: string | null;
				state?: string | null;
				postal_code?: string | null;
				country?: string | null;
			} | null;
			contacts?: Array<CompanyCamJsonValue> | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'documentFolders.delete': {
		/** CompanyCam accepted the call; it answered with no body. */
		success: true;
	};
	'documentFolders.get': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			project_id?: string | null;
			name?: string | null;
			items_count?: number | null;
			creator_id?: string | null;
			creator_type?: string | null;
			creator_name?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'documentFolders.list': {
		data?: Array<{
			id?: string | null;
			company_id?: string | null;
			project_id?: string | null;
			name?: string | null;
			items_count?: number | null;
			creator_id?: string | null;
			creator_type?: string | null;
			creator_name?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: CompanyCamJsonValue | null;
			prev_cursor?: CompanyCamJsonValue | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'documentFolders.update': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			project_id?: string | null;
			name?: string | null;
			items_count?: number | null;
			creator_id?: string | null;
			creator_type?: string | null;
			creator_name?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'documents.get': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			byte_size?: CompanyCamJsonValue | null;
			content_type?: CompanyCamJsonValue | null;
			creator_id?: string | null;
			creator_type?: string | null;
			creator_name?: string | null;
			project_id?: string | null;
			name?: string | null;
			url?: CompanyCamJsonValue | null;
			created_at?: string | null;
			updated_at?: string | null;
			folder_id?: string | null;
			access_limited?: boolean | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'documents.getContent': {
		data?: {
			id?: string | null;
			content?: string | null;
			offset?: number | null;
			limit?: number | null;
			total_length?: number | null;
			truncated?: boolean | null;
			extraction_status?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'documents.list': {
		data?: Array<{
			id?: string | null;
			company_id?: string | null;
			byte_size?: number | null;
			content_type?: string | null;
			creator_id?: string | null;
			creator_type?: string | null;
			creator_name?: string | null;
			project_id?: string | null;
			name?: string | null;
			url?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			folder_id?: string | null;
			access_limited?: boolean | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: CompanyCamJsonValue | null;
			prev_cursor?: CompanyCamJsonValue | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'documents.restore': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			byte_size?: number | null;
			content_type?: string | null;
			creator_id?: string | null;
			creator_type?: string | null;
			creator_name?: string | null;
			project_id?: string | null;
			folder_id?: string | null;
			name?: string | null;
			access_limited?: boolean | null;
			url?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'documents.update': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			byte_size?: CompanyCamJsonValue | null;
			content_type?: CompanyCamJsonValue | null;
			creator_id?: string | null;
			creator_type?: string | null;
			creator_name?: string | null;
			project_id?: string | null;
			folder_id?: CompanyCamJsonValue | null;
			name?: string | null;
			access_limited?: boolean | null;
			url?: CompanyCamJsonValue | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'groupProjects.create': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			creator_id?: string | null;
			name?: string | null;
			status?: string | null;
			archived?: boolean | null;
			public?: boolean | null;
			address?: {
				street_address_1?: string | null;
				street_address_2?: string | null;
				city?: CompanyCamJsonValue | null;
				state?: CompanyCamJsonValue | null;
				postal_code?: CompanyCamJsonValue | null;
				country?: CompanyCamJsonValue | null;
			} | null;
			coordinates?: {
				lat?: number | null;
				lon?: number | null;
			} | null;
			geofence?: Array<{
				lat?: number | null;
				lon?: number | null;
			}> | null;
			primary_contact?: CompanyCamJsonValue | null;
			photo_count?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			creator_type?: string | null;
			creator_name?: string | null;
			slug?: string | null;
			project_url?: string | null;
			public_url?: string | null;
			embedded_project_url?: string | null;
			capture_photo_deeplink?: string | null;
			feature_image?: Array<{
				type?: string | null;
				uri?: string | null;
				url?: string | null;
			}> | null;
			description?: string | null;
			document_count?: number | null;
			customer_id?: string | null;
			checklist_count?: number | null;
			last_activity_at?: string | null;
			integrations?: Array<CompanyCamProjectIntegration> | null;
			project_template_id?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'groupProjects.delete': {
		/** CompanyCam accepted the call; it answered with no body. */
		success: true;
	};
	'groupProjects.list': {
		data?: Array<{
			id?: string | null;
			company_id?: string | null;
			creator_id?: string | null;
			name?: string | null;
			status?: string | null;
			archived?: boolean | null;
			public?: boolean | null;
			address?: {
				street_address_1?: string | null;
				street_address_2?: string | null;
				city?: CompanyCamJsonValue | null;
				state?: CompanyCamJsonValue | null;
				postal_code?: CompanyCamJsonValue | null;
				country?: CompanyCamJsonValue | null;
			} | null;
			coordinates?: {
				lat?: number | null;
				lon?: number | null;
			} | null;
			geofence?: Array<{
				lat?: number | null;
				lon?: number | null;
			}> | null;
			primary_contact?: CompanyCamJsonValue | null;
			photo_count?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			creator_type?: string | null;
			creator_name?: string | null;
			slug?: string | null;
			project_url?: string | null;
			public_url?: string | null;
			embedded_project_url?: string | null;
			capture_photo_deeplink?: string | null;
			feature_image?: Array<{
				type?: string | null;
				uri?: string | null;
				url?: string | null;
			}> | null;
			description?: string | null;
			document_count?: number | null;
			customer_id?: string | null;
			checklist_count?: number | null;
			last_activity_at?: string | null;
			integrations?: Array<CompanyCamProjectIntegration> | null;
			project_template_id?: string | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: CompanyCamJsonValue | null;
			prev_cursor?: CompanyCamJsonValue | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'groups.create': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			name?: string | null;
			status?: string | null;
			group_url?: string | null;
			users?: Array<{
				id?: string | null;
				first_name?: string | null;
				last_name?: string | null;
				email_address?: string | null;
				company_id?: string | null;
				status?: string | null;
				user_url?: string | null;
				user_role?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
				profile_image?: Array<CompanyCamJsonValue> | null;
				owner?: boolean | null;
				deactivated_at?: CompanyCamJsonValue | null;
			}> | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'groups.delete': {
		/** CompanyCam accepted the call; it answered with no body. */
		success: true;
	};
	'groups.get': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			name?: string | null;
			status?: string | null;
			group_url?: string | null;
			users?: Array<{
				id?: string | null;
				first_name?: string | null;
				last_name?: string | null;
				email_address?: string | null;
				company_id?: string | null;
				status?: string | null;
				user_url?: string | null;
				user_role?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
				profile_image?: Array<CompanyCamJsonValue> | null;
				owner?: boolean | null;
				deactivated_at?: CompanyCamJsonValue | null;
			}> | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'groups.list': {
		data?: Array<{
			id?: string | null;
			company_id?: string | null;
			name?: string | null;
			status?: string | null;
			group_url?: string | null;
			users?: Array<{
				id?: string | null;
				first_name?: string | null;
				last_name?: string | null;
				email_address?: string | null;
				company_id?: string | null;
				status?: string | null;
				user_url?: string | null;
				user_role?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
				profile_image?: Array<CompanyCamJsonValue> | null;
				owner?: boolean | null;
				deactivated_at?: CompanyCamJsonValue | null;
			}> | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: string | null;
			prev_cursor?: CompanyCamJsonValue | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'groups.update': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			name?: string | null;
			status?: string | null;
			group_url?: string | null;
			users?: Array<{
				id?: string | null;
				first_name?: string | null;
				last_name?: string | null;
				email_address?: string | null;
				company_id?: string | null;
				status?: string | null;
				user_url?: string | null;
				user_role?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
				profile_image?: Array<CompanyCamJsonValue> | null;
				owner?: boolean | null;
				deactivated_at?: CompanyCamJsonValue | null;
			}> | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'integrations.list': {
		data?: Array<{
			id?: string | null;
			type?: string | null;
			enabled?: boolean | null;
			status?: string | null;
			requires_attention?: boolean | null;
			last_error?: string | null;
			error_message_key?: string | null;
			disabled_at?: string | null;
			last_sync?: string | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: CompanyCamJsonValue | null;
			prev_cursor?: string | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'invoiceLineItems.create': {
		data?: {
			id?: string | null;
			name?: string | null;
			description?: string | null;
			quantity?: number | null;
			unit_type?: string | null;
			position?: number | null;
			tax_exempt?: boolean | null;
			tax_percentage?: number | null;
			unit_cost_in_cents?: number | null;
			customer_unit_price_in_cents?: number | null;
			markup?: number | null;
			subtotal_in_cents?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			invoice_id?: string | null;
			source_proposal_item_id?: CompanyCamJsonValue | null;
			price_book_item_id?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'invoiceLineItems.delete': {
		/** CompanyCam accepted the call; it answered with no body. */
		success: true;
	};
	'invoiceLineItems.get': {
		data?: {
			id?: string | null;
			name?: string | null;
			description?: string | null;
			quantity?: number | null;
			unit_type?: string | null;
			position?: number | null;
			tax_exempt?: boolean | null;
			tax_percentage?: number | null;
			unit_cost_in_cents?: number | null;
			customer_unit_price_in_cents?: number | null;
			markup?: number | null;
			subtotal_in_cents?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			invoice_id?: string | null;
			source_proposal_item_id?: CompanyCamJsonValue | null;
			price_book_item_id?: CompanyCamJsonValue | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'invoiceLineItems.list': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
			description?: string | null;
			quantity?: number | null;
			unit_type?: string | null;
			position?: number | null;
			tax_exempt?: boolean | null;
			tax_percentage?: number | null;
			unit_cost_in_cents?: number | null;
			customer_unit_price_in_cents?: number | null;
			markup?: number | null;
			subtotal_in_cents?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			invoice_id?: string | null;
			source_proposal_item_id?: string | null;
			price_book_item_id?: string | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: CompanyCamJsonValue | null;
			prev_cursor?: CompanyCamJsonValue | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'invoiceLineItems.update': {
		data?: {
			id?: string | null;
			name?: string | null;
			description?: string | null;
			quantity?: number | null;
			unit_type?: string | null;
			position?: number | null;
			tax_exempt?: boolean | null;
			tax_percentage?: number | null;
			unit_cost_in_cents?: number | null;
			customer_unit_price_in_cents?: number | null;
			markup?: number | null;
			subtotal_in_cents?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			invoice_id?: string | null;
			source_proposal_item_id?: CompanyCamJsonValue | null;
			price_book_item_id?: CompanyCamJsonValue | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'invoices.create': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			project_id?: string | null;
			creator_id?: string | null;
			proposal_id?: string | null;
			identifier?: string | null;
			status?: string | null;
			displayable_status?: string | null;
			invoice_type?: string | null;
			contact_name?: string | null;
			contact_email?: string | null;
			contact_phone_number?: string | null;
			contact_address_line_1?: string | null;
			contact_address_line_2?: string | null;
			contact_city?: string | null;
			contact_state?: string | null;
			contact_postal_code?: string | null;
			tax_percentage?: number | null;
			subtotal_in_cents?: number | null;
			tax_amount_in_cents?: number | null;
			amount_due_in_cents?: number | null;
			allocation_in_cents?: number | null;
			pass_processing_fee_to_client?: boolean | null;
			is_payment_ach_enabled?: boolean | null;
			is_payment_card_enabled?: boolean | null;
			is_payment_offline_enabled?: boolean | null;
			memo?: string | null;
			customer_message?: string | null;
			issue_date?: string | null;
			due_date?: string | null;
			proposal_title?: string | null;
			proposal_identifier?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			line_items?: Array<{
				id?: string | null;
				name?: string | null;
				description?: string | null;
				quantity?: number | null;
				unit_type?: CompanyCamJsonValue | null;
				position?: number | null;
				tax_exempt?: boolean | null;
				tax_percentage?: number | null;
				unit_cost_in_cents?: number | null;
				customer_unit_price_in_cents?: number | null;
				markup?: number | null;
				subtotal_in_cents?: number | null;
				created_at?: string | null;
				updated_at?: string | null;
				invoice_id?: string | null;
				source_proposal_item_id?: string | null;
				price_book_item_id?: CompanyCamJsonValue | null;
			}> | null;
			discount_amount_in_cents?: number | null;
			discount_percentage?: number | null;
			discount_in_cents?: number | null;
			online_payments_available?: boolean | null;
			public_url?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'invoices.delete': {
		/** CompanyCam accepted the call; it answered with no body. */
		success: true;
	};
	'invoices.get': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			project_id?: string | null;
			creator_id?: string | null;
			proposal_id?: string | null;
			identifier?: string | null;
			status?: string | null;
			displayable_status?: string | null;
			invoice_type?: string | null;
			contact_name?: string | null;
			contact_email?: string | null;
			contact_phone_number?: string | null;
			contact_address_line_1?: string | null;
			contact_address_line_2?: string | null;
			contact_city?: string | null;
			contact_state?: string | null;
			contact_postal_code?: string | null;
			tax_percentage?: number | null;
			subtotal_in_cents?: number | null;
			tax_amount_in_cents?: number | null;
			amount_due_in_cents?: number | null;
			allocation_in_cents?: number | null;
			pass_processing_fee_to_client?: boolean | null;
			is_payment_ach_enabled?: boolean | null;
			is_payment_card_enabled?: boolean | null;
			is_payment_offline_enabled?: boolean | null;
			memo?: string | null;
			customer_message?: string | null;
			issue_date?: CompanyCamJsonValue | null;
			due_date?: CompanyCamJsonValue | null;
			proposal_title?: string | null;
			proposal_identifier?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			line_items?: Array<{
				id?: string | null;
				name?: string | null;
				description?: string | null;
				quantity?: number | null;
				unit_type?: string | null;
				position?: number | null;
				tax_exempt?: boolean | null;
				tax_percentage?: number | null;
				unit_cost_in_cents?: number | null;
				customer_unit_price_in_cents?: number | null;
				markup?: number | null;
				subtotal_in_cents?: number | null;
				created_at?: string | null;
				updated_at?: string | null;
				invoice_id?: string | null;
				source_proposal_item_id?: string | null;
				price_book_item_id?: string | null;
			}> | null;
			discount_amount_in_cents?: number | null;
			discount_percentage?: number | null;
			discount_in_cents?: number | null;
			online_payments_available?: boolean | null;
			public_url?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'invoices.list': {
		data?: Array<{
			id?: string | null;
			company_id?: string | null;
			project_id?: string | null;
			creator_id?: string | null;
			proposal_id?: string | null;
			identifier?: string | null;
			status?: string | null;
			displayable_status?: string | null;
			invoice_type?: string | null;
			contact_name?: string | null;
			contact_email?: string | null;
			contact_phone_number?: string | null;
			contact_address_line_1?: string | null;
			contact_address_line_2?: string | null;
			contact_city?: string | null;
			contact_state?: string | null;
			contact_postal_code?: string | null;
			tax_percentage?: number | null;
			subtotal_in_cents?: number | null;
			tax_amount_in_cents?: number | null;
			amount_due_in_cents?: number | null;
			allocation_in_cents?: number | null;
			pass_processing_fee_to_client?: boolean | null;
			is_payment_ach_enabled?: boolean | null;
			is_payment_card_enabled?: boolean | null;
			is_payment_offline_enabled?: boolean | null;
			memo?: string | null;
			customer_message?: string | null;
			issue_date?: string | null;
			due_date?: string | null;
			proposal_title?: string | null;
			proposal_identifier?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			line_items?: Array<{
				id?: string | null;
				name?: string | null;
				description?: string | null;
				quantity?: number | null;
				unit_type?: string | null;
				position?: number | null;
				tax_exempt?: boolean | null;
				tax_percentage?: number | null;
				unit_cost_in_cents?: number | null;
				customer_unit_price_in_cents?: number | null;
				markup?: number | null;
				subtotal_in_cents?: number | null;
				created_at?: string | null;
				updated_at?: string | null;
				invoice_id?: string | null;
				source_proposal_item_id?: string | null;
				price_book_item_id?: string | null;
			}> | null;
			discount_amount_in_cents?: number | null;
			discount_percentage?: number | null;
			discount_in_cents?: number | null;
			online_payments_available?: boolean | null;
			public_url?: string | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: CompanyCamJsonValue | null;
			prev_cursor?: string | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'invoices.markPaid': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			project_id?: string | null;
			creator_id?: string | null;
			proposal_id?: CompanyCamJsonValue | null;
			identifier?: string | null;
			status?: string | null;
			displayable_status?: string | null;
			invoice_type?: CompanyCamJsonValue | null;
			contact_name?: CompanyCamJsonValue | null;
			contact_email?: CompanyCamJsonValue | null;
			contact_phone_number?: CompanyCamJsonValue | null;
			contact_address_line_1?: CompanyCamJsonValue | null;
			contact_address_line_2?: CompanyCamJsonValue | null;
			contact_city?: CompanyCamJsonValue | null;
			contact_state?: CompanyCamJsonValue | null;
			contact_postal_code?: CompanyCamJsonValue | null;
			tax_percentage?: number | null;
			subtotal_in_cents?: number | null;
			discount_amount_in_cents?: number | null;
			discount_percentage?: number | null;
			discount_in_cents?: number | null;
			tax_amount_in_cents?: number | null;
			amount_due_in_cents?: number | null;
			allocation_in_cents?: number | null;
			pass_processing_fee_to_client?: boolean | null;
			is_payment_ach_enabled?: boolean | null;
			is_payment_card_enabled?: boolean | null;
			is_payment_offline_enabled?: boolean | null;
			online_payments_available?: boolean | null;
			public_url?: string | null;
			memo?: CompanyCamJsonValue | null;
			customer_message?: CompanyCamJsonValue | null;
			issue_date?: string | null;
			due_date?: string | null;
			proposal_title?: CompanyCamJsonValue | null;
			proposal_identifier?: CompanyCamJsonValue | null;
			created_at?: string | null;
			updated_at?: string | null;
			line_items?: Array<CompanyCamJsonValue> | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'invoices.open': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			project_id?: string | null;
			creator_id?: string | null;
			proposal_id?: CompanyCamJsonValue | null;
			identifier?: string | null;
			status?: string | null;
			displayable_status?: string | null;
			invoice_type?: CompanyCamJsonValue | null;
			contact_name?: CompanyCamJsonValue | null;
			contact_email?: CompanyCamJsonValue | null;
			contact_phone_number?: CompanyCamJsonValue | null;
			contact_address_line_1?: CompanyCamJsonValue | null;
			contact_address_line_2?: CompanyCamJsonValue | null;
			contact_city?: CompanyCamJsonValue | null;
			contact_state?: CompanyCamJsonValue | null;
			contact_postal_code?: CompanyCamJsonValue | null;
			tax_percentage?: number | null;
			subtotal_in_cents?: number | null;
			discount_amount_in_cents?: number | null;
			discount_percentage?: number | null;
			discount_in_cents?: number | null;
			tax_amount_in_cents?: number | null;
			amount_due_in_cents?: number | null;
			allocation_in_cents?: number | null;
			pass_processing_fee_to_client?: boolean | null;
			is_payment_ach_enabled?: boolean | null;
			is_payment_card_enabled?: boolean | null;
			is_payment_offline_enabled?: boolean | null;
			online_payments_available?: boolean | null;
			public_url?: string | null;
			memo?: CompanyCamJsonValue | null;
			customer_message?: CompanyCamJsonValue | null;
			issue_date?: string | null;
			due_date?: string | null;
			proposal_title?: CompanyCamJsonValue | null;
			proposal_identifier?: CompanyCamJsonValue | null;
			created_at?: string | null;
			updated_at?: string | null;
			line_items?: Array<CompanyCamJsonValue> | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'invoices.send': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			project_id?: string | null;
			creator_id?: string | null;
			proposal_id?: CompanyCamJsonValue | null;
			identifier?: string | null;
			status?: string | null;
			displayable_status?: string | null;
			invoice_type?: CompanyCamJsonValue | null;
			contact_name?: CompanyCamJsonValue | null;
			contact_email?: CompanyCamJsonValue | null;
			contact_phone_number?: CompanyCamJsonValue | null;
			contact_address_line_1?: CompanyCamJsonValue | null;
			contact_address_line_2?: CompanyCamJsonValue | null;
			contact_city?: CompanyCamJsonValue | null;
			contact_state?: CompanyCamJsonValue | null;
			contact_postal_code?: CompanyCamJsonValue | null;
			tax_percentage?: number | null;
			subtotal_in_cents?: number | null;
			discount_amount_in_cents?: number | null;
			discount_percentage?: number | null;
			discount_in_cents?: number | null;
			tax_amount_in_cents?: number | null;
			amount_due_in_cents?: number | null;
			allocation_in_cents?: number | null;
			pass_processing_fee_to_client?: boolean | null;
			is_payment_ach_enabled?: boolean | null;
			is_payment_card_enabled?: boolean | null;
			is_payment_offline_enabled?: boolean | null;
			online_payments_available?: boolean | null;
			public_url?: string | null;
			memo?: CompanyCamJsonValue | null;
			customer_message?: CompanyCamJsonValue | null;
			issue_date?: string | null;
			due_date?: string | null;
			proposal_title?: CompanyCamJsonValue | null;
			proposal_identifier?: CompanyCamJsonValue | null;
			created_at?: string | null;
			updated_at?: string | null;
			line_items?: Array<CompanyCamJsonValue> | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'invoices.update': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			project_id?: string | null;
			creator_id?: string | null;
			proposal_id?: string | null;
			identifier?: string | null;
			status?: string | null;
			displayable_status?: string | null;
			invoice_type?: string | null;
			contact_name?: string | null;
			contact_email?: string | null;
			contact_phone_number?: string | null;
			contact_address_line_1?: string | null;
			contact_address_line_2?: string | null;
			contact_city?: string | null;
			contact_state?: string | null;
			contact_postal_code?: string | null;
			tax_percentage?: number | null;
			subtotal_in_cents?: number | null;
			tax_amount_in_cents?: number | null;
			amount_due_in_cents?: number | null;
			allocation_in_cents?: number | null;
			pass_processing_fee_to_client?: boolean | null;
			is_payment_ach_enabled?: boolean | null;
			is_payment_card_enabled?: boolean | null;
			is_payment_offline_enabled?: boolean | null;
			memo?: string | null;
			customer_message?: string | null;
			issue_date?: string | null;
			due_date?: string | null;
			proposal_title?: string | null;
			proposal_identifier?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			line_items?: Array<{
				id?: string | null;
				name?: string | null;
				description?: string | null;
				quantity?: number | null;
				unit_type?: string | null;
				position?: number | null;
				tax_exempt?: boolean | null;
				tax_percentage?: number | null;
				unit_cost_in_cents?: number | null;
				customer_unit_price_in_cents?: number | null;
				markup?: number | null;
				subtotal_in_cents?: number | null;
				created_at?: string | null;
				updated_at?: string | null;
				invoice_id?: string | null;
				source_proposal_item_id?: string | null;
				price_book_item_id?: string | null;
			}> | null;
			discount_amount_in_cents?: number | null;
			discount_percentage?: number | null;
			discount_in_cents?: number | null;
			online_payments_available?: boolean | null;
			public_url?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'invoices.void': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			project_id?: string | null;
			creator_id?: string | null;
			proposal_id?: CompanyCamJsonValue | null;
			identifier?: string | null;
			status?: string | null;
			displayable_status?: string | null;
			invoice_type?: CompanyCamJsonValue | null;
			contact_name?: CompanyCamJsonValue | null;
			contact_email?: CompanyCamJsonValue | null;
			contact_phone_number?: CompanyCamJsonValue | null;
			contact_address_line_1?: CompanyCamJsonValue | null;
			contact_address_line_2?: CompanyCamJsonValue | null;
			contact_city?: CompanyCamJsonValue | null;
			contact_state?: CompanyCamJsonValue | null;
			contact_postal_code?: CompanyCamJsonValue | null;
			tax_percentage?: number | null;
			subtotal_in_cents?: number | null;
			discount_amount_in_cents?: number | null;
			discount_percentage?: number | null;
			discount_in_cents?: number | null;
			tax_amount_in_cents?: number | null;
			amount_due_in_cents?: number | null;
			allocation_in_cents?: number | null;
			pass_processing_fee_to_client?: boolean | null;
			is_payment_ach_enabled?: boolean | null;
			is_payment_card_enabled?: boolean | null;
			is_payment_offline_enabled?: boolean | null;
			online_payments_available?: boolean | null;
			public_url?: string | null;
			memo?: CompanyCamJsonValue | null;
			customer_message?: CompanyCamJsonValue | null;
			issue_date?: string | null;
			due_date?: string | null;
			proposal_title?: CompanyCamJsonValue | null;
			proposal_identifier?: CompanyCamJsonValue | null;
			created_at?: string | null;
			updated_at?: string | null;
			line_items?: Array<CompanyCamJsonValue> | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			void_warning?: string | null;
		} | null;
	};
	'labels.list': {
		data?: Array<{
			id?: string | null;
			company_id?: string | null;
			display_value?: string | null;
			value?: string | null;
			tag_type?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: CompanyCamJsonValue | null;
			prev_cursor?: CompanyCamJsonValue | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'legacyChecklistTemplates.get': {
		data?: {
			id?: string | null;
			name?: string | null;
			description?: string | null;
			category?: string | null;
			sections_count?: number | null;
			tasks_count?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			sections?: Array<{
				id?: string | null;
				title?: string | null;
				position?: number | null;
				skippable?: boolean | null;
				tasks?: Array<{
					id?: string | null;
					title?: string | null;
					description?: string | null;
					position?: number | null;
					photo_capture_required?: boolean | null;
					sub_tasks?: Array<{
						id?: string | null;
						label?: string | null;
						answer_type?: string | null;
						answer_options?: Array<string> | null;
						position?: number | null;
					}> | null;
				}> | null;
			}> | null;
			tasks?: Array<{
				id?: string | null;
				title?: string | null;
				description?: string | null;
				position?: number | null;
				photo_capture_required?: boolean | null;
				sub_tasks?: Array<CompanyCamJsonValue> | null;
			}> | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'legacyChecklistTemplates.list': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
			description?: string | null;
			category?: CompanyCamJsonValue | null;
			sections_count?: number | null;
			tasks_count?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: CompanyCamJsonValue | null;
			prev_cursor?: CompanyCamJsonValue | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'legacyChecklists.list': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
			category?: CompanyCamJsonValue | null;
			project_id?: string | null;
			template_id?: CompanyCamJsonValue | null;
			is_populating?: boolean | null;
			completed?: boolean | null;
			completed_at?: CompanyCamJsonValue | null;
			tasks_count?: number | null;
			tasks_completed_count?: number | null;
			tasks_skipped_count?: number | null;
			completion_percentage?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: CompanyCamJsonValue | null;
			prev_cursor?: CompanyCamJsonValue | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'pages.delete': {
		/** CompanyCam accepted the call; it answered with no body. */
		success: true;
	};
	'pages.get': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			project_id?: string | null;
			type?: string | null;
			title?: string | null;
			draft?: boolean | null;
			shared?: boolean | null;
			share_url?: string | null;
			access_limited?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			creator?: {
				id?: string | null;
				name?: string | null;
				email_address?: string | null;
			} | null;
			last_edited_by?: {
				id?: string | null;
				name?: string | null;
				email_address?: string | null;
			} | null;
			raw_content?: string | null;
			tiptap_content?: {
				type?: string | null;
				content?: Array<{
					type?: string | null;
					attrs?: {
						level?: number | null;
						language?: string | null;
						id?: string | null;
						src?: string | null;
					} | null;
					content?: Array<{
						text?: string | null;
						type?: string | null;
						marks?: Array<{
							type?: string | null;
						}> | null;
						content?: Array<{
							type?: string | null;
							content?: Array<{
								text?: string | null;
								type?: string | null;
							}> | null;
						}> | null;
						attrs?: {
							checked?: boolean | null;
						} | null;
					}> | null;
				}> | null;
			} | null;
			folder_id?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'pages.list': {
		data?: Array<{
			id?: string | null;
			company_id?: string | null;
			project_id?: string | null;
			type?: string | null;
			title?: string | null;
			draft?: boolean | null;
			shared?: boolean | null;
			share_url?: string | null;
			access_limited?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			creator?: {
				id?: string | null;
				name?: string | null;
				email_address?: string | null;
			} | null;
			last_edited_by?: {
				id?: string | null;
				name?: string | null;
				email_address?: string | null;
			} | null;
			raw_content?: string | null;
			tiptap_content?: {
				type?: string | null;
				content?: Array<{
					type?: string | null;
					attrs?: {
						level?: number | null;
						language?: string | null;
						id?: string | null;
						src?: string | null;
					} | null;
					content?: Array<{
						text?: string | null;
						type?: string | null;
						marks?: Array<{
							type?: string | null;
						}> | null;
						content?: Array<{
							type?: string | null;
							content?: Array<{
								text?: string | null;
								type?: string | null;
							}> | null;
						}> | null;
						attrs?: {
							checked?: boolean | null;
						} | null;
					}> | null;
				}> | null;
			} | null;
			folder_id?: string | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: string | null;
			prev_cursor?: string | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'pages.update': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			project_id?: string | null;
			type?: string | null;
			title?: string | null;
			draft?: boolean | null;
			shared?: boolean | null;
			share_url?: string | null;
			access_limited?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			creator?: {
				id?: string | null;
				name?: string | null;
				email_address?: string | null;
			} | null;
			last_edited_by?: {
				id?: string | null;
				name?: string | null;
				email_address?: string | null;
			} | null;
			folder_id?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'phaseProjects.list': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
			display_title?: string | null;
			display_subtitle?: string | null;
			address?: string | null;
			coordinates?: {
				lat?: number | null;
				lon?: number | null;
			} | null;
			customer_name?: CompanyCamJsonValue | null;
			customer_is_company?: CompanyCamJsonValue | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: CompanyCamJsonValue | null;
			prev_cursor?: CompanyCamJsonValue | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'photoComments.create': {
		data?: {
			id?: string | null;
			commentable_id?: string | null;
			commentable_type?: string | null;
			creator_id?: string | null;
			creator_type?: string | null;
			creator_name?: string | null;
			status?: string | null;
			content?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			mentions?: Array<{
				type?: string | null;
				id?: string | null;
				name?: string | null;
			}> | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'photoComments.list': {
		data?: Array<{
			id?: string | null;
			commentable_id?: string | null;
			commentable_type?: string | null;
			creator_id?: string | null;
			creator_type?: string | null;
			creator_name?: string | null;
			status?: string | null;
			content?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			mentions?: Array<CompanyCamJsonValue> | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: CompanyCamJsonValue | null;
			prev_cursor?: CompanyCamJsonValue | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'photoDescriptions.create': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			creator_id?: string | null;
			creator_type?: string | null;
			creator_name?: string | null;
			project_id?: string | null;
			coordinates?: {
				lat?: number | null;
				lon?: number | null;
			} | null;
			status?: string | null;
			uris?: Array<{
				type?: string | null;
				uri?: string | null;
				url?: string | null;
			}> | null;
			hash?: CompanyCamJsonValue | null;
			internal?: boolean | null;
			origin?: string | null;
			photo_url?: string | null;
			comment_count?: number | null;
			has_comments?: boolean | null;
			captured_at?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			processing_status?: string | null;
			description?: {
				id?: string | null;
				html_content?: string | null;
				plain_text_content?: string | null;
			} | null;
			heading?: number | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'photoTags.create': {
		data?: Array<{
			id?: string | null;
			company_id?: string | null;
			display_value?: string | null;
			value?: string | null;
			tag_type?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'photoTags.list': {
		data?: Array<{
			id?: string | null;
			company_id?: string | null;
			display_value?: string | null;
			value?: string | null;
			tag_type?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: CompanyCamJsonValue | null;
			prev_cursor?: CompanyCamJsonValue | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'photos.delete': {
		/** CompanyCam accepted the call; it answered with no body. */
		success: true;
	};
	'photos.get': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			creator_id?: string | null;
			creator_type?: string | null;
			creator_name?: string | null;
			project_id?: string | null;
			coordinates?: {
				lat?: number | null;
				lon?: number | null;
			} | null;
			status?: string | null;
			uris?: Array<{
				type?: string | null;
				uri?: string | null;
				url?: string | null;
			}> | null;
			hash?: CompanyCamJsonValue | null;
			internal?: boolean | null;
			origin?: string | null;
			photo_url?: string | null;
			comment_count?: number | null;
			has_comments?: boolean | null;
			captured_at?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			processing_status?: string | null;
			description?: {
				id?: string | null;
				html_content?: string | null;
				plain_text_content?: string | null;
			} | null;
			comments?: Array<{
				id?: string | null;
				commentable_id?: string | null;
				commentable_type?: string | null;
				creator_id?: string | null;
				creator_type?: string | null;
				creator_name?: string | null;
				status?: string | null;
				content?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
				mentions?: Array<CompanyCamJsonValue> | null;
			}> | null;
			tags?: Array<{
				id?: string | null;
				company_id?: string | null;
				display_value?: string | null;
				value?: string | null;
				tag_type?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
			annotations?: {
				text?: Array<string> | null;
				stickers?: Array<string> | null;
				shapes?: Array<{
					type?: string | null;
					count?: number | null;
				}> | null;
			} | null;
			/** Machine-written summary of the photo, present only with `?include=ai_description`. `status` is `available`, `pending` (a recent photo with no summary yet) or `unavailable` (an older photo with no summary). `summary` is null unless `available`. */
			ai_description?: {
				status?: string | null;
				summary?: string | null;
			} | null;
			heading?: number | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'photos.list': {
		data?: Array<{
			id?: string | null;
			company_id?: string | null;
			creator_id?: string | null;
			creator_type?: string | null;
			creator_name?: string | null;
			project_id?: string | null;
			coordinates?: {
				lat?: number | null;
				lon?: number | null;
			} | null;
			status?: string | null;
			uris?: Array<{
				type?: string | null;
				uri?: string | null;
				url?: string | null;
			}> | null;
			hash?: CompanyCamJsonValue | null;
			internal?: boolean | null;
			origin?: string | null;
			photo_url?: string | null;
			comment_count?: number | null;
			has_comments?: boolean | null;
			captured_at?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			processing_status?: string | null;
			description?: {
				id?: string | null;
				html_content?: string | null;
				plain_text_content?: string | null;
			} | null;
			comments?: Array<{
				id?: string | null;
				commentable_id?: string | null;
				commentable_type?: string | null;
				creator_id?: string | null;
				creator_type?: string | null;
				creator_name?: string | null;
				status?: string | null;
				content?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
				mentions?: Array<CompanyCamJsonValue> | null;
			}> | null;
			tags?: Array<{
				id?: string | null;
				company_id?: string | null;
				display_value?: string | null;
				value?: string | null;
				tag_type?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
			annotations?: {
				text?: Array<string> | null;
				stickers?: Array<string> | null;
				shapes?: Array<{
					type?: string | null;
					count?: number | null;
				}> | null;
			} | null;
			/** Machine-written summary of the photo, present only with `?include=ai_description`. `status` is `available`, `pending` (a recent photo with no summary yet) or `unavailable` (an older photo with no summary). `summary` is null unless `available`. */
			ai_description?: {
				status?: string | null;
				summary?: string | null;
			} | null;
			heading?: number | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: string | null;
			prev_cursor?: string | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
			total?: number | null;
		} | null;
	};
	'photos.restore': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			creator_id?: string | null;
			creator_type?: string | null;
			creator_name?: string | null;
			project_id?: string | null;
			coordinates?: {
				lat?: number | null;
				lon?: number | null;
			} | null;
			status?: string | null;
			uris?: Array<{
				type?: string | null;
				uri?: string | null;
				url?: string | null;
			}> | null;
			hash?: CompanyCamJsonValue | null;
			internal?: boolean | null;
			origin?: string | null;
			photo_url?: string | null;
			comment_count?: number | null;
			has_comments?: boolean | null;
			captured_at?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			processing_status?: string | null;
			description?: CompanyCamJsonValue | null;
			comments?: Array<{
				id?: string | null;
				commentable_id?: string | null;
				commentable_type?: string | null;
				creator_id?: string | null;
				creator_type?: string | null;
				creator_name?: string | null;
				status?: string | null;
				content?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
			heading?: number | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'photos.update': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			creator_id?: string | null;
			creator_type?: string | null;
			creator_name?: string | null;
			project_id?: string | null;
			coordinates?: {
				lat?: number | null;
				lon?: number | null;
			} | null;
			status?: string | null;
			uris?: Array<{
				type?: string | null;
				uri?: string | null;
				url?: string | null;
			}> | null;
			hash?: CompanyCamJsonValue | null;
			internal?: boolean | null;
			origin?: string | null;
			photo_url?: string | null;
			comment_count?: number | null;
			has_comments?: boolean | null;
			captured_at?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			processing_status?: string | null;
			description?: CompanyCamJsonValue | null;
			heading?: number | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'priceBookItems.create': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			creator_id?: string | null;
			name?: string | null;
			description?: string | null;
			unit_type?: string | null;
			tax_exempt?: boolean | null;
			unit_cost_in_cents?: number | null;
			customer_unit_price_in_cents?: number | null;
			markup?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'priceBookItems.delete': {
		/** CompanyCam accepted the call; it answered with no body. */
		success: true;
	};
	'priceBookItems.get': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			creator_id?: string | null;
			name?: string | null;
			description?: string | null;
			unit_type?: string | null;
			tax_exempt?: boolean | null;
			unit_cost_in_cents?: number | null;
			customer_unit_price_in_cents?: number | null;
			markup?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'priceBookItems.list': {
		data?: Array<{
			id?: string | null;
			company_id?: string | null;
			creator_id?: string | null;
			name?: string | null;
			description?: string | null;
			unit_type?: string | null;
			tax_exempt?: boolean | null;
			unit_cost_in_cents?: number | null;
			customer_unit_price_in_cents?: number | null;
			markup?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: CompanyCamJsonValue | null;
			prev_cursor?: CompanyCamJsonValue | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'priceBookItems.update': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			creator_id?: string | null;
			name?: string | null;
			description?: string | null;
			unit_type?: string | null;
			tax_exempt?: boolean | null;
			unit_cost_in_cents?: number | null;
			customer_unit_price_in_cents?: number | null;
			markup?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'projectAssignedUsers.delete': {
		/** CompanyCam accepted the call; it answered with no body. */
		success: true;
	};
	'projectAssignedUsers.list': {
		data?: Array<{
			id?: string | null;
			company_id?: string | null;
			email_address?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			phone_number?: string | null;
			status?: string | null;
			user_role?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: string | null;
			prev_cursor?: string | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'projectAssignedUsers.update': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			email_address?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			phone_number?: string | null;
			status?: string | null;
			user_role?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'projectChecklists.attachMedia': {
		data?: {
			media?: Array<{
				type?: string | null;
				id?: string | null;
				company_id?: string | null;
				creator_id?: string | null;
				creator_type?: string | null;
				creator_name?: string | null;
				project_id?: string | null;
				coordinates?: {
					lat?: number | null;
					lon?: number | null;
				} | null;
				status?: string | null;
				uris?: Array<{
					type?: string | null;
					uri?: string | null;
					url?: string | null;
				}> | null;
				hash?: CompanyCamJsonValue | null;
				internal?: boolean | null;
				origin?: string | null;
				photo_url?: string | null;
				comment_count?: number | null;
				has_comments?: boolean | null;
				captured_at?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
				processing_status?: string | null;
				description?: CompanyCamJsonValue | null;
				playback_url?: string | null;
				format?: string | null;
				thumbnail_urls?: {
					large?: string | null;
					medium?: string | null;
					small?: string | null;
				} | null;
				duration?: number | null;
				heading?: CompanyCamJsonValue | null;
			}> | null;
			failures?: Array<{
				id?: string | null;
				type?: string | null;
				errors?: Array<string> | null;
			}> | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'projectChecklists.create': {
		data?: {
			id?: string | null;
			title?: string | null;
			description?: string | null;
			checklist_type?: string | null;
			owner_id?: string | null;
			owner_type?: string | null;
			creator_id?: string | null;
			creator_type?: string | null;
			instantiated_from_id?: CompanyCamJsonValue | null;
			is_populating?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			assigned_users?: Array<{
				id?: string | null;
				first_name?: string | null;
				last_name?: string | null;
			}> | null;
			project_name?: string | null;
			fields_count?: number | null;
			fields_completed_count?: number | null;
			total_fields_count?: number | null;
			total_fields_answered_count?: number | null;
			applicable_fields_count?: number | null;
			outstanding_fields_count?: number | null;
			completed_at?: CompanyCamJsonValue | null;
			fields?: Array<CompanyCamJsonValue> | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			view?: string | null;
			view_requested?: string | null;
			fields_returned?: number | null;
		} | null;
	};
	'projectChecklists.createFromTemplate': {
		data?: {
			job_id?: string | null;
			checklist?: {
				id?: string | null;
				title?: string | null;
				description?: string | null;
				checklist_type?: string | null;
				owner_id?: string | null;
				owner_type?: string | null;
				creator_id?: string | null;
				creator_type?: string | null;
				instantiated_from_id?: string | null;
				is_populating?: boolean | null;
				created_at?: string | null;
				updated_at?: string | null;
				assigned_users?: Array<{
					id?: string | null;
					first_name?: string | null;
					last_name?: string | null;
				}> | null;
			} | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'projectChecklists.delete': {
		/** CompanyCam accepted the call; it answered with no body. */
		success: true;
	};
	'projectChecklists.detachMedia': {
		/** CompanyCam accepted the call; it answered with no body. */
		success: true;
	};
	'projectChecklists.get': {
		data?: {
			id?: string | null;
			title?: string | null;
			description?: CompanyCamJsonValue | null;
			checklist_type?: string | null;
			owner_id?: string | null;
			owner_type?: string | null;
			creator_id?: string | null;
			creator_type?: string | null;
			instantiated_from_id?: string | null;
			is_populating?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			assigned_users?: Array<CompanyCamJsonValue> | null;
			project_name?: string | null;
			fields_count?: number | null;
			fields_completed_count?: number | null;
			completed_at?: CompanyCamJsonValue | null;
			fields?: Array<{
				id?: string | null;
				title?: string | null;
				description?: CompanyCamJsonValue | null;
				position?: number | null;
				field_type?: string | null;
				parent_field_id?: string | null;
				child_field_uuids?: Array<CompanyCamJsonValue> | null;
				required?: boolean | null;
				field_config?: {
					options?: Array<{
						id?: number | null;
						label?: string | null;
					}> | null;
					photo_capture_required?: boolean | null;
				} | null;
				logic?: CompanyCamJsonValue | null;
				completed?: boolean | null;
				completed_at?: string | null;
				completed_by_name?: string | null;
				field_response?: {
					value?: (string | number | boolean | Array<number>) | null;
				} | null;
				created_at?: string | null;
				updated_at?: string | null;
				field_response_display?: string | null;
				media?: Array<{
					type?: string | null;
					id?: string | null;
					company_id?: string | null;
					creator_id?: string | null;
					creator_type?: string | null;
					creator_name?: string | null;
					project_id?: string | null;
					coordinates?: {
						lat?: number | null;
						lon?: number | null;
					} | null;
					status?: string | null;
					uris?: Array<{
						type?: string | null;
						uri?: string | null;
						url?: string | null;
					}> | null;
					hash?: CompanyCamJsonValue | null;
					internal?: boolean | null;
					origin?: string | null;
					photo_url?: string | null;
					comment_count?: number | null;
					has_comments?: boolean | null;
					captured_at?: string | null;
					created_at?: string | null;
					updated_at?: string | null;
					processing_status?: string | null;
					description?: {
						id?: string | null;
						html_content?: string | null;
						plain_text_content?: string | null;
					} | null;
					playback_url?: string | null;
					format?: string | null;
					thumbnail_urls?: {
						large?: string | null;
						medium?: string | null;
						small?: string | null;
					} | null;
					duration?: number | null;
					heading?: number | null;
				}> | null;
				assigned_users?: Array<{
					id?: string | null;
					first_name?: string | null;
					last_name?: string | null;
				}> | null;
			}> | null;
			total_fields_count?: number | null;
			total_fields_answered_count?: number | null;
			applicable_fields_count?: number | null;
			outstanding_fields_count?: number | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			view?: string | null;
			view_requested?: string | null;
			fields_returned?: number | null;
		} | null;
	};
	'projectChecklists.list': {
		data?: Array<{
			id?: string | null;
			title?: string | null;
			description?: CompanyCamJsonValue | null;
			checklist_type?: string | null;
			owner_id?: string | null;
			owner_type?: string | null;
			creator_id?: string | null;
			creator_type?: string | null;
			instantiated_from_id?: string | null;
			is_populating?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			assigned_users?: Array<CompanyCamJsonValue> | null;
			project_name?: string | null;
			fields_count?: number | null;
			fields_completed_count?: number | null;
			completed_at?: CompanyCamJsonValue | null;
			total_fields_count?: number | null;
			total_fields_answered_count?: number | null;
			applicable_fields_count?: number | null;
			outstanding_fields_count?: number | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: CompanyCamJsonValue | null;
			prev_cursor?: CompanyCamJsonValue | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'projectChecklists.reorderMedia': {
		data?: {
			media?: Array<{
				type?: string | null;
				id?: string | null;
				company_id?: string | null;
				creator_id?: string | null;
				creator_type?: string | null;
				creator_name?: string | null;
				project_id?: string | null;
				coordinates?: {
					lat?: number | null;
					lon?: number | null;
				} | null;
				status?: string | null;
				internal?: boolean | null;
				playback_url?: string | null;
				format?: string | null;
				thumbnail_urls?: {
					large?: string | null;
					medium?: string | null;
					small?: string | null;
				} | null;
				duration?: number | null;
				captured_at?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
				uris?: Array<{
					type?: string | null;
					uri?: string | null;
					url?: string | null;
				}> | null;
				hash?: CompanyCamJsonValue | null;
				origin?: string | null;
				photo_url?: string | null;
				comment_count?: number | null;
				has_comments?: boolean | null;
				processing_status?: string | null;
				description?: CompanyCamJsonValue | null;
				heading?: CompanyCamJsonValue | null;
			}> | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'projectChecklists.update': {
		data?: {
			id?: string | null;
			title?: string | null;
			description?: CompanyCamJsonValue | null;
			checklist_type?: string | null;
			owner_id?: string | null;
			owner_type?: string | null;
			creator_id?: string | null;
			creator_type?: string | null;
			instantiated_from_id?: string | null;
			is_populating?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			assigned_users?: Array<CompanyCamJsonValue> | null;
			project_name?: string | null;
			fields_count?: number | null;
			fields_completed_count?: number | null;
			total_fields_count?: number | null;
			total_fields_answered_count?: number | null;
			completed_at?: CompanyCamJsonValue | null;
			fields?: Array<{
				id?: string | null;
				title?: string | null;
				description?: CompanyCamJsonValue | null;
				position?: number | null;
				field_type?: string | null;
				parent_field_id?: CompanyCamJsonValue | null;
				required?: boolean | null;
				completed?: boolean | null;
				completed_at?: string | null;
				completed_by_name?: string | null;
				field_response?: {
					value?: (string | boolean | Array<number> | number) | null;
				} | null;
				field_response_display?: string | null;
				media?: Array<CompanyCamJsonValue> | null;
				created_at?: string | null;
				updated_at?: string | null;
				child_field_uuids?: Array<CompanyCamJsonValue> | null;
				field_config?: {
					options?: Array<{
						id?: number | null;
						label?: string | null;
					}> | null;
				} | null;
				logic?: CompanyCamJsonValue | null;
			}> | null;
			applicable_fields_count?: number | null;
			outstanding_fields_count?: number | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			view?: string | null;
			view_requested?: string | null;
			fields_returned?: number | null;
		} | null;
	};
	'projectChecklists.updateAssignees': {
		data?: {
			id?: string | null;
			title?: string | null;
			description?: CompanyCamJsonValue | null;
			checklist_type?: string | null;
			owner_id?: string | null;
			owner_type?: string | null;
			creator_id?: string | null;
			creator_type?: string | null;
			instantiated_from_id?: string | null;
			is_populating?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			assigned_users?: Array<{
				id?: string | null;
				first_name?: string | null;
				last_name?: string | null;
			}> | null;
			project_name?: string | null;
			fields_count?: number | null;
			fields_completed_count?: number | null;
			total_fields_count?: number | null;
			total_fields_answered_count?: number | null;
			applicable_fields_count?: number | null;
			outstanding_fields_count?: number | null;
			completed_at?: CompanyCamJsonValue | null;
			fields?: Array<{
				id?: string | null;
				title?: string | null;
				description?: CompanyCamJsonValue | null;
				position?: number | null;
				field_type?: string | null;
				parent_field_id?: CompanyCamJsonValue | null;
				child_field_uuids?: Array<CompanyCamJsonValue> | null;
				required?: boolean | null;
				field_config?: CompanyCamJsonValue | null;
				logic?: CompanyCamJsonValue | null;
				completed?: boolean | null;
				completed_at?: CompanyCamJsonValue | null;
				completed_by_name?: CompanyCamJsonValue | null;
				field_response?: CompanyCamJsonValue | null;
				field_response_display?: CompanyCamJsonValue | null;
				media?: Array<CompanyCamJsonValue> | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			view?: string | null;
			view_requested?: string | null;
			fields_returned?: number | null;
		} | null;
	};
	'projectChecklists.updateDetails': {
		data?: {
			id?: string | null;
			title?: string | null;
			description?: string | null;
			checklist_type?: string | null;
			owner_id?: string | null;
			owner_type?: string | null;
			creator_id?: string | null;
			creator_type?: string | null;
			instantiated_from_id?: string | null;
			is_populating?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			assigned_users?: Array<CompanyCamJsonValue> | null;
			project_name?: string | null;
			fields_count?: number | null;
			fields_completed_count?: number | null;
			total_fields_count?: number | null;
			total_fields_answered_count?: number | null;
			completed_at?: CompanyCamJsonValue | null;
			fields?: Array<{
				id?: string | null;
				title?: string | null;
				description?: CompanyCamJsonValue | null;
				position?: number | null;
				field_type?: string | null;
				parent_field_id?: CompanyCamJsonValue | null;
				required?: boolean | null;
				completed?: boolean | null;
				completed_at?: CompanyCamJsonValue | null;
				completed_by_name?: CompanyCamJsonValue | null;
				field_response?: CompanyCamJsonValue | null;
				field_response_display?: CompanyCamJsonValue | null;
				media?: Array<CompanyCamJsonValue> | null;
				created_at?: string | null;
				updated_at?: string | null;
				child_field_uuids?: Array<CompanyCamJsonValue> | null;
				field_config?: CompanyCamJsonValue | null;
				logic?: CompanyCamJsonValue | null;
			}> | null;
			applicable_fields_count?: number | null;
			outstanding_fields_count?: number | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			view?: string | null;
			view_requested?: string | null;
			fields_returned?: number | null;
		} | null;
	};
	'projectChecklists.updateFieldAssignees': {
		data?: {
			id?: string | null;
			title?: string | null;
			description?: CompanyCamJsonValue | null;
			checklist_type?: string | null;
			owner_id?: string | null;
			owner_type?: string | null;
			creator_id?: string | null;
			creator_type?: string | null;
			instantiated_from_id?: string | null;
			is_populating?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			assigned_users?: Array<CompanyCamJsonValue> | null;
			project_name?: string | null;
			fields_count?: number | null;
			fields_completed_count?: number | null;
			total_fields_count?: number | null;
			total_fields_answered_count?: number | null;
			applicable_fields_count?: number | null;
			outstanding_fields_count?: number | null;
			completed_at?: CompanyCamJsonValue | null;
			fields?: Array<{
				id?: string | null;
				title?: string | null;
				description?: CompanyCamJsonValue | null;
				position?: number | null;
				field_type?: string | null;
				parent_field_id?: CompanyCamJsonValue | null;
				required?: boolean | null;
				completed?: boolean | null;
				completed_at?: CompanyCamJsonValue | null;
				completed_by_name?: CompanyCamJsonValue | null;
				field_response?: CompanyCamJsonValue | null;
				field_response_display?: CompanyCamJsonValue | null;
				assigned_users?: Array<{
					id?: string | null;
					first_name?: string | null;
					last_name?: string | null;
				}> | null;
				media?: Array<CompanyCamJsonValue> | null;
				created_at?: string | null;
				updated_at?: string | null;
				child_field_uuids?: Array<CompanyCamJsonValue> | null;
				field_config?: CompanyCamJsonValue | null;
				logic?: CompanyCamJsonValue | null;
			}> | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			view?: string | null;
			view_requested?: string | null;
			fields_returned?: number | null;
		} | null;
	};
	'projectChecklists.updateStructure': {
		data?: {
			id?: string | null;
			title?: string | null;
			description?: CompanyCamJsonValue | null;
			checklist_type?: string | null;
			owner_id?: string | null;
			owner_type?: string | null;
			creator_id?: string | null;
			creator_type?: string | null;
			instantiated_from_id?: CompanyCamJsonValue | null;
			is_populating?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			assigned_users?: Array<CompanyCamJsonValue> | null;
			project_name?: string | null;
			fields_count?: number | null;
			fields_completed_count?: number | null;
			total_fields_count?: number | null;
			total_fields_answered_count?: number | null;
			applicable_fields_count?: number | null;
			outstanding_fields_count?: number | null;
			completed_at?: CompanyCamJsonValue | null;
			fields?: Array<{
				id?: string | null;
				title?: string | null;
				description?: CompanyCamJsonValue | null;
				position?: number | null;
				field_type?: string | null;
				parent_field_id?: string | null;
				required?: boolean | null;
				completed?: boolean | null;
				completed_at?: CompanyCamJsonValue | null;
				completed_by_name?: CompanyCamJsonValue | null;
				field_response?: CompanyCamJsonValue | null;
				field_response_display?: CompanyCamJsonValue | null;
				media?: Array<CompanyCamJsonValue> | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			view?: string | null;
			view_requested?: string | null;
			fields_returned?: number | null;
			notices?: Array<string> | null;
		} | null;
	};
	'projectCollaborators.list': {
		data?: Array<{
			id?: string | null;
			company_id?: string | null;
			project_id?: string | null;
			project_invitation_id?: string | null;
			permissions?: Array<string> | null;
			accepted_at?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: CompanyCamJsonValue | null;
			prev_cursor?: CompanyCamJsonValue | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'projectComments.create': {
		data?: {
			id?: string | null;
			commentable_id?: string | null;
			commentable_type?: string | null;
			creator_id?: string | null;
			creator_type?: string | null;
			creator_name?: string | null;
			status?: string | null;
			content?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			mentions?: Array<{
				type?: string | null;
				id?: string | null;
				name?: string | null;
			}> | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'projectComments.list': {
		data?: Array<{
			id?: string | null;
			commentable_id?: string | null;
			commentable_type?: string | null;
			creator_id?: string | null;
			creator_type?: string | null;
			creator_name?: string | null;
			status?: string | null;
			content?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			mentions?: Array<CompanyCamJsonValue> | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: CompanyCamJsonValue | null;
			prev_cursor?: CompanyCamJsonValue | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'projectCustomFields.delete': {
		/** CompanyCam accepted the call; it answered with no body. */
		success: true;
	};
	'projectCustomFields.list': {
		data?: Array<{
			key?: string | null;
			name?: string | null;
			type?: string | null;
			/** Typed by the field's `type`: number for `number` and `currency`, boolean for `boolean`, string otherwise. A `currency` value is whole minor units, so read it against the field's `currency` code. Null when the project has no value set. */
			value?: (string | number | boolean) | null;
			currency?: string | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: CompanyCamJsonValue | null;
			prev_cursor?: string | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'projectCustomFields.update': {
		data?: {
			key?: string | null;
			name?: string | null;
			type?: string | null;
			/** Typed by the field's `type`: number for `number` and `currency`, boolean for `boolean`, string otherwise. A `currency` value is whole minor units, so read it against the field's `currency` code. Null when the project has no value set. */
			value?: (string | number | boolean) | null;
			currency?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'projectCustomer.delete': {
		/** CompanyCam accepted the call; it answered with no body. */
		success: true;
	};
	'projectCustomer.get': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			creator_id?: string | null;
			name?: string | null;
			is_company?: boolean | null;
			email?: string | null;
			phone_number?: string | null;
			notes?: CompanyCamJsonValue | null;
			source?: CompanyCamJsonValue | null;
			address?: {
				street_address_1?: string | null;
				street_address_2?: CompanyCamJsonValue | null;
				city?: string | null;
				state?: string | null;
				postal_code?: string | null;
				country?: string | null;
			} | null;
			contacts?: Array<CompanyCamJsonValue> | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'projectCustomer.update': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			creator_id?: string | null;
			name?: string | null;
			is_company?: boolean | null;
			email?: string | null;
			phone_number?: string | null;
			notes?: CompanyCamJsonValue | null;
			source?: CompanyCamJsonValue | null;
			address?: {
				street_address_1?: string | null;
				street_address_2?: CompanyCamJsonValue | null;
				city?: string | null;
				state?: string | null;
				postal_code?: string | null;
				country?: string | null;
			} | null;
			contacts?: Array<CompanyCamJsonValue> | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'projectDocumentFolders.create': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			project_id?: string | null;
			name?: string | null;
			items_count?: number | null;
			creator_id?: string | null;
			creator_type?: string | null;
			creator_name?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'projectDocuments.create': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			byte_size?: number | null;
			content_type?: string | null;
			creator_id?: string | null;
			creator_type?: string | null;
			creator_name?: string | null;
			project_id?: string | null;
			name?: string | null;
			url?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			folder_id?: string | null;
			access_limited?: boolean | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'projectDocuments.list': {
		data?: Array<{
			id?: string | null;
			company_id?: string | null;
			byte_size?: CompanyCamJsonValue | null;
			content_type?: CompanyCamJsonValue | null;
			creator_id?: string | null;
			creator_type?: string | null;
			creator_name?: string | null;
			project_id?: string | null;
			name?: string | null;
			url?: CompanyCamJsonValue | null;
			created_at?: string | null;
			updated_at?: string | null;
			folder_id?: string | null;
			access_limited?: boolean | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: CompanyCamJsonValue | null;
			prev_cursor?: CompanyCamJsonValue | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'projectGroups.create': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			created_by_id?: string | null;
			name?: string | null;
			description?: string | null;
			status?: string | null;
			project_count?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'projectGroups.delete': {
		/** CompanyCam accepted the call; it answered with no body. */
		success: true;
	};
	'projectGroups.get': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			created_by_id?: string | null;
			name?: string | null;
			description?: string | null;
			status?: string | null;
			project_count?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'projectGroups.list': {
		data?: Array<{
			id?: string | null;
			company_id?: string | null;
			created_by_id?: string | null;
			name?: string | null;
			description?: string | null;
			status?: string | null;
			project_count?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: string | null;
			prev_cursor?: CompanyCamJsonValue | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'projectGroups.update': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			created_by_id?: string | null;
			name?: string | null;
			description?: string | null;
			status?: string | null;
			project_count?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'projectInvitations.create': {
		data?: {
			id?: string | null;
			project_id?: string | null;
			invite_url?: string | null;
			status?: string | null;
			creator_id?: string | null;
			creator_type?: string | null;
			creator_name?: string | null;
			accepted_at?: CompanyCamJsonValue | null;
			accepted_by_id?: CompanyCamJsonValue | null;
			expires_at?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'projectInvitations.list': {
		data?: Array<{
			id?: string | null;
			project_id?: string | null;
			status?: string | null;
			creator_id?: string | null;
			creator_type?: string | null;
			creator_name?: string | null;
			accepted_at?: string | null;
			accepted_by_id?: string | null;
			expires_at?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: CompanyCamJsonValue | null;
			prev_cursor?: CompanyCamJsonValue | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'projectLabels.create': {
		data?: Array<{
			id?: string | null;
			company_id?: string | null;
			display_value?: string | null;
			value?: string | null;
			tag_type?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'projectLabels.delete': {
		/** CompanyCam accepted the call; it answered with no body. */
		success: true;
	};
	'projectLabels.list': {
		data?: Array<{
			id?: string | null;
			company_id?: string | null;
			display_value?: string | null;
			value?: string | null;
			tag_type?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: CompanyCamJsonValue | null;
			prev_cursor?: CompanyCamJsonValue | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'projectLegacyChecklists.get': {
		data?: {
			id?: string | null;
			name?: string | null;
			category?: string | null;
			project_id?: string | null;
			template_id?: CompanyCamJsonValue | null;
			is_populating?: boolean | null;
			completed?: boolean | null;
			completed_at?: string | null;
			tasks_count?: number | null;
			tasks_completed_count?: number | null;
			tasks_skipped_count?: number | null;
			completion_percentage?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			sections?: Array<{
				id?: string | null;
				title?: string | null;
				position?: number | null;
				skippable?: boolean | null;
				skipped?: boolean | null;
				skipped_at?: CompanyCamJsonValue | null;
				tasks?: Array<{
					id?: string | null;
					title?: string | null;
					description?: string | null;
					position?: number | null;
					photo_capture_required?: boolean | null;
					completed?: boolean | null;
					completed_at?: string | null;
					completed_by_id?: string | null;
					completed_by_type?: string | null;
					skipped?: boolean | null;
					skipped_at?: CompanyCamJsonValue | null;
					sub_tasks?: Array<{
						id?: string | null;
						label?: string | null;
						answer_type?: string | null;
						answer_options?: Array<string> | null;
						position?: number | null;
						answer_choices?: Array<number> | null;
						answer_text?: string | null;
						completed_at?: string | null;
					}> | null;
				}> | null;
			}> | null;
			tasks?: Array<{
				id?: string | null;
				title?: string | null;
				description?: string | null;
				position?: number | null;
				photo_capture_required?: boolean | null;
				completed?: boolean | null;
				completed_at?: CompanyCamJsonValue | null;
				completed_by_id?: CompanyCamJsonValue | null;
				completed_by_type?: CompanyCamJsonValue | null;
				skipped?: boolean | null;
				skipped_at?: CompanyCamJsonValue | null;
				sub_tasks?: Array<CompanyCamJsonValue> | null;
			}> | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'projectLegacyChecklists.list': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
			category?: string | null;
			project_id?: string | null;
			template_id?: CompanyCamJsonValue | null;
			is_populating?: boolean | null;
			completed?: boolean | null;
			completed_at?: CompanyCamJsonValue | null;
			tasks_count?: number | null;
			tasks_completed_count?: number | null;
			tasks_skipped_count?: number | null;
			completion_percentage?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: CompanyCamJsonValue | null;
			prev_cursor?: CompanyCamJsonValue | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'projectPages.create': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			project_id?: string | null;
			type?: CompanyCamJsonValue | null;
			title?: string | null;
			draft?: boolean | null;
			shared?: boolean | null;
			share_url?: string | null;
			access_limited?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			creator?: {
				id?: string | null;
				name?: string | null;
				email_address?: string | null;
			} | null;
			last_edited_by?: {
				id?: string | null;
				name?: string | null;
				email_address?: string | null;
			} | null;
			folder_id?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'projectPages.list': {
		data?: Array<{
			id?: string | null;
			company_id?: string | null;
			project_id?: string | null;
			type?: string | null;
			title?: string | null;
			draft?: boolean | null;
			shared?: boolean | null;
			share_url?: string | null;
			access_limited?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			creator?: {
				id?: string | null;
				name?: string | null;
				email_address?: string | null;
			} | null;
			last_edited_by?: {
				id?: string | null;
				name?: string | null;
				email_address?: string | null;
			} | null;
			folder_id?: string | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: string | null;
			prev_cursor?: string | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'projectPhotoTags.list': {
		data?: Array<{
			id?: string | null;
			company_id?: string | null;
			display_value?: string | null;
			value?: string | null;
			tag_type?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: CompanyCamJsonValue | null;
			prev_cursor?: CompanyCamJsonValue | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'projectPhotos.create': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			creator_id?: string | null;
			creator_type?: string | null;
			creator_name?: string | null;
			project_id?: string | null;
			coordinates?: {
				lat?: number | null;
				lon?: number | null;
			} | null;
			status?: string | null;
			uris?: Array<{
				type?: string | null;
				uri?: string | null;
				url?: string | null;
			}> | null;
			hash?: CompanyCamJsonValue | null;
			internal?: boolean | null;
			origin?: string | null;
			photo_url?: string | null;
			comment_count?: number | null;
			has_comments?: boolean | null;
			captured_at?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			processing_status?: string | null;
			description?: {
				id?: string | null;
				html_content?: string | null;
				plain_text_content?: string | null;
			} | null;
			heading?: number | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'projectPhotos.list': {
		data?: Array<{
			id?: string | null;
			company_id?: string | null;
			creator_id?: string | null;
			creator_type?: string | null;
			creator_name?: string | null;
			project_id?: string | null;
			coordinates?: {
				lat?: number | null;
				lon?: number | null;
			} | null;
			status?: string | null;
			uris?: Array<{
				type?: string | null;
				uri?: string | null;
				url?: string | null;
			}> | null;
			hash?: CompanyCamJsonValue | null;
			internal?: boolean | null;
			origin?: string | null;
			photo_url?: string | null;
			comment_count?: number | null;
			has_comments?: boolean | null;
			captured_at?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			processing_status?: string | null;
			description?: {
				id?: string | null;
				html_content?: string | null;
				plain_text_content?: string | null;
			} | null;
			heading?: number | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: string | null;
			prev_cursor?: string | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
			total?: number | null;
		} | null;
	};
	'projectPhotos.upload': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			creator_id?: string | null;
			creator_type?: string | null;
			creator_name?: string | null;
			project_id?: string | null;
			coordinates?: {
				lat?: number | null;
				lon?: number | null;
			} | null;
			status?: string | null;
			uris?: Array<{
				type?: string | null;
				uri?: string | null;
				url?: string | null;
			}> | null;
			hash?: CompanyCamJsonValue | null;
			internal?: boolean | null;
			origin?: string | null;
			photo_url?: string | null;
			comment_count?: number | null;
			has_comments?: boolean | null;
			captured_at?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			processing_status?: string | null;
			description?: {
				id?: string | null;
				html_content?: string | null;
				plain_text_content?: string | null;
			} | null;
			heading?: number | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'projectProjectTasks.create': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			project_id?: string | null;
			project_task_list_id?: string | null;
			uuid?: string | null;
			details?: string | null;
			position?: number | null;
			status?: string | null;
			completed?: boolean | null;
			created_by_id?: string | null;
			completed_by_id?: string | null;
			last_updated_by_id?: string | null;
			completed_at?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			assigned_users?: Array<{
				id?: string | null;
				company_id?: string | null;
				email_address?: string | null;
				first_name?: string | null;
				last_name?: string | null;
				phone_number?: string | null;
				status?: string | null;
				user_role?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
			photos?: Array<CompanyCamJsonValue> | null;
			videos?: Array<CompanyCamJsonValue> | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'projectProjectTasks.delete': {
		/** CompanyCam accepted the call; it answered with no body. */
		success: true;
	};
	'projectProjectTasks.get': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			project_id?: string | null;
			project_task_list_id?: string | null;
			uuid?: string | null;
			details?: string | null;
			position?: number | null;
			status?: string | null;
			completed?: boolean | null;
			created_by_id?: string | null;
			completed_by_id?: CompanyCamJsonValue | null;
			last_updated_by_id?: CompanyCamJsonValue | null;
			completed_at?: CompanyCamJsonValue | null;
			created_at?: string | null;
			updated_at?: string | null;
			assigned_users?: Array<CompanyCamJsonValue> | null;
			photos?: Array<CompanyCamJsonValue> | null;
			videos?: Array<CompanyCamJsonValue> | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'projectProjectTasks.list': {
		data?: Array<{
			id?: string | null;
			company_id?: string | null;
			project_id?: string | null;
			project_task_list_id?: string | null;
			uuid?: string | null;
			details?: string | null;
			position?: number | null;
			status?: string | null;
			completed?: boolean | null;
			created_by_id?: string | null;
			completed_by_id?: CompanyCamJsonValue | null;
			last_updated_by_id?: CompanyCamJsonValue | null;
			completed_at?: CompanyCamJsonValue | null;
			created_at?: string | null;
			updated_at?: string | null;
			assigned_users?: Array<{
				id?: string | null;
				company_id?: string | null;
				email_address?: string | null;
				first_name?: string | null;
				last_name?: string | null;
				phone_number?: string | null;
				status?: string | null;
				user_role?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
			photos?: Array<{
				id?: string | null;
				company_id?: string | null;
				creator_id?: string | null;
				creator_type?: string | null;
				creator_name?: string | null;
				project_id?: string | null;
				coordinates?: {
					lat?: number | null;
					lon?: number | null;
				} | null;
				status?: string | null;
				uris?: Array<{
					type?: string | null;
					uri?: string | null;
					url?: string | null;
				}> | null;
				hash?: CompanyCamJsonValue | null;
				internal?: boolean | null;
				origin?: string | null;
				photo_url?: string | null;
				comment_count?: number | null;
				has_comments?: boolean | null;
				captured_at?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
				processing_status?: string | null;
				description?: {
					id?: string | null;
					html_content?: string | null;
					plain_text_content?: string | null;
				} | null;
				heading?: number | null;
			}> | null;
			videos?: Array<{
				id?: string | null;
				company_id?: string | null;
				creator_id?: string | null;
				creator_type?: string | null;
				creator_name?: string | null;
				project_id?: string | null;
				coordinates?: {
					lat?: number | null;
					lon?: number | null;
				} | null;
				status?: string | null;
				internal?: boolean | null;
				playback_url?: string | null;
				format?: string | null;
				thumbnail_urls?: {
					large?: string | null;
					medium?: string | null;
					small?: string | null;
				} | null;
				duration?: number | null;
				captured_at?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: CompanyCamJsonValue | null;
			prev_cursor?: CompanyCamJsonValue | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'projectProjectTasks.update': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			project_id?: string | null;
			project_task_list_id?: string | null;
			uuid?: string | null;
			details?: string | null;
			position?: number | null;
			status?: string | null;
			completed?: boolean | null;
			created_by_id?: string | null;
			completed_by_id?: string | null;
			last_updated_by_id?: string | null;
			completed_at?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			assigned_users?: Array<{
				id?: string | null;
				company_id?: string | null;
				email_address?: string | null;
				first_name?: string | null;
				last_name?: string | null;
				phone_number?: string | null;
				status?: string | null;
				user_role?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
			photos?: Array<CompanyCamJsonValue> | null;
			videos?: Array<CompanyCamJsonValue> | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'projectProjectTemplate.get': {
		data?: {
			id?: string | null;
			name?: string | null;
			description?: string | null;
			default?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			components?: {
				labels?: Array<CompanyCamJsonValue> | null;
				legacy_checklist_templates?: Array<CompanyCamJsonValue> | null;
				conditional_checklist_templates?: Array<CompanyCamJsonValue> | null;
				document_templates?: Array<CompanyCamJsonValue> | null;
				page_templates?: Array<CompanyCamJsonValue> | null;
			} | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'projectProjectTemplate.update': {
		data?: {
			id?: string | null;
			name?: string | null;
			description?: string | null;
			default?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			components?: {
				labels?: Array<CompanyCamJsonValue> | null;
				legacy_checklist_templates?: Array<CompanyCamJsonValue> | null;
				conditional_checklist_templates?: Array<CompanyCamJsonValue> | null;
				document_templates?: Array<CompanyCamJsonValue> | null;
				page_templates?: Array<CompanyCamJsonValue> | null;
			} | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'projectTemplates.create': {
		data?: {
			id?: string | null;
			name?: string | null;
			description?: string | null;
			default?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			components?: {
				labels?: Array<{
					id?: string | null;
					name?: string | null;
				}> | null;
				legacy_checklist_templates?: Array<{
					id?: string | null;
					name?: string | null;
				}> | null;
				conditional_checklist_templates?: Array<{
					id?: string | null;
					name?: string | null;
				}> | null;
				document_templates?: Array<{
					id?: string | null;
					name?: string | null;
				}> | null;
				page_templates?: Array<{
					id?: string | null;
					name?: string | null;
				}> | null;
			} | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'projectTemplates.get': {
		data?: {
			id?: string | null;
			name?: string | null;
			description?: string | null;
			default?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			components?: {
				labels?: Array<{
					id?: string | null;
					name?: string | null;
				}> | null;
				legacy_checklist_templates?: Array<{
					id?: string | null;
					name?: string | null;
				}> | null;
				conditional_checklist_templates?: Array<{
					id?: string | null;
					name?: string | null;
				}> | null;
				document_templates?: Array<{
					id?: string | null;
					name?: string | null;
				}> | null;
				page_templates?: Array<{
					id?: string | null;
					name?: string | null;
				}> | null;
			} | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'projectTemplates.list': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
			description?: string | null;
			default?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: string | null;
			prev_cursor?: string | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
			total?: number | null;
		} | null;
	};
	'projectTemplates.update': {
		data?: {
			id?: string | null;
			name?: string | null;
			description?: string | null;
			default?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			components?: {
				labels?: Array<{
					id?: string | null;
					name?: string | null;
				}> | null;
				legacy_checklist_templates?: Array<{
					id?: string | null;
					name?: string | null;
				}> | null;
				conditional_checklist_templates?: Array<{
					id?: string | null;
					name?: string | null;
				}> | null;
				document_templates?: Array<{
					id?: string | null;
					name?: string | null;
				}> | null;
				page_templates?: Array<{
					id?: string | null;
					name?: string | null;
				}> | null;
			} | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'projectVideos.list': {
		data?: Array<{
			id?: string | null;
			company_id?: string | null;
			creator_id?: string | null;
			creator_type?: string | null;
			creator_name?: string | null;
			project_id?: string | null;
			coordinates?: {
				lat?: number | null;
				lon?: number | null;
			} | null;
			status?: string | null;
			internal?: boolean | null;
			playback_url?: string | null;
			format?: string | null;
			thumbnail_urls?: {
				large?: string | null;
				medium?: string | null;
				small?: string | null;
			} | null;
			duration?: number | null;
			captured_at?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: CompanyCamJsonValue | null;
			prev_cursor?: CompanyCamJsonValue | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'projects.archive': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			creator_id?: string | null;
			name?: string | null;
			status?: string | null;
			archived?: boolean | null;
			public?: boolean | null;
			address?: {
				street_address_1?: string | null;
				street_address_2?: string | null;
				city?: CompanyCamJsonValue | null;
				state?: CompanyCamJsonValue | null;
				postal_code?: CompanyCamJsonValue | null;
				country?: CompanyCamJsonValue | null;
			} | null;
			coordinates?: {
				lat?: number | null;
				lon?: number | null;
			} | null;
			geofence?: Array<{
				lat?: number | null;
				lon?: number | null;
			}> | null;
			primary_contact?: {
				id?: string | null;
				company_id?: string | null;
				name?: string | null;
				first_name?: string | null;
				last_name?: string | null;
				email?: string | null;
				phone_number?: string | null;
				role?: CompanyCamJsonValue | null;
				notes?: CompanyCamJsonValue | null;
				created_at?: string | null;
				updated_at?: string | null;
			} | null;
			photo_count?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			creator_type?: string | null;
			creator_name?: string | null;
			slug?: string | null;
			project_url?: string | null;
			public_url?: string | null;
			embedded_project_url?: string | null;
			capture_photo_deeplink?: string | null;
			feature_image?: Array<{
				type?: string | null;
				uri?: string | null;
				url?: string | null;
			}> | null;
			description?: string | null;
			document_count?: number | null;
			customer_id?: string | null;
			checklist_count?: number | null;
			last_activity_at?: string | null;
			integrations?: Array<CompanyCamProjectIntegration> | null;
			project_template_id?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'projects.create': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			creator_id?: string | null;
			name?: string | null;
			status?: string | null;
			archived?: boolean | null;
			public?: boolean | null;
			address?: {
				street_address_1?: string | null;
				street_address_2?: CompanyCamJsonValue | null;
				city?: string | null;
				state?: string | null;
				postal_code?: string | null;
				country?: string | null;
			} | null;
			coordinates?: {
				lat?: number | null;
				lon?: number | null;
			} | null;
			geofence?: Array<{
				lat?: number | null;
				lon?: number | null;
			}> | null;
			primary_contact?: {
				id?: string | null;
				company_id?: string | null;
				name?: string | null;
				first_name?: string | null;
				last_name?: string | null;
				email?: string | null;
				phone_number?: string | null;
				role?: string | null;
				notes?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			} | null;
			photo_count?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			creator_type?: string | null;
			creator_name?: string | null;
			slug?: string | null;
			project_url?: string | null;
			public_url?: string | null;
			embedded_project_url?: string | null;
			capture_photo_deeplink?: string | null;
			feature_image?: Array<{
				type?: string | null;
				uri?: string | null;
				url?: string | null;
			}> | null;
			description?: string | null;
			document_count?: number | null;
			customer_id?: string | null;
			checklist_count?: number | null;
			last_activity_at?: string | null;
			integrations?: Array<CompanyCamProjectIntegration> | null;
			project_template_id?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'projects.delete': {
		/** CompanyCam accepted the call; it answered with no body. */
		success: true;
	};
	'projects.get': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			creator_id?: string | null;
			name?: string | null;
			status?: string | null;
			archived?: boolean | null;
			public?: boolean | null;
			address?: {
				street_address_1?: string | null;
				street_address_2?: string | null;
				city?: string | null;
				state?: string | null;
				postal_code?: string | null;
				country?: string | null;
			} | null;
			coordinates?: {
				lat?: number | null;
				lon?: number | null;
			} | null;
			geofence?: Array<{
				lat?: number | null;
				lon?: number | null;
			}> | null;
			primary_contact?: {
				id?: string | null;
				company_id?: string | null;
				name?: string | null;
				first_name?: string | null;
				last_name?: string | null;
				email?: string | null;
				phone_number?: string | null;
				role?: string | null;
				notes?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			} | null;
			photo_count?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			labels?: Array<{
				id?: string | null;
				company_id?: string | null;
				display_value?: string | null;
				value?: string | null;
				tag_type?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
			comments?: Array<{
				id?: string | null;
				commentable_id?: string | null;
				commentable_type?: string | null;
				creator_id?: string | null;
				creator_type?: string | null;
				creator_name?: string | null;
				status?: string | null;
				content?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
				mentions?: Array<CompanyCamJsonValue> | null;
			}> | null;
			creator_type?: string | null;
			creator_name?: string | null;
			slug?: string | null;
			project_url?: string | null;
			public_url?: string | null;
			embedded_project_url?: string | null;
			capture_photo_deeplink?: string | null;
			feature_image?: Array<{
				type?: string | null;
				uri?: string | null;
				url?: string | null;
			}> | null;
			description?: string | null;
			document_count?: number | null;
			custom_fields?: Array<{
				key?: string | null;
				name?: string | null;
				type?: string | null;
				/** Typed by the field's `type`: number for `number` and `currency`, boolean for `boolean`, string otherwise. A `currency` value is whole minor units, so read it against the field's `currency` code. Null when the project has no value set. */
				value?: (string | number | boolean) | null;
				currency?: string | null;
			}> | null;
			customer_id?: string | null;
			checklist_count?: number | null;
			last_activity_at?: string | null;
			integrations?: Array<CompanyCamProjectIntegration> | null;
			project_template_id?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'projects.list': {
		data?: Array<{
			id?: string | null;
			company_id?: string | null;
			creator_id?: string | null;
			name?: string | null;
			status?: string | null;
			archived?: boolean | null;
			public?: boolean | null;
			address?: {
				street_address_1?: string | null;
				street_address_2?: string | null;
				city?: string | null;
				state?: string | null;
				postal_code?: string | null;
				country?: string | null;
			} | null;
			coordinates?: {
				lat?: number | null;
				lon?: number | null;
			} | null;
			geofence?: Array<{
				lat?: number | null;
				lon?: number | null;
			}> | null;
			primary_contact?: {
				id?: string | null;
				company_id?: string | null;
				name?: string | null;
				first_name?: string | null;
				last_name?: string | null;
				email?: string | null;
				phone_number?: string | null;
				role?: string | null;
				notes?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			} | null;
			photo_count?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			labels?: Array<{
				id?: string | null;
				company_id?: string | null;
				display_value?: string | null;
				value?: string | null;
				tag_type?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
			comments?: Array<{
				id?: string | null;
				commentable_id?: string | null;
				commentable_type?: string | null;
				creator_id?: string | null;
				creator_type?: string | null;
				creator_name?: string | null;
				status?: string | null;
				content?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
				mentions?: Array<CompanyCamJsonValue> | null;
			}> | null;
			creator_type?: string | null;
			creator_name?: string | null;
			slug?: string | null;
			project_url?: string | null;
			public_url?: string | null;
			embedded_project_url?: string | null;
			capture_photo_deeplink?: string | null;
			feature_image?: Array<{
				type?: string | null;
				uri?: string | null;
				url?: string | null;
			}> | null;
			description?: string | null;
			document_count?: number | null;
			customer_id?: string | null;
			checklist_count?: number | null;
			last_activity_at?: string | null;
			integrations?: Array<CompanyCamProjectIntegration> | null;
			project_template_id?: string | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: string | null;
			prev_cursor?: string | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
			total?: number | null;
		} | null;
	};
	'projects.restore': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			creator_id?: string | null;
			name?: string | null;
			status?: string | null;
			archived?: boolean | null;
			public?: boolean | null;
			address?: {
				street_address_1?: string | null;
				street_address_2?: string | null;
				city?: CompanyCamJsonValue | null;
				state?: CompanyCamJsonValue | null;
				postal_code?: CompanyCamJsonValue | null;
				country?: CompanyCamJsonValue | null;
			} | null;
			coordinates?: {
				lat?: number | null;
				lon?: number | null;
			} | null;
			geofence?: Array<{
				lat?: number | null;
				lon?: number | null;
			}> | null;
			primary_contact?: {
				id?: string | null;
				company_id?: string | null;
				name?: string | null;
				first_name?: string | null;
				last_name?: string | null;
				email?: string | null;
				phone_number?: string | null;
				role?: CompanyCamJsonValue | null;
				notes?: CompanyCamJsonValue | null;
				created_at?: string | null;
				updated_at?: string | null;
			} | null;
			photo_count?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			creator_type?: string | null;
			creator_name?: string | null;
			slug?: string | null;
			project_url?: string | null;
			public_url?: string | null;
			embedded_project_url?: string | null;
			capture_photo_deeplink?: string | null;
			feature_image?: Array<{
				type?: string | null;
				uri?: string | null;
				url?: string | null;
			}> | null;
			description?: string | null;
			document_count?: number | null;
			customer_id?: string | null;
			checklist_count?: number | null;
			last_activity_at?: string | null;
			integrations?: Array<CompanyCamProjectIntegration> | null;
			project_template_id?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'projects.search': {
		data?: Array<{
			id?: string | null;
			company_id?: string | null;
			creator_id?: string | null;
			name?: string | null;
			status?: string | null;
			archived?: boolean | null;
			public?: boolean | null;
			address?: {
				street_address_1?: string | null;
				street_address_2?: string | null;
				city?: string | null;
				state?: string | null;
				postal_code?: string | null;
				country?: CompanyCamJsonValue | null;
			} | null;
			coordinates?: {
				lat?: number | null;
				lon?: number | null;
			} | null;
			geofence?: Array<{
				lat?: number | null;
				lon?: number | null;
			}> | null;
			primary_contact?: {
				id?: string | null;
				company_id?: string | null;
				name?: string | null;
				first_name?: string | null;
				last_name?: string | null;
				email?: string | null;
				phone_number?: string | null;
				role?: string | null;
				notes?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			} | null;
			photo_count?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			creator_type?: string | null;
			creator_name?: string | null;
			slug?: string | null;
			project_url?: string | null;
			public_url?: string | null;
			embedded_project_url?: string | null;
			capture_photo_deeplink?: string | null;
			feature_image?: Array<{
				type?: string | null;
				uri?: string | null;
				url?: string | null;
			}> | null;
			description?: string | null;
			document_count?: number | null;
			customer_id?: string | null;
			checklist_count?: number | null;
			last_activity_at?: string | null;
			integrations?: Array<CompanyCamProjectIntegration> | null;
			project_template_id?: string | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: string | null;
			prev_cursor?: CompanyCamJsonValue | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'projects.unarchive': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			creator_id?: string | null;
			name?: string | null;
			status?: string | null;
			archived?: boolean | null;
			public?: boolean | null;
			address?: {
				street_address_1?: string | null;
				street_address_2?: string | null;
				city?: CompanyCamJsonValue | null;
				state?: CompanyCamJsonValue | null;
				postal_code?: CompanyCamJsonValue | null;
				country?: CompanyCamJsonValue | null;
			} | null;
			coordinates?: {
				lat?: number | null;
				lon?: number | null;
			} | null;
			geofence?: Array<{
				lat?: number | null;
				lon?: number | null;
			}> | null;
			primary_contact?: {
				id?: string | null;
				company_id?: string | null;
				name?: string | null;
				first_name?: string | null;
				last_name?: string | null;
				email?: string | null;
				phone_number?: string | null;
				role?: CompanyCamJsonValue | null;
				notes?: CompanyCamJsonValue | null;
				created_at?: string | null;
				updated_at?: string | null;
			} | null;
			photo_count?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			creator_type?: string | null;
			creator_name?: string | null;
			slug?: string | null;
			project_url?: string | null;
			public_url?: string | null;
			embedded_project_url?: string | null;
			capture_photo_deeplink?: string | null;
			feature_image?: Array<{
				type?: string | null;
				uri?: string | null;
				url?: string | null;
			}> | null;
			description?: string | null;
			document_count?: number | null;
			customer_id?: string | null;
			checklist_count?: number | null;
			last_activity_at?: string | null;
			integrations?: Array<CompanyCamProjectIntegration> | null;
			project_template_id?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'projects.update': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			creator_id?: string | null;
			name?: string | null;
			status?: string | null;
			archived?: boolean | null;
			public?: boolean | null;
			address?: {
				street_address_1?: string | null;
				street_address_2?: string | null;
				city?: string | null;
				state?: string | null;
				postal_code?: CompanyCamJsonValue | null;
				country?: CompanyCamJsonValue | null;
			} | null;
			coordinates?: {
				lat?: number | null;
				lon?: number | null;
			} | null;
			geofence?: Array<{
				lat?: number | null;
				lon?: number | null;
			}> | null;
			primary_contact?: {
				id?: string | null;
				company_id?: string | null;
				name?: string | null;
				first_name?: string | null;
				last_name?: string | null;
				email?: string | null;
				phone_number?: string | null;
				role?: string | null;
				notes?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			} | null;
			photo_count?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			creator_type?: string | null;
			creator_name?: string | null;
			slug?: string | null;
			project_url?: string | null;
			public_url?: string | null;
			embedded_project_url?: string | null;
			capture_photo_deeplink?: string | null;
			feature_image?: Array<{
				type?: string | null;
				uri?: string | null;
				url?: string | null;
			}> | null;
			description?: string | null;
			document_count?: number | null;
			customer_id?: string | null;
			checklist_count?: number | null;
			last_activity_at?: string | null;
			integrations?: Array<CompanyCamProjectIntegration> | null;
			project_template_id?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'projects.updateDescription': {
		data?: {
			description?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'proposalLineItems.create': {
		data?: {
			id?: string | null;
			name?: string | null;
			description?: string | null;
			quantity?: number | null;
			unit_type?: string | null;
			position?: number | null;
			tax_exempt?: boolean | null;
			tax_percentage?: number | null;
			unit_cost_in_cents?: number | null;
			customer_unit_price_in_cents?: number | null;
			markup?: number | null;
			subtotal_in_cents?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			proposal_id?: string | null;
			price_book_item_id?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'proposalLineItems.delete': {
		/** CompanyCam accepted the call; it answered with no body. */
		success: true;
	};
	'proposalLineItems.get': {
		data?: {
			id?: string | null;
			name?: string | null;
			description?: string | null;
			quantity?: number | null;
			unit_type?: string | null;
			position?: number | null;
			tax_exempt?: boolean | null;
			tax_percentage?: number | null;
			unit_cost_in_cents?: number | null;
			customer_unit_price_in_cents?: number | null;
			markup?: number | null;
			subtotal_in_cents?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			proposal_id?: string | null;
			price_book_item_id?: CompanyCamJsonValue | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'proposalLineItems.list': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
			description?: string | null;
			quantity?: number | null;
			unit_type?: string | null;
			position?: number | null;
			tax_exempt?: boolean | null;
			tax_percentage?: number | null;
			unit_cost_in_cents?: number | null;
			customer_unit_price_in_cents?: number | null;
			markup?: number | null;
			subtotal_in_cents?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			proposal_id?: string | null;
			price_book_item_id?: CompanyCamJsonValue | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: CompanyCamJsonValue | null;
			prev_cursor?: string | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'proposalLineItems.saveToPriceBook': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			creator_id?: string | null;
			name?: string | null;
			description?: string | null;
			unit_type?: string | null;
			tax_exempt?: boolean | null;
			unit_cost_in_cents?: number | null;
			customer_unit_price_in_cents?: number | null;
			markup?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'proposalLineItems.update': {
		data?: {
			id?: string | null;
			name?: string | null;
			description?: string | null;
			quantity?: number | null;
			unit_type?: CompanyCamJsonValue | null;
			position?: number | null;
			tax_exempt?: boolean | null;
			tax_percentage?: number | null;
			unit_cost_in_cents?: number | null;
			customer_unit_price_in_cents?: number | null;
			markup?: number | null;
			subtotal_in_cents?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			proposal_id?: string | null;
			price_book_item_id?: CompanyCamJsonValue | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'proposalPhotos.create': {
		data?: Array<{
			id?: string | null;
			company_id?: string | null;
			creator_id?: string | null;
			creator_type?: string | null;
			creator_name?: string | null;
			project_id?: string | null;
			coordinates?: {
				lat?: number | null;
				lon?: number | null;
			} | null;
			heading?: CompanyCamJsonValue | null;
			status?: string | null;
			uris?: Array<{
				type?: string | null;
				uri?: string | null;
				url?: string | null;
			}> | null;
			hash?: CompanyCamJsonValue | null;
			internal?: boolean | null;
			origin?: string | null;
			photo_url?: string | null;
			comment_count?: number | null;
			has_comments?: boolean | null;
			captured_at?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			processing_status?: string | null;
			description?: {
				id?: string | null;
				html_content?: string | null;
				plain_text_content?: string | null;
			} | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'proposalPhotos.delete': {
		/** CompanyCam accepted the call; it answered with no body. */
		success: true;
	};
	'proposalPhotos.list': {
		data?: Array<{
			id?: string | null;
			company_id?: string | null;
			creator_id?: string | null;
			creator_type?: string | null;
			creator_name?: string | null;
			project_id?: string | null;
			coordinates?: {
				lat?: number | null;
				lon?: number | null;
			} | null;
			heading?: CompanyCamJsonValue | null;
			status?: string | null;
			uris?: Array<{
				type?: string | null;
				uri?: string | null;
				url?: string | null;
			}> | null;
			hash?: CompanyCamJsonValue | null;
			internal?: boolean | null;
			origin?: string | null;
			photo_url?: string | null;
			comment_count?: number | null;
			has_comments?: boolean | null;
			captured_at?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			processing_status?: string | null;
			description?: {
				id?: string | null;
				html_content?: string | null;
				plain_text_content?: string | null;
			} | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: CompanyCamJsonValue | null;
			prev_cursor?: string | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'proposals.create': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			project_id?: string | null;
			creator_id?: string | null;
			title?: string | null;
			identifier?: string | null;
			current_status?: string | null;
			contact_name?: string | null;
			contact_email?: string | null;
			contact_phone_number?: string | null;
			address_line_1?: string | null;
			address_line_2?: string | null;
			city?: CompanyCamJsonValue | null;
			state?: CompanyCamJsonValue | null;
			postal_code?: CompanyCamJsonValue | null;
			tax_percentage?: number | null;
			tax_amount_in_cents?: number | null;
			subtotal_in_cents?: number | null;
			subtotal_markup?: number | null;
			total_price_in_cents?: number | null;
			deposit_amount_in_cents?: number | null;
			deposit_percentage?: number | null;
			scope_original?: string | null;
			terms_and_conditions?: string | null;
			hide_line_item_prices?: boolean | null;
			accepted_at?: CompanyCamJsonValue | null;
			decline_reason?: CompanyCamJsonValue | null;
			created_at?: string | null;
			updated_at?: string | null;
			line_items?: Array<CompanyCamJsonValue> | null;
			discount_amount_in_cents?: number | null;
			discount_percentage?: number | null;
			discount_in_cents?: number | null;
			earmarked_in_cents?: number | null;
			remaining_to_invoice_in_cents?: number | null;
			public_url?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'proposals.delete': {
		/** CompanyCam accepted the call; it answered with no body. */
		success: true;
	};
	'proposals.duplicate': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			project_id?: string | null;
			creator_id?: string | null;
			title?: string | null;
			identifier?: string | null;
			current_status?: string | null;
			contact_name?: string | null;
			contact_email?: string | null;
			contact_phone_number?: string | null;
			address_line_1?: string | null;
			address_line_2?: string | null;
			city?: string | null;
			state?: string | null;
			postal_code?: string | null;
			tax_percentage?: number | null;
			tax_amount_in_cents?: number | null;
			subtotal_in_cents?: number | null;
			subtotal_markup?: number | null;
			total_price_in_cents?: number | null;
			deposit_amount_in_cents?: number | null;
			deposit_percentage?: number | null;
			scope_original?: string | null;
			terms_and_conditions?: string | null;
			hide_line_item_prices?: boolean | null;
			accepted_at?: CompanyCamJsonValue | null;
			decline_reason?: CompanyCamJsonValue | null;
			created_at?: string | null;
			updated_at?: string | null;
			line_items?: Array<{
				id?: string | null;
				name?: string | null;
				description?: string | null;
				quantity?: number | null;
				unit_type?: string | null;
				position?: number | null;
				tax_exempt?: boolean | null;
				tax_percentage?: number | null;
				unit_cost_in_cents?: number | null;
				customer_unit_price_in_cents?: number | null;
				markup?: number | null;
				subtotal_in_cents?: number | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
			discount_amount_in_cents?: number | null;
			discount_percentage?: number | null;
			discount_in_cents?: number | null;
			earmarked_in_cents?: number | null;
			remaining_to_invoice_in_cents?: number | null;
			public_url?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'proposals.get': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			project_id?: string | null;
			creator_id?: string | null;
			title?: string | null;
			identifier?: string | null;
			current_status?: string | null;
			contact_name?: string | null;
			contact_email?: string | null;
			contact_phone_number?: string | null;
			address_line_1?: string | null;
			address_line_2?: string | null;
			city?: string | null;
			state?: string | null;
			postal_code?: string | null;
			tax_percentage?: number | null;
			tax_amount_in_cents?: number | null;
			subtotal_in_cents?: number | null;
			subtotal_markup?: number | null;
			total_price_in_cents?: number | null;
			deposit_amount_in_cents?: number | null;
			deposit_percentage?: number | null;
			scope_original?: string | null;
			terms_and_conditions?: string | null;
			hide_line_item_prices?: boolean | null;
			accepted_at?: string | null;
			decline_reason?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			line_items?: Array<{
				id?: string | null;
				name?: string | null;
				description?: string | null;
				quantity?: number | null;
				unit_type?: string | null;
				position?: number | null;
				tax_exempt?: boolean | null;
				tax_percentage?: number | null;
				unit_cost_in_cents?: number | null;
				customer_unit_price_in_cents?: number | null;
				markup?: number | null;
				subtotal_in_cents?: number | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
			discount_amount_in_cents?: number | null;
			discount_percentage?: number | null;
			discount_in_cents?: number | null;
			earmarked_in_cents?: number | null;
			remaining_to_invoice_in_cents?: number | null;
			public_url?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'proposals.list': {
		data?: Array<{
			id?: string | null;
			company_id?: string | null;
			project_id?: string | null;
			creator_id?: string | null;
			title?: string | null;
			identifier?: string | null;
			current_status?: string | null;
			contact_name?: string | null;
			contact_email?: string | null;
			contact_phone_number?: string | null;
			address_line_1?: string | null;
			address_line_2?: string | null;
			city?: string | null;
			state?: string | null;
			postal_code?: string | null;
			tax_percentage?: number | null;
			tax_amount_in_cents?: number | null;
			subtotal_in_cents?: number | null;
			subtotal_markup?: number | null;
			total_price_in_cents?: number | null;
			deposit_amount_in_cents?: number | null;
			deposit_percentage?: number | null;
			scope_original?: string | null;
			terms_and_conditions?: string | null;
			hide_line_item_prices?: boolean | null;
			accepted_at?: string | null;
			decline_reason?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			line_items?: Array<{
				id?: string | null;
				name?: string | null;
				description?: string | null;
				quantity?: number | null;
				unit_type?: string | null;
				position?: number | null;
				tax_exempt?: boolean | null;
				tax_percentage?: number | null;
				unit_cost_in_cents?: number | null;
				customer_unit_price_in_cents?: number | null;
				markup?: number | null;
				subtotal_in_cents?: number | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
			discount_amount_in_cents?: number | null;
			discount_percentage?: number | null;
			discount_in_cents?: number | null;
			earmarked_in_cents?: number | null;
			remaining_to_invoice_in_cents?: number | null;
			public_url?: string | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: CompanyCamJsonValue | null;
			prev_cursor?: string | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'proposals.send': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			project_id?: string | null;
			creator_id?: string | null;
			title?: string | null;
			identifier?: string | null;
			current_status?: string | null;
			contact_name?: string | null;
			contact_email?: string | null;
			contact_phone_number?: string | null;
			address_line_1?: string | null;
			address_line_2?: string | null;
			city?: string | null;
			state?: string | null;
			postal_code?: string | null;
			tax_percentage?: number | null;
			tax_amount_in_cents?: number | null;
			subtotal_in_cents?: number | null;
			subtotal_markup?: number | null;
			discount_amount_in_cents?: number | null;
			discount_percentage?: number | null;
			discount_in_cents?: number | null;
			total_price_in_cents?: number | null;
			earmarked_in_cents?: number | null;
			remaining_to_invoice_in_cents?: number | null;
			deposit_amount_in_cents?: number | null;
			deposit_percentage?: number | null;
			scope_original?: string | null;
			terms_and_conditions?: string | null;
			hide_line_item_prices?: boolean | null;
			accepted_at?: CompanyCamJsonValue | null;
			decline_reason?: CompanyCamJsonValue | null;
			public_url?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			line_items?: Array<CompanyCamJsonValue> | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'proposals.update': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			project_id?: string | null;
			creator_id?: string | null;
			title?: string | null;
			identifier?: string | null;
			current_status?: string | null;
			contact_name?: string | null;
			contact_email?: string | null;
			contact_phone_number?: string | null;
			address_line_1?: string | null;
			address_line_2?: string | null;
			city?: string | null;
			state?: string | null;
			postal_code?: string | null;
			tax_percentage?: number | null;
			tax_amount_in_cents?: number | null;
			subtotal_in_cents?: number | null;
			subtotal_markup?: number | null;
			total_price_in_cents?: number | null;
			deposit_amount_in_cents?: number | null;
			deposit_percentage?: number | null;
			scope_original?: string | null;
			terms_and_conditions?: string | null;
			hide_line_item_prices?: boolean | null;
			accepted_at?: CompanyCamJsonValue | null;
			decline_reason?: CompanyCamJsonValue | null;
			created_at?: string | null;
			updated_at?: string | null;
			line_items?: Array<{
				id?: string | null;
				name?: string | null;
				description?: string | null;
				quantity?: number | null;
				unit_type?: string | null;
				position?: number | null;
				tax_exempt?: boolean | null;
				tax_percentage?: number | null;
				unit_cost_in_cents?: number | null;
				customer_unit_price_in_cents?: number | null;
				markup?: number | null;
				subtotal_in_cents?: number | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
			discount_amount_in_cents?: number | null;
			discount_percentage?: number | null;
			discount_in_cents?: number | null;
			earmarked_in_cents?: number | null;
			remaining_to_invoice_in_cents?: number | null;
			public_url?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'tags.create': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			display_value?: string | null;
			value?: string | null;
			tag_type?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'tags.delete': {
		/** CompanyCam accepted the call; it answered with no body. */
		success: true;
	};
	'tags.get': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			display_value?: string | null;
			value?: string | null;
			tag_type?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'tags.list': {
		data?: Array<{
			id?: string | null;
			company_id?: string | null;
			display_value?: string | null;
			value?: string | null;
			tag_type?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: string | null;
			prev_cursor?: CompanyCamJsonValue | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'tags.update': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			display_value?: string | null;
			value?: string | null;
			tag_type?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'timeEntries.get': {
		data?: {
			id?: string | null;
			user_id?: string | null;
			user_name?: string | null;
			project_id?: string | null;
			project_name?: string | null;
			clock_in_at?: string | null;
			clock_out_at?: string | null;
			duration_seconds?: number | null;
			duration_hours?: number | null;
			note?: CompanyCamJsonValue | null;
			source?: string | null;
			entry_type?: string | null;
			flagged?: boolean | null;
			active?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			deleted_at?: CompanyCamJsonValue | null;
			work_type?: {
				id?: string | null;
				name?: string | null;
				code?: string | null;
				archived?: boolean | null;
			} | null;
			clock_out_channel?: CompanyCamJsonValue | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'timeEntries.list': {
		data?: Array<{
			id?: string | null;
			user_id?: string | null;
			user_name?: string | null;
			project_id?: string | null;
			project_name?: string | null;
			clock_in_at?: string | null;
			clock_out_at?: string | null;
			duration_seconds?: number | null;
			duration_hours?: number | null;
			note?: string | null;
			source?: string | null;
			entry_type?: string | null;
			flagged?: boolean | null;
			active?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			deleted_at?: string | null;
			work_type?: {
				id?: string | null;
				name?: string | null;
				code?: string | null;
				archived?: boolean | null;
			} | null;
			clock_out_channel?: string | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: CompanyCamJsonValue | null;
			prev_cursor?: string | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'timeEntries.summarize': {
		data?: Array<{
			user_id?: string | null;
			user_name?: string | null;
			user_email?: string | null;
			total_duration_seconds?: number | null;
			total_hours?: number | null;
			project_id?: string | null;
			project_name?: string | null;
			date?: string | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			start_date?: string | null;
			end_date?: string | null;
			time_zone?: string | null;
			group_by?: Array<string> | null;
			open_entry_count?: number | null;
			total_duration_seconds?: number | null;
			total_hours?: number | null;
			truncated?: boolean | null;
		} | null;
	};
	'uploads.send': {
		data?: {
			upload_id?: string | null;

			method?: string | null;
			headers?: {
				'Content-Type'?: string | null;
				'Content-MD5'?: string | null;
			} | null;
			expires_in?: number | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'users.create': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			email_address?: string | null;
			status?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			phone_number?: CompanyCamJsonValue | null;
			user_url?: string | null;
			user_role?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			profile_image?: Array<CompanyCamJsonValue> | null;
			owner?: boolean | null;
			deactivated_at?: CompanyCamJsonValue | null;
			last_sign_in_at?: string | null;
			sign_in_count?: number | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'users.delete': {
		/** CompanyCam accepted the call; it answered with no body. */
		success: true;
	};
	'users.get': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			email_address?: string | null;
			status?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			phone_number?: string | null;
			user_url?: string | null;
			user_role?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			profile_image?: Array<CompanyCamJsonValue> | null;
			owner?: boolean | null;
			deactivated_at?: CompanyCamJsonValue | null;
			last_sign_in_at?: string | null;
			sign_in_count?: number | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'users.getCurrent': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			email_address?: string | null;
			status?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			phone_number?: string | null;
			user_url?: string | null;
			user_role?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			profile_image?: Array<CompanyCamJsonValue> | null;
			owner?: boolean | null;
			deactivated_at?: CompanyCamJsonValue | null;
			last_sign_in_at?: string | null;
			sign_in_count?: number | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'users.list': {
		data?: Array<{
			id?: string | null;
			company_id?: string | null;
			email_address?: string | null;
			status?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			phone_number?: string | null;
			user_url?: string | null;
			user_role?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			profile_image?: Array<CompanyCamJsonValue> | null;
			owner?: boolean | null;
			deactivated_at?: string | null;
			last_sign_in_at?: string | null;
			sign_in_count?: number | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: string | null;
			prev_cursor?: string | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'users.reactivate': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			email_address?: string | null;
			status?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			user_url?: string | null;
			user_role?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			profile_image?: Array<CompanyCamJsonValue> | null;
			phone_number?: string | null;
			owner?: boolean | null;
			deactivated_at?: CompanyCamJsonValue | null;
			last_sign_in_at?: CompanyCamJsonValue | null;
			sign_in_count?: number | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'users.update': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			email_address?: string | null;
			status?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			phone_number?: string | null;
			user_url?: string | null;
			user_role?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			profile_image?: Array<CompanyCamJsonValue> | null;
			owner?: boolean | null;
			deactivated_at?: CompanyCamJsonValue | null;
			last_sign_in_at?: string | null;
			sign_in_count?: number | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'videos.get': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			creator_id?: string | null;
			creator_type?: string | null;
			creator_name?: string | null;
			project_id?: string | null;
			coordinates?: {
				lat?: number | null;
				lon?: number | null;
			} | null;
			status?: string | null;
			internal?: boolean | null;
			playback_url?: string | null;
			format?: string | null;
			thumbnail_urls?: {
				large?: string | null;
				medium?: string | null;
				small?: string | null;
			} | null;
			duration?: number | null;
			captured_at?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			transcript?: {
				text?: string | null;
				source?: string | null;
				last_edited_at?: string | null;
			} | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'videos.list': {
		data?: Array<{
			id?: string | null;
			company_id?: string | null;
			creator_id?: string | null;
			creator_type?: string | null;
			creator_name?: string | null;
			project_id?: string | null;
			coordinates?: {
				lat?: number | null;
				lon?: number | null;
			} | null;
			status?: string | null;
			internal?: boolean | null;
			playback_url?: string | null;
			format?: string | null;
			thumbnail_urls?: {
				large?: string | null;
				medium?: string | null;
				small?: string | null;
			} | null;
			duration?: number | null;
			captured_at?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			transcript?: {
				text?: string | null;
				source?: string | null;
				last_edited_at?: string | null;
			} | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: string | null;
			prev_cursor?: string | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'webhookDeliveries.get': {
		data?: {
			id?: string | null;
			webhook_id?: string | null;
			event?: string | null;
			resource_type?: string | null;
			resource_id?: string | null;
			success?: boolean | null;
			response_status?: number | null;
			duration_ms?: number | null;
			error_class?: string | null;
			error_message?: string | null;
			job_id?: string | null;
			created_at?: string | null;
			request_body?: string | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'webhookDeliveries.list': {
		data?: Array<{
			id?: string | null;
			webhook_id?: string | null;
			event?: string | null;
			resource_type?: string | null;
			resource_id?: string | null;
			success?: boolean | null;
			response_status?: number | null;
			duration_ms?: number | null;
			error_class?: string | null;
			error_message?: string | null;
			job_id?: string | null;
			created_at?: string | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: CompanyCamJsonValue | null;
			prev_cursor?: string | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
			total?: number | null;
		} | null;
	};
	'webhooks.create': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			url?: string | null;
			scopes?: Array<string> | null;
			token?: string | null;
			enabled?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			authorization_header_set?: boolean | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'webhooks.delete': {
		/** CompanyCam accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.get': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			url?: string | null;
			scopes?: Array<string> | null;
			token?: CompanyCamJsonValue | null;
			enabled?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			authorization_header_set?: boolean | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'webhooks.list': {
		data?: Array<{
			id?: string | null;
			company_id?: string | null;
			url?: string | null;
			scopes?: Array<string> | null;
			token?: CompanyCamJsonValue | null;
			enabled?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			authorization_header_set?: boolean | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: string | null;
			prev_cursor?: CompanyCamJsonValue | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
	'webhooks.update': {
		data?: {
			id?: string | null;
			company_id?: string | null;
			url?: string | null;
			scopes?: Array<string> | null;
			token?: CompanyCamJsonValue | null;
			enabled?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			authorization_header_set?: boolean | null;
		} | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: Record<string, CompanyCamJsonValue> | null;
	};
	'workTypes.list': {
		data?: Array<{
			id?: string | null;
			company_id?: string | null;
			name?: string | null;
			code?: string | null;
			archived?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		errors?: Array<CompanyCamJsonValue> | null;
		meta?: {
			next_cursor?: CompanyCamJsonValue | null;
			prev_cursor?: string | null;
			has_next?: boolean | null;
			has_prev?: boolean | null;
		} | null;
	};
};

export type CompanyCamOperationOutputs = {
	[Id in keyof CompanyCamDocumentedOutputs]:
		| CompanyCamDocumentedOutputs[Id]
		| { success: true; status: number; body?: unknown };
};
