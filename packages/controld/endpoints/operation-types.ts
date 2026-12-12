// Generated from ControlD's OpenAPI spec (https://docs.controld.com/reference/get_profiles.md,
// fetched 2026-12-11); controld-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type ControlDJsonValue =
	| null
	| boolean
	| number
	| string
	| ControlDJsonValue[]
	| { [key: string]: ControlDJsonValue | undefined };

export const CONTROLD_OPERATION_IDS = [
	'account.get',
	'analytics.listLevels',
	'analytics.listRegions',
	'endpoints.create',
	'endpoints.delete',
	'endpoints.list',
	'endpoints.listTypes',
	'endpoints.update',
	'filters.listExternal',
	'filters.listNative',
	'filters.set',
	'filters.setBatch',
	'folders.list',
	'internalDomains.list',
	'organizations.get',
	'organizations.listChildren',
	'profiles.create',
	'profiles.delete',
	'profiles.getDefaultRule',
	'profiles.list',
	'profiles.listOptions',
	'profiles.rename',
	'restrictions.disable',
	'restrictions.listAvailable',
	'restrictions.listEnabled',
	'restrictions.set',
	'rules.createBlock',
	'rules.delete',
	'rules.list',
	'services.listCategories',
	'services.listCategory',
	'services.listProfile',
] as const;

export type ControlDOperationId = (typeof CONTROLD_OPERATION_IDS)[number];

export type ControlDOperationInputs = {
	'account.get': Record<string, never>;
	'analytics.listLevels': Record<string, never>;
	'analytics.listRegions': Record<string, never>;
	'endpoints.create': {
		/** Device name */
		name: string;
		/** Number of devices using this Endpoint */
		client_count: string;
		/** Primary key of main profile to enforce on this device */
		profile_id: string;
		/** Primary key of a second profile to enforce */
		profile_id2?: string;
		/** Device icon/type */
		icon: string;
		/** Set analytics level on device. 0 = off, 1 = basic, 2 = full */
		stats?: 0 | 1 | 2;
		/** Make this device restricted, only previously authorized IPs will be able to query against it */
		restricted?: 0 | 1;
		/** Add a description or comment to the device */
		desc?: string;
	};
	'endpoints.delete': {
		/** Device/Resolver ID */
		device_id: string;
	};
	'endpoints.list': Record<string, never>;
	'endpoints.listTypes': Record<string, never>;
	'endpoints.update': {
		/** Device/Resolver ID */
		device_id: string;
		/** New Device name */
		name?: string;
		/** Number of devices using this Endpoint */
		client_count?: string;
		/** Primary key of main profile to enforce on this device */
		profile_id?: string;
		/** Primary key of a second profile to enforce -1 to remove. */
		profile_id2?: string;
		/** Set analytics level on device. 0 = off, 1 = basic, 2 = full */
		stats?: 0 | 1 | 2;
		/** Make this device restricted. 0 to disable, 1 to enable. */
		restricted?: 0 | 1;
		/** Add a description or comment to the device */
		desc?: string;
	};
	'filters.listExternal': {
		/** Primary key (PK) of the profile */
		profile_id: string;
	};
	'filters.listNative': {
		/** Primary key (PK) of the profile */
		profile_id: string;
	};
	'filters.set': {
		/** Primary key (PK) of the profile */
		profile_id: string;
		/** Filter name */
		filter: string;
		/** Status of the filter. 1 to enable, 0 to disable. */
		status: 0 | 1;
	};
	'filters.setBatch': {
		/** Primary key (PK) of the profile */
		profile_id: string;
		filters: Array<{
			/** Filter name from the List FIlters endpoint */
			filter: string;
			/** Desired status of the filter. disabled (0) or enabled (1) */
			status: 0 | 1;
		}>;
	};
	'folders.list': {
		/** Primary key (PK) of the profile */
		profile_id: string;
	};
	'internalDomains.list': Record<string, never>;
	'organizations.get': Record<string, never>;
	'organizations.listChildren': Record<string, never>;
	'profiles.create': {
		/** Name of the new profile */
		name: string;
		/** Primary key of profile to clone. If ommited, a blank profile is created. */
		clone_profile_id?: string;
	};
	'profiles.delete': {
		/** Primary key (PK) of the profile */
		profile_id: string;
	};
	'profiles.getDefaultRule': {
		/** Primary key (PK) of the profile */
		profile_id: string;
	};
	'profiles.list': Record<string, never>;
	'profiles.listOptions': Record<string, never>;
	'profiles.rename': {
		/** Primary key (PK) of the profile */
		profile_id: string;
		/** Rename profile to this name */
		name: string;
	};
	'restrictions.disable': {
		/** Primary key (PK) of the profile */
		profile_id: string;
		/** Restriction identifier (PK), not its display name. Obtain available identifiers from GET /profiles/restrictions. */
		name: string;
	};
	'restrictions.listAvailable': Record<string, never>;
	'restrictions.listEnabled': {
		/** Primary key (PK) of the profile */
		profile_id: string;
	};
	'restrictions.set': {
		/** Primary key (PK) of the profile */
		profile_id: string;
		/** Restriction identifier (PK), not its display name. Obtain available identifiers from GET /profiles/restrictions. */
		name: string;
		/** 1 enables the restriction; 0 disables it. */
		status: 0 | 1;
	};
	'rules.createBlock': {
		/** Primary key (PK) of the profile */
		profile_id: string;
		hostnames: Array<string>;
		/** Optional ID of the folder to create this rule in, root folder if ommited */
		group?: number;
		/** Optional comment for the custom rule. Maximum 64 characters. */
		comment?: string;
	};
	'rules.delete': {
		/** Primary key (PK) of the profile */
		profile_id: string;
		/** Hostname to delete */
		hostname: string;
	};
	'rules.list': {
		/** Primary key (PK) of the profile */
		profile_id: string;
		/** Folder ID (0 or omit for root) */
		folder_id?: string | number;
	};
	'services.listCategories': Record<string, never>;
	'services.listCategory': {
		/** Category name */
		category: string;
	};
	'services.listProfile': {
		/** Primary key (PK) of the profile */
		profile_id: string;
	};
};

type DocumentedOutputs = {
	'account.get': {
		body?: {
			last_active?: number | null;
			proxy_access?: number | null;
			email_status?: number | null;
			status?: number | null;
			date?: string | null;
			PK?: string | null;
			twofa?: number | null;
		} | null;
		success?: boolean | null;
	};
	'analytics.listLevels': {
		success?: boolean | null;
		body?: ControlDJsonValue | null;
		message?: string | null;
	};
	'analytics.listRegions': {
		success?: boolean | null;
		body?: ControlDJsonValue | null;
		message?: string | null;
	};
	'endpoints.create': {
		body?: {
			PK?: string | null;
			ts?: number | null;
			name?: string | null;
			stats?: number | null;
			device_id?: string | null;
			status?: number | null;
			icon?: string | null;
			restricted?: number | null;
			learn_ip?: number | null;
			bump_tls?: number | null;
			desc?: string | null;
			profile?: {
				PK?: string | null;
				updated?: number | null;
				name?: string | null;
			} | null;
		} | null;
		success?: boolean | null;
		message?: string | null;
	};
	'endpoints.delete': {
		body?: Array<string> | null;
		success?: boolean | null;
		message?: string | null;
	};
	'endpoints.list': {
		body?: {
			devices?: Array<{
				PK?: string | null;
				ts?: number | null;
				name?: string | null;
				stats?: number | null;
				device_id?: string | null;
				status?: number | null;
				restricted?: number | null;
				learn_ip?: number | null;
				desc?: string | null;
				profile?: {
					PK?: string | null;
					updated?: number | null;
					name?: string | null;
				} | null;
				icon?: string | null;
			}> | null;
			activity?: boolean | null;
		} | null;
		success?: boolean | null;
	};
	'endpoints.listTypes': {
		body?: {
			types?: {
				os?: {
					name?: string | null;
					icons?: {
						'mobile-ios'?: string | null;
						'mobile-android'?: string | null;
						'desktop-windows'?: string | null;
						'desktop-mac'?: string | null;
						'desktop-linux'?: string | null;
					} | null;
				} | null;
				browser?: {
					name?: string | null;
					icons?: {
						'browser-chrome'?: string | null;
						'browser-firefox'?: string | null;
						'browser-edge'?: string | null;
						'browser-brave'?: string | null;
						'browser-other'?: string | null;
					} | null;
				} | null;
				tv?: {
					name?: string | null;
					icons?: {
						tv?: string | null;
						'tv-apple'?: string | null;
						'tv-android'?: string | null;
						'tv-firetv'?: string | null;
						'tv-samsung'?: string | null;
					} | null;
				} | null;
				router?: {
					name?: string | null;
					icons?: {
						router?: string | null;
						'router-openwrt'?: string | null;
						'router-ubiquiti'?: string | null;
						'router-asus'?: string | null;
						'router-ddwrt'?: string | null;
					} | null;
					setup_url?: string | null;
				} | null;
			} | null;
		} | null;
		success?: boolean | null;
	};
	'endpoints.update': {
		body?: {
			PK?: string | null;
			ts?: number | null;
			name?: string | null;
			stats?: number | null;
			device_id?: string | null;
			status?: number | null;
			restricted?: number | null;
			learn_ip?: number | null;
			desc?: string | null;
			profile?: {
				PK?: string | null;
				updated?: number | null;
				name?: string | null;
			} | null;
		} | null;
		success?: boolean | null;
		message?: string | null;
	};
	'filters.listExternal': {
		success?: boolean | null;
		body?: ControlDJsonValue | null;
		message?: string | null;
	};
	'filters.listNative': {
		body?: {
			filters?: Array<{
				PK?: string | null;
				name?: string | null;
				description?: string | null;
				additional?: string | null;
				sources?: Array<string> | null;
				options?: Array<{
					title?: string | null;
					description?: string | null;
					type?: string | null;
					name?: string | null;
					status?: number | null;
				}> | null;
				status?: number | null;
			}> | null;
		} | null;
		success?: boolean | null;
	};
	'filters.set': {
		body?: {
			filters?: Array<string> | null;
		} | null;
		success?: boolean | null;
	};
	'filters.setBatch': {
		body?: {
			filters?: Array<string> | null;
		} | null;
		success?: boolean | null;
	};
	'folders.list': {
		body?: {
			groups?: Array<{
				PK?: number | null;
				group?: string | null;
				action?: {
					status?: number | null;
					do?: number | null;
				} | null;
				count?: number | null;
			}> | null;
		} | null;
		success?: boolean | null;
	};
	'internalDomains.list': {
		body?: {
			inheritance?: {
				/** The parent Organization shares its entries with all Sub-Organizations. */
				apply_to_suborgs?: boolean | null;
				/** This Organization receives entries from its parent. */
				inherited_from_parent?: boolean | null;
			} | null;
			internal_domains?: {
				/** Entries owned by this Organization. */
				local?: Array<{
					id?: string | null;
					/** Lowercase domain suffix. Matches the domain and all of its subdomains. */
					domain?: string | null;
					/** `os` uses the Endpoint's current network or VPN DNS. `resolvers` uses the addresses in `resolvers`. */
					mode?: string | null;
					comment?: string | null;
					/** True when the entry is inherited from the parent Organization. Inherited entries are read-only. */
					inherited?: boolean | null;
					created_at?: string | null;
					updated_at?: string | null;
				}> | null;
				/** Read-only entries shared by the parent Organization. */
				inherited?: Array<{
					id?: string | null;
					/** Lowercase domain suffix. Matches the domain and all of its subdomains. */
					domain?: string | null;
					/** `os` uses the Endpoint's current network or VPN DNS. `resolvers` uses the addresses in `resolvers`. */
					mode?: string | null;
					comment?: string | null;
					/** True when the entry is inherited from the parent Organization. Inherited entries are read-only. */
					inherited?: boolean | null;
					created_at?: string | null;
					updated_at?: string | null;
				}> | null;
				/** What Endpoints receive: local and inherited entries combined, sorted by domain. A local entry replaces an inherited entry for the same domain. */
				effective?: Array<{
					domain?: string | null;
					mode?: string | null;
				}> | null;
			} | null;
		} | null;
		success?: boolean | null;
		message?: string | null;
	};
	'organizations.get': {
		body?: {
			organization?: {
				website?: string | null;
				address?: string | null;
				max_profiles?: number | null;
				status?: number | null;
				stats_endpoint?: string | null;
				max_users?: number | null;
				max_legacy_resolvers?: number | null;
				name?: string | null;
				price_users?: number | null;
				date?: string | null;
				max_routers?: number | null;
				price_routers?: number | null;
				max_sub_orgs?: number | null;
				contact_email?: string | null;
				PK?: string | null;
				members?: {
					count?: number | null;
				} | null;
				profiles?: {
					count?: number | null;
					max?: number | null;
				} | null;
				users?: {
					count?: number | null;
					max?: number | null;
					price?: number | null;
				} | null;
				routers?: {
					count?: number | null;
					max?: number | null;
					price?: number | null;
				} | null;
				sub_organizations?: {
					count?: number | null;
					max?: number | null;
				} | null;
			} | null;
		} | null;
		success?: boolean | null;
	};
	'organizations.listChildren': {
		body?: {
			sub_organizations?: Array<{
				contact_name?: string | null;
				stats_endpoint?: string | null;
				max_legacy_resolvers?: number | null;
				max_profiles?: number | null;
				max_routers?: number | null;
				max_users?: number | null;
				parent_org?: {
					name?: string | null;
					PK?: string | null;
				} | null;
				twofa_req?: number | null;
				contact_email?: string | null;
				status?: number | null;
				date?: string | null;
				name?: string | null;
				parent_profile?: {
					PK?: string | null;
					updated?: number | null;
					name?: string | null;
				} | null;
				website?: string | null;
				address?: string | null;
				PK?: string | null;
				members?: {
					count?: number | null;
				} | null;
				profiles?: {
					count?: number | null;
					max?: number | null;
				} | null;
				users?: {
					count?: number | null;
					max?: number | null;
					price?: number | null;
				} | null;
				routers?: {
					count?: number | null;
					max?: number | null;
					price?: number | null;
				} | null;
				sub_organizations?: {
					count?: number | null;
					max?: number | null;
				} | null;
			}> | null;
		} | null;
		success?: boolean | null;
	};
	'profiles.create': {
		success?: boolean | null;
		body?: ControlDJsonValue | null;
		message?: string | null;
	};
	'profiles.delete': {
		success?: boolean | null;
		body?: ControlDJsonValue | null;
		message?: string | null;
	};
	'profiles.getDefaultRule': {
		body?: {
			default?: {
				do?: number | null;
				via?: string | null;
				status?: number | null;
			} | null;
		} | null;
		success?: boolean | null;
	};
	'profiles.list': {
		body?: {
			profiles?: Array<{
				PK?: string | null;
				updated?: number | null;
				name?: string | null;
				stats?: number | null;
				profile?: {
					flt?: {
						count?: number | null;
					} | null;
					cflt?: {
						count?: number | null;
					} | null;
					ipflt?: {
						count?: number | null;
					} | null;
					rule?: {
						count?: number | null;
					} | null;
					svc?: {
						count?: number | null;
					} | null;
					grp?: {
						count?: number | null;
					} | null;
					opt?: {
						count?: number | null;
						data?: Array<{
							PK?: string | null;
							value?: number | null;
						}> | null;
					} | null;
					da?: {
						do?: number | null;
						via?: string | null;
						status?: number | null;
					} | null;
				} | null;
			}> | null;
		} | null;
		success?: boolean | null;
	};
	'profiles.listOptions': {
		body?: {
			options?: Array<{
				PK?: string | null;
				title?: string | null;
				description?: string | null;
				type?: string | null;
				default_value?: number | null;
				info_url?: string | null;
			}> | null;
		} | null;
		success?: boolean | null;
	};
	'profiles.rename': {
		success?: boolean | null;
		body?: ControlDJsonValue | null;
		message?: string | null;
	};
	'restrictions.disable': {
		body?: Array<ControlDJsonValue> | null;
		success?: boolean | null;
		message?: string | null;
	};
	'restrictions.listAvailable': {
		body?: {
			restrictions?: Array<{
				/** Restriction identifier used in profile restriction requests. */
				PK?: string | null;
				/** Display name. */
				name?: string | null;
				/** Description of the restriction, or null when not set. */
				description?: string | null;
			}> | null;
		} | null;
		success?: boolean | null;
	};
	'restrictions.listEnabled': {
		body?: {
			restrictions?: Array<string> | null;
		} | null;
		success?: boolean | null;
	};
	'restrictions.set': {
		body?: {
			restrictions?: Array<string> | null;
		} | null;
		success?: boolean | null;
	};
	'rules.createBlock': {
		body?: {
			rules?: Array<{
				do?: number | null;
				status?: number | null;
				via?: string | null;
				group?: number | null;
				order?: number | null;
			}> | null;
		} | null;
		success?: boolean | null;
	};
	'rules.delete': {
		success?: boolean | null;
		body?: ControlDJsonValue | null;
		message?: string | null;
	};
	'rules.list': {
		body?: {
			rules?: Array<{
				PK?: string | null;
				order?: number | null;
				group?: number | null;
				action?: {
					do?: number | null;
					via?: string | null;
					status?: number | null;
				} | null;
			}> | null;
		} | null;
		success?: boolean | null;
	};
	'services.listCategories': {
		body?: {
			categories?: Array<{
				PK?: string | null;
				name?: string | null;
				description?: string | null;
				count?: number | null;
			}> | null;
		} | null;
		success?: boolean | null;
	};
	'services.listCategory': {
		body?: {
			services?: Array<{
				category?: string | null;
				name?: string | null;
				unlock_location?: string | null;
				PK?: string | null;
				locations?: Array<string> | null;
				warning?: string | null;
			}> | null;
		} | null;
		success?: boolean | null;
	};
	'services.listProfile': {
		body?: {
			services?: Array<{
				locations?: Array<string> | null;
				name?: string | null;
				unlock_location?: string | null;
				warning?: string | null;
				category?: string | null;
				PK?: string | null;
				action?: {
					do?: number | null;
					status?: number | null;
					via?: string | null;
				} | null;
			}> | null;
		} | null;
		success?: boolean | null;
	};
};

export type ControlDAcknowledgement = {
	ok: true;
	status: number;
	response?: ControlDJsonValue;
	responseVerified?: false;
};

export type ControlDOperationOutputs = {
	[Id in ControlDOperationId]: DocumentedOutputs[Id] | ControlDAcknowledgement;
};
