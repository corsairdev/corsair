// Generated from Donately's OpenAPI spec (https://developer.donate.ly/api/,
// fetched 2026-12-12); donately-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type DonatelyJsonValue =
	| null
	| boolean
	| number
	| string
	| DonatelyJsonValue[]
	| { [key: string]: DonatelyJsonValue | undefined };

export const DONATELY_OPERATION_IDS = [
	'accounts.get',
	'accounts.getCurrent',
	'accounts.list',
	'campaigns.delete',
	'campaigns.get',
	'campaigns.list',
	'donations.create',
	'donations.get',
	'donations.list',
	'donations.refund',
	'donations.sendReceipt',
	'forms.delete',
	'forms.get',
	'forms.getConfig',
	'forms.list',
	'forms.setDefault',
	'fundraisers.get',
	'fundraisers.list',
	'people.get',
	'people.list',
	'subscriptions.chargeNow',
	'subscriptions.get',
	'subscriptions.list',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.list',
	'webhooks.update',
] as const;

export type DonatelyOperationId = (typeof DONATELY_OPERATION_IDS)[number];

export type DonatelyOperationInputs = {
	'accounts.get': {
		/** Id */
		id: string;
	};
	'accounts.getCurrent': Record<string, never>;
	'accounts.list': {
		/** Limit */
		limit?: number;
		/** Offset */
		offset?: number;
	};
	'campaigns.delete': {
		/** Id */
		id: string;
	};
	'campaigns.get': {
		/** Id */
		id: string;
	};
	'campaigns.list': {
		/** Limit */
		limit?: number;
		/** Offset */
		offset?: number;
		/** Sort */
		sort?: 'ASC' | 'DESC';
		/** Order by */
		order_by?: string;
		/** Status */
		status?: 'draft' | 'published' | 'archived';
		/** Type */
		type?: string;
		/** Keyword */
		keyword?: string;
		/** Has fundraisers */
		has_fundraisers?: boolean;
	};
	'donations.create': {
		amount_in_cents: number;
		campaign_id?: string;
		fundraiser_id?: string;
		first_name?: string;
		last_name?: string;
		email?: string;
		currency?: string;
		anonymous?: boolean;
		comment?: string;
		on_behalf_of?: string;
		meta_data?: Record<string, DonatelyJsonValue>;
		donation_type?: 'card' | 'stripe' | 'ach' | 'paypal' | 'cash' | 'dipjar';
		origin?: string;
		notes?: string;
		ecard?: Record<string, DonatelyJsonValue>;
	};
	'donations.get': {
		/** Id */
		id: string;
	};
	'donations.list': {
		/** Limit */
		limit?: number;
		/** Offset */
		offset?: number;
		/** Sort */
		sort?: 'ASC' | 'DESC';
		/** Order by */
		order_by?: string;
		/** Status */
		status?: 'completed' | 'pending' | 'refunded' | 'rejected';
		/** Person id */
		person_id?: string;
		/** Campaign id */
		campaign_id?: string;
		/** Fundraiser id */
		fundraiser_id?: string;
		/** Donation type */
		donation_type?: 'cc' | 'cash_or_check';
		/** Recurring */
		recurring?: boolean;
		/** Anonymous */
		anonymous?: boolean;
		/** Currency */
		currency?: string;
		/** Keyword */
		keyword?: string;
		/** Amount in cents */
		amount_in_cents?: number;
		/** Created[gt] */
		'created[gt]'?: number | string;
		/** Created[lt] */
		'created[lt]'?: number | string;
		/** Updated[gt] */
		'updated[gt]'?: number | string;
		/** Updated[lt] */
		'updated[lt]'?: number | string;
	};
	'donations.refund': {
		/** Id */
		id: string;
	};
	'donations.sendReceipt': {
		/** Id */
		id: string;
	};
	'forms.delete': {
		/** Id */
		id: string;
	};
	'forms.get': {
		/** Id */
		id: string;
	};
	'forms.getConfig': {
		/** Id */
		id: string;
	};
	'forms.list': {
		/** Limit */
		limit?: number;
		/** Offset */
		offset?: number;
	};
	'forms.setDefault': {
		/** Id */
		id: string;
	};
	'fundraisers.get': {
		/** Id */
		id: string;
	};
	'fundraisers.list': {
		/** Limit */
		limit?: number;
		/** Offset */
		offset?: number;
		/** Campaign id */
		campaign_id?: string;
	};
	'people.get': {
		/** Id */
		id: string;
	};
	'people.list': {
		/** Limit */
		limit?: number;
		/** Offset */
		offset?: number;
		/** Keyword */
		keyword?: string;
	};
	'subscriptions.chargeNow': {
		/** Id */
		id: string;
	};
	'subscriptions.get': {
		/** Id */
		id: string;
	};
	'subscriptions.list': {
		/** Limit */
		limit?: number;
		/** Offset */
		offset?: number;
	};
	'webhooks.create': {
		hook:
			| 'account.donation.create.success'
			| 'account.donation.update.success'
			| 'account.subscription.update.success'
			| 'account.subscription.recur.failure'
			| 'account.campaign.create.success'
			| 'account.fundraiser.create.success'
			| 'account.person.pii.update.success'
			| 'account.person.erase.success';
		post_url: string;
		title?: string;
	};
	'webhooks.delete': {
		/** Id */
		id: string;
	};
	'webhooks.get': {
		/** Id */
		id: string;
	};
	'webhooks.list': {
		/** Limit */
		limit?: number;
		/** Offset */
		offset?: number;
		/** Hook */
		hook?: string;
		/** Order by */
		order_by?: 'created_at' | 'hook' | 'post_url' | 'title';
		/** Order */
		order?: 'ASC' | 'DESC';
		/** Disabled */
		disabled?: boolean;
		/** Status */
		status?: 'success' | 'failed';
	};
	'webhooks.update': {
		/** Id */
		id: string;
		post_url?: string;
		title?: string;
		disabled?: boolean;
	};
};

export type DonatelyOperationOutputs = {
	'accounts.get': {
		object?: string | null;
		id?: string | null;
		title?: string | null;
		currency?: string | null;
		partner_type?: string | null;
		page_template?: Record<string, DonatelyJsonValue> | null;
		billing?: {
			plan?: string | null;
			subscription_stripe_id?: string | null;
			subscription_prepaid_max_usd?: number | null;
			subscription_status?: string | null;
		} | null;
		created_at?: string | null;
		updated_at?: string | null;
		request_id?: string | null;
	};
	'accounts.getCurrent': {
		object?: string | null;
		id?: string | null;
		title?: string | null;
		currency?: string | null;
		partner_type?: string | null;
		page_template?: Record<string, DonatelyJsonValue> | null;
		billing?: {
			plan?: string | null;
			subscription_stripe_id?: string | null;
			subscription_prepaid_max_usd?: number | null;
			subscription_status?: string | null;
		} | null;
		created_at?: string | null;
		updated_at?: string | null;
		request_id?: string | null;
	};
	'accounts.list': {
		object?: string | null;
		data?: Array<{
			object?: string | null;
			id?: string | null;
			title?: string | null;
			currency?: string | null;
			partner_type?: string | null;
			page_template?: Record<string, DonatelyJsonValue> | null;
			billing?: {
				plan?: string | null;
				subscription_stripe_id?: string | null;
				subscription_prepaid_max_usd?: number | null;
				subscription_status?: string | null;
			} | null;
			created_at?: string | null;
			updated_at?: string | null;
			request_id?: string | null;
		}> | null;
		summary?: {
			total_count?: number | null;
			offset?: number | null;
			limit?: number | null;
		} | null;
		params?: {
			account_id?: string | null;
			api_version?: string | null;
			limit?: number | null;
			offset?: number | null;
		} | null;
		request_id?: string | null;
	};
	'campaigns.delete':
		| {
				object?: string | null;
				id?: string | null;
				title?: string | null;
				status?: string | null;
				type?: string | null;
				goal_in_cents?: number | null;
				total_raised_in_cents?: number | null;
				page_template?: Record<string, DonatelyJsonValue> | null;
				created_at?: string | null;
				request_id?: string | null;
		  }
		| {
				ok?: boolean | null;
				status?: number | null;
		  };
	'campaigns.get': {
		object?: string | null;
		id?: string | null;
		title?: string | null;
		status?: string | null;
		type?: string | null;
		goal_in_cents?: number | null;
		total_raised_in_cents?: number | null;
		page_template?: Record<string, DonatelyJsonValue> | null;
		created_at?: string | null;
		request_id?: string | null;
	};
	'campaigns.list': {
		object?: string | null;
		data?: Array<{
			object?: string | null;
			id?: string | null;
			title?: string | null;
			status?: string | null;
			type?: string | null;
			goal_in_cents?: number | null;
			total_raised_in_cents?: number | null;
			page_template?: Record<string, DonatelyJsonValue> | null;
			created_at?: string | null;
			request_id?: string | null;
		}> | null;
		summary?: {
			total_count?: number | null;
			offset?: number | null;
			limit?: number | null;
		} | null;
		params?: {
			account_id?: string | null;
			api_version?: string | null;
			limit?: number | null;
			offset?: number | null;
		} | null;
		request_id?: string | null;
	};
	'donations.create':
		| {
				object?: string | null;
				id?: string | null;
				amount_in_cents?: number | null;
				currency?: string | null;
				status?: string | null;
				campaign_id?: string | null;
				person_id?: string | null;
				recurring?: boolean | null;
				anonymous?: boolean | null;
				comment?: string | null;
				on_behalf_of?: DonatelyJsonValue | null;
				donation_type?: string | null;
				origin?: string | null;
				notes?: string | null;
				paypal_order_id?: DonatelyJsonValue | null;
				subscription?: {
					id?: string | null;
					recurring_start_day?: number | null;
					recurring_stop_day?: DonatelyJsonValue | null;
					recurring_frequency?: string | null;
				} | null;
				fundraiser?: {
					id?: string | null;
					type?: string | null;
				} | null;
				form?: {
					id?: string | null;
					title?: string | null;
				} | null;
				created_at?: string | null;
				updated_at?: string | null;
				request_id?: string | null;
		  }
		| {
				ok?: boolean | null;
				status?: number | null;
		  };
	'donations.get': {
		object?: string | null;
		id?: string | null;
		amount_in_cents?: number | null;
		currency?: string | null;
		status?: string | null;
		campaign_id?: string | null;
		person_id?: string | null;
		recurring?: boolean | null;
		anonymous?: boolean | null;
		comment?: string | null;
		on_behalf_of?: DonatelyJsonValue | null;
		donation_type?: string | null;
		origin?: string | null;
		notes?: string | null;
		paypal_order_id?: DonatelyJsonValue | null;
		subscription?: {
			id?: string | null;
			recurring_start_day?: number | null;
			recurring_stop_day?: DonatelyJsonValue | null;
			recurring_frequency?: string | null;
		} | null;
		fundraiser?: {
			id?: string | null;
			type?: string | null;
		} | null;
		form?: {
			id?: string | null;
			title?: string | null;
		} | null;
		created_at?: string | null;
		updated_at?: string | null;
		request_id?: string | null;
	};
	'donations.list': {
		object?: string | null;
		data?: Array<{
			object?: string | null;
			id?: string | null;
			amount_in_cents?: number | null;
			currency?: string | null;
			status?: string | null;
			campaign_id?: string | null;
			person_id?: string | null;
			recurring?: boolean | null;
			anonymous?: boolean | null;
			comment?: string | null;
			on_behalf_of?: DonatelyJsonValue | null;
			donation_type?: string | null;
			origin?: string | null;
			notes?: string | null;
			paypal_order_id?: DonatelyJsonValue | null;
			subscription?: {
				id?: string | null;
				recurring_start_day?: number | null;
				recurring_stop_day?: DonatelyJsonValue | null;
				recurring_frequency?: string | null;
			} | null;
			fundraiser?: {
				id?: string | null;
				type?: string | null;
			} | null;
			form?: {
				id?: string | null;
				title?: string | null;
			} | null;
			created_at?: string | null;
			updated_at?: string | null;
			request_id?: string | null;
		}> | null;
		summary?: {
			total_count?: number | null;
			offset?: number | null;
			limit?: number | null;
		} | null;
		params?: {
			account_id?: string | null;
			api_version?: string | null;
			limit?: number | null;
			offset?: number | null;
		} | null;
		request_id?: string | null;
	};
	'donations.refund':
		| {
				object?: string | null;
				id?: string | null;
				amount_in_cents?: number | null;
				currency?: string | null;
				status?: string | null;
				campaign_id?: string | null;
				person_id?: string | null;
				recurring?: boolean | null;
				anonymous?: boolean | null;
				comment?: string | null;
				on_behalf_of?: DonatelyJsonValue | null;
				donation_type?: string | null;
				origin?: string | null;
				notes?: string | null;
				paypal_order_id?: DonatelyJsonValue | null;
				subscription?: {
					id?: string | null;
					recurring_start_day?: number | null;
					recurring_stop_day?: DonatelyJsonValue | null;
					recurring_frequency?: string | null;
				} | null;
				fundraiser?: {
					id?: string | null;
					type?: string | null;
				} | null;
				form?: {
					id?: string | null;
					title?: string | null;
				} | null;
				created_at?: string | null;
				updated_at?: string | null;
				request_id?: string | null;
		  }
		| {
				ok?: boolean | null;
				status?: number | null;
		  };
	'donations.sendReceipt':
		| {
				object?: string | null;
				id?: string | null;
				amount_in_cents?: number | null;
				currency?: string | null;
				status?: string | null;
				campaign_id?: string | null;
				person_id?: string | null;
				recurring?: boolean | null;
				anonymous?: boolean | null;
				comment?: string | null;
				on_behalf_of?: DonatelyJsonValue | null;
				donation_type?: string | null;
				origin?: string | null;
				notes?: string | null;
				paypal_order_id?: DonatelyJsonValue | null;
				subscription?: {
					id?: string | null;
					recurring_start_day?: number | null;
					recurring_stop_day?: DonatelyJsonValue | null;
					recurring_frequency?: string | null;
				} | null;
				fundraiser?: {
					id?: string | null;
					type?: string | null;
				} | null;
				form?: {
					id?: string | null;
					title?: string | null;
				} | null;
				created_at?: string | null;
				updated_at?: string | null;
				request_id?: string | null;
		  }
		| {
				ok?: boolean | null;
				status?: number | null;
		  };
	'forms.delete':
		| {
				object?: string | null;
				id?: string | null;
				title?: string | null;
				url?: string | null;
				form_editor?: Record<string, DonatelyJsonValue> | null;
				page_template?: Record<string, DonatelyJsonValue> | null;
				account_id?: string | null;
				created_at?: string | null;
				request_id?: string | null;
		  }
		| {
				ok?: boolean | null;
				status?: number | null;
		  };
	'forms.get': {
		object?: string | null;
		id?: string | null;
		title?: string | null;
		url?: string | null;
		form_editor?: Record<string, DonatelyJsonValue> | null;
		page_template?: Record<string, DonatelyJsonValue> | null;
		account_id?: string | null;
		created_at?: string | null;
		request_id?: string | null;
	};
	'forms.getConfig': {
		object?: string | null;
		id?: string | null;
		title?: string | null;
		url?: string | null;
		form_editor?: Record<string, DonatelyJsonValue> | null;
		page_template?: Record<string, DonatelyJsonValue> | null;
		account_id?: string | null;
		created_at?: string | null;
		request_id?: string | null;
	};
	'forms.list': {
		object?: string | null;
		data?: Array<{
			object?: string | null;
			id?: string | null;
			title?: string | null;
			url?: string | null;
			form_editor?: Record<string, DonatelyJsonValue> | null;
			page_template?: Record<string, DonatelyJsonValue> | null;
			account_id?: string | null;
			created_at?: string | null;
			request_id?: string | null;
		}> | null;
		summary?: {
			total_count?: number | null;
			offset?: number | null;
			limit?: number | null;
		} | null;
		params?: {
			account_id?: string | null;
			api_version?: string | null;
			limit?: number | null;
			offset?: number | null;
		} | null;
		request_id?: string | null;
	};
	'forms.setDefault':
		| {
				object?: string | null;
				id?: string | null;
				title?: string | null;
				url?: string | null;
				form_editor?: Record<string, DonatelyJsonValue> | null;
				page_template?: Record<string, DonatelyJsonValue> | null;
				account_id?: string | null;
				created_at?: string | null;
				request_id?: string | null;
		  }
		| {
				ok?: boolean | null;
				status?: number | null;
		  };
	'fundraisers.get': {
		object?: string | null;
		id?: string | null;
		title?: string | null;
		type?: string | null;
		parent?: {
			id?: string | null;
			title?: string | null;
		} | null;
		page_template?: Record<string, DonatelyJsonValue> | null;
		goal_in_cents?: number | null;
		total_raised_in_cents?: number | null;
		campaign_id?: string | null;
		created_at?: string | null;
		request_id?: string | null;
	};
	'fundraisers.list': {
		object?: string | null;
		data?: Array<{
			object?: string | null;
			id?: string | null;
			title?: string | null;
			type?: string | null;
			parent?: {
				id?: string | null;
				title?: string | null;
			} | null;
			page_template?: Record<string, DonatelyJsonValue> | null;
			goal_in_cents?: number | null;
			total_raised_in_cents?: number | null;
			campaign_id?: string | null;
			created_at?: string | null;
			request_id?: string | null;
		}> | null;
		summary?: {
			total_count?: number | null;
			offset?: number | null;
			limit?: number | null;
		} | null;
		params?: {
			account_id?: string | null;
			api_version?: string | null;
			limit?: number | null;
			offset?: number | null;
		} | null;
		request_id?: string | null;
	};
	'people.get': {
		object?: string | null;
		id?: string | null;
		title?: string | null;
		type?: string | null;
		parent?: {
			id?: string | null;
			title?: string | null;
		} | null;
		page_template?: Record<string, DonatelyJsonValue> | null;
		goal_in_cents?: number | null;
		total_raised_in_cents?: number | null;
		campaign_id?: string | null;
		created_at?: string | null;
		request_id?: string | null;
	};
	'people.list': {
		object?: string | null;
		data?: Array<{
			object?: string | null;
			id?: string | null;
			title?: string | null;
			type?: string | null;
			parent?: {
				id?: string | null;
				title?: string | null;
			} | null;
			page_template?: Record<string, DonatelyJsonValue> | null;
			goal_in_cents?: number | null;
			total_raised_in_cents?: number | null;
			campaign_id?: string | null;
			created_at?: string | null;
			request_id?: string | null;
		}> | null;
		summary?: {
			total_count?: number | null;
			offset?: number | null;
			limit?: number | null;
		} | null;
		params?: {
			account_id?: string | null;
			api_version?: string | null;
			limit?: number | null;
			offset?: number | null;
		} | null;
		request_id?: string | null;
	};
	'subscriptions.chargeNow':
		| {
				object?: string | null;
				id?: string | null;
				amount_in_cents?: number | null;
				currency?: string | null;
				frequency?: string | null;
				status?: string | null;
				person_id?: string | null;
				campaign_id?: string | null;
				donations_count?: number | null;
				next_charge_at?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
				request_id?: string | null;
		  }
		| {
				ok?: boolean | null;
				status?: number | null;
		  };
	'subscriptions.get': {
		object?: string | null;
		id?: string | null;
		amount_in_cents?: number | null;
		currency?: string | null;
		frequency?: string | null;
		status?: string | null;
		person_id?: string | null;
		campaign_id?: string | null;
		donations_count?: number | null;
		next_charge_at?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		request_id?: string | null;
	};
	'subscriptions.list': {
		object?: string | null;
		data?: Array<{
			object?: string | null;
			id?: string | null;
			amount_in_cents?: number | null;
			currency?: string | null;
			frequency?: string | null;
			status?: string | null;
			person_id?: string | null;
			campaign_id?: string | null;
			donations_count?: number | null;
			next_charge_at?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			request_id?: string | null;
		}> | null;
		summary?: {
			total_count?: number | null;
			offset?: number | null;
			limit?: number | null;
		} | null;
		params?: {
			account_id?: string | null;
			api_version?: string | null;
			limit?: number | null;
			offset?: number | null;
		} | null;
		request_id?: string | null;
	};
	'webhooks.create':
		| {
				id?: string | null;
				hook?: string | null;
				title?: string | null;
				disabled?: boolean | null;
				version?: string | null;
				success_count?: number | null;
				fail_count?: number | null;
				last_attempt_status?: string | null;
				last_attempt_date?: string | null;
		  }
		| {
				ok?: boolean | null;
				status?: number | null;
		  };
	'webhooks.delete':
		| {
				id?: string | null;
				hook?: string | null;
				title?: string | null;
				disabled?: boolean | null;
				version?: string | null;
				success_count?: number | null;
				fail_count?: number | null;
				last_attempt_status?: string | null;
				last_attempt_date?: string | null;
		  }
		| {
				ok?: boolean | null;
				status?: number | null;
		  };
	'webhooks.get': {
		id?: string | null;
		hook?: string | null;
		title?: string | null;
		disabled?: boolean | null;
		version?: string | null;
		success_count?: number | null;
		fail_count?: number | null;
		last_attempt_status?: string | null;
		last_attempt_date?: string | null;
	};
	'webhooks.list': {
		object?: string | null;
		data?: Array<{
			id?: string | null;
			hook?: string | null;
			title?: string | null;
			disabled?: boolean | null;
			version?: string | null;
			success_count?: number | null;
			fail_count?: number | null;
			last_attempt_status?: string | null;
			last_attempt_date?: string | null;
		}> | null;
		summary?: {
			total_count?: number | null;
			offset?: number | null;
			limit?: number | null;
		} | null;
		params?: {
			account_id?: string | null;
			api_version?: string | null;
			limit?: number | null;
			offset?: number | null;
		} | null;
		request_id?: string | null;
	};
	'webhooks.update':
		| {
				id?: string | null;
				hook?: string | null;
				title?: string | null;
				disabled?: boolean | null;
				version?: string | null;
				success_count?: number | null;
				fail_count?: number | null;
				last_attempt_status?: string | null;
				last_attempt_date?: string | null;
		  }
		| {
				ok?: boolean | null;
				status?: number | null;
		  };
};
