// Generated from Detrack's OpenAPI spec (https://detrack.mintlify.app/openapi.yaml,
// fetched 2026-12-12); detrack-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type DetrackJsonValue =
	| null
	| boolean
	| number
	| string
	| DetrackJsonValue[]
	| { [key: string]: DetrackJsonValue | undefined };

export const DETRACK_OPERATION_IDS = [
	'contactImports.downloadSample',
	'contactImports.get',
	'contactImports.getLast',
	'contacts.create',
	'contacts.createMany',
	'contacts.delete',
	'contacts.get',
	'contacts.list',
	'contacts.update',
	'depots.create',
	'depots.createMany',
	'depots.deleteMany',
	'depots.get',
	'depots.list',
	'depots.updateMany',
	'jobs.create',
	'jobs.createMany',
	'jobs.delete',
	'jobs.deleteMany',
	'jobs.downloadDocument',
	'jobs.get',
	'jobs.list',
	'jobs.reattempt',
	'jobs.search',
	'jobs.update',
	'jobs.updateMany',
	'routes.get',
	'routes.list',
	'routes.plan',
	'vehicleChecks.get',
	'vehicleChecks.list',
] as const;

export type DetrackOperationId = (typeof DETRACK_OPERATION_IDS)[number];

/** Contact fields you can send. On update, send only the fields you want to change. A contact needs `deliver_to_collect_from` or `company_name`. */
export type DetrackContactInputInput = {
	/** Recipient's name. Required unless you send `company_name`. */
	deliver_to_collect_from?: string;
	/** Required unless you send `deliver_to_collect_from`. */
	company_name?: string;
	last_name?: string;
	/** Full address. Required unless you send `address_1`, `address_2`, or `address_3`. On create, Detrack adds any `address_1` to `address_3`, `city`, `state`, and `postal_code` you send to the end of `address`, so send the full address here or the parts, not both. */
	address?: string;
	/** Address line 1. */
	address_1?: string;
	/** Address line 2. */
	address_2?: string;
	/** Address line 3. */
	address_3?: string;
	postal_code?: string;
	city?: string;
	state?: string;
	country?: string;
	address_lat?: number;
	address_lng?: number;
	phone_number?: string;
	fax_number?: string;
	notify_email?: string;
	job_time?: string;
	customer?: string;
	zone?: string;
	instructions?: string;
	boxes?: string;
	cubic_meters?: number;
	cartons?: number;
	pieces?: number;
	envelopes?: number;
	pallets?: number;
	remarks?: string;
	account_number?: string;
	sales_person?: string;
	sender_phone_number?: string;
	pick_up_from?: string;
	pick_up_time?: string;
	pick_up_address?: string;
	pick_up_address_1?: string;
	pick_up_address_2?: string;
	pick_up_address_3?: string;
	pick_up_city?: string;
	pick_up_state?: string;
	pick_up_country?: string;
	pick_up_postal_code?: string;
	pick_up_zone?: string;
	pick_up_lat?: number;
	pick_up_lng?: number;
	/** Groups the contact belongs to, by `id`. If your API key's user only has access to some groups, a new contact must be in at least one of them. If the user has exactly one group and you don't send `groups`, the contact goes in that group. */
	groups?: Array<{
		id: string;
	}>;
	/** Saved line items. On update, the items you send are added to or change the contact's items; they don't replace the list. */
	items?: Array<DetrackContactItemInputInput>;
};

/** An item to add, change, or remove. Without an `id`, it's added. Items with neither `sku` nor `description` are ignored. */
export type DetrackContactItemInputInput = {
	/** Send an existing item's `id` to change or remove that item. */
	id?: string;
	/** With `id`, set to `true` to remove the item. */
	_destroy?: boolean;
	sku?: string;
	description?: string;
	quantity?: number;
	unit_price?: number;
	fixed_price?: number;
	minimum_quantity?: number;
	/** Order of the item in the contact's list. Defaults to its position in the array. */
	position?: number;
};

export type DetrackDepotInputInput = {
	/** Depot name. An existing depot with the same name is updated. */
	name: string;
	/** Full address that can be geocoded. */
	address: string;
	addr_1?: string;
	addr_2?: string;
	addr_3?: string;
	zip_code?: string;
	city?: string;
	state?: string;
};

/** A saved depot by `id`, or a depot by `name` and `address`. **By name, Detrack saves it as a depot: it updates the depot with that name, or creates one.** */
export type DetrackDepotLocationRefInput =
	| {
			id: string;
	  }
	| DetrackDepotInputInput;

/** Depot fields to change. Send only the fields you want to change. */
export type DetrackDepotPatchInput = {
	name?: string;
	address?: string;
	addr_1?: string;
	addr_2?: string;
	addr_3?: string;
	zip_code?: string;
	city?: string;
	state?: string;
};

/** Item fields you can send. Which ones are required depends on your account's mandatory item field settings. */
export type DetrackItemInputInput = {
	sku?: string;
	description?: string;
	quantity?: number;
	unit_of_measure?: string;
	purchase_order_number?: string;
	batch_number?: string;
	expiry_date?: string;
	comments?: string;
	serial_numbers?: Array<string>;
	weight?: number;
	unit_price?: number;
	fixed_price?: number;
	minimum_quantity?: number;
	/** Order of the item in the job. Defaults to its position in the array. */
	position?: number;
	checked?: boolean;
	actual_quantity?: number;
	inbound_quantity?: number;
	follow_up_quantity?: number;
	follow_up_reason?: string;
	rework_quantity?: number;
	rework_reason?: string;
	reject_quantity?: number;
	reject_reason?: string;
	unload_time_estimate?: string;
	unload_time_actual?: string;
};

/** Fields for creating a job. `do_number` and `date` are required. `address` is required unless you send `address_1`, `address_2`, or `address_3`. Your account settings can make other fields mandatory. */
export type DetrackJobCreateInputInput = {
	type?: 'Delivery' | 'Collection';
	do_number: string;
	date: string;
	/** Full address. Required on create unless you send `address_1`, `address_2`, or `address_3`. */
	address?: string;
	/** Address line 1. */
	address_1?: string;
	/** Address line 2. */
	address_2?: string;
	/** Address line 3. */
	address_3?: string;
	deliver_to_collect_from?: string;
	phone_number?: string;
	fax_number?: string;
	notify_email?: string;
	tracking_number?: string;
	order_number?: string;
	/** Position of the job in the driver's run. */
	job_sequence?: number;
	/** Name of the vehicle (driver) to assign the job to. */
	assign_to?: string;
	/** Sets the job's status from a label, on create and on update. `Info Received` sets `info_recv`, `In Transit` sets `in_transit`, and `In Progress` sets `dispatched`. Matching isn't case-sensitive. Other values are ignored. */
	primary_job_status?: 'Info Received' | 'In Transit' | 'In Progress';
	/** Start Date. Used to work out `job_age`. Defaults to the job date. */
	start_date?: string;
	/** Completion Date. */
	completion_date?: string;
	/** Start of the completion time window, for example `09:00`. */
	time_window_from?: string;
	/** End of the completion time window, for example `12:00`. */
	time_window_to?: string;
	/** Time to release the job to the driver's app, for example `08:00`. */
	job_release_time?: string;
	/** Delivery / Collection time. Free text. */
	job_time?: string;
	/** Time slot. Free text. */
	time_window?: string;
	/** Request date. */
	job_received_date?: string;
	/** Job type. Free text. */
	job_type?: string;
	/** Job fee. */
	job_fee?: string;
	/** Latitude you set for the address. */
	address_lat?: number;
	/** Longitude you set for the address. */
	address_lng?: number;
	/** Address company. */
	company_name?: string;
	/** Postal or zip code. */
	postal_code?: string;
	city?: string;
	state?: string;
	country?: string;
	/** Billing address. */
	billing_address?: string;
	/** Last name. */
	last_name?: string;
	/** Sender Phone #. */
	sender_phone_number?: string;
	/** Other Phone Numbers. */
	other_phone_numbers?: string;
	/** Instructions for the driver. */
	instructions?: string;
	/** Zone. If your account has a zone map or postal-code zones, Detrack overwrites it from `postal_code`. */
	zone?: string;
	/** Customer. */
	customer?: string;
	/** Account #. */
	account_number?: string;
	/** Owner name. */
	job_owner?: string;
	/** Invoice #. */
	invoice_number?: string;
	/** Invoice amt. */
	invoice_amount?: number;
	/** Payment mode. */
	payment_mode?: string;
	/** Payment amount to collect. */
	payment_amount?: number;
	/** ID of the group to put the job in. */
	group_id?: string;
	/** Name of the group to put the job in. Takes priority over `group_code`: a name that matches no group leaves the job with no group, even if `group_code` matched. Send an empty value to remove the job from its group. Ignored if your account builds group names from job fields. If your API user is… */
	group_name?: string;
	/** Code of the group to put the job in. */
	group_code?: string;
	/** Source: where the job came from. Free text. */
	source?: string;
	/** Weight. */
	weight?: number;
	/** Parcel width in centimetres. */
	parcel_width?: number;
	/** Parcel length in centimetres. */
	parcel_length?: number;
	/** Parcel height in centimetres. */
	parcel_height?: number;
	/** Volume in cubic metres (CBM). Detrack works it out instead when `parcel_width`, `parcel_length` and `parcel_height` are all set. */
	cubic_meters?: number;
	/** Boxes. */
	boxes?: string;
	/** Cartons. */
	cartons?: number;
	/** Pieces. */
	pieces?: number;
	/** Envelopes. */
	envelopes?: number;
	/** Pallets. */
	pallets?: number;
	/** Bins. */
	bins?: number;
	/** Trays. */
	trays?: number;
	/** Bundles. */
	bundles?: number;
	/** Rolls. */
	rolls?: number;
	/** Labels. */
	number_of_shipping_labels?: number;
	/** Link to a file attached to the job. */
	attachment_url?: string;
	/** Sets the job's status directly, for example `completed`. See [Status fields](/concepts/jobs#status-fields). */
	status?: string;
	/** Reason for the status, usually for a failed job. Update only: ignored on create. */
	reason?: string;
	/** Note. */
	note?: string;
	/** Carrier. */
	carrier?: string;
	/** Time the job was completed, for example `02:15 PM`. Combined with `date` to set `pod_at`, except while the job is dispatched or out for delivery, and on pick-up jobs that aren't completed, picked up or info received. Update only: ignored on create. */
	pod_time?: string;
	/** Actual Weight. */
	actual_weight?: number;
	/** Reschedule: `true` to move the job to the next day automatically if it fails. */
	auto_reschedule?: boolean;
	/** ETA to show for the job. Free text. */
	eta_time?: string;
	/** Depot. */
	depot?: string;
	/** Depot Contact. */
	depot_contact?: string;
	/** Depot Contact No. */
	depot_contact_no?: string;
	/** Depot Address. */
	depot_address?: string;
	/** Department. */
	department?: string;
	/** Sales Person. */
	sales_person?: string;
	/** Identification #. */
	identification_number?: string;
	/** Bank Prefix. */
	bank_prefix?: string;
	/** Run #. */
	run_number?: string;
	/** Pick-up jobs only. Name of the person to pick up from. */
	pick_up_from?: string;
	/** Pick-up jobs only. Pick-up time. Free text. */
	pick_up_time?: string;
	/** Pick-up jobs only. Latitude you set for the pick-up address. */
	pick_up_lat?: number;
	/** Pick-up jobs only. Longitude you set for the pick-up address. */
	pick_up_lng?: number;
	/** Pick-up jobs only. Full pick-up address. */
	pick_up_address?: string;
	/** Pick-up jobs only. Pick-up address line 1. */
	pick_up_address_1?: string;
	/** Pick-up jobs only. Pick-up address line 2. */
	pick_up_address_2?: string;
	/** Pick-up jobs only. Pick-up address line 3. */
	pick_up_address_3?: string;
	/** Pick-up jobs only. */
	pick_up_city?: string;
	/** Pick-up jobs only. */
	pick_up_state?: string;
	/** Pick-up jobs only. */
	pick_up_country?: string;
	/** Pick-up jobs only. Pick-up postal or zip code. */
	pick_up_postal_code?: string;
	/** Pick-up jobs only. If your account has a zone map or postal-code zones, Detrack overwrites it from `pick_up_postal_code`. */
	pick_up_zone?: string;
	/** Job price. */
	job_price?: number;
	/** Insurance price. */
	insurance_price?: number;
	/** Insured: `true` if the job is insured. */
	insurance_coverage?: boolean;
	/** Total Price. */
	total_price?: number;
	/** Payer type. */
	payer_type?: string;
	/** Remarks. */
	remarks?: string;
	/** Service type. */
	service_type?: string;
	/** Warehouse Address. */
	warehouse_address?: string;
	/** Destination timeslot. */
	destination_time_window?: string;
	/** Door. */
	door?: string;
	/** Time zone set on the job, if different from your account's. */
	time_zone?: string;
	/** `true` for an on-demand job. */
	on_demand?: boolean;
	/** Vehicle type the job needs. */
	vehicle_type?: string;
	/** Priority. */
	priority?: number;
	/** Service Time: minutes the driver is expected to spend at the stop. */
	service_time?: number;
	/** Start Time. */
	start_time?: string;
	/** End Time. */
	end_time?: string;
	/** Same as `cubic_meters`. Used only when `cubic_meters` isn't sent. */
	cubic_meter?: number;
	/** For accounts with contractor groups on. Contractor groups for the job, by ID (names aren't accepted). Send an empty array to clear them. IDs from other accounts are ignored. If your API user belongs to a contractor group, the job gets that group instead. On pick-up jobs, Detrack sets them from… */
	contractor_groups?: Array<{
		id?: string;
	}>;
	/** Pick-up jobs only, when your account has contractor groups on. Contractor group doing the pick-up, by ID. Use an ID from your own account: it isn't checked. Send `null` to clear it. */
	pick_up_contractor_group?: {
		id?: string;
	} | null;
	/** Pick-up jobs only, when your account has contractor groups on. Contractor group doing the delivery, by ID. Use an ID from your own account: it isn't checked. Send `null` to clear it. */
	delivery_contractor_group?: {
		id?: string;
	} | null;
	/** Line items. Which item fields are required depends on your account's mandatory item field settings. On update, the items you send replace the existing ones. */
	items?: Array<DetrackItemInputInput>;
};

/** Job fields you can send. On update, send only the fields you want to change. Fields marked `Pick-up jobs only` apply to jobs on accounts with pick-up and delivery (courier) mode on. Unknown fields are ignored. */
export type DetrackJobInputInput = {
	type?: 'Delivery' | 'Collection';
	do_number?: string;
	date?: string;
	/** Full address. Required on create unless you send `address_1`, `address_2`, or `address_3`. */
	address?: string;
	/** Address line 1. */
	address_1?: string;
	/** Address line 2. */
	address_2?: string;
	/** Address line 3. */
	address_3?: string;
	deliver_to_collect_from?: string;
	phone_number?: string;
	fax_number?: string;
	notify_email?: string;
	tracking_number?: string;
	order_number?: string;
	/** Position of the job in the driver's run. */
	job_sequence?: number;
	/** Name of the vehicle (driver) to assign the job to. */
	assign_to?: string;
	/** Sets the job's status from a label, on create and on update. `Info Received` sets `info_recv`, `In Transit` sets `in_transit`, and `In Progress` sets `dispatched`. Matching isn't case-sensitive. Other values are ignored. */
	primary_job_status?: 'Info Received' | 'In Transit' | 'In Progress';
	/** Start Date. Used to work out `job_age`. Defaults to the job date. */
	start_date?: string;
	/** Completion Date. */
	completion_date?: string;
	/** Start of the completion time window, for example `09:00`. */
	time_window_from?: string;
	/** End of the completion time window, for example `12:00`. */
	time_window_to?: string;
	/** Time to release the job to the driver's app, for example `08:00`. */
	job_release_time?: string;
	/** Delivery / Collection time. Free text. */
	job_time?: string;
	/** Time slot. Free text. */
	time_window?: string;
	/** Request date. */
	job_received_date?: string;
	/** Job type. Free text. */
	job_type?: string;
	/** Job fee. */
	job_fee?: string;
	/** Latitude you set for the address. */
	address_lat?: number;
	/** Longitude you set for the address. */
	address_lng?: number;
	/** Address company. */
	company_name?: string;
	/** Postal or zip code. */
	postal_code?: string;
	city?: string;
	state?: string;
	country?: string;
	/** Billing address. */
	billing_address?: string;
	/** Last name. */
	last_name?: string;
	/** Sender Phone #. */
	sender_phone_number?: string;
	/** Other Phone Numbers. */
	other_phone_numbers?: string;
	/** Instructions for the driver. */
	instructions?: string;
	/** Zone. If your account has a zone map or postal-code zones, Detrack overwrites it from `postal_code`. */
	zone?: string;
	/** Customer. */
	customer?: string;
	/** Account #. */
	account_number?: string;
	/** Owner name. */
	job_owner?: string;
	/** Invoice #. */
	invoice_number?: string;
	/** Invoice amt. */
	invoice_amount?: number;
	/** Payment mode. */
	payment_mode?: string;
	/** Payment amount to collect. */
	payment_amount?: number;
	/** ID of the group to put the job in. */
	group_id?: string;
	/** Name of the group to put the job in. Takes priority over `group_code`: a name that matches no group leaves the job with no group, even if `group_code` matched. Send an empty value to remove the job from its group. Ignored if your account builds group names from job fields. If your API user is… */
	group_name?: string;
	/** Code of the group to put the job in. */
	group_code?: string;
	/** Source: where the job came from. Free text. */
	source?: string;
	/** Weight. */
	weight?: number;
	/** Parcel width in centimetres. */
	parcel_width?: number;
	/** Parcel length in centimetres. */
	parcel_length?: number;
	/** Parcel height in centimetres. */
	parcel_height?: number;
	/** Volume in cubic metres (CBM). Detrack works it out instead when `parcel_width`, `parcel_length` and `parcel_height` are all set. */
	cubic_meters?: number;
	/** Boxes. */
	boxes?: string;
	/** Cartons. */
	cartons?: number;
	/** Pieces. */
	pieces?: number;
	/** Envelopes. */
	envelopes?: number;
	/** Pallets. */
	pallets?: number;
	/** Bins. */
	bins?: number;
	/** Trays. */
	trays?: number;
	/** Bundles. */
	bundles?: number;
	/** Rolls. */
	rolls?: number;
	/** Labels. */
	number_of_shipping_labels?: number;
	/** Link to a file attached to the job. */
	attachment_url?: string;
	/** Sets the job's status directly, for example `completed`. See [Status fields](/concepts/jobs#status-fields). */
	status?: string;
	/** Reason for the status, usually for a failed job. Update only: ignored on create. */
	reason?: string;
	/** Note. */
	note?: string;
	/** Carrier. */
	carrier?: string;
	/** Time the job was completed, for example `02:15 PM`. Combined with `date` to set `pod_at`, except while the job is dispatched or out for delivery, and on pick-up jobs that aren't completed, picked up or info received. Update only: ignored on create. */
	pod_time?: string;
	/** Actual Weight. */
	actual_weight?: number;
	/** Reschedule: `true` to move the job to the next day automatically if it fails. */
	auto_reschedule?: boolean;
	/** ETA to show for the job. Free text. */
	eta_time?: string;
	/** Depot. */
	depot?: string;
	/** Depot Contact. */
	depot_contact?: string;
	/** Depot Contact No. */
	depot_contact_no?: string;
	/** Depot Address. */
	depot_address?: string;
	/** Department. */
	department?: string;
	/** Sales Person. */
	sales_person?: string;
	/** Identification #. */
	identification_number?: string;
	/** Bank Prefix. */
	bank_prefix?: string;
	/** Run #. */
	run_number?: string;
	/** Pick-up jobs only. Name of the person to pick up from. */
	pick_up_from?: string;
	/** Pick-up jobs only. Pick-up time. Free text. */
	pick_up_time?: string;
	/** Pick-up jobs only. Latitude you set for the pick-up address. */
	pick_up_lat?: number;
	/** Pick-up jobs only. Longitude you set for the pick-up address. */
	pick_up_lng?: number;
	/** Pick-up jobs only. Full pick-up address. */
	pick_up_address?: string;
	/** Pick-up jobs only. Pick-up address line 1. */
	pick_up_address_1?: string;
	/** Pick-up jobs only. Pick-up address line 2. */
	pick_up_address_2?: string;
	/** Pick-up jobs only. Pick-up address line 3. */
	pick_up_address_3?: string;
	/** Pick-up jobs only. */
	pick_up_city?: string;
	/** Pick-up jobs only. */
	pick_up_state?: string;
	/** Pick-up jobs only. */
	pick_up_country?: string;
	/** Pick-up jobs only. Pick-up postal or zip code. */
	pick_up_postal_code?: string;
	/** Pick-up jobs only. If your account has a zone map or postal-code zones, Detrack overwrites it from `pick_up_postal_code`. */
	pick_up_zone?: string;
	/** Job price. */
	job_price?: number;
	/** Insurance price. */
	insurance_price?: number;
	/** Insured: `true` if the job is insured. */
	insurance_coverage?: boolean;
	/** Total Price. */
	total_price?: number;
	/** Payer type. */
	payer_type?: string;
	/** Remarks. */
	remarks?: string;
	/** Service type. */
	service_type?: string;
	/** Warehouse Address. */
	warehouse_address?: string;
	/** Destination timeslot. */
	destination_time_window?: string;
	/** Door. */
	door?: string;
	/** Time zone set on the job, if different from your account's. */
	time_zone?: string;
	/** `true` for an on-demand job. */
	on_demand?: boolean;
	/** Vehicle type the job needs. */
	vehicle_type?: string;
	/** Priority. */
	priority?: number;
	/** Service Time: minutes the driver is expected to spend at the stop. */
	service_time?: number;
	/** Start Time. */
	start_time?: string;
	/** End Time. */
	end_time?: string;
	/** Same as `cubic_meters`. Used only when `cubic_meters` isn't sent. */
	cubic_meter?: number;
	/** For accounts with contractor groups on. Contractor groups for the job, by ID (names aren't accepted). Send an empty array to clear them. IDs from other accounts are ignored. If your API user belongs to a contractor group, the job gets that group instead. On pick-up jobs, Detrack sets them from… */
	contractor_groups?: Array<{
		id?: string;
	}>;
	/** Pick-up jobs only, when your account has contractor groups on. Contractor group doing the pick-up, by ID. Use an ID from your own account: it isn't checked. Send `null` to clear it. */
	pick_up_contractor_group?: {
		id?: string;
	} | null;
	/** Pick-up jobs only, when your account has contractor groups on. Contractor group doing the delivery, by ID. Use an ID from your own account: it isn't checked. Send `null` to clear it. */
	delivery_contractor_group?: {
		id?: string;
	} | null;
	/** Line items. Which item fields are required depends on your account's mandatory item field settings. On update, the items you send replace the existing ones. */
	items?: Array<DetrackItemInputInput>;
};

export type DetrackJobRefInput = {
	do_number: string;
	date?: string | null;
	type?: 'Delivery' | 'Collection' | null;
};

/** A saved recipient. Empty fields are `null`. The pick-up fields (`pick_up_*`) are returned only if your account uses point-to-point jobs. */
export type DetrackContact = {
	id?: string | null;
	/** Recipient's name. */
	deliver_to_collect_from?: string | null;
	last_name?: string | null;
	job_time?: string | null;
	customer?: string | null;
	company_name?: string | null;
	address?: string | null;
	postal_code?: string | null;
	address_1?: string | null;
	address_2?: string | null;
	address_3?: string | null;
	city?: string | null;
	state?: string | null;
	country?: string | null;
	address_lat?: number | null;
	address_lng?: number | null;
	phone_number?: string | null;
	fax_number?: string | null;
	notify_email?: string | null;
	zone?: string | null;
	instructions?: string | null;
	boxes?: string | null;
	cubic_meters?: number | null;
	cartons?: number | null;
	pieces?: number | null;
	envelopes?: number | null;
	pallets?: number | null;
	remarks?: string | null;
	account_number?: string | null;
	sales_person?: string | null;
	pick_up_from?: string | null;
	pick_up_time?: string | null;
	pick_up_address?: string | null;
	pick_up_address_1?: string | null;
	pick_up_address_2?: string | null;
	pick_up_address_3?: string | null;
	pick_up_city?: string | null;
	pick_up_state?: string | null;
	pick_up_country?: string | null;
	pick_up_postal_code?: string | null;
	pick_up_zone?: string | null;
	pick_up_lat?: number | null;
	pick_up_lng?: number | null;
	sender_phone_number?: string | null;
	groups?: Array<DetrackContactGroup> | null;
	items?: Array<DetrackContactItem> | null;
};

export type DetrackContactGroup = {
	id?: string | null;
	name?: string | null;
};

export type DetrackContactImport = {
	id?: string | null;
	/** `processing` until Detrack has read the file, then `completed`, or `failed` with the reasons in `errors`. */
	status?: string | null;
	/** Number of rows read from the file, including rows that couldn't be saved. Rows with no values aren't counted. The contacts saved are `import_count` minus `invalid_count`. Set when `status` is `completed`, or `failed` with `invalid_contact`. */
	import_count?: number | null;
	/** Number of rows that couldn't be saved. */
	invalid_count?: number | null;
	/** The rows that couldn't be saved, each as contact fields with an `errors` array. The file's other rows are still saved. */
	invalid_contacts?: Array<Record<string, DetrackJsonValue>> | null;
	/** Why the import failed. See [Import errors](/api-reference/contacts/import#import-errors). */
	errors?: Array<string> | null;
	/** When the import was requested, in your account's time zone. */
	imported_at?: string | null;
};

export type DetrackContactItem = {
	id?: string | null;
	sku?: string | null;
	description?: string | null;
	quantity?: number | null;
	unit_price?: number | null;
	fixed_price?: number | null;
	minimum_quantity?: number | null;
	/** Order of the item in the contact's list. */
	position?: number | null;
};

export type DetrackDepot = {
	id?: string | null;
	name?: string | null;
	address?: string | null;
	addr_1?: string | null;
	addr_2?: string | null;
	addr_3?: string | null;
	zip_code?: string | null;
	country?: string | null;
	city?: string | null;
	state?: string | null;
	country_id?: string | null;
	/** Coordinates as `[longitude, latitude]`. */
	location?: Array<number> | null;
	address_lat?: number | null;
	address_lng?: number | null;
};

export type DetrackDepotDeleteResult = {
	name?: string | null;
	deleted?: boolean | null;
};

export type DetrackDepotRowResult = {
	name?: string | null;
	ok?: boolean | null;
};

export type DetrackItem = {
	id?: string | null;
	sku?: string | null;
	description?: string | null;
	quantity?: number | null;
	checked?: boolean | null;
};

/** A delivery or collection job. Most text fields are free text that your account can rename in the dashboard; each description gives the field's default dashboard label. Fields marked "Pick-up jobs only" are returned only for jobs created while your account had pick-up and delivery (courier) mode… */
export type DetrackJob = {
	/** Detrack's ID for the job. */
	id?: string | null;
	type?: string | null;
	/** Your delivery order number (D.O. #). */
	do_number?: string | null;
	/** The job date. */
	date?: string | null;
	/** Lifecycle status. Use this in integration logic. See [Status fields](/concepts/jobs#status-fields). */
	status?: string | null;
	/** Same value as `status`. */
	primary_job_status?: string | null;
	/** Customer-facing label, which can be customised per account. Don't use it in integration logic. */
	tracking_status?: string | null;
	/** The status code behind `tracking_status`, before your account's custom wording. */
	tracking_status_code?: string | null;
	/** Delivery attempt number. Starts at 1 and goes up each time the job is reattempted. */
	attempt?: number | null;
	/** `true` if this job has been reattempted, so a newer attempt exists. `null` otherwise. */
	reattempted?: boolean | null;
	/** `true` if the job has failed and hasn't been reattempted yet. See [Reattempt](/api-reference/jobs/reattempt). */
	can_reattempt?: boolean | null;
	/** Detrack's tracking number (Detrack #). */
	detrack_number?: string | null;
	/** Tracking #. */
	tracking_number?: string | null;
	/** Order #. */
	order_number?: string | null;
	/** Job type. Free text. */
	job_type?: string | null;
	/** Position of the job in the driver's run (Job order). */
	job_sequence?: number | null;
	/** Same value as `job_sequence`. */
	job_order?: number | null;
	/** Link to the job's public tracking page. */
	tracking_link?: string | null;
	/** Link the recipient opens to sign on their own phone. */
	contactless_signature_link?: string | null;
	/** Link the recipient uses to book a delivery slot. Only returned when your account has on-demand booking. */
	booking_link?: string | null;
	/** A 4-digit code Detrack generates for the job. */
	verification_code?: number | null;
	/** Start Date. Used to work out `job_age`. */
	start_date?: string | null;
	/** Completion Date. */
	completion_date?: string | null;
	/** Request date. */
	job_received_date?: string | null;
	/** Days since `start_date`, counting the start day. Stops counting once the job is completed, failed or cancelled. */
	job_age?: number | null;
	/** Delivery / Collection time. Free text. */
	job_time?: string | null;
	/** Time slot. Free text. */
	time_window?: string | null;
	/** Start of the completion time window, as `HH:MM`. */
	time_window_from?: string | null;
	/** End of the completion time window, as `HH:MM`. */
	time_window_to?: string | null;
	/** Destination timeslot. */
	destination_time_window?: string | null;
	/** Time the job is released to the driver's app, as `HH:MM`. */
	job_release_time?: string | null;
	/** Start Time. */
	start_time?: string | null;
	/** End Time. */
	end_time?: string | null;
	/** Service Time: minutes the driver is expected to spend at the stop. */
	service_time?: number | null;
	/** ETA you set on the job. Free text. */
	eta_time?: string | null;
	/** Live ETA Detrack calculates while the driver is on the way. */
	live_eta?: string | null;
	/** Time zone set on the job, if different from your account's. */
	time_zone?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	/** Full delivery or collection address. */
	address?: string | null;
	/** Address company. */
	company_name?: string | null;
	/** Address line 1. */
	address_1?: string | null;
	/** Address line 2. */
	address_2?: string | null;
	/** Address line 3. */
	address_3?: string | null;
	/** Postal or zip code. */
	postal_code?: string | null;
	city?: string | null;
	state?: string | null;
	country?: string | null;
	/** Latitude you set for the address. */
	address_lat?: number | null;
	/** Longitude you set for the address. */
	address_lng?: number | null;
	/** Zone. Set from your account's zone map when the postal code matches one. */
	zone?: string | null;
	/** Billing address. */
	billing_address?: string | null;
	/** Warehouse Address. */
	warehouse_address?: string | null;
	/** Name of the person to deliver to or collect from. */
	deliver_to_collect_from?: string | null;
	/** Last name. */
	last_name?: string | null;
	/** Phone #. */
	phone_number?: string | null;
	/** Sender Phone #. */
	sender_phone_number?: string | null;
	/** Other Phone Numbers. */
	other_phone_numbers?: string | null;
	/** Fax #. */
	fax_number?: string | null;
	/** Email address that receives job notifications. */
	notify_email?: string | null;
	/** Instructions for the driver. */
	instructions?: string | null;
	/** Remarks. */
	remarks?: string | null;
	/** Note. */
	note?: string | null;
	/** Customer. */
	customer?: string | null;
	/** Account #. */
	account_number?: string | null;
	/** Owner name. */
	job_owner?: string | null;
	/** Department. */
	department?: string | null;
	/** Sales Person. */
	sales_person?: string | null;
	/** Identification #. */
	identification_number?: string | null;
	/** Bank Prefix. */
	bank_prefix?: string | null;
	/** Invoice #. */
	invoice_number?: string | null;
	/** Invoice amt. */
	invoice_amount?: number | null;
	/** Payment mode. */
	payment_mode?: string | null;
	/** Payment amount to collect. */
	payment_amount?: number | null;
	/** Payment amount the driver collected. */
	payment_collected?: number | null;
	/** Job fee. */
	job_fee?: string | null;
	/** Job price. */
	job_price?: number | null;
	/** Insurance price. */
	insurance_price?: number | null;
	/** Insured: `true` if the job is insured. */
	insurance_coverage?: boolean | null;
	/** Total Price. */
	total_price?: number | null;
	/** Payer type. */
	payer_type?: string | null;
	/** The job's Xero invoice. Only returned when your account pushes invoices to Xero. */
	xero_invoice?: {
		/** `true` if the job can be sent to Xero now. */
		sendable?: boolean | null;
		invoice_id?: string | null;
		invoice_number?: string | null;
		state?: string | null;
		error?: string | null;
		/** Link to the invoice in Xero. */
		url?: string | null;
	} | null;
	/** Name of the vehicle (driver) the job is assigned to. */
	assign_to?: string | null;
	/** Mobile number of the assigned driver's device. */
	driver_mobile_number?: string | null;
	/** ID of the group the job belongs to. */
	group_id?: string | null;
	/** Name of the group the job belongs to. */
	group_name?: string | null;
	/** Code of the group the job belongs to. */
	group_code?: string | null;
	/** Names of the job's contractor groups, separated by commas. */
	contractor_group_name?: string | null;
	/** IDs of the job's contractor groups, each as an object like `{"$oid": "5b22055510c92b1a046ece09"}`. Replaced by `contractor_groups` when your account has contractor groups on. */
	contractor_group_ids?: Array<{
		$oid?: string | null;
	}> | null;
	/** The job's contractor groups. Only returned when your account has contractor groups on. */
	contractor_groups?: Array<{
		id?: string | null;
		name?: string | null;
	}> | null;
	/** Depot. */
	depot?: string | null;
	/** Depot Contact. */
	depot_contact?: string | null;
	/** Depot Contact No. */
	depot_contact_no?: string | null;
	/** Depot Address. */
	depot_address?: string | null;
	/** Run #. */
	run_number?: string | null;
	/** Vehicle type the job needs. */
	vehicle_type?: string | null;
	/** Priority. */
	priority?: number | null;
	/** Service type. */
	service_type?: string | null;
	/** `true` for an on-demand job. */
	on_demand?: boolean | null;
	/** Reschedule: `true` if a failed job is automatically moved to the next day. */
	auto_reschedule?: boolean | null;
	/** Source: where the job came from. Free text. */
	source?: string | null;
	/** Carrier. */
	carrier?: string | null;
	/** Door. */
	door?: string | null;
	/** Number of items on the job. */
	items_count?: number | null;
	/** Weight. */
	weight?: number | null;
	/** Actual Weight recorded by the driver. */
	actual_weight?: number | null;
	/** Parcel width in centimetres. */
	parcel_width?: number | null;
	/** Parcel length in centimetres. */
	parcel_length?: number | null;
	/** Parcel height in centimetres. */
	parcel_height?: number | null;
	/** Volume in cubic metres (CBM). Worked out from the parcel dimensions when all three are set. */
	cubic_meters?: number | null;
	/** Same value as `cubic_meters`. */
	cubic_meter?: number | null;
	/** Boxes. */
	boxes?: string | null;
	/** Cartons. */
	cartons?: number | null;
	/** Pieces. */
	pieces?: number | null;
	/** Envelopes. */
	envelopes?: number | null;
	/** Pallets. */
	pallets?: number | null;
	/** Bins. */
	bins?: number | null;
	/** Trays. */
	trays?: number | null;
	/** Bundles. */
	bundles?: number | null;
	/** Rolls. */
	rolls?: number | null;
	/** Labels. */
	number_of_shipping_labels?: number | null;
	/** Actual Crates recorded by the driver. */
	actual_crates?: number | null;
	/** Actual Pallets recorded by the driver. */
	actual_pallets?: number | null;
	/** Actual Utilization recorded by the driver. */
	actual_utilization?: number | null;
	/** Temperature recorded by the driver. */
	temperature?: number | null;
	/** Hold Time recorded by the driver. */
	hold_time?: number | null;
	/** Serial # recorded by the driver. */
	serial_number?: string | null;
	/** Link to a file attached to the job. */
	attachment_url?: string | null;
	/** Reason the driver gave, usually for a failed job. */
	reason?: string | null;
	/** Received by: name of the person who received or handed over the goods. */
	received_by_sent_by?: string | null;
	/** When the driver submitted proof of delivery. */
	pod_at?: string | null;
	/** Time of `pod_at`, as `hh:mm AM/PM`. */
	pod_time?: string | null;
	/** Latitude where the driver submitted POD, or an empty string. */
	pod_lat?: (number | string) | null;
	/** Longitude where the driver submitted POD, or an empty string. */
	pod_lng?: (number | string) | null;
	/** Address where the driver submitted POD. */
	pod_address?: string | null;
	/** When the recipient signed. */
	signed_at?: string | null;
	/** Link to the signature image. Expires after 15 minutes. */
	signature_file_url?: string | null;
	/** Link to the signature the recipient made on their own phone. Expires after 15 minutes. */
	recipient_sender_device_signature_file_url?: string | null;
	/** Name the recipient entered when signing on their own phone. */
	recipient_sender_device_signed_by?: string | null;
	/** When the recipient signed on their own phone. */
	recipient_sender_device_pod_at?: string | null;
	/** Link to POD photo 1. `photo_2_file_url` to `photo_10_file_url` are returned the same way. Links expire after 15 minutes. */
	photo_1_file_url?: string | null;
	/** When photo 1 was taken. `photo_2_at` to `photo_10_at` are returned the same way. */
	photo_1_at?: string | null;
	/** When the driver confirmed the photo preview. */
	photo_preview_ack_at?: string | null;
	/** Latitude where the driver confirmed the photo preview. */
	photo_preview_ack_lat?: number | null;
	/** Longitude where the driver confirmed the photo preview. */
	photo_preview_ack_lng?: number | null;
	/** Mass POD Submission: `true` if POD was submitted for several jobs at once. */
	mass_pod?: boolean | null;
	/** `true` if the device's GPS was on when POD was submitted. */
	pod_gps_status?: boolean | null;
	/** `true` if the app had location permission when POD was submitted. */
	pod_gps_permission?: boolean | null;
	/** When the driver confirmed submitting POD outside the job's geofence. */
	geofence_ack_at?: string | null;
	/** Latitude of that confirmation. */
	geofence_ack_lat?: number | null;
	/** Longitude of that confirmation. */
	geofence_ack_lng?: number | null;
	/** When the driver arrived at the address. */
	arrived_at?: string | null;
	/** Latitude where the driver arrived. */
	arrived_lat?: number | null;
	/** Longitude where the driver arrived. */
	arrived_lng?: number | null;
	/** Address where the driver arrived. */
	arrived_address?: string | null;
	/** When the driver's device was last tracked at the address. */
	address_tracked_at?: string | null;
	/** When the driver texted the recipient from the app. */
	texted_at?: string | null;
	/** When the driver called the recipient from the app. */
	called_at?: string | null;
	/** When the driver started heading to the delivery address. */
	head_to_delivery_at?: string | null;
	/** Goods Service Rating the recipient gave. */
	goods_service_rating?: number | null;
	/** Driver Rating the recipient gave. */
	driver_rating?: number | null;
	/** Feedback Remarks the recipient gave. */
	customer_feedback?: string | null;
	/** Pick-up jobs only. Name of the person to pick up from. */
	pick_up_from?: string | null;
	/** Pick-up jobs only. Pick-up time. Free text. */
	pick_up_time?: string | null;
	/** Pick-up jobs only. Full pick-up address. */
	pick_up_address?: string | null;
	/** Pick-up jobs only. Pick-up address line 1. */
	pick_up_address_1?: string | null;
	/** Pick-up jobs only. Pick-up address line 2. */
	pick_up_address_2?: string | null;
	/** Pick-up jobs only. Pick-up address line 3. */
	pick_up_address_3?: string | null;
	/** Pick-up jobs only. */
	pick_up_city?: string | null;
	/** Pick-up jobs only. */
	pick_up_state?: string | null;
	/** Pick-up jobs only. */
	pick_up_country?: string | null;
	/** Pick-up jobs only. Pick-up postal or zip code. */
	pick_up_postal_code?: string | null;
	/** Pick-up jobs only. Set from your account's zone map when the pick-up postal code matches one. */
	pick_up_zone?: string | null;
	/** Pick-up jobs only. Latitude you set for the pick-up address. */
	pick_up_lat?: number | null;
	/** Pick-up jobs only. Longitude you set for the pick-up address. */
	pick_up_lng?: number | null;
	/** Pick-up jobs only. Driver who picked the job up. */
	pick_up_assign_to?: string | null;
	/** Pick-up jobs only. Reason recorded at pick-up. */
	pick_up_reason?: string | null;
	/** Pick-up jobs only. Reason from the most recent failed attempt. */
	last_reason?: string | null;
	/** Pick-up jobs only. Number of failed pick-up attempts. */
	pick_up_failed_count?: number | null;
	/** Pick-up jobs only. Number of failed delivery attempts after pick-up. */
	deliver_failed_count?: number | null;
	/** Pick-up jobs only. When Detrack received the job. */
	info_received_at?: string | null;
	/** Pick-up jobs only. When the job was scheduled. */
	scheduled_at?: string | null;
	/** Pick-up jobs only. When the driver started heading to the pick-up address. */
	head_to_pick_up_at?: string | null;
	/** Pick-up jobs only. When the goods were picked up. */
	pick_up_at?: string | null;
	/** Pick-up jobs only. When the goods arrived at the warehouse. */
	at_warehouse_at?: string | null;
	/** Pick-up jobs only. When the job went out for delivery. */
	out_for_delivery_at?: string | null;
	/** Pick-up jobs only. When the job was cancelled. */
	canceled_at?: string | null;
	/** Pick-up jobs only. Latitude where the driver submitted pick-up POD. */
	pick_up_pod_lat?: number | null;
	/** Pick-up jobs only. Longitude where the driver submitted pick-up POD. */
	pick_up_pod_lng?: number | null;
	/** Pick-up jobs only. Address where the driver submitted pick-up POD. */
	pick_up_pod_address?: string | null;
	/** Pick-up jobs only. Link to the pick-up signature image. Expires after 15 minutes. */
	pick_up_signature_file_url?: string | null;
	/** Pick-up jobs only. Link to pick-up photo 1. `pick_up_photo_2_file_url` to `pick_up_photo_10_file_url` are returned the same way. Links expire after 15 minutes. */
	pick_up_photo_1_file_url?: string | null;
	/** Pick-up jobs only. `true` if pick-up POD was submitted for several jobs at once. */
	pick_up_mass_pod?: boolean | null;
	/** Pick-up jobs only. `true` if the device's GPS was on at pick-up. */
	pick_up_pod_gps_status?: boolean | null;
	/** Pick-up jobs only. `true` if the app had location permission at pick-up. */
	pick_up_pod_gps_permission?: boolean | null;
	/** Pick-up jobs only. When the driver confirmed submitting pick-up POD outside the geofence. */
	pick_up_geofence_ack_at?: string | null;
	/** Pick-up jobs only. Latitude of that confirmation. */
	pick_up_geofence_ack_lat?: number | null;
	/** Pick-up jobs only. Longitude of that confirmation. */
	pick_up_geofence_ack_lng?: number | null;
	/** When the driver confirmed the pick-up photo preview. */
	pick_up_photo_preview_ack_at?: string | null;
	/** Latitude of that confirmation. */
	pick_up_photo_preview_ack_lat?: number | null;
	/** Longitude of that confirmation. */
	pick_up_photo_preview_ack_lng?: number | null;
	/** Pick-up jobs only, when your account has contractor groups on. The contractor group doing the pick-up. */
	pick_up_contractor_group?: {
		id?: string | null;
		name?: string | null;
	} | null;
	/** Pick-up jobs only, when your account has contractor groups on. The contractor group doing the delivery. */
	delivery_contractor_group?: {
		id?: string | null;
		name?: string | null;
	} | null;
	/** Pick-up jobs only. Name of the pick-up contractor group. */
	pick_up_contractor_group_name?: string | null;
	/** Pick-up jobs only. Name of the delivery contractor group. */
	delivery_contractor_group_name?: string | null;
	items?: Array<DetrackItem> | null;
	milestones?: Array<DetrackMilestone> | null;
};

export type DetrackJobRef = {
	do_number?: string | null;
	date?: string | null;
	type?: string | null;
};

export type DetrackJobRowResult = DetrackJobRef & {
	ok?: boolean | null;
};

export type DetrackLinks = {
	first?: string | null;
	last?: string | null;
	next?: string | null;
	prev?: string | null;
};

export type DetrackMilestone = {
	status?: string | null;
	assign_to?: string | null;
	reason?: string | null;
	pod_at?: string | null;
	created_at?: string | null;
	user_name?: string | null;
};

export type DetrackPlannedJob = {
	id?: string | null;
	type?: string | null;
	status?: string | null;
	do_number?: string | null;
	address?: string | null;
	deliver_to_collect_from?: string | null;
	phone_number?: string | null;
	time_window_from?: string | null;
	time_window_to?: string | null;
	job_sequence?: number | null;
	eta_time?: string | null;
	run_number?: string | null;
	service_time?: number | null;
	geocoded_lat?: number | null;
	geocoded_lng?: number | null;
	has_latlng?: boolean | null;
};

export type DetrackRouteList = {
	data?: Array<DetrackRoutePlan> | null;
	links?: DetrackLinks | null;
	total_count?: number | null;
};

export type DetrackRoutePlan = {
	id?: string | null;
	name?: string | null;
	date?: string | null;
	mode?: string | null;
	/** Plan status: `new` or `routing_in_progress` while optimizing, then `to_be_confirm`, `routing_completed`, or `routing_failed`. See [Route status](/concepts/routes#route-status). */
	status?: string | null;
	message?: string | null;
	/** One of the plan's vehicles. Use `planned_routes[].vehicle` to see which vehicle drives which route. */
	vehicle?: Record<string, DetrackJsonValue> | null;
	job_ids?: Array<string> | null;
	depot_location?: DetrackDepot | null;
	end_depot_location?: DetrackDepot | null;
	/** Meters, across all vehicles. */
	total_distance?: number | null;
	/** Seconds, across all vehicles. */
	total_time?: number | null;
	total_planned?: number | null;
	total_unplanned?: number | null;
	type?: string | null;
	/** Only while the plan is still optimizing (`new` or `routing_in_progress`): the jobs being planned, in place of `planned_routes`. */
	jobs?: Array<DetrackPlannedJob> | null;
	/** One entry per vehicle, once optimization has finished. */
	planned_routes?: Array<DetrackVehicleRoute> | null;
	/** Jobs that couldn't be placed on any vehicle. */
	unplanned_jobs?: Array<DetrackPlannedJob> | null;
};

export type DetrackVehicleCheckSubmission = {
	id?: string | null;
	organisation_id?: string | null;
	vehicle_checklist_id?: string | null;
	/** Name of the checklist the driver filled in. */
	vehicle_checklist_name?: string | null;
	/** ID of the vehicle the check was submitted for. */
	trackable_id?: string | null;
	/** Name of the vehicle when the check was submitted. It doesn't change if you rename the vehicle later. */
	trackable_name?: string | null;
	/** The vehicle's Detrack ID. */
	detrack_id?: string | null;
	/** When the driver opened the checklist. */
	started_at?: string | null;
	/** When the driver submitted the checklist. */
	created_at?: string | null;
	updated_at?: string | null;
	/** Number of pass/fail questions answered as passed. */
	passed_item_count?: number | null;
	/** Number of pass/fail questions answered as failed. */
	failed_item_count?: number | null;
	/** Name the driver signed with. */
	signature_name?: string | null;
	/** Temporary download link for the driver's signature image, or `null`. Expires about 15 minutes after the response. */
	signature_url?: string | null;
	/** Whether the checklist needs a manager to approve each submission. */
	vehicle_checklist_is_approval?: boolean | null;
	/** `approved` or `pending` when the checklist needs approval. `null` when it doesn't. */
	approval_status?: string | null;
	/** ID of the user who approved it. Empty string if not approved. */
	approval_user_id?: string | null;
	approval_user_name?: string | null;
	approval_user_email?: string | null;
	approval_date?: string | null;
	items?: Array<DetrackVehicleCheckSubmissionItem> | null;
};

/** The driver's answer to one checklist question. */
export type DetrackVehicleCheckSubmissionItem = {
	id?: string | null;
	/** ID of the checklist question. */
	vehicle_checklist_item_id?: string | null;
	/** The question as it was worded when the driver submitted. */
	vehicle_checklist_item_name?: string | null;
	/** The answer, always as a string. Pass/fail questions answer `"true"` (pass) or `"false"` (fail). Numeric, dropdown, and text questions answer with the value the driver entered or picked. */
	value?: string | null;
	/** Notes the driver added to the answer. */
	notes?: string | null;
	/** Temporary download link for the first photo, or `null`. Expires about 15 minutes after the response. */
	photo_1_url?: string | null;
	/** Temporary download link for the second photo, or `null`. */
	photo_2_url?: string | null;
	/** Temporary download link for the third photo, or `null`. */
	photo_3_url?: string | null;
	/** Temporary download link for the fourth photo, or `null`. */
	photo_4_url?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
};

/** One vehicle's route within a plan. */
export type DetrackVehicleRoute = {
	id?: string | null;
	vrp_id?: string | null;
	name?: string | null;
	date?: string | null;
	/** Vehicle route status: `to_be_confirm`, `route_assigned`, `route_assigned_without_driver`, or `unplanned_jobs`. See [Route status](/concepts/routes#route-status). */
	status?: string | null;
	/** The vehicle and its driver details. */
	vehicle?: Record<string, DetrackJsonValue> | null;
	time_window_from?: string | null;
	time_window_to?: string | null;
	start_time?: string | null;
	completion_time?: string | null;
	/** Meters. */
	total_distance?: number | null;
	/** Seconds. */
	total_time?: number | null;
	total_planned?: number | null;
	total_unplanned?: number | null;
	/** Jobs in delivery order. */
	planned_jobs?: Array<DetrackPlannedJob> | null;
	unplanned_jobs?: Array<DetrackPlannedJob> | null;
};

export type DetrackOperationInputs = {
	'contactImports.downloadSample': {
		/** File format. */
		format: 'csv' | 'xlsx';
	};
	'contactImports.get': {
		/** The `id` returned by [Import contacts](/api-reference/contacts/import). */
		id: string;
	};
	'contactImports.getLast': Record<string, never>;
	'contacts.create': {
		data: DetrackContactInputInput;
	};
	'contacts.createMany': {
		/** 1 to 100 contacts. Send more than 100 and nothing is saved. */
		data: Array<DetrackContactInputInput>;
	};
	'contacts.delete': {
		/** The contact's `id`, from [List contacts](/api-reference/contacts/list) or [Create a contact](/api-reference/contacts/create). */
		id: string;
	};
	'contacts.get': {
		/** The contact's `id`, from [List contacts](/api-reference/contacts/list) or [Create a contact](/api-reference/contacts/create). */
		id: string;
	};
	'contacts.list': {
		/** Page number. */
		page?: number;
		/** Records per page. Values above 100 are clamped to 100. */
		limit?: number;
		/** Search text. Matches `deliver_to_collect_from`, `last_name`, or `company_name` (partial, case-insensitive). */
		q?: string;
		/** Comma-separated fields to sort by, using the field names in the response. Prefix a field with `-` for descending, for example `-company_name`. */
		sort?: string;
	};
	'contacts.update': {
		/** The contact's `id`, from [List contacts](/api-reference/contacts/list) or [Create a contact](/api-reference/contacts/create). */
		id: string;
		data: DetrackContactInputInput;
	};
	'depots.create': {
		data: DetrackDepotInputInput;
	};
	'depots.createMany': {
		/** Only the first 100 items are processed. Any beyond that are ignored without an error. */
		data: Array<DetrackDepotInputInput>;
	};
	'depots.deleteMany': {
		/** Only the first 100 items are processed. Any beyond that are ignored without an error. */
		data: Array<{
			name: string;
		}>;
	};
	'depots.get': {
		/** The exact name as it appears in Detrack. The client URL-encodes it. */
		name: string;
	};
	'depots.list': {
		/** Page number. */
		page?: number;
		/** Records per page. The API doesn't cap it, but keep it to 100 or fewer. */
		limit?: number;
	};
	'depots.updateMany': {
		/** Only the first 100 items are processed. Any beyond that are ignored without an error. */
		data: Array<{
			/** Name of the depot to update. */
			name: string;
			data: DetrackDepotPatchInput;
		}>;
	};
	'jobs.create': {
		data: DetrackJobCreateInputInput;
	};
	'jobs.createMany': {
		/** Only the first 100 items are processed. Any beyond that are ignored without an error. */
		data: Array<DetrackJobCreateInputInput>;
	};
	'jobs.delete': {
		/** DO number of the job. */
		do_number: string;
		/** Job date (`YYYY-MM-DD`). If several jobs share the DO number and you leave this out, the one with the latest date is used. */
		date?: string;
		/** Job type. */
		type?: 'Delivery' | 'Collection';
	};
	'jobs.deleteMany': {
		/** Only the first 100 items are processed. Any beyond that are ignored without an error. */
		data: Array<DetrackJobRefInput>;
	};
	'jobs.downloadDocument': {
		/** DO number of the job. */
		do_number: string;
		/** Job date (`YYYY-MM-DD`). If several jobs share the DO number and you leave this out, the one with the latest date is used. */
		date?: string;
		/** Job type. */
		type?: 'Delivery' | 'Collection';
		/** File format. Always send it, so the downloaded file gets the right extension. */
		format?: 'pdf' | 'tiff';
		/** Document type. `shipping-label` is singular here; bulk export uses `shipping-labels`. */
		document?: 'pod' | 'shipping-label';
	};
	'jobs.get': {
		/** DO number of the job. */
		do_number: string;
		/** Job date (`YYYY-MM-DD`). If several jobs share the DO number and you leave this out, the one with the latest date is used. */
		date?: string;
		/** Job type. */
		type?: 'Delivery' | 'Collection';
	};
	'jobs.list': {
		/** Page number. */
		page?: number;
		/** Records per page. The API doesn't cap it, but keep it to 100 or fewer. */
		limit?: number;
		/** Comma-separated fields to sort by. Prefix a field with `-` for descending, for example `-created_at`. Allowed: `do_number`, `start_date`, `date`, `created_at`, `assign_to`, `status`, `job_sequence`, `job_time`, `customer`. Other fields are ignored. */
		sort?: string;
		/** Filter by job date (`YYYY-MM-DD`). */
		date?: string;
		/** Filter by job type. */
		type?: 'Delivery' | 'Collection';
		/** Filter by assigned driver name. Send it empty to list unassigned jobs. */
		assign_to?: string;
		/** Filter by status. Separate several with commas, for example `dispatched,completed`. */
		status?: string;
		/** Filter by exact DO number. */
		do_number?: string;
		/** Free-text search. With `date`, it matches DO number, recipient name, address, assignee, zone, and item description (partial, case-insensitive) or the exact tracking number; email isn't searched, and `status` must be a single exact value (or `unassigned`). When `query` is set, `do_number`,… */
		query?: string;
	};
	'jobs.reattempt': {
		data: DetrackJobRefInput & {
			/** Date for the new attempt. Defaults to today. */
			new_date?: string;
		};
	};
	'jobs.search': {
		/** Page number. */
		page?: number;
		/** Records per page. The API doesn't cap it, but keep it to 100 or fewer. */
		limit?: number;
		/** Comma-separated fields to sort by. Prefix a field with `-` for descending, for example `-created_at`. Allowed: `do_number`, `start_date`, `date`, `created_at`, `assign_to`, `status`, `job_sequence`, `job_time`, `customer`. Other fields are ignored. */
		sort?: string;
		data?: {
			type?: 'Delivery' | 'Collection';
			do_number?: string;
			do_numbers?: Array<string>;
			dates?: {
				from?: string;
				to?: string;
			};
			start_dates?: {
				from?: string;
				to?: string;
			};
			statuses?: Array<string>;
			reasons?: Array<string>;
			groups?: Array<{
				name?: string;
			}>;
			vehicles?: Array<{
				name?: string;
			}>;
			customer?: string;
			department?: string;
			invoice_number?: string;
			address?: string;
			deliver_to_collect_from?: string;
			order_number?: string;
			tracking_number?: string;
			zone?: string;
			run_number?: string;
			account_number?: string;
			contractor_groups?: Array<{
				name?: string;
			}>;
			/** Exact customer name. */
			customer_eq?: string;
			/** Item SKU. */
			sku?: string;
			item_description?: string;
			item_batch_number?: string;
			item_purchase_order_number?: string;
			item_serial_numbers?: string;
			item_reasons?: Array<string>;
			source?: string;
			job_type?: string;
			job_time?: string;
			time_window?: string;
			serial_number?: string;
			open_to_marketplace?: boolean;
		};
	};
	'jobs.update': {
		do_number: string;
		date?: string | null;
		type?: 'Delivery' | 'Collection' | null;
		data: DetrackJobInputInput;
	};
	'jobs.updateMany': {
		/** Only the first 100 items are processed. Any beyond that are ignored without an error. */
		data: Array<
			DetrackJobRefInput & {
				/** Set to `true` to update a job that is no longer editable, such as a completed one. */
				overwrite?: boolean;
				data: DetrackJobInputInput;
			}
		>;
	};
	'routes.get': {
		/** The exact name as it appears in Detrack. The client URL-encodes it. */
		name: string;
		/** Page number. */
		page?: number;
		/** Records per page. The API doesn't cap it, but keep it to 100 or fewer. */
		limit?: number;
	};
	'routes.list': {
		/** Route date (`YYYY-MM-DD`). */
		date: string;
		/** Page number. */
		page?: number;
		/** Records per page. The API doesn't cap it, but keep it to 100 or fewer. */
		limit?: number;
	};
	'routes.plan': {
		data: {
			/** Route name. Must be unique per date. */
			name: string;
			date: string;
			/** Names of the vehicles to plan across. Each name currently matches any vehicle whose name contains it, ignoring case (DTR-6206). */
			vehicles: Array<string>;
			/** Detrack job IDs to plan. */
			job_ids: Array<string>;
			/** Start depot. Required when `manual_depot` is `true`. */
			depot_location?: DetrackDepotLocationRefInput;
			/** End depot, in the same format as `depot_location`. */
			end_depot_location?: DetrackDepotLocationRefInput;
			mode?: 'drive' | 'light_truck' | 'medium_truck' | 'truck' | 'heavy_truck';
			/** Set to `true` to use `time_window_from` and `time_window_to` for the whole plan. When `false`, each vehicle's own working hours are used, and every vehicle must have them set. */
			manual_time_windows?: boolean;
			/** `HH:MM`, 24-hour. Required and used only when `manual_time_windows` is `true`. */
			time_window_from?: string;
			/** `HH:MM`, 24-hour. Required and used only when `manual_time_windows` is `true`. */
			time_window_to?: string;
			/** Traffic model for the routing engine: `free_flow` (default) or `approximated`. */
			traffic?: string;
			/** Maximum vehicle speed, in your account's distance unit: km/h for accounts that use kilometres, mph for accounts that use miles (converted to km/h for the routing engine). */
			max_speed?: number;
			/** Minutes per stop. */
			service_time?: number;
			manual_service_time?: boolean;
			avoid_toll?: boolean;
			manual_depot?: boolean;
			manual_end_depot?: boolean;
			retain_assignments?: boolean;
			/** Apply the plan to the jobs: each job gets its sequence, ETA, run number, and driver, and its `status` becomes `dispatched` (`out_for_delivery` in courier mode). Completed, partially completed, and failed jobs aren't changed. */
			assign_route?: boolean;
			/** With `assign_route`, jobs get their sequence, ETA, and run number, but no driver, and their `status` doesn't change. */
			vrp_exclude_send_driver?: boolean;
		};
	};
	'vehicleChecks.get': {
		/** The submission's `id`. */
		id: string;
	};
	'vehicleChecks.list': {
		/** Earliest submission date (`YYYY-MM-DD`) in your organisation's time zone, inclusive. */
		from?: string;
		/** Latest submission date (`YYYY-MM-DD`) in your organisation's time zone, inclusive. */
		to?: string;
		/** Vehicle IDs (`trackable_id`), comma-separated. Currently has no effect for a manager whose access is limited to groups. */
		assign_to?: string;
		/** Checklist IDs (`vehicle_checklist_id`), comma-separated. */
		checklist_id?: string;
		/** `fail` returns submissions with at least one failed pass/fail question. `pass` returns submissions with no failed question, which includes submissions that have no pass/fail questions at all. */
		status?: 'pass' | 'fail';
		/** Case-insensitive text to match in the vehicle name (`trackable_name`) or the checklist name. */
		q?: string;
		/** Submission IDs, comma-separated. */
		id?: string;
		/** Page number. */
		page?: number;
		/** Records per page. Values above 100 are clamped to 100. */
		limit?: number;
	};
};

export type DetrackOperationOutputs = {
	'contactImports.downloadSample': FileOutput;
	'contactImports.get': {
		data?: DetrackContactImport | null;
	};
	'contactImports.getLast': {
		data?: DetrackContactImport | null;
	};
	'contacts.create': {
		data?: DetrackContact | null;
	};
	'contacts.createMany': {
		data?: Array<DetrackContact> | null;
	};
	'contacts.delete': {
		/** Detrack accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'contacts.get': {
		data?: DetrackContact | null;
	};
	'contacts.list': {
		data?: Array<DetrackContact> | null;
		links?: DetrackLinks | null;
		total_count?: number | null;
	};
	'contacts.update': {
		data?: DetrackContact | null;
	};
	'depots.create': {
		data?: DetrackDepot | null;
	};
	'depots.createMany': {
		data?: Array<DetrackDepot> | null;
	};
	'depots.deleteMany': {
		data?: Array<DetrackDepotDeleteResult> | null;
	};
	'depots.get': {
		data?: DetrackDepot | null;
	};
	'depots.list': {
		data?: Array<DetrackDepot> | null;
		links?: DetrackLinks | null;
		total_count?: number | null;
	};
	'depots.updateMany': {
		data?: Array<DetrackDepotRowResult> | null;
	};
	'jobs.create': {
		data?: DetrackJob | null;
	};
	'jobs.createMany': {
		data?: Array<DetrackJob> | null;
	};
	'jobs.delete': {
		/** Detrack accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'jobs.deleteMany': {
		data?: Array<DetrackJobRowResult> | null;
	};
	'jobs.downloadDocument': FileOutput;
	'jobs.get': {
		data?: DetrackJob | null;
	};
	'jobs.list': {
		data?: Array<DetrackJob> | null;
		links?: DetrackLinks | null;
	};
	'jobs.reattempt': {
		data?: DetrackJob | null;
	};
	'jobs.search': {
		data?: Array<DetrackJob> | null;
		links?: DetrackLinks | null;
	};
	'jobs.update': {
		data?: DetrackJob | null;
	};
	'jobs.updateMany': {
		data?: Array<DetrackJobRowResult> | null;
	};
	'routes.get': DetrackRouteList;
	'routes.list': DetrackRouteList;
	'routes.plan':
		| {
				data?: DetrackRoutePlan | null;
		  }
		| DetrackRoutePlan;
	'vehicleChecks.get': {
		data?: DetrackVehicleCheckSubmission | null;
	};
	'vehicleChecks.list': {
		data?: Array<DetrackVehicleCheckSubmission> | null;
		links?: DetrackLinks | null;
		total_count?: number | null;
	};
};
