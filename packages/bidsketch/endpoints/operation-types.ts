// Generated from Bidsketch's OpenAPI spec (https://github.com/Bidsketch/bidsketch-api,
// fetched 843101958fd0827e7f3a5aee89a2b16761a0e4a4); bidsketch-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type BidsketchJsonValue =
	| null
	| boolean
	| number
	| string
	| BidsketchJsonValue[]
	| { [key: string]: BidsketchJsonValue | undefined };

export const BIDSKETCH_OPERATION_IDS = [
	'clients.create',
	'clients.delete',
	'clients.get',
	'clients.list',
	'clients.update',
	'fees.create',
	'fees.delete',
	'fees.get',
	'fees.list',
	'fees.update',
	'proposalFees.create',
	'proposalFees.delete',
	'proposalFees.get',
	'proposalFees.list',
	'proposalFees.update',
	'proposalSections.create',
	'proposalSections.delete',
	'proposalSections.get',
	'proposalSections.list',
	'proposalSections.listClosing',
	'proposalSections.listOpening',
	'proposalSections.update',
	'proposals.create',
	'proposals.createFromTemplate',
	'proposals.delete',
	'proposals.get',
	'proposals.getContent',
	'proposals.getStats',
	'proposals.list',
	'proposals.listForClient',
	'proposals.update',
	'sections.create',
	'sections.delete',
	'sections.get',
	'sections.list',
	'sections.update',
	'templates.get',
	'templates.list',
	'webhooks.create',
	'webhooks.delete',
] as const;

export type BidsketchOperationId = (typeof BIDSKETCH_OPERATION_IDS)[number];

export type BidsketchOperationInputs = {
	'clients.create': {
		/** The client's first name if they are a person */
		first_name: string;
		/** The client's last name if they are a person */
		last_name: string;
		/** The client's primary email address */
		email: string;
		/** The client's full name or company name */
		name?: string;
		/** The client's primary phone number */
		phone?: string;
		/** The client's alternate phone number */
		alt_phone?: string;
		/** The client's website */
		website?: string;
		/** The first field in a client's address */
		address_field_one?: string;
		/** The second field in a client's address */
		address_field_two?: string;
		/** The city in a client's address */
		city?: string;
		/** The state in a client's address */
		state?: string;
		/** The postal code for a client's address */
		postal_zip?: string;
		/** The country in a client's address */
		country?: string;
		/** Notes about the client. Will return with quotes escaped, but does not need to be submitted escaped. */
		notes?: string;
		/** A hash containing secondary contact information */
		other_contact?: {
			/** A secondary contact's first name */
			first_name: string;
			/** A secondary contact's last name */
			last_name: string;
			/** A secondary contact's email address */
			email: string;
			/** A phone number for a client's secondary contact */
			phone?: string;
		};
	};
	'clients.delete': {
		client_id: number;
	};
	'clients.get': {
		client_id: number;
	};
	'clients.list': {
		/** Page number. Defaults to 1. */
		page?: number;
		/** Items per page. Defaults to 100. */
		per_page?: number;
	};
	'clients.update': {
		client_id: number;
		/** The client's first name if they are a person */
		first_name?: string;
		/** The client's last name if they are a person */
		last_name?: string;
		/** The client's primary email address */
		email?: string;
		/** The client's full name or company name */
		name?: string;
		/** The client's primary phone number */
		phone?: string;
		/** The client's alternate phone number */
		alt_phone?: string;
		/** The client's website */
		website?: string;
		/** The first field in a client's address */
		address_field_one?: string;
		/** The second field in a client's address */
		address_field_two?: string;
		/** The city in a client's address */
		city?: string;
		/** The state in a client's address */
		state?: string;
		/** The postal code for a client's address */
		postal_zip?: string;
		/** The country in a client's address */
		country?: string;
		/** Notes about the client. Will return with quotes escaped, but does not need to be submitted escaped. */
		notes?: string;
		/** A hash containing secondary contact information */
		other_contact?: {
			/** A secondary contact's first name */
			first_name: string;
			/** A secondary contact's last name */
			last_name: string;
			/** A secondary contact's email address */
			email: string;
			/** A phone number for a client's secondary contact */
			phone?: string;
		};
	};
	'fees.create': {
		/** The name of a fee */
		name: string;
		/** The amount of a fee. For fixed fees, this is a total. For calculated fees, this is the amount per unit. */
		amount: number;
		/** Specifies the type of fee. Must be one of `fixed`, `hourly`, `monthly`, `yearly`, or `custom` */
		feetype: 'fixed' | 'hourly' | 'monthly' | 'yearly' | 'custom';
		/** The unit used when labeling custom fees. Only settable with `custom` fees. Will be `Hour` for `hourly`, `Month` for `monthly`, and `Year` for `yearly`. */
		unit?: string;
		/** The quantity used for calculated fees. */
		quantity?: number;
		/** A fee category to group fees together. Can be any string. */
		category?: string;
		/** HTML formatted content */
		description?: string;
	};
	'fees.delete': {
		fee_id: number;
	};
	'fees.get': {
		fee_id: number;
	};
	'fees.list': {
		/** Page number. Defaults to 1. */
		page?: number;
		/** Items per page. Defaults to 100. */
		per_page?: number;
	};
	'fees.update': {
		fee_id: number;
		/** The name of a fee */
		name?: string;
		/** The amount of a fee. For fixed fees, this is a total. For calculated fees, this is the amount per unit. */
		amount?: number;
		/** Specifies the type of fee. Must be one of `fixed`, `hourly`, `monthly`, `yearly`, or `custom` */
		feetype?: 'fixed' | 'hourly' | 'monthly' | 'yearly' | 'custom';
		/** The unit used when labeling custom fees. Only settable with `custom` fees. Will be `Hour` for `hourly`, `Month` for `monthly`, and `Year` for `yearly`. */
		unit?: string;
		/** The quantity used for calculated fees. */
		quantity?: number;
		/** A fee category to group fees together. Can be any string. */
		category?: string;
		/** HTML formatted content */
		description?: string;
	};
	'proposalFees.create': {
		proposal_id: number;
		/** The name of a fee */
		name: string;
		/** The amount of a fee. For fixed fees, this is a total. For calculated fees, this is the amount per unit. */
		amount: number;
		/** Specifies the type of fee. Must be one of `fixed`, `hourly`, `monthly`, `yearly`, or `custom` */
		feetype: 'fixed' | 'hourly' | 'monthly' | 'yearly' | 'custom';
		/** The unit used when labeling custom fees. Only settable with `custom` fees. Will be `Hour` for `hourly`, `Month` for `monthly`, and `Year` for `yearly`. */
		unit?: string;
		/** The quantity used for calculated fees. */
		quantity?: number;
		/** A fee category to group fees together. Can be any string. */
		category?: string;
		/** HTML formatted content */
		description: string;
		/** Whether the fee is optional. */
		optional?: boolean;
	};
	'proposalFees.delete': {
		proposal_id: number;
		fee_id: number;
	};
	'proposalFees.get': {
		proposal_id: number;
		fee_id: number;
	};
	'proposalFees.list': {
		proposal_id: number;
		/** Page number. Defaults to 1. */
		page?: number;
		/** Items per page. Defaults to 100. */
		per_page?: number;
	};
	'proposalFees.update': {
		proposal_id: number;
		fee_id: number;
		/** The name of a fee */
		name?: string;
		/** The amount of a fee. For fixed fees, this is a total. For calculated fees, this is the amount per unit. */
		amount?: number;
		/** Specifies the type of fee. Must be one of `fixed`, `hourly`, `monthly`, `yearly`, or `custom` */
		feetype?: 'fixed' | 'hourly' | 'monthly' | 'yearly' | 'custom';
		/** The unit used when labeling custom fees. Only settable with `custom` fees. Will be `Hour` for `hourly`, `Month` for `monthly`, and `Year` for `yearly`. */
		unit?: string;
		/** The quantity used for calculated fees. */
		quantity?: number;
		/** A fee category to group fees together. Can be any string. */
		category?: string;
		/** HTML formatted content */
		description?: string;
		/** Whether the fee is optional. */
		optional?: boolean;
	};
	'proposalSections.create': {
		proposal_id: number;
		/** The name of a section */
		name: string;
		/** Specifies where the section will appear in a proposal. Must be either `opening` or `closing` */
		sectiontype: 'opening' | 'closing';
		/** A section category to group sections together. Can be any string. */
		category?: string;
		/** HTML formatted content */
		description: string;
	};
	'proposalSections.delete': {
		proposal_id: number;
		section_id: number;
	};
	'proposalSections.get': {
		proposal_id: number;
		section_id: number;
	};
	'proposalSections.list': {
		proposal_id: number;
		/** Page number. Defaults to 1. */
		page?: number;
		/** Items per page. Defaults to 100. */
		per_page?: number;
	};
	'proposalSections.listClosing': {
		proposal_id: number;
		/** Page number. Defaults to 1. */
		page?: number;
		/** Items per page. Defaults to 100. */
		per_page?: number;
	};
	'proposalSections.listOpening': {
		proposal_id: number;
		/** Page number. Defaults to 1. */
		page?: number;
		/** Items per page. Defaults to 100. */
		per_page?: number;
	};
	'proposalSections.update': {
		proposal_id: number;
		section_id: number;
		/** The name of a section */
		name?: string;
		/** Specifies where the section will appear in a proposal. Must be either `opening` or `closing` */
		sectiontype?: 'opening' | 'closing';
		/** A section category to group sections together. Can be any string. */
		category?: string;
		/** HTML formatted content */
		description?: string;
	};
	'proposals.create': {
		/** The proposal's name */
		name: string;
		/** The id for this proposal's client. Note: This is returned in the client hash, but needs to be passed as `client_id` when creating or updating a proposal. */
		client_id: number;
		/** An [ISO currency code](http://en.wikipedia.org/wiki/ISO_4217) that represents the proposal currency */
		currency?: string;
		/** A summary of the proposal */
		description: string;
		/** An optional attribute to set a specific date for the proposal. Returns a datetime string, but accepts '11/5/1955' when being set */
		proposal_date?: string;
		/** When reading, this value is the calculated tax amount. When setting, this should be a decimal that represents a percent. */
		tax?: number;
		/** When reading, this value is the calculated secondary tax amount. When setting, this should be a decimal that represents a percent. */
		tax2?: number;
		/** When reading, this value is the calculated discount amount. When setting, this should be a decimal that represents a percent. */
		discount?: number;
		/** A collection of proposal settings */
		settings?: {
			/** The message sent to a client upon approval */
			approval_message?: string;
			/** A note displayed by optional items */
			optional_fees_note?: string;
			/** The heading used for the Optional Fee group */
			optional_fees_title?: string;
			/** The heading used for the Fee group */
			proposal_fees_title?: string;
			/** Should optional fees be included in totals? */
			include_optional_fees_in_totals?: boolean;
			/** Should the monthly subtotal be hidden on the proposal? */
			hide_monthly_total?: boolean;
			/** Should the project total be hidden on the proposal? */
			hide_project_total?: boolean;
			/** Should the yearly subtotal be hidden on the proposal? */
			hide_yearly_total?: boolean;
			/** Should the grand total be hidden on the proposal? */
			hide_grand_total?: boolean;
		};
	};
	'proposals.createFromTemplate': {
		template_id: number;
		/** The proposal's name */
		name: string;
		/** The id for this proposal's client. Note: This is returned in the client hash, but needs to be passed as `client_id` when creating or updating a proposal. */
		client_id: number;
		/** An [ISO currency code](http://en.wikipedia.org/wiki/ISO_4217) that represents the proposal currency */
		currency?: string;
		/** A summary of the proposal */
		description: string;
		/** An optional attribute to set a specific date for the proposal. Returns a datetime string, but accepts '11/5/1955' when being set */
		proposal_date?: string;
		/** When reading, this value is the calculated tax amount. When setting, this should be a decimal that represents a percent. */
		tax?: number;
		/** When reading, this value is the calculated secondary tax amount. When setting, this should be a decimal that represents a percent. */
		tax2?: number;
		/** When reading, this value is the calculated discount amount. When setting, this should be a decimal that represents a percent. */
		discount?: number;
		/** A collection of proposal settings */
		settings?: {
			/** The message sent to a client upon approval */
			approval_message?: string;
			/** A note displayed by optional items */
			optional_fees_note?: string;
			/** The heading used for the Optional Fee group */
			optional_fees_title?: string;
			/** The heading used for the Fee group */
			proposal_fees_title?: string;
			/** Should optional fees be included in totals? */
			include_optional_fees_in_totals?: boolean;
			/** Should the monthly subtotal be hidden on the proposal? */
			hide_monthly_total?: boolean;
			/** Should the project total be hidden on the proposal? */
			hide_project_total?: boolean;
			/** Should the yearly subtotal be hidden on the proposal? */
			hide_yearly_total?: boolean;
			/** Should the grand total be hidden on the proposal? */
			hide_grand_total?: boolean;
		};
	};
	'proposals.delete': {
		proposal_id: number;
	};
	'proposals.get': {
		proposal_id: number;
	};
	'proposals.getContent': {
		proposal_id: number;
	};
	'proposals.getStats': Record<string, never>;
	'proposals.list': {
		/** Page number. Defaults to 1. */
		page?: number;
		/** Items per page. Defaults to 100. */
		per_page?: number;
	};
	'proposals.listForClient': {
		client_id: number;
		/** Page number. Defaults to 1. */
		page?: number;
		/** Items per page. Defaults to 100. */
		per_page?: number;
	};
	'proposals.update': {
		proposal_id: number;
		/** The proposal's name */
		name?: string;
		/** The id for this proposal's client. Note: This is returned in the client hash, but needs to be passed as `client_id` when creating or updating a proposal. */
		client_id?: number;
		/** An [ISO currency code](http://en.wikipedia.org/wiki/ISO_4217) that represents the proposal currency */
		currency?: string;
		/** A summary of the proposal */
		description?: string;
		/** An optional attribute to set a specific date for the proposal. Returns a datetime string, but accepts '11/5/1955' when being set */
		proposal_date?: string;
		/** When reading, this value is the calculated tax amount. When setting, this should be a decimal that represents a percent. */
		tax?: number;
		/** When reading, this value is the calculated secondary tax amount. When setting, this should be a decimal that represents a percent. */
		tax2?: number;
		/** When reading, this value is the calculated discount amount. When setting, this should be a decimal that represents a percent. */
		discount?: number;
		/** A collection of proposal settings */
		settings?: {
			/** The message sent to a client upon approval */
			approval_message?: string;
			/** A note displayed by optional items */
			optional_fees_note?: string;
			/** The heading used for the Optional Fee group */
			optional_fees_title?: string;
			/** The heading used for the Fee group */
			proposal_fees_title?: string;
			/** Should optional fees be included in totals? */
			include_optional_fees_in_totals?: boolean;
			/** Should the monthly subtotal be hidden on the proposal? */
			hide_monthly_total?: boolean;
			/** Should the project total be hidden on the proposal? */
			hide_project_total?: boolean;
			/** Should the yearly subtotal be hidden on the proposal? */
			hide_yearly_total?: boolean;
			/** Should the grand total be hidden on the proposal? */
			hide_grand_total?: boolean;
		};
	};
	'sections.create': {
		/** The name of a section */
		name: string;
		/** Specifies where the section will appear in a proposal. Must be either `opening` or `closing` */
		sectiontype: 'opening' | 'closing';
		/** A section category to group sections together. Can be any string. */
		category?: string;
		/** HTML formatted content */
		description?: string;
	};
	'sections.delete': {
		section_id: number;
	};
	'sections.get': {
		section_id: number;
	};
	'sections.list': {
		/** Page number. Defaults to 1. */
		page?: number;
		/** Items per page. Defaults to 100. */
		per_page?: number;
	};
	'sections.update': {
		section_id: number;
		/** The name of a section */
		name?: string;
		/** Specifies where the section will appear in a proposal. Must be either `opening` or `closing` */
		sectiontype?: 'opening' | 'closing';
		/** A section category to group sections together. Can be any string. */
		category?: string;
		/** HTML formatted content */
		description?: string;
	};
	'templates.get': {
		template_id: number;
	};
	'templates.list': {
		/** Page number. Defaults to 1. */
		page?: number;
		/** Items per page. Defaults to 100. */
		per_page?: number;
	};
	'webhooks.create': {
		event:
			| 'client_created'
			| 'proposal_created'
			| 'proposal_sent'
			| 'proposal_viewed'
			| 'proposal_accepted'
			| 'proposal_declined'
			| 'proposal_accepted_or_declined';
		endpoint: string;
	};
	'webhooks.delete': {
		webhook_id: number;
	};
};

export type BidsketchOperationOutputs = {
	'clients.create': {
		id?: number | null;
		url?: string | null;
		app_url?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		first_name?: string | null;
		last_name?: string | null;
		name?: string | null;
		phone?: string | null;
		email?: string | null;
		alt_phone?: string | null;
		website?: string | null;
		address_field_one?: string | null;
		address_field_two?: string | null;
		city?: string | null;
		state?: string | null;
		postal_zip?: string | null;
		country?: string | null;
		notes?: string | null;
		other_contact?: {
			phone?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			email?: string | null;
		} | null;
	};
	'clients.delete': {
		/** Bidsketch accepted the call; it answered with no body. */
		success: true;
	};
	'clients.get': {
		id?: number | null;
		url?: string | null;
		app_url?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		first_name?: string | null;
		last_name?: string | null;
		name?: string | null;
		phone?: string | null;
		email?: string | null;
		alt_phone?: string | null;
		website?: string | null;
		address_field_one?: string | null;
		address_field_two?: string | null;
		city?: string | null;
		state?: string | null;
		postal_zip?: string | null;
		country?: string | null;
		notes?: string | null;
		other_contact?: {
			phone?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			email?: string | null;
		} | null;
	};
	'clients.list': Array<{
		id?: number | null;
		url?: string | null;
		app_url?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		first_name?: string | null;
		last_name?: string | null;
		name?: string | null;
		phone?: string | null;
		email?: string | null;
	}>;
	'clients.update': {
		id?: number | null;
		url?: string | null;
		app_url?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		first_name?: string | null;
		last_name?: string | null;
		name?: string | null;
		phone?: string | null;
		email?: string | null;
		alt_phone?: string | null;
		website?: string | null;
		address_field_one?: string | null;
		address_field_two?: string | null;
		city?: string | null;
		state?: string | null;
		postal_zip?: string | null;
		country?: string | null;
		notes?: string | null;
		other_contact?: {
			phone?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			email?: string | null;
		} | null;
	};
	'fees.create': {
		id?: number | null;
		name?: string | null;
		url?: string | null;
		app_url?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		category?: string | null;
		quantity?: number | null;
		total?: number | null;
		currency?: string | null;
		amount?: number | null;
		unit?: string | null;
		details?: string | null;
		feetype?: string | null;
		description?: string | null;
	};
	'fees.delete': {
		/** Bidsketch accepted the call; it answered with no body. */
		success: true;
	};
	'fees.get': {
		id?: number | null;
		name?: string | null;
		url?: string | null;
		app_url?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		category?: string | null;
		quantity?: number | null;
		total?: number | null;
		currency?: string | null;
		amount?: number | null;
		unit?: string | null;
		details?: string | null;
		feetype?: string | null;
		description?: string | null;
	};
	'fees.list': Array<{
		id?: number | null;
		name?: string | null;
		url?: string | null;
		app_url?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		category?: string | null;
		total?: number | null;
		feetype?: string | null;
		details?: string | null;
	}>;
	'fees.update': {
		id?: number | null;
		name?: string | null;
		url?: string | null;
		app_url?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		category?: string | null;
		quantity?: number | null;
		total?: number | null;
		currency?: string | null;
		amount?: number | null;
		unit?: string | null;
		details?: string | null;
		feetype?: string | null;
		description?: string | null;
	};
	'proposalFees.create': {
		id?: number | null;
		url?: string | null;
		name?: string | null;
		updated_at?: string | null;
		created_at?: string | null;
		feetype?: string | null;
		optional?: boolean | null;
		currency?: string | null;
		total?: number | null;
		unit_amount?: number | null;
		details?: string | null;
		quantity?: BidsketchJsonValue | null;
		unit?: BidsketchJsonValue | null;
		description?: string | null;
	};
	'proposalFees.delete': {
		/** Bidsketch accepted the call; it answered with no body. */
		success: true;
	};
	'proposalFees.get': {
		id?: number | null;
		url?: string | null;
		name?: string | null;
		updated_at?: string | null;
		created_at?: string | null;
		feetype?: string | null;
		optional?: boolean | null;
		currency?: string | null;
		total?: number | null;
		unit_amount?: number | null;
		details?: string | null;
		quantity?: BidsketchJsonValue | null;
		unit?: BidsketchJsonValue | null;
		description?: string | null;
	};
	'proposalFees.list': Array<{
		id?: number | null;
		url?: string | null;
		name?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		total?: number | null;
		optional?: boolean | null;
		feetype?: string | null;
	}>;
	'proposalFees.update': {
		id?: number | null;
		url?: string | null;
		name?: string | null;
		updated_at?: string | null;
		created_at?: string | null;
		feetype?: string | null;
		optional?: boolean | null;
		currency?: string | null;
		total?: number | null;
		unit_amount?: number | null;
		details?: string | null;
		quantity?: BidsketchJsonValue | null;
		unit?: BidsketchJsonValue | null;
		description?: string | null;
	};
	'proposalSections.create': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		url?: string | null;
		name?: string | null;
		sectiontype?: string | null;
		description?: string | null;
	};
	'proposalSections.delete': {
		/** Bidsketch accepted the call; it answered with no body. */
		success: true;
	};
	'proposalSections.get': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		url?: string | null;
		name?: string | null;
		sectiontype?: string | null;
		description?: string | null;
	};
	'proposalSections.list': Array<{
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		url?: string | null;
		name?: string | null;
		sectiontype?: string | null;
	}>;
	'proposalSections.listClosing': Array<{
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		url?: string | null;
		name?: string | null;
		sectiontype?: string | null;
	}>;
	'proposalSections.listOpening': Array<{
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		url?: string | null;
		name?: string | null;
		sectiontype?: string | null;
	}>;
	'proposalSections.update': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		url?: string | null;
		name?: string | null;
		sectiontype?: string | null;
		description?: string | null;
	};
	'proposals.create': {
		id?: number | null;
		url?: string | null;
		app_url?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		proposal_date?: BidsketchJsonValue | null;
		name?: string | null;
		description?: string | null;
		status?: string | null;
		is_draft?: boolean | null;
		user?: string | null;
		currency?: string | null;
		tax?: number | null;
		tax2?: number | null;
		monthly_fees?: number | null;
		yearly_fees?: number | null;
		one_time_fees?: number | null;
		discount?: number | null;
		total?: number | null;
		settings?: {
			approval_message?: string | null;
			hide_monthly_total?: boolean | null;
			optional_fees_note?: string | null;
			hide_project_total?: boolean | null;
			hide_yearly_total?: boolean | null;
			proposal_fees_title?: string | null;
			include_optional_fees_in_totals?: boolean | null;
			optional_fees_title?: string | null;
			hide_grand_total?: boolean | null;
		} | null;
		client?: {
			id?: number | null;
			name?: string | null;
			url?: string | null;
			app_url?: string | null;
		} | null;
		content?: {
			count?: number | null;
			url?: string | null;
			opening_sections?: {
				count?: number | null;
				url?: string | null;
			} | null;
			fees?: {
				count?: number | null;
				url?: string | null;
			} | null;
			closing_sections?: {
				count?: number | null;
				url?: string | null;
			} | null;
		} | null;
	};
	'proposals.createFromTemplate': {
		id?: number | null;
		url?: string | null;
		app_url?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		proposal_date?: BidsketchJsonValue | null;
		name?: string | null;
		description?: string | null;
		status?: string | null;
		is_draft?: boolean | null;
		user?: string | null;
		currency?: string | null;
		tax?: number | null;
		tax2?: number | null;
		monthly_fees?: number | null;
		yearly_fees?: number | null;
		one_time_fees?: number | null;
		discount?: number | null;
		total?: number | null;
		settings?: {
			approval_message?: string | null;
			hide_monthly_total?: boolean | null;
			optional_fees_note?: string | null;
			hide_project_total?: boolean | null;
			hide_yearly_total?: boolean | null;
			proposal_fees_title?: string | null;
			include_optional_fees_in_totals?: boolean | null;
			optional_fees_title?: string | null;
			hide_grand_total?: boolean | null;
		} | null;
		client?: {
			id?: number | null;
			name?: string | null;
			url?: string | null;
			app_url?: string | null;
		} | null;
		content?: {
			count?: number | null;
			url?: string | null;
			opening_sections?: {
				count?: number | null;
				url?: string | null;
			} | null;
			fees?: {
				count?: number | null;
				url?: string | null;
			} | null;
			closing_sections?: {
				count?: number | null;
				url?: string | null;
			} | null;
		} | null;
	};
	'proposals.delete': {
		/** Bidsketch accepted the call; it answered with no body. */
		success: true;
	};
	'proposals.get': {
		id?: number | null;
		url?: string | null;
		app_url?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		proposal_date?: BidsketchJsonValue | null;
		name?: string | null;
		description?: string | null;
		status?: string | null;
		is_draft?: boolean | null;
		user?: string | null;
		currency?: string | null;
		tax?: number | null;
		tax2?: number | null;
		monthly_fees?: number | null;
		yearly_fees?: number | null;
		one_time_fees?: number | null;
		discount?: number | null;
		total?: number | null;
		settings?: {
			approval_message?: string | null;
			hide_monthly_total?: boolean | null;
			optional_fees_note?: string | null;
			hide_project_total?: boolean | null;
			hide_yearly_total?: boolean | null;
			proposal_fees_title?: string | null;
			include_optional_fees_in_totals?: boolean | null;
			optional_fees_title?: string | null;
			hide_grand_total?: boolean | null;
		} | null;
		client?: {
			id?: number | null;
			name?: string | null;
			url?: string | null;
			app_url?: string | null;
		} | null;
		content?: {
			count?: number | null;
			url?: string | null;
			opening_sections?: {
				count?: number | null;
				url?: string | null;
			} | null;
			fees?: {
				count?: number | null;
				url?: string | null;
			} | null;
			closing_sections?: {
				count?: number | null;
				url?: string | null;
			} | null;
		} | null;
	};
	'proposals.getContent': {
		id?: number | null;
		url?: string | null;
		app_url?: string | null;
		content?: {
			opening_sections?: Array<{
				id?: number | null;
				url?: string | null;
				name?: string | null;
				description?: string | null;
			}> | null;
			fees?: Array<{
				id?: number | null;
				url?: string | null;
				name?: string | null;
				optional?: boolean | null;
				feetype?: string | null;
				unit?: BidsketchJsonValue | null;
				details?: string | null;
				currency?: string | null;
				amount?: number | null;
				quantity?: BidsketchJsonValue | null;
				total?: number | null;
				description?: string | null;
			}> | null;
			closing_sections?: Array<{
				id?: number | null;
				url?: string | null;
				name?: string | null;
				description?: string | null;
			}> | null;
		} | null;
	};
	'proposals.getStats': {
		total?: number | null;
	};
	'proposals.list': Array<{
		id?: number | null;
		url?: string | null;
		app_url?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		name?: string | null;
		description?: string | null;
		status?: string | null;
		is_draft?: boolean | null;
	}>;
	'proposals.listForClient': Array<{
		id?: number | null;
		url?: string | null;
		app_url?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		name?: string | null;
		description?: string | null;
		status?: string | null;
		is_draft?: boolean | null;
	}>;
	'proposals.update': {
		id?: number | null;
		url?: string | null;
		app_url?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		proposal_date?: BidsketchJsonValue | null;
		name?: string | null;
		description?: string | null;
		status?: string | null;
		is_draft?: boolean | null;
		user?: string | null;
		currency?: string | null;
		tax?: number | null;
		tax2?: number | null;
		monthly_fees?: number | null;
		yearly_fees?: number | null;
		one_time_fees?: number | null;
		discount?: number | null;
		total?: number | null;
		settings?: {
			approval_message?: string | null;
			hide_monthly_total?: boolean | null;
			optional_fees_note?: string | null;
			hide_project_total?: boolean | null;
			hide_yearly_total?: boolean | null;
			proposal_fees_title?: string | null;
			include_optional_fees_in_totals?: boolean | null;
			optional_fees_title?: string | null;
			hide_grand_total?: boolean | null;
		} | null;
		client?: {
			id?: number | null;
			name?: string | null;
			url?: string | null;
			app_url?: string | null;
		} | null;
		content?: {
			count?: number | null;
			url?: string | null;
			opening_sections?: {
				count?: number | null;
				url?: string | null;
			} | null;
			fees?: {
				count?: number | null;
				url?: string | null;
			} | null;
			closing_sections?: {
				count?: number | null;
				url?: string | null;
			} | null;
		} | null;
	};
	'sections.create': {
		id?: number | null;
		name?: string | null;
		url?: string | null;
		app_url?: string | null;
		category?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		sectiontype?: string | null;
		description?: string | null;
	};
	'sections.delete': {
		/** Bidsketch accepted the call; it answered with no body. */
		success: true;
	};
	'sections.get': {
		id?: number | null;
		name?: string | null;
		url?: string | null;
		app_url?: string | null;
		category?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		sectiontype?: string | null;
		description?: string | null;
	};
	'sections.list': Array<{
		id?: number | null;
		name?: string | null;
		url?: string | null;
		app_url?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		category?: string | null;
		sectiontype?: string | null;
	}>;
	'sections.update': {
		id?: number | null;
		name?: string | null;
		url?: string | null;
		app_url?: string | null;
		category?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		sectiontype?: string | null;
		description?: string | null;
	};
	'templates.get': {
		id?: number | null;
		name?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		url?: string | null;
		app_url?: string | null;
		sections?: Array<{
			url?: string | null;
			id?: number | null;
			name?: string | null;
			app_url?: string | null;
			sectiontype?: string | null;
		}> | null;
		fees?: Array<{
			url?: string | null;
			id?: number | null;
			name?: string | null;
			app_url?: string | null;
			feetype?: string | null;
		}> | null;
	};
	'templates.list': Array<{
		name?: string | null;
		id?: number | null;
		updated_at?: string | null;
		created_at?: string | null;
		url?: string | null;
		app_url?: string | null;
	}>;
	'webhooks.create': {
		id?: number | null;
		event?: string | null;
		endpoint?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		url?: string | null;
	};
	'webhooks.delete': {
		/** Bidsketch accepted the call; it answered with no body. */
		success: true;
	};
};
