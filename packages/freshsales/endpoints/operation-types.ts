// Generated from the Freshsales API reference (https://developers.freshworks.com/crm/api/,
// fetched 2026-12-08); freshsales-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type FreshsalesJsonValue =
	| null
	| boolean
	| number
	| string
	| FreshsalesJsonValue[]
	| { [key: string]: FreshsalesJsonValue | undefined };

export const FRESHSALES_OPERATION_IDS = [
	'appointments.create',
	'appointments.delete',
	'appointments.get',
	'appointments.list',
	'appointments.update',
	'contacts.clone',
	'contacts.create',
	'contacts.delete',
	'contacts.forget',
	'contacts.get',
	'contacts.getLists',
	'contacts.listActivities',
	'contacts.listByView',
	'contacts.listDocuments',
	'contacts.listFields',
	'contacts.listViews',
	'contacts.update',
	'contacts.updateTeam',
	'contacts.upsert',
	'deals.clone',
	'deals.create',
	'deals.delete',
	'deals.forget',
	'deals.get',
	'deals.listByView',
	'deals.listFields',
	'deals.listViews',
	'deals.update',
	'deals.updateTeam',
	'deals.upsert',
	'notes.create',
	'notes.delete',
	'notes.update',
	'records.lookup',
	'records.search',
	'salesAccounts.clone',
	'salesAccounts.create',
	'salesAccounts.delete',
	'salesAccounts.forget',
	'salesAccounts.get',
	'salesAccounts.listByView',
	'salesAccounts.listFields',
	'salesAccounts.listViews',
	'salesAccounts.update',
	'salesAccounts.updateTeam',
	'salesAccounts.upsert',
	'salesActivities.listFields',
	'tasks.create',
	'tasks.delete',
	'tasks.get',
	'tasks.list',
	'tasks.update',
] as const;

export type FreshsalesOperationId = (typeof FRESHSALES_OPERATION_IDS)[number];

export type FreshsalesOperationInputs = {
	'appointments.create': {
		appointment?: {
			title?: string;
			description?: string;
			from_date?: string;
			end_date?: string;
			time_zone?: string;
			location?: string;
			targetable_id?: string;
			targetable_type?: string;
			appointment_attendees_attributes?: Array<{
				attendee_type?: string;
				attendee_id?: string;
			}>;
		};
	};
	'appointments.delete': {
		appointment_id: number;
	};
	'appointments.get': {
		appointment_id: number;
	};
	'appointments.list': {
		filter?: string;
		include?: string;
		page?: number;
	};
	'appointments.update': {
		appointment_id: number;
		appointment?: {
			title?: string;
			description?: string;
			from_date?: string;
			end_date?: string;
			time_zone?: string;
			location?: string;
			targetable_id?: string;
			targetable_type?: string;
			appointment_attendees_attributes?: Array<{
				attendee_type?: string;
				attendee_id?: string;
			}>;
		};
	};
	'contacts.clone': {
		id: number;
		contact?: {
			first_name?: string;
			last_name?: string;
			mobile_number?: string;
		};
	};
	'contacts.create': {
		contact: {
			first_name?: string;
			last_name?: string;
			mobile_number?: string;
			custom_field?: {
				cf_is_active?: boolean;
			};
			sales_accounts?: Array<{
				id?: number;
				is_primary?: boolean;
			}>;
			sales_account?: {
				name?: string;
			};
			email?: string;
			emails?: Array<string>;
		};
	};
	'contacts.delete': {
		id: number;
	};
	'contacts.forget': {
		id: number;
	};
	'contacts.get': {
		id: number;
		include?: string;
	};
	'contacts.getLists': {
		id: number;
		page?: number;
	};
	'contacts.listActivities': {
		id: number;
		page?: number;
	};
	'contacts.listByView': {
		view_id: number;
		page?: number;
		sort?: string;
		sort_type?: 'asc' | 'desc';
	};
	'contacts.listDocuments': {
		id: number;
		page?: number;
	};
	'contacts.listFields': {
		page?: number;
		include?: 'field_group';
	};
	'contacts.listViews': {
		page?: number;
	};
	'contacts.update': {
		id: number;
		contact?: {
			mobile_number?: string;
			custom_field?: {
				cf_is_active?: boolean;
			};
			first_name?: string;
		};
	};
	'contacts.updateTeam': {
		id: number;
		team_users?: Array<{
			user_id?: number;
			designation_id?: number;
		}>;
	};
	'contacts.upsert': {
		unique_identifier?: {
			emails?: string;
		};
		contact?: {
			first_name?: string;
			last_name?: string;
		};
	};
	'deals.clone': {
		id: number;
		deal?: {
			name?: string;
			amount?: number;
			sales_account_id?: number;
		};
	};
	'deals.create': {
		deal?: {
			name?: string;
			amount?: number;
			sales_account_id?: number;
			custom_field?: {
				cf_number_of_agents?: number;
			};
			sales_account?: {
				name?: string;
			};
			contacts_added_list?: Array<number>;
		};
	};
	'deals.delete': {
		id: number;
	};
	'deals.forget': {
		id: number;
	};
	'deals.get': {
		id: number;
		include?: string;
	};
	'deals.listByView': {
		view_id: number;
		page?: number;
	};
	'deals.listFields': {
		page?: number;
		include?: 'field_group';
	};
	'deals.listViews': {
		page?: number;
	};
	'deals.update': {
		id: number;
		deal?: {
			probability?: number;
			custom_field?: {
				cf_number_of_agents?: number;
			};
			contacts_removed_list?: Array<number>;
		};
	};
	'deals.updateTeam': {
		id: number;
		team_users?: Array<{
			user_id?: number;
			designation_id?: number;
		}>;
	};
	'deals.upsert': {
		unique_identifier?: {
			name?: string;
		};
		deal?: {
			amount?: string;
		};
	};
	'notes.create': {
		note?: {
			description?: string;
			targetable_type?: string;
			targetable_id?: number;
		};
	};
	'notes.delete': {
		id: number;
	};
	'notes.update': {
		id: number;
		note?: {
			description?: string;
			targetable_type?: string;
			targetable_id?: number;
		};
	};
	'records.lookup': {
		q?: string;
		f?: string;
		entities?: string;
		page?: number;
	};
	'records.search': {
		q?: string;
		include?: string;
		per_page?: number;
		page?: number;
	};
	'salesAccounts.clone': {
		id: number;
		sales_account?: {
			name?: string;
		};
	};
	'salesAccounts.create': {
		sales_account?: {
			name?: string;
			custom_field?: {
				cf_domain_name?: string;
			};
		};
	};
	'salesAccounts.delete': {
		id: number;
		delete_associated_contacts_deals?: string;
	};
	'salesAccounts.forget': {
		id: number;
	};
	'salesAccounts.get': {
		id: number;
		include?: string;
	};
	'salesAccounts.listByView': {
		view_id: number;
		page?: number;
	};
	'salesAccounts.listFields': {
		page?: number;
		include?: 'field_group';
	};
	'salesAccounts.listViews': {
		page?: number;
	};
	'salesAccounts.update': {
		id: number;
		sales_account?: {
			custom_field?: {
				cf_domain_name?: string;
			};
		};
	};
	'salesAccounts.updateTeam': {
		id: number;
		team_users?: Array<{
			user_id?: number;
			designation_id?: number;
		}>;
	};
	'salesAccounts.upsert': {
		unique_identifier?: {
			name?: string;
		};
		sales_account?: {
			city?: string;
		};
	};
	'salesActivities.listFields': {
		page?: number;
	};
	'tasks.create': {
		task?: {
			title?: string;
			description?: string;
			due_date?: string;
			owner_id?: string;
			targetable_id?: string;
			targetable_type?: string;
			task_users_attributes?: Array<{
				user_id?: string;
			}>;
		};
	};
	'tasks.delete': {
		task_id: number;
	};
	'tasks.get': {
		id: number;
		include?: string;
	};
	'tasks.list': {
		filter?: string;
		include?: string;
		page?: number;
	};
	'tasks.update': {
		task_id: number;
		task?: {
			title?: string;
			description?: string;
			due_date?: string;
			owner_id?: string;
			targetable_id?: string;
			targetable_type?: string;
			task_users_attributes?: Array<{
				user_id?: string;
			}>;
			status?: number;
		};
	};
};

export type FreshsalesOperationOutputs = {
	'appointments.create': {
		appointment_attendees?: Array<{
			id?: number | null;
			attendee?: {
				type?: string | null;
				id?: number | null;
			} | null;
		}> | null;
		users?: Array<{
			id?: number | null;
			display_name?: string | null;
			avatar?: FreshsalesJsonValue | null;
			type?: string | null;
		}> | null;
		contacts?: Array<{
			id?: number | null;
			display_name?: string | null;
			avatar?: FreshsalesJsonValue | null;
			type?: string | null;
		}> | null;
		appointment?: {
			id?: number | null;
			time_zone?: string | null;
			title?: string | null;
			description?: string | null;
			location?: string | null;
			from_date?: string | null;
			end_date?: string | null;
			latitude?: string | null;
			longitude?: string | null;
			appointment_attendee_ids?: Array<number> | null;
		} | null;
	};
	'appointments.delete': {
		success?: string | null;
	};
	'appointments.get': {
		appointment_attendees?: Array<{
			id?: number | null;
			attendee?: {
				type?: string | null;
				id?: number | null;
			} | null;
		}> | null;
		users?: Array<{
			id?: number | null;
			display_name?: string | null;
			avatar?: FreshsalesJsonValue | null;
			type?: string | null;
		}> | null;
		contacts?: Array<{
			id?: number | null;
			display_name?: string | null;
			avatar?: FreshsalesJsonValue | null;
			type?: string | null;
		}> | null;
		appointment?: {
			id?: number | null;
			time_zone?: string | null;
			title?: string | null;
			description?: string | null;
			location?: string | null;
			from_date?: string | null;
			end_date?: string | null;
			latitude?: string | null;
			longitude?: string | null;
			checkedin_at?: string | null;
			appointment_attendee_ids?: Array<number> | null;
			targetable?: {
				type?: string | null;
				id?: number | null;
			} | null;
			creater_id?: number | null;
		} | null;
	};
	'appointments.list': {
		users?: Array<{
			id?: number | null;
			display_name?: string | null;
			email?: string | null;
		}> | null;
		appointments?: Array<{
			id?: number | null;
			time_zone?: string | null;
			title?: string | null;
			description?: string | null;
			location?: string | null;
			from_date?: string | null;
			end_date?: string | null;
			creater_id?: number | null;
			latitude?: string | null;
			longitude?: string | null;
			checkedin_at?: string | null;
		}> | null;
		meta?: {
			total?: number | null;
		} | null;
	};
	'appointments.update': {
		appointment_attendees?: Array<{
			id?: number | null;
			attendee?: {
				type?: string | null;
				id?: number | null;
			} | null;
		}> | null;
		users?: Array<{
			id?: number | null;
			display_name?: string | null;
			avatar?: FreshsalesJsonValue | null;
			type?: string | null;
		}> | null;
		contacts?: Array<{
			id?: number | null;
			display_name?: string | null;
			avatar?: FreshsalesJsonValue | null;
			type?: string | null;
		}> | null;
		appointment?: {
			id?: number | null;
			time_zone?: string | null;
			title?: string | null;
			description?: string | null;
			location?: string | null;
			from_date?: string | null;
			end_date?: string | null;
			latitude?: string | null;
			longitude?: string | null;
			appointment_attendee_ids?: Array<number> | null;
		} | null;
	};
	'contacts.clone': {
		contact?: {
			id?: number | null;
			first_name?: string | null;
			last_name?: string | null;
			display_name?: string | null;
			avatar?: FreshsalesJsonValue | null;
			job_title?: FreshsalesJsonValue | null;
			city?: FreshsalesJsonValue | null;
			state?: FreshsalesJsonValue | null;
			zipcode?: FreshsalesJsonValue | null;
			country?: FreshsalesJsonValue | null;
			email?: FreshsalesJsonValue | null;
			time_zone?: FreshsalesJsonValue | null;
			work_number?: FreshsalesJsonValue | null;
			mobile_number?: string | null;
			address?: FreshsalesJsonValue | null;
			last_seen?: FreshsalesJsonValue | null;
			lead_score?: number | null;
			last_contacted?: FreshsalesJsonValue | null;
			open_deals_amount?: string | null;
			links?: {
				conversations?: string | null;
				activities?: string | null;
			} | null;
			custom_field?: Record<string, FreshsalesJsonValue> | null;
			updated_at?: string | null;
			keyword?: FreshsalesJsonValue | null;
			medium?: FreshsalesJsonValue | null;
			facebook?: FreshsalesJsonValue | null;
			twitter?: FreshsalesJsonValue | null;
			linkedin?: FreshsalesJsonValue | null;
		} | null;
	};
	'contacts.create': {
		contact?: {
			id?: number | null;
			first_name?: string | null;
			last_name?: string | null;
			display_name?: string | null;
			avatar?: FreshsalesJsonValue | null;
			job_title?: FreshsalesJsonValue | null;
			city?: FreshsalesJsonValue | null;
			state?: FreshsalesJsonValue | null;
			zipcode?: FreshsalesJsonValue | null;
			country?: FreshsalesJsonValue | null;
			email?: FreshsalesJsonValue | null;
			time_zone?: FreshsalesJsonValue | null;
			work_number?: FreshsalesJsonValue | null;
			mobile_number?: string | null;
			address?: FreshsalesJsonValue | null;
			last_seen?: FreshsalesJsonValue | null;
			lead_score?: number | null;
			last_contacted?: FreshsalesJsonValue | null;
			open_deals_amount?: string | null;
			links?: {
				conversations?: string | null;
				activities?: string | null;
			} | null;
			custom_field?: Record<string, FreshsalesJsonValue> | null;
			updated_at?: string | null;
			keyword?: FreshsalesJsonValue | null;
			medium?: FreshsalesJsonValue | null;
			facebook?: FreshsalesJsonValue | null;
			twitter?: FreshsalesJsonValue | null;
			linkedin?: FreshsalesJsonValue | null;
		} | null;
	};
	'contacts.delete': boolean;
	'contacts.forget': boolean;
	'contacts.get': {
		contact?: {
			id?: number | null;
			first_name?: string | null;
			last_name?: string | null;
			display_name?: string | null;
			avatar?: FreshsalesJsonValue | null;
			job_title?: FreshsalesJsonValue | null;
			city?: FreshsalesJsonValue | null;
			state?: FreshsalesJsonValue | null;
			zipcode?: FreshsalesJsonValue | null;
			country?: FreshsalesJsonValue | null;
			email?: FreshsalesJsonValue | null;
			time_zone?: FreshsalesJsonValue | null;
			work_number?: FreshsalesJsonValue | null;
			mobile_number?: string | null;
			address?: FreshsalesJsonValue | null;
			last_seen?: FreshsalesJsonValue | null;
			lead_score?: number | null;
			last_contacted?: FreshsalesJsonValue | null;
			open_deals_amount?: string | null;
			links?: {
				conversations?: string | null;
				activities?: string | null;
			} | null;
			custom_field?: {
				cf_is_active?: boolean | null;
			} | null;
			updated_at?: string | null;
			keyword?: FreshsalesJsonValue | null;
			medium?: FreshsalesJsonValue | null;
			facebook?: FreshsalesJsonValue | null;
			twitter?: FreshsalesJsonValue | null;
			linkedin?: FreshsalesJsonValue | null;
			sales_accounts?: Array<{
				avatar?: FreshsalesJsonValue | null;
				id?: number | null;
				is_primary?: boolean | null;
				name?: string | null;
				partial?: boolean | null;
				website?: FreshsalesJsonValue | null;
			}> | null;
		} | null;
	};
	'contacts.getLists': {
		contacts?: Array<{
			id?: number | null;
			first_name?: string | null;
			last_name?: string | null;
			display_name?: string | null;
			avatar?: FreshsalesJsonValue | null;
			job_title?: FreshsalesJsonValue | null;
			city?: FreshsalesJsonValue | null;
			state?: FreshsalesJsonValue | null;
			zipcode?: FreshsalesJsonValue | null;
			country?: FreshsalesJsonValue | null;
			email?: string | null;
			emails?: Array<{
				id?: number | null;
				value?: string | null;
				is_primary?: boolean | null;
				label?: FreshsalesJsonValue | null;
				_destroy?: boolean | null;
			}> | null;
			time_zone?: FreshsalesJsonValue | null;
			work_number?: FreshsalesJsonValue | null;
			mobile_number?: FreshsalesJsonValue | null;
			address?: FreshsalesJsonValue | null;
			last_seen?: FreshsalesJsonValue | null;
			lead_score?: number | null;
			last_contacted?: FreshsalesJsonValue | null;
			open_deals_amount?: string | null;
			won_deals_amount?: string | null;
			last_contacted_sales_activity_mode?: FreshsalesJsonValue | null;
			custom_field?: Record<string, FreshsalesJsonValue> | null;
			created_at?: string | null;
			updated_at?: string | null;
			keyword?: FreshsalesJsonValue | null;
			medium?: FreshsalesJsonValue | null;
			last_contacted_mode?: FreshsalesJsonValue | null;
			recent_note?: FreshsalesJsonValue | null;
			won_deals_count?: number | null;
			last_contacted_via_sales_activity?: FreshsalesJsonValue | null;
			completed_sales_sequences?: FreshsalesJsonValue | null;
			active_sales_sequences?: FreshsalesJsonValue | null;
			web_form_ids?: FreshsalesJsonValue | null;
			open_deals_count?: number | null;
			last_assigned_at?: string | null;
			tags?: Array<FreshsalesJsonValue> | null;
			facebook?: FreshsalesJsonValue | null;
			twitter?: FreshsalesJsonValue | null;
			linkedin?: FreshsalesJsonValue | null;
			is_deleted?: boolean | null;
			team_user_ids?: FreshsalesJsonValue | null;
			external_id?: FreshsalesJsonValue | null;
			work_email?: FreshsalesJsonValue | null;
			subscription_status?: number | null;
			subscription_types?: string | null;
			customer_fit?: number | null;
			record_type_id?: string | null;
			whatsapp_subscription_status?: number | null;
			sms_subscription_status?: number | null;
			last_seen_chat?: FreshsalesJsonValue | null;
			first_seen_chat?: FreshsalesJsonValue | null;
			locale?: FreshsalesJsonValue | null;
			total_sessions?: FreshsalesJsonValue | null;
			phone_numbers?: Array<FreshsalesJsonValue> | null;
		}> | null;
		meta?: {
			total_pages?: number | null;
			total?: number | null;
			avatar_data?: {
				Contact?: {
					'1'?: FreshsalesJsonValue | null;
					'2'?: FreshsalesJsonValue | null;
				} | null;
			} | null;
		} | null;
	};
	'contacts.listActivities': {
		users?: Array<Record<string, FreshsalesJsonValue>> | null;
		activities?: Array<Record<string, FreshsalesJsonValue>> | null;
	};
	'contacts.listByView': {
		contacts?: Array<{
			partial?: boolean | null;
			id?: number | null;
			job_title?: string | null;
			lead_score?: number | null;
			email?: string | null;
			work_number?: string | null;
			mobile_number?: string | null;
			open_deals_amount?: string | null;
			display_name?: string | null;
			avatar?: string | null;
			last_contacted_mode?: string | null;
			last_contacted?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			city?: string | null;
			country?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		meta?: {
			total?: number | null;
		} | null;
	};
	'contacts.listDocuments': {
		users?: Array<{
			id?: number | null;
			display_name?: string | null;
			email?: string | null;
			is_active?: boolean | null;
			work_number?: string | null;
			mobile_number?: FreshsalesJsonValue | null;
		}> | null;
		documents?: Array<{
			id?: number | null;
			url?: string | null;
			name?: string | null;
			is_shared?: boolean | null;
			content_file_size?: number | null;
			content_content_type?: string | null;
			content_updated_at?: string | null;
			content_file_size_readable?: string | null;
			created_at?: string | null;
			is_attached?: boolean | null;
			creater_id?: number | null;
		}> | null;
		document_links?: Array<{
			id?: number | null;
			url?: string | null;
			name?: string | null;
			is_shared?: boolean | null;
			created_at?: string | null;
			is_attached?: boolean | null;
			creater_id?: number | null;
		}> | null;
	};
	'contacts.listFields': {
		fields?: Array<{
			id?: number | null;
			label?: string | null;
			name?: string | null;
		}> | null;
	};
	'contacts.listViews': {
		filters?: Array<{
			id?: number | null;
			name?: string | null;
			model_class_name?: string | null;
			user_id?: number | null;
			is_default?: boolean | null;
			is_public?: boolean | null;
			updated_at?: string | null;
		}> | null;
	};
	'contacts.update': {
		contact?: {
			id?: number | null;
			first_name?: string | null;
			last_name?: string | null;
			display_name?: string | null;
			avatar?: FreshsalesJsonValue | null;
			job_title?: FreshsalesJsonValue | null;
			city?: FreshsalesJsonValue | null;
			state?: FreshsalesJsonValue | null;
			zipcode?: FreshsalesJsonValue | null;
			country?: FreshsalesJsonValue | null;
			email?: FreshsalesJsonValue | null;
			time_zone?: FreshsalesJsonValue | null;
			work_number?: FreshsalesJsonValue | null;
			mobile_number?: string | null;
			address?: FreshsalesJsonValue | null;
			last_seen?: FreshsalesJsonValue | null;
			lead_score?: number | null;
			last_contacted?: FreshsalesJsonValue | null;
			open_deals_amount?: string | null;
			links?: {
				conversations?: string | null;
				activities?: string | null;
			} | null;
			custom_field?: {
				cf_is_active?: boolean | null;
			} | null;
			updated_at?: string | null;
			keyword?: FreshsalesJsonValue | null;
			medium?: FreshsalesJsonValue | null;
			facebook?: FreshsalesJsonValue | null;
			twitter?: FreshsalesJsonValue | null;
			linkedin?: FreshsalesJsonValue | null;
		} | null;
	};
	'contacts.updateTeam': {
		team_users?: Array<{
			entity_id?: number | null;
			user_id?: number | null;
			designation_id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
	};
	'contacts.upsert': {
		contact?: {
			id?: number | null;
			first_name?: string | null;
			last_name?: string | null;
			display_name?: string | null;
			avatar?: FreshsalesJsonValue | null;
			job_title?: FreshsalesJsonValue | null;
			city?: FreshsalesJsonValue | null;
			state?: FreshsalesJsonValue | null;
			zipcode?: FreshsalesJsonValue | null;
			country?: FreshsalesJsonValue | null;
			email?: string | null;
			time_zone?: FreshsalesJsonValue | null;
			work_number?: FreshsalesJsonValue | null;
			mobile_number?: string | null;
			address?: FreshsalesJsonValue | null;
			last_seen?: FreshsalesJsonValue | null;
			lead_score?: number | null;
			last_contacted?: FreshsalesJsonValue | null;
			open_deals_amount?: string | null;
			links?: {
				conversations?: string | null;
				activities?: string | null;
			} | null;
			custom_field?: Record<string, FreshsalesJsonValue> | null;
			updated_at?: string | null;
			keyword?: FreshsalesJsonValue | null;
			medium?: FreshsalesJsonValue | null;
			facebook?: FreshsalesJsonValue | null;
			twitter?: FreshsalesJsonValue | null;
			linkedin?: FreshsalesJsonValue | null;
		} | null;
	};
	'deals.clone': {
		users?: Array<{
			id?: number | null;
			display_name?: string | null;
			email?: string | null;
		}> | null;
		deal?: {
			id?: number | null;
			name?: string | null;
			amount?: string | null;
			base_currency_amount?: string | null;
			expected_close?: FreshsalesJsonValue | null;
			closed_date?: FreshsalesJsonValue | null;
			stage_updated_time?: string | null;
			custom_field?: Record<string, FreshsalesJsonValue> | null;
			probability?: FreshsalesJsonValue | null;
			updated_at?: string | null;
			created_at?: string | null;
			age?: FreshsalesJsonValue | null;
			creater_id?: number | null;
		} | null;
	};
	'deals.create': {
		users?: Array<{
			id?: number | null;
			display_name?: string | null;
			email?: string | null;
		}> | null;
		deal?: {
			id?: number | null;
			name?: string | null;
			amount?: string | null;
			base_currency_amount?: string | null;
			expected_close?: FreshsalesJsonValue | null;
			closed_date?: FreshsalesJsonValue | null;
			stage_updated_time?: string | null;
			custom_field?: Record<string, FreshsalesJsonValue> | null;
			probability?: FreshsalesJsonValue | null;
			updated_at?: string | null;
			created_at?: string | null;
			age?: FreshsalesJsonValue | null;
			creater_id?: number | null;
		} | null;
	};
	'deals.delete': boolean;
	'deals.forget': boolean;
	'deals.get': {
		users?: Array<{
			id?: number | null;
			display_name?: string | null;
			email?: string | null;
		}> | null;
		deal?: {
			id?: number | null;
			name?: string | null;
			amount?: string | null;
			base_currency_amount?: string | null;
			expected_close?: FreshsalesJsonValue | null;
			closed_date?: FreshsalesJsonValue | null;
			stage_updated_time?: string | null;
			custom_field?: {
				cf_number_of_agents?: number | null;
			} | null;
			probability?: FreshsalesJsonValue | null;
			updated_at?: string | null;
			created_at?: string | null;
			age?: FreshsalesJsonValue | null;
			owner_id?: number | null;
		} | null;
	};
	'deals.listByView': {
		deals?: Array<{
			id?: number | null;
			name?: string | null;
			amount?: string | null;
			expected_close?: FreshsalesJsonValue | null;
			closed_date?: FreshsalesJsonValue | null;
			stage_updated_time?: string | null;
			custom_field?: {
				cf_number_of_agents?: number | null;
			} | null;
			probability?: number | null;
			updated_at?: string | null;
			created_at?: string | null;
			age?: FreshsalesJsonValue | null;
		}> | null;
		meta?: {
			total?: number | null;
		} | null;
	};
	'deals.listFields': {
		fields?: Array<{
			id?: number | null;
			label?: string | null;
			name?: string | null;
		}> | null;
	};
	'deals.listViews': {
		filters?: Array<{
			id?: number | null;
			name?: string | null;
			model_class_name?: string | null;
			user_id?: number | null;
			is_default?: boolean | null;
			is_public?: boolean | null;
			updated_at?: string | null;
		}> | null;
	};
	'deals.update': {
		users?: Array<{
			id?: number | null;
			display_name?: string | null;
			email?: string | null;
		}> | null;
		deal?: {
			id?: number | null;
			name?: string | null;
			amount?: string | null;
			base_currency_amount?: string | null;
			expected_close?: FreshsalesJsonValue | null;
			closed_date?: FreshsalesJsonValue | null;
			stage_updated_time?: string | null;
			custom_field?: {
				cf_number_of_agents?: number | null;
			} | null;
			probability?: number | null;
			updated_at?: string | null;
			created_at?: string | null;
			age?: FreshsalesJsonValue | null;
			updater_id?: number | null;
		} | null;
	};
	'deals.updateTeam': {
		team_users?: Array<{
			entity_id?: number | null;
			user_id?: number | null;
			designation_id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
	};
	'deals.upsert': {
		deal?: {
			id?: number | null;
			name?: string | null;
			amount?: string | null;
			base_currency_amount?: string | null;
			expected_close?: FreshsalesJsonValue | null;
			closed_date?: FreshsalesJsonValue | null;
			stage_updated_time?: string | null;
			custom_field?: {
				cf_number_of_agents?: number | null;
			} | null;
			probability?: number | null;
			updated_at?: string | null;
			created_at?: string | null;
			age?: FreshsalesJsonValue | null;
			updater_id?: number | null;
		} | null;
	};
	'notes.create': {
		note?: {
			id?: number | null;
			description?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
	};
	'notes.delete': {
		note?: {
			id?: number | null;
			description?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
	};
	'notes.update': {
		note?: {
			id?: number | null;
			description?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
	};
	'records.lookup': {
		contacts?: {
			contacts?: Array<{
				id?: number | null;
				job_title?: string | null;
				email?: string | null;
				work_number?: string | null;
				mobile_number?: string | null;
				address?: string | null;
				city?: string | null;
				state?: string | null;
				zipcode?: string | null;
				country?: string | null;
				time_zone?: FreshsalesJsonValue | null;
				display_name?: string | null;
				avatar?: string | null;
				keyword?: string | null;
				medium?: string | null;
				last_seen?: string | null;
				last_contacted?: string | null;
				lead_score?: number | null;
				stage_updated_time?: string | null;
				first_name?: string | null;
				last_name?: string | null;
				company?: {
					id?: number | null;
					name?: string | null;
					address?: string | null;
					city?: string | null;
					state?: string | null;
					zipcode?: string | null;
					country?: string | null;
					number_of_employees?: FreshsalesJsonValue | null;
					annual_revenue?: FreshsalesJsonValue | null;
					website?: string | null;
					phone?: string | null;
					industry_type_id?: number | null;
					business_type_id?: number | null;
				} | null;
				deal?: FreshsalesJsonValue | null;
				links?: {
					conversations?: string | null;
					activities?: string | null;
				} | null;
				custom_field?: {
					cf_primary?: boolean | null;
					cf_tamper?: FreshsalesJsonValue | null;
				} | null;
				updated_at?: string | null;
				facebook?: FreshsalesJsonValue | null;
				twitter?: string | null;
				linkedin?: string | null;
			}> | null;
		} | null;
	};
	'records.search': Array<{
		id?: string | null;
		type?: string | null;
		name?: string | null;
		email?: string | null;
		avatar?: string | null;
	}>;
	'salesAccounts.clone': {
		sales_account?: {
			id?: number | null;
			name?: string | null;
			address?: FreshsalesJsonValue | null;
			city?: FreshsalesJsonValue | null;
			state?: FreshsalesJsonValue | null;
			zipcode?: FreshsalesJsonValue | null;
			country?: FreshsalesJsonValue | null;
			number_of_employees?: FreshsalesJsonValue | null;
			annual_revenue?: FreshsalesJsonValue | null;
			website?: FreshsalesJsonValue | null;
			phone?: FreshsalesJsonValue | null;
			open_deals_amount?: string | null;
			last_contacted?: FreshsalesJsonValue | null;
			last_contacted_mode?: FreshsalesJsonValue | null;
			facebook?: FreshsalesJsonValue | null;
			twitter?: FreshsalesJsonValue | null;
			linkedin?: FreshsalesJsonValue | null;
			links?: {
				conversations?: string | null;
			} | null;
			custom_field?: {
				cf_domain_name?: string | null;
			} | null;
			updated_at?: string | null;
			open_deals_count?: number | null;
			avatar?: FreshsalesJsonValue | null;
		} | null;
	};
	'salesAccounts.create': {
		sales_account?: {
			id?: number | null;
			name?: string | null;
			address?: FreshsalesJsonValue | null;
			city?: FreshsalesJsonValue | null;
			state?: FreshsalesJsonValue | null;
			zipcode?: FreshsalesJsonValue | null;
			country?: FreshsalesJsonValue | null;
			number_of_employees?: FreshsalesJsonValue | null;
			annual_revenue?: FreshsalesJsonValue | null;
			website?: FreshsalesJsonValue | null;
			phone?: FreshsalesJsonValue | null;
			open_deals_amount?: string | null;
			last_contacted?: FreshsalesJsonValue | null;
			last_contacted_mode?: FreshsalesJsonValue | null;
			facebook?: FreshsalesJsonValue | null;
			twitter?: FreshsalesJsonValue | null;
			linkedin?: FreshsalesJsonValue | null;
			links?: {
				conversations?: string | null;
			} | null;
			custom_field?: {
				cf_domain_name?: string | null;
			} | null;
			updated_at?: string | null;
			open_deals_count?: number | null;
			avatar?: FreshsalesJsonValue | null;
		} | null;
	};
	'salesAccounts.delete': boolean;
	'salesAccounts.forget': boolean;
	'salesAccounts.get': {
		users?: Array<{
			id?: number | null;
			display_name?: string | null;
			email?: string | null;
		}> | null;
		sales_account?: {
			id?: number | null;
			name?: string | null;
			address?: FreshsalesJsonValue | null;
			city?: FreshsalesJsonValue | null;
			state?: FreshsalesJsonValue | null;
			zipcode?: FreshsalesJsonValue | null;
			country?: FreshsalesJsonValue | null;
			number_of_employees?: FreshsalesJsonValue | null;
			annual_revenue?: FreshsalesJsonValue | null;
			website?: FreshsalesJsonValue | null;
			phone?: FreshsalesJsonValue | null;
			open_deals_amount?: string | null;
			last_contacted?: FreshsalesJsonValue | null;
			last_contacted_mode?: FreshsalesJsonValue | null;
			facebook?: FreshsalesJsonValue | null;
			twitter?: FreshsalesJsonValue | null;
			linkedin?: FreshsalesJsonValue | null;
			links?: {
				conversations?: string | null;
			} | null;
			custom_field?: {
				cf_domain_name?: string | null;
			} | null;
			updated_at?: string | null;
			open_deals_count?: number | null;
			avatar?: FreshsalesJsonValue | null;
			owner_id?: number | null;
		} | null;
	};
	'salesAccounts.listByView': {
		sales_accounts?: Array<{
			id?: number | null;
			name?: string | null;
			last_contacted?: string | null;
			last_contacted_mode?: string | null;
			city?: string | null;
			state?: string | null;
			country?: string | null;
			open_deals_amount?: string | null;
			avatar?: FreshsalesJsonValue | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		meta?: {
			total_pages?: number | null;
			total?: number | null;
		} | null;
	};
	'salesAccounts.listFields': {
		fields?: Array<{
			id?: number | null;
			label?: string | null;
			name?: string | null;
		}> | null;
	};
	'salesAccounts.listViews': {
		filters?: Array<{
			id?: number | null;
			name?: string | null;
			model_class_name?: string | null;
			user_id?: number | null;
			is_default?: boolean | null;
			is_public?: boolean | null;
			updated_at?: string | null;
		}> | null;
	};
	'salesAccounts.update': {
		sales_account?: {
			id?: number | null;
			name?: string | null;
			address?: FreshsalesJsonValue | null;
			city?: FreshsalesJsonValue | null;
			state?: FreshsalesJsonValue | null;
			zipcode?: FreshsalesJsonValue | null;
			country?: FreshsalesJsonValue | null;
			number_of_employees?: FreshsalesJsonValue | null;
			annual_revenue?: FreshsalesJsonValue | null;
			website?: FreshsalesJsonValue | null;
			phone?: FreshsalesJsonValue | null;
			open_deals_amount?: string | null;
			last_contacted?: FreshsalesJsonValue | null;
			last_contacted_mode?: FreshsalesJsonValue | null;
			facebook?: FreshsalesJsonValue | null;
			twitter?: FreshsalesJsonValue | null;
			linkedin?: FreshsalesJsonValue | null;
			links?: {
				conversations?: string | null;
			} | null;
			custom_field?: {
				cf_domain_name?: string | null;
			} | null;
			updated_at?: string | null;
			open_deals_count?: number | null;
			avatar?: FreshsalesJsonValue | null;
		} | null;
	};
	'salesAccounts.updateTeam': {
		team_users?: Array<{
			entity_id?: number | null;
			user_id?: number | null;
			designation_id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
	};
	'salesAccounts.upsert': {
		sales_account?: {
			id?: number | null;
			name?: string | null;
			address?: FreshsalesJsonValue | null;
			city?: string | null;
			state?: FreshsalesJsonValue | null;
			zipcode?: FreshsalesJsonValue | null;
			country?: FreshsalesJsonValue | null;
			number_of_employees?: FreshsalesJsonValue | null;
			annual_revenue?: FreshsalesJsonValue | null;
			website?: FreshsalesJsonValue | null;
			phone?: FreshsalesJsonValue | null;
			open_deals_amount?: string | null;
			last_contacted?: FreshsalesJsonValue | null;
			last_contacted_mode?: FreshsalesJsonValue | null;
			facebook?: FreshsalesJsonValue | null;
			twitter?: FreshsalesJsonValue | null;
			linkedin?: FreshsalesJsonValue | null;
			links?: {
				conversations?: string | null;
			} | null;
			custom_field?: {
				cf_domain_name?: string | null;
			} | null;
			updated_at?: string | null;
			open_deals_count?: number | null;
			avatar?: FreshsalesJsonValue | null;
		} | null;
	};
	'salesActivities.listFields': {
		fields?: Array<{
			id?: number | null;
			label?: string | null;
			name?: string | null;
			type?: string | null;
			default?: boolean | null;
			actionable?: boolean | null;
			position?: number | null;
			choices?: Array<FreshsalesJsonValue> | null;
			base_model?: string | null;
			required?: boolean | null;
			quick_add_position?: number | null;
			visible?: boolean | null;
		}> | null;
	};
	'tasks.create': {
		task?: {
			id?: number | null;
			status?: number | null;
			title?: string | null;
			description?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			owner_id?: number | null;
			due_date?: string | null;
			creater_id?: number | null;
		} | null;
	};
	'tasks.delete': {
		task?: {
			id?: number | null;
			status?: number | null;
			title?: string | null;
			description?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			owner_id?: number | null;
			due_date?: string | null;
			creater_id?: number | null;
		} | null;
	};
	'tasks.get': {
		users?: Array<{
			id?: number | null;
			display_name?: string | null;
			avatar?: FreshsalesJsonValue | null;
			type?: string | null;
		}> | null;
		contacts?: Array<{
			id?: number | null;
			avatar?: FreshsalesJsonValue | null;
			display_name?: string | null;
		}> | null;
		task?: {
			id?: number | null;
			status?: number | null;
			title?: string | null;
			description?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			owner_id?: number | null;
			due_date?: string | null;
			creater_id?: number | null;
			user_ids?: Array<number> | null;
			targetable?: {
				type?: string | null;
				id?: number | null;
			} | null;
		} | null;
	};
	'tasks.list': {
		users?: Array<{
			id?: number | null;
			display_name?: string | null;
			avatar?: FreshsalesJsonValue | null;
			type?: string | null;
		}> | null;
		tasks?: Array<{
			id?: number | null;
			status?: number | null;
			title?: string | null;
			description?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			owner_id?: number | null;
			due_date?: string | null;
			creater_id?: number | null;
		}> | null;
		meta?: {
			total?: number | null;
		} | null;
	};
	'tasks.update': {
		users?: Array<{
			id?: number | null;
			display_name?: string | null;
			avatar?: FreshsalesJsonValue | null;
			type?: string | null;
		}> | null;
		task?: {
			id?: number | null;
			status?: number | null;
			title?: string | null;
			description?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			owner_id?: number | null;
			due_date?: string | null;
			creater_id?: number | null;
			user_ids?: Array<number> | null;
		} | null;
	};
};
