// Generated from the Zoho Bookings API reference (https://www.zoho.com/bookings/help/api/v1/oauthauthentication.html,
// fetched 2026-12-08); zohobookings-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type ZohoBookingsJsonValue =
	| null
	| boolean
	| number
	| string
	| ZohoBookingsJsonValue[]
	| { [key: string]: ZohoBookingsJsonValue | undefined };

export const ZOHOBOOKINGS_OPERATION_IDS = [
	'appointments.book',
	'appointments.get',
	'appointments.list',
	'appointments.reschedule',
	'appointments.update',
	'availability.list',
	'customers.create',
	'customers.delete',
	'customers.update',
	'dateOverrides.create',
	'dateOverrides.deleteMany',
	'dateOverrides.list',
	'dateOverrides.update',
	'resources.create',
	'resources.delete',
	'resources.list',
	'resources.update',
	'services.create',
	'services.delete',
	'services.list',
	'services.update',
	'staff.create',
	'staff.list',
	'workspaces.create',
	'workspaces.delete',
	'workspaces.list',
	'workspaces.update',
] as const;

export type ZohoBookingsOperationId =
	(typeof ZOHOBOOKINGS_OPERATION_IDS)[number];

export type ZohoBookingsOperationInputs = {
	'appointments.book': {
		/** The unique id of the service for which the appointment is booked. */
		service_id: string;
		staff_id?: string;
		resource_id?: string;
		group_id?: string;
		/** The starting time from which the appointment needs to be booked. (24-hour time format) format: dd-MMM-yyyy HH:mm:ss (e.g. 30-Apr-2019 22:00:00) */
		from_time: string;
		/** End time till which the resource has to be booked. Applicable only for resource booking service.(24-hour time) format: dd-MMM-yyyy HH:mm:ss (e.g. 30-Apr-2019 22:00:00) */
		to_time?: string;
		/** The timezone under which the appointment needs to be booked. */
		timezone?: string;
		/** The details of the customer which needs to be recorded for booking the appointment. They are the customer's name, email address and contact number. They must be represented as a JSON like below. e.g. {"name":"John", "email":"john@email.com", "phone_number":"9876543201"} */
		customer_details: Record<string, ZohoBookingsJsonValue>;
		/** Additional information about the appointment. */
		notes?: string;
		/** Additional details of the customer to be captured through custom fields can be recorded while booking the appointment. Assume the 7 fields for the different types of custom fields - Participant2 ( Single Line ); Description ( Multi Line ); Email ( Email ); Interests ( Checkbox ); Gender ( Radio… */
		additional_fields?: Record<string, ZohoBookingsJsonValue>;
		/** The amount a user has paid for the booking. e.g.{"cost_paid":"100.00"} */
		payment_info?: string;
	};
	'appointments.get': {
		/** The unique id of the previously booked appointment */
		booking_id: string;
	};
	'appointments.list': {
		/** The unique ID of the service for which the appointments need to be fetched. */
		service_id?: string;
		staff_id?: string;
		resource_id?: string;
		/** Start date and time from when the appointments have to be fetched format: dd-MMM-yyyy HH:mm:ss (e.g. 30-Apr-2019 22:00:00) */
		from_time?: string;
		/** End date and time until when the appointments have to be fetched format: dd-MMM-yyyy HH:mm:ss (e.g. 30-Apr-2019 22:00:00) */
		to_time?: string;
		/** Status of the appointment. It can have any one of the following values: UPCOMING, CANCEL, ONGOING, PENDING, COMPLETED, NO_SHOW, PENDING_PAYMENT, PAYMENT_FAILURE. */
		status?:
			| 'UPCOMING'
			| 'CANCEL'
			| 'ONGOING'
			| 'PENDING'
			| 'COMPLETED'
			| 'NO_SHOW'
			| 'PENDING_PAYMENT'
			| 'PAYMENT_FAILURE';
		page?: number;
		/** Indicates how many appointments are returned on each page. Learn more in the Notes section. */
		per_page?: number;
		/** If true, fetches custom fields. values: true, false */
		need_customer_more_info?: string;
		/** Denotes name of the customer. Fetches appointments that contains this particular customer's name. */
		customer_name?: string;
		/** Denotes email address of the customer. Fetches appointments that contains this particular customer's email address. */
		customer_email?: string;
		/** Denotes contact number of the customer. Fetches appointments that contains this particular customer's phone number. Note: All the above customer parameters are fetched based on 'contains' logic and not 'equal to' logic. That is, they are searched if the passed value is present, rather than… */
		customer_phone_number?: string;
		/** Start date and time from when the appointments booked should be fetched. Format: dd-MMM-yyyy HH:mm:ss (e.g. 30-Apr-2019 22:00:00) */
		appointment_created_from?: string;
		/** End date and time until when the appointments booked should be fetched. Format: dd-MMM-yyyy HH:mm:ss (e.g. 30-Apr-2019 22:00:00) */
		appointment_created_till?: string;
	};
	'appointments.reschedule': {
		/** The unique id of the previously booked appointment. */
		booking_id: string;
		staff_id?: string;
		group_id?: string;
		start_time?: string;
	};
	'appointments.update': {
		/** The unique id of the previously booked appointment */
		booking_id: string;
		/** The action to perform. Possible values: completed , cancel , noshow , edit_appointment_info . */
		action: string;
		/** Use the notes key to update appointment notes and the custom_fields key to update custom booking fields. Pass the booking field labels as keys and their corresponding values as key-value pairs inside the data object. */
		data?: Record<string, ZohoBookingsJsonValue>;
	};
	'availability.list': {
		/** The unique id of the service for which availability is to be fetched. */
		service_id: string;
		staff_id?: string;
		group_id?: string;
		resource_id?: string;
		/** Date for which availability is to be fetched. Format: dd-MMM-yyyy . Mandatory if date_list is not specified. */
		selected_date?: string;
		/** A JSON array of dates for which availability is to be fetched. A maximum of 31 dates can be specified in a single request. Dates must be in dd-MMM-yyyy format, and the array must be URL-encoded. Applicable only to group services. */
		date_list?: Array<string>;
		/** A JSON object returns available slots if time zone is specified. If not specified, the business time zone is used. Example: {"timezone":"Asia/Kolkata"} */
		additional_fields?: Record<string, ZohoBookingsJsonValue>;
	};
	'customers.create': {
		customerMap: {
			ID?: string;
			name?: string;
			first_name?: string;
			last_name?: string;
			email?: string;
			contact_number?: string;
			phone_number?: string;
		};
	};
	'customers.delete': {
		customerMap: {
			ID: string;
			name?: string;
			first_name?: string;
			last_name?: string;
			email?: string;
			contact_number?: string;
			phone_number?: string;
		};
	};
	'customers.update': {
		customerMap: {
			ID: string;
			name?: string;
			first_name?: string;
			last_name?: string;
			email?: string;
			contact_number?: string;
			phone_number?: string;
		};
	};
	'dateOverrides.create': {
		/** Specifies for which the override is created. Allowed values: business, staff, resource. */
		availability_for: 'business' | 'staff' | 'resource';
		/** ID of the staff or resource for which the override is created. This parameter is not required when availability_for is business. */
		availability_for_id: string;
		/** List of date overrides to be created. */
		overrides: Array<Record<string, ZohoBookingsJsonValue>>;
	};
	'dateOverrides.deleteMany': {
		ids: Array<string>;
	};
	'dateOverrides.list': {
		/** Specifies for which the override is created. Allowed values: business, staff, resource. */
		availability_for: 'business' | 'staff' | 'resource';
		/** ID of the staff or resource for which the override is created. This parameter is not required when availability_for is business. */
		availability_for_id: string;
		/** Specifies whether the override marks as unavailable or adds extra availability. Allowed values: unavailability, additional_availability. */
		type?: string;
		/** Start time of the period for which date overrides are to be retrieved. */
		from_time?: string;
		/** End time of the period for which date overrides are to be retrieved. */
		to_time?: string;
		/** Specifies the page number used to retrieve date overrides. Each page returns up to 50 overrides. */
		page?: number;
		from_date?: string;
		to_date?: string;
	};
	'dateOverrides.update': {
		/** ist of date overrides to be updated. */
		overrides: Array<Record<string, ZohoBookingsJsonValue>>;
	};
	'resources.create': {
		resourceMap: {
			id?: string;
			name: string;
			description?: string;
			assigned_workspaces: Array<string>;
			assigned_services?: Array<string>;
			ignorePastAppointments?: boolean;
		};
	};
	'resources.delete': {
		resourceMap: {
			id: string;
			name?: string;
			description?: string;
			assigned_workspaces?: Array<string>;
			assigned_services?: Array<string>;
			ignorePastAppointments?: boolean;
		};
	};
	'resources.list': {
		/** The unique id of the resource which needs to be fetched. */
		resource_id?: string;
		/** The unique id of the service under which resources needs to be fetched. */
		service_id?: string;
	};
	'resources.update': {
		resourceMap: {
			id: string;
			name?: string;
			description?: string;
			assigned_workspaces?: Array<string>;
			assigned_services?: Array<string>;
			ignorePastAppointments?: boolean;
		};
	};
	'services.create': {
		/** Name of the service. */
		name: string;
		/** Unique ID of the workspace where the service is created. */
		workspace_id: string;
		/** Duration of the service in minutes. The default value is 30. */
		duration?: number;
		/** Type of service to create. Possible values: one_on_one , resource , class , or collective . The values are not case-sensitive. If no value is provided, a one_on_one service will be created by default. */
		service_type?: string;
		/** Cost of the service. The default value is 0. */
		cost?: number;
		/** Buffer time before the service (in minutes). */
		pre_buffer?: number;
		/** Buffer time after the service (in minutes). */
		post_buffer?: number;
		/** Description of the service. */
		description?: string;
		/** Unique IDs of the staff members assigned to the service. For group service, exactly one staff ID must be specified. */
		assigned_staffs?: string;
		/** The resources assigned to the service. */
		assigned_resources?: string;
		/** The mode in which the appointment is conducted. Possible values: online , offline */
		meeting_mode?: string;
		/** Optional--> when meeting_mode is offline Possible values:"" (empty string) , In-person location value belonging to the same workspace Mandatory--> when meeting_mode is online Possible values: zohomeeting, zoom,teams,gmeet */
		meeting_type?: string;
		/** Visibility of the service. Possible values: public or private . */
		visibility?: string;
		/** Contains the configuration details of a group service. Mandatory when service_type is set to class . Refer to group booking parameters below. */
		group_booking?: string;
		/** Contains the list of staff groups assigned to a collective service. Mandatory when service_type is set to collective . Refer to staff group parameters below. */
		staff_groups?: Array<Record<string, ZohoBookingsJsonValue>>;
	};
	'services.delete': {
		/** Unique ID of the service to be deleted. */
		id: string;
	};
	'services.list': {
		/** The unique id of the workspace whose services need to be fetched. */
		workspace_id: string;
		/** The unique id of the service under a specified workspace which needs to be fetched. */
		service_id?: string;
		/** The unique id of the staff under a specified service which needs to be fetched. */
		staff_id?: string;
	};
	'services.update': {
		/** Unique ID of the service. */
		id: string;
		/** Updated name of the service. */
		name?: string;
		/** Updated duration in minutes. */
		duration?: number;
		/** Updated cost. */
		cost?: number;
		/** Updated buffer time before the service. */
		pre_buffer?: number;
		/** Updated buffer time after the service. */
		post_buffer?: number;
		/** Description of the service. */
		description?: string;
		/** The staffs assigned to the service. */
		assigned_staffs?: string;
		/** The status of the service. Allowed values are "active" and "in_active". */
		status?: string;
		/** The mode in which the appointment is conducted. Possible values: online,offline */
		meeting_mode?: string;
		/** Optional--> when meeting_mode is offline Possible values:"" (empty string) , In-person location value belonging to the same workspace Mandatory--> when meeting_mode is online Possible values: zohomeeting, zoom,teams,gmeet */
		meeting_type?: string;
		/** Specifies the visibility of the service. Allowed values: public, private. */
		visibility?: string;
		/** Contains the email notification settings for the service. */
		mail_notifications?: string;
	};
	'staff.create': {
		/** The name of the staff */
		name: string;
		/** The email id of the staff */
		email: string;
		/** The gender of the staff */
		gender?: string;
		/** The role of the staff. It can take any of the these values - Admin, Manager, Staff. */
		role?: string;
		/** The date of birth of the staff format: dd-MMM-yyyy HH:mm:ss (e.g. 30-Apr-2019 22:00:00) (or) dd-MMM-yyyy hh:mm:ss (e.g. 30-Apr-2019 10:00:00 PM) */
		dob?: string;
		/** The phone number of the staff */
		phone?: string;
		/** The designation of the staff */
		designation?: string;
		/** The services that the staff has been assigned to. You can send a single service or a list of services in the below format. ["service_id"] (OR) ["service_id_1", service_id_2"] */
		assigned_services?: Array<string>;
	};
	'staff.list': {
		/** The unique id of the staff which must be fetched. */
		staff_id?: string;
		/** The unique id if the service which must be fetched. */
		service_id?: string;
		/** Unique email address of the staff whose details must be fetched. Note: This parameter is fetched based on 'contains' logic and not 'equal to' logic. That is, staff emails are searched if the passed value is present rather than requiring an exact match. */
		staff_email?: string;
		/** The unique id of the workspace . */
		workspace_id?: string;
	};
	'workspaces.create': {
		/** The name of the workspace to be created */
		name: string;
	};
	'workspaces.delete': {
		/** The unique id of the workspace to be deleted */
		workspaceId: string;
		/** Allowed values: true, false If true, workspace will be deleted even if past appointments are present. If false, workspace will not be deleted if past appointments are present. (when no value is passed, false will be the default) Refer to the Points to Consider section to learn more. */
		ignorePastAppointment?: boolean;
	};
	'workspaces.list': {
		/** The unique id of the workspace which needs to be fetched. */
		workspace_id?: string;
	};
	'workspaces.update': {
		workspaceId: string;
		dataMap: {
			name?: string;
			status?: string;
			description?: string;
		};
	};
};

export type ZohoBookingsOperationOutputs = {
	'appointments.book': Record<string, ZohoBookingsJsonValue>;
	'appointments.get': Record<string, ZohoBookingsJsonValue>;
	'appointments.list': Record<string, ZohoBookingsJsonValue>;
	'appointments.reschedule': Record<string, ZohoBookingsJsonValue>;
	'appointments.update': Record<string, ZohoBookingsJsonValue>;
	'availability.list': {
		response?: {
			returnvalue?: {
				reponse?: boolean | null;
				response?: boolean | null;
				data?: Array<string> | Record<string, Array<string> | string> | null;
				time_zone?: string | null;
			} | null;
			status?: string | null;
		} | null;
	};
	'customers.create': {
		response?: {
			returnvalue?: {
				response?: Array<{
					id?: string | null;
					name?: string | null;
					email?: string | null;
					contact_number?: string | null;
					type?: string | null;
					status?: string | null;
				}> | null;
			} | null;
			status?: string | null;
		} | null;
	};
	'customers.delete': {
		response?: {
			returnvalue?: {
				message?: string | null;
				status?: string | null;
			} | null;
			status?: string | null;
		} | null;
	};
	'customers.update': {
		response?: {
			returnvalue?: {
				id?: string | null;
				name?: string | null;
				email?: string | null;
				contact_number?: string | null;
				type?: string | null;
				status?: string | null;
			} | null;
			status?: string | null;
		} | null;
	};
	'dateOverrides.create': {
		response?: {
			returnvalue?: {
				availability_for?: string | null;
				availability_for_id?: string | null;
				overrides?: Array<{
					id?: string | null;
					type?: string | null;
					mode?: string | null;
					dates?: Array<string> | null;
					all_day?: boolean | null;
					available_times?: Array<{
						from_time?: string | null;
						to_time?: string | null;
					}> | null;
					reason?: string | null;
				}> | null;
			} | null;
			status?: string | null;
		} | null;
	};
	'dateOverrides.deleteMany': {
		response?: {
			returnvalue?: {
				ids?: Array<string> | null;
				message?: string | null;
			} | null;
			status?: string | null;
		} | null;
	};
	'dateOverrides.list': {
		response?: {
			returnvalue?: {
				availability_for?: string | null;
				availability_for_id?: string | null;
				overrides?: Array<{
					id?: string | null;
					type?: string | null;
					mode?: string | null;
					dates?: Array<string> | null;
					all_day?: boolean | null;
					available_times?: Array<{
						from_time?: string | null;
						to_time?: string | null;
					}> | null;
					reason?: string | null;
				}> | null;
				next_page_available?: boolean | null;
			} | null;
			status?: string | null;
		} | null;
	};
	'dateOverrides.update': Record<string, ZohoBookingsJsonValue>;
	'resources.create': {
		response?: {
			returnvalue?: {
				message?: string | null;
				status?: string | null;
			} | null;
			status?: string | null;
		} | null;
	};
	'resources.delete': {
		response?: {
			returnvalue?: {
				message?: string | null;
				status?: string | null;
			} | null;
			status?: string | null;
		} | null;
	};
	'resources.list': {
		response?: {
			returnvalue?: {
				data?: Array<{
					name?: string | null;
					id?: string | null;
				}> | null;
			} | null;
			status?: string | null;
		} | null;
	};
	'resources.update': {
		response?: {
			returnvalue?: {
				message?: {
					id?: number | null;
					name?: string | null;
					description?: string | null;
					assigned_workspaces?: Array<number> | null;
					assigned_services?: Array<number> | null;
					user_in_charge?: string | null;
					status?: string | null;
				} | null;
				result_message?: string | null;
				status?: string | null;
			} | null;
			status?: string | null;
		} | null;
	};
	'services.create': {
		response?: {
			returnvalue?: {
				status?: string | null;
				message?: string | null;
				data?: {
					id?: string | null;
				} | null;
			} | null;
			status?: string | null;
		} | null;
	};
	'services.delete': Record<string, ZohoBookingsJsonValue>;
	'services.list': {
		response?: {
			returnvalue?: {
				data?: Array<{
					duration?: string | null;
					buffertime?: string | null;
					embed_url?: string | null;
					service_type?: string | null;
					price?: number | null;
					assigned_staffs?: Array<string> | null;
					name?: string | null;
					let_customer_select_staff?: boolean | null;
					description?: string | null;
					currency?: string | null;
					id?: string | null;
					assigned_workspace?: string | null;
				}> | null;
			} | null;
			status?: string | null;
		} | null;
	};
	'services.update': Record<string, ZohoBookingsJsonValue>;
	'staff.create': Record<string, ZohoBookingsJsonValue>;
	'staff.list': Record<string, ZohoBookingsJsonValue>;
	'workspaces.create': Record<string, ZohoBookingsJsonValue>;
	'workspaces.delete': Record<string, ZohoBookingsJsonValue>;
	'workspaces.list': Record<string, ZohoBookingsJsonValue>;
	'workspaces.update': Record<string, ZohoBookingsJsonValue>;
};
