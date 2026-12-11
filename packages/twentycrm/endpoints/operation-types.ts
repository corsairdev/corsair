// Generated from the Twenty REST API source and reference (https://docs.twenty.com/developers/extend/api,
// fetched 2026-12-11); twentycrm-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type TwentyCrmJsonValue =
	| null
	| boolean
	| number
	| string
	| TwentyCrmJsonValue[]
	| { [key: string]: TwentyCrmJsonValue | undefined };

export const TWENTYCRM_OPERATION_IDS = [
	'companies.create',
	'companies.delete',
	'companies.get',
	'companies.list',
	'companies.restore',
	'companies.update',
	'fields.get',
	'fields.list',
	'notes.create',
	'notes.delete',
	'notes.get',
	'notes.list',
	'notes.restore',
	'notes.update',
	'objects.get',
	'objects.list',
	'opportunities.create',
	'opportunities.delete',
	'opportunities.get',
	'opportunities.list',
	'opportunities.restore',
	'opportunities.update',
	'people.create',
	'people.delete',
	'people.get',
	'people.list',
	'people.restore',
	'people.update',
	'tasks.create',
	'tasks.delete',
	'tasks.get',
	'tasks.list',
	'tasks.restore',
	'tasks.update',
] as const;

export type TwentyCrmOperationId = (typeof TWENTYCRM_OPERATION_IDS)[number];

export type TwentyCrmOperationInputs = {
	'companies.create': {
		name?: string;
		domainName?: {
			primaryLinkUrl?: string;
			primaryLinkLabel?: string;
			secondaryLinks?: Array<{
				url?: string;
				label?: string;
			}>;
		};
		employees?: number;
		annualRecurringRevenue?: {
			amountMicros?: number;
			currencyCode?: string;
		};
		linkedinLink?: {
			primaryLinkUrl?: string;
			primaryLinkLabel?: string;
			secondaryLinks?: Array<{
				url?: string;
				label?: string;
			}>;
		};
		xLink?: {
			primaryLinkUrl?: string;
			primaryLinkLabel?: string;
			secondaryLinks?: Array<{
				url?: string;
				label?: string;
			}>;
		};
		idealCustomerProfile?: boolean;
		accountOwnerId?: string;
	};
	'companies.delete': {
		id: string;
	};
	'companies.get': {
		id: string;
		fields?: string;
		depth?: number;
	};
	'companies.list': {
		limit?: number;
		starting_after?: string;
		ending_before?: string;
		fields?: string;
		depth?: number;
		filter?: string;
		order_by?: string;
	};
	'companies.restore': {
		id: string;
	};
	'companies.update': {
		id: string;
		name?: string;
		domainName?: {
			primaryLinkUrl?: string;
			primaryLinkLabel?: string;
			secondaryLinks?: Array<{
				url?: string;
				label?: string;
			}>;
		};
		employees?: number;
		annualRecurringRevenue?: {
			amountMicros?: number;
			currencyCode?: string;
		};
		linkedinLink?: {
			primaryLinkUrl?: string;
			primaryLinkLabel?: string;
			secondaryLinks?: Array<{
				url?: string;
				label?: string;
			}>;
		};
		xLink?: {
			primaryLinkUrl?: string;
			primaryLinkLabel?: string;
			secondaryLinks?: Array<{
				url?: string;
				label?: string;
			}>;
		};
		idealCustomerProfile?: boolean;
		accountOwnerId?: string;
	};
	'fields.get': {
		id: string;
	};
	'fields.list': {
		limit?: number;
		starting_after?: string;
		ending_before?: string;
	};
	'notes.create': {
		title?: string;
		bodyV2?: {
			blocknote?: string;
			markdown?: string;
		};
	};
	'notes.delete': {
		id: string;
	};
	'notes.get': {
		id: string;
		fields?: string;
		depth?: number;
	};
	'notes.list': {
		limit?: number;
		starting_after?: string;
		ending_before?: string;
		fields?: string;
		depth?: number;
		filter?: string;
		order_by?: string;
	};
	'notes.restore': {
		id: string;
	};
	'notes.update': {
		id: string;
		title?: string;
		bodyV2?: {
			blocknote?: string;
			markdown?: string;
		};
	};
	'objects.get': {
		id: string;
	};
	'objects.list': {
		limit?: number;
		starting_after?: string;
		ending_before?: string;
	};
	'opportunities.create': {
		name?: string;
		amount?: {
			amountMicros?: number;
			currencyCode?: string;
		};
		closeDate?: string;
		stage?: 'NEW' | 'SCREENING' | 'MEETING' | 'PROPOSAL' | 'CUSTOMER';
		companyId?: string;
		pointOfContactId?: string;
	};
	'opportunities.delete': {
		id: string;
	};
	'opportunities.get': {
		id: string;
		fields?: string;
		depth?: number;
	};
	'opportunities.list': {
		limit?: number;
		starting_after?: string;
		ending_before?: string;
		fields?: string;
		depth?: number;
		filter?: string;
		order_by?: string;
	};
	'opportunities.restore': {
		id: string;
	};
	'opportunities.update': {
		id: string;
		name?: string;
		amount?: {
			amountMicros?: number;
			currencyCode?: string;
		};
		closeDate?: string;
		stage?: 'NEW' | 'SCREENING' | 'MEETING' | 'PROPOSAL' | 'CUSTOMER';
		companyId?: string;
		pointOfContactId?: string;
	};
	'people.create': {
		name?: {
			firstName?: string;
			lastName?: string;
		};
		emails?: {
			primaryEmail?: string;
			additionalEmails?: Array<string>;
		};
		jobTitle?: string;
		city?: string;
		companyId?: string;
		linkedinLink?: {
			primaryLinkUrl?: string;
			primaryLinkLabel?: string;
			secondaryLinks?: Array<{
				url?: string;
				label?: string;
			}>;
		};
		xLink?: {
			primaryLinkUrl?: string;
			primaryLinkLabel?: string;
			secondaryLinks?: Array<{
				url?: string;
				label?: string;
			}>;
		};
	};
	'people.delete': {
		id: string;
	};
	'people.get': {
		id: string;
		fields?: string;
		depth?: number;
	};
	'people.list': {
		limit?: number;
		starting_after?: string;
		ending_before?: string;
		fields?: string;
		depth?: number;
		filter?: string;
		order_by?: string;
	};
	'people.restore': {
		id: string;
	};
	'people.update': {
		id: string;
		name?: {
			firstName?: string;
			lastName?: string;
		};
		emails?: {
			primaryEmail?: string;
			additionalEmails?: Array<string>;
		};
		jobTitle?: string;
		city?: string;
		companyId?: string;
		linkedinLink?: {
			primaryLinkUrl?: string;
			primaryLinkLabel?: string;
			secondaryLinks?: Array<{
				url?: string;
				label?: string;
			}>;
		};
		xLink?: {
			primaryLinkUrl?: string;
			primaryLinkLabel?: string;
			secondaryLinks?: Array<{
				url?: string;
				label?: string;
			}>;
		};
	};
	'tasks.create': {
		title?: string;
		bodyV2?: {
			blocknote?: string;
			markdown?: string;
		};
		dueAt?: string;
		status?: 'TODO' | 'IN_PROGRESS' | 'DONE';
		assigneeId?: string;
	};
	'tasks.delete': {
		id: string;
	};
	'tasks.get': {
		id: string;
		fields?: string;
		depth?: number;
	};
	'tasks.list': {
		limit?: number;
		starting_after?: string;
		ending_before?: string;
		fields?: string;
		depth?: number;
		filter?: string;
		order_by?: string;
	};
	'tasks.restore': {
		id: string;
	};
	'tasks.update': {
		id: string;
		title?: string;
		bodyV2?: {
			blocknote?: string;
			markdown?: string;
		};
		dueAt?: string;
		status?: 'TODO' | 'IN_PROGRESS' | 'DONE';
		assigneeId?: string;
	};
};

export type TwentyCrmOperationOutputs = {
	'companies.create': {
		data?: {
			createCompany?: {
				id?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				deletedAt?: string | null;
				name?: string | null;
				domainName?: {
					primaryLinkUrl?: string | null;
					primaryLinkLabel?: string | null;
					secondaryLinks?: Array<{
						url?: string | null;
						label?: string | null;
					}> | null;
				} | null;
				employees?: number | null;
				annualRecurringRevenue?: {
					amountMicros?: number | null;
					currencyCode?: string | null;
				} | null;
				linkedinLink?: {
					primaryLinkUrl?: string | null;
					primaryLinkLabel?: string | null;
					secondaryLinks?: Array<{
						url?: string | null;
						label?: string | null;
					}> | null;
				} | null;
				xLink?: {
					primaryLinkUrl?: string | null;
					primaryLinkLabel?: string | null;
					secondaryLinks?: Array<{
						url?: string | null;
						label?: string | null;
					}> | null;
				} | null;
				idealCustomerProfile?: boolean | null;
				accountOwnerId?: string | null;
			} | null;
		} | null;
	};
	'companies.delete': {
		data?: {
			deleteCompany?: {
				id?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				deletedAt?: string | null;
				name?: string | null;
				domainName?: {
					primaryLinkUrl?: string | null;
					primaryLinkLabel?: string | null;
					secondaryLinks?: Array<{
						url?: string | null;
						label?: string | null;
					}> | null;
				} | null;
				employees?: number | null;
				annualRecurringRevenue?: {
					amountMicros?: number | null;
					currencyCode?: string | null;
				} | null;
				linkedinLink?: {
					primaryLinkUrl?: string | null;
					primaryLinkLabel?: string | null;
					secondaryLinks?: Array<{
						url?: string | null;
						label?: string | null;
					}> | null;
				} | null;
				xLink?: {
					primaryLinkUrl?: string | null;
					primaryLinkLabel?: string | null;
					secondaryLinks?: Array<{
						url?: string | null;
						label?: string | null;
					}> | null;
				} | null;
				idealCustomerProfile?: boolean | null;
				accountOwnerId?: string | null;
			} | null;
		} | null;
	};
	'companies.get': {
		data?: {
			company?: {
				id?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				deletedAt?: string | null;
				name?: string | null;
				domainName?: {
					primaryLinkUrl?: string | null;
					primaryLinkLabel?: string | null;
					secondaryLinks?: Array<{
						url?: string | null;
						label?: string | null;
					}> | null;
				} | null;
				employees?: number | null;
				annualRecurringRevenue?: {
					amountMicros?: number | null;
					currencyCode?: string | null;
				} | null;
				linkedinLink?: {
					primaryLinkUrl?: string | null;
					primaryLinkLabel?: string | null;
					secondaryLinks?: Array<{
						url?: string | null;
						label?: string | null;
					}> | null;
				} | null;
				xLink?: {
					primaryLinkUrl?: string | null;
					primaryLinkLabel?: string | null;
					secondaryLinks?: Array<{
						url?: string | null;
						label?: string | null;
					}> | null;
				} | null;
				idealCustomerProfile?: boolean | null;
				accountOwnerId?: string | null;
			} | null;
		} | null;
	};
	'companies.list': {
		data?: {
			companies?: Array<{
				id?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				deletedAt?: string | null;
				name?: string | null;
				domainName?: {
					primaryLinkUrl?: string | null;
					primaryLinkLabel?: string | null;
					secondaryLinks?: Array<{
						url?: string | null;
						label?: string | null;
					}> | null;
				} | null;
				employees?: number | null;
				annualRecurringRevenue?: {
					amountMicros?: number | null;
					currencyCode?: string | null;
				} | null;
				linkedinLink?: {
					primaryLinkUrl?: string | null;
					primaryLinkLabel?: string | null;
					secondaryLinks?: Array<{
						url?: string | null;
						label?: string | null;
					}> | null;
				} | null;
				xLink?: {
					primaryLinkUrl?: string | null;
					primaryLinkLabel?: string | null;
					secondaryLinks?: Array<{
						url?: string | null;
						label?: string | null;
					}> | null;
				} | null;
				idealCustomerProfile?: boolean | null;
				accountOwnerId?: string | null;
			}> | null;
		} | null;
		pageInfo?: {
			endCursor?: string | null;
			startCursor?: string | null;
			hasNextPage?: boolean | null;
			hasPreviousPage?: boolean | null;
		} | null;
		totalCount?: number | null;
	};
	'companies.restore': {
		data?: {
			restoreCompany?: {
				id?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				deletedAt?: string | null;
				name?: string | null;
				domainName?: {
					primaryLinkUrl?: string | null;
					primaryLinkLabel?: string | null;
					secondaryLinks?: Array<{
						url?: string | null;
						label?: string | null;
					}> | null;
				} | null;
				employees?: number | null;
				annualRecurringRevenue?: {
					amountMicros?: number | null;
					currencyCode?: string | null;
				} | null;
				linkedinLink?: {
					primaryLinkUrl?: string | null;
					primaryLinkLabel?: string | null;
					secondaryLinks?: Array<{
						url?: string | null;
						label?: string | null;
					}> | null;
				} | null;
				xLink?: {
					primaryLinkUrl?: string | null;
					primaryLinkLabel?: string | null;
					secondaryLinks?: Array<{
						url?: string | null;
						label?: string | null;
					}> | null;
				} | null;
				idealCustomerProfile?: boolean | null;
				accountOwnerId?: string | null;
			} | null;
		} | null;
	};
	'companies.update': {
		data?: {
			updateCompany?: {
				id?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				deletedAt?: string | null;
				name?: string | null;
				domainName?: {
					primaryLinkUrl?: string | null;
					primaryLinkLabel?: string | null;
					secondaryLinks?: Array<{
						url?: string | null;
						label?: string | null;
					}> | null;
				} | null;
				employees?: number | null;
				annualRecurringRevenue?: {
					amountMicros?: number | null;
					currencyCode?: string | null;
				} | null;
				linkedinLink?: {
					primaryLinkUrl?: string | null;
					primaryLinkLabel?: string | null;
					secondaryLinks?: Array<{
						url?: string | null;
						label?: string | null;
					}> | null;
				} | null;
				xLink?: {
					primaryLinkUrl?: string | null;
					primaryLinkLabel?: string | null;
					secondaryLinks?: Array<{
						url?: string | null;
						label?: string | null;
					}> | null;
				} | null;
				idealCustomerProfile?: boolean | null;
				accountOwnerId?: string | null;
			} | null;
		} | null;
	};
	'fields.get': {
		data?:
			| (
					| {
							id?: string | null;
							name?: string | null;
							type?: string | null;
					  }
					| {
							field?: {
								id?: string | null;
								name?: string | null;
								type?: string | null;
							} | null;
					  }
			  )
			| null;
		pageInfo?: {
			endCursor?: string | null;
			startCursor?: string | null;
			hasNextPage?: boolean | null;
			hasPreviousPage?: boolean | null;
		} | null;
		totalCount?: number | null;
	};
	'fields.list': {
		data?:
			| (
					| Array<{
							id?: string | null;
							name?: string | null;
							type?: string | null;
					  }>
					| {
							fields?: Array<{
								id?: string | null;
								name?: string | null;
								type?: string | null;
							}> | null;
					  }
			  )
			| null;
		pageInfo?: {
			endCursor?: string | null;
			startCursor?: string | null;
			hasNextPage?: boolean | null;
			hasPreviousPage?: boolean | null;
		} | null;
		totalCount?: number | null;
	};
	'notes.create': {
		data?: {
			createNote?: {
				id?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				deletedAt?: string | null;
				title?: string | null;
				bodyV2?: {
					blocknote?: string | null;
					markdown?: string | null;
				} | null;
			} | null;
		} | null;
	};
	'notes.delete': {
		data?: {
			deleteNote?: {
				id?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				deletedAt?: string | null;
				title?: string | null;
				bodyV2?: {
					blocknote?: string | null;
					markdown?: string | null;
				} | null;
			} | null;
		} | null;
	};
	'notes.get': {
		data?: {
			note?: {
				id?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				deletedAt?: string | null;
				title?: string | null;
				bodyV2?: {
					blocknote?: string | null;
					markdown?: string | null;
				} | null;
			} | null;
		} | null;
	};
	'notes.list': {
		data?: {
			notes?: Array<{
				id?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				deletedAt?: string | null;
				title?: string | null;
				bodyV2?: {
					blocknote?: string | null;
					markdown?: string | null;
				} | null;
			}> | null;
		} | null;
		pageInfo?: {
			endCursor?: string | null;
			startCursor?: string | null;
			hasNextPage?: boolean | null;
			hasPreviousPage?: boolean | null;
		} | null;
		totalCount?: number | null;
	};
	'notes.restore': {
		data?: {
			restoreNote?: {
				id?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				deletedAt?: string | null;
				title?: string | null;
				bodyV2?: {
					blocknote?: string | null;
					markdown?: string | null;
				} | null;
			} | null;
		} | null;
	};
	'notes.update': {
		data?: {
			updateNote?: {
				id?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				deletedAt?: string | null;
				title?: string | null;
				bodyV2?: {
					blocknote?: string | null;
					markdown?: string | null;
				} | null;
			} | null;
		} | null;
	};
	'objects.get': {
		data?:
			| (
					| {
							id?: string | null;
							nameSingular?: string | null;
					  }
					| {
							object?: {
								id?: string | null;
								nameSingular?: string | null;
							} | null;
					  }
			  )
			| null;
		pageInfo?: {
			endCursor?: string | null;
			startCursor?: string | null;
			hasNextPage?: boolean | null;
			hasPreviousPage?: boolean | null;
		} | null;
		totalCount?: number | null;
	};
	'objects.list': {
		data?:
			| (
					| Array<{
							id?: string | null;
							nameSingular?: string | null;
					  }>
					| {
							objects?: Array<{
								id?: string | null;
								nameSingular?: string | null;
							}> | null;
					  }
			  )
			| null;
		pageInfo?: {
			endCursor?: string | null;
			startCursor?: string | null;
			hasNextPage?: boolean | null;
			hasPreviousPage?: boolean | null;
		} | null;
		totalCount?: number | null;
	};
	'opportunities.create': {
		data?: {
			createOpportunity?: {
				id?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				deletedAt?: string | null;
				name?: string | null;
				amount?: {
					amountMicros?: number | null;
					currencyCode?: string | null;
				} | null;
				closeDate?: string | null;
				stage?: string | null;
				companyId?: string | null;
				pointOfContactId?: string | null;
			} | null;
		} | null;
	};
	'opportunities.delete': {
		data?: {
			deleteOpportunity?: {
				id?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				deletedAt?: string | null;
				name?: string | null;
				amount?: {
					amountMicros?: number | null;
					currencyCode?: string | null;
				} | null;
				closeDate?: string | null;
				stage?: string | null;
				companyId?: string | null;
				pointOfContactId?: string | null;
			} | null;
		} | null;
	};
	'opportunities.get': {
		data?: {
			opportunity?: {
				id?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				deletedAt?: string | null;
				name?: string | null;
				amount?: {
					amountMicros?: number | null;
					currencyCode?: string | null;
				} | null;
				closeDate?: string | null;
				stage?: string | null;
				companyId?: string | null;
				pointOfContactId?: string | null;
			} | null;
		} | null;
	};
	'opportunities.list': {
		data?: {
			opportunities?: Array<{
				id?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				deletedAt?: string | null;
				name?: string | null;
				amount?: {
					amountMicros?: number | null;
					currencyCode?: string | null;
				} | null;
				closeDate?: string | null;
				stage?: string | null;
				companyId?: string | null;
				pointOfContactId?: string | null;
			}> | null;
		} | null;
		pageInfo?: {
			endCursor?: string | null;
			startCursor?: string | null;
			hasNextPage?: boolean | null;
			hasPreviousPage?: boolean | null;
		} | null;
		totalCount?: number | null;
	};
	'opportunities.restore': {
		data?: {
			restoreOpportunity?: {
				id?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				deletedAt?: string | null;
				name?: string | null;
				amount?: {
					amountMicros?: number | null;
					currencyCode?: string | null;
				} | null;
				closeDate?: string | null;
				stage?: string | null;
				companyId?: string | null;
				pointOfContactId?: string | null;
			} | null;
		} | null;
	};
	'opportunities.update': {
		data?: {
			updateOpportunity?: {
				id?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				deletedAt?: string | null;
				name?: string | null;
				amount?: {
					amountMicros?: number | null;
					currencyCode?: string | null;
				} | null;
				closeDate?: string | null;
				stage?: string | null;
				companyId?: string | null;
				pointOfContactId?: string | null;
			} | null;
		} | null;
	};
	'people.create': {
		data?: {
			createPerson?: {
				id?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				deletedAt?: string | null;
				name?: {
					firstName?: string | null;
					lastName?: string | null;
				} | null;
				emails?: {
					primaryEmail?: string | null;
					additionalEmails?: Array<string> | null;
				} | null;
				jobTitle?: string | null;
				city?: string | null;
				companyId?: string | null;
				linkedinLink?: {
					primaryLinkUrl?: string | null;
					primaryLinkLabel?: string | null;
					secondaryLinks?: Array<{
						url?: string | null;
						label?: string | null;
					}> | null;
				} | null;
				xLink?: {
					primaryLinkUrl?: string | null;
					primaryLinkLabel?: string | null;
					secondaryLinks?: Array<{
						url?: string | null;
						label?: string | null;
					}> | null;
				} | null;
			} | null;
		} | null;
	};
	'people.delete': {
		data?: {
			deletePerson?: {
				id?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				deletedAt?: string | null;
				name?: {
					firstName?: string | null;
					lastName?: string | null;
				} | null;
				emails?: {
					primaryEmail?: string | null;
					additionalEmails?: Array<string> | null;
				} | null;
				jobTitle?: string | null;
				city?: string | null;
				companyId?: string | null;
				linkedinLink?: {
					primaryLinkUrl?: string | null;
					primaryLinkLabel?: string | null;
					secondaryLinks?: Array<{
						url?: string | null;
						label?: string | null;
					}> | null;
				} | null;
				xLink?: {
					primaryLinkUrl?: string | null;
					primaryLinkLabel?: string | null;
					secondaryLinks?: Array<{
						url?: string | null;
						label?: string | null;
					}> | null;
				} | null;
			} | null;
		} | null;
	};
	'people.get': {
		data?: {
			person?: {
				id?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				deletedAt?: string | null;
				name?: {
					firstName?: string | null;
					lastName?: string | null;
				} | null;
				emails?: {
					primaryEmail?: string | null;
					additionalEmails?: Array<string> | null;
				} | null;
				jobTitle?: string | null;
				city?: string | null;
				companyId?: string | null;
				linkedinLink?: {
					primaryLinkUrl?: string | null;
					primaryLinkLabel?: string | null;
					secondaryLinks?: Array<{
						url?: string | null;
						label?: string | null;
					}> | null;
				} | null;
				xLink?: {
					primaryLinkUrl?: string | null;
					primaryLinkLabel?: string | null;
					secondaryLinks?: Array<{
						url?: string | null;
						label?: string | null;
					}> | null;
				} | null;
			} | null;
		} | null;
	};
	'people.list': {
		data?: {
			people?: Array<{
				id?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				deletedAt?: string | null;
				name?: {
					firstName?: string | null;
					lastName?: string | null;
				} | null;
				emails?: {
					primaryEmail?: string | null;
					additionalEmails?: Array<string> | null;
				} | null;
				jobTitle?: string | null;
				city?: string | null;
				companyId?: string | null;
				linkedinLink?: {
					primaryLinkUrl?: string | null;
					primaryLinkLabel?: string | null;
					secondaryLinks?: Array<{
						url?: string | null;
						label?: string | null;
					}> | null;
				} | null;
				xLink?: {
					primaryLinkUrl?: string | null;
					primaryLinkLabel?: string | null;
					secondaryLinks?: Array<{
						url?: string | null;
						label?: string | null;
					}> | null;
				} | null;
			}> | null;
		} | null;
		pageInfo?: {
			endCursor?: string | null;
			startCursor?: string | null;
			hasNextPage?: boolean | null;
			hasPreviousPage?: boolean | null;
		} | null;
		totalCount?: number | null;
	};
	'people.restore': {
		data?: {
			restorePerson?: {
				id?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				deletedAt?: string | null;
				name?: {
					firstName?: string | null;
					lastName?: string | null;
				} | null;
				emails?: {
					primaryEmail?: string | null;
					additionalEmails?: Array<string> | null;
				} | null;
				jobTitle?: string | null;
				city?: string | null;
				companyId?: string | null;
				linkedinLink?: {
					primaryLinkUrl?: string | null;
					primaryLinkLabel?: string | null;
					secondaryLinks?: Array<{
						url?: string | null;
						label?: string | null;
					}> | null;
				} | null;
				xLink?: {
					primaryLinkUrl?: string | null;
					primaryLinkLabel?: string | null;
					secondaryLinks?: Array<{
						url?: string | null;
						label?: string | null;
					}> | null;
				} | null;
			} | null;
		} | null;
	};
	'people.update': {
		data?: {
			updatePerson?: {
				id?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				deletedAt?: string | null;
				name?: {
					firstName?: string | null;
					lastName?: string | null;
				} | null;
				emails?: {
					primaryEmail?: string | null;
					additionalEmails?: Array<string> | null;
				} | null;
				jobTitle?: string | null;
				city?: string | null;
				companyId?: string | null;
				linkedinLink?: {
					primaryLinkUrl?: string | null;
					primaryLinkLabel?: string | null;
					secondaryLinks?: Array<{
						url?: string | null;
						label?: string | null;
					}> | null;
				} | null;
				xLink?: {
					primaryLinkUrl?: string | null;
					primaryLinkLabel?: string | null;
					secondaryLinks?: Array<{
						url?: string | null;
						label?: string | null;
					}> | null;
				} | null;
			} | null;
		} | null;
	};
	'tasks.create': {
		data?: {
			createTask?: {
				id?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				deletedAt?: string | null;
				title?: string | null;
				bodyV2?: {
					blocknote?: string | null;
					markdown?: string | null;
				} | null;
				dueAt?: string | null;
				status?: string | null;
				assigneeId?: string | null;
			} | null;
		} | null;
	};
	'tasks.delete': {
		data?: {
			deleteTask?: {
				id?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				deletedAt?: string | null;
				title?: string | null;
				bodyV2?: {
					blocknote?: string | null;
					markdown?: string | null;
				} | null;
				dueAt?: string | null;
				status?: string | null;
				assigneeId?: string | null;
			} | null;
		} | null;
	};
	'tasks.get': {
		data?: {
			task?: {
				id?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				deletedAt?: string | null;
				title?: string | null;
				bodyV2?: {
					blocknote?: string | null;
					markdown?: string | null;
				} | null;
				dueAt?: string | null;
				status?: string | null;
				assigneeId?: string | null;
			} | null;
		} | null;
	};
	'tasks.list': {
		data?: {
			tasks?: Array<{
				id?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				deletedAt?: string | null;
				title?: string | null;
				bodyV2?: {
					blocknote?: string | null;
					markdown?: string | null;
				} | null;
				dueAt?: string | null;
				status?: string | null;
				assigneeId?: string | null;
			}> | null;
		} | null;
		pageInfo?: {
			endCursor?: string | null;
			startCursor?: string | null;
			hasNextPage?: boolean | null;
			hasPreviousPage?: boolean | null;
		} | null;
		totalCount?: number | null;
	};
	'tasks.restore': {
		data?: {
			restoreTask?: {
				id?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				deletedAt?: string | null;
				title?: string | null;
				bodyV2?: {
					blocknote?: string | null;
					markdown?: string | null;
				} | null;
				dueAt?: string | null;
				status?: string | null;
				assigneeId?: string | null;
			} | null;
		} | null;
	};
	'tasks.update': {
		data?: {
			updateTask?: {
				id?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				deletedAt?: string | null;
				title?: string | null;
				bodyV2?: {
					blocknote?: string | null;
					markdown?: string | null;
				} | null;
				dueAt?: string | null;
				status?: string | null;
				assigneeId?: string | null;
			} | null;
		} | null;
	};
};
