// Generated from Site24x7's public API reference (https://www.site24x7.com/help/api/,
// fetched 2026-12-11); site24x7-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. The runtime projects the reviewed
// response fields from the manifest.

export type Site24x7JsonValue =
	| null
	| boolean
	| number
	| string
	| Site24x7JsonValue[]
	| { [key: string]: Site24x7JsonValue | undefined };

export const SITE24X7_OPERATION_IDS = [
	'locationProfiles.get',
	'locationProfiles.list',
	'locations.list',
	'maintenance.get',
	'maintenance.list',
	'monitorGroups.delete',
	'monitorGroups.get',
	'monitorGroups.list',
	'monitorTypes.list',
	'monitors.delete',
	'monitors.get',
	'monitors.list',
	'monitors.listGroups',
	'slas.get',
	'slas.list',
	'status.getCounts',
	'status.getGroupCounts',
	'status.list',
	'status.listTypeCounts',
	'tags.create',
	'tags.delete',
	'tags.get',
	'tags.list',
	'tags.listMonitors',
	'tags.update',
] as const;

export type Site24x7OperationId = (typeof SITE24X7_OPERATION_IDS)[number];

export type Site24x7OperationInputs = {
	'locationProfiles.get': {
		profile_id: string;
	};
	'locationProfiles.list': Record<string, never>;
	'locations.list': Record<string, never>;
	'maintenance.get': {
		maintenance_id: string;
	};
	'maintenance.list': Record<string, never>;
	'monitorGroups.delete': {
		group_id: string;
	};
	'monitorGroups.get': {
		group_id: string;
	};
	'monitorGroups.list': {
		subgroup_required?: boolean;
	};
	'monitorTypes.list': Record<string, never>;
	'monitors.delete': {
		monitor_id: string;
	};
	'monitors.get': {
		monitor_id: string;
	};
	'monitors.list': Record<string, never>;
	'monitors.listGroups': {
		monitor_id: string;
	};
	'slas.get': {
		sla_id: string;
	};
	'slas.list': Record<string, never>;
	'status.getCounts': Record<string, never>;
	'status.getGroupCounts': {
		group_id: string;
	};
	'status.list': {
		group_required?: boolean;
		apm_required?: boolean;
		suspended_required?: boolean;
		locations_required?: boolean;
		status_required?: string;
	};
	'status.listTypeCounts': Record<string, never>;
	'tags.create': {
		tag_name: string;
		tag_value?: string;
		tag_color?: string;
		tag_type?: 1 | 2;
	};
	'tags.delete': {
		tag_id: string;
	};
	'tags.get': {
		tag_id: string;
	};
	'tags.list': Record<string, never>;
	'tags.listMonitors': {
		tag_id: string;
	};
	'tags.update': {
		tag_id: string;
		tag_name: string;
		tag_value?: string;
		tag_color?: string;
		tag_type?: 1 | 2;
	};
};

type Site24x7ProviderOutputs = {
	'locationProfiles.get': {
		code?: number | null;
		message?: string | null;
		data?: {
			profile_id?: string | null;
			profile_name?: string | null;
			primary_location?: string | null;
			secondary_locations?: Array<string> | null;
		} | null;
	};
	'locationProfiles.list': {
		code?: number | null;
		message?: string | null;
		data?: Array<{
			profile_id?: string | null;
			profile_name?: string | null;
			primary_location?: string | null;
			secondary_locations?: Array<string> | null;
		}> | null;
	};
	'locations.list': {
		code?: number | null;
		message?: string | null;
		data?: {
			locations?: Array<{
				location_id?: string | null;
				display_name?: string | null;
				city_name?: string | null;
				city_short?: string | null;
				country_name?: string | null;
				continent?: string | null;
				use_ipv6?: boolean | null;
			}> | null;
		} | null;
	};
	'maintenance.get': {
		code?: number | null;
		message?: string | null;
		data?: {
			maintenance_id?: string | null;
			display_name?: string | null;
			description?: string | null;
			start_date?: string | null;
			start_time?: string | null;
			end_date?: string | null;
			end_time?: string | null;
			maintenance_type?: number | null;
			maintenance_status?: string | null;
		} | null;
	};
	'maintenance.list': {
		code?: number | null;
		message?: string | null;
		data?: Array<{
			maintenance_id?: string | null;
			display_name?: string | null;
			description?: string | null;
			start_date?: string | null;
			start_time?: string | null;
			end_date?: string | null;
			end_time?: string | null;
			maintenance_type?: number | null;
			maintenance_status?: string | null;
		}> | null;
	};
	'monitorGroups.delete': {
		code?: number | null;
		message?: string | null;
	};
	'monitorGroups.get': {
		code?: number | null;
		message?: string | null;
		data?: {
			group_id?: string | null;
			display_name?: string | null;
			description?: string | null;
			monitors?: Array<string> | null;
			suppress_alert?: boolean | null;
			health_threshold_count?: number | null;
			group_type?: number | null;
		} | null;
	};
	'monitorGroups.list': {
		code?: number | null;
		message?: string | null;
		data?: Array<{
			group_id?: string | null;
			display_name?: string | null;
			description?: string | null;
			monitors?: Array<string> | null;
			suppress_alert?: boolean | null;
			health_threshold_count?: number | null;
			group_type?: number | null;
			subgroups?: Array<{
				group_id?: string | null;
				display_name?: string | null;
				description?: string | null;
				monitors?: Array<string> | null;
				suppress_alert?: boolean | null;
				health_threshold_count?: number | null;
				group_type?: number | null;
			}> | null;
		}> | null;
	};
	'monitorTypes.list': {
		code?: number | null;
		message?: string | null;
		data?: Array<{
			id?: string | null;
			name?: string | null;
		}> | null;
	};
	'monitors.delete': {
		code?: number | null;
		message?: string | null;
		data?: {
			resource_name?: string | null;
		} | null;
	};
	'monitors.get': {
		code?: number | null;
		message?: string | null;
		data?: {
			monitor_id?: string | null;
			display_name?: string | null;
			monitor_type?: string | null;
			location_profile_id?: string | null;
			threshold_profile_id?: string | null;
			notification_profile_id?: string | null;
			state?: number | null;
		} | null;
	};
	'monitors.list': {
		code?: number | null;
		message?: string | null;
		data?: Array<{
			monitor_id?: string | null;
			display_name?: string | null;
			monitor_type?: string | null;
			location_profile_id?: string | null;
			threshold_profile_id?: string | null;
			notification_profile_id?: string | null;
			state?: number | null;
		}> | null;
	};
	'monitors.listGroups': {
		code?: number | null;
		message?: string | null;
		data?: {
			monitor_groups?: Array<string> | null;
			monitor_id?: string | null;
		} | null;
	};
	'slas.get': {
		code?: number | null;
		message?: string | null;
		data?: {
			sla_id?: string | null;
			display_name?: string | null;
			description?: string | null;
			business_hours_id?: string | null;
			type?: number | null;
		} | null;
	};
	'slas.list': {
		code?: number | null;
		message?: string | null;
		data?: Array<{
			sla_id?: string | null;
			display_name?: string | null;
			description?: string | null;
			business_hours_id?: string | null;
			type?: number | null;
		}> | null;
	};
	'status.getCounts': {
		code?: number | null;
		message?: string | null;
		data?: {
			down?: {
				count?: number | null;
				status?: number | null;
				status_name?: string | null;
			} | null;
			up?: {
				count?: number | null;
				status?: number | null;
				status_name?: string | null;
			} | null;
			critical?: {
				count?: number | null;
				status?: number | null;
				status_name?: string | null;
			} | null;
			trouble?: {
				count?: number | null;
				status?: number | null;
				status_name?: string | null;
			} | null;
			suspended?: {
				count?: number | null;
				status?: number | null;
				status_name?: string | null;
			} | null;
			maintenance?: {
				count?: number | null;
				status?: number | null;
				status_name?: string | null;
			} | null;
			discovery?: {
				count?: number | null;
				status?: number | null;
				status_name?: string | null;
			} | null;
			configuration_error?: {
				count?: number | null;
				status?: number | null;
				status_name?: string | null;
			} | null;
			total?: {
				count?: number | null;
				status?: number | null;
				status_name?: string | null;
			} | null;
		} | null;
	};
	'status.getGroupCounts': {
		code?: number | null;
		message?: string | null;
		data?: {
			down?: {
				count?: number | null;
				status?: number | null;
				status_name?: string | null;
			} | null;
			up?: {
				count?: number | null;
				status?: number | null;
				status_name?: string | null;
			} | null;
			critical?: {
				count?: number | null;
				status?: number | null;
				status_name?: string | null;
			} | null;
			trouble?: {
				count?: number | null;
				status?: number | null;
				status_name?: string | null;
			} | null;
			suspended?: {
				count?: number | null;
				status?: number | null;
				status_name?: string | null;
			} | null;
			maintenance?: {
				count?: number | null;
				status?: number | null;
				status_name?: string | null;
			} | null;
			discovery?: {
				count?: number | null;
				status?: number | null;
				status_name?: string | null;
			} | null;
			configuration_error?: {
				count?: number | null;
				status?: number | null;
				status_name?: string | null;
			} | null;
			total?: {
				count?: number | null;
				status?: number | null;
				status_name?: string | null;
			} | null;
			group_id?: string | null;
			group_name?: string | null;
		} | null;
	};
	'status.list': {
		code?: number | null;
		message?: string | null;
		data?: {
			monitors?: Array<{
				monitor_id?: string | null;
				name?: string | null;
				monitor_type?: string | null;
				status?: number | null;
				last_polled_time?: string | null;
			}> | null;
			monitors_count?: {
				down?: number | null;
				up?: number | null;
				critical?: number | null;
				trouble?: number | null;
				suspended?: number | null;
				maintenance?: number | null;
				discovery?: number | null;
				configuration_error?: number | null;
				total?: number | null;
			} | null;
		} | null;
	};
	'status.listTypeCounts': {
		code?: number | null;
		message?: string | null;
		data?: Array<{
			down?: {
				count?: number | null;
				status?: number | null;
				status_name?: string | null;
			} | null;
			up?: {
				count?: number | null;
				status?: number | null;
				status_name?: string | null;
			} | null;
			critical?: {
				count?: number | null;
				status?: number | null;
				status_name?: string | null;
			} | null;
			trouble?: {
				count?: number | null;
				status?: number | null;
				status_name?: string | null;
			} | null;
			suspended?: {
				count?: number | null;
				status?: number | null;
				status_name?: string | null;
			} | null;
			maintenance?: {
				count?: number | null;
				status?: number | null;
				status_name?: string | null;
			} | null;
			discovery?: {
				count?: number | null;
				status?: number | null;
				status_name?: string | null;
			} | null;
			configuration_error?: {
				count?: number | null;
				status?: number | null;
				status_name?: string | null;
			} | null;
			total?: {
				count?: number | null;
				status?: number | null;
				status_name?: string | null;
			} | null;
			monitor_type?: string | null;
			monitor_type_name?: string | null;
			status_name?: string | null;
			status?: number | null;
		}> | null;
	};
	'tags.create': {
		code?: number | null;
		message?: string | null;
		data?: {
			tag_id?: string | null;
			tag_name?: string | null;
			tag_value?: string | null;
			tag_color?: string | null;
			tag_type?: number | null;
		} | null;
	};
	'tags.delete': {
		code?: number | null;
		message?: string | null;
	};
	'tags.get': {
		code?: number | null;
		message?: string | null;
		data?: {
			tag_id?: string | null;
			tag_name?: string | null;
			tag_value?: string | null;
			tag_color?: string | null;
			tag_type?: number | null;
		} | null;
	};
	'tags.list': {
		code?: number | null;
		message?: string | null;
		data?: Array<{
			tag_id?: string | null;
			tag_name?: string | null;
			tag_value?: string | null;
			tag_color?: string | null;
			tag_type?: number | null;
		}> | null;
	};
	'tags.listMonitors': {
		code?: number | null;
		message?: string | null;
		data?: {
			monitors?: Array<string> | null;
			id?: string | null;
			name?: string | null;
			value?: string | null;
			color?: string | null;
		} | null;
	};
	'tags.update': {
		code?: number | null;
		message?: string | null;
		data?: {
			tag_id?: string | null;
			tag_name?: string | null;
			tag_value?: string | null;
			tag_color?: string | null;
			tag_type?: number | null;
		} | null;
	};
};

export type Site24x7OperationOutputs = {
	[Id in keyof Site24x7ProviderOutputs]:
		| Site24x7ProviderOutputs[Id]
		| { ok: true; status: number };
};
