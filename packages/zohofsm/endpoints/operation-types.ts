// Generated from the ZohoFSM API reference (https://www.zoho.com/fsm/developer/help/api/,
// fetched 2026-12-08); zohofsm-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type ZohoFSMJsonValue =
	| null
	| boolean
	| number
	| string
	| ZohoFSMJsonValue[]
	| { [key: string]: ZohoFSMJsonValue | undefined };

export const ZOHOFSM_OPERATION_IDS = [
	'appointments.approveRejectServiceAppointment',
	'appointments.create',
	'appointments.delete',
	'appointments.dispatchAppointment',
	'appointments.get',
	'appointments.list',
	'appointments.reschedule',
	'appointments.scheduleAppointment',
	'appointments.update',
	'assets.create',
	'assets.delete',
	'assets.get',
	'assets.list',
	'assets.update',
	'companies.create',
	'companies.delete',
	'companies.get',
	'companies.list',
	'companies.update',
	'contacts.create',
	'contacts.delete',
	'contacts.get',
	'contacts.list',
	'contacts.update',
	'estimates.create',
	'estimates.delete',
	'estimates.get',
	'estimates.list',
	'estimates.update',
	'invoices.create',
	'invoices.list',
	'invoices.sendInvoice',
	'notifications.send',
	'requests.create',
	'requests.delete',
	'requests.get',
	'requests.list',
	'requests.transitions',
	'requests.update',
	'services.create',
	'services.delete',
	'services.get',
	'services.list',
	'services.update',
	'users.assignSkillUser',
	'users.assignTerritoryUser',
	'users.create',
	'users.delete',
	'users.fetchAvailableServiceResources',
	'users.fetchAvailableTimeSlots',
	'users.fetchSkillsUser',
	'users.fetchTerritoriesUser',
	'users.fetchUserLocation',
	'users.get',
	'users.list',
	'users.update',
	'users.updateSkillUser',
	'users.updateTerritoryUser',
	'users.updateUserLocation',
	'workOrders.create',
	'workOrders.delete',
	'workOrders.get',
	'workOrders.list',
	'workOrders.update',
] as const;

export type ZohoFSMOperationId = (typeof ZOHOFSM_OPERATION_IDS)[number];

export type ZohoFSMOperationInputs = {
	'appointments.approveRejectServiceAppointment': {
		action: string;
		data: Array<{
			id?: string;
			comment?: string;
		}>;
	};
	'appointments.create': {
		data: Array<{
			Summary: string;
			Scheduled_Start_Date_Time?: string;
			Scheduled_End_Date_Time?: string;
			Territory?: string;
			$Service_Tasks_Line_Items?: Array<string>;
			$Service_Line_Items?: Array<string>;
			$Service_Resources?: Array<string>;
			Lead?: string;
			$allow_overlapping?: boolean;
		}>;
	};
	'appointments.delete': {
		record_id: string;
	};
	'appointments.dispatchAppointment': {
		record_id: string;
		blueprint: Array<{
			transition_id: string;
			data?: Record<string, ZohoFSMJsonValue>;
		}>;
	};
	'appointments.get': {
		record_id: string;
	};
	'appointments.list': {
		page?: number;
		per_page?: number;
	};
	'appointments.reschedule': {
		record_id: string;
		data: Array<{
			Scheduled_Start_Date_Time?: string;
			Scheduled_End_Date_Time?: string;
			Lead?: string;
			$Service_Resources?: Array<string>;
		}>;
	};
	'appointments.scheduleAppointment': {
		record_id: string;
		blueprint?: Array<{
			transition_id?: string;
			data?: Record<string, ZohoFSMJsonValue>;
		}>;
	};
	'appointments.update': {
		data: Array<{
			Summary?: string;
			Service_Line_Items?: Array<Record<string, ZohoFSMJsonValue>>;
			id: string;
		}>;
	};
	'assets.create': {
		data: Array<{
			Name?: string;
			Product?: string;
			Contact?: string;
		}>;
	};
	'assets.delete': {
		record_id: string;
	};
	'assets.get': {
		record_id: string;
	};
	'assets.list': {
		page?: number;
		per_page?: number;
	};
	'assets.update': {
		record_id: string;
		data: Array<{
			Name?: string;
		}>;
	};
	'companies.create': {
		data: Array<{
			Company_Name?: string;
			Website?: string;
			Email?: string;
			Phone?: string;
			Mobile?: ZohoFSMJsonValue;
			Company_Type?: string;
			Service_Address?: Record<string, ZohoFSMJsonValue>;
			Billing_Address?: Record<string, ZohoFSMJsonValue>;
			Tax?: Record<string, ZohoFSMJsonValue>;
			Currency?: string;
			Exchange_Rate?: string;
		}>;
	};
	'companies.delete': {
		record_id: string;
	};
	'companies.get': {
		record_id: string;
	};
	'companies.list': {
		page?: number;
		per_page?: number;
	};
	'companies.update': {
		record_id: string;
		data: Array<{
			Company_Name?: string;
		}>;
	};
	'contacts.create': {
		data: Array<{
			Salutation?: string;
			First_Name?: string;
			Last_Name?: string;
			Email?: string;
			Phone?: string;
			Mobile?: ZohoFSMJsonValue;
			Company?: string;
			Service_Address?: Record<string, ZohoFSMJsonValue>;
			Billing_Address?: string;
			Tax?: Record<string, ZohoFSMJsonValue>;
			Currency?: string;
			Exchange_Rate?: string;
		}>;
	};
	'contacts.delete': {
		record_id: string;
	};
	'contacts.get': {
		record_id: string;
	};
	'contacts.list': {
		page?: number;
		per_page?: number;
	};
	'contacts.update': {
		record_id: string;
		data: Array<{
			Company?: string;
		}>;
	};
	'estimates.create': {
		data: Array<{
			Summary: string;
			Expiry_Date?: string;
			Contact?: string;
			Company?: string;
			Email?: string;
			Phone?: string;
			Asset?: ZohoFSMJsonValue;
			Territory?: string;
			Service_Address?: Record<string, ZohoFSMJsonValue>;
			Billing_Address?: Record<string, ZohoFSMJsonValue>;
			Currency?: string;
			Exchange_Rate?: string;
			Sub_Total?: number;
			Tax_Amount?: number;
			Adjustment?: number;
			Grand_Total?: number;
			Service_Line_Items?: Array<Record<string, ZohoFSMJsonValue>>;
		}>;
	};
	'estimates.delete': {
		record_id: string;
	};
	'estimates.get': {
		record_id: string;
	};
	'estimates.list': {
		page?: number;
		per_page?: number;
	};
	'estimates.update': {
		record_id: string;
		data: Array<{
			Expiry_Date?: string;
			Service_Line_Items?: Array<Record<string, ZohoFSMJsonValue>>;
		}>;
	};
	'invoices.create': {
		data: Array<{
			Work_Order?: string;
			$Service_Line_Items?: Array<string>;
			Owner?: string;
			$finance_data?: Record<string, ZohoFSMJsonValue>;
		}>;
	};
	'invoices.list': {
		page?: number;
		per_page?: number;
	};
	'invoices.sendInvoice': {
		record_id: string;
		data: {
			send_invoice_pdf?: boolean;
			to_mail_ids?: Array<string>;
			send_from_org_email_id?: boolean;
		};
	};
	'notifications.send': {
		title: string;
		message: string;
		userids: string;
		type: string;
	};
	'requests.create': {
		data: Array<{
			Summary: string;
			Priority?: string;
			Due_Date?: string;
			Contact?: string;
			Company?: string;
			Email?: string;
			Phone?: string;
			Asset?: ZohoFSMJsonValue;
			Territory?: string;
			Service_Address?: Record<string, ZohoFSMJsonValue>;
			Billing_Address?: Record<string, ZohoFSMJsonValue>;
			Preference?: Record<string, ZohoFSMJsonValue>;
			Currency?: string;
			Exchange_Rate?: string;
		}>;
	};
	'requests.delete': {
		record_id: string;
	};
	'requests.get': {
		record_id: string;
	};
	'requests.list': {
		page?: number;
		per_page?: number;
	};
	'requests.transitions': {
		record_id: string;
	};
	'requests.update': {
		record_id: string;
		data: Array<{
			Priority?: string;
		}>;
	};
	'services.create': {
		data: Array<{
			Name?: string;
			Description?: string;
			Unit?: string;
			Unit_Price?: number;
			Work_Type?: ZohoFSMJsonValue;
			Tax?: Record<string, ZohoFSMJsonValue>;
			Type?: string;
			Service_Tasks?: Array<Record<string, ZohoFSMJsonValue>>;
		}>;
	};
	'services.delete': {
		record_id: string;
	};
	'services.get': {
		record_id: string;
	};
	'services.list': {
		page?: number;
		per_page?: number;
	};
	'services.update': {
		record_id: string;
		data: Array<{
			Unit_Price?: number;
			Service_Tasks?: Array<Record<string, ZohoFSMJsonValue>>;
		}>;
	};
	'users.assignSkillUser': {
		user_id: string;
		data: Array<{
			Skill?: string;
			Rating?: number;
			Description?: string;
			Certificate_Id?: string;
			Issuing_Authority?: string;
			Issue_Date?: string;
			Expiry_Date?: string;
			Renewal_Status?: string;
			Certificate_Type?: string;
		}>;
	};
	'users.assignTerritoryUser': {
		user_id: string;
		data: Array<{
			Territory?: Record<string, ZohoFSMJsonValue>;
			Start_Date_Time?: string;
		}>;
	};
	'users.create': {
		users?: Array<{
			last_name?: string;
			email?: string;
			profile?: string;
		}>;
	};
	'users.delete': {
		user_id: string;
		skill_id: string;
	};
	'users.fetchAvailableServiceResources': {
		start_date_time: string;
		end_date_time?: string;
		territory_ids?: string;
		skills?: string;
		service_resource_type?: 'ALL' | 'Agent' | 'Crew' | 'Equipment';
		service_resource_name?: string;
		service_resource_ids?: string;
		page?: number;
		per_page?: number;
	};
	'users.fetchAvailableTimeSlots': {
		date_time_range?: {
			start?: string;
			end?: string;
		};
		service_resource_filter?: {
			type?: string;
			skill_ids?: Array<string>;
			sr_name?: string;
			count?: number;
		};
		territory?: {
			id?: string;
		};
		time_slot?: {
			duration?: number;
		};
	};
	'users.fetchSkillsUser': {
		user_id: string;
	};
	'users.fetchTerritoriesUser': {
		user_id: string;
	};
	'users.fetchUserLocation': {
		user_id: string;
	};
	'users.get': {
		record_id: string;
	};
	'users.list': Record<string, never>;
	'users.update': {
		users?: Array<{
			id?: string;
			first_name?: string;
			last_name?: string;
			phone?: string;
			mobile?: string;
			street?: string;
			city?: string;
			state?: string;
			zip?: string;
			country?: string;
		}>;
	};
	'users.updateSkillUser': {
		user_id: string;
		data: Array<{
			Rating?: number;
			id?: string;
		}>;
	};
	'users.updateTerritoryUser': {
		user_id: string;
		data: Array<{
			Start_Date_Time?: string;
			End_Date_Time?: string;
			id?: string;
		}>;
	};
	'users.updateUserLocation': {
		user_id: string;
		data: Array<{
			Longitude?: string;
			Latitude?: string;
		}>;
	};
	'workOrders.create': {
		data: Array<{
			Summary: string;
			Type?: string;
			Contact?: string;
			Company?: ZohoFSMJsonValue;
			Territory?: string;
			Service_Address?: Record<string, ZohoFSMJsonValue>;
			Billing_Address?: Record<string, ZohoFSMJsonValue>;
			Service_Line_Items?: Array<Record<string, ZohoFSMJsonValue>>;
		}>;
	};
	'workOrders.delete': {
		record_id: string;
	};
	'workOrders.get': {
		record_id: string;
	};
	'workOrders.list': {
		page?: number;
		per_page?: number;
	};
	'workOrders.update': {
		record_id: string;
		data: Array<{
			Summary?: string;
			Priority?: ZohoFSMJsonValue;
			Service_Line_Items?: Array<Record<string, ZohoFSMJsonValue>>;
		}>;
	};
};

export type ZohoFSMOperationOutputs = {
	'appointments.approveRejectServiceAppointment': {
		status?: string | null;
	};
	'appointments.create': {
		result?: string | null;
		code?: string | null;
		data?: Array<{
			UID?: string | null;
			Modified_Time?: string | null;
			Modified_By?: Record<string, ZohoFSMJsonValue> | null;
			Created_Time?: string | null;
			id?: string | null;
			Created_By?: Record<string, ZohoFSMJsonValue> | null;
			TabName?: string | null;
		}> | null;
		status?: string | null;
	};
	'appointments.delete': {
		data?: Array<{
			code?: string | null;
			details?: Record<string, ZohoFSMJsonValue> | null;
			message?: string | null;
			status?: string | null;
		}> | null;
		link_deletion?: Array<{
			module?: string | null;
			ids?: Array<number> | null;
			status?: string | null;
		}> | null;
	};
	'appointments.dispatchAppointment': {
		code?: string | null;
		details?: Record<string, ZohoFSMJsonValue> | null;
		message?: string | null;
		actions?: {
			before?: Record<string, ZohoFSMJsonValue> | null;
			after?: Record<string, ZohoFSMJsonValue> | null;
		} | null;
		status?: string | null;
	};
	'appointments.get': {
		data?: Array<{
			Scheduled_End_Date_Time?: string | null;
			Owner?: Record<string, ZohoFSMJsonValue> | null;
			Company?: ZohoFSMJsonValue | null;
			Discount?: ZohoFSMJsonValue | null;
			$currency_symbol?: string | null;
			Actual_Start_Date_Time?: ZohoFSMJsonValue | null;
			Cancellation_Reason?: ZohoFSMJsonValue | null;
			$Service_Resources?: Array<Record<string, ZohoFSMJsonValue>> | null;
			Cancelled_Or_Terminated_Time?: ZohoFSMJsonValue | null;
			User_Lead?: Record<string, ZohoFSMJsonValue> | null;
			Name?: string | null;
			Tax_Amount?: number | null;
			Actual_End_Date_Time?: ZohoFSMJsonValue | null;
			Modified_By?: Record<string, ZohoFSMJsonValue> | null;
			Exchange_Rate?: number | null;
			Cancellation_Message?: ZohoFSMJsonValue | null;
			Currency?: string | null;
			$inactive?: boolean | null;
			Service_Address?: Record<string, ZohoFSMJsonValue> | null;
			Lead?: Record<string, ZohoFSMJsonValue> | null;
			Asset?: ZohoFSMJsonValue | null;
			id?: string | null;
			Discount_Type?: ZohoFSMJsonValue | null;
			Status?: string | null;
			Appointments_X_Services?: Array<Record<string, ZohoFSMJsonValue>> | null;
			Territory?: Record<string, ZohoFSMJsonValue> | null;
			Modified_Time?: string | null;
			Due_Date?: ZohoFSMJsonValue | null;
			Adjustment?: ZohoFSMJsonValue | null;
			Created_Time?: string | null;
			Sub_Total?: number | null;
			$editable?: boolean | null;
			Invoice_Id?: ZohoFSMJsonValue | null;
			Billing_Status?: string | null;
			Scheduled_Start_Date_Time?: string | null;
			$permissions?: Record<string, ZohoFSMJsonValue> | null;
			Contact?: Record<string, ZohoFSMJsonValue> | null;
			Preference?: Record<string, ZohoFSMJsonValue> | null;
			Total?: number | null;
			Summary?: string | null;
			Created_By?: Record<string, ZohoFSMJsonValue> | null;
		}> | null;
	};
	'appointments.list': {
		data?: Array<{
			Scheduled_End_Date_Time?: string | null;
			Owner?: Record<string, ZohoFSMJsonValue> | null;
			Company?: ZohoFSMJsonValue | null;
			Discount?: ZohoFSMJsonValue | null;
			$currency_symbol?: string | null;
			Actual_Start_Date_Time?: ZohoFSMJsonValue | null;
			Cancellation_Reason?: ZohoFSMJsonValue | null;
			Cancelled_Or_Terminated_Time?: ZohoFSMJsonValue | null;
			User_Lead?: Record<string, ZohoFSMJsonValue> | null;
			Name?: string | null;
			Tax_Amount?: number | null;
			Actual_End_Date_Time?: ZohoFSMJsonValue | null;
			Modified_By?: Record<string, ZohoFSMJsonValue> | null;
			Exchange_Rate?: number | null;
			Cancellation_Message?: ZohoFSMJsonValue | null;
			Currency?: string | null;
			$inactive?: boolean | null;
			Service_Address?: Record<string, ZohoFSMJsonValue> | null;
			Lead?: Record<string, ZohoFSMJsonValue> | null;
			Asset?: ZohoFSMJsonValue | null;
			id?: string | null;
			Discount_Type?: ZohoFSMJsonValue | null;
			Status?: string | null;
			Territory?: Record<string, ZohoFSMJsonValue> | null;
			Modified_Time?: string | null;
			Due_Date?: ZohoFSMJsonValue | null;
			Adjustment?: ZohoFSMJsonValue | null;
			Created_Time?: string | null;
			Sub_Total?: number | null;
			$editable?: boolean | null;
			Invoice_Id?: ZohoFSMJsonValue | null;
			Billing_Status?: string | null;
			Scheduled_Start_Date_Time?: string | null;
			$permissions?: Record<string, ZohoFSMJsonValue> | null;
			Contact?: Record<string, ZohoFSMJsonValue> | null;
			Preference?: Record<string, ZohoFSMJsonValue> | null;
			Total?: number | null;
			Summary?: string | null;
			Created_By?: Record<string, ZohoFSMJsonValue> | null;
		}> | null;
		info?: {
			per_page?: number | null;
			count?: number | null;
			page?: number | null;
			more_records?: boolean | null;
		} | null;
	};
	'appointments.reschedule': {
		data?: Array<{
			code?: string | null;
			details?: Record<string, ZohoFSMJsonValue> | null;
			message?: string | null;
			status?: string | null;
		}> | null;
	};
	'appointments.scheduleAppointment': {
		code?: string | null;
		debug?: {
			forward?: {
				status?: string | null;
			} | null;
			backward?: {
				data?: Array<Record<string, ZohoFSMJsonValue>> | null;
			} | null;
		} | null;
		details?: Record<string, ZohoFSMJsonValue> | null;
		message?: string | null;
		actions?: {
			before?: Record<string, ZohoFSMJsonValue> | null;
			after?: Record<string, ZohoFSMJsonValue> | null;
		} | null;
		status?: string | null;
	};
	'appointments.update': {
		data?: Array<{
			code?: string | null;
			details?: Record<string, ZohoFSMJsonValue> | null;
			message?: string | null;
			status?: string | null;
		}> | null;
	};
	'assets.create': {
		code?: string | null;
		status?: string | null;
		result?: string | null;
		data?: {
			Assets?: Array<{
				id?: string | null;
				UID?: string | null;
				TabName?: string | null;
			}> | null;
		} | null;
	};
	'assets.delete': {
		data?: Array<{
			code?: string | null;
			details?: Record<string, ZohoFSMJsonValue> | null;
			message?: string | null;
			status?: string | null;
		}> | null;
	};
	'assets.get': {
		data?: Array<{
			Parent_Asset?: ZohoFSMJsonValue | null;
			Warranty_Expiration?: string | null;
			Owner?: Record<string, ZohoFSMJsonValue> | null;
			Company?: Record<string, ZohoFSMJsonValue> | null;
			Description?: ZohoFSMJsonValue | null;
			$currency_symbol?: string | null;
			Address?: ZohoFSMJsonValue | null;
			Installation_Date?: string | null;
			Product?: Record<string, ZohoFSMJsonValue> | null;
			Name?: string | null;
			Modified_By?: Record<string, ZohoFSMJsonValue> | null;
			Purchased_Date?: string | null;
			Exchange_Rate?: number | null;
			Currency?: string | null;
			$inactive?: boolean | null;
			id?: string | null;
			Status?: ZohoFSMJsonValue | null;
			Modified_Time?: string | null;
			Created_Time?: string | null;
			$editable?: boolean | null;
			GIAI?: string | null;
			$permissions?: Record<string, ZohoFSMJsonValue> | null;
			Contact?: Record<string, ZohoFSMJsonValue> | null;
			Asset_Number?: string | null;
			Ordered_Date?: string | null;
			Price?: ZohoFSMJsonValue | null;
			Created_By?: Record<string, ZohoFSMJsonValue> | null;
		}> | null;
	};
	'assets.list': {
		data?: Array<{
			Parent_Asset?: ZohoFSMJsonValue | null;
			Warranty_Expiration?: string | null;
			Owner?: Record<string, ZohoFSMJsonValue> | null;
			Company?: Record<string, ZohoFSMJsonValue> | null;
			Description?: ZohoFSMJsonValue | null;
			$currency_symbol?: string | null;
			Address?: ZohoFSMJsonValue | null;
			Installation_Date?: string | null;
			Product?: Record<string, ZohoFSMJsonValue> | null;
			Name?: string | null;
			Modified_By?: Record<string, ZohoFSMJsonValue> | null;
			Purchased_Date?: string | null;
			Exchange_Rate?: number | null;
			Currency?: string | null;
			$inactive?: boolean | null;
			id?: string | null;
			Status?: ZohoFSMJsonValue | null;
			Modified_Time?: string | null;
			Created_Time?: string | null;
			$editable?: boolean | null;
			GIAI?: string | null;
			$permissions?: Record<string, ZohoFSMJsonValue> | null;
			Contact?: Record<string, ZohoFSMJsonValue> | null;
			Asset_Number?: string | null;
			Ordered_Date?: string | null;
			Price?: ZohoFSMJsonValue | null;
			Created_By?: Record<string, ZohoFSMJsonValue> | null;
		}> | null;
		info?: {
			per_page?: number | null;
			count?: number | null;
			page?: number | null;
			more_records?: boolean | null;
		} | null;
	};
	'assets.update': {
		data?: Array<{
			code?: string | null;
			details?: Record<string, ZohoFSMJsonValue> | null;
			message?: string | null;
			status?: string | null;
		}> | null;
	};
	'companies.create': {
		result?: string | null;
		code?: string | null;
		data?: {
			Companies?: Array<Record<string, ZohoFSMJsonValue>> | null;
		} | null;
		status?: string | null;
	};
	'companies.delete': {
		restricted_to_delete?: {
			invalid_records?: Record<string, ZohoFSMJsonValue> | null;
			valid_records?: {
				'1003000002733253'?: Record<string, ZohoFSMJsonValue> | null;
			} | null;
		} | null;
		data?: Array<{
			code?: string | null;
			details?: Record<string, ZohoFSMJsonValue> | null;
			message?: string | null;
			status?: string | null;
		}> | null;
		link_deletion?: Array<{
			module?: string | null;
			ids?: Array<number> | null;
			status?: string | null;
		}> | null;
	};
	'companies.get': {
		data?: Array<{
			Owner?: Record<string, ZohoFSMJsonValue> | null;
			Modified_Time?: string | null;
			Email?: ZohoFSMJsonValue | null;
			$currency_symbol?: string | null;
			Company_Type?: ZohoFSMJsonValue | null;
			Config?: ZohoFSMJsonValue | null;
			Created_Time?: string | null;
			Website?: ZohoFSMJsonValue | null;
			$editable?: boolean | null;
			Tax?: Record<string, ZohoFSMJsonValue> | null;
			ZBilling_Id?: string | null;
			Mobile?: ZohoFSMJsonValue | null;
			$permissions?: Record<string, ZohoFSMJsonValue> | null;
			Modified_By?: Record<string, ZohoFSMJsonValue> | null;
			Exchange_Rate?: number | null;
			Phone?: ZohoFSMJsonValue | null;
			Billing_Address?: Record<string, ZohoFSMJsonValue> | null;
			Currency?: string | null;
			$inactive?: boolean | null;
			Service_Address?: Record<string, ZohoFSMJsonValue> | null;
			Company_Name?: string | null;
			id?: string | null;
			Created_By?: Record<string, ZohoFSMJsonValue> | null;
			Fax?: ZohoFSMJsonValue | null;
		}> | null;
	};
	'companies.list': {
		data?: Array<{
			Owner?: Record<string, ZohoFSMJsonValue> | null;
			Email?: string | null;
			$currency_symbol?: string | null;
			Company_Type?: string | null;
			Config?: string | null;
			Website?: string | null;
			$editable?: boolean | null;
			Tax?: Record<string, ZohoFSMJsonValue> | null;
			ZBilling_Id?: ZohoFSMJsonValue | null;
			Mobile?: string | null;
			Sample__C?: ZohoFSMJsonValue | null;
			Exchange_Rate?: number | null;
			Phone?: string | null;
			Billing_Address?: ZohoFSMJsonValue | null;
			Currency?: string | null;
			Service_Address?: ZohoFSMJsonValue | null;
			Company_Name?: string | null;
			id?: string | null;
			Fax?: ZohoFSMJsonValue | null;
		}> | null;
		info?: {
			per_page?: number | null;
			count?: number | null;
			page?: number | null;
			more_records?: boolean | null;
		} | null;
	};
	'companies.update': {
		data?: Array<{
			code?: string | null;
			details?: Record<string, ZohoFSMJsonValue> | null;
			message?: string | null;
			status?: string | null;
		}> | null;
	};
	'contacts.create': {
		result?: string | null;
		code?: string | null;
		data?: {
			Contacts?: Array<Record<string, ZohoFSMJsonValue>> | null;
		} | null;
		status?: string | null;
	};
	'contacts.delete': {
		restricted_to_delete?: {
			invalid_records?: Record<string, ZohoFSMJsonValue> | null;
			valid_records?: {
				'1003000002733131'?: Record<string, ZohoFSMJsonValue> | null;
			} | null;
		} | null;
		data?: Array<{
			code?: string | null;
			details?: Record<string, ZohoFSMJsonValue> | null;
			message?: string | null;
			status?: string | null;
		}> | null;
	};
	'contacts.get': {
		data?: Array<{
			Company?: Record<string, ZohoFSMJsonValue> | null;
			Owner?: Record<string, ZohoFSMJsonValue> | null;
			Email?: string | null;
			$currency_symbol?: string | null;
			Config?: string | null;
			$editable?: boolean | null;
			Tax?: Record<string, ZohoFSMJsonValue> | null;
			ZBilling_Id?: string | null;
			Reward_Points__C?: ZohoFSMJsonValue | null;
			Mobile?: ZohoFSMJsonValue | null;
			Salutation?: string | null;
			First_Name?: string | null;
			Full_Name?: string | null;
			ZBooks_Contact_Person?: boolean | null;
			Last_Name?: string | null;
			Exchange_Rate?: number | null;
			Phone?: string | null;
			Billing_Address?: Record<string, ZohoFSMJsonValue> | null;
			Currency?: string | null;
			Service_Address?: Record<string, ZohoFSMJsonValue> | null;
			id?: string | null;
		}> | null;
	};
	'contacts.list': Record<string, ZohoFSMJsonValue>;
	'contacts.update': {
		data?: Array<{
			code?: string | null;
			details?: Record<string, ZohoFSMJsonValue> | null;
			message?: string | null;
			status?: string | null;
		}> | null;
	};
	'estimates.create': {
		result?: string | null;
		code?: string | null;
		data?: {
			Service_Line_Items?: Array<Record<string, ZohoFSMJsonValue>> | null;
			Part_Line_Items?: Array<Record<string, ZohoFSMJsonValue>> | null;
			Estimates?: Array<Record<string, ZohoFSMJsonValue>> | null;
		} | null;
		status?: string | null;
	};
	'estimates.delete': {
		data?: Array<{
			code?: string | null;
			details?: Record<string, ZohoFSMJsonValue> | null;
			message?: string | null;
			status?: string | null;
		}> | null;
		link_deletion?: Array<{
			module?: string | null;
			ids?: Array<number> | null;
			status?: string | null;
		}> | null;
	};
	'estimates.get': {
		data?: Array<{
			Owner?: Record<string, ZohoFSMJsonValue> | null;
			Company?: ZohoFSMJsonValue | null;
			Email?: string | null;
			Expiry_Date?: ZohoFSMJsonValue | null;
			$currency_symbol?: string | null;
			Expired_Time?: ZohoFSMJsonValue | null;
			Name?: string | null;
			Tax_Amount?: number | null;
			Cancelled_Time?: ZohoFSMJsonValue | null;
			Exchange_Rate?: number | null;
			Cancellation_Message?: ZohoFSMJsonValue | null;
			Currency?: string | null;
			$inactive?: boolean | null;
			Parent_Estimate?: ZohoFSMJsonValue | null;
			Asset?: ZohoFSMJsonValue | null;
			id?: string | null;
			ZDesk_Ticket?: Record<string, ZohoFSMJsonValue> | null;
			Status?: string | null;
			Grand_Total?: number | null;
			Territory?: Record<string, ZohoFSMJsonValue> | null;
			Adjustment?: number | null;
			Created_Time?: string | null;
			ZCRM_Deals?: Record<string, ZohoFSMJsonValue> | null;
			$editable?: boolean | null;
			Rejection_Message?: ZohoFSMJsonValue | null;
			Retainer_Percentage?: number | null;
			ZFinance_SO?: Record<string, ZohoFSMJsonValue> | null;
			ZCRM_SO?: Record<string, ZohoFSMJsonValue> | null;
			Created_By?: Record<string, ZohoFSMJsonValue> | null;
			Rejection_reason?: ZohoFSMJsonValue | null;
			ZFinance_Estimate?: Record<string, ZohoFSMJsonValue> | null;
			Retainer_Invoice?: Record<string, ZohoFSMJsonValue> | null;
			Discount?: number | null;
			Cancellation_Reason?: ZohoFSMJsonValue | null;
			Config?: string | null;
			Closed_Time?: ZohoFSMJsonValue | null;
			Approved_Time?: ZohoFSMJsonValue | null;
			Dispatcher?: ZohoFSMJsonValue | null;
			LineItemOptions?: Array<Record<string, ZohoFSMJsonValue>> | null;
			Modified_By?: Record<string, ZohoFSMJsonValue> | null;
			Service_Line_Items?: Array<Record<string, ZohoFSMJsonValue>> | null;
			Phone?: ZohoFSMJsonValue | null;
			Round_Off?: number | null;
			Service_Address?: Record<string, ZohoFSMJsonValue> | null;
			Discount_Type?: string | null;
			Modified_Time?: string | null;
			Request?: ZohoFSMJsonValue | null;
			Sub_Total?: number | null;
			Work_Order?: ZohoFSMJsonValue | null;
			Mobile?: ZohoFSMJsonValue | null;
			$permissions?: Record<string, ZohoFSMJsonValue> | null;
			Contact?: Record<string, ZohoFSMJsonValue> | null;
			Billing_Address?: Record<string, ZohoFSMJsonValue> | null;
			Retainer_Received?: ZohoFSMJsonValue | null;
			Summary?: string | null;
			Rejected_Time?: ZohoFSMJsonValue | null;
			Part_Line_Items?: Array<Record<string, ZohoFSMJsonValue>> | null;
			Terms_And_Conditions?: Record<string, ZohoFSMJsonValue> | null;
		}> | null;
		dashboard_content?: Array<ZohoFSMJsonValue> | null;
	};
	'estimates.list': {
		data?: Array<{
			Owner?: Record<string, ZohoFSMJsonValue> | null;
			Company?: ZohoFSMJsonValue | null;
			Email?: string | null;
			Expiry_Date?: ZohoFSMJsonValue | null;
			$currency_symbol?: string | null;
			Expired_Time?: ZohoFSMJsonValue | null;
			Name?: string | null;
			Tax_Amount?: number | null;
			Cancelled_Time?: ZohoFSMJsonValue | null;
			Exchange_Rate?: number | null;
			Cancellation_Message?: ZohoFSMJsonValue | null;
			Currency?: string | null;
			$inactive?: boolean | null;
			Parent_Estimate?: ZohoFSMJsonValue | null;
			Asset?: ZohoFSMJsonValue | null;
			id?: string | null;
			ZDesk_Ticket?: Record<string, ZohoFSMJsonValue> | null;
			Status?: string | null;
			Grand_Total?: number | null;
			Territory?: Record<string, ZohoFSMJsonValue> | null;
			Adjustment?: number | null;
			Created_Time?: string | null;
			ZCRM_Deals?: Record<string, ZohoFSMJsonValue> | null;
			$editable?: boolean | null;
			Rejection_Message?: ZohoFSMJsonValue | null;
			Retainer_Percentage?: number | null;
			ZFinance_SO?: Record<string, ZohoFSMJsonValue> | null;
			ZCRM_SO?: Record<string, ZohoFSMJsonValue> | null;
			Created_By?: Record<string, ZohoFSMJsonValue> | null;
			Rejection_reason?: ZohoFSMJsonValue | null;
			ZFinance_Estimate?: Record<string, ZohoFSMJsonValue> | null;
			Retainer_Invoice?: Record<string, ZohoFSMJsonValue> | null;
			Discount?: number | null;
			Cancellation_Reason?: ZohoFSMJsonValue | null;
			Config?: string | null;
			Closed_Time?: ZohoFSMJsonValue | null;
			Approved_Time?: ZohoFSMJsonValue | null;
			Dispatcher?: ZohoFSMJsonValue | null;
			LineItemOptions?: Array<Record<string, ZohoFSMJsonValue>> | null;
			Modified_By?: Record<string, ZohoFSMJsonValue> | null;
			Phone?: ZohoFSMJsonValue | null;
			Round_Off?: number | null;
			Service_Address?: Record<string, ZohoFSMJsonValue> | null;
			Discount_Type?: string | null;
			Modified_Time?: string | null;
			Request?: ZohoFSMJsonValue | null;
			Sub_Total?: number | null;
			Work_Order?: ZohoFSMJsonValue | null;
			Mobile?: ZohoFSMJsonValue | null;
			$permissions?: Record<string, ZohoFSMJsonValue> | null;
			Contact?: Record<string, ZohoFSMJsonValue> | null;
			Billing_Address?: Record<string, ZohoFSMJsonValue> | null;
			Retainer_Received?: ZohoFSMJsonValue | null;
			Summary?: string | null;
			Rejected_Time?: ZohoFSMJsonValue | null;
			Terms_And_Conditions?: Record<string, ZohoFSMJsonValue> | null;
		}> | null;
		info?: {
			per_page?: number | null;
			count?: number | null;
			page?: number | null;
			more_records?: boolean | null;
		} | null;
	};
	'estimates.update': {
		data?: Array<{
			code?: string | null;
			details?: Record<string, ZohoFSMJsonValue> | null;
			message?: string | null;
			status?: string | null;
		}> | null;
	};
	'invoices.create': {
		result?: string | null;
		data?: {
			Invoices?: Array<Record<string, ZohoFSMJsonValue>> | null;
		} | null;
	};
	'invoices.list': {
		data?: Array<{
			Status?: string | null;
			Owner?: Record<string, ZohoFSMJsonValue> | null;
			Modified_Time?: string | null;
			$currency_symbol?: string | null;
			Created_Time?: string | null;
			$editable?: boolean | null;
			ZBilling_InvoiceId?: string | null;
			Work_Order?: Record<string, ZohoFSMJsonValue> | null;
			$permissions?: Record<string, ZohoFSMJsonValue> | null;
			Name?: string | null;
			Modified_By?: Record<string, ZohoFSMJsonValue> | null;
			Exchange_Rate?: number | null;
			Currency?: string | null;
			$inactive?: boolean | null;
			id?: string | null;
			Created_By?: Record<string, ZohoFSMJsonValue> | null;
		}> | null;
		info?: {
			per_page?: number | null;
			count?: number | null;
			page?: number | null;
			more_records?: boolean | null;
		} | null;
	};
	'invoices.sendInvoice': {
		code?: string | null;
		details?: {
			code?: number | null;
			is_first_email?: boolean | null;
			instrumentation?: {
				query_execution_time?: number | null;
				response_write_time?: number | null;
				page_context_write_time?: number | null;
				request_handling_time?: number | null;
			} | null;
			message?: string | null;
		} | null;
		message?: string | null;
		status?: string | null;
	};
	'notifications.send': {
		status?: string | null;
	};
	'requests.create': {
		result?: string | null;
		code?: string | null;
		data?: {
			Requests?: Array<Record<string, ZohoFSMJsonValue>> | null;
		} | null;
		status?: string | null;
	};
	'requests.delete': {
		data?: Array<{
			code?: string | null;
			details?: Record<string, ZohoFSMJsonValue> | null;
			message?: string | null;
			status?: string | null;
		}> | null;
		link_deletion?: Array<{
			module?: string | null;
			ids?: Array<number> | null;
			status?: string | null;
		}> | null;
	};
	'requests.get': {
		data?: Array<{
			Owner?: Record<string, ZohoFSMJsonValue> | null;
			Company?: Record<string, ZohoFSMJsonValue> | null;
			Email?: string | null;
			$currency_symbol?: string | null;
			Cancellation_Reason?: ZohoFSMJsonValue | null;
			Config?: string | null;
			Closed_Time?: ZohoFSMJsonValue | null;
			Reported_By?: ZohoFSMJsonValue | null;
			Cancelled_Or_Terminated_Time?: ZohoFSMJsonValue | null;
			Dispatcher?: Record<string, ZohoFSMJsonValue> | null;
			Name?: string | null;
			Work_Orders?: Array<Record<string, ZohoFSMJsonValue>> | null;
			Modified_By?: Record<string, ZohoFSMJsonValue> | null;
			Exchange_Rate?: number | null;
			Phone?: string | null;
			Cancellation_Message?: ZohoFSMJsonValue | null;
			Currency?: string | null;
			Service_Address?: Record<string, ZohoFSMJsonValue> | null;
			Asset?: ZohoFSMJsonValue | null;
			id?: string | null;
			Status?: string | null;
			Territory?: Record<string, ZohoFSMJsonValue> | null;
			Modified_Time?: string | null;
			Due_Date?: string | null;
			Created_Time?: string | null;
			Priority?: string | null;
			$editable?: boolean | null;
			Completed_Time?: ZohoFSMJsonValue | null;
			Estimate_Required?: boolean | null;
			Contact?: Record<string, ZohoFSMJsonValue> | null;
			Parent_Work_Order?: ZohoFSMJsonValue | null;
			Request_Origin?: ZohoFSMJsonValue | null;
			Preference?: Record<string, ZohoFSMJsonValue> | null;
			Billing_Address?: Record<string, ZohoFSMJsonValue> | null;
			Summary?: string | null;
			Created_By?: Record<string, ZohoFSMJsonValue> | null;
		}> | null;
	};
	'requests.list': {
		data?: Array<{
			Owner?: Record<string, ZohoFSMJsonValue> | null;
			Company?: ZohoFSMJsonValue | null;
			Email?: ZohoFSMJsonValue | null;
			$currency_symbol?: string | null;
			Cancellation_Reason?: ZohoFSMJsonValue | null;
			Config?: ZohoFSMJsonValue | null;
			Closed_Time?: ZohoFSMJsonValue | null;
			Reported_By?: ZohoFSMJsonValue | null;
			Cancelled_Or_Terminated_Time?: ZohoFSMJsonValue | null;
			Dispatcher?: Record<string, ZohoFSMJsonValue> | null;
			Name?: string | null;
			Modified_By?: Record<string, ZohoFSMJsonValue> | null;
			Exchange_Rate?: number | null;
			Phone?: ZohoFSMJsonValue | null;
			Cancellation_Message?: ZohoFSMJsonValue | null;
			Currency?: string | null;
			Service_Address?: Record<string, ZohoFSMJsonValue> | null;
			Asset?: ZohoFSMJsonValue | null;
			id?: string | null;
			Status?: string | null;
			Territory?: Record<string, ZohoFSMJsonValue> | null;
			Modified_Time?: string | null;
			Due_Date?: ZohoFSMJsonValue | null;
			Created_Time?: string | null;
			Priority?: ZohoFSMJsonValue | null;
			$editable?: boolean | null;
			Completed_Time?: ZohoFSMJsonValue | null;
			Estimate_Required?: boolean | null;
			Contact?: Record<string, ZohoFSMJsonValue> | null;
			Parent_Work_Order?: ZohoFSMJsonValue | null;
			Request_Origin?: ZohoFSMJsonValue | null;
			Preference?: Record<string, ZohoFSMJsonValue> | null;
			Billing_Address?: Record<string, ZohoFSMJsonValue> | null;
			Summary?: string | null;
			Created_By?: Record<string, ZohoFSMJsonValue> | null;
		}> | null;
		info?: {
			per_page?: number | null;
			count?: number | null;
			page?: number | null;
			more_records?: boolean | null;
		} | null;
	};
	'requests.transitions': {
		code?: string | null;
		process_info?: {
			field_id?: string | null;
			api_name?: string | null;
			field_label?: string | null;
			name?: string | null;
			field_value?: string | null;
		} | null;
		transitions?: Array<{
			action_type?: string | null;
			next_field_value?: string | null;
			name?: string | null;
			id?: string | null;
			type?: string | null;
			enabled?: boolean | null;
		}> | null;
		status?: string | null;
	};
	'requests.update': {
		data?: Array<{
			code?: string | null;
			details?: Record<string, ZohoFSMJsonValue> | null;
			message?: string | null;
			status?: string | null;
		}> | null;
	};
	'services.create': {
		result?: string | null;
		code?: string | null;
		data?: {
			Service_And_Parts?: Array<Record<string, ZohoFSMJsonValue>> | null;
			Service_Tasks?: Array<Record<string, ZohoFSMJsonValue>> | null;
		} | null;
		status?: string | null;
	};
	'services.delete': {
		data?: Array<{
			code?: string | null;
			details?: Record<string, ZohoFSMJsonValue> | null;
			message?: string | null;
			status?: string | null;
		}> | null;
	};
	'services.get': {
		data?: Array<{
			Owner?: Record<string, ZohoFSMJsonValue> | null;
			Description?: ZohoFSMJsonValue | null;
			$currency_symbol?: string | null;
			$editable?: boolean | null;
			Tax?: Record<string, ZohoFSMJsonValue> | null;
			ZBilling_Id?: ZohoFSMJsonValue | null;
			Work_Type?: ZohoFSMJsonValue | null;
			Unit?: string | null;
			Name?: string | null;
			Type?: string | null;
			Layout?: Record<string, ZohoFSMJsonValue> | null;
			id?: string | null;
			Unit_Price?: number | null;
		}> | null;
	};
	'services.list': {
		data?: Array<{
			Owner?: Record<string, ZohoFSMJsonValue> | null;
			Modified_Time?: string | null;
			Description?: ZohoFSMJsonValue | null;
			$currency_symbol?: string | null;
			Created_Time?: string | null;
			$editable?: boolean | null;
			Tax?: Record<string, ZohoFSMJsonValue> | null;
			Work_Type?: ZohoFSMJsonValue | null;
			ZBilling_Id?: ZohoFSMJsonValue | null;
			Unit?: ZohoFSMJsonValue | null;
			$permissions?: Record<string, ZohoFSMJsonValue> | null;
			Name?: string | null;
			Type?: string | null;
			Modified_By?: Record<string, ZohoFSMJsonValue> | null;
			Layout?: Record<string, ZohoFSMJsonValue> | null;
			$inactive?: boolean | null;
			id?: string | null;
			Created_By?: Record<string, ZohoFSMJsonValue> | null;
			SKU?: ZohoFSMJsonValue | null;
			Unit_Price?: number | null;
		}> | null;
		info?: {
			per_page?: number | null;
			count?: number | null;
			page?: number | null;
			more_records?: boolean | null;
		} | null;
	};
	'services.update': {
		data?: Array<{
			code?: string | null;
			details?: Record<string, ZohoFSMJsonValue> | null;
			message?: string | null;
			status?: string | null;
		}> | null;
	};
	'users.assignSkillUser': {
		data?: Array<{
			result?: string | null;
			code?: string | null;
			data?: Record<string, ZohoFSMJsonValue> | null;
			status?: string | null;
		}> | null;
	};
	'users.assignTerritoryUser': {
		result?: string | null;
		code?: string | null;
		data?: {
			Territories?: Array<Record<string, ZohoFSMJsonValue>> | null;
		} | null;
		status?: string | null;
	};
	'users.create': {
		users?: Array<{
			code?: string | null;
			details?: Record<string, ZohoFSMJsonValue> | null;
			message?: string | null;
			status?: string | null;
		}> | null;
	};
	'users.delete': {
		data?: Array<{
			code?: string | null;
			details?: Record<string, ZohoFSMJsonValue> | null;
			message?: string | null;
			status?: string | null;
		}> | null;
	};
	'users.fetchAvailableServiceResources': {
		data?: Array<{
			Service_Resources?: Record<string, ZohoFSMJsonValue> | null;
			Parent_Crews?: Array<Record<string, ZohoFSMJsonValue>> | null;
			Territories?: Array<Record<string, ZohoFSMJsonValue>> | null;
		}> | null;
		info?: {
			count?: number | null;
		} | null;
	};
	'users.fetchAvailableTimeSlots': {
		data?: Array<{
			Service_Resources?: Record<string, ZohoFSMJsonValue> | null;
		}> | null;
		info?: {
			count?: number | null;
		} | null;
	};
	'users.fetchSkillsUser': {
		data?: Array<{
			Status?: string | null;
			Owner?: Record<string, ZohoFSMJsonValue> | null;
			Modified_Time?: string | null;
			Description?: string | null;
			Expiry_Date?: string | null;
			$currency_symbol?: string | null;
			Renewal_Status?: string | null;
			Created_Time?: string | null;
			Rating?: number | null;
			$editable?: boolean | null;
			$permissions?: Record<string, ZohoFSMJsonValue> | null;
			Name?: string | null;
			Service_Resource?: Record<string, ZohoFSMJsonValue> | null;
			Skill?: Record<string, ZohoFSMJsonValue> | null;
			Modified_By?: Record<string, ZohoFSMJsonValue> | null;
			Exchange_Rate?: number | null;
			Certificate_Type?: string | null;
			Issue_Date?: string | null;
			Currency?: string | null;
			$inactive?: boolean | null;
			Issuing_Authority?: string | null;
			Certificate_Id?: string | null;
			id?: string | null;
			Created_By?: Record<string, ZohoFSMJsonValue> | null;
		}> | null;
		info?: {
			per_page?: number | null;
			count?: number | null;
			page?: number | null;
			more_records?: boolean | null;
		} | null;
	};
	'users.fetchTerritoriesUser': {
		data?: Array<{
			Territory?: Record<string, ZohoFSMJsonValue> | null;
			Owner?: Record<string, ZohoFSMJsonValue> | null;
			Modified_Time?: string | null;
			Created_Time?: string | null;
			$editable?: boolean | null;
			$permissions?: Record<string, ZohoFSMJsonValue> | null;
			Service_Resource?: Record<string, ZohoFSMJsonValue> | null;
			End_Date_Time?: ZohoFSMJsonValue | null;
			Modified_By?: Record<string, ZohoFSMJsonValue> | null;
			Start_Date_Time?: string | null;
			$inactive?: boolean | null;
			id?: string | null;
			Created_By?: Record<string, ZohoFSMJsonValue> | null;
		}> | null;
		info?: {
			per_page?: number | null;
			count?: number | null;
			page?: number | null;
			more_records?: boolean | null;
		} | null;
	};
	'users.fetchUserLocation': {
		last_sync_time?: string | null;
		Latitude?: string | null;
		Longitude?: string | null;
	};
	'users.get': {
		users?: Array<{
			country?: string | null;
			Organization?: string | null;
			city?: string | null;
			language?: string | null;
			locale?: string | null;
			Isonline?: boolean | null;
			Modified_By?: Record<string, ZohoFSMJsonValue> | null;
			street?: string | null;
			alias?: ZohoFSMJsonValue | null;
			id?: string | null;
			state?: string | null;
			fax?: ZohoFSMJsonValue | null;
			country_locale?: string | null;
			first_name?: string | null;
			email?: string | null;
			Reporting_To?: ZohoFSMJsonValue | null;
			zip?: string | null;
			created_time?: string | null;
			Service_Resources?: Record<string, ZohoFSMJsonValue> | null;
			website?: ZohoFSMJsonValue | null;
			Territory?: ZohoFSMJsonValue | null;
			Modified_Time?: string | null;
			time_format?: string | null;
			offset?: number | null;
			profile?: Record<string, ZohoFSMJsonValue> | null;
			client_profile?: string | null;
			mobile?: string | null;
			sr_creation?: boolean | null;
			last_name?: string | null;
			time_zone?: string | null;
			isUserPhotoExist?: boolean | null;
			created_by?: Record<string, ZohoFSMJsonValue> | null;
			zuid?: string | null;
			confirm?: boolean | null;
			full_name?: string | null;
			client_status?: string | null;
			phone?: string | null;
			dob?: ZohoFSMJsonValue | null;
			Active_Territory?: ZohoFSMJsonValue | null;
			employee_id?: ZohoFSMJsonValue | null;
			date_format?: string | null;
			status?: string | null;
		}> | null;
	};
	'users.list': {
		users?: Array<{
			country?: ZohoFSMJsonValue | null;
			Organization?: string | null;
			city?: ZohoFSMJsonValue | null;
			language?: string | null;
			locale?: string | null;
			Isonline?: boolean | null;
			Modified_By?: Record<string, ZohoFSMJsonValue> | null;
			street?: ZohoFSMJsonValue | null;
			alias?: ZohoFSMJsonValue | null;
			id?: string | null;
			state?: ZohoFSMJsonValue | null;
			fax?: ZohoFSMJsonValue | null;
			country_locale?: string | null;
			first_name?: string | null;
			email?: string | null;
			Reporting_To?: ZohoFSMJsonValue | null;
			zip?: ZohoFSMJsonValue | null;
			created_time?: string | null;
			Service_Resources?: Record<string, ZohoFSMJsonValue> | null;
			website?: ZohoFSMJsonValue | null;
			Territory?: ZohoFSMJsonValue | null;
			Modified_Time?: string | null;
			time_format?: string | null;
			offset?: number | null;
			profile?: Record<string, ZohoFSMJsonValue> | null;
			client_profile?: string | null;
			mobile?: ZohoFSMJsonValue | null;
			sr_creation?: boolean | null;
			last_name?: string | null;
			time_zone?: string | null;
			created_by?: Record<string, ZohoFSMJsonValue> | null;
			zuid?: string | null;
			confirm?: boolean | null;
			full_name?: string | null;
			client_status?: string | null;
			phone?: ZohoFSMJsonValue | null;
			dob?: ZohoFSMJsonValue | null;
			Active_Territory?: ZohoFSMJsonValue | null;
			employee_id?: ZohoFSMJsonValue | null;
			date_format?: string | null;
			status?: string | null;
		}> | null;
		info?: {
			per_page?: number | null;
			count?: number | null;
			page?: number | null;
			more_records?: boolean | null;
		} | null;
	};
	'users.update': {
		users?: Array<{
			code?: string | null;
			details?: Record<string, ZohoFSMJsonValue> | null;
			message?: string | null;
			status?: string | null;
		}> | null;
	};
	'users.updateSkillUser': {
		data?: Array<{
			code?: string | null;
			details?: Record<string, ZohoFSMJsonValue> | null;
			message?: string | null;
			status?: string | null;
		}> | null;
	};
	'users.updateTerritoryUser': {
		data?: Array<{
			code?: string | null;
			details?: Record<string, ZohoFSMJsonValue> | null;
			message?: string | null;
			status?: string | null;
		}> | null;
	};
	'users.updateUserLocation': {
		data?: Array<{
			code?: string | null;
			details?: Record<string, ZohoFSMJsonValue> | null;
			message?: string | null;
			status?: string | null;
		}> | null;
	};
	'workOrders.create': {
		result?: string | null;
		code?: string | null;
		data?: {
			Service_Line_Items?: Array<Record<string, ZohoFSMJsonValue>> | null;
			Service_Tasks_Line_Items?: Array<Record<string, ZohoFSMJsonValue>> | null;
			Part_Line_Items?: Array<Record<string, ZohoFSMJsonValue>> | null;
			Work_Orders?: Array<Record<string, ZohoFSMJsonValue>> | null;
		} | null;
		status?: string | null;
	};
	'workOrders.delete': {
		data?: Array<{
			code?: string | null;
			details?: Record<string, ZohoFSMJsonValue> | null;
			message?: string | null;
			status?: string | null;
		}> | null;
		link_deletion?: Array<{
			module?: string | null;
			ids?: Array<number> | null;
			status?: string | null;
		}> | null;
	};
	'workOrders.get': {
		data?: Array<{
			Owner?: Record<string, ZohoFSMJsonValue> | null;
			Estimate?: ZohoFSMJsonValue | null;
			Company?: ZohoFSMJsonValue | null;
			Email?: string | null;
			Discount?: ZohoFSMJsonValue | null;
			$currency_symbol?: string | null;
			Cancellation_Reason?: ZohoFSMJsonValue | null;
			Config?: string | null;
			Closed_Time?: ZohoFSMJsonValue | null;
			Cancelled_Or_Terminated_Time?: ZohoFSMJsonValue | null;
			Dispatcher?: Record<string, ZohoFSMJsonValue> | null;
			Name?: string | null;
			Tax_Amount?: number | null;
			Invalid_Data?: boolean | null;
			Modified_By?: Record<string, ZohoFSMJsonValue> | null;
			Service_Line_Items?: Array<Record<string, ZohoFSMJsonValue>> | null;
			Exchange_Rate?: number | null;
			Cancellation_Message?: ZohoFSMJsonValue | null;
			Phone?: ZohoFSMJsonValue | null;
			Currency?: string | null;
			Service_Address?: Record<string, ZohoFSMJsonValue> | null;
			Asset?: ZohoFSMJsonValue | null;
			id?: string | null;
			Discount_Type?: ZohoFSMJsonValue | null;
			Skill_Line_Items?: Array<Record<string, ZohoFSMJsonValue>> | null;
			Status?: string | null;
			Grand_Total?: number | null;
			Appointments_X_Services?: Array<Record<string, ZohoFSMJsonValue>> | null;
			Modified_Time?: string | null;
			Territory?: Record<string, ZohoFSMJsonValue> | null;
			Follow_Up_Estimates?: Array<ZohoFSMJsonValue> | null;
			Due_Date?: ZohoFSMJsonValue | null;
			Adjustment?: number | null;
			Created_Time?: string | null;
			Priority?: string | null;
			Request?: ZohoFSMJsonValue | null;
			Sub_Total?: number | null;
			$editable?: boolean | null;
			Completed_Time?: ZohoFSMJsonValue | null;
			Contact?: Record<string, ZohoFSMJsonValue> | null;
			Type?: string | null;
			Parent_Work_Order?: ZohoFSMJsonValue | null;
			Preference?: Record<string, ZohoFSMJsonValue> | null;
			Billing_Address?: Record<string, ZohoFSMJsonValue> | null;
			Summary?: string | null;
			Created_By?: Record<string, ZohoFSMJsonValue> | null;
			Part_Line_Items?: Array<Record<string, ZohoFSMJsonValue>> | null;
		}> | null;
	};
	'workOrders.list': {
		data?: Array<{
			Owner?: Record<string, ZohoFSMJsonValue> | null;
			Estimate?: ZohoFSMJsonValue | null;
			Company?: ZohoFSMJsonValue | null;
			Email?: string | null;
			Discount?: ZohoFSMJsonValue | null;
			$currency_symbol?: string | null;
			Cancellation_Reason?: ZohoFSMJsonValue | null;
			Config?: string | null;
			Closed_Time?: ZohoFSMJsonValue | null;
			Cancelled_Or_Terminated_Time?: ZohoFSMJsonValue | null;
			Dispatcher?: Record<string, ZohoFSMJsonValue> | null;
			Name?: string | null;
			Tax_Amount?: number | null;
			Invalid_Data?: boolean | null;
			Modified_By?: Record<string, ZohoFSMJsonValue> | null;
			Exchange_Rate?: number | null;
			Cancellation_Message?: ZohoFSMJsonValue | null;
			Phone?: ZohoFSMJsonValue | null;
			Currency?: string | null;
			Service_Address?: Record<string, ZohoFSMJsonValue> | null;
			Asset?: ZohoFSMJsonValue | null;
			id?: string | null;
			Discount_Type?: ZohoFSMJsonValue | null;
			Status?: string | null;
			Grand_Total?: number | null;
			Modified_Time?: string | null;
			Territory?: Record<string, ZohoFSMJsonValue> | null;
			Due_Date?: ZohoFSMJsonValue | null;
			Adjustment?: number | null;
			Created_Time?: string | null;
			Priority?: string | null;
			Request?: ZohoFSMJsonValue | null;
			Sub_Total?: number | null;
			$editable?: boolean | null;
			Completed_Time?: ZohoFSMJsonValue | null;
			Contact?: Record<string, ZohoFSMJsonValue> | null;
			Type?: string | null;
			Parent_Work_Order?: ZohoFSMJsonValue | null;
			Preference?: Record<string, ZohoFSMJsonValue> | null;
			Billing_Address?: Record<string, ZohoFSMJsonValue> | null;
			Summary?: string | null;
			Created_By?: Record<string, ZohoFSMJsonValue> | null;
		}> | null;
		info?: {
			per_page?: number | null;
			count?: number | null;
			page?: number | null;
			more_records?: boolean | null;
		} | null;
	};
	'workOrders.update': {
		data?: Array<{
			code?: string | null;
			details?: Record<string, ZohoFSMJsonValue> | null;
			message?: string | null;
			status?: string | null;
		}> | null;
	};
};
