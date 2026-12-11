// Generated from Thrivecart's OpenAPI spec (https://apidocs.thrivecart.com/,
// fetched 2026-12-11); thrivecart-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Request types also incorporate vendor examples
// where the examples accept more than the published schema.

export type ThrivecartJsonValue =
	| null
	| boolean
	| number
	| string
	| ThrivecartJsonValue[]
	| { [key: string]: ThrivecartJsonValue | undefined };

export const THRIVECART_OPERATION_IDS = [
	'accounts.ping',
	'affiliates.approve',
	'affiliates.create',
	'affiliates.delete',
	'affiliates.favorite',
	'affiliates.get',
	'affiliates.register',
	'affiliates.reject',
	'affiliates.search',
	'affiliates.setCommissions',
	'affiliates.unfavorite',
	'bumps.get',
	'bumps.getPricing',
	'bumps.list',
	'customers.get',
	'customers.updateEmail',
	'downsells.get',
	'downsells.getPricing',
	'downsells.list',
	'eventSubscriptions.create',
	'eventSubscriptions.delete',
	'products.get',
	'products.getPricing',
	'products.list',
	'students.create',
	'subscriptions.cancel',
	'subscriptions.pause',
	'subscriptions.resume',
	'transactions.refund',
	'transactions.search',
	'upsells.get',
	'upsells.getPricing',
	'upsells.list',
] as const;

export type ThrivecartOperationId = (typeof THRIVECART_OPERATION_IDS)[number];

export type ThrivecartOperationInputs = {
	'accounts.ping': Record<string, never>;
	'affiliates.approve': {
		affiliate_id: number | string;
		product_ids: Array<number>;
		trigger_emails?: boolean;
	};
	'affiliates.create': {
		email: string;
		name?: string;
		affiliate_id?: string;
		auto_approve?: boolean;
		parent_affiliate?: number;
		first_name?: string;
		last_name?: string;
		company?: string;
		country?: string;
		city?: string;
		state?: string;
		zip?: string;
		trigger_emails?: boolean;
	} & (
		| { product_id: number; product_ids?: Array<number> }
		| { product_id?: number; product_ids: [number, ...number[]] }
	);
	'affiliates.delete': {
		affiliate_id: number | string;
	};
	'affiliates.favorite': {
		affiliate_id: number | string;
	};
	'affiliates.get': {
		affiliate_id: number | string;
	};
	'affiliates.register': {
		affiliate_id: number | string;
		product_ids: Array<number>;
		trigger_emails?: boolean;
		auto_approve?: boolean;
		parent_affiliate?: number;
	};
	'affiliates.reject': {
		affiliate_id: number | string;
		product_ids: Array<number>;
		trigger_emails?: boolean;
	};
	'affiliates.search': {
		product_id?: number;
		query?: string;
		page?: number;
		perPage?: number;
	};
	'affiliates.setCommissions': {
		affiliate_id: number | string;
		product_id: number;
		commission_object: Record<string, ThrivecartJsonValue>;
	};
	'affiliates.unfavorite': {
		affiliate_id: number | string;
	};
	'bumps.get': {
		bump_id: number;
	};
	'bumps.getPricing': {
		bump_id: number;
	};
	'bumps.list': Record<string, never>;
	'customers.get': {
		email: string;
	};
	'customers.updateEmail': {
		current_email: string;
		new_email: string;
		allow_merge?: boolean;
	};
	'downsells.get': {
		downsell_id: number;
	};
	'downsells.getPricing': {
		downsell_id: number;
	};
	'downsells.list': Record<string, never>;
	'eventSubscriptions.create': {
		event: string;
		target_url: string;
		trigger_fields?: Record<string, ThrivecartJsonValue>;
	};
	'eventSubscriptions.delete': {
		url: string;
	};
	'products.get': {
		product_id: number;
	};
	'products.getPricing': {
		product_id: number;
		affiliate_id?: number | string;
	};
	'products.list': Record<string, never>;
	'students.create': {
		email: string;
		name?: string;
		course_id: number;
		tags?: Array<string>;
		order_id?: number;
		purchase_type?: 'product' | 'bump' | 'upsell' | 'downsell';
		purchase_id?: number;
		trigger_emails?: boolean;
	};
	'subscriptions.cancel': {
		order_id: number | string;
		subscription_id: number | string;
	};
	'subscriptions.pause': {
		order_id: number | string;
		subscription_id: number | string;
		auto_resume?: number;
	};
	'subscriptions.resume': {
		order_id: number | string;
		subscription_id: number | string;
	};
	'transactions.refund': {
		order_id: number | string;
		reference: string;
		reason?: string;
	};
	'transactions.search': {
		page?: number;
		perPage?: number;
		query?: string;
		transactionType?: 'any' | 'charge' | 'rebill' | 'refund' | 'cancel';
		currency?: string;
	};
	'upsells.get': {
		upsell_id: number;
	};
	'upsells.getPricing': {
		upsell_id: number;
	};
	'upsells.list': Record<string, never>;
};

export type ThrivecartOperationOutputs = {
	'accounts.ping': {
		account_id?: string | null;
		account_name?: string | null;
		account_url?: string | null;
		account_version?: string | null;
		custom_domain?: ThrivecartJsonValue | null;
		custom_domain_enabled?: boolean | null;
		user_id?: string | null;
		user_name?: string | null;
		user_username?: string | null;
	};
	'affiliates.approve': Record<string, ThrivecartJsonValue>;
	'affiliates.create': Record<string, ThrivecartJsonValue>;
	'affiliates.delete': Record<string, ThrivecartJsonValue>;
	'affiliates.favorite': Record<string, ThrivecartJsonValue>;
	'affiliates.get': {
		affiliate_id?: string | null;
		email?: string | null;
		is_favourite?: boolean | null;
		label?: string | null;
		name?: string | null;
		products?: Array<{
			affiliate_link?: string | null;
			product_id?: string | null;
			product_name?: string | null;
			status?: string | null;
			status_string?: string | null;
		}> | null;
		user_id?: string | null;
	};
	'affiliates.register': Record<string, ThrivecartJsonValue>;
	'affiliates.reject': Record<string, ThrivecartJsonValue>;
	'affiliates.search': {
		affiliates?: Array<{
			affiliate_id?: string | null;
			email?: string | null;
			is_favourite?: boolean | null;
			label?: string | null;
			name?: string | null;
			products?: Array<{
				affiliate_link?: string | null;
				product_id?: string | null;
				product_name?: string | null;
				status?: string | null;
				status_string?: string | null;
			}> | null;
			user_id?: string | null;
		}> | null;
		meta?: {
			results?: number | null;
			total?: number | null;
		} | null;
	};
	'affiliates.setCommissions': Record<string, ThrivecartJsonValue>;
	'affiliates.unfavorite': Record<string, ThrivecartJsonValue>;
	'bumps.get': {
		bump_id?: string | null;
		embed_type?: string | null;
		label?: string | null;
		name?: string | null;
		payment_currency?: string | null;
		product_id?: string | null;
		product_name?: string | null;
		slug?: string | null;
		status?: string | null;
		statusString?: string | null;
		type?: string | null;
		typeString?: string | null;
		url?: string | null;
	};
	'bumps.getPricing': Record<string, ThrivecartJsonValue>;
	'bumps.list': Array<{
		bump_id?: string | null;
		bump_name?: string | null;
		embed_type?: string | null;
		id?: string | null;
		name?: string | null;
		payment_amount?: number | null;
		payment_currency?: string | null;
		product_id?: string | null;
		product_label?: string | null;
		product_name?: string | null;
		status?: string | null;
		statusString?: string | null;
		type?: string | null;
		typeString?: string | null;
		url?: string | null;
	}>;
	'customers.get': {
		customer?: {
			email?: string | null;
			name?: string | null;
		} | null;
		lifetime_value?: {
			USD?: number | null;
		} | null;
		purchases?: Array<{
			amount?: number | null;
			currency?: string | null;
			invoice_id?: string | null;
			item_id?: string | null;
			item_name?: string | null;
			item_type?: string | null;
			net_amount?: number | null;
			order_id?: string | null;
			processor?: string | null;
			reference?: string | null;
			status?: string | null;
		}> | null;
		subscriptions?: Array<{
			amount?: string | null;
			currency?: string | null;
			date_started?: string | null;
			events?: Array<{
				amount?: number | null;
				date?: string | null;
				event_id?: string | null;
				event_type?: string | null;
				reference?: string | null;
			}> | null;
			frequency?: string | null;
			invoice_id?: string | null;
			item_id?: string | null;
			item_name?: string | null;
			item_type?: string | null;
			last_payment?: string | null;
			next_payment?: string | null;
			order_id?: string | null;
			payments?: string | null;
			payments_remaining?: string | null;
			processor?: string | null;
			status?: string | null;
			subscription_id?: string | null;
			subscription_reference?: string | null;
			total_paid?: string | null;
		}> | null;
	};
	'customers.updateEmail': {
		data?: {
			current_email?: string | null;
			customer_id?: string | null;
			previous_email?: string | null;
			updated_at?: string | null;
		} | null;
		message?: string | null;
		success?: boolean | null;
	};
	'downsells.get': {
		downsell_id?: string | null;
		label?: string | null;
		name?: string | null;
	};
	'downsells.getPricing': Record<string, ThrivecartJsonValue>;
	'downsells.list': Array<{
		downsell_id?: string | null;
		label?: string | null;
		name?: string | null;
		type?: string | null;
		typeString?: string | null;
	}>;
	'eventSubscriptions.create': {
		subscription_id?: number | null;
	};
	'eventSubscriptions.delete': Array<ThrivecartJsonValue>;
	'products.get': {
		embed_type?: string | null;
		label?: string | null;
		name?: string | null;
		payment_currency?: string | null;
		product_id?: string | null;
		slug?: string | null;
		status?: string | null;
		statusString?: string | null;
		type?: string | null;
		typeString?: string | null;
		url?: string | null;
	};
	'products.getPricing': Record<string, ThrivecartJsonValue>;
	'products.list': Array<{
		embed_type?: string | null;
		label?: string | null;
		name?: string | null;
		product_id?: string | null;
		status?: string | null;
		statusString?: string | null;
		type?: string | null;
		typeString?: string | null;
		url?: string | null;
	}>;
	'students.create': {
		auto_signin_url?: string | null;
		signin_url?: string | null;
		student?: {
			account_id?: string | null;
			date_created?: string | null;
			id?: string | null;
			name?: string | null;
			status?: string | null;
			username?: string | null;
		} | null;
	};
	'subscriptions.cancel': {
		message?: string | null;
		success?: boolean | null;
	};
	'subscriptions.pause': {
		customer_id?: string | null;
		frequency?: string | null;
		message?: string | null;
		plan_id?: string | null;
		success?: boolean | null;
	};
	'subscriptions.resume': {
		message?: string | null;
		subscription_id?: string | null;
		success?: boolean | null;
	};
	'transactions.refund': {
		message?: string | null;
		success?: boolean | null;
	};
	'transactions.search': {
		meta?: {
			results?: number | null;
			total?: number | null;
		} | null;
		transactions?: Array<{
			amount?: number | null;
			base_product?: string | null;
			currency?: string | null;
			customer?: {
				email?: string | null;
				name?: string | null;
			} | null;
			date?: string | null;
			event_id?: string | null;
			invoice_id?: string | null;
			item_id?: number | null;
			item_type?: string | null;
			order_id?: string | null;
			processor?: string | null;
			reference?: string | null;
			time?: string | null;
			timestamp?: number | null;
			transaction_type?: string | null;
		}> | null;
	};
	'upsells.get': {
		label?: string | null;
		name?: string | null;
		upsell_id?: string | null;
	};
	'upsells.getPricing': Record<string, ThrivecartJsonValue>;
	'upsells.list': Array<{
		label?: string | null;
		name?: string | null;
		type?: string | null;
		typeString?: string | null;
		upsell_id?: string | null;
	}>;
};
