// Generated from Brilliantdirectories's OpenAPI spec (https://support.brilliantdirectories.com/support/solutions/articles/12000108045,
// fetched API v2 reference, July 2026); brilliantdirectories-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type BrilliantdirectoriesJsonValue =
	| null
	| boolean
	| number
	| string
	| BrilliantdirectoriesJsonValue[]
	| { [key: string]: BrilliantdirectoriesJsonValue | undefined };

export const BRILLIANTDIRECTORIES_OPERATION_IDS = [
	'albums.count',
	'albums.create',
	'albums.delete',
	'albums.get',
	'albums.list',
	'albums.listFields',
	'albums.search',
	'albums.update',
	'contacts.count',
	'contacts.create',
	'contacts.delete',
	'contacts.get',
	'contacts.list',
	'contacts.listFields',
	'contacts.update',
	'formInquiries.count',
	'formInquiries.create',
	'formInquiries.delete',
	'formInquiries.get',
	'formInquiries.list',
	'formInquiries.listFields',
	'formInquiries.update',
	'forms.count',
	'forms.create',
	'forms.delete',
	'forms.get',
	'forms.list',
	'forms.listFields',
	'forms.update',
	'leads.count',
	'leads.create',
	'leads.delete',
	'leads.get',
	'leads.list',
	'leads.listFields',
	'leads.match',
	'leads.update',
	'memberships.count',
	'memberships.create',
	'memberships.delete',
	'memberships.get',
	'memberships.list',
	'memberships.listFields',
	'memberships.update',
	'messages.count',
	'messages.create',
	'messages.delete',
	'messages.get',
	'messages.list',
	'messages.listFields',
	'messages.update',
	'photos.count',
	'photos.create',
	'photos.delete',
	'photos.get',
	'photos.list',
	'photos.listFields',
	'photos.update',
	'postTypes.count',
	'postTypes.create',
	'postTypes.delete',
	'postTypes.get',
	'postTypes.list',
	'postTypes.listCustomFields',
	'postTypes.listFields',
	'postTypes.update',
	'posts.count',
	'posts.create',
	'posts.delete',
	'posts.get',
	'posts.list',
	'posts.listFields',
	'posts.search',
	'posts.update',
	'reviews.count',
	'reviews.create',
	'reviews.delete',
	'reviews.get',
	'reviews.list',
	'reviews.listFields',
	'reviews.search',
	'reviews.update',
	'site.get',
	'unsubscribes.count',
	'unsubscribes.create',
	'unsubscribes.delete',
	'unsubscribes.get',
	'unsubscribes.list',
	'unsubscribes.listFields',
	'unsubscribes.update',
	'userClicks.count',
	'userClicks.create',
	'userClicks.delete',
	'userClicks.get',
	'userClicks.list',
	'userClicks.listFields',
	'userClicks.update',
	'users.count',
	'users.create',
	'users.delete',
	'users.get',
	'users.list',
	'users.listFields',
	'users.listSubscriptions',
	'users.listTransactions',
	'users.search',
	'users.sendTemplate',
	'users.update',
] as const;

export type BrilliantdirectoriesOperationId =
	(typeof BRILLIANTDIRECTORIES_OPERATION_IDS)[number];

type BrilliantdirectoriesPropertyOperator =
	| 'AND'
	| 'OR'
	| 'and'
	| 'or'
	| '='
	| 'eq'
	| 'equals'
	| '!='
	| '<>'
	| 'ne'
	| 'neq'
	| 'not_equals'
	| '>'
	| 'gt'
	| '>='
	| 'gte'
	| '<'
	| 'lt'
	| '<='
	| 'lte'
	| 'like'
	| 'not like'
	| 'not_like'
	| 'in'
	| 'not in'
	| 'not_in'
	| 'is null'
	| 'is_null'
	| 'is not null'
	| 'is_not_null'
	| 'is set'
	| 'is_set'
	| 'is not set'
	| 'is_not_set'
	| 'between'
	| 'starts with'
	| 'starts_with'
	| 'not starts with'
	| 'not_starts_with'
	| 'ends with'
	| 'ends_with'
	| 'not ends with'
	| 'not_ends_with'
	| 'contains'
	| 'not contains'
	| 'not_contains'
	| 'since days'
	| 'since_days'
	| 'until days'
	| 'until_days'
	| 'since date'
	| 'since_date'
	| 'until date'
	| 'until_date'
	| 'between dates'
	| 'between_dates'
	| 'year eq'
	| 'year_eq'
	| 'not year eq'
	| 'not_year_eq'
	| 'month eq'
	| 'month_eq'
	| 'not month eq'
	| 'not_month_eq'
	| 'day eq'
	| 'day_eq'
	| 'not day eq'
	| 'not_day_eq'
	| 'length eq'
	| 'length_eq'
	| 'length lt'
	| 'length_lt'
	| 'length gt'
	| 'length_gt'
	| 'length between'
	| 'length_between'
	| Array<
			| 'AND'
			| 'OR'
			| 'and'
			| 'or'
			| '='
			| 'eq'
			| 'equals'
			| '!='
			| '<>'
			| 'ne'
			| 'neq'
			| 'not_equals'
			| '>'
			| 'gt'
			| '>='
			| 'gte'
			| '<'
			| 'lt'
			| '<='
			| 'lte'
			| 'like'
			| 'not like'
			| 'not_like'
			| 'in'
			| 'not in'
			| 'not_in'
			| 'is null'
			| 'is_null'
			| 'is not null'
			| 'is_not_null'
			| 'is set'
			| 'is_set'
			| 'is not set'
			| 'is_not_set'
			| 'between'
			| 'starts with'
			| 'starts_with'
			| 'not starts with'
			| 'not_starts_with'
			| 'ends with'
			| 'ends_with'
			| 'not ends with'
			| 'not_ends_with'
			| 'contains'
			| 'not contains'
			| 'not_contains'
			| 'since days'
			| 'since_days'
			| 'until days'
			| 'until_days'
			| 'since date'
			| 'since_date'
			| 'until date'
			| 'until_date'
			| 'between dates'
			| 'between_dates'
			| 'year eq'
			| 'year_eq'
			| 'not year eq'
			| 'not_year_eq'
			| 'month eq'
			| 'month_eq'
			| 'not month eq'
			| 'not_month_eq'
			| 'day eq'
			| 'day_eq'
			| 'not day eq'
			| 'not_day_eq'
			| 'length eq'
			| 'length_eq'
			| 'length lt'
			| 'length_lt'
			| 'length gt'
			| 'length_gt'
			| 'length between'
			| 'length_between'
	  >;

export type BrilliantdirectoriesOperationInputs = {
	'albums.count': {
		/** Column or columns to filter. Pass an array for multiple clauses. */
		property?: string | Array<string>;
		/** Value or values to compare. Supply an array for multiple clauses. */
		property_value?: string | Array<string>;
		/** Comparison operator or operators. */
		property_logic?: string | Array<string>;
		property_connector?: 'AND' | 'OR' | 'and' | 'or';
		since_days?: number;
	};
	'albums.create': {
		/** ID of the member who owns this album required on create */
		user_id: number;
		/** Post type (data category) ID required on create */
		data_id: number;
		/** Album name/title */
		group_name?: string;
		/** Album description or content */
		group_desc?: string;
		/** Location associated with this album */
		group_location?: string;
		/** Album date/timestamp */
		group_date?: string;
		/** Display order on profile */
		group_order?: number;
		/** 0 =Hidden, 1 =Published */
		group_status?: number;
		/** URL-friendly album slug */
		group_filename?: string;
		/** Album type or category */
		group_type?: string;
		/** Category classification */
		group_category?: string;
		/** 1 if album is pinned to the top */
		sticky_post?: number;
		/** Comma-separated tags */
		post_tags?: string;
		/** Post location text */
		post_location?: string;
		/** Latitude coordinate */
		lat?: string;
		/** Longitude coordinate */
		lon?: string;
		/** Property status (for real estate post types) */
		property_status?: string;
		/** Property type (for real estate post types) */
		property_type?: string;
		/** The amount checkout charges for a one-time digital product, and the property price for real estate post types. Kept in step with post_promo ; see Price Fields */
		property_price?: number;
		/** Number of bedrooms */
		property_beds?: string;
		/** Number of bathrooms */
		property_baths?: string;
		/** Square footage */
		property_sqr_foot?: number;
		/** Last modified timestamp (auto-updated) */
		revision_timestamp?: string;
		/** Number of times this album has been edited */
		revision_count?: number;
		/** Date album was last updated */
		date_updated?: string;
		/** Structure template ID for this album type */
		structure_id?: number;
		/** Facebook album ID (for imported Facebook albums) */
		facebook_id?: string;
		/** Custom field data stored as serialized or JSON content */
		additional_fields?: string;
		/** Data type classification ID required on create */
		data_type: number;
		/** Date when sticky post status expires */
		sticky_post_expiration_date?: string;
		/** Country short name/code (e.g. US ) */
		country_sn?: string;
		/** State/province short name/code (e.g. CA ) */
		state_sn?: string;
		/** Availability status of the post */
		post_availability?: string;
		/** The price shown for the post (EG a digital product's price). Sending post_promo also sets property_price to the same value; see Price Fields */
		post_promo?: string;
		/** ID of the user who last saved this post */
		logged_user?: number;
		/** Payment type for digital product posts (EG one-time, recurring) */
		digital_product_payment_type?: string;
		/** Whether monthly billing is enabled for digital product posts */
		digital_product_monthly_enable?: number;
		/** Whether quarterly billing is enabled for digital product posts */
		digital_product_quarterly_enable?: number;
		/** Whether semi-annual billing is enabled for digital product posts */
		digital_product_semi_annually_enable?: number;
		/** Whether annual billing is enabled for digital product posts */
		digital_product_annually_enable?: number;
		/** Whether biennial billing is enabled for digital product posts */
		digital_product_biennially_enable?: number;
		/** Whether triennial billing is enabled for digital product posts */
		digital_product_triennially_enable?: number;
		/** Whether one-time donation is enabled for digital product posts */
		digital_product_one_time_donation_enable?: number;
		/** Monthly price for digital product posts */
		digital_product_monthly_price?: number;
		/** Whether purchasing this post adds credits to the buyer */
		add_credits?: number;
		/** Number of credits to add upon purchase */
		add_credits_amount?: number;
		/** URL or page slug to redirect to after purchase */
		thank_you_page?: string;
		/** Email template sent to the buyer after purchase */
		email_template_name?: string;
		/** Email template sent to the admin after purchase */
		admin_email_template_name?: string;
		/** External product or payment ID */
		pid?: string;
		/** Whether to auto-import images for this post */
		auto_image_import?: number;
		/** Featured image filename for this post. On the child users_portfolio rows, accepts a comma-separated list of filenames (one per gallery photo) */
		post_image?: string;
		/** Source URL of the imported image (EG the Unsplash/stock-photo URL). Persists after import so integrations can deduplicate against an already-imported source. On the child users_portfolio rows, accepts a parallel comma-separated list aligned with post_image ; missing entries fall back to post_image */
		original_image_url?: string;
		/** Style tags for venue-type posts */
		venue_style_tags?: string;
		/** Maximum capacity for venue-type posts */
		venue_capacity_max?: number;
		/** Price range for venue-type posts */
		venue_price_range?: string;
		/** Custom static URL override for this post */
		static_url?: string;
	};
	'albums.delete': {
		/** Unique album group ID (primary key, read-only) */
		group_id: number;
	};
	'albums.get': {
		id: number;
	};
	'albums.list': {
		/** Records per page. Defaults to 25. */
		limit?: number;
		/** The next_page or prev_page cursor returned by the API. */
		page?: string;
		/** Column or columns to filter. Pass an array for multiple clauses. */
		property?: string | Array<string>;
		/** Value or values to compare. Supply an array for multiple clauses. */
		property_value?: string | Array<string>;
		/** Comparison operator or operators. */
		property_logic?: string | Array<string>;
		property_connector?: 'AND' | 'OR' | 'and' | 'or';
		since_days?: number;
		/** Comma-separated sort columns. */
		order_column?: string;
		/** Sort direction or comma-separated directions. */
		order_type?: string;
		/** Random sort seed. */
		seed?: number;
		/** AND or OR for each filter clause, or a legacy comparison operator. */
		property_operator?: BrilliantdirectoriesPropertyOperator;
		/** Column or comma-separated columns to aggregate. */
		group_by?: string;
	};
	'albums.listFields': {
		form_name?: string;
	};
	'albums.search': {
		q?: string;
		/** Post type (data category) ID required on create */
		data_id?: number;
	};
	'albums.update': {
		/** ID of the member who owns this album required on create */
		user_id?: number;
		/** Post type (data category) ID required on create */
		data_id?: number;
		/** Album name/title */
		group_name?: string;
		/** Album description or content */
		group_desc?: string;
		/** Location associated with this album */
		group_location?: string;
		/** Album date/timestamp */
		group_date?: string;
		/** Display order on profile */
		group_order?: number;
		/** 0 =Hidden, 1 =Published */
		group_status?: number;
		/** URL-friendly album slug */
		group_filename?: string;
		/** Album type or category */
		group_type?: string;
		/** Category classification */
		group_category?: string;
		/** 1 if album is pinned to the top */
		sticky_post?: number;
		/** Comma-separated tags */
		post_tags?: string;
		/** Post location text */
		post_location?: string;
		/** Latitude coordinate */
		lat?: string;
		/** Longitude coordinate */
		lon?: string;
		/** Property status (for real estate post types) */
		property_status?: string;
		/** Property type (for real estate post types) */
		property_type?: string;
		/** The amount checkout charges for a one-time digital product, and the property price for real estate post types. Kept in step with post_promo ; see Price Fields */
		property_price?: number;
		/** Number of bedrooms */
		property_beds?: string;
		/** Number of bathrooms */
		property_baths?: string;
		/** Square footage */
		property_sqr_foot?: number;
		/** Last modified timestamp (auto-updated) */
		revision_timestamp?: string;
		/** Number of times this album has been edited */
		revision_count?: number;
		/** Date album was last updated */
		date_updated?: string;
		/** Structure template ID for this album type */
		structure_id?: number;
		/** Facebook album ID (for imported Facebook albums) */
		facebook_id?: string;
		/** Custom field data stored as serialized or JSON content */
		additional_fields?: string;
		/** Data type classification ID required on create */
		data_type?: number;
		/** Date when sticky post status expires */
		sticky_post_expiration_date?: string;
		/** Country short name/code (e.g. US ) */
		country_sn?: string;
		/** State/province short name/code (e.g. CA ) */
		state_sn?: string;
		/** Availability status of the post */
		post_availability?: string;
		/** The price shown for the post (EG a digital product's price). Sending post_promo also sets property_price to the same value; see Price Fields */
		post_promo?: string;
		/** ID of the user who last saved this post */
		logged_user?: number;
		/** Payment type for digital product posts (EG one-time, recurring) */
		digital_product_payment_type?: string;
		/** Whether monthly billing is enabled for digital product posts */
		digital_product_monthly_enable?: number;
		/** Whether quarterly billing is enabled for digital product posts */
		digital_product_quarterly_enable?: number;
		/** Whether semi-annual billing is enabled for digital product posts */
		digital_product_semi_annually_enable?: number;
		/** Whether annual billing is enabled for digital product posts */
		digital_product_annually_enable?: number;
		/** Whether biennial billing is enabled for digital product posts */
		digital_product_biennially_enable?: number;
		/** Whether triennial billing is enabled for digital product posts */
		digital_product_triennially_enable?: number;
		/** Whether one-time donation is enabled for digital product posts */
		digital_product_one_time_donation_enable?: number;
		/** Monthly price for digital product posts */
		digital_product_monthly_price?: number;
		/** Whether purchasing this post adds credits to the buyer */
		add_credits?: number;
		/** Number of credits to add upon purchase */
		add_credits_amount?: number;
		/** URL or page slug to redirect to after purchase */
		thank_you_page?: string;
		/** Email template sent to the buyer after purchase */
		email_template_name?: string;
		/** Email template sent to the admin after purchase */
		admin_email_template_name?: string;
		/** External product or payment ID */
		pid?: string;
		/** Whether to auto-import images for this post */
		auto_image_import?: number;
		/** Featured image filename for this post. On the child users_portfolio rows, accepts a comma-separated list of filenames (one per gallery photo) */
		post_image?: string;
		/** Source URL of the imported image (EG the Unsplash/stock-photo URL). Persists after import so integrations can deduplicate against an already-imported source. On the child users_portfolio rows, accepts a parallel comma-separated list aligned with post_image ; missing entries fall back to post_image */
		original_image_url?: string;
		/** Style tags for venue-type posts */
		venue_style_tags?: string;
		/** Maximum capacity for venue-type posts */
		venue_capacity_max?: number;
		/** Price range for venue-type posts */
		venue_price_range?: string;
		/** Custom static URL override for this post */
		static_url?: string;
		/** Comma-separated base fields to clear. */
		__clear_fields?: string;
		/** Unique album group ID (primary key, read-only) */
		group_id: number;
	};
	'contacts.count': {
		/** Column or columns to filter. Pass an array for multiple clauses. */
		property?: string | Array<string>;
		/** Value or values to compare. Supply an array for multiple clauses. */
		property_value?: string | Array<string>;
		/** Comparison operator or operators. */
		property_logic?: string | Array<string>;
		property_connector?: 'AND' | 'OR' | 'and' | 'or';
		since_days?: number;
	};
	'contacts.create': {
		/** Contact's first name */
		first_name: string;
		/** Contact's last name */
		last_name?: string;
		/** Email address */
		email?: string;
		/** Company or organization name */
		company?: string;
		/** Primary phone number */
		phone_number?: string;
		/** Fax number */
		fax_number?: string;
		/** Primary address line */
		address1?: string;
		/** Secondary address line (suite, unit, etc.) */
		address2?: string;
		/** City */
		city?: string;
		/** Postal/ZIP code */
		zip_code?: string;
		/** State or province code (EG FL , CA ) */
		state_code?: string;
		/** Two-letter country code (EG US ) */
		country_code?: string;
		/** Contact's website URL */
		website?: string;
		/** Twitter handle or profile URL */
		twitter?: string;
		/** Facebook profile URL */
		facebook?: string;
		/** LinkedIn profile URL */
		linkedin?: string;
		/** Blog URL or notes */
		blog?: string;
		/** Active status: 1 active, 0 inactive */
		active?: number;
		/** Job title or position */
		position?: string;
		/** Profession or industry */
		profession?: string;
		/** Date of birth */
		dob?: string;
		/** Date record was created (format: YYYYMMDDHHmmss ) */
		date_created?: string;
		/** Who created the contact (EG Website , admin ) */
		created_by?: string;
		/** Date record was last updated (format: YYYYMMDDHHmmss ) */
		date_updated?: string;
		/** Who last updated the contact */
		updated_by?: string;
		/** Related database table name (for linking to another record) */
		rel_db?: string;
		/** Related record ID in the rel_db table */
		rel_id?: number;
		/** Additional notes or data */
		additional?: string;
		/** JSON-encoded custom field values */
		additional_fields?: string;
		/** IP address of the submitter */
		ip?: string;
		/** Timestamp of last record modification (auto-managed) */
		revision_timestamp?: string;
		/** Record of user consent (GDPR/privacy compliance) */
		user_consent?: string;
		/** Virtual filter field for contact grouping */
		cid?: string;
		/** Cursor pagination field */
		after?: string;
		/** Virtual filter field for contact bucketing */
		bucket?: string;
	};
	'contacts.delete': {
		/** Unique contact ID (primary key, read-only) */
		contact_id: number;
	};
	'contacts.get': {
		id: number;
	};
	'contacts.list': {
		/** Records per page. Defaults to 25. */
		limit?: number;
		/** The next_page or prev_page cursor returned by the API. */
		page?: string;
		/** Column or columns to filter. Pass an array for multiple clauses. */
		property?: string | Array<string>;
		/** Value or values to compare. Supply an array for multiple clauses. */
		property_value?: string | Array<string>;
		/** Comparison operator or operators. */
		property_logic?: string | Array<string>;
		property_connector?: 'AND' | 'OR' | 'and' | 'or';
		since_days?: number;
		/** Comma-separated sort columns. */
		order_column?: string;
		/** Sort direction or comma-separated directions. */
		order_type?: string;
		/** Random sort seed. */
		seed?: number;
		/** AND or OR for each filter clause, or a legacy comparison operator. */
		property_operator?: BrilliantdirectoriesPropertyOperator;
		/** Column or comma-separated columns to aggregate. */
		group_by?: string;
	};
	'contacts.listFields': Record<string, never>;
	'contacts.update': {
		/** Contact's first name */
		first_name?: string;
		/** Contact's last name */
		last_name?: string;
		/** Email address */
		email?: string;
		/** Company or organization name */
		company?: string;
		/** Primary phone number */
		phone_number?: string;
		/** Fax number */
		fax_number?: string;
		/** Primary address line */
		address1?: string;
		/** Secondary address line (suite, unit, etc.) */
		address2?: string;
		/** City */
		city?: string;
		/** Postal/ZIP code */
		zip_code?: string;
		/** State or province code (EG FL , CA ) */
		state_code?: string;
		/** Two-letter country code (EG US ) */
		country_code?: string;
		/** Contact's website URL */
		website?: string;
		/** Twitter handle or profile URL */
		twitter?: string;
		/** Facebook profile URL */
		facebook?: string;
		/** LinkedIn profile URL */
		linkedin?: string;
		/** Blog URL or notes */
		blog?: string;
		/** Active status: 1 active, 0 inactive */
		active?: number;
		/** Job title or position */
		position?: string;
		/** Profession or industry */
		profession?: string;
		/** Date of birth */
		dob?: string;
		/** Date record was created (format: YYYYMMDDHHmmss ) */
		date_created?: string;
		/** Who created the contact (EG Website , admin ) */
		created_by?: string;
		/** Date record was last updated (format: YYYYMMDDHHmmss ) */
		date_updated?: string;
		/** Who last updated the contact */
		updated_by?: string;
		/** Related database table name (for linking to another record) */
		rel_db?: string;
		/** Related record ID in the rel_db table */
		rel_id?: number;
		/** Additional notes or data */
		additional?: string;
		/** JSON-encoded custom field values */
		additional_fields?: string;
		/** IP address of the submitter */
		ip?: string;
		/** Timestamp of last record modification (auto-managed) */
		revision_timestamp?: string;
		/** Record of user consent (GDPR/privacy compliance) */
		user_consent?: string;
		/** Virtual filter field for contact grouping */
		cid?: string;
		/** Cursor pagination field */
		after?: string;
		/** Virtual filter field for contact bucketing */
		bucket?: string;
		/** Comma-separated base fields to clear. */
		__clear_fields?: string;
		/** Unique contact ID (primary key, read-only) */
		contact_id: number;
	};
	'formInquiries.count': {
		/** Column or columns to filter. Pass an array for multiple clauses. */
		property?: string | Array<string>;
		/** Value or values to compare. Supply an array for multiple clauses. */
		property_value?: string | Array<string>;
		/** Comparison operator or operators. */
		property_logic?: string | Array<string>;
		property_connector?: 'AND' | 'OR' | 'and' | 'or';
		since_days?: number;
	};
	'formInquiries.create': {
		/** Email address of the person who submitted the form */
		inquiry_email: string;
		/** IP address of the submitter at the time of submission */
		inquiry_ip?: string;
		/** Member user ID of the submitter ( 0 if submitted by a guest) */
		inquiry_user_id?: number;
		/** Machine name of the form used to submit this inquiry */
		inquiry_form?: string;
		/** Full HTML content of the submission, including all field values formatted for email display */
		inquiry_content?: string;
		/** Handling status of the inquiry (EG 0 = new/unread, 1 = handled) */
		inquiry_status?: string;
		/** Whether the inquiry has been archived: 1 = archived, 0 = active */
		inquiry_archived?: number;
		/** Internal admin notes about this inquiry */
		inquiry_notes?: string;
		/** Full URL of the page where the form was submitted from */
		url_origin?: string;
		/** Date and time the inquiry was submitted, stored as a string in YYYYMMDDHHmmss format */
		date_submitted?: string;
		/** Record of any consent or GDPR agreement captured at the time of submission */
		user_consent?: string;
		/** Dynamic form submission field for comments */
		comments?: string;
		/** Dynamic form submission field for phone number */
		phone?: string;
		/** Dynamic form submission field for name */
		yourname?: string;
		/** Dynamic form submission field for company */
		company?: string;
		/** Dynamic form submission field for action type */
		action?: string;
		/** Dynamic form submission field for email address */
		email?: string;
		/** Dynamic form submission field for rich text content */
		froala?: string;
		/** Dynamic form submission field for first name */
		first_name?: string;
	};
	'formInquiries.delete': {
		/** Unique inquiry ID (primary key, read-only) */
		inquiry_id: number;
	};
	'formInquiries.get': {
		id: number;
	};
	'formInquiries.list': {
		/** Records per page. Defaults to 25. */
		limit?: number;
		/** The next_page or prev_page cursor returned by the API. */
		page?: string;
		/** Column or columns to filter. Pass an array for multiple clauses. */
		property?: string | Array<string>;
		/** Value or values to compare. Supply an array for multiple clauses. */
		property_value?: string | Array<string>;
		/** Comparison operator or operators. */
		property_logic?: string | Array<string>;
		property_connector?: 'AND' | 'OR' | 'and' | 'or';
		since_days?: number;
		/** Comma-separated sort columns. */
		order_column?: string;
		/** Sort direction or comma-separated directions. */
		order_type?: string;
		/** Random sort seed. */
		seed?: number;
		/** AND or OR for each filter clause, or a legacy comparison operator. */
		property_operator?: BrilliantdirectoriesPropertyOperator;
		/** Column or comma-separated columns to aggregate. */
		group_by?: string;
	};
	'formInquiries.listFields': Record<string, never>;
	'formInquiries.update': {
		/** Email address of the person who submitted the form */
		inquiry_email?: string;
		/** IP address of the submitter at the time of submission */
		inquiry_ip?: string;
		/** Member user ID of the submitter ( 0 if submitted by a guest) */
		inquiry_user_id?: number;
		/** Machine name of the form used to submit this inquiry */
		inquiry_form?: string;
		/** Full HTML content of the submission, including all field values formatted for email display */
		inquiry_content?: string;
		/** Handling status of the inquiry (EG 0 = new/unread, 1 = handled) */
		inquiry_status?: string;
		/** Whether the inquiry has been archived: 1 = archived, 0 = active */
		inquiry_archived?: number;
		/** Internal admin notes about this inquiry */
		inquiry_notes?: string;
		/** Full URL of the page where the form was submitted from */
		url_origin?: string;
		/** Date and time the inquiry was submitted, stored as a string in YYYYMMDDHHmmss format */
		date_submitted?: string;
		/** Record of any consent or GDPR agreement captured at the time of submission */
		user_consent?: string;
		/** Dynamic form submission field for comments */
		comments?: string;
		/** Dynamic form submission field for phone number */
		phone?: string;
		/** Dynamic form submission field for name */
		yourname?: string;
		/** Dynamic form submission field for company */
		company?: string;
		/** Dynamic form submission field for action type */
		action?: string;
		/** Dynamic form submission field for email address */
		email?: string;
		/** Dynamic form submission field for rich text content */
		froala?: string;
		/** Dynamic form submission field for first name */
		first_name?: string;
		/** Comma-separated base fields to clear. */
		__clear_fields?: string;
		/** Unique inquiry ID (primary key, read-only) */
		inquiry_id: number;
	};
	'forms.count': {
		/** Column or columns to filter. Pass an array for multiple clauses. */
		property?: string | Array<string>;
		/** Value or values to compare. Supply an array for multiple clauses. */
		property_value?: string | Array<string>;
		/** Comparison operator or operators. */
		property_logic?: string | Array<string>;
		property_connector?: 'AND' | 'OR' | 'and' | 'or';
		since_days?: number;
	};
	'forms.create': {
		/** Internal machine name for the form (used to reference it in widgets and code) */
		form_name: string;
		/** Optional description of the form's purpose */
		form_desc?: string;
		/** URL to redirect to after form submission */
		form_url?: string;
		/** Redirect target (EG _blank to open in a new tab) */
		form_target?: string;
		/** HTTP method used to submit the form (EG post ) */
		form_action?: string;
		/** Database identifier the form writes to (blank for the default site database) */
		form_database?: string;
		/** Database table the form writes to (EG users_data , data_posts ) */
		form_table?: string;
		/** Email address to receive form submission notifications */
		form_email_recipient?: string;
		/** Human-readable title displayed in the admin panel */
		form_title?: string;
		/** Whether to send email notifications on submission: 1 = enabled, 0 = disabled */
		form_email_on?: number;
		/** Email template name sent to the member/submitter */
		email_template?: string;
		/** Whether to also send notification email to the admin: 1 = yes, 0 = no */
		email_admin?: number;
		/** From email address used in notification emails */
		email_from?: string;
		/** Email template name sent to the admin */
		email_template_admin?: string;
		/** CSS class(es) applied to the form element (EG form-control ) */
		form_class?: string;
		/** Inline CSS styles applied to the form element */
		form_style?: string;
		/** HTML id attribute applied to the form element */
		form_element_id?: string;
		/** Short code used to embed the form in content areas */
		short_code?: string;
		/** Layout framework for the form (EG bootstrap ) */
		form_layout?: string;
		/** Whether to trigger a data flow automation on submission (EG No , Yes ) */
		trigger_data_flow?: string;
		/** Name of the data flow automation to trigger on submission */
		data_flow_name?: string;
		/** Date and time the form was last modified */
		revision_timestamp?: string;
		/** How the form processes its action after submission (EG default ) */
		form_action_type?: string;
		/** ID of the HTML element to update or target after submission */
		form_action_div?: string;
		/** Virtual field controlling label-to-placeholder conversion */
		label_to_placeholder?: string;
		/** Virtual field specifying form return data type */
		return_data_type?: string;
		/** Virtual field for form field name reference */
		form_fields_name?: string;
		/** Virtual field storing previous form name */
		old_form_name?: string;
		/** Virtual field controlling form disabled state */
		disable?: string;
	};
	'forms.delete': {
		/** Unique form ID (primary key, read-only) */
		form_id: number;
	};
	'forms.get': {
		id: number;
	};
	'forms.list': {
		/** Records per page. Defaults to 25. */
		limit?: number;
		/** The next_page or prev_page cursor returned by the API. */
		page?: string;
		/** Column or columns to filter. Pass an array for multiple clauses. */
		property?: string | Array<string>;
		/** Value or values to compare. Supply an array for multiple clauses. */
		property_value?: string | Array<string>;
		/** Comparison operator or operators. */
		property_logic?: string | Array<string>;
		property_connector?: 'AND' | 'OR' | 'and' | 'or';
		since_days?: number;
		/** Comma-separated sort columns. */
		order_column?: string;
		/** Sort direction or comma-separated directions. */
		order_type?: string;
		/** Random sort seed. */
		seed?: number;
		/** AND or OR for each filter clause, or a legacy comparison operator. */
		property_operator?: BrilliantdirectoriesPropertyOperator;
		/** Column or comma-separated columns to aggregate. */
		group_by?: string;
	};
	'forms.listFields': Record<string, never>;
	'forms.update': {
		/** Internal machine name for the form (used to reference it in widgets and code) */
		form_name?: string;
		/** Optional description of the form's purpose */
		form_desc?: string;
		/** URL to redirect to after form submission */
		form_url?: string;
		/** Redirect target (EG _blank to open in a new tab) */
		form_target?: string;
		/** HTTP method used to submit the form (EG post ) */
		form_action?: string;
		/** Database identifier the form writes to (blank for the default site database) */
		form_database?: string;
		/** Database table the form writes to (EG users_data , data_posts ) */
		form_table?: string;
		/** Email address to receive form submission notifications */
		form_email_recipient?: string;
		/** Human-readable title displayed in the admin panel */
		form_title?: string;
		/** Whether to send email notifications on submission: 1 = enabled, 0 = disabled */
		form_email_on?: number;
		/** Email template name sent to the member/submitter */
		email_template?: string;
		/** Whether to also send notification email to the admin: 1 = yes, 0 = no */
		email_admin?: number;
		/** From email address used in notification emails */
		email_from?: string;
		/** Email template name sent to the admin */
		email_template_admin?: string;
		/** CSS class(es) applied to the form element (EG form-control ) */
		form_class?: string;
		/** Inline CSS styles applied to the form element */
		form_style?: string;
		/** HTML id attribute applied to the form element */
		form_element_id?: string;
		/** Short code used to embed the form in content areas */
		short_code?: string;
		/** Layout framework for the form (EG bootstrap ) */
		form_layout?: string;
		/** Whether to trigger a data flow automation on submission (EG No , Yes ) */
		trigger_data_flow?: string;
		/** Name of the data flow automation to trigger on submission */
		data_flow_name?: string;
		/** Date and time the form was last modified */
		revision_timestamp?: string;
		/** How the form processes its action after submission (EG default ) */
		form_action_type?: string;
		/** ID of the HTML element to update or target after submission */
		form_action_div?: string;
		/** Virtual field controlling label-to-placeholder conversion */
		label_to_placeholder?: string;
		/** Virtual field specifying form return data type */
		return_data_type?: string;
		/** Virtual field for form field name reference */
		form_fields_name?: string;
		/** Virtual field storing previous form name */
		old_form_name?: string;
		/** Virtual field controlling form disabled state */
		disable?: string;
		/** Comma-separated base fields to clear. */
		__clear_fields?: string;
		/** Unique form ID (primary key, read-only) */
		form_id: number;
	};
	'leads.count': {
		/** Column or columns to filter. Pass an array for multiple clauses. */
		property?: string | Array<string>;
		/** Value or values to compare. Supply an array for multiple clauses. */
		property_value?: string | Array<string>;
		/** Comparison operator or operators. */
		property_logic?: string | Array<string>;
		property_connector?: 'AND' | 'OR' | 'and' | 'or';
		since_days?: number;
	};
	'leads.create': {
		/** Contact name of the lead submitter */
		lead_name: string;
		/** Email address of the lead submitter */
		lead_email?: string;
		/** Phone number of the lead submitter */
		lead_phone?: string;
		/** Full message/description of the lead request */
		lead_message?: string;
		/** Internal notes about this lead */
		lead_notes?: string;
		/** Formatted location address for this lead */
		lead_location?: string;
		/** Top-level category ID for matching */
		top_id?: number;
		/** Sub-category ID for matching */
		sub_id?: number;
		/** Latitude coordinate */
		lat?: string;
		/** Longitude coordinate */
		lng?: string;
		/** Lead status */
		status?: string;
		/** Price associated with this lead */
		lead_price?: number;
		/** Date lead was created (format: YYYYMMDDHHmmss ) */
		date_added?: string;
		/** Name of the form used to submit this lead */
		formname?: string;
		/** URL of the page where lead was submitted */
		url_from?: string;
		/** Type of contact/inquiry */
		CONTACT_TYPE?: string;
		/** IP address of the submitter */
		origin_ip?: string;
		/** Source of the lead flow */
		flow_source?: string;
		/** 1 to allow additional replies, 0 otherwise */
		additional_replies?: string;
		/** Flag indicating additional lead information is available */
		lead_more?: number;
		/** Southwest boundary latitude (geocoded bounding box) */
		swlat?: string;
		/** Southwest boundary longitude (geocoded bounding box) */
		swlng?: string;
		/** Northeast boundary latitude (geocoded bounding box) */
		nelat?: string;
		/** Northeast boundary longitude (geocoded bounding box) */
		nelng?: string;
		/** Geocode precision level (e.g. ROOFTOP , APPROXIMATE , postal_code ) */
		location_type?: string;
		/** Country short name/code from geocoding (e.g. US ) */
		country_sn?: string;
		/** Administrative level 1 short name from geocoding (e.g. state code CA ) */
		adm_lvl_1_sn?: string;
		/** Lead submission date */
		DATE?: string;
		/** Record of user consent (GDPR/privacy compliance) */
		user_consent?: string;
		/** Last revision timestamp */
		revision_timestamp?: string;
		/** Preferred day for lead contact */
		lead_preferred_day?: string;
		/** Preferred time for lead contact */
		lead_preferred_time?: string;
		/** Sub-sub category ID. Saved only when a valid sub_id is sent in the same request. */
		sub_sub_id?: number;
		/** Location from which lead was submitted */
		lead_submission_location?: string;
		/** Automatic geocode result */
		auto_geocode_result?: string;
		/** Nested lead matches data (included on single-record GET responses) */
		lead_matches?: string;
		/** Category lookup: has profession listing (0 or 1) */
		list_profession?: number;
		/** Category lookup: has sub-service listing (0 or 1) */
		list_services_sub?: number;
		/** Category lookup: has sub-sub-service listing (0 or 1) */
		list_services_sub_sub?: number;
		/** 1 matches the lead to members by category and location while it is created, and emails each matched member. Requires: the Lead System add-on with auto-match enabled on the lead form; members on searchable plans; lead coordinates - lat , lng and location_type (a Google address type such as… */
		auto_match?: number;
		/** Comma-separated member IDs or member emails, e.g. 6099,6100 . Matches the lead to exactly these members and emails each of them, with or without auto_match or send_lead_email_notification . Skips automatic matching. */
		users_to_match?: string;
		/** 1 sends the admin, submitter and third-party emails set on the lead form, and adds the submitter to the mailing list. It does not control member emails. Default 0 : none of these are sent. */
		send_lead_email_notification?: number;
	};
	'leads.delete': {
		/** Unique lead ID (primary key, read-only) */
		lead_id: number;
	};
	'leads.get': {
		id: number;
	};
	'leads.list': {
		/** Records per page. Defaults to 25. */
		limit?: number;
		/** The next_page or prev_page cursor returned by the API. */
		page?: string;
		/** Column or columns to filter. Pass an array for multiple clauses. */
		property?: string | Array<string>;
		/** Value or values to compare. Supply an array for multiple clauses. */
		property_value?: string | Array<string>;
		/** Comparison operator or operators. */
		property_logic?: string | Array<string>;
		property_connector?: 'AND' | 'OR' | 'and' | 'or';
		since_days?: number;
		/** Comma-separated sort columns. */
		order_column?: string;
		/** Sort direction or comma-separated directions. */
		order_type?: string;
		/** Random sort seed. */
		seed?: number;
		/** AND or OR for each filter clause, or a legacy comparison operator. */
		property_operator?: BrilliantdirectoriesPropertyOperator;
		/** Column or comma-separated columns to aggregate. */
		group_by?: string;
	};
	'leads.listFields': Record<string, never>;
	'leads.match': {
		/** Required — ID of the lead to match */
		lead_id: number;
		/** Required — comma-separated member IDs or member emails, e.g. 6099,6100 */
		users_to_match: string;
		/** 1 emails each matched member. Default 0 : matches are recorded, no email is sent. */
		send_lead_email_notification?: number;
	};
	'leads.update': {
		/** Contact name of the lead submitter */
		lead_name?: string;
		/** Email address of the lead submitter */
		lead_email?: string;
		/** Phone number of the lead submitter */
		lead_phone?: string;
		/** Full message/description of the lead request */
		lead_message?: string;
		/** Internal notes about this lead */
		lead_notes?: string;
		/** Formatted location address for this lead */
		lead_location?: string;
		/** Top-level category ID for matching */
		top_id?: number;
		/** Sub-category ID for matching */
		sub_id?: number;
		/** Latitude coordinate */
		lat?: string;
		/** Longitude coordinate */
		lng?: string;
		/** Lead status */
		status?: string;
		/** Price associated with this lead */
		lead_price?: number;
		/** Date lead was created (format: YYYYMMDDHHmmss ) */
		date_added?: string;
		/** Name of the form used to submit this lead */
		formname?: string;
		/** URL of the page where lead was submitted */
		url_from?: string;
		/** Type of contact/inquiry */
		CONTACT_TYPE?: string;
		/** IP address of the submitter */
		origin_ip?: string;
		/** Source of the lead flow */
		flow_source?: string;
		/** 1 to allow additional replies, 0 otherwise */
		additional_replies?: string;
		/** Flag indicating additional lead information is available */
		lead_more?: number;
		/** Southwest boundary latitude (geocoded bounding box) */
		swlat?: string;
		/** Southwest boundary longitude (geocoded bounding box) */
		swlng?: string;
		/** Northeast boundary latitude (geocoded bounding box) */
		nelat?: string;
		/** Northeast boundary longitude (geocoded bounding box) */
		nelng?: string;
		/** Geocode precision level (e.g. ROOFTOP , APPROXIMATE , postal_code ) */
		location_type?: string;
		/** Country short name/code from geocoding (e.g. US ) */
		country_sn?: string;
		/** Administrative level 1 short name from geocoding (e.g. state code CA ) */
		adm_lvl_1_sn?: string;
		/** Lead submission date */
		DATE?: string;
		/** Record of user consent (GDPR/privacy compliance) */
		user_consent?: string;
		/** Last revision timestamp */
		revision_timestamp?: string;
		/** Preferred day for lead contact */
		lead_preferred_day?: string;
		/** Preferred time for lead contact */
		lead_preferred_time?: string;
		/** Sub-sub category ID. Saved only when a valid sub_id is sent in the same request. */
		sub_sub_id?: number;
		/** Location from which lead was submitted */
		lead_submission_location?: string;
		/** Automatic geocode result */
		auto_geocode_result?: string;
		/** Nested lead matches data (included on single-record GET responses) */
		lead_matches?: string;
		/** Category lookup: has profession listing (0 or 1) */
		list_profession?: number;
		/** Category lookup: has sub-service listing (0 or 1) */
		list_services_sub?: number;
		/** Category lookup: has sub-sub-service listing (0 or 1) */
		list_services_sub_sub?: number;
		/** Comma-separated base fields to clear. */
		__clear_fields?: string;
		/** Unique lead ID (primary key, read-only) */
		lead_id: number;
	};
	'memberships.count': {
		/** Column or columns to filter. Pass an array for multiple clauses. */
		property?: string | Array<string>;
		/** Value or values to compare. Supply an array for multiple clauses. */
		property_value?: string | Array<string>;
		/** Comparison operator or operators. */
		property_logic?: string | Array<string>;
		property_connector?: 'AND' | 'OR' | 'and' | 'or';
		since_days?: number;
	};
	'memberships.create': {
		/** Display name for this membership plan required on create */
		subscription_name: string;
		/** Plan category; typically member for paid/free plans required on create */
		subscription_type: string;
		/** Monthly billing price (EG 19.99 ); null if not offered */
		monthly_amount?: number;
		/** Annual billing price; null if not offered */
		yearly_amount?: number;
		/** Profile classification; common values: paid , free , claim required on create */
		profile_type: string;
		/** Not a Membership Plan photo setting. This is an older, single gallery-wide photo cap that is not updated when the plan's photo settings change and does not correspond to any field on the Membership Plan edit screen. It still gates the portfolio gallery upload step, and it is also read by the… */
		photo_limit?: number;
		/** Number of custom style options available to members */
		style_limit?: number;
		/** Maximum number of services/items members can list; 0 for unlimited */
		service_limit?: string;
		/** Whether members can display a website link: 1 yes, 0 no */
		website_link?: number;
		/** Whether members can display social media links: 1 yes, 0 no */
		social_link?: number;
		/** Whether this plan is active and available for signup: 1 active, 0 inactive */
		sub_active?: number;
		/** Price charged per lead delivered to members on this plan; null to disable lead pricing */
		lead_price?: number | null;
		/** Maximum number of service area locations; 0 for unlimited */
		location_limit?: string;
		/** Whether the phone number is displayed on the profile: 1 yes, 0 no */
		show_phone?: number;
		/** Search engine indexing rule for member profiles on this plan */
		index_rule?: number;
		/** Whether outbound links from member profiles use nofollow : 1 yes, 0 no */
		nofollow_links?: number;
		/** Default billing cycle pre-selected at checkout; typically yearly or monthly */
		payment_default?: string;
		/** Label used for this plan in navigation menus; blank uses subscription_name */
		menu_name?: string;
		/** Profile page layout template ID for members on this plan */
		profile_layout?: string;
		/** Whether members on this plan appear in directory search results: 1 yes, 0 no */
		searchable?: number;
		/** Sort order priority in search results; lower numbers appear first */
		search_priority?: number;
		/** Form slug used for the About/bio section of the member profile */
		about_form?: string;
		/** Form slug used for the Listing Details section of the member profile */
		listing_details_form?: string;
		/** Form slug used for the Contact Details section of the member profile */
		contact_details_form?: string;
		/** Maximum number of messages members can receive; 0 for unlimited */
		receive_messages?: number;
		/** Comma-separated location granularity options available to members (EG State,County,City,Zip ) */
		location_settings?: string;
		/** Comma-separated list of post type IDs available to members on this plan */
		data_settings?: string;
		/** Comma-separated list of post type IDs members can read (view) on this plan */
		data_settings_read?: string;
		/** URL path members are redirected to after login (EG /account/home ) */
		login_redirect?: string;
		/** One-time setup or initiation fee charged at signup; null if not applicable */
		initial_amount?: number;
		/** Widget name or ID to render as the page header on member profile pages */
		page_header?: string;
		/** Widget name or ID to render as the page footer on member profile pages */
		page_footer?: string;
		/** Whether ads are displayed on member profile pages: 1 yes, 0 no */
		display_ads?: number;
		/** Badge label displayed in category/search listings for members on this plan */
		category_badge?: string;
		/** Badge label displayed on the member profile page for this plan */
		profile_badge?: string;
		/** Image filename associated with this plan (EG a plan icon or badge graphic) */
		subscription_filename?: string;
		/** Widget name displayed in the sidebar during the signup flow for this plan */
		signup_sidebar?: string;
		/** Widget name displayed in the sidebar on member profile pages */
		profile_sidebar?: string;
		/** Email template slug sent to new members when they sign up for this plan */
		signup_email_template?: string;
		/** Email template slug sent to members when they upgrade to this plan */
		upgrade_email_template?: string;
		/** Widget name or ID displayed as a promotion during signup for this plan */
		signup_promotion_widget?: string;
		/** Timestamp of the last modification to this plan record (auto-managed) */
		revision_timestamp?: string;
		/** Comma-separated list of membership types that can view members on this plan in search results */
		search_membership_permissions?: string;
		/** Comma-separated list of plan IDs members can upgrade to from this plan */
		upgradable_membership?: string;
		/** Whether the specialties/skills section is hidden for members on this plan: 1 hidden, 0 visible */
		hide_specialties?: number;
		/** Whether members on this plan may upload a logo. Enforced on upload alongside show_profile_photo . */
		show_logo_upload?: number;
		/** Whether members on this plan may upload a cover photo. It gates the cover photo upload control in the member account area and the display of the cover photo on the profile. This setting belongs to the Profile Cover Photo add-on: the control only appears on the Membership Plan screen when that… */
		coverPhoto?: number;
		/** Whether the location map is shown on member profiles */
		enable_profile_map?: number;
		/** Whether profile view statistics are available to members */
		profile_statistics?: number;
		/** Placement of the profile connection banner (EG below_profile_photo ) */
		profile_connection_banner_position?: string;
		/** Whether the About tab is shown on the profile */
		show_about_tab?: number;
		/** Whether the Contact Details tab is shown on the profile */
		show_contact_detail?: number;
		/** Whether the Listing Details tab is shown on the profile */
		show_listing_details?: number;
		/** Whether breadcrumb navigation is shown on member pages */
		show_breadcrumbs?: number;
		/** Display order of the About section on the profile */
		about_order?: number;
		/** Display order of the Contact Details section */
		contact_details_order?: number;
		/** Display order of the Listing Details section */
		listing_details_order?: number;
		/** Display order of the location map section */
		location_map_order?: number;
		/** Display order of the member quote section */
		user_quote_order?: number;
		/** Display order of the services and service-areas section */
		list_services_areas_order?: number;
		/** Which profile pages are restricted for this plan */
		membership_restriction?: number;
		/** Maximum number of posts a member on this plan may create, per post type */
		data_settings_limit?: string;
		/** Maximum number of photos per post, per post type, as configured on the Membership Plan edit screen. Only post types built on the Multi-Photo Post template appear here, because they are the only ones that accept multiple photos. The limit is applied by the Photo Albums Limit add-on when a member… */
		data_settings_photo_limit?: string;
		/** Whether the post limit is enforced for that post type. The doubled "t" is in the stored key name. */
		data_post_limitted?: string;
		/** Price charged to a member on this plan to create a post of that type */
		data_price_limit?: string;
		/** Comma-separated list of post type IDs a member on this plan may add to favourites */
		data_favorite_read?: string;
		/** Quarterly billing price */
		quarterly_amount?: number;
		/** Six-monthly billing price */
		semiyearly_amount?: number;
		/** Two-yearly billing price */
		biennially_amount?: number;
		/** Three-yearly billing price */
		triennially_amount?: number;
		/** Whether the monthly price is hidden at checkout */
		hide_monthly_amount?: number;
		/** Whether the quarterly price is hidden at checkout */
		hide_quarterly_amount?: number;
		/** Whether the six-monthly price is hidden at checkout */
		hide_semiyearly_amount?: number;
		/** Whether the yearly price is hidden at checkout */
		hide_yearly_amount?: number;
		/** Whether the two-yearly price is hidden at checkout */
		hide_biennially_amount?: number;
		/** Whether the three-yearly price is hidden at checkout */
		hide_triennially_amount?: number;
		/** Whether the one-time setup fee is hidden at checkout */
		hide_initial_amount?: number;
		/** Custom checkout destination for this plan */
		custom_checkout_url?: string;
		/** Member status immediately after signup. Observed values: active , hold_req_admin , inactive . */
		auto_activate?: string;
		/** Member status after upgrading to this plan. Observed values: keep , hold_req_admin . */
		status_after_upgrade?: string;
		/** Whether new signups to this plan are blocked */
		disallow_signups?: number;
		/** URL path a member lands on after signing up (EG /account/home ) */
		signup_redirect?: string;
		/** Form slug used for the signup flow on this plan (EG signup_free ) */
		signup_form?: string;
		/** Whether the site admin is emailed on signup */
		signup_email_admin?: number;
		/** Whether the site admin is emailed on upgrade */
		upgrade_email_admin?: number;
		/** Whether the order summary is shown during signup */
		show_order_summary_signup?: number;
		/** Whether the order summary is shown during upgrade */
		show_order_summary_upgrade?: number;
		/** Promo code field placement during signup (EG left ) */
		show_promo_code_signup?: string;
		/** Promo code field placement during upgrade */
		show_promo_code_upgrade?: string;
		/** Whether a free trial is offered on this plan */
		enable_free_trial?: number;
		/** Free trial variant (EG free_trial_option_no_cc for no card required) */
		enable_free_trial_options?: string;
		/** Free trial length in days */
		enable_free_trial_period?: number;
		/** Destination of the claim-listing join link (EG /join ) */
		claim_link_join_page?: string;
		/** Listing classification for this plan (EG Individual ) */
		listing_type?: string;
		/** Whether the Facebook login button is shown */
		show_fb_login_btn?: number;
		/** Whether the Google login button is shown */
		show_google_login_btn?: number;
		/** Widget name holding conversion tracking markup fired on signup */
		conversion_tracking_code?: string;
		/** Whether the verification feature is promoted to members on this plan */
		promote_feature_verify?: number;
		/** Whether the getting-started steps are shown on the member dashboard */
		show_dashboard_steps?: number;
		/** Whether the profile completion progress bar is shown */
		show_dashboard_progress_bar?: number;
		/** Whether the Manage Listing panel is shown */
		show_dashboard_manage_listing?: number;
		/** Whether the Account Details panel is shown */
		show_dashboard_account_details?: number;
		/** Whether the profile QR code is shown */
		show_dashboard_qr_code?: number;
		/** Whether the member badge is shown */
		show_dashboard_member_badge?: number;
		/** Whether transaction history is shown */
		show_dashboard_transaction_history?: number;
		/** Whether the Add Content control is shown */
		show_add_content?: number;
		/** Whether the business toolkit is shown */
		show_business_toolkit?: number;
		/** Whether the sub-accounts tab is shown */
		show_subaccounts_tab?: number;
		/** Whether parent accounts are hidden from sub-account holders */
		hide_parent_accounts?: number;
		/** Whether members may delete their own sub-accounts */
		delete_sub_accounts?: number;
		/** Whether billing links are hidden from the dashboard */
		hide_billing_links?: number;
		/** Whether dashboard notifications are hidden */
		hide_notifications?: number;
		/** Whether ads are displayed on the member dashboard */
		display_ads_dashboard?: number;
		/** Widget rendered at the top of the member dashboard */
		user_dashboard_header_widget?: string;
		/** Widget rendered at the bottom of the member dashboard */
		user_dashboard_footer_widget?: string;
		/** Raw HTML rendered in the dashboard header for this plan */
		membership_dashboard_header_content?: string;
		/** Whether members on this plan can receive reviews */
		reviews_enabled?: number;
		/** Whether members may accept or delete reviews on their profile */
		accept_delete_reviews?: number;
		/** Whether review accept/delete is restricted to the site admin */
		admin_accept_delete_reviews?: number;
		/** Whether the detailed rating options are hidden on the review form */
		hide_reviews_rating_options?: number;
		/** Whether members may reply to visitor reviews */
		reply_visitor_review?: number;
		/** Whether images may be attached to reviews */
		allow_review_images?: number;
		/** Whether direct messaging is enabled for this plan */
		enable_direct_messages?: number;
		/** Whether members may send chat messages */
		enable_sending_chat_messages?: number;
		/** Whether members may receive chat messages */
		enable_receiving_chat_messages?: number;
		/** Internal marker recording that chat permissions were migrated to the two fields above */
		chat_perms_migrated?: number;
		/** Whether click-to-call is enabled. Note the capital C in the stored key name. */
		enable_click_Call?: number;
		/** Whether the post feed is enabled for this plan */
		enable_post_feed?: number;
		/** Whether the favourite button is shown on profiles */
		fav_button?: number;
		/** Whether the credits system is enabled for this plan */
		enable_credits?: number;
		/** Credits granted on signup */
		enable_credits_signup?: number;
		/** Credits granted on upgrade */
		enable_credits_upgrade?: number;
		/** Whether referral credits are enabled */
		enable_credits_referrals?: number;
		/** Credits granted per successful referral */
		enable_credits_referrals_amount?: number;
		/** Referral credit balance setting for this plan */
		referral_credits?: number;
		/** AI writing assistant availability for members on this plan */
		enable_chatgpt?: number;
		/** Whether free stock image search is available */
		free_stock_images?: number;
		/** Comma-separated stock image libraries enabled (EG pexel,pixabay,giphy,unsplash, ). A trailing comma is normal. */
		stock_libraries?: string;
	};
	'memberships.delete': {
		/** Unique plan ID (primary key, read-only) */
		subscription_id: number;
	};
	'memberships.get': {
		id: number;
	};
	'memberships.list': {
		/** Records per page. Defaults to 25. */
		limit?: number;
		/** The next_page or prev_page cursor returned by the API. */
		page?: string;
		/** Column or columns to filter. Pass an array for multiple clauses. */
		property?: string | Array<string>;
		/** Value or values to compare. Supply an array for multiple clauses. */
		property_value?: string | Array<string>;
		/** Comparison operator or operators. */
		property_logic?: string | Array<string>;
		property_connector?: 'AND' | 'OR' | 'and' | 'or';
		since_days?: number;
		/** Comma-separated sort columns. */
		order_column?: string;
		/** Sort direction or comma-separated directions. */
		order_type?: string;
		/** Random sort seed. */
		seed?: number;
		/** AND or OR for each filter clause, or a legacy comparison operator. */
		property_operator?: BrilliantdirectoriesPropertyOperator;
		/** Column or comma-separated columns to aggregate. */
		group_by?: string;
	};
	'memberships.listFields': Record<string, never>;
	'memberships.update': {
		/** Display name for this membership plan required on create */
		subscription_name?: string;
		/** Plan category; typically member for paid/free plans required on create */
		subscription_type?: string;
		/** Monthly billing price (EG 19.99 ); null if not offered */
		monthly_amount?: number;
		/** Annual billing price; null if not offered */
		yearly_amount?: number;
		/** Profile classification; common values: paid , free , claim required on create */
		profile_type?: string;
		/** Not a Membership Plan photo setting. This is an older, single gallery-wide photo cap that is not updated when the plan's photo settings change and does not correspond to any field on the Membership Plan edit screen. It still gates the portfolio gallery upload step, and it is also read by the… */
		photo_limit?: number;
		/** Number of custom style options available to members */
		style_limit?: number;
		/** Maximum number of services/items members can list; 0 for unlimited */
		service_limit?: string;
		/** Whether members can display a website link: 1 yes, 0 no */
		website_link?: number;
		/** Whether members can display social media links: 1 yes, 0 no */
		social_link?: number;
		/** Whether this plan is active and available for signup: 1 active, 0 inactive */
		sub_active?: number;
		/** Price charged per lead delivered to members on this plan. */
		lead_price?: number;
		/** Maximum number of service area locations; 0 for unlimited */
		location_limit?: string;
		/** Whether the phone number is displayed on the profile: 1 yes, 0 no */
		show_phone?: number;
		/** Search engine indexing rule for member profiles on this plan */
		index_rule?: number;
		/** Whether outbound links from member profiles use nofollow : 1 yes, 0 no */
		nofollow_links?: number;
		/** Default billing cycle pre-selected at checkout; typically yearly or monthly */
		payment_default?: string;
		/** Label used for this plan in navigation menus; blank uses subscription_name */
		menu_name?: string;
		/** Profile page layout template ID for members on this plan */
		profile_layout?: string;
		/** Whether members on this plan appear in directory search results: 1 yes, 0 no */
		searchable?: number;
		/** Sort order priority in search results; lower numbers appear first */
		search_priority?: number;
		/** Form slug used for the About/bio section of the member profile */
		about_form?: string;
		/** Form slug used for the Listing Details section of the member profile */
		listing_details_form?: string;
		/** Form slug used for the Contact Details section of the member profile */
		contact_details_form?: string;
		/** Maximum number of messages members can receive; 0 for unlimited */
		receive_messages?: number;
		/** Comma-separated location granularity options available to members (EG State,County,City,Zip ) */
		location_settings?: string;
		/** Comma-separated list of post type IDs available to members on this plan */
		data_settings?: string;
		/** Comma-separated list of post type IDs members can read (view) on this plan */
		data_settings_read?: string;
		/** URL path members are redirected to after login (EG /account/home ) */
		login_redirect?: string;
		/** One-time setup or initiation fee charged at signup; null if not applicable */
		initial_amount?: number;
		/** Widget name or ID to render as the page header on member profile pages */
		page_header?: string;
		/** Widget name or ID to render as the page footer on member profile pages */
		page_footer?: string;
		/** Whether ads are displayed on member profile pages: 1 yes, 0 no */
		display_ads?: number;
		/** Badge label displayed in category/search listings for members on this plan */
		category_badge?: string;
		/** Badge label displayed on the member profile page for this plan */
		profile_badge?: string;
		/** Image filename associated with this plan (EG a plan icon or badge graphic) */
		subscription_filename?: string;
		/** Widget name displayed in the sidebar during the signup flow for this plan */
		signup_sidebar?: string;
		/** Widget name displayed in the sidebar on member profile pages */
		profile_sidebar?: string;
		/** Email template slug sent to new members when they sign up for this plan */
		signup_email_template?: string;
		/** Email template slug sent to members when they upgrade to this plan */
		upgrade_email_template?: string;
		/** Widget name or ID displayed as a promotion during signup for this plan */
		signup_promotion_widget?: string;
		/** Timestamp of the last modification to this plan record (auto-managed) */
		revision_timestamp?: string;
		/** Comma-separated list of membership types that can view members on this plan in search results */
		search_membership_permissions?: string;
		/** Comma-separated list of plan IDs members can upgrade to from this plan */
		upgradable_membership?: string;
		/** Whether the specialties/skills section is hidden for members on this plan: 1 hidden, 0 visible */
		hide_specialties?: number;
		/** Whether members on this plan may upload a logo. Enforced on upload alongside show_profile_photo . */
		show_logo_upload?: number;
		/** Whether members on this plan may upload a cover photo. It gates the cover photo upload control in the member account area and the display of the cover photo on the profile. This setting belongs to the Profile Cover Photo add-on: the control only appears on the Membership Plan screen when that… */
		coverPhoto?: number;
		/** Whether the location map is shown on member profiles */
		enable_profile_map?: number;
		/** Whether profile view statistics are available to members */
		profile_statistics?: number;
		/** Placement of the profile connection banner (EG below_profile_photo ) */
		profile_connection_banner_position?: string;
		/** Whether the About tab is shown on the profile */
		show_about_tab?: number;
		/** Whether the Contact Details tab is shown on the profile */
		show_contact_detail?: number;
		/** Whether the Listing Details tab is shown on the profile */
		show_listing_details?: number;
		/** Whether breadcrumb navigation is shown on member pages */
		show_breadcrumbs?: number;
		/** Display order of the About section on the profile */
		about_order?: number;
		/** Display order of the Contact Details section */
		contact_details_order?: number;
		/** Display order of the Listing Details section */
		listing_details_order?: number;
		/** Display order of the location map section */
		location_map_order?: number;
		/** Display order of the member quote section */
		user_quote_order?: number;
		/** Display order of the services and service-areas section */
		list_services_areas_order?: number;
		/** Which profile pages are restricted for this plan */
		membership_restriction?: number;
		/** Maximum number of posts a member on this plan may create, per post type */
		data_settings_limit?: string;
		/** Maximum number of photos per post, per post type, as configured on the Membership Plan edit screen. Only post types built on the Multi-Photo Post template appear here, because they are the only ones that accept multiple photos. The limit is applied by the Photo Albums Limit add-on when a member… */
		data_settings_photo_limit?: string;
		/** Whether the post limit is enforced for that post type. The doubled "t" is in the stored key name. */
		data_post_limitted?: string;
		/** Price charged to a member on this plan to create a post of that type */
		data_price_limit?: string;
		/** Comma-separated list of post type IDs a member on this plan may add to favourites */
		data_favorite_read?: string;
		/** Quarterly billing price */
		quarterly_amount?: number;
		/** Six-monthly billing price */
		semiyearly_amount?: number;
		/** Two-yearly billing price */
		biennially_amount?: number;
		/** Three-yearly billing price */
		triennially_amount?: number;
		/** Whether the monthly price is hidden at checkout */
		hide_monthly_amount?: number;
		/** Whether the quarterly price is hidden at checkout */
		hide_quarterly_amount?: number;
		/** Whether the six-monthly price is hidden at checkout */
		hide_semiyearly_amount?: number;
		/** Whether the yearly price is hidden at checkout */
		hide_yearly_amount?: number;
		/** Whether the two-yearly price is hidden at checkout */
		hide_biennially_amount?: number;
		/** Whether the three-yearly price is hidden at checkout */
		hide_triennially_amount?: number;
		/** Whether the one-time setup fee is hidden at checkout */
		hide_initial_amount?: number;
		/** Custom checkout destination for this plan */
		custom_checkout_url?: string;
		/** Member status immediately after signup. Observed values: active , hold_req_admin , inactive . */
		auto_activate?: string;
		/** Member status after upgrading to this plan. Observed values: keep , hold_req_admin . */
		status_after_upgrade?: string;
		/** Whether new signups to this plan are blocked */
		disallow_signups?: number;
		/** URL path a member lands on after signing up (EG /account/home ) */
		signup_redirect?: string;
		/** Form slug used for the signup flow on this plan (EG signup_free ) */
		signup_form?: string;
		/** Whether the site admin is emailed on signup */
		signup_email_admin?: number;
		/** Whether the site admin is emailed on upgrade */
		upgrade_email_admin?: number;
		/** Whether the order summary is shown during signup */
		show_order_summary_signup?: number;
		/** Whether the order summary is shown during upgrade */
		show_order_summary_upgrade?: number;
		/** Promo code field placement during signup (EG left ) */
		show_promo_code_signup?: string;
		/** Promo code field placement during upgrade */
		show_promo_code_upgrade?: string;
		/** Whether a free trial is offered on this plan */
		enable_free_trial?: number;
		/** Free trial variant (EG free_trial_option_no_cc for no card required) */
		enable_free_trial_options?: string;
		/** Free trial length in days */
		enable_free_trial_period?: number;
		/** Destination of the claim-listing join link (EG /join ) */
		claim_link_join_page?: string;
		/** Listing classification for this plan (EG Individual ) */
		listing_type?: string;
		/** Whether the Facebook login button is shown */
		show_fb_login_btn?: number;
		/** Whether the Google login button is shown */
		show_google_login_btn?: number;
		/** Widget name holding conversion tracking markup fired on signup */
		conversion_tracking_code?: string;
		/** Whether the verification feature is promoted to members on this plan */
		promote_feature_verify?: number;
		/** Whether the getting-started steps are shown on the member dashboard */
		show_dashboard_steps?: number;
		/** Whether the profile completion progress bar is shown */
		show_dashboard_progress_bar?: number;
		/** Whether the Manage Listing panel is shown */
		show_dashboard_manage_listing?: number;
		/** Whether the Account Details panel is shown */
		show_dashboard_account_details?: number;
		/** Whether the profile QR code is shown */
		show_dashboard_qr_code?: number;
		/** Whether the member badge is shown */
		show_dashboard_member_badge?: number;
		/** Whether transaction history is shown */
		show_dashboard_transaction_history?: number;
		/** Whether the Add Content control is shown */
		show_add_content?: number;
		/** Whether the business toolkit is shown */
		show_business_toolkit?: number;
		/** Whether the sub-accounts tab is shown */
		show_subaccounts_tab?: number;
		/** Whether parent accounts are hidden from sub-account holders */
		hide_parent_accounts?: number;
		/** Whether members may delete their own sub-accounts */
		delete_sub_accounts?: number;
		/** Whether billing links are hidden from the dashboard */
		hide_billing_links?: number;
		/** Whether dashboard notifications are hidden */
		hide_notifications?: number;
		/** Whether ads are displayed on the member dashboard */
		display_ads_dashboard?: number;
		/** Widget rendered at the top of the member dashboard */
		user_dashboard_header_widget?: string;
		/** Widget rendered at the bottom of the member dashboard */
		user_dashboard_footer_widget?: string;
		/** Raw HTML rendered in the dashboard header for this plan */
		membership_dashboard_header_content?: string;
		/** Whether members on this plan can receive reviews */
		reviews_enabled?: number;
		/** Whether members may accept or delete reviews on their profile */
		accept_delete_reviews?: number;
		/** Whether review accept/delete is restricted to the site admin */
		admin_accept_delete_reviews?: number;
		/** Whether the detailed rating options are hidden on the review form */
		hide_reviews_rating_options?: number;
		/** Whether members may reply to visitor reviews */
		reply_visitor_review?: number;
		/** Whether images may be attached to reviews */
		allow_review_images?: number;
		/** Whether direct messaging is enabled for this plan */
		enable_direct_messages?: number;
		/** Whether members may send chat messages */
		enable_sending_chat_messages?: number;
		/** Whether members may receive chat messages */
		enable_receiving_chat_messages?: number;
		/** Internal marker recording that chat permissions were migrated to the two fields above */
		chat_perms_migrated?: number;
		/** Whether click-to-call is enabled. Note the capital C in the stored key name. */
		enable_click_Call?: number;
		/** Whether the post feed is enabled for this plan */
		enable_post_feed?: number;
		/** Whether the favourite button is shown on profiles */
		fav_button?: number;
		/** Whether the credits system is enabled for this plan */
		enable_credits?: number;
		/** Credits granted on signup */
		enable_credits_signup?: number;
		/** Credits granted on upgrade */
		enable_credits_upgrade?: number;
		/** Whether referral credits are enabled */
		enable_credits_referrals?: number;
		/** Credits granted per successful referral */
		enable_credits_referrals_amount?: number;
		/** Referral credit balance setting for this plan */
		referral_credits?: number;
		/** AI writing assistant availability for members on this plan */
		enable_chatgpt?: number;
		/** Whether free stock image search is available */
		free_stock_images?: number;
		/** Comma-separated stock image libraries enabled (EG pexel,pixabay,giphy,unsplash, ). A trailing comma is normal. */
		stock_libraries?: string;
		/** Comma-separated base fields to clear. */
		__clear_fields?: string;
		/** Unique plan ID (primary key, read-only) */
		subscription_id: number;
		/** Whether members on this plan may upload a profile photo. This is the flag the platform actually enforces on upload, and it supersedes the legacy profile_photo column. */
		show_profile_photo?: number;
	};
	'messages.count': {
		/** Column or columns to filter. Pass an array for multiple clauses. */
		property?: string | Array<string>;
		/** Value or values to compare. Supply an array for multiple clauses. */
		property_value?: string | Array<string>;
		/** Comparison operator or operators. */
		property_logic?: string | Array<string>;
		property_connector?: 'AND' | 'OR' | 'and' | 'or';
		since_days?: number;
	};
	'messages.create': {
		/** ID of the member associated with this message */
		user_id: number;
		/** Display name of the message sender */
		name?: string;
		/** Message subject line */
		subject?: string;
		/** Date the message was sent (format: YYYYMMDDHHmmss ) */
		date?: string;
		/** Full message body content */
		body?: string;
		/** Read status: 1 unread, 0 read */
		status?: number;
		/** Message type identifier (EG contact , inquiry ) */
		type?: string;
		/** Associated lead ID ( 0 if not linked to a lead) */
		lead_id?: number;
		/** Recipient type: member or admin */
		recipient?: string;
		/** ID of parent message for threaded replies ( 0 for top-level) */
		parent_id?: number;
	};
	'messages.delete': {
		/** Unique message ID (primary key, read-only) */
		id: number;
	};
	'messages.get': {
		id: number;
	};
	'messages.list': {
		/** Records per page. Defaults to 25. */
		limit?: number;
		/** The next_page or prev_page cursor returned by the API. */
		page?: string;
		/** Column or columns to filter. Pass an array for multiple clauses. */
		property?: string | Array<string>;
		/** Value or values to compare. Supply an array for multiple clauses. */
		property_value?: string | Array<string>;
		/** Comparison operator or operators. */
		property_logic?: string | Array<string>;
		property_connector?: 'AND' | 'OR' | 'and' | 'or';
		since_days?: number;
		/** Comma-separated sort columns. */
		order_column?: string;
		/** Sort direction or comma-separated directions. */
		order_type?: string;
		/** Random sort seed. */
		seed?: number;
		/** AND or OR for each filter clause, or a legacy comparison operator. */
		property_operator?: BrilliantdirectoriesPropertyOperator;
		/** Column or comma-separated columns to aggregate. */
		group_by?: string;
	};
	'messages.listFields': Record<string, never>;
	'messages.update': {
		/** ID of the member associated with this message */
		user_id?: number;
		/** Display name of the message sender */
		name?: string;
		/** Message subject line */
		subject?: string;
		/** Date the message was sent (format: YYYYMMDDHHmmss ) */
		date?: string;
		/** Full message body content */
		body?: string;
		/** Read status: 1 unread, 0 read */
		status?: number;
		/** Message type identifier (EG contact , inquiry ) */
		type?: string;
		/** Associated lead ID ( 0 if not linked to a lead) */
		lead_id?: number;
		/** Recipient type: member or admin */
		recipient?: string;
		/** ID of parent message for threaded replies ( 0 for top-level) */
		parent_id?: number;
		/** Comma-separated base fields to clear. */
		__clear_fields?: string;
		/** Unique message ID (primary key, read-only) */
		id: number;
	};
	'photos.count': {
		/** Column or columns to filter. Pass an array for multiple clauses. */
		property?: string | Array<string>;
		/** Value or values to compare. Supply an array for multiple clauses. */
		property_value?: string | Array<string>;
		/** Comparison operator or operators. */
		property_logic?: string | Array<string>;
		property_connector?: 'AND' | 'OR' | 'and' | 'or';
		since_days?: number;
	};
	'photos.create': {
		/** ID of the member who owns this photo required on create */
		user_id: number;
		/** Album group this photo belongs to required on create */
		group_id: number;
		/** Photo filename on the server */
		file?: string;
		/** Thumbnail image filename */
		thumbnail?: string;
		/** Photo title or caption */
		title?: string;
		/** Photo description */
		desc?: string;
		/** Keywords or tags for the photo */
		keywords?: string;
		/** 0 =Hidden, 1 =Active */
		status?: number;
		/** Display order within the album */
		order?: number;
		/** 1 if this is the album's cover photo */
		group_cover?: number;
		/** 1 if this is used as the profile cover photo */
		profile_cover?: number;
		/** URL associated with this photo */
		link?: string;
		/** Price (for product photo types) */
		price?: number;
		/** Product category (for product photo types) */
		product_category?: string;
		/** Manufacturer name (for product photo types) */
		manufacturer?: string;
		/** Product availability */
		availability?: string;
		/** Product condition (New, Used, etc.) */
		condition?: string;
		/** Date photo was uploaded (format: YYYYMMDDHHmmss ) */
		photo_date_added?: string;
		/** Date photo was last updated */
		photo_date_updated?: string;
		/** URL-friendly photo slug */
		photo_filename?: string;
		/** Original URL for imported images */
		original_image_url?: string;
		/** Last modified timestamp (auto-updated) */
		revision_timestamp?: string;
		/** Room or sub-group ID for organizing photos */
		room_id?: number;
		/** Matte/border display flag */
		matt?: number;
		/** Facebook photo ID (for imported Facebook photos) */
		facebook_photo_id?: string;
		/** Original filename before processing */
		orgfile?: string;
		/** Reason the photo was deactivated */
		reason_inactive?: string;
		/** Inventory or reference ID */
		inv_id?: string;
		/** Product type classification (for product photo types) */
		product_type?: string;
		/** Custom field data stored as serialized or JSON content */
		additional_fields?: string;
		/** Data type classification ID */
		data_type?: number;
		/** Related data category (post type) ID */
		data_id?: number;
		/** Image import status: 0 =not imported, 1 =imported, 2 =failed */
		image_imported?: string;
	};
	'photos.delete': {
		/** Unique photo ID (primary key, read-only) */
		photo_id: number;
	};
	'photos.get': {
		id: number;
	};
	'photos.list': {
		/** Records per page. Defaults to 25. */
		limit?: number;
		/** The next_page or prev_page cursor returned by the API. */
		page?: string;
		/** Column or columns to filter. Pass an array for multiple clauses. */
		property?: string | Array<string>;
		/** Value or values to compare. Supply an array for multiple clauses. */
		property_value?: string | Array<string>;
		/** Comparison operator or operators. */
		property_logic?: string | Array<string>;
		property_connector?: 'AND' | 'OR' | 'and' | 'or';
		since_days?: number;
		/** Comma-separated sort columns. */
		order_column?: string;
		/** Sort direction or comma-separated directions. */
		order_type?: string;
		/** Random sort seed. */
		seed?: number;
		/** AND or OR for each filter clause, or a legacy comparison operator. */
		property_operator?: BrilliantdirectoriesPropertyOperator;
		/** Column or comma-separated columns to aggregate. */
		group_by?: string;
	};
	'photos.listFields': Record<string, never>;
	'photos.update': {
		/** ID of the member who owns this photo required on create */
		user_id?: number;
		/** Album group this photo belongs to required on create */
		group_id?: number;
		/** Photo filename on the server */
		file?: string;
		/** Thumbnail image filename */
		thumbnail?: string;
		/** Photo title or caption */
		title?: string;
		/** Photo description */
		desc?: string;
		/** Keywords or tags for the photo */
		keywords?: string;
		/** 0 =Hidden, 1 =Active */
		status?: number;
		/** Display order within the album */
		order?: number;
		/** 1 if this is the album's cover photo */
		group_cover?: number;
		/** 1 if this is used as the profile cover photo */
		profile_cover?: number;
		/** URL associated with this photo */
		link?: string;
		/** Price (for product photo types) */
		price?: number;
		/** Product category (for product photo types) */
		product_category?: string;
		/** Manufacturer name (for product photo types) */
		manufacturer?: string;
		/** Product availability */
		availability?: string;
		/** Product condition (New, Used, etc.) */
		condition?: string;
		/** Date photo was uploaded (format: YYYYMMDDHHmmss ) */
		photo_date_added?: string;
		/** Date photo was last updated */
		photo_date_updated?: string;
		/** URL-friendly photo slug */
		photo_filename?: string;
		/** Original URL for imported images */
		original_image_url?: string;
		/** Last modified timestamp (auto-updated) */
		revision_timestamp?: string;
		/** Room or sub-group ID for organizing photos */
		room_id?: number;
		/** Matte/border display flag */
		matt?: number;
		/** Facebook photo ID (for imported Facebook photos) */
		facebook_photo_id?: string;
		/** Original filename before processing */
		orgfile?: string;
		/** Reason the photo was deactivated */
		reason_inactive?: string;
		/** Inventory or reference ID */
		inv_id?: string;
		/** Product type classification (for product photo types) */
		product_type?: string;
		/** Custom field data stored as serialized or JSON content */
		additional_fields?: string;
		/** Data type classification ID */
		data_type?: number;
		/** Related data category (post type) ID */
		data_id?: number;
		/** Image import status: 0 =not imported, 1 =imported, 2 =failed */
		image_imported?: string;
		/** Comma-separated base fields to clear. */
		__clear_fields?: string;
		/** Unique photo ID (primary key, read-only) */
		photo_id: number;
	};
	'postTypes.count': {
		/** Column or columns to filter. Pass an array for multiple clauses. */
		property?: string | Array<string>;
		/** Value or values to compare. Supply an array for multiple clauses. */
		property_value?: string | Array<string>;
		/** Comparison operator or operators. */
		property_logic?: string | Array<string>;
		property_connector?: 'AND' | 'OR' | 'and' | 'or';
		since_days?: number;
	};
	'postTypes.create': {
		/** Unique system identifier for this post type */
		system_name?: string;
		/** Display name shown on the website required on create */
		data_name: string;
		/** Data type classification */
		data_type?: string;
		/** Name of the form used to create/edit posts of this type */
		form_name?: string;
		/** URL-friendly slug */
		data_filename?: string;
		/** 1 if active, 0 if disabled */
		data_active?: number;
		/** Display order on the website category page */
		display_order?: number;
		/** Display order on member profiles */
		profile_display_order?: number;
		/** Default number of posts shown per page */
		per_page?: number;
		/** Tab label on the category page */
		category_tab?: string;
		/** Tab label on member profiles */
		profile_tab?: string;
		/** H1 heading text for the category page */
		h1?: string;
		/** H2 heading text for the category page */
		h2?: string;
		/** Icon class for this post type */
		icon?: string;
		/** Default post type label applied to new posts */
		post_type?: string;
		/** 1 to always display this post type */
		always_on?: number;
		/** 1 to enable location/distance search for this type */
		distance_search?: number;
		/** Max caption length (characters) in search results */
		caption_length?: number;
		/** Last modified timestamp (auto-updated) */
		revision_timestamp?: string;
		/** Comments section HTML or configuration */
		comments?: string;
		/** Header text for the comments section */
		comments_header?: string;
		/** Custom code for the comments section (e.g. Disqus embed) */
		comments_code?: string;
		/** Custom HTML wrapper for search results */
		search_results_div?: string;
		/** Custom search results template HTML */
		search_results?: string;
		/** Footer content displayed below post listings */
		footer_content?: string;
		/** Layout template for category search results */
		search_results_layout?: string;
		/** Layout template for profile-level results */
		profile_results_layout?: string;
		/** Default post date format or setting */
		post_date?: string;
		/** Sidebar widget name for the category page (default: Default Sidebar ) */
		category_sidebar?: string;
		/** Sidebar widget name for the profile page (default: Default Single Sidebar ) */
		profile_sidebar?: string;
		/** Search module widget used in the sidebar */
		sidebar_search_module?: string;
		/** Default sort order for category page listings */
		category_order_by?: string;
		/** Default sort order for profile page listings */
		profile_order_by?: string;
		/** Custom header HTML for the profile post section */
		profile_header?: string;
		/** Custom footer HTML for the profile post section */
		profile_footer?: string;
		/** Custom SQL clause for category page queries */
		category_sql?: string;
		/** Number of posts shown per page on member profiles (default: 1000) */
		profile_per_page?: number;
		/** Custom header HTML for the category page */
		category_header?: string;
		/** Custom footer HTML for the category page */
		category_footer?: string;
		/** Category group ID for organizing post types */
		category_group?: number;
		/** Software version number for this post type configuration */
		software_version?: number;
		/** Comma-separated category IDs featured for this post type */
		feature_categories?: string;
		/** Whether this post type has event features enabled */
		is_event_feature?: number;
		/** Flag for search priority behavior */
		search_priority_flag?: number;
		/** Feature type classification for this post type */
		type_of_feature?: string;
		/** Whether to enable a price slider filter in search */
		enable_price_slider?: number;
		/** Whether posts of this type represent digital products */
		is_digital_product?: number;
		/** Whether to show a map on the detail page */
		enable_map?: number;
		/** Whether to show a map on search results pages */
		enable_search_results_map?: number;
		/** Whether to include this post type in global search results */
		enable_global_search_results_post_setting?: number;
		/** Keyword search filter configuration */
		keyword_search_filter?: string;
		/** Whether lazy loading is enabled for search results */
		enableLazyLoad?: number;
		/** Whether posts require admin approval before publishing */
		post_approval?: number;
		/** Whether video support is enabled in photo galleries */
		photo_gallery_videos?: number;
		/** Whether to show a photo slider in search results */
		search_results_photo_slider?: number;
		/** Default view mode for search results (EG grid, list) */
		search_results_start_view?: string;
		/** Whether to prevent duplicate content submissions */
		delete_same_content?: number;
		/** Whether the recurring events addon is enabled for this type */
		enable_recurring_events_addon?: number;
		/** Sidebar position on mobile devices */
		sidebar_position_mobile?: string;
		/** Whether to allow external links in posts */
		allow_post_links?: number;
		/** Whether to show post expiration dates */
		show_expire_post?: number;
		/** Email template for admin review notifications */
		review_admin_notification_email?: string;
		/** Email template for member review notifications */
		review_member_notification_email?: string;
		/** Email template for review submitter notifications */
		review_submitter_notification_email?: string;
		/** Email template sent to submitter when review is approved */
		review_approved_submitter_notification_email?: string;
		/** Email template for pending review member notifications */
		review_member_pending_notification_email?: string;
		/** Whether to ignore search priority on category pages */
		category_ignore_search_priority?: number;
		/** Comment settings configuration for this post type */
		post_comment_settings?: string;
		/** Cache system setting for this post type */
		post_type_cache_system?: number;
		/** Webhook execution status flag */
		webhook_run_status?: number;
		/** Number of referral credits awarded for this post type */
		referral_credits?: number;
	};
	'postTypes.delete': {
		/** Unique post type ID (primary key, read-only) */
		data_id: number;
	};
	'postTypes.get': {
		id: number;
	};
	'postTypes.list': {
		/** Records per page. Defaults to 25. */
		limit?: number;
		/** The next_page or prev_page cursor returned by the API. */
		page?: string;
		/** Column or columns to filter. Pass an array for multiple clauses. */
		property?: string | Array<string>;
		/** Value or values to compare. Supply an array for multiple clauses. */
		property_value?: string | Array<string>;
		/** Comparison operator or operators. */
		property_logic?: string | Array<string>;
		property_connector?: 'AND' | 'OR' | 'and' | 'or';
		since_days?: number;
		/** Comma-separated sort columns. */
		order_column?: string;
		/** Sort direction or comma-separated directions. */
		order_type?: string;
		/** Random sort seed. */
		seed?: number;
		/** AND or OR for each filter clause, or a legacy comparison operator. */
		property_operator?: BrilliantdirectoriesPropertyOperator;
		/** Column or comma-separated columns to aggregate. */
		group_by?: string;
	};
	'postTypes.listCustomFields': {
		/** Unique post type ID (primary key, read-only) */
		data_id: number;
	};
	'postTypes.listFields': Record<string, never>;
	'postTypes.update': {
		/** Unique system identifier for this post type */
		system_name?: string;
		/** Display name shown on the website required on create */
		data_name?: string;
		/** Data type classification */
		data_type?: string;
		/** Name of the form used to create/edit posts of this type */
		form_name?: string;
		/** URL-friendly slug */
		data_filename?: string;
		/** 1 if active, 0 if disabled */
		data_active?: number;
		/** Display order on the website category page */
		display_order?: number;
		/** Display order on member profiles */
		profile_display_order?: number;
		/** Default number of posts shown per page */
		per_page?: number;
		/** Tab label on the category page */
		category_tab?: string;
		/** Tab label on member profiles */
		profile_tab?: string;
		/** H1 heading text for the category page */
		h1?: string;
		/** H2 heading text for the category page */
		h2?: string;
		/** Icon class for this post type */
		icon?: string;
		/** Default post type label applied to new posts */
		post_type?: string;
		/** 1 to always display this post type */
		always_on?: number;
		/** 1 to enable location/distance search for this type */
		distance_search?: number;
		/** Max caption length (characters) in search results */
		caption_length?: number;
		/** Last modified timestamp (auto-updated) */
		revision_timestamp?: string;
		/** Comments section HTML or configuration */
		comments?: string;
		/** Header text for the comments section */
		comments_header?: string;
		/** Custom code for the comments section (e.g. Disqus embed) */
		comments_code?: string;
		/** Custom HTML wrapper for search results */
		search_results_div?: string;
		/** Custom search results template HTML */
		search_results?: string;
		/** Footer content displayed below post listings */
		footer_content?: string;
		/** Layout template for category search results */
		search_results_layout?: string;
		/** Layout template for profile-level results */
		profile_results_layout?: string;
		/** Default post date format or setting */
		post_date?: string;
		/** Sidebar widget name for the category page (default: Default Sidebar ) */
		category_sidebar?: string;
		/** Sidebar widget name for the profile page (default: Default Single Sidebar ) */
		profile_sidebar?: string;
		/** Search module widget used in the sidebar */
		sidebar_search_module?: string;
		/** Default sort order for category page listings */
		category_order_by?: string;
		/** Default sort order for profile page listings */
		profile_order_by?: string;
		/** Custom header HTML for the profile post section */
		profile_header?: string;
		/** Custom footer HTML for the profile post section */
		profile_footer?: string;
		/** Custom SQL clause for category page queries */
		category_sql?: string;
		/** Number of posts shown per page on member profiles (default: 1000) */
		profile_per_page?: number;
		/** Custom header HTML for the category page */
		category_header?: string;
		/** Custom footer HTML for the category page */
		category_footer?: string;
		/** Category group ID for organizing post types */
		category_group?: number;
		/** Software version number for this post type configuration */
		software_version?: number;
		/** Comma-separated category IDs featured for this post type */
		feature_categories?: string;
		/** Whether this post type has event features enabled */
		is_event_feature?: number;
		/** Flag for search priority behavior */
		search_priority_flag?: number;
		/** Feature type classification for this post type */
		type_of_feature?: string;
		/** Whether to enable a price slider filter in search */
		enable_price_slider?: number;
		/** Whether posts of this type represent digital products */
		is_digital_product?: number;
		/** Whether to show a map on the detail page */
		enable_map?: number;
		/** Whether to show a map on search results pages */
		enable_search_results_map?: number;
		/** Whether to include this post type in global search results */
		enable_global_search_results_post_setting?: number;
		/** Keyword search filter configuration */
		keyword_search_filter?: string;
		/** Whether lazy loading is enabled for search results */
		enableLazyLoad?: number;
		/** Whether posts require admin approval before publishing */
		post_approval?: number;
		/** Whether video support is enabled in photo galleries */
		photo_gallery_videos?: number;
		/** Whether to show a photo slider in search results */
		search_results_photo_slider?: number;
		/** Default view mode for search results (EG grid, list) */
		search_results_start_view?: string;
		/** Whether to prevent duplicate content submissions */
		delete_same_content?: number;
		/** Whether the recurring events addon is enabled for this type */
		enable_recurring_events_addon?: number;
		/** Sidebar position on mobile devices */
		sidebar_position_mobile?: string;
		/** Whether to allow external links in posts */
		allow_post_links?: number;
		/** Whether to show post expiration dates */
		show_expire_post?: number;
		/** Email template for admin review notifications */
		review_admin_notification_email?: string;
		/** Email template for member review notifications */
		review_member_notification_email?: string;
		/** Email template for review submitter notifications */
		review_submitter_notification_email?: string;
		/** Email template sent to submitter when review is approved */
		review_approved_submitter_notification_email?: string;
		/** Email template for pending review member notifications */
		review_member_pending_notification_email?: string;
		/** Whether to ignore search priority on category pages */
		category_ignore_search_priority?: number;
		/** Comment settings configuration for this post type */
		post_comment_settings?: string;
		/** Cache system setting for this post type */
		post_type_cache_system?: number;
		/** Webhook execution status flag */
		webhook_run_status?: number;
		/** Number of referral credits awarded for this post type */
		referral_credits?: number;
		/** Comma-separated base fields to clear. */
		__clear_fields?: string;
		/** Unique post type ID (primary key, read-only) */
		data_id: number;
	};
	'posts.count': {
		/** Column or columns to filter. Pass an array for multiple clauses. */
		property?: string | Array<string>;
		/** Value or values to compare. Supply an array for multiple clauses. */
		property_value?: string | Array<string>;
		/** Comparison operator or operators. */
		property_logic?: string | Array<string>;
		property_connector?: 'AND' | 'OR' | 'and' | 'or';
		since_days?: number;
	};
	'posts.create': {
		/** ID of the member who owns this post required on create */
		user_id: number;
		/** Post type (data category) ID required on create */
		data_id: number;
		/** Post title/headline */
		post_title?: string;
		/** Short caption or excerpt */
		post_caption?: string;
		/** Full post content (HTML allowed) */
		post_content?: string;
		/** Main image filename */
		post_image?: string;
		/** Video URL or embed code */
		post_video?: string;
		/** 0 =Draft, 1 =Published */
		post_status?: number;
		/** 1 if post is featured, 0 otherwise */
		post_featured?: number;
		/** 1 if post is pinned to the top */
		sticky_post?: number;
		/** Category name for this post */
		post_category?: string;
		/** Comma-separated tags */
		post_tags?: string;
		/** Price (for products or services) */
		post_price?: number;
		/** Location or address */
		post_location?: string;
		/** Latitude coordinate */
		lat?: string;
		/** Longitude coordinate */
		lon?: string;
		/** Publication/event date */
		post_date?: string;
		/** Date post goes live (format: YYYYMMDDHHmmss ). When left out on create, it defaults to the current time in the website's time zone (the Website Time Zone setting under Settings » General Settings » Localization), and a supplied value is stored as sent. Responses return it in ISO 8601 with the… */
		post_live_date?: string;
		/** Date post expires */
		post_expire_date?: string;
		/** Author name */
		post_author?: string;
		/** URL-friendly post slug */
		post_filename?: string;
		/** Post type label */
		post_type?: string;
		/** Number of times this post has been viewed/clicked */
		post_clicks?: number;
		/** Job title (for job listing post types) */
		post_job?: string;
		/** Recurring event type: 0 =non-recurring (for event post types) */
		recurring_type?: number;
		/** Last modified timestamp (auto-updated) */
		revision_timestamp?: string;
		/** Number of times this post has been edited */
		revision_count?: number;
		/** Date post was last updated */
		post_updated?: string;
		/** Original source URL (for imported or syndicated posts) */
		post_org_url?: string;
		/** RSS/import feed ID that created this post */
		feed_id?: number;
		/** Blog ID associated with this post */
		blog_id?: number;
		/** 1 if the post image has been saved locally */
		post_image_saved?: number;
		/** Twitter/social post ID or flag for social sharing */
		twitter_post?: number;
		/** Related service category ID */
		service_id?: number;
		/** Custom field data stored as serialized or JSON content */
		additional_fields?: string;
		/** Start date for events or time-bound posts */
		post_start_date?: string;
		/** Data type classification for this post */
		data_type: string;
		/** Country short name/code (e.g. US ) */
		country_sn?: string;
		/** State/province short name/code (e.g. CA ) */
		state_sn?: string;
		/** Additional location name or notes */
		post_venue?: string;
		/** External link field */
		post_url?: string;
		/** Date when sticky post status expires */
		sticky_post_expiration_date?: string;
		/** Image import status: 0 =not imported, 1 =imported, 2 =failed */
		image_imported?: string;
		/** Source URL of the imported image (EG the Unsplash or stock-photo URL). Writable via the API and preserved after auto-import, so integrations can deduplicate against a previously-imported source URL before adding a new post */
		original_image_url?: string;
	};
	'posts.delete': {
		/** Unique post ID (primary key, read-only) */
		post_id: number;
	};
	'posts.get': {
		id: number;
	};
	'posts.list': {
		/** Records per page. Defaults to 25. */
		limit?: number;
		/** The next_page or prev_page cursor returned by the API. */
		page?: string;
		/** Column or columns to filter. Pass an array for multiple clauses. */
		property?: string | Array<string>;
		/** Value or values to compare. Supply an array for multiple clauses. */
		property_value?: string | Array<string>;
		/** Comparison operator or operators. */
		property_logic?: string | Array<string>;
		property_connector?: 'AND' | 'OR' | 'and' | 'or';
		since_days?: number;
		/** Comma-separated sort columns. */
		order_column?: string;
		/** Sort direction or comma-separated directions. */
		order_type?: string;
		/** Random sort seed. */
		seed?: number;
		/** AND or OR for each filter clause, or a legacy comparison operator. */
		property_operator?: BrilliantdirectoriesPropertyOperator;
		/** Column or comma-separated columns to aggregate. */
		group_by?: string;
	};
	'posts.listFields': {
		form_name?: string;
	};
	'posts.search': {
		/** Keyword to search across post data */
		q?: string;
		/** Category to filter by */
		category?: string;
		/** Data category (post type) ID */
		data_id?: number;
		/** Limit results to a specific member */
		user_id?: number;
		/** Page number */
		page?: number;
		/** Results per page */
		limit?: number;
	};
	'posts.update': {
		/** ID of the member who owns this post required on create */
		user_id?: number;
		/** Post type (data category) ID required on create */
		data_id?: number;
		/** Post title/headline */
		post_title?: string;
		/** Short caption or excerpt */
		post_caption?: string;
		/** Full post content (HTML allowed) */
		post_content?: string;
		/** Main image filename */
		post_image?: string;
		/** Video URL or embed code */
		post_video?: string;
		/** 0 =Draft, 1 =Published */
		post_status?: number;
		/** 1 if post is featured, 0 otherwise */
		post_featured?: number;
		/** 1 if post is pinned to the top */
		sticky_post?: number;
		/** Category name for this post */
		post_category?: string;
		/** Comma-separated tags */
		post_tags?: string;
		/** Price (for products or services) */
		post_price?: number;
		/** Location or address */
		post_location?: string;
		/** Latitude coordinate */
		lat?: string;
		/** Longitude coordinate */
		lon?: string;
		/** Publication/event date */
		post_date?: string;
		/** Date post goes live (format: YYYYMMDDHHmmss ). When left out on create, it defaults to the current time in the website's time zone (the Website Time Zone setting under Settings » General Settings » Localization), and a supplied value is stored as sent. Responses return it in ISO 8601 with the… */
		post_live_date?: string;
		/** Date post expires */
		post_expire_date?: string;
		/** Author name */
		post_author?: string;
		/** URL-friendly post slug */
		post_filename?: string;
		/** Post type label */
		post_type?: string;
		/** Number of times this post has been viewed/clicked */
		post_clicks?: number;
		/** Job title (for job listing post types) */
		post_job?: string;
		/** Recurring event type: 0 =non-recurring (for event post types) */
		recurring_type?: number;
		/** Last modified timestamp (auto-updated) */
		revision_timestamp?: string;
		/** Number of times this post has been edited */
		revision_count?: number;
		/** Date post was last updated */
		post_updated?: string;
		/** Original source URL (for imported or syndicated posts) */
		post_org_url?: string;
		/** RSS/import feed ID that created this post */
		feed_id?: number;
		/** Blog ID associated with this post */
		blog_id?: number;
		/** 1 if the post image has been saved locally */
		post_image_saved?: number;
		/** Twitter/social post ID or flag for social sharing */
		twitter_post?: number;
		/** Related service category ID */
		service_id?: number;
		/** Custom field data stored as serialized or JSON content */
		additional_fields?: string;
		/** Start date for events or time-bound posts */
		post_start_date?: string;
		/** Data type classification for this post */
		data_type?: string;
		/** Country short name/code (e.g. US ) */
		country_sn?: string;
		/** State/province short name/code (e.g. CA ) */
		state_sn?: string;
		/** Additional location name or notes */
		post_venue?: string;
		/** External link field */
		post_url?: string;
		/** Date when sticky post status expires */
		sticky_post_expiration_date?: string;
		/** Image import status: 0 =not imported, 1 =imported, 2 =failed */
		image_imported?: string;
		/** Source URL of the imported image (EG the Unsplash or stock-photo URL). Writable via the API and preserved after auto-import, so integrations can deduplicate against a previously-imported source URL before adding a new post */
		original_image_url?: string;
		/** Comma-separated base fields to clear. */
		__clear_fields?: string;
		/** Unique post ID (primary key, read-only) */
		post_id: number;
	};
	'reviews.count': {
		/** Column or columns to filter. Pass an array for multiple clauses. */
		property?: string | Array<string>;
		/** Value or values to compare. Supply an array for multiple clauses. */
		property_value?: string | Array<string>;
		/** Comparison operator or operators. */
		property_logic?: string | Array<string>;
		property_connector?: 'AND' | 'OR' | 'and' | 'or';
		since_days?: number;
	};
	'reviews.create': {
		/** ID of the member being reviewed required on create */
		user_id: number;
		/** Review headline */
		review_title?: string;
		/** Full review text */
		review_description?: string;
		/** Name of the reviewer */
		review_name?: string;
		/** Email address of the reviewer */
		review_email?: string;
		/** ZIP code of the reviewer */
		review_zip?: string;
		/** Approval status: 0 =Pending, 1 =Approved, 2 =Rejected */
		review_status?: number;
		/** Description of working relationship with the member */
		review_worked?: string;
		/** ID of the service being reviewed */
		service_id?: number;
		/** Overall rating (1–5) */
		rating_overall?: number;
		/** Service quality rating (1–5) */
		rating_service?: number;
		/** Responsiveness rating (1–5) */
		rating_response?: number;
		/** Expertise rating (1–5) */
		rating_expertise?: number;
		/** Results rating (1–5) */
		rating_results?: number;
		/** Communication rating (1–5) */
		rating_language?: number;
		/** 1 if reviewer recommends this member */
		recommend?: number;
		/** Language the review was written in */
		spoken_language?: string;
		/** Reviewer's gender: male or female */
		gender?: string;
		/** Reviewer's company name */
		review_company?: string;
		/** ID of the logged-in member who wrote the review (if applicable) */
		member_id?: number;
		/** Date review was created (format: YYYYMMDDHHmmss ) */
		review_added?: string;
		/** Date review was approved */
		review_approved?: string;
		/** Date review was last updated */
		review_updated?: string;
		/** IP address of the reviewer */
		ip?: string;
		/** Last modified timestamp (auto-updated) */
		revision_timestamp?: string;
		/** HTTP referrer URL where the review was submitted from */
		httpr?: string;
		/** Name of the form used to submit this review (e.g. member_review ) */
		formname?: string;
		/** Record of user consent (GDPR/privacy compliance) */
		user_consent?: string;
		/** Edit mode flag (set when review is being edited) */
		editmode?: string;
		/** Historical record of consent changes */
		consent_history?: string;
		/** ID of the review this is a reply to (for threaded review responses) */
		replyReviewId?: number;
	};
	'reviews.delete': {
		/** Unique review ID (primary key, read-only) */
		review_id: number;
	};
	'reviews.get': {
		id: number;
	};
	'reviews.list': {
		/** Records per page. Defaults to 25. */
		limit?: number;
		/** The next_page or prev_page cursor returned by the API. */
		page?: string;
		/** Column or columns to filter. Pass an array for multiple clauses. */
		property?: string | Array<string>;
		/** Value or values to compare. Supply an array for multiple clauses. */
		property_value?: string | Array<string>;
		/** Comparison operator or operators. */
		property_logic?: string | Array<string>;
		property_connector?: 'AND' | 'OR' | 'and' | 'or';
		since_days?: number;
		/** Comma-separated sort columns. */
		order_column?: string;
		/** Sort direction or comma-separated directions. */
		order_type?: string;
		/** Random sort seed. */
		seed?: number;
		/** AND or OR for each filter clause, or a legacy comparison operator. */
		property_operator?: BrilliantdirectoriesPropertyOperator;
		/** Column or comma-separated columns to aggregate. */
		group_by?: string;
		'property[]'?: string;
		'property_value[]'?: string;
	};
	'reviews.listFields': Record<string, never>;
	'reviews.search': {
		/** ID of the member being reviewed required on create */
		user_id?: number;
		/** Approval status: 0 =Pending, 1 =Approved, 2 =Rejected */
		review_status?: number;
	};
	'reviews.update': {
		/** ID of the member being reviewed required on create */
		user_id?: number;
		/** Review headline */
		review_title?: string;
		/** Full review text */
		review_description?: string;
		/** Name of the reviewer */
		review_name?: string;
		/** Email address of the reviewer */
		review_email?: string;
		/** ZIP code of the reviewer */
		review_zip?: string;
		/** Approval status: 0 =Pending, 1 =Approved, 2 =Rejected */
		review_status?: number;
		/** Description of working relationship with the member */
		review_worked?: string;
		/** ID of the service being reviewed */
		service_id?: number;
		/** Overall rating (1–5) */
		rating_overall?: number;
		/** Service quality rating (1–5) */
		rating_service?: number;
		/** Responsiveness rating (1–5) */
		rating_response?: number;
		/** Expertise rating (1–5) */
		rating_expertise?: number;
		/** Results rating (1–5) */
		rating_results?: number;
		/** Communication rating (1–5) */
		rating_language?: number;
		/** 1 if reviewer recommends this member */
		recommend?: number;
		/** Language the review was written in */
		spoken_language?: string;
		/** Reviewer's gender: male or female */
		gender?: string;
		/** Reviewer's company name */
		review_company?: string;
		/** ID of the logged-in member who wrote the review (if applicable) */
		member_id?: number;
		/** Date review was created (format: YYYYMMDDHHmmss ) */
		review_added?: string;
		/** Date review was approved */
		review_approved?: string;
		/** Date review was last updated */
		review_updated?: string;
		/** IP address of the reviewer */
		ip?: string;
		/** Last modified timestamp (auto-updated) */
		revision_timestamp?: string;
		/** HTTP referrer URL where the review was submitted from */
		httpr?: string;
		/** Name of the form used to submit this review (e.g. member_review ) */
		formname?: string;
		/** Record of user consent (GDPR/privacy compliance) */
		user_consent?: string;
		/** Edit mode flag (set when review is being edited) */
		editmode?: string;
		/** Historical record of consent changes */
		consent_history?: string;
		/** ID of the review this is a reply to (for threaded review responses) */
		replyReviewId?: number;
		/** Comma-separated base fields to clear. */
		__clear_fields?: string;
		/** Unique review ID (primary key, read-only) */
		review_id: number;
	};
	'site.get': Record<string, never>;
	'unsubscribes.count': {
		/** Column or columns to filter. Pass an array for multiple clauses. */
		property?: string | Array<string>;
		/** Value or values to compare. Supply an array for multiple clauses. */
		property_value?: string | Array<string>;
		/** Comparison operator or operators. */
		property_logic?: string | Array<string>;
		property_connector?: 'AND' | 'OR' | 'and' | 'or';
		since_days?: number;
	};
	'unsubscribes.create': {
		/** Email address that has unsubscribed required on create */
		email: string;
		/** Source of unsubscribe: admin , email , or api */
		code?: string;
		/** Type of unsubscribe (e.g. unsubscribe ) */
		type?: string;
		/** Date unsubscribed (format: YYYYMMDDHHmmss ) — auto-set on create */
		date?: string;
		/** 1 for permanent unsubscribe, 0 for standard */
		definitive?: number;
		/** Website ID — auto-set on create */
		website_id?: number;
	};
	'unsubscribes.delete': {
		/** Unique record ID (primary key, read-only) */
		id: number;
	};
	'unsubscribes.get': {
		id: number;
	};
	'unsubscribes.list': {
		/** Records per page. Defaults to 25. */
		limit?: number;
		/** The next_page or prev_page cursor returned by the API. */
		page?: string;
		/** Column or columns to filter. Pass an array for multiple clauses. */
		property?: string | Array<string>;
		/** Value or values to compare. Supply an array for multiple clauses. */
		property_value?: string | Array<string>;
		/** Comparison operator or operators. */
		property_logic?: string | Array<string>;
		property_connector?: 'AND' | 'OR' | 'and' | 'or';
		since_days?: number;
		/** Comma-separated sort columns. */
		order_column?: string;
		/** Sort direction or comma-separated directions. */
		order_type?: string;
		/** Random sort seed. */
		seed?: number;
		/** AND or OR for each filter clause, or a legacy comparison operator. */
		property_operator?: BrilliantdirectoriesPropertyOperator;
		/** Column or comma-separated columns to aggregate. */
		group_by?: string;
	};
	'unsubscribes.listFields': Record<string, never>;
	'unsubscribes.update': {
		/** Email address that has unsubscribed required on create */
		email?: string;
		/** Source of unsubscribe: admin , email , or api */
		code?: string;
		/** Type of unsubscribe (e.g. unsubscribe ) */
		type?: string;
		/** Date unsubscribed (format: YYYYMMDDHHmmss ) — auto-set on create */
		date?: string;
		/** 1 for permanent unsubscribe, 0 for standard */
		definitive?: number;
		/** Website ID — auto-set on create */
		website_id?: number;
		/** Comma-separated base fields to clear. */
		__clear_fields?: string;
		/** Unique record ID (primary key, read-only) */
		id: number;
	};
	'userClicks.count': {
		/** Column or columns to filter. Pass an array for multiple clauses. */
		property?: string | Array<string>;
		/** Value or values to compare. Supply an array for multiple clauses. */
		property_value?: string | Array<string>;
		/** Comparison operator or operators. */
		property_logic?: string | Array<string>;
		property_connector?: 'AND' | 'OR' | 'and' | 'or';
		since_days?: number;
	};
	'userClicks.create': {
		/** ID of the member profile that was clicked */
		user_id: number;
		/** Type of click (e.g. link , phone , email ) */
		click_type?: string;
		/** Name/label of the clicked element */
		click_name?: string;
		/** Page where the click originated (e.g. profile_page , search_results ) */
		click_from?: string;
		/** The link that was clicked. Create and update accept a full web address that includes its scheme (e.g. https://www.example.com ), a mailto: email link, or a tel: or sms: phone link. A phone link may hold only digits, spaces and the characters + ( ) . - , with at least one digit (e.g. tel:+1 (512)… */
		click_url?: string;
		/** Visitor's IP address */
		click_ip?: string;
		/** Click timestamp (format: YYYYMMDDHHmmss ) */
		date_clicked?: string;
		/** Related post ID if click was on a listing or post */
		post_id?: number;
		/** 1 if post_id is a single post; 0 if an album group */
		is_single_post?: number;
	};
	'userClicks.delete': {
		/** Unique click ID (primary key, read-only) */
		click_id: number;
	};
	'userClicks.get': {
		id: number;
	};
	'userClicks.list': {
		/** Records per page. Defaults to 25. */
		limit?: number;
		/** The next_page or prev_page cursor returned by the API. */
		page?: string;
		/** Column or columns to filter. Pass an array for multiple clauses. */
		property?: string | Array<string>;
		/** Value or values to compare. Supply an array for multiple clauses. */
		property_value?: string | Array<string>;
		/** Comparison operator or operators. */
		property_logic?: string | Array<string>;
		property_connector?: 'AND' | 'OR' | 'and' | 'or';
		since_days?: number;
		/** Comma-separated sort columns. */
		order_column?: string;
		/** Sort direction or comma-separated directions. */
		order_type?: string;
		/** Random sort seed. */
		seed?: number;
		/** AND or OR for each filter clause, or a legacy comparison operator. */
		property_operator?: BrilliantdirectoriesPropertyOperator;
		/** Column or comma-separated columns to aggregate. */
		group_by?: string;
	};
	'userClicks.listFields': Record<string, never>;
	'userClicks.update': {
		/** ID of the member profile that was clicked */
		user_id?: number;
		/** Type of click (e.g. link , phone , email ) */
		click_type?: string;
		/** Name/label of the clicked element */
		click_name?: string;
		/** Page where the click originated (e.g. profile_page , search_results ) */
		click_from?: string;
		/** The link that was clicked. Create and update accept a full web address that includes its scheme (e.g. https://www.example.com ), a mailto: email link, or a tel: or sms: phone link. A phone link may hold only digits, spaces and the characters + ( ) . - , with at least one digit (e.g. tel:+1 (512)… */
		click_url?: string;
		/** Visitor's IP address */
		click_ip?: string;
		/** Click timestamp (format: YYYYMMDDHHmmss ) */
		date_clicked?: string;
		/** Related post ID if click was on a listing or post */
		post_id?: number;
		/** 1 if post_id is a single post; 0 if an album group */
		is_single_post?: number;
		/** Comma-separated base fields to clear. */
		__clear_fields?: string;
		/** Unique click ID (primary key, read-only) */
		click_id: number;
	};
	'users.count': {
		/** Column or columns to filter. Pass an array for multiple clauses. */
		property?: string | Array<string>;
		/** Value or values to compare. Supply an array for multiple clauses. */
		property_value?: string | Array<string>;
		/** Comparison operator or operators. */
		property_logic?: string | Array<string>;
		property_connector?: 'AND' | 'OR' | 'and' | 'or';
		since_days?: number;
		/** AND or OR between clauses, or the comparison operator when property_logic is omitted. */
		property_operator?: BrilliantdirectoriesPropertyOperator;
	};
	'users.create': {
		/** User's first name */
		first_name?: string;
		/** User's last name */
		last_name?: string;
		/** Required */
		email: string;
		/** Required */
		password: string;
		/** Required — membership level ID */
		subscription_id: number;
		/** Account status: 1 =Inactive, 2 =Active, 3 =Cancelled, 4 =On Hold, 5 =Past Due */
		active?: number;
		/** Business or company name */
		company?: string;
		/** Phone number */
		phone_number?: string;
		/** Street address line 1 */
		address1?: string;
		/** Street address line 2 */
		address2?: string;
		/** City */
		city?: string;
		/** ZIP or postal code */
		zip_code?: string;
		/** 2-letter state/province code (e.g. CA ) */
		state_code?: string;
		/** Full state/province name (e.g. California ) */
		state_ln?: string;
		/** 2-letter country code (e.g. US ) */
		country_code?: string;
		/** Full country name (e.g. United States ) */
		country_ln?: string;
		/** User's website URL */
		website?: string;
		/** Twitter/X profile URL */
		twitter?: string;
		/** YouTube channel URL */
		youtube?: string;
		/** Facebook profile/page URL */
		facebook?: string;
		/** LinkedIn profile URL */
		linkedin?: string;
		/** Instagram profile URL */
		instagram?: string;
		/** Pinterest profile URL */
		pinterest?: string;
		/** Snapchat handle */
		snapchat?: string;
		/** WhatsApp link: the full URL, for example https://wa.me/15551234567 (a number on its own does not make a working link) */
		whatsapp?: string;
		/** About Me biography (HTML allowed) */
		about_me?: string;
		/** Tagline or quote displayed on profile */
		quote?: string;
		/** Year experience began (e.g. 2015 ) */
		experience?: number;
		/** Professional affiliations */
		affiliation?: string;
		/** Awards and achievements */
		awards?: string;
		/** Professional credentials or certifications */
		credentials?: string;
		/** Job title or position */
		position?: string;
		/** Industry/profession category ID */
		profession_id?: number;
		/** 1 if user is featured, 0 otherwise */
		featured?: number;
		/** 1 if user serves clients nationwide */
		nationwide?: number;
		/** Latitude coordinate */
		lat?: number;
		/** Longitude coordinate */
		lon?: number;
		/** Date user signed up (format: YYYYMMDDHHmmss ) */
		signup_date?: string;
		/** Date/time of last login (format: YYYYMMDDHHmmss ) */
		last_login?: string;
		/** Last modified timestamp (auto-updated) */
		modtime?: string;
		/** URL-friendly profile slug */
		filename?: string;
		/** Parent user ID for sub-accounts */
		parent_id?: number;
		/** 1 if email verified */
		verified?: number;
		/** Blog URL or blog content */
		blog?: string;
		/** Flag to disable geocoding for this user */
		no_geo?: string;
		/** Record of user consent (GDPR/privacy compliance) */
		user_consent?: string;
		/** Custom description displayed in search results */
		search_description?: string;
		/** Session cookie token. Never returned in any API response */
		cookie?: string;
		/** Referral code or signup source (e.g. Manually Added ) */
		ref_code?: string;
		/** Member URL lock. 1 locks the member’s profile URL so the platform never regenerates it automatically; 0 or an empty value leaves it unlocked. This is the Prevent Auto-Update of Member URL checkbox beneath the URL field on the member edit form. The column name is historical and has nothing to do… */
		bitly?: string;
		/** Facebook account ID (for Facebook login integration) */
		facebook_id?: string;
		/** Google account ID (for Google login integration) */
		google_id?: string;
		/** File name of the member's uploaded CV or resume (a File field). See Clearing a Member File Field to delete it */
		cv?: string;
		/** Work experience details */
		work_experience?: string;
		/** Business hours or additional reputation information */
		rep_matters?: string;
		/** Google Maps embed URL or place ID */
		gmap?: string;
		/** Listing type classification. Enum — only supports 2 string values, either: "Individual" or "Company" (exact case). Misclassifying breaks site logic. */
		listing_type?: string;
		/** Set to 1 to add the specified tags, or 0 to remove them */
		member_tag_action?: number;
		/** Comma-separated numeric tag IDs (e.g. 1,2,3 ) to add or remove — use the tag ID, not the tag name. A tag name is silently ignored and the request still returns success . Each tag's ID is shown next to it in the Member Tags section of the admin. */
		member_tags?: string;
		/** add , deduct , or override credits */
		credit_action?: string;
		/** Credit amount for the credit action */
		credit_amount?: number;
		/** remove_all , remove_cover_image , remove_logo_image , or remove_profile_image . Only needed to delete an image. Replacing an image does not require it — an imported image is written under a new unique filename each time, so a re-import is picked up immediately by browsers and by any image CDN. */
		images_action?: string;
		/** Comma-separated list of sub-category names or IDs to assign to the member. For sub-sub nesting, use the format SubCategory=>SubSubCategory1,SubSubCategory2 . By default, any names that don't already exist under the member's profession are ignored. */
		services?: string;
		/** Set to 1 to auto-create any category names in services that don't already exist under the member's profession. Requires a valid profession_id either on the request or already set on the member. New rows are inserted into list_services under the member's profession and linked to the member in… */
		create_new_categories?: number;
		/** Set to 1 to wipe all of the member's existing category assignments (all rel_services rows for the member) before any new services in the same request are applied. The category definitions in list_services are not affected. Combine with services= (and optionally create_new_categories=1 ) to… */
		delete_categories?: number;
		/** 1 to automatically geocode the user's address */
		auto_geocode?: number;
		/** Controls whether a 301 redirect is created when the update changes the member's profile URL. Defaults to on. Set to 0 to skip the redirect for that request only. */
		create_301_redirect?: number;
		/** Set to 1 to send the member the account activation email when this update moves them into the Active status ( active=2 ). Omitting the parameter, or sending 0 , keeps the existing behavior of sending no email on a status change. The email is only sent when the update is an actual transition into… */
		notify?: number;
		/** Alias of notify . Either parameter name can be used; they do the same thing. */
		send_approval_email?: number;
		/** Date the subscription begins. Accepted formats are YYYY-MM-DD ( 2024-06-15 ), YYYYMMDD ( 20240615 ), and the date format the website itself is configured to display, such as MM/DD/YYYY or DD/MM/YYYY . */
		subscription_start_date?: string;
		/** Renewal interval for the subscription. One of monthly , quarterly , semiannually , annually , biennially , or triennially . Matched without regard to capitalization. */
		billing_cycle?: string;
	};
	'users.delete': {
		/** Unique user ID (primary key, read-only) */
		user_id: number;
		delete_images?: number;
	};
	'users.get': {
		id: number;
		include_labels?: 0 | 1;
	};
	'users.list': {
		/** Records per page. Defaults to 25. */
		limit?: number;
		/** The next_page or prev_page cursor returned by the API. */
		page?: string;
		/** Column or columns to filter. Pass an array for multiple clauses. */
		property?: string | Array<string>;
		/** Value or values to compare. Supply an array for multiple clauses. */
		property_value?: string | Array<string>;
		/** Comparison operator or operators. */
		property_logic?: string | Array<string>;
		property_connector?: 'AND' | 'OR' | 'and' | 'or';
		since_days?: number;
		/** Comma-separated sort columns. */
		order_column?: string;
		/** Sort direction or comma-separated directions. */
		order_type?: string;
		/** Random sort seed. */
		seed?: number;
		/** AND or OR for each filter clause, or a legacy comparison operator. */
		property_operator?: BrilliantdirectoriesPropertyOperator;
		/** Column or comma-separated columns to aggregate. */
		group_by?: string;
		include_labels?: 0 | 1;
	};
	'users.listFields': Record<string, never>;
	'users.listSubscriptions': {
		/** The member ID. One of user_id or client_id is required. */
		user_id?: number;
		/** The member's billing client ID, as an alternative to user_id . */
		client_id?: number;
		/** active returns only active subscriptions and ended only cancelled ones. Omitted, all are returned. */
		status?: string;
		/** Set to 1 to also return the member record as user_schema . */
		return_schema?: number;
	};
	'users.listTransactions': {
		/** The member ID. One of user_id or client_id is required. */
		user_id?: number;
		/** The member's billing client ID, as an alternative to user_id . */
		client_id?: number;
		/** Set to 1 to also return the member record as user_schema . */
		return_schema?: number;
	};
	'users.search': {
		/** Keyword to search across member data */
		q?: string;
		/** Top-level category ID to filter by */
		pid?: number;
		/** Sub-level category ID to filter by */
		tid?: number;
		/** Sub-sub-level category ID to filter by */
		ttid?: number;
		/** Location to search near (e.g. Los Angeles, CA ) */
		address?: string;
		/** Sort order: reviews , name ASC , name DESC , last_name_asc , last_name_desc */
		sort?: string;
		/** Page number */
		page?: number;
		/** Results per page */
		limit?: number;
		/** Set to 1 to use Dynamic Category Filter search mode */
		dynamic?: number;
		/** html (default) returns the results as the HTML of the search results page; array returns them as JSON records */
		output_type?: string;
	};
	'users.sendTemplate': {
		user_id: string;
		/** The email_name of the template to send, and the preferred way to choose one. The name resolves to the site's own template of that name when the site has one, and otherwise to the platform default template of that name — the same local-then-default rule used for widget, form, and menu names. */
		template_name?: string;
		/** An alternative to template_name . A numeric value is read as the email_id of a template belonging to the site. A non-numeric value is read as a template name and resolves exactly as template_name does. One of the two parameters is required. */
		email_template_id?: string;
		/** Template variables sent as individual form fields. */
		variables?: Record<string, string>;
	};
	'users.update': {
		/** User's first name */
		first_name?: string;
		/** User's last name */
		last_name?: string;
		/** Email address — must be unique across the site required on create */
		email?: string;
		/** Password (plain text on create/update; stored as a hash). Write-only — never returned in any API response required on create */
		password?: string;
		/** Membership level ID required on create */
		subscription_id?: number;
		/** Account status: 1 =Inactive, 2 =Active, 3 =Cancelled, 4 =On Hold, 5 =Past Due */
		active?: number;
		/** Business or company name */
		company?: string;
		/** Phone number */
		phone_number?: string;
		/** Street address line 1 */
		address1?: string;
		/** Street address line 2 */
		address2?: string;
		/** City */
		city?: string;
		/** ZIP or postal code */
		zip_code?: string;
		/** 2-letter state/province code (e.g. CA ) */
		state_code?: string;
		/** Full state/province name (e.g. California ) */
		state_ln?: string;
		/** 2-letter country code (e.g. US ) */
		country_code?: string;
		/** Full country name (e.g. United States ) */
		country_ln?: string;
		/** User's website URL */
		website?: string;
		/** Twitter/X profile URL */
		twitter?: string;
		/** YouTube channel URL */
		youtube?: string;
		/** Facebook profile/page URL */
		facebook?: string;
		/** LinkedIn profile URL */
		linkedin?: string;
		/** Instagram profile URL */
		instagram?: string;
		/** Pinterest profile URL */
		pinterest?: string;
		/** Snapchat handle */
		snapchat?: string;
		/** WhatsApp link: the full URL, for example https://wa.me/15551234567 (a number on its own does not make a working link) */
		whatsapp?: string;
		/** About Me biography (HTML allowed) */
		about_me?: string;
		/** Tagline or quote displayed on profile */
		quote?: string;
		/** Year experience began (e.g. 2015 ) */
		experience?: number;
		/** Professional affiliations */
		affiliation?: string;
		/** Awards and achievements */
		awards?: string;
		/** Professional credentials or certifications */
		credentials?: string;
		/** Job title or position */
		position?: string;
		/** Industry/profession category ID */
		profession_id?: number;
		/** 1 if user is featured, 0 otherwise */
		featured?: number;
		/** 1 if user serves clients nationwide */
		nationwide?: number;
		/** Latitude coordinate */
		lat?: number;
		/** Longitude coordinate */
		lon?: number;
		/** Date user signed up (format: YYYYMMDDHHmmss ) */
		signup_date?: string;
		/** Date/time of last login (format: YYYYMMDDHHmmss ) */
		last_login?: string;
		/** Last modified timestamp (auto-updated) */
		modtime?: string;
		/** URL-friendly profile slug */
		filename?: string;
		/** Parent user ID for sub-accounts */
		parent_id?: number;
		/** 1 if email verified */
		verified?: number;
		/** Blog URL or blog content */
		blog?: string;
		/** Flag to disable geocoding for this user */
		no_geo?: string;
		/** Record of user consent (GDPR/privacy compliance) */
		user_consent?: string;
		/** Custom description displayed in search results */
		search_description?: string;
		/** Session cookie token. Never returned in any API response */
		cookie?: string;
		/** Referral code or signup source (e.g. Manually Added ) */
		ref_code?: string;
		/** Member URL lock. 1 locks the member’s profile URL so the platform never regenerates it automatically; 0 or an empty value leaves it unlocked. This is the Prevent Auto-Update of Member URL checkbox beneath the URL field on the member edit form. The column name is historical and has nothing to do… */
		bitly?: string;
		/** Facebook account ID (for Facebook login integration) */
		facebook_id?: string;
		/** Google account ID (for Google login integration) */
		google_id?: string;
		/** File name of the member's uploaded CV or resume (a File field). See Clearing a Member File Field to delete it */
		cv?: string;
		/** Work experience details */
		work_experience?: string;
		/** Business hours or additional reputation information */
		rep_matters?: string;
		/** Google Maps embed URL or place ID */
		gmap?: string;
		/** Listing type classification. Enum — only supports 2 string values, either: "Individual" or "Company" (exact case). Misclassifying breaks site logic. */
		listing_type?: string;
		/** Set to 1 to add the specified tags, or 0 to remove them */
		member_tag_action?: number;
		/** Comma-separated numeric tag IDs (e.g. 1,2,3 ) to add or remove — use the tag ID, not the tag name. A tag name is silently ignored and the request still returns success . Each tag's ID is shown next to it in the Member Tags section of the admin. */
		member_tags?: string;
		/** add , deduct , or override credits */
		credit_action?: string;
		/** Credit amount for the credit action */
		credit_amount?: number;
		/** remove_all , remove_cover_image , remove_logo_image , or remove_profile_image . Only needed to delete an image. Replacing an image does not require it — an imported image is written under a new unique filename each time, so a re-import is picked up immediately by browsers and by any image CDN. */
		images_action?: string;
		/** Comma-separated list of sub-category names or IDs to assign to the member. For sub-sub nesting, use the format SubCategory=>SubSubCategory1,SubSubCategory2 . By default, any names that don't already exist under the member's profession are ignored. */
		services?: string;
		/** Set to 1 to auto-create any category names in services that don't already exist under the member's profession. Requires a valid profession_id either on the request or already set on the member. New rows are inserted into list_services under the member's profession and linked to the member in… */
		create_new_categories?: number;
		/** Set to 1 to wipe all of the member's existing category assignments (all rel_services rows for the member) before any new services in the same request are applied. The category definitions in list_services are not affected. Combine with services= (and optionally create_new_categories=1 ) to… */
		delete_categories?: number;
		/** 1 to automatically geocode the user's address */
		auto_geocode?: number;
		create_301_redirect?: 0 | 1;
		/** Set to 1 to send the member the account activation email when this update moves them into the Active status ( active=2 ). Omitting the parameter, or sending 0 , keeps the existing behavior of sending no email on a status change. The email is only sent when the update is an actual transition into… */
		notify?: number;
		/** Alias of notify . Either parameter name can be used; they do the same thing. */
		send_approval_email?: number;
		/** Comma-separated base fields to clear. */
		__clear_fields?: string;
		/** Unique user ID (primary key, read-only) */
		user_id: number;
	};
};

export type BrilliantdirectoriesOperationOutputs = {
	'albums.count': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'albums.create': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'albums.delete': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'albums.get': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'albums.list': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'albums.listFields': Array<Record<string, BrilliantdirectoriesJsonValue>>;
	'albums.search': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'albums.update': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'contacts.count': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'contacts.create': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'contacts.delete': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'contacts.get': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: string | null;
		current_page?: (number | string) | null;
		total_pages?: (number | string) | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'contacts.list': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: string | null;
		current_page?: (number | string) | null;
		total_pages?: (number | string) | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'contacts.listFields': Array<Record<string, BrilliantdirectoriesJsonValue>>;
	'contacts.update': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'formInquiries.count': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'formInquiries.create': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'formInquiries.delete': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'formInquiries.get': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: string | null;
		current_page?: (number | string) | null;
		total_pages?: (number | string) | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'formInquiries.list': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: string | null;
		current_page?: (number | string) | null;
		total_pages?: (number | string) | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'formInquiries.listFields': Array<
		Record<string, BrilliantdirectoriesJsonValue>
	>;
	'formInquiries.update': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'forms.count': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'forms.create': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'forms.delete': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'forms.get': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: string | null;
		current_page?: (number | string) | null;
		total_pages?: (number | string) | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'forms.list': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: string | null;
		current_page?: (number | string) | null;
		total_pages?: (number | string) | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'forms.listFields': Array<Record<string, BrilliantdirectoriesJsonValue>>;
	'forms.update': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'leads.count': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'leads.create': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'leads.delete': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'leads.get': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'leads.list': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'leads.listFields': Array<Record<string, BrilliantdirectoriesJsonValue>>;
	'leads.match': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'leads.update': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'memberships.count': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'memberships.create': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'memberships.delete': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'memberships.get': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: string | null;
		current_page?: (number | string) | null;
		total_pages?: (number | string) | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'memberships.list': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: string | null;
		current_page?: (number | string) | null;
		total_pages?: (number | string) | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'memberships.listFields': Array<
		Record<string, BrilliantdirectoriesJsonValue>
	>;
	'memberships.update': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'messages.count': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'messages.create': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'messages.delete': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'messages.get': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: string | null;
		current_page?: (number | string) | null;
		total_pages?: (number | string) | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'messages.list': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: string | null;
		current_page?: (number | string) | null;
		total_pages?: (number | string) | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'messages.listFields': Array<Record<string, BrilliantdirectoriesJsonValue>>;
	'messages.update': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'photos.count': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'photos.create': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'photos.delete': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'photos.get': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'photos.list': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'photos.listFields': Array<Record<string, BrilliantdirectoriesJsonValue>>;
	'photos.update': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'postTypes.count': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'postTypes.create': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'postTypes.delete': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'postTypes.get': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'postTypes.list': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'postTypes.listCustomFields': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'postTypes.listFields': Array<Record<string, BrilliantdirectoriesJsonValue>>;
	'postTypes.update': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'posts.count': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'posts.create': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'posts.delete': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'posts.get': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'posts.list': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'posts.listFields': Array<Record<string, BrilliantdirectoriesJsonValue>>;
	'posts.search': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'posts.update': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'reviews.count': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'reviews.create': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'reviews.delete': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'reviews.get': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'reviews.list': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'reviews.listFields': Array<Record<string, BrilliantdirectoriesJsonValue>>;
	'reviews.search': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'reviews.update': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'site.get': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'unsubscribes.count': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'unsubscribes.create': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'unsubscribes.delete': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'unsubscribes.get': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'unsubscribes.list': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'unsubscribes.listFields': Array<
		Record<string, BrilliantdirectoriesJsonValue>
	>;
	'unsubscribes.update': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'userClicks.count': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'userClicks.create': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'userClicks.delete': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'userClicks.get': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'userClicks.list': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'userClicks.listFields': Array<Record<string, BrilliantdirectoriesJsonValue>>;
	'userClicks.update': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'users.count': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'users.create': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'users.delete': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'users.get': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: (number | string) | null;
		current_page?: (number | string) | null;
		total_pages?: (number | string) | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'users.list': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'users.listFields': Array<Record<string, BrilliantdirectoriesJsonValue>>;
	'users.listSubscriptions': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'users.listTransactions': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'users.search': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'users.sendTemplate': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
	'users.update': {
		status?: string | null;
		message?:
			| (
					| Array<Record<string, BrilliantdirectoriesJsonValue>>
					| Record<string, BrilliantdirectoriesJsonValue>
					| string
					| number
			  )
			| null;
		total?: number | null;
		current_page?: number | null;
		total_pages?: number | null;
		next_page?: string | null;
		prev_page?: string | null;
	};
};
