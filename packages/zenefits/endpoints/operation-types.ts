// Generated from Zenefits's OpenAPI spec (https://developers.zenefits.com/llms.txt,
// fetched 2026-12-11); zenefits-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type ZenefitsJsonValue =
	| null
	| boolean
	| number
	| string
	| ZenefitsJsonValue[]
	| { [key: string]: ZenefitsJsonValue | undefined };

export const ZENEFITS_OPERATION_IDS = [
	'applications.get',
	'applications.list',
	'companies.get',
	'companies.list',
	'companyBanks.get',
	'companyBanks.list',
	'companyBanks.listByCompany',
	'customFields.get',
	'customFields.list',
	'departments.get',
	'departments.list',
	'departments.listByCompany',
	'employeeBanks.get',
	'employeeBanks.list',
	'employeeBanks.listByPerson',
	'employments.get',
	'employments.list',
	'employments.listByPerson',
	'flows.list',
	'flows.listBySubscription',
	'flows.updateFields',
	'installations.get',
	'installations.list',
	'installations.updateFields',
	'installations.updateStatus',
	'laborGroupTypes.get',
	'laborGroupTypes.list',
	'laborGroups.get',
	'laborGroups.list',
	'laborGroups.listByType',
	'locations.get',
	'locations.list',
	'locations.listByCompany',
	'me.get',
	'people.get',
	'people.list',
	'people.listByCompany',
	'subscriptions.updateFields',
	'subscriptions.updateStatus',
	'vacationRequests.get',
	'vacationRequests.list',
	'vacationRequests.listByType',
] as const;

export type ZenefitsOperationId = (typeof ZENEFITS_OPERATION_IDS)[number];

export type ZenefitsOperationInputs = {
	'applications.get': {
		/** TriNet app ID. */
		appId: string;
		/** Space-separated fields to expand. Use dots for nested expansions. */
		includes?: string;
	};
	'applications.list': {
		/** Space-separated fields to expand. Use dots for nested expansions. */
		includes?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Return IDs after this cursor. */
		starting_after?: string;
		/** Return IDs before this cursor. */
		ending_before?: string;
	};
	'companies.get': {
		/** TriNet id. */
		id: string;
		/** Space-separated fields to expand. Use dots for nested expansions. */
		includes?: string;
	};
	'companies.list': {
		/** Space-separated fields to expand. Use dots for nested expansions. */
		includes?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Return IDs after this cursor. */
		starting_after?: string;
		/** Return IDs before this cursor. */
		ending_before?: string;
	};
	'companyBanks.get': {
		/** TriNet bank ID. */
		bankId: string;
		/** Space-separated fields to expand. Use dots for nested expansions. */
		includes?: string;
	};
	'companyBanks.list': {
		/** Space-separated fields to expand. Use dots for nested expansions. */
		includes?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Return IDs after this cursor. */
		starting_after?: string;
		/** Return IDs before this cursor. */
		ending_before?: string;
	};
	'companyBanks.listByCompany': {
		/** TriNet company ID. */
		companyId: string;
		/** Space-separated fields to expand. Use dots for nested expansions. */
		includes?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Return IDs after this cursor. */
		starting_after?: string;
		/** Return IDs before this cursor. */
		ending_before?: string;
	};
	'customFields.get': {
		/** TriNet id. */
		id: string;
		/** Space-separated fields to expand. Use dots for nested expansions. */
		includes?: string;
	};
	'customFields.list': {
		/** Space-separated fields to expand. Use dots for nested expansions. */
		includes?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Return IDs after this cursor. */
		starting_after?: string;
		/** Return IDs before this cursor. */
		ending_before?: string;
	};
	'departments.get': {
		/** TriNet department ID. */
		departmentId: string;
		/** Space-separated fields to expand. Use dots for nested expansions. */
		includes?: string;
	};
	'departments.list': {
		/** Space-separated fields to expand. Use dots for nested expansions. */
		includes?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Return IDs after this cursor. */
		starting_after?: string;
		/** Return IDs before this cursor. */
		ending_before?: string;
	};
	'departments.listByCompany': {
		/** TriNet id. */
		id: string;
		/** Space-separated fields to expand. Use dots for nested expansions. */
		includes?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Return IDs after this cursor. */
		starting_after?: string;
		/** Return IDs before this cursor. */
		ending_before?: string;
	};
	'employeeBanks.get': {
		/** TriNet bank ID. */
		bankId: string;
		/** Space-separated fields to expand. Use dots for nested expansions. */
		includes?: string;
	};
	'employeeBanks.list': {
		/** Space-separated fields to expand. Use dots for nested expansions. */
		includes?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Return IDs after this cursor. */
		starting_after?: string;
		/** Return IDs before this cursor. */
		ending_before?: string;
		/** Filter by person ID. */
		person?: string;
	};
	'employeeBanks.listByPerson': {
		/** TriNet person ID. */
		personId: string;
		/** Space-separated fields to expand. Use dots for nested expansions. */
		includes?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Return IDs after this cursor. */
		starting_after?: string;
		/** Return IDs before this cursor. */
		ending_before?: string;
		/** Filter by person ID. */
		person?: string;
	};
	'employments.get': {
		/** TriNet employment ID. */
		employmentId: string;
		/** Space-separated fields to expand. Use dots for nested expansions. */
		includes?: string;
	};
	'employments.list': {
		/** Space-separated fields to expand. Use dots for nested expansions. */
		includes?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Return IDs after this cursor. */
		starting_after?: string;
		/** Return IDs before this cursor. */
		ending_before?: string;
		/** Filter by person ID. */
		person?: string;
	};
	'employments.listByPerson': {
		/** TriNet person ID. */
		personId: string;
		/** Space-separated fields to expand. Use dots for nested expansions. */
		includes?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Return IDs after this cursor. */
		starting_after?: string;
		/** Return IDs before this cursor. */
		ending_before?: string;
		/** Filter by person ID. */
		person?: string;
	};
	'flows.list': {
		/** Space-separated fields to expand. Use dots for nested expansions. */
		includes?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Return IDs after this cursor. */
		starting_after?: string;
		/** Return IDs before this cursor. */
		ending_before?: string;
	};
	'flows.listBySubscription': {
		/** TriNet subscription ID. */
		subscriptionId: string;
		/** Space-separated fields to expand. Use dots for nested expansions. */
		includes?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Return IDs after this cursor. */
		starting_after?: string;
		/** Return IDs before this cursor. */
		ending_before?: string;
	};
	'flows.updateFields': {
		/** TriNet flow ID. */
		flowId: string;
		fields: Record<string, ZenefitsJsonValue>;
	};
	'installations.get': {
		/** TriNet installation ID. */
		installationId: string;
		/** Space-separated fields to expand. Use dots for nested expansions. */
		includes?: string;
	};
	'installations.list': {
		/** Space-separated fields to expand. Use dots for nested expansions. */
		includes?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Return IDs after this cursor. */
		starting_after?: string;
		/** Return IDs before this cursor. */
		ending_before?: string;
	};
	'installations.updateFields': {
		/** TriNet installation ID. */
		installationId: string;
		fields: Record<string, ZenefitsJsonValue>;
	};
	'installations.updateStatus': {
		/** TriNet installation ID. */
		installationId: string;
		status: 'ok' | 'not_enrolled';
	};
	'laborGroupTypes.get': {
		/** TriNet id. */
		id: string;
		/** Space-separated fields to expand. Use dots for nested expansions. */
		includes?: string;
	};
	'laborGroupTypes.list': {
		/** Space-separated fields to expand. Use dots for nested expansions. */
		includes?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Return IDs after this cursor. */
		starting_after?: string;
		/** Return IDs before this cursor. */
		ending_before?: string;
	};
	'laborGroups.get': {
		/** TriNet id. */
		id: string;
		/** Space-separated fields to expand. Use dots for nested expansions. */
		includes?: string;
	};
	'laborGroups.list': {
		/** Space-separated fields to expand. Use dots for nested expansions. */
		includes?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Return IDs after this cursor. */
		starting_after?: string;
		/** Return IDs before this cursor. */
		ending_before?: string;
	};
	'laborGroups.listByType': {
		/** TriNet laborGroupType ID. */
		laborGroupTypeId: string;
		/** Space-separated fields to expand. Use dots for nested expansions. */
		includes?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Return IDs after this cursor. */
		starting_after?: string;
		/** Return IDs before this cursor. */
		ending_before?: string;
	};
	'locations.get': {
		/** TriNet location ID. */
		locationId: string;
		/** Space-separated fields to expand. Use dots for nested expansions. */
		includes?: string;
	};
	'locations.list': {
		/** Space-separated fields to expand. Use dots for nested expansions. */
		includes?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Return IDs after this cursor. */
		starting_after?: string;
		/** Return IDs before this cursor. */
		ending_before?: string;
	};
	'locations.listByCompany': {
		/** TriNet company ID. */
		companyId: string;
		/** Space-separated fields to expand. Use dots for nested expansions. */
		includes?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Return IDs after this cursor. */
		starting_after?: string;
		/** Return IDs before this cursor. */
		ending_before?: string;
	};
	'me.get': {
		/** Space-separated fields to expand. Use dots for nested expansions. */
		includes?: string;
	};
	'people.get': {
		/** TriNet id. */
		id: string;
		/** Space-separated fields to expand. Use dots for nested expansions. */
		includes?: string;
	};
	'people.list': {
		/** Space-separated fields to expand. Use dots for nested expansions. */
		includes?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Return IDs after this cursor. */
		starting_after?: string;
		/** Return IDs before this cursor. */
		ending_before?: string;
		/** Filter by company ID. */
		company?: string;
		/** Filter by department ID. */
		department?: string;
		/** Filter by location ID. */
		location?: string;
		/** Filter by manager ID. */
		manager?: string;
	};
	'people.listByCompany': {
		/** TriNet company ID. */
		companyId: string;
		/** Space-separated fields to expand. Use dots for nested expansions. */
		includes?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Return IDs after this cursor. */
		starting_after?: string;
		/** Return IDs before this cursor. */
		ending_before?: string;
		/** Filter by company ID. */
		company?: string;
		/** Filter by department ID. */
		department?: string;
		/** Filter by location ID. */
		location?: string;
		/** Filter by manager ID. */
		manager?: string;
	};
	'subscriptions.updateFields': {
		/** TriNet subscription ID. */
		subscriptionId: string;
		fields: Record<string, ZenefitsJsonValue>;
	};
	'subscriptions.updateStatus': {
		/** TriNet subscription ID. */
		subscriptionId: string;
		status: 'ok' | 'not_enrolled' | 'disabled';
	};
	'vacationRequests.get': {
		/** TriNet id. */
		id: string;
		/** Space-separated fields to expand. Use dots for nested expansions. */
		includes?: string;
	};
	'vacationRequests.list': {
		/** Space-separated fields to expand. Use dots for nested expansions. */
		includes?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Return IDs after this cursor. */
		starting_after?: string;
		/** Return IDs before this cursor. */
		ending_before?: string;
	};
	'vacationRequests.listByType': {
		/** TriNet vacationType ID. */
		vacationTypeId: string;
		/** Space-separated fields to expand. Use dots for nested expansions. */
		includes?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Return IDs after this cursor. */
		starting_after?: string;
		/** Return IDs before this cursor. */
		ending_before?: string;
	};
};

export type ZenefitsOperationOutputs = {
	'applications.get':
		| {
				data?: {
					id?: string | null;
					object?: string | null;
					url?: string | null;
				} | null;
				error?: string | null;
				object?: string | null;
				status?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'applications.list':
		| {
				data?: {
					data?: Array<Record<string, ZenefitsJsonValue>> | null;
					next_url?: ZenefitsJsonValue | null;
					object?: string | null;
					url?: string | null;
				} | null;
				error?: string | null;
				object?: string | null;
				status?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'companies.get':
		| {
				data?: {
					company_banks?: {
						object?: string | null;
						ref_object?: string | null;
						url?: string | null;
					} | null;
					departments?: {
						object?: string | null;
						ref_object?: string | null;
						url?: string | null;
					} | null;
					id?: string | null;
					legal_city?: string | null;
					legal_name?: string | null;
					legal_state?: string | null;
					legal_street1?: string | null;
					legal_street2?: string | null;
					legal_zip?: string | null;
					locations?: {
						object?: string | null;
						ref_object?: string | null;
						url?: string | null;
					} | null;
					logo_url?: string | null;
					name?: string | null;
					object?: string | null;
					people?: {
						object?: string | null;
						ref_object?: string | null;
						url?: string | null;
					} | null;
				} | null;
				error?: string | null;
				object?: string | null;
				status?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'companies.list':
		| {
				data?: {
					data?: Array<Record<string, ZenefitsJsonValue>> | null;
					next_url?: ZenefitsJsonValue | null;
					object?: string | null;
					url?: string | null;
				} | null;
				error?: string | null;
				object?: string | null;
				status?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'companyBanks.get':
		| {
				data?: {
					account_type?: string | null;
					bank_name?: string | null;
					company?: {
						object?: string | null;
						ref_object?: string | null;
						url?: string | null;
					} | null;
					id?: string | null;
				} | null;
				error?: string | null;
				object?: string | null;
				status?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'companyBanks.list':
		| {
				data?: {
					data?: Array<Record<string, ZenefitsJsonValue>> | null;
					next_url?: ZenefitsJsonValue | null;
					object?: string | null;
					url?: string | null;
				} | null;
				error?: string | null;
				object?: string | null;
				status?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'companyBanks.listByCompany':
		| {
				data?: {
					data?: Array<Record<string, ZenefitsJsonValue>> | null;
					next_url?: ZenefitsJsonValue | null;
					object?: string | null;
					url?: string | null;
				} | null;
				error?: string | null;
				object?: string | null;
				status?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'customFields.get':
		| {
				data?: Record<string, ZenefitsJsonValue> | null;
				error?: ZenefitsJsonValue | null;
				object?: string | null;
				status?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'customFields.list':
		| {
				data?: {
					data?: Array<Record<string, ZenefitsJsonValue>> | null;
					next_url?: ZenefitsJsonValue | null;
					object?: string | null;
				} | null;
				error?: ZenefitsJsonValue | null;
				object?: string | null;
				status?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'departments.get':
		| {
				data?: {
					company?: {
						object?: string | null;
						ref_object?: string | null;
						url?: string | null;
					} | null;
					id?: string | null;
					name?: string | null;
					object?: string | null;
					people?: {
						object?: string | null;
						ref_object?: string | null;
						url?: string | null;
					} | null;
				} | null;
				error?: string | null;
				object?: string | null;
				status?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'departments.list':
		| {
				data?: {
					data?: Array<Record<string, ZenefitsJsonValue>> | null;
					next_url?: ZenefitsJsonValue | null;
					object?: string | null;
					url?: string | null;
				} | null;
				error?: string | null;
				object?: string | null;
				status?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'departments.listByCompany':
		| {
				data?: {
					data?: Array<Record<string, ZenefitsJsonValue>> | null;
					next_url?: ZenefitsJsonValue | null;
					object?: string | null;
					url?: string | null;
				} | null;
				error?: string | null;
				object?: string | null;
				status?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'employeeBanks.get':
		| {
				data?: Record<string, ZenefitsJsonValue> | null;
				error?: ZenefitsJsonValue | null;
				object?: string | null;
				status?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'employeeBanks.list':
		| {
				data?: {
					data?: Array<Record<string, ZenefitsJsonValue>> | null;
					next_url?: ZenefitsJsonValue | null;
					object?: string | null;
				} | null;
				error?: ZenefitsJsonValue | null;
				object?: string | null;
				status?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'employeeBanks.listByPerson':
		| {
				data?: {
					data?: Array<Record<string, ZenefitsJsonValue>> | null;
					next_url?: ZenefitsJsonValue | null;
					object?: string | null;
				} | null;
				error?: ZenefitsJsonValue | null;
				object?: string | null;
				status?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'employments.get':
		| {
				data?: {
					annual_salary?: string | null;
					comp_type?: string | null;
					employment_type?: string | null;
					hire_date?: string | null;
					id?: string | null;
					object?: string | null;
					pay_rate?: ZenefitsJsonValue | null;
					person?: {
						object?: string | null;
						ref_object?: string | null;
						url?: string | null;
					} | null;
					termination_date?: ZenefitsJsonValue | null;
					termination_type?: ZenefitsJsonValue | null;
					working_hours_per_week?: ZenefitsJsonValue | null;
					is_active?: boolean | null;
				} | null;
				error?: string | null;
				object?: string | null;
				status?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'employments.list':
		| {
				data?: {
					data?: Array<Record<string, ZenefitsJsonValue>> | null;
					next_url?: string | null;
					object?: string | null;
					url?: string | null;
				} | null;
				error?: string | null;
				object?: string | null;
				status?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'employments.listByPerson':
		| {
				data?: {
					data?: Array<Record<string, ZenefitsJsonValue>> | null;
					next_url?: string | null;
					object?: string | null;
					url?: string | null;
				} | null;
				error?: string | null;
				object?: string | null;
				status?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'flows.list':
		| {
				data?: {
					data?: Array<Record<string, ZenefitsJsonValue>> | null;
					next_url?: ZenefitsJsonValue | null;
					object?: string | null;
					url?: string | null;
				} | null;
				error?: string | null;
				object?: string | null;
				status?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'flows.listBySubscription':
		| {
				data?: {
					data?: Array<Record<string, ZenefitsJsonValue>> | null;
					next_url?: ZenefitsJsonValue | null;
					object?: string | null;
					url?: string | null;
				} | null;
				error?: string | null;
				object?: string | null;
				status?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'flows.updateFields':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: ZenefitsJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Zenefits accepted the call; it answered with no body. */ success: true;
		  };
	'installations.get':
		| {
				data?: {
					application?: {
						object?: string | null;
						ref_object?: string | null;
						url?: string | null;
					} | null;
					company?: {
						object?: string | null;
						ref_object?: string | null;
						url?: string | null;
					} | null;
					id?: string | null;
					object?: string | null;
					person_subscriptions?: {
						object?: string | null;
						ref_object?: string | null;
						url?: string | null;
					} | null;
					status?: string | null;
				} | null;
				error?: string | null;
				object?: string | null;
				status?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'installations.list':
		| {
				data?: {
					data?: Array<Record<string, ZenefitsJsonValue>> | null;
					next_url?: ZenefitsJsonValue | null;
					object?: string | null;
					url?: string | null;
				} | null;
				error?: string | null;
				object?: string | null;
				status?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'installations.updateFields':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: ZenefitsJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Zenefits accepted the call; it answered with no body. */ success: true;
		  };
	'installations.updateStatus':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: ZenefitsJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Zenefits accepted the call; it answered with no body. */ success: true;
		  };
	'laborGroupTypes.get':
		| {
				data?: Record<string, ZenefitsJsonValue> | null;
				error?: ZenefitsJsonValue | null;
				object?: string | null;
				status?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'laborGroupTypes.list':
		| {
				data?: {
					data?: Array<Record<string, ZenefitsJsonValue>> | null;
					next_url?: ZenefitsJsonValue | null;
					object?: string | null;
				} | null;
				error?: ZenefitsJsonValue | null;
				object?: string | null;
				status?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'laborGroups.get':
		| {
				data?: Record<string, ZenefitsJsonValue> | null;
				error?: ZenefitsJsonValue | null;
				object?: string | null;
				status?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'laborGroups.list':
		| {
				data?: {
					data?: Array<Record<string, ZenefitsJsonValue>> | null;
					next_url?: ZenefitsJsonValue | null;
					object?: string | null;
				} | null;
				error?: ZenefitsJsonValue | null;
				object?: string | null;
				status?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'laborGroups.listByType':
		| {
				data?: {
					data?: Array<Record<string, ZenefitsJsonValue>> | null;
					next_url?: ZenefitsJsonValue | null;
					object?: string | null;
				} | null;
				error?: ZenefitsJsonValue | null;
				object?: string | null;
				status?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'locations.get':
		| {
				data?: {
					city?: string | null;
					company?: {
						object?: string | null;
						ref_object?: string | null;
						url?: string | null;
					} | null;
					country?: string | null;
					id?: string | null;
					name?: string | null;
					object?: string | null;
					people?: {
						object?: string | null;
						ref_object?: string | null;
						url?: string | null;
					} | null;
					phone?: string | null;
					state?: string | null;
					street1?: string | null;
					street2?: string | null;
					zip?: string | null;
				} | null;
				error?: string | null;
				object?: string | null;
				status?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'locations.list':
		| {
				data?: {
					data?: Array<Record<string, ZenefitsJsonValue>> | null;
					next_url?: ZenefitsJsonValue | null;
					object?: string | null;
					url?: string | null;
				} | null;
				error?: string | null;
				object?: string | null;
				status?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'locations.listByCompany':
		| {
				data?: {
					data?: Array<Record<string, ZenefitsJsonValue>> | null;
					next_url?: ZenefitsJsonValue | null;
					object?: string | null;
					url?: string | null;
				} | null;
				error?: string | null;
				object?: string | null;
				status?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'me.get':
		| {
				status?: number | null;
				object?: string | null;
				data?: {
					scopes?: Array<string> | null;
					object?: string | null;
					url?: string | null;
					company?: {
						url?: string | null;
						object?: string | null;
						ref_object?: string | null;
					} | null;
					expires?: string | null;
					person?: {
						url?: string | null;
						object?: string | null;
						ref_object?: string | null;
					} | null;
					uninstalled?: boolean | null;
				} | null;
				error?: ZenefitsJsonValue | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'people.get':
		| {
				data?: {
					banks?: {
						object?: string | null;
						ref_object?: string | null;
						url?: string | null;
					} | null;
					city?: string | null;
					company?: {
						object?: string | null;
						ref_object?: string | null;
						url?: string | null;
					} | null;
					country?: string | null;
					date_of_birth?: ZenefitsJsonValue | null;
					department?: {
						object?: string | null;
						ref_object?: string | null;
						url?: string | null;
					} | null;
					employments?: {
						object?: string | null;
						ref_object?: string | null;
						url?: string | null;
					} | null;
					first_name?: string | null;
					preferred_name?: string | null;
					id?: string | null;
					employee_number?: string | null;
					last_name?: string | null;
					location?: {
						object?: string | null;
						ref_object?: string | null;
						url?: string | null;
					} | null;
					manager?: {
						object?: string | null;
						ref_object?: string | null;
						url?: ZenefitsJsonValue | null;
					} | null;
					object?: string | null;
					postal_code?: string | null;
					state?: string | null;
					status?: string | null;
					street1?: string | null;
					street2?: string | null;
					subordinates?: {
						object?: string | null;
						ref_object?: string | null;
						url?: string | null;
					} | null;
					title?: string | null;
					work_email?: string | null;
					personal_email?: string | null;
					work_phone?: ZenefitsJsonValue | null;
					personal_phone?: string | null;
					gender?: string | null;
					personal_pronoun?: string | null;
					federal_filing_status?: string | null;
					is_admin?: boolean | null;
					is_full_admin?: boolean | null;
				} | null;
				error?: string | null;
				object?: string | null;
				status?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'people.list':
		| {
				data?: {
					data?: Array<Record<string, ZenefitsJsonValue>> | null;
					next_url?: string | null;
					object?: string | null;
					url?: string | null;
				} | null;
				error?: string | null;
				object?: string | null;
				status?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'people.listByCompany':
		| {
				data?: {
					data?: Array<Record<string, ZenefitsJsonValue>> | null;
					next_url?: string | null;
					object?: string | null;
					url?: string | null;
				} | null;
				error?: string | null;
				object?: string | null;
				status?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'subscriptions.updateFields':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: ZenefitsJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Zenefits accepted the call; it answered with no body. */ success: true;
		  };
	'subscriptions.updateStatus':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: ZenefitsJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Zenefits accepted the call; it answered with no body. */ success: true;
		  };
	'vacationRequests.get':
		| {
				data?: {
					status?: string | null;
					vacation_type?: {
						url?: string | null;
						object?: string | null;
						ref_object?: string | null;
					} | null;
					start_date?: string | null;
					end_date?: string | null;
					creator?: {
						url?: string | null;
						object?: string | null;
						ref_object?: string | null;
					} | null;
					url?: string | null;
					object?: string | null;
					hours?: string | null;
					approved_date?: ZenefitsJsonValue | null;
					reason?: string | null;
					person?: {
						url?: string | null;
						object?: string | null;
						ref_object?: string | null;
					} | null;
					created_date?: string | null;
					deny_reason?: ZenefitsJsonValue | null;
					id?: string | null;
				} | null;
				error?: string | null;
				object?: string | null;
				status?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'vacationRequests.list':
		| {
				data?: {
					data?: Array<Record<string, ZenefitsJsonValue>> | null;
					next_url?: ZenefitsJsonValue | null;
					object?: string | null;
					url?: string | null;
				} | null;
				error?: string | null;
				object?: string | null;
				status?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'vacationRequests.listByType':
		| {
				data?: {
					data?: Array<Record<string, ZenefitsJsonValue>> | null;
					next_url?: ZenefitsJsonValue | null;
					object?: string | null;
					url?: string | null;
				} | null;
				error?: string | null;
				object?: string | null;
				status?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
};
