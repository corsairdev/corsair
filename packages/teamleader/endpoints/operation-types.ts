// Generated from Teamleader's API documentation (https://developer.focus.teamleader.eu/docs/api/teamleader-api,
// fetched 2026-12-08); teamleader-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type TeamleaderJsonValue =
	| null
	| boolean
	| number
	| string
	| TeamleaderJsonValue[]
	| { [key: string]: TeamleaderJsonValue | undefined };

export const TEAMLEADER_OPERATION_IDS = [
	'accounts.getProjectsVersion',
	'activityTypes.list',
	'bookkeepingSubmissions.list',
	'businessTypes.list',
	'callOutcomes.list',
	'calls.complete',
	'calls.create',
	'calls.delete',
	'calls.get',
	'calls.list',
	'calls.update',
	'closingDays.create',
	'closingDays.delete',
	'closingDays.list',
	'cloudPlatforms.getUrl',
	'commercialDiscounts.list',
	'companies.create',
	'companies.delete',
	'companies.get',
	'companies.list',
	'companies.tag',
	'companies.untag',
	'companies.update',
	'companies.uploadLogo',
	'contacts.create',
	'contacts.delete',
	'contacts.get',
	'contacts.linkToCompany',
	'contacts.list',
	'contacts.tag',
	'contacts.unlinkFromCompany',
	'contacts.untag',
	'contacts.update',
	'contacts.updateCompanyLink',
	'contacts.uploadAvatar',
	'creditNotes.download',
	'creditNotes.get',
	'creditNotes.list',
	'creditNotes.sendViaPeppol',
	'currencies.getExchangeRates',
	'customFieldDefinitions.create',
	'customFieldDefinitions.get',
	'customFieldDefinitions.list',
	'dayOffTypes.create',
	'dayOffTypes.delete',
	'dayOffTypes.list',
	'dayOffTypes.update',
	'daysOff.deleteMany',
	'daysOff.import',
	'dealPhases.create',
	'dealPhases.delete',
	'dealPhases.list',
	'dealPhases.move',
	'dealPhases.update',
	'dealPipelines.create',
	'dealPipelines.delete',
	'dealPipelines.duplicate',
	'dealPipelines.list',
	'dealPipelines.markAsDefault',
	'dealPipelines.update',
	'dealSources.list',
	'deals.create',
	'deals.delete',
	'deals.get',
	'deals.list',
	'deals.lose',
	'deals.move',
	'deals.update',
	'deals.win',
	'departments.get',
	'departments.list',
	'documentTemplates.list',
	'emailTracking.create',
	'emailTracking.list',
	'events.cancel',
	'events.create',
	'events.get',
	'events.list',
	'events.update',
	'expenses.list',
	'files.delete',
	'files.download',
	'files.get',
	'files.list',
	'files.upload',
	'incomingCreditNotes.approve',
	'incomingCreditNotes.create',
	'incomingCreditNotes.delete',
	'incomingCreditNotes.get',
	'incomingCreditNotes.listPayments',
	'incomingCreditNotes.markAsPendingReview',
	'incomingCreditNotes.refuse',
	'incomingCreditNotes.registerPayment',
	'incomingCreditNotes.removePayment',
	'incomingCreditNotes.sendToBookkeeping',
	'incomingCreditNotes.update',
	'incomingCreditNotes.updatePayment',
	'incomingInvoices.approve',
	'incomingInvoices.create',
	'incomingInvoices.delete',
	'incomingInvoices.get',
	'incomingInvoices.listPayments',
	'incomingInvoices.markAsPendingReview',
	'incomingInvoices.refuse',
	'incomingInvoices.registerPayment',
	'incomingInvoices.removePayment',
	'incomingInvoices.sendToBookkeeping',
	'incomingInvoices.update',
	'incomingInvoices.updatePayment',
	'invoices.book',
	'invoices.copy',
	'invoices.credit',
	'invoices.creditPartially',
	'invoices.delete',
	'invoices.download',
	'invoices.draft',
	'invoices.get',
	'invoices.list',
	'invoices.registerPayment',
	'invoices.removePayments',
	'invoices.send',
	'invoices.sendViaPeppol',
	'invoices.update',
	'invoices.updateBooked',
	'legacyMilestones.close',
	'legacyMilestones.create',
	'legacyMilestones.delete',
	'legacyMilestones.get',
	'legacyMilestones.list',
	'legacyMilestones.open',
	'legacyMilestones.update',
	'legacyProjects.addParticipant',
	'legacyProjects.close',
	'legacyProjects.create',
	'legacyProjects.delete',
	'legacyProjects.get',
	'legacyProjects.list',
	'legacyProjects.reopen',
	'legacyProjects.update',
	'legacyProjects.updateParticipant',
	'levelTwoAreas.list',
	'lostReasons.list',
	'mailTemplates.list',
	'meetings.complete',
	'meetings.createReport',
	'meetings.delete',
	'meetings.get',
	'meetings.list',
	'meetings.schedule',
	'meetings.update',
	'migrate.getActivityTypeId',
	'migrate.getId',
	'migrate.getTaxRateId',
	'notes.create',
	'notes.delete',
	'notes.list',
	'notes.update',
	'orders.get',
	'orders.list',
	'paymentMethods.list',
	'paymentTerms.list',
	'plannableItems.get',
	'plannableItems.list',
	'priceLists.list',
	'productCategories.list',
	'products.create',
	'products.delete',
	'products.get',
	'products.list',
	'products.update',
	'projectExternalParties.addToProject',
	'projectExternalParties.delete',
	'projectExternalParties.update',
	'projectGroups.assign',
	'projectGroups.create',
	'projectGroups.delete',
	'projectGroups.duplicate',
	'projectGroups.get',
	'projectGroups.list',
	'projectGroups.unassign',
	'projectGroups.update',
	'projectLines.addToGroup',
	'projectLines.list',
	'projectLines.removeFromGroup',
	'projectMaterials.assign',
	'projectMaterials.create',
	'projectMaterials.delete',
	'projectMaterials.duplicate',
	'projectMaterials.get',
	'projectMaterials.list',
	'projectMaterials.unassign',
	'projectMaterials.update',
	'projectTasks.assign',
	'projectTasks.create',
	'projectTasks.delete',
	'projectTasks.duplicate',
	'projectTasks.get',
	'projectTasks.list',
	'projectTasks.unassign',
	'projectTasks.update',
	'projects.addCustomer',
	'projects.addDeal',
	'projects.addOwner',
	'projects.addQuotation',
	'projects.assign',
	'projects.close',
	'projects.create',
	'projects.delete',
	'projects.duplicate',
	'projects.get',
	'projects.list',
	'projects.removeCustomer',
	'projects.removeDeal',
	'projects.removeOwner',
	'projects.removeQuotation',
	'projects.reopen',
	'projects.unassign',
	'projects.update',
	'quotations.accept',
	'quotations.create',
	'quotations.delete',
	'quotations.download',
	'quotations.get',
	'quotations.list',
	'quotations.send',
	'quotations.update',
	'receipts.approve',
	'receipts.create',
	'receipts.delete',
	'receipts.get',
	'receipts.listPayments',
	'receipts.markAsPendingReview',
	'receipts.refuse',
	'receipts.registerPayment',
	'receipts.removePayment',
	'receipts.sendToBookkeeping',
	'receipts.update',
	'receipts.updatePayment',
	'reservations.create',
	'reservations.delete',
	'reservations.list',
	'reservations.update',
	'subscriptions.create',
	'subscriptions.deactivate',
	'subscriptions.get',
	'subscriptions.list',
	'subscriptions.update',
	'tags.list',
	'tasks.complete',
	'tasks.create',
	'tasks.delete',
	'tasks.get',
	'tasks.list',
	'tasks.reopen',
	'tasks.schedule',
	'tasks.update',
	'taxRates.list',
	'teams.list',
	'ticketStatus.list',
	'tickets.addInternalMessage',
	'tickets.addReply',
	'tickets.create',
	'tickets.get',
	'tickets.getMessage',
	'tickets.importMessage',
	'tickets.list',
	'tickets.listMessages',
	'tickets.update',
	'timeTracking.create',
	'timeTracking.delete',
	'timeTracking.get',
	'timeTracking.list',
	'timeTracking.resume',
	'timeTracking.update',
	'timers.getCurrent',
	'timers.start',
	'timers.stop',
	'timers.update',
	'unitsOfMeasure.list',
	'userAvailability.getDaily',
	'userAvailability.getTotal',
	'userSchedules.list',
	'users.get',
	'users.getMe',
	'users.list',
	'users.listDaysOff',
	'webhooks.list',
	'webhooks.register',
	'webhooks.unregister',
	'withholdingTaxRates.list',
	'workTypes.list',
] as const;

export type TeamleaderOperationId = (typeof TEAMLEADER_OPERATION_IDS)[number];

export type TeamleaderOperationInputs = {
	'accounts.getProjectsVersion': Record<string, never>;
	'activityTypes.list': {
		filter?: {
			ids?: Array<string>;
		};
		page?: {
			size?: number;
			number?: number;
		};
	};
	'bookkeepingSubmissions.list': {
		filter?: {
			subject: {
				/** UUID of the financial document */
				id?: string;
				type?: 'incomingInvoice' | 'incomingCreditNote' | 'receipt';
			};
		};
	};
	'businessTypes.list': {
		country?: string;
	};
	'callOutcomes.list': {
		page?: {
			size?: number;
			number?: number;
		};
	};
	'calls.complete': {
		id: string;
		call_outcome_id?: string;
		outcome_summary?: string;
	};
	'calls.create': {
		description?: string;
		participant: {
			customer: {
				type: 'contact' | 'company';
				id: string;
			};
		};
		due_at: string;
		assignee: {
			type?: string;
			id?: string;
		} & {
			type: 'user';
		};
		deal_id?: string;
		custom_fields?: Array<{
			id?: string;
			value?:
				| string
				| number
				| Array<string>
				| boolean
				| ({
						id?: string;
						type?: string;
				  } & {
						type?: 'company' | 'contact' | 'product' | 'user';
				  });
		}>;
	};
	'calls.delete': {
		id: string;
	};
	'calls.get': {
		id: string;
	};
	'calls.list': {
		filter?: {
			/** Filter on calls occurring on or after a given date */
			scheduled_after?: string;
			/** Filter on calls occurring on or before a given date */
			scheduled_before?: string;
			relates_to?: {
				id?: string;
				type?: string;
			} & {
				type?: string;
			};
			/** Filter on completed calls by outcome */
			call_outcome_id?: string;
		};
		page?: {
			size?: number;
			number?: number;
		} & {
			/** The amount of entries returned per request, max 1 to 100 */
			size?: TeamleaderJsonValue;
			/** The current page, the first page is 1 */
			number?: TeamleaderJsonValue;
		};
	};
	'calls.update': {
		id: string;
		description?: string;
		participant?: {
			customer?: {
				type: 'contact' | 'company';
				id: string;
			};
		};
		due_at?: string;
		assignee?: {
			type?: string;
			id?: string;
		} & {
			type: 'user';
		};
		deal_id?: string | null;
		custom_fields?: Array<{
			id?: string;
			value?:
				| string
				| number
				| Array<string>
				| boolean
				| ({
						id?: string;
						type?: string;
				  } & {
						type?: 'company' | 'contact' | 'product' | 'user';
				  });
		}>;
	};
	'closingDays.create': {
		day: string;
	};
	'closingDays.delete': {
		id: string;
	};
	'closingDays.list': {
		filter?: {
			/** Start of the period for which to return closing days. This includes closing days starting on the date provided. */
			date_before?: string;
			/** End of the period for which to return closing days. This includes closing days ending on the date provided. */
			date_after?: string;
		};
		page?: {
			size?: number;
			number?: number;
		};
	};
	'cloudPlatforms.getUrl': {
		type: 'deal' | 'invoice' | 'quotation' | 'ticket';
		id: string;
	};
	'commercialDiscounts.list': {
		filter?: {
			department_id?: string;
		};
	};
	'companies.create': {
		name: string;
		business_type_id?: string;
		vat_number?: string;
		national_identification_number?: string;
		emails?: Array<
			{
				type?: string;
				email?: string;
			} & {
				type: 'primary' | 'invoicing';
			}
		>;
		telephones?: Array<{
			type: 'phone' | 'fax';
			number: string;
		}>;
		website?: string;
		addresses?: Array<
			{
				type?: 'primary' | 'invoicing' | 'delivery' | 'visiting';
				address?: {
					line_1: string | null;
					postal_code: string | null;
					city: string | null;
					country: string;
					area_level_two_id?: string;
				} & {
					addressee?: string;
				};
			} & Record<string, TeamleaderJsonValue>
		>;
		iban?: string;
		bic?: string;
		language?: string;
		responsible_user_id?: string;
		/** This is the background information in Markdown */
		remarks?: string;
		tags?: Array<string>;
		custom_fields?: Array<{
			id?: string;
			value?:
				| string
				| number
				| Array<string>
				| boolean
				| ({
						id?: string;
						type?: string;
				  } & {
						type?: 'company' | 'contact' | 'product' | 'user';
				  });
		}>;
		marketing_mails_consent?: boolean;
		preferred_currency?:
			| 'BAM'
			| 'CAD'
			| 'CHF'
			| 'CLP'
			| 'CNY'
			| 'COP'
			| 'CZK'
			| 'DKK'
			| 'EUR'
			| 'GBP'
			| 'INR'
			| 'ISK'
			| 'JPY'
			| 'MAD'
			| 'MXN'
			| 'NOK'
			| 'PEN'
			| 'PLN'
			| 'RON'
			| 'SEK'
			| 'TRY'
			| 'USD'
			| ('ZAR' & string);
		price_list_id?: string;
	};
	'companies.delete': {
		id: string;
	};
	'companies.get': {
		id: string;
		/** when used, the response will include `related_companies` and/or `related_contacts` */
		includes?: string;
	};
	'companies.list': {
		filter?: {
			email?: {
				type?: string;
				email?: string;
			} & {
				type: 'primary';
			};
			ids?: Array<string>;
			/** Filters on name, vat number, emails and telephones */
			term?: string;
			updated_since?: string;
			/** Filters on tag names */
			tags?: Array<string>;
			vat_number?: string;
			national_identification_number?: string;
			status?: 'active' | 'deactivated';
			marketing_mails_consent?: boolean;
		};
		page?: {
			size?: number;
			number?: number;
		};
		sort?: Array<
			{
				field: string;
				order?: 'asc' | 'desc';
			} & {
				field?: 'name' | 'added_at' | 'updated_at';
			}
		>;
		/** Comma-separated list of optional includes */
		includes?: string;
	};
	'companies.tag': {
		id: string;
		tags: Array<string>;
	};
	'companies.untag': {
		id: string;
		tags: Array<string>;
	};
	'companies.update': {
		id: string;
		name?: string;
		business_type_id?: string | null;
		vat_number?: string | null;
		national_identification_number?: string | null;
		emails?: Array<
			{
				type?: string;
				email?: string;
			} & {
				type: 'primary' | 'invoicing';
			}
		>;
		telephones?: Array<{
			type: 'phone' | 'fax';
			number: string;
		}>;
		website?: string;
		addresses?: Array<
			{
				type?: 'primary' | 'invoicing' | 'delivery' | 'visiting';
				address?: {
					line_1: string | null;
					postal_code: string | null;
					city: string | null;
					country: string;
					area_level_two_id?: string;
				} & {
					addressee?: string;
				};
			} & Record<string, TeamleaderJsonValue>
		>;
		iban?: string | null;
		bic?: string | null;
		language?: string | null;
		responsible_user_id?: string | null;
		/** This is the background information in Markdown */
		remarks?: string | null;
		/** This will overwrite existing tags */
		tags?: Array<string>;
		custom_fields?: Array<{
			id?: string;
			value?:
				| string
				| number
				| Array<string>
				| boolean
				| ({
						id?: string;
						type?: string;
				  } & {
						type?: 'company' | 'contact' | 'product' | 'user';
				  });
		}>;
		marketing_mails_consent?: boolean;
		preferred_currency?:
			| 'BAM'
			| 'CAD'
			| 'CHF'
			| 'CLP'
			| 'CNY'
			| 'COP'
			| 'CZK'
			| 'DKK'
			| 'EUR'
			| 'GBP'
			| 'INR'
			| 'ISK'
			| 'JPY'
			| 'MAD'
			| 'MXN'
			| 'NOK'
			| 'PEN'
			| 'PLN'
			| 'RON'
			| 'SEK'
			| 'TRY'
			| 'USD'
			| ('ZAR' & string)
			| null;
		price_list_id?: string;
	};
	'companies.uploadLogo': {
		id: string;
		/** Use `null` to remove the logo */
		image: string | null;
	};
	'contacts.create': {
		first_name?: string;
		last_name: string;
		emails?: Array<
			{
				type?: string;
				email?: string;
			} & {
				type: 'primary';
			}
		>;
		salutation?: string;
		telephones?: Array<
			{
				type?: 'phone' | 'mobile' | 'fax';
				number?: string;
			} & Record<string, TeamleaderJsonValue>
		>;
		website?: string;
		addresses?: Array<
			{
				type?: 'primary' | 'invoicing' | 'delivery' | 'visiting';
				address?: {
					line_1: string | null;
					postal_code: string | null;
					city: string | null;
					country: string;
					area_level_two_id?: string;
				} & {
					addressee?: string;
				};
			} & Record<string, TeamleaderJsonValue>
		>;
		language?: string;
		gender?:
			| 'female'
			| 'male'
			| 'non_binary'
			| 'prefers_not_to_say'
			| 'unknown'
			| null;
		birthdate?: string;
		iban?: string;
		bic?: string;
		national_identification_number?: string;
		/** This is the background information in Markdown */
		remarks?: string;
		tags?: Array<string>;
		custom_fields?: Array<{
			id?: string;
			value?:
				| string
				| number
				| Array<string>
				| boolean
				| ({
						id?: string;
						type?: string;
				  } & {
						type?: 'company' | 'contact' | 'product' | 'user';
				  });
		}>;
		marketing_mails_consent?: boolean;
		price_list_id?: string;
	};
	'contacts.delete': {
		id: string;
	};
	'contacts.get': {
		id: string;
	};
	'contacts.linkToCompany': {
		id: string;
		company_id: string;
		position?: string;
		decision_maker?: boolean;
	};
	'contacts.list': {
		filter?: {
			email?: {
				type?: string;
				email?: string;
			} & {
				type: 'primary';
			};
			ids?: Array<string>;
			/** Filters on contacts linked to this company. To fetch the contacts that are linked to no company at all, provide `null`. A contact whose only linked company has been deleted is part of that set. */
			company_id?: string | null;
			/** Filters on first_name, last_name, email and telephone */
			term?: string;
			updated_since?: string;
			/** Filters on contacts coupled to all given tags */
			tags?: Array<string>;
			status?: 'active' | 'deactivated';
			marketing_mails_consent?: boolean;
		};
		page?: {
			size?: number;
			number?: number;
		};
		sort?: Array<
			{
				field: string;
				order?: 'asc' | 'desc';
			} & {
				field?: 'added_at' | 'name' | 'updated_at';
			}
		>;
		/** Comma-separated list of optional includes */
		includes?: string;
	};
	'contacts.tag': {
		id: string;
		tags: Array<string>;
	};
	'contacts.unlinkFromCompany': {
		id: string;
		company_id: string;
	};
	'contacts.untag': {
		id: string;
		tags: Array<string>;
	};
	'contacts.update': {
		id: string;
		first_name?: string | null;
		last_name?: string;
		salutation?: string | null;
		emails?: Array<
			{
				type?: string;
				email?: string;
			} & {
				type: 'primary';
				email: string | null;
			}
		>;
		telephones?: Array<
			{
				type?: 'phone' | 'mobile' | 'fax';
				number?: string;
			} & Record<string, TeamleaderJsonValue>
		> | null;
		website?: string | null;
		addresses?: Array<
			{
				type?: 'primary' | 'invoicing' | 'delivery' | 'visiting';
				address?: {
					line_1: string | null;
					postal_code: string | null;
					city: string | null;
					country: string;
					area_level_two_id?: string;
				} & {
					addressee?: string;
				};
			} & Record<string, TeamleaderJsonValue>
		>;
		language?: string;
		gender?:
			| 'female'
			| 'male'
			| 'non_binary'
			| 'prefers_not_to_say'
			| 'unknown'
			| null;
		birthdate?: string | null;
		iban?: string | null;
		bic?: string | null;
		national_identification_number?: string;
		/** This is the background information in Markdown */
		remarks?: string | null;
		/** This will overwrite existing tags */
		tags?: Array<string>;
		custom_fields?: Array<{
			id?: string;
			value?:
				| string
				| number
				| Array<string>
				| boolean
				| ({
						id?: string;
						type?: string;
				  } & {
						type?: 'company' | 'contact' | 'product' | 'user';
				  });
		}>;
		marketing_mails_consent?: boolean;
		/** Pass `null` to remove the price list from the contact */
		price_list_id?: string | null;
	};
	'contacts.updateCompanyLink': {
		id: string;
		company_id: string;
		position?: string;
		decision_maker?: boolean;
	};
	'contacts.uploadAvatar': {
		id: string;
		/** Use `null` to remove the avatar */
		image: string | null;
	};
	'creditNotes.download': {
		id: string;
		format:
			| 'pdf'
			| 'ubl/e-fff'
			| 'ubl/peppol_bis_3'
			| ('ubl/xrechnung' & TeamleaderJsonValue);
	};
	'creditNotes.get': {
		id: string;
	};
	'creditNotes.list': {
		filter?: {
			ids?: Array<string>;
			/** The ID of the department you wish to filter on. */
			department_id?: string;
			updated_since?: string;
			invoice_id?: string;
			project_id?: string;
			customer?: {
				type: 'contact' | 'company';
				id: string;
			};
			/** This date is inclusive */
			credit_note_date_after?: string;
			/** This date is exclusive */
			credit_note_date_before?: string;
		};
		page?: {
			size?: number;
			number?: number;
		};
	};
	'creditNotes.sendViaPeppol': {
		id: string;
	};
	'currencies.getExchangeRates': {
		base:
			| 'BAM'
			| 'CAD'
			| 'CHF'
			| 'CLP'
			| 'CNY'
			| 'COP'
			| 'CZK'
			| 'DKK'
			| 'EUR'
			| 'GBP'
			| 'INR'
			| 'ISK'
			| 'JPY'
			| 'MAD'
			| 'MXN'
			| 'NOK'
			| 'PEN'
			| 'PLN'
			| 'RON'
			| 'SEK'
			| 'TRY'
			| 'USD'
			| 'ZAR';
	};
	'customFieldDefinitions.create': {
		label: string;
		type:
			| 'single_line'
			| 'multi_line'
			| 'single_select'
			| 'multi_select'
			| 'date'
			| 'money'
			| 'auto_increment'
			| 'integer'
			| 'number'
			| 'boolean'
			| 'email'
			| 'telephone'
			| 'url'
			| 'company'
			| 'contact'
			| 'product'
			| ('user' & TeamleaderJsonValue);
		context:
			| 'contact'
			| 'company'
			| 'deal'
			| 'project'
			| 'milestone'
			| 'product'
			| 'invoice'
			| 'subscription'
			| ('ticket' & TeamleaderJsonValue);
		required?: boolean;
		/** - Use `options` when `type` is one of [`single_select`, `multi_select`] - Use `default_value` when `type` is `auto_increment` - Use `searchable` when `type` is one of [`single_line`, `company`, `integer`, `number`, `auto_increment`, `email`, `telephone`] */
		configuration?:
			| {
					options?: Array<string>;
			  }
			| {
					default_value?: number;
			  }
			| {
					searchable?: boolean;
			  };
	};
	'customFieldDefinitions.get': {
		id: string;
	};
	'customFieldDefinitions.list': {
		filter?: {
			ids?: Array<string>;
			context?:
				| 'contact'
				| 'company'
				| 'deal'
				| 'project'
				| 'milestone'
				| 'product'
				| 'invoice'
				| 'subscription'
				| ('ticket' & TeamleaderJsonValue);
		};
		page?: {
			size?: number;
			number?: number;
		};
		sort?: Array<
			{
				field: string;
				order?: 'asc' | 'desc';
			} & {
				field?: 'label' | 'context';
			}
		>;
	};
	'dayOffTypes.create': {
		name: string;
		color?: string | null;
		date_validity?: {
			from: string;
			until?: string;
		} | null;
	};
	'dayOffTypes.delete': {
		id: string;
	};
	'dayOffTypes.list': Record<string, never>;
	'dayOffTypes.update': {
		id: string;
		name?: string;
		color?: string;
		date_validity?: {
			from: string;
			until?: string;
		} | null;
	};
	'daysOff.deleteMany': {
		/** The id of the user that the days off belong to. */
		user_id: string;
		/** At least one day off id must be present. */
		ids?: Array<string>;
	};
	'daysOff.import': {
		/** The id of the user that the days off belong to. */
		user_id: string;
		/** The id of the leave type that is associated with the given days off. */
		leave_type_id: string;
		/** At least one day must be present, and at most 100. */
		days: Array<
			| {
					starts_at: string;
					ends_at: string;
			  }
			| {
					/** Imports the day off as a full day. The user must have a working schedule on this date. */
					date: string;
			  }
		>;
	};
	'dealPhases.create': {
		name: string;
		deal_pipeline_id: string;
		requires_attention_after: {
			amount?: number;
			unit?: 'days' | 'weeks';
		} & TeamleaderJsonValue;
		estimated_probability?: number;
		follow_up_actions?: Array<'create_event' | 'create_call' | 'create_task'>;
	};
	'dealPhases.delete': {
		id: string;
		/** Phase to migrate deals to */
		new_phase_id?: string;
	};
	'dealPhases.list': {
		filter?: {
			ids?: Array<string>;
			deal_pipeline_id?: string;
		};
		page?: {
			size?: number;
			number?: number;
		};
	};
	'dealPhases.move': {
		id: string;
		after_phase_id: string;
	};
	'dealPhases.update': {
		id: string;
		name?: string;
		requires_attention_after: {
			amount?: number;
			unit?: 'days' | 'weeks';
		} & TeamleaderJsonValue;
		estimated_probability?: number;
		follow_up_actions?: Array<'create_event' | 'create_call' | 'create_task'>;
	};
	'dealPipelines.create': {
		name: string;
	};
	'dealPipelines.delete': {
		id: string;
		/** Array of phase ids to migrate deals to */
		migrate_phases?: Array<{
			old_phase_id: string;
			new_phase_id: string;
		}>;
	};
	'dealPipelines.duplicate': {
		/** Id from source pipeline */
		id: string;
	};
	'dealPipelines.list': {
		filter?: {
			ids?: Array<string>;
			status?: Array<'open' | 'pending_deletion'>;
			/** Searches in the pipeline name only */
			term?: string;
		};
		page?: {
			size?: number;
			number?: number;
		};
	};
	'dealPipelines.markAsDefault': {
		id: string;
	};
	'dealPipelines.update': {
		id: string;
		name: string;
	};
	'dealSources.list': {
		filter?: {
			ids?: Array<string>;
			/** Searches in the deal source name only */
			term?: string;
		};
		page?: {
			size?: number;
			number?: number;
		};
		sort?: Array<
			{
				field: string;
				order?: 'asc' | 'desc';
			} & {
				field?: string;
				order?: 'asc';
			}
		>;
	};
	'deals.create': {
		lead: {
			customer: {
				type: 'contact' | 'company';
				id: string;
			};
			contact_person_id?: string;
		};
		title: string;
		/** This is the remarks field */
		summary?: string;
		source_id?: string;
		department_id?: string;
		responsible_user_id?: string;
		/** This requires the second deal responsible feature to be enabled. Contact support.focus@teamleader.eu to enable it */
		second_responsible_user_id?: string | null;
		phase_id?: string;
		/** The amount may be negative. */
		estimated_value?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		} | null;
		/** A number between 0 and 1 (inclusive) */
		estimated_probability?: number;
		estimated_closing_date?: string;
		custom_fields?: Array<{
			id?: string;
			value?:
				| string
				| number
				| Array<string>
				| boolean
				| ({
						id?: string;
						type?: string;
				  } & {
						type?: 'company' | 'contact' | 'product' | 'user';
				  });
		}>;
		currency?: {
			code:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
			exchange_rate: number;
		};
		purchase_order_number?: string | null;
	};
	'deals.delete': {
		id: string;
	};
	'deals.get': {
		id: string;
		/** Comma-separated list of optional includes */
		includes?: string;
	};
	'deals.list': {
		filter?: {
			ids?: Array<string>;
			/** Filters on the title, reference and customer's name */
			term?: string;
			customer?: {
				type: 'contact' | 'company';
				id: string;
			};
			phase_id?: string;
			estimated_closing_date?: string | null;
			/** This date is inclusive */
			estimated_closing_date_from?: string;
			/** This date is inclusive */
			estimated_closing_date_until?: string;
			responsible_user_id?: string | Array<string>;
			/** This is the last activity of the deal - this date is inclusive */
			updated_since?: string;
			/** This date is inclusive */
			created_before?: string;
			status?: Array<'open' | 'won' | 'lost'>;
			/** an array of pipeline ids */
			pipeline_ids?: Array<string>;
		};
		page?: {
			size?: number;
			number?: number;
		};
		sort?: Array<
			{
				field: string;
				order?: 'asc' | 'desc';
			} & {
				field?: 'created_at' | 'weighted_value';
				order?: 'asc' | ('desc' & TeamleaderJsonValue);
			}
		>;
		/** Comma-separated list of optional includes */
		includes?: string;
	};
	'deals.lose': {
		id: string;
		reason_id?: string;
		extra_info?: string;
	};
	'deals.move': {
		id: string;
		phase_id: string;
	};
	'deals.update': {
		id: string;
		lead?: {
			customer: {
				type: 'contact' | 'company';
				id: string;
			};
			contact_person_id?: string;
		};
		title?: string;
		/** This is the remarks field */
		summary?: string | null;
		source_id?: string | null;
		department_id?: string | null;
		responsible_user_id?: string | null;
		/** This requires the second deal responsible feature to be enabled. Contact support.focus@teamleader.eu to enable it. `null` clears it */
		second_responsible_user_id?: string | null;
		/** The amount may be negative. */
		estimated_value?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		} | null;
		/** A number between 0 and 1 (inclusive) */
		estimated_probability?: number | null;
		estimated_closing_date?: string | null;
		custom_fields?: Array<{
			id?: string;
			value?:
				| string
				| number
				| Array<string>
				| boolean
				| ({
						id?: string;
						type?: string;
				  } & {
						type?: 'company' | 'contact' | 'product' | 'user';
				  });
		}>;
		currency?: {
			code:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
			exchange_rate: number;
		};
		purchase_order_number?: string | null;
	};
	'deals.win': {
		id: string;
	};
	'departments.get': {
		id: string;
	};
	'departments.list': {
		filter?: {
			ids?: Array<string>;
			/** Filters on status: * `active` - Filters on active departments * `archived` - Filters on archived departments */
			status?: Array<'active' | 'archived'>;
		};
		sort?: Array<
			{
				field: string;
				order?: 'asc' | 'desc';
			} & {
				/** * `default_department` - When sorting ascending, default departments are listed first. * `name` - Sorts by department name. * `created_at` - Sorts by department creation date. */
				field?: 'default_department' | 'name' | 'created_at';
			}
		>;
	};
	'documentTemplates.list': {
		filter: {
			department_id: string;
			document_type:
				| 'delivery_note'
				| 'invoice'
				| 'order'
				| 'order_confirmation'
				| 'quotation'
				| 'timetracking_report'
				| ('workorder' & TeamleaderJsonValue);
			/** Filters on status: * `active` - Filters on active departments * `archived` - Filters on archived departments */
			status?: Array<'active' | 'archived'>;
		};
	};
	'emailTracking.create': {
		subject: {
			id?: string;
			type?: string;
		} & {
			type:
				| 'contact'
				| 'company'
				| 'deal'
				| 'invoice'
				| 'creditNote'
				| 'subscription'
				| 'product'
				| 'quotation'
				| 'nextgenProject';
		};
		title?: string;
		content: string;
		/** All files must have the same subject as the email tracking subject */
		attachments?: Array<string>;
	};
	'emailTracking.list': {
		filter: {
			subject: {
				id?: string;
				type?: string;
			} & {
				type:
					| 'contact'
					| 'company'
					| 'deal'
					| 'invoice'
					| 'creditNote'
					| 'subscription'
					| 'product'
					| 'quotation'
					| 'nextgenProject';
			};
		};
		page?: {
			size?: number;
			number?: number;
		};
	};
	'events.cancel': {
		id: string;
	};
	'events.create': {
		title: string;
		description?: string;
		activity_type_id: string;
		starts_at: string;
		ends_at: string;
		location?: string;
		/** Required when `activity_type_id` is a task. Not allowed for meetings and calls. */
		work_type_id?: string;
		/** Only allowed when `activity_type_id` is a meeting. */
		attendees?: Array<
			{
				type?: 'user' | 'contact';
				id?: string;
			} & Record<string, TeamleaderJsonValue>
		>;
		links?: Array<
			{
				id?: string;
				type?: string;
			} & {
				type: 'contact' | 'company' | 'deal';
			}
		>;
	};
	'events.get': {
		id: string;
	};
	'events.list': {
		filter?: {
			ids?: Array<string>;
			user_id?: string;
			activity_type_id?: string;
			/** Start of the period for which to return events */
			ends_after?: string;
			/** End of the period for which to return events */
			starts_before?: string;
			/** Searches for a term in title or description */
			term?: string;
			attendee?: {
				type: 'contact';
				id: string;
			};
			link?: {
				id?: string;
				type?: string;
			} & {
				type: 'contact' | 'company' | 'deal';
			};
			task_id?: string;
			done?: boolean;
		};
		page?: {
			size?: number;
			number?: number;
		};
		sort?: Array<
			{
				field: string;
				order?: 'asc' | 'desc';
			} & {
				field?: 'starts_at';
				order?: 'asc' | 'desc';
			}
		>;
	};
	'events.update': {
		id: string;
		title?: string;
		description?: string | null;
		starts_at?: string;
		ends_at?: string;
		location?: string;
		/** Only allowed when the event is a task. */
		work_type_id?: string;
		/** Only allowed when the event is a meeting. Tasks and calls accept only an empty array. */
		attendees?: Array<
			{
				type?: 'user' | 'contact';
				id?: string;
			} & Record<string, TeamleaderJsonValue>
		>;
		links?: Array<
			{
				id?: string;
				type?: string;
			} & {
				type: 'contact' | 'company' | 'deal';
			}
		>;
	};
	'expenses.list': {
		filter?: {
			/** Filters by document number, supplier name and title, case-insensitive */
			term?: string;
			/** Filters by one or more source types */
			source_types?: Array<
				'incomingInvoice' | 'incomingCreditNote' | 'receipt'
			>;
			/** Filters by one or more review statuses */
			review_statuses?: Array<'pending' | 'approved' | 'refused'>;
			/** Filters by one or more bookkeeping statuses */
			bookkeeping_statuses?: Array<'sent' | 'not_sent'>;
			/** Filters by one or more payment statuses */
			payment_statuses?: Array<
				'unknown' | 'paid' | 'partially_paid' | 'credited' | 'not_paid'
			>;
			/** Filters by one or more department IDs */
			department_ids?: Array<string>;
			/** Filters by a specific supplier */
			supplier?: {
				type: 'company' | 'contact';
				id: string;
			};
			document_date?: {
				operator: 'is_empty' | 'between' | 'equals' | 'before' | 'after';
				/** Required if operator is `equals`, `before`, or `after` */
				value?: string;
				/** Required if operator is `between` */
				start?: string;
				/** Required if operator is `between` */
				end?: string;
			};
			/** Filters by payment date */
			paid_at?: {
				operator: 'is_empty' | 'between' | 'equals' | 'before' | 'after';
				/** Required if operator is `equals`, `before`, or `after`, date is inclusive */
				value?: string;
				/** Required if operator is `between` */
				start?: string;
				/** Required if operator is `between` */
				end?: string;
			};
		};
		page?: {
			size?: number;
			number?: number;
		};
		sort?: Array<
			{
				field: string;
				order?: 'asc' | 'desc';
			} & {
				field?: 'document_date' | 'due_date' | 'supplier_name';
			}
		>;
	};
	'files.delete': {
		id: string;
	};
	'files.download': {
		id: string;
	};
	'files.get': {
		id: string;
	};
	'files.list': {
		/** Either `subject` or `ids` is required */
		filter: TeamleaderJsonValue;
		page?: {
			size?: number;
			number?: number;
		};
		sort?: Array<
			{
				field: string;
				order?: 'asc' | 'desc';
			} & {
				field?: 'updated_at';
				order?: 'desc';
			}
		>;
	};
	'files.upload': {
		/** Name under which the file will be stored. This name should contain the same extension as the file that the user wants to upload. */
		name: string;
		subject: {
			id?: string;
			type?: string;
		} & TeamleaderJsonValue & {
				/** Not required if `type` is `temporary` */
				id?: TeamleaderJsonValue;
				type?:
					| 'company'
					| 'contact'
					| 'deal'
					| 'invoice'
					| 'creditNote'
					| 'nextgenProject'
					| 'ticket'
					| 'temporary';
			};
		/** Name of a folder under which the file will be stored. Defaults to `General` in account's language if not passed. */
		folder?: string;
	};
	'incomingCreditNotes.approve': {
		id: string;
	};
	'incomingCreditNotes.create': {
		title: string;
		supplier_id?: string | null;
		document_number?: string | null;
		invoice_date?: string | null;
		due_date?: string | null;
		currency: {
			code:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| ('ZAR' & TeamleaderJsonValue);
		};
		total?: {
			tax_exclusive?: {
				amount: number;
			} | null;
			tax_inclusive?: {
				amount: number;
			} | null;
		};
		/** Default company entity will be used if not provided */
		company_entity_id?: string;
		file_id?: string | null;
		payment_reference?: string | null;
		iban_number?: string | null;
	};
	'incomingCreditNotes.delete': {
		id: string;
	};
	'incomingCreditNotes.get': {
		id: string;
	};
	'incomingCreditNotes.listPayments': {
		id: string;
	};
	'incomingCreditNotes.markAsPendingReview': {
		id: string;
	};
	'incomingCreditNotes.refuse': {
		id: string;
		/** The reason the document is refused. Required under the French e-invoicing reform when refusing an expense received as an electronic invoice; not needed for expenses uploaded manually or via OCR. */
		refusal_reason_code?:
			| 'INCORRECT_VAT_RATE'
			| 'INCORRECT_TOTAL_AMOUNT'
			| 'CALCULATION_ERROR'
			| 'MISSING_LEGAL_INFORMATION'
			| 'DUPLICATE_INVOICE'
			| 'WRONG_RECIPIENT'
			| 'UNKNOWN_TRANSACTION'
			| 'UNKNOWN_ISSUER'
			| 'CONTRACT_ENDED'
			| 'DOUBLE_INVOICING'
			| 'ORDER_NUMBER_ERROR'
			| 'WRONG_ELECTRONIC_BILLING_ADDRESS'
			| 'MISSING_CONTRACTUAL_REFERENCE';
	};
	'incomingCreditNotes.registerPayment': {
		id: string;
		payment: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		};
		paid_at: string;
		payment_method_id?: string | null;
		remark?: string | null;
	};
	'incomingCreditNotes.removePayment': {
		id: string;
		payment_id: string;
	};
	'incomingCreditNotes.sendToBookkeeping': {
		id: string;
	};
	'incomingCreditNotes.update': {
		id: string;
		title?: string;
		supplier_id?: string | null;
		document_number?: string | null;
		invoice_date?: string | null;
		due_date?: string | null;
		currency?: {
			code:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| ('ZAR' & TeamleaderJsonValue);
		};
		total?: {
			tax_exclusive?: {
				amount: number;
			} | null;
			tax_inclusive?: {
				amount: number;
			} | null;
		};
		company_entity_id?: string;
		file_id?: string | null;
		payment_reference?: string | null;
		iban_number?: string | null;
	};
	'incomingCreditNotes.updatePayment': {
		id: string;
		payment_id: string;
		payment?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		};
		paid_at?: string;
		payment_method_id?: string | null;
		remark?: string | null;
	};
	'incomingInvoices.approve': {
		id: string;
	};
	'incomingInvoices.create': {
		title: string;
		supplier_id?: string | null;
		document_number?: string | null;
		invoice_date?: string | null;
		due_date?: string | null;
		currency: {
			code:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| ('ZAR' & TeamleaderJsonValue);
		};
		total?: {
			tax_exclusive?: {
				amount: number;
			} | null;
			tax_inclusive?: {
				amount: number;
			} | null;
		};
		/** Default company entity will be used if not provided */
		company_entity_id?: string;
		file_id?: string | null;
		payment_reference?: string | null;
		iban_number?: string | null;
	};
	'incomingInvoices.delete': {
		id: string;
	};
	'incomingInvoices.get': {
		id: string;
	};
	'incomingInvoices.listPayments': {
		id: string;
	};
	'incomingInvoices.markAsPendingReview': {
		id: string;
	};
	'incomingInvoices.refuse': {
		id: string;
		/** The reason the document is refused. Required under the French e-invoicing reform when refusing an expense received as an electronic invoice; not needed for expenses uploaded manually or via OCR. */
		refusal_reason_code?:
			| 'INCORRECT_VAT_RATE'
			| 'INCORRECT_TOTAL_AMOUNT'
			| 'CALCULATION_ERROR'
			| 'MISSING_LEGAL_INFORMATION'
			| 'DUPLICATE_INVOICE'
			| 'WRONG_RECIPIENT'
			| 'UNKNOWN_TRANSACTION'
			| 'UNKNOWN_ISSUER'
			| 'CONTRACT_ENDED'
			| 'DOUBLE_INVOICING'
			| 'ORDER_NUMBER_ERROR'
			| 'WRONG_ELECTRONIC_BILLING_ADDRESS'
			| 'MISSING_CONTRACTUAL_REFERENCE';
	};
	'incomingInvoices.registerPayment': {
		id: string;
		payment: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		};
		paid_at: string;
		payment_method_id?: string | null;
		remark?: string | null;
	};
	'incomingInvoices.removePayment': {
		id: string;
		payment_id: string;
	};
	'incomingInvoices.sendToBookkeeping': {
		id: string;
	};
	'incomingInvoices.update': {
		id: string;
		title?: string;
		supplier_id?: string | null;
		document_number?: string | null;
		invoice_date?: string | null;
		due_date?: string | null;
		currency?: {
			code:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| ('ZAR' & TeamleaderJsonValue);
		};
		total?: {
			tax_exclusive?: {
				amount: number;
			} | null;
			tax_inclusive?: {
				amount: number;
			} | null;
		};
		company_entity_id?: string;
		file_id?: string | null;
		payment_reference?: string | null;
		iban_number?: string | null;
	};
	'incomingInvoices.updatePayment': {
		id: string;
		payment_id: string;
		payment?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		};
		paid_at?: string;
		payment_method_id?: string | null;
		remark?: string | null;
	};
	'invoices.book': {
		id: string;
		on: string;
	};
	'invoices.copy': {
		id: string;
	};
	'invoices.credit': {
		id: string;
		credit_note_date?: string;
	};
	'invoices.creditPartially': {
		id: string;
		credit_note_date?: string;
		grouped_lines: Array<{
			section?: {
				title: string;
			};
			line_items: Array<
				{
					quantity: number;
					description: string;
					/** Uses Markdown formatting */
					extended_description?: string | null;
					unit_of_measure_id?: string | null;
					unit_price?: {
						amount: number;
						tax: 'excluding';
					};
					tax_rate_id: string;
					discount?: {
						value?: number;
						/** Values between 0 and 100 */
						type?: 'percentage';
					} & Record<string, TeamleaderJsonValue>;
					product_id?: string;
				} & {
					withholding_tax_rate_id?: string;
					/** These are ledger accounts */
					product_category_id?: string;
				}
			>;
		}>;
		discounts?: Array<{
			/** Values between 0 and 100 */
			type?: 'percentage';
			value?: number;
			description?: string;
		}>;
	};
	'invoices.delete': {
		id: string;
	};
	'invoices.download': {
		id: string;
		format:
			| 'pdf'
			| 'ubl/e-fff'
			| 'ubl/peppol_bis_3'
			| ('ubl/xrechnung' & TeamleaderJsonValue);
	};
	'invoices.draft': {
		invoicee: {
			customer: {
				type: 'contact' | 'company';
				id: string;
			};
			for_attention_of?:
				| {
						name: string;
				  }
				| {
						contact_id: string;
				  };
		};
		department_id: string;
		payment_term: {
			type?: 'cash' | 'end_of_month' | 'after_invoice_date';
			/** Modifier "X" for the above statements. Not required when type is 'cash'. */
			days?: number;
		};
		currency?: {
			code:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
			exchange_rate?: number;
		};
		project_id?: string;
		purchase_order_number?: string;
		/** Links the created invoice to the source quotation and its deal, marking the deal as won. */
		quotation_id?: string;
		grouped_lines: Array<{
			section?: {
				title: string;
			};
			line_items: Array<
				{
					quantity: number;
					description: string;
					/** Uses Markdown formatting */
					extended_description?: string | null;
					unit_of_measure_id?: string | null;
					unit_price?: {
						amount: number;
						tax: 'excluding';
					};
					tax_rate_id: string;
					discount?: {
						value?: number;
						/** Values between 0 and 100 */
						type?: 'percentage';
					} & Record<string, TeamleaderJsonValue>;
					product_id?: string;
				} & {
					withholding_tax_rate_id?: string;
					/** These are ledger accounts */
					product_category_id?: string;
				}
			>;
		}>;
		invoice_date?: string;
		discounts?: Array<{
			/** Values between 0 and 100 */
			type?: 'percentage';
			value?: number;
			description?: string;
		}>;
		/** This is the remarks field */
		note?: string;
		invoice_content?:
			| 'goods'
			| 'services'
			| 'goods_and_services'
			| (null & TeamleaderJsonValue);
		expected_payment_method?:
			| (
					| {
							method?: 'direct_debit' | 'credit_card';
							reference?: string | null;
					  }
					| {
							method?:
								| 'cash'
								| 'cheque'
								| 'bankers_draft'
								| 'bank_transfer'
								| 'payment_card';
					  }
					| {
							method?: 'sepa_direct_debit';
							reference: string;
					  }
			  )
			| null;
		custom_fields?: Array<{
			id?: string;
			value?:
				| string
				| number
				| Array<string>
				| boolean
				| ({
						id?: string;
						type?: string;
				  } & {
						type?: 'company' | 'contact' | 'product' | 'user';
				  });
		}>;
		document_template_id?: string;
		delivery_date?: string | null;
	};
	'invoices.get': {
		id?: string;
		/** when used, the response will include `totals.due_incasso_inclusive`, `totals.fixed_late_fee` and `totals.interest` */
		includes?: string;
	};
	'invoices.list': {
		filter?: {
			ids?: Array<string>;
			/** Filters on invoice number, purchase order number, payment reference and invoicee */
			term?: string;
			/** Filters on a full invoice number (fiscal year / number) */
			invoice_number?: string;
			/** Filters on a department (company entity) */
			department_id?: string;
			/** Filters on a deal */
			deal_id?: string;
			/** Filters on a project */
			project_id?: string;
			/** Filters on a subscription */
			subscription_id?: string;
			/** The statuses you want to filter by. */
			status?: Array<'draft' | 'outstanding' | 'matched'>;
			updated_since?: string;
			purchase_order_number?: string;
			payment_reference?: string;
			/** This date is inclusive */
			invoice_date_after?: string;
			/** This date is inclusive */
			invoice_date_before?: string;
			customer?: {
				type: 'contact' | 'company';
				id: string;
			};
		};
		page?: {
			size?: number;
			number?: number;
		};
		sort?: Array<
			{
				field: string;
				order?: 'asc' | 'desc';
			} & {
				field?: 'invoice_number' | 'invoice_date';
				order?: 'asc' | ('desc' & TeamleaderJsonValue);
			}
		>;
		/** when used, the response will include `totals.due_incasso_inclusive`, `totals.fixed_late_fee` and `totals.interest` */
		includes?: string;
	};
	'invoices.registerPayment': {
		id: string;
		payment: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		};
		paid_at: string;
		payment_method_id?: string;
	};
	'invoices.removePayments': {
		id: string;
	};
	'invoices.send': {
		id: string;
		content: {
			subject: string;
			body: string;
			/** Important: use this to set the language of the email and to keep track of which template was used. If you want to use the mail_template content, this should be fetched in a separate request to mailTemplates.list and passed in the above subject and body */
			mail_template_id?: string | null;
		};
		recipients?: {
			to?: Array<{
				customer?: {
					type: 'contact' | 'company';
					id: string;
				} | null;
				email: string;
			}>;
			cc?: Array<{
				customer?: {
					type: 'contact' | 'company';
					id: string;
				} | null;
				email: string;
			}>;
			bcc?: Array<{
				customer?: {
					type: 'contact' | 'company';
					id: string;
				} | null;
				email: string;
			}>;
		};
		/** an array of file ids */
		attachments?: Array<string>;
	};
	'invoices.sendViaPeppol': {
		id: string;
	};
	'invoices.update': {
		id: string;
		invoicee?: {
			customer: {
				type: 'contact' | 'company';
				id: string;
			};
			for_attention_of?:
				| {
						name: string;
				  }
				| {
						contact_id: string;
				  };
		};
		payment_term?: {
			type?: 'cash' | 'end_of_month' | 'after_invoice_date';
			/** Modifier "X" for the above statements. Not required when type is 'cash'. */
			days?: number;
		} | null;
		currency?: {
			code:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
			exchange_rate?: number;
		};
		project_id?: string;
		purchase_order_number?: string;
		grouped_lines?: Array<{
			section?: {
				title: string;
			};
			line_items: Array<
				{
					quantity: number;
					description: string;
					/** Uses Markdown formatting */
					extended_description?: string | null;
					unit_of_measure_id?: string | null;
					unit_price?: {
						amount: number;
						tax: 'excluding';
					};
					tax_rate_id: string;
					discount?: {
						value?: number;
						/** Values between 0 and 100 */
						type?: 'percentage';
					} & Record<string, TeamleaderJsonValue>;
					product_id?: string;
				} & {
					withholding_tax_rate_id?: string;
					/** These are ledger accounts */
					product_category_id?: string;
				}
			>;
		}>;
		invoice_date?: string;
		/** This is the remarks field */
		note?: string | null;
		invoice_content?:
			| 'goods'
			| 'services'
			| 'goods_and_services'
			| (null & TeamleaderJsonValue);
		discounts?: Array<{
			/** Values between 0 and 100 */
			type?: 'percentage';
			value?: number;
			description?: string;
		}>;
		expected_payment_method?:
			| (
					| {
							method?: 'direct_debit' | 'credit_card';
							reference?: string | null;
					  }
					| {
							method?:
								| 'cash'
								| 'cheque'
								| 'bankers_draft'
								| 'bank_transfer'
								| 'payment_card';
					  }
					| {
							method?: 'sepa_direct_debit';
							reference: string;
					  }
			  )
			| null;
		custom_fields?: Array<{
			id?: string;
			value?:
				| string
				| number
				| Array<string>
				| boolean
				| ({
						id?: string;
						type?: string;
				  } & {
						type?: 'company' | 'contact' | 'product' | 'user';
				  });
		}>;
		document_template_id?: string;
		delivery_date?: string | null;
	};
	'invoices.updateBooked': {
		id: string;
		invoicee?: {
			customer: {
				type: 'contact' | 'company';
				id: string;
			};
			for_attention_of?:
				| {
						name: string;
				  }
				| {
						contact_id: string;
				  };
		};
		payment_term?: {
			type?: 'cash' | 'end_of_month' | 'after_invoice_date';
			/** Modifier "X" for the above statements. Not required when type is 'cash'. */
			days?: number;
		} | null;
		project_id?: string;
		grouped_lines?: Array<{
			section?: {
				title: string;
			};
			line_items: Array<
				{
					quantity: number;
					description: string;
					/** Uses Markdown formatting */
					extended_description?: string | null;
					unit_of_measure_id?: string | null;
					unit_price?: {
						amount: number;
						tax: 'excluding';
					};
					tax_rate_id: string;
					discount?: {
						value?: number;
						/** Values between 0 and 100 */
						type?: 'percentage';
					} & Record<string, TeamleaderJsonValue>;
					product_id?: string;
				} & {
					withholding_tax_rate_id?: string;
					/** These are ledger accounts */
					product_category_id?: string;
				}
			>;
		}>;
		invoice_date?: string;
		note?: string | null;
		invoice_content?:
			| 'goods'
			| 'services'
			| 'goods_and_services'
			| (null & TeamleaderJsonValue);
		expected_payment_method?:
			| (
					| {
							method?: 'direct_debit' | 'credit_card';
							reference?: string | null;
					  }
					| {
							method?:
								| 'cash'
								| 'cheque'
								| 'bankers_draft'
								| 'bank_transfer'
								| 'payment_card';
					  }
					| {
							method?: 'sepa_direct_debit';
							reference: string;
					  }
			  )
			| null;
		custom_fields?: Array<{
			id?: string;
			value?:
				| string
				| number
				| Array<string>
				| boolean
				| ({
						id?: string;
						type?: string;
				  } & {
						type?: 'company' | 'contact' | 'product' | 'user';
				  });
		}>;
	};
	'legacyMilestones.close': {
		id: string;
	};
	'legacyMilestones.create': {
		project_id: string;
		starts_on?: string | null;
		due_on: string;
		name: string;
		description?: string;
		responsible_user_id: string;
		depends_on?: string | null;
		custom_fields?: Array<{
			id?: string;
			value?:
				| string
				| number
				| Array<string>
				| boolean
				| ({
						id?: string;
						type?: string;
				  } & {
						type?: 'company' | 'contact' | 'product' | 'user';
				  });
		}>;
		billing_method?: 'non_invoiceable' | 'time_and_materials' | 'fixed_price';
		/** Required when `billing_method` is provided. The currency must match the account currency. */
		budget?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		};
		/** The currency must match the account currency. */
		price?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		};
	};
	'legacyMilestones.delete': {
		id: string;
	};
	'legacyMilestones.get': {
		id: string;
	};
	'legacyMilestones.list': {
		filter?: {
			ids?: Array<string>;
			project_id?: string;
			status?: 'open' | 'closed';
			due_before?: string;
			due_after?: string;
			/** Searches for a term in title */
			term?: string;
		};
		page?: {
			size?: number;
			number?: number;
		};
		sort?: Array<
			{
				field: string;
				order?: 'asc' | 'desc';
			} & {
				field?: 'starts_on' | 'due_on';
				order?: TeamleaderJsonValue;
			}
		>;
	};
	'legacyMilestones.open': {
		id: string;
	};
	'legacyMilestones.update': {
		id: string;
		starts_on?: string | null;
		due_on?: string;
		name?: string;
		description?: string;
		responsible_user_id?: string;
		depends_on?: string | null;
		propagate_date_changes?: boolean;
		custom_fields?: Array<{
			id?: string;
			value?:
				| string
				| number
				| Array<string>
				| boolean
				| ({
						id?: string;
						type?: string;
				  } & {
						type?: 'company' | 'contact' | 'product' | 'user';
				  });
		}>;
		billing_method?: 'non_invoiceable' | 'time_and_materials' | 'fixed_price';
		/** Required when `billing_method` is provided. The currency must match the account currency. */
		budget?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		};
		/** The currency must match the account currency. */
		price?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		};
	};
	'legacyProjects.addParticipant': {
		id: string;
		participant: {
			id?: string;
			type?: string;
		};
		role?: 'decision_maker' | 'member';
	};
	'legacyProjects.close': {
		id: string;
	};
	'legacyProjects.create': {
		title: string;
		description?: string;
		starts_on: string;
		/** At least one milestone is required */
		milestones: Array<{
			starts_on?: string | null;
			due_on: string;
			name: string;
			responsible_user_id: string;
		}>;
		/** At least one decision making participant is required */
		participants: Array<
			{
				participant?: {
					id?: string;
					type?: string;
				} & {
					type?: 'user';
				};
				role?: 'decision_maker' | 'member';
			} & {
				participant: {
					id?: string;
					type?: string;
				} & Record<string, TeamleaderJsonValue>;
			}
		>;
		purchase_order_number?: string;
		custom_fields?: Array<{
			id?: string;
			value?:
				| string
				| number
				| Array<string>
				| boolean
				| ({
						id?: string;
						type?: string;
				  } & {
						type?: 'company' | 'contact' | 'product' | 'user';
				  });
		}>;
		customer?: {
			type: 'contact' | 'company';
			id: string;
		};
	};
	'legacyProjects.delete': {
		id: string;
	};
	'legacyProjects.get': {
		id: string;
	};
	'legacyProjects.list': {
		filter?: {
			customer?: {
				type: 'contact' | 'company';
				id: string;
			};
			status?: 'active' | 'on_hold' | 'done' | 'cancelled';
			participant_id?: string;
			/** Searches for a term in title or description */
			term?: string;
			updated_since?: string;
		};
		page?: {
			size?: number;
			number?: number;
		};
		sort?: Array<
			{
				field: string;
				order?: 'asc' | 'desc';
			} & {
				field?: 'due_on' | 'title' | 'created_at';
				order?: TeamleaderJsonValue;
			}
		>;
	};
	'legacyProjects.reopen': {
		id: string;
	};
	'legacyProjects.update': {
		id: string;
		title?: string;
		description?: string;
		status?: 'active' | 'on_hold' | 'done' | 'cancelled';
		starts_on?: string;
		/** Null will unlink the customer from the project */
		customer?: {
			type: 'contact' | 'company';
			id: string;
		} | null;
		budget?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		};
		purchase_order_number?: string | null;
		custom_fields?: Array<{
			id?: string;
			value?:
				| string
				| number
				| Array<string>
				| boolean
				| ({
						id?: string;
						type?: string;
				  } & {
						type?: 'company' | 'contact' | 'product' | 'user';
				  });
		}>;
	};
	'legacyProjects.updateParticipant': {
		id: string;
		participant?: {
			id?: string;
			type?: string;
		};
		role: 'decision_maker' | 'member';
	};
	'levelTwoAreas.list': {
		country: string;
		/** if not passed, the name is returned in the primary language of the country */
		language?: string;
	};
	'lostReasons.list': {
		filter?: {
			ids?: Array<string>;
		};
		page?: {
			size?: number;
			number?: number;
		};
		sort?: Array<
			{
				field: string;
				order?: 'asc' | 'desc';
			} & {
				field?: 'name';
				order?: 'asc';
			}
		>;
	};
	'mailTemplates.list': {
		filter: {
			department_id?: string;
			type: 'invoice' | 'quotation' | 'work_order' | 'credit_note';
		};
	};
	'meetings.complete': {
		id: string;
	};
	'meetings.createReport': {
		id: string;
		attach_to: {
			type?: 'contact' | 'company' | 'deal';
			id?: string;
		};
		summary?: string;
		custom_fields?: Array<{
			id?: string;
			value?:
				| string
				| number
				| Array<string>
				| boolean
				| ({
						id?: string;
						type?: string;
				  } & {
						type?: 'company' | 'contact' | 'product' | 'user';
				  });
		}>;
	};
	'meetings.delete': {
		id: string;
	};
	'meetings.get': {
		id: string;
		/** when used, the response will include `tracked_time` */
		includes?: string;
	};
	'meetings.list': {
		filter?: {
			ids?: Array<string>;
			employee_id?: string;
			start_date?: string;
			end_date?: string;
			milestone_id?: string;
			/** filter by nextgen project group. Cannot be combined with `milestone_id`. */
			group_id?: string;
			term?: string;
			recurrence_id?: string;
		};
		page?: {
			size?: number;
			number?: number;
		};
		sort?: Array<
			{
				field: string;
				order?: 'asc' | 'desc';
			} & {
				field?: 'scheduled_at';
				order?: string;
			}
		>;
		/** when used, the response will include `tracked_time` */
		includes?: string;
	};
	'meetings.schedule': {
		title: string;
		starts_at: string;
		ends_at: string;
		description?: string;
		/** at least one user attendee must be present */
		attendees: Array<{
			type?: 'user' | 'contact';
			id?: string;
		}>;
		customer?: {
			type: 'contact' | 'company';
			id: string;
		};
		location?:
			| {
					type: string;
			  }
			| {
					type: 'contact' | 'company';
					id: string;
					address: {
						line_1: string | null;
						postal_code: string | null;
						city: string | null;
						country: string;
						area_level_two_id?: string;
					};
			  }
			| {
					type: string;
					address: {
						line_1: string | null;
						postal_code: string | null;
						city: string | null;
						country: string;
						area_level_two_id?: string;
					};
			  }
			| {
					type: string;
					id?: string;
			  };
		/** Mutually exclusive with `milestone_id`. */
		project_id?: string;
		/** If omitted the meeting is not added to a group. Requires `project_id`. The group must belong to the specified project. */
		group_id?: string;
		/** Mutually exclusive with `project_id`. */
		milestone_id?: string;
		deal_id?: string;
		work_order_id?: string;
		custom_fields?: Array<{
			id?: string;
			value?:
				| string
				| number
				| Array<string>
				| boolean
				| ({
						id?: string;
						type?: string;
				  } & {
						type?: 'company' | 'contact' | 'product' | 'user';
				  });
		}>;
	};
	'meetings.update': {
		id: string;
		title?: string;
		starts_at?: string;
		ends_at?: string;
		description?: string | null;
		/** when provided, at least one user attendee must be present */
		attendees?: Array<{
			type?: 'user' | 'contact';
			id?: string;
		}>;
		customer?: {
			type: 'contact' | 'company';
			id: string;
		} | null;
		location?:
			| {
					type: string;
			  }
			| {
					type: 'contact' | 'company';
					id: string;
					address: {
						line_1: string | null;
						postal_code: string | null;
						city: string | null;
						country: string;
						area_level_two_id?: string;
					};
			  }
			| {
					type: string;
					address: {
						line_1: string | null;
						postal_code: string | null;
						city: string | null;
						country: string;
						area_level_two_id?: string;
					};
			  }
			| {
					type: string;
					id?: string;
			  };
		/** Mutually exclusive with `milestone_id`. Required when `group_id` is provided. */
		project_id?: string | null;
		/** Requires `project_id`. The group must belong to the specified project. */
		group_id?: string | null;
		/** Mutually exclusive with `project_id`. */
		milestone_id?: string | null;
		deal_id?: string | null;
		custom_fields?: Array<{
			id?: string;
			value?:
				| string
				| number
				| Array<string>
				| boolean
				| ({
						id?: string;
						type?: string;
				  } & {
						type?: 'company' | 'contact' | 'product' | 'user';
				  });
		}>;
	};
	'migrate.getActivityTypeId': {
		type?: 'meeting' | 'call' | 'task';
	};
	'migrate.getId': {
		type?:
			| 'account'
			| 'user'
			| 'department'
			| 'product'
			| 'contact'
			| 'company'
			| 'deal'
			| 'dealPhase'
			| 'project'
			| 'milestone'
			| 'task'
			| 'meeting'
			| 'call'
			| 'ticket'
			| 'invoice'
			| 'creditNote'
			| 'subscription'
			| 'quotation'
			| 'timeTracking'
			| 'customField';
		id?: number;
	};
	'migrate.getTaxRateId': {
		department_id?: string;
		tax_rate?: string;
	};
	'notes.create': {
		subject: {
			id?: string;
			type?: string;
		} & {
			type:
				| 'company'
				| 'contact'
				| 'creditNote'
				| 'deal'
				| 'incomingCreditNote'
				| 'incomingInvoice'
				| 'invoice'
				| 'meeting'
				| 'nextgenProject'
				| 'product'
				| 'quotation'
				| 'receipt'
				| 'subscription';
		};
		content: string;
		notify?: Array<
			{
				id?: string;
				type?: string;
			} & {
				type: 'user';
			}
		>;
	};
	'notes.delete': {
		id: string;
	};
	'notes.list': {
		filter: {
			subject: {
				id?: string;
				type?: string;
			} & {
				type:
					| 'company'
					| 'contact'
					| 'creditNote'
					| 'deal'
					| 'incomingCreditNote'
					| 'incomingInvoice'
					| 'invoice'
					| 'meeting'
					| 'nextgenProject'
					| 'product'
					| 'project'
					| 'quotation'
					| 'receipt'
					| 'subscription';
			};
		};
		page?: {
			size?: number;
			number?: number;
		};
	};
	'notes.update': {
		id: string;
		content?: string;
	};
	'orders.get': {
		id: string;
		/** Comma-separated list of optional includes */
		includes?: string;
	};
	'orders.list': {
		filter?: {
			ids?: Array<string>;
		};
		page?: {
			size?: number;
			number?: number;
		};
		/** Comma-separated list of optional includes */
		includes?: string;
	};
	'paymentMethods.list': {
		filter?: {
			ids?: Array<string>;
			/** Filters on status */
			status?: Array<'active' | 'archived'>;
		};
		page?: {
			size?: number;
			number?: number;
		};
	};
	'paymentTerms.list': Record<string, never>;
	'plannableItems.get': {
		id?: string;
		source?: {
			id?: string;
			type?: string;
		} & {
			type?: string;
		};
	};
	'plannableItems.list': {
		filter?: {
			ids?: Array<string>;
			types?: Array<
				| 'closingDay'
				| 'dayOffType'
				| 'meeting'
				| 'task'
				| 'call'
				| 'externalEvent'
			>;
			term?: string;
			start_date?: string;
			end_date?: string;
			project_ids?: Array<string>;
			/** To fetch unassigned plannable items, provide `null` instead of the type/id object */
			assignees?: Array<
				{
					type?: string;
					id?: string;
				} & {
					type: 'team' | 'user';
				}
			>;
			work_type_ids?: Array<string>;
			completion_statuses?: Array<'to_do' | 'done'>;
			planned_time_statuses?: Array<
				'unplanned' | 'partially_planned' | 'fully_planned' | 'overbooked'
			>;
		};
		page?: {
			size?: number;
			number?: number;
		};
		sort?: Array<
			{
				field: string;
				order?: 'asc' | 'desc';
			} & {
				field?: 'id' | 'end_date' | 'total_duration';
				order?: TeamleaderJsonValue;
			}
		>;
	};
	'priceLists.list': {
		filter?: {
			ids?: Array<string>;
		};
	};
	'productCategories.list': {
		filter?: {
			/** The ID of the department you wish to filter on. */
			department_id?: string;
		};
	};
	'products.create': {
		name?: string;
		code?: string;
		/** The description of the product in Markdown */
		description?: string;
		purchase_price?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		} | null;
		selling_price?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		} | null;
		unit_of_measure_id?: string | null;
		price_list_prices?: Array<{
			price_list_id: string;
			price: {
				amount: number;
				currency: string;
			};
		}>;
		stock?: {
			amount?: number | null;
		} & TeamleaderJsonValue;
		configuration?: {
			/** Only available when stock management feature is enabled */
			stock_threshold?: {
				/** Cannot be negative */
				minimum: number;
				action: 'notify';
			} | null;
		} | null;
		department_id?: string;
		/** These are ledger accounts */
		product_category_id?: string;
		tax_rate_id?: string;
		custom_fields?: Array<{
			id?: string;
			value?:
				| string
				| number
				| Array<string>
				| boolean
				| ({
						id?: string;
						type?: string;
				  } & {
						type?: 'company' | 'contact' | 'product' | 'user';
				  });
		}>;
	};
	'products.delete': {
		id: string;
	};
	'products.get': {
		id: string;
		/** Comma-separated list of optional includes */
		includes?: string;
	};
	'products.list': {
		filter?: {
			ids?: Array<string>;
			/** Will filter on the name or the code. */
			term?: string;
			updated_since?: string;
		};
		page?: {
			size?: number;
			number?: number;
		};
	};
	'products.update': {
		id: string;
		name?: string | null;
		code?: string | null;
		purchase_price?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		} | null;
		description?: string | null;
		selling_price?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		} | null;
		unit_of_measure_id?: string | null;
		price_list_prices?: Array<{
			price_list_id: string;
			price: {
				amount: number;
				currency: string;
			};
		}>;
		stock?: {
			amount?: number | null;
		} & TeamleaderJsonValue;
		configuration?: {
			/** Only available when stock management feature is enabled */
			stock_threshold?: {
				/** Cannot be negative */
				minimum: number;
				action: 'notify';
			} | null;
		} | null;
		department_id?: string;
		/** These are ledger accounts */
		product_category_id?: string;
		tax_rate_id?: string;
		custom_fields?: Array<{
			id?: string;
			value?:
				| string
				| number
				| Array<string>
				| boolean
				| ({
						id?: string;
						type?: string;
				  } & {
						type?: 'company' | 'contact' | 'product' | 'user';
				  });
		}>;
	};
	'projectExternalParties.addToProject': {
		project_id: string;
		customer: {
			type: 'contact' | 'company';
			id: string;
		};
		function?: string;
		sub_function?: string;
	};
	'projectExternalParties.delete': {
		id: string;
	};
	'projectExternalParties.update': {
		id: string;
		customer?: {
			type: 'contact' | 'company';
			id: string;
		};
		function?: string | null;
		sub_function?: string | null;
	};
	'projectGroups.assign': {
		id: string;
		assignee: {
			type?: string;
			id?: string;
		} & {
			type: 'team' | 'user';
		};
	};
	'projectGroups.create': {
		project_id: string;
		title: string;
		description?: string;
		color?:
			| '#00B2B2'
			| '#008A8C'
			| '#992600'
			| '#ED9E00'
			| '#D157D3'
			| '#A400B2'
			| '#0071F2'
			| '#004DA6'
			| '#64788F'
			| '#C0C0C4'
			| '#82828C'
			| ('#1A1C20' & TeamleaderJsonValue);
		billing_method?:
			| 'time_and_materials'
			| 'fixed_price'
			| 'parent_fixed_price'
			| 'non_billable';
		/** Only allowed if the billing_method is fixed_price, or the group is already fixed_price. */
		fixed_price?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		} | null;
		/** Also known as "budget". Value set by user to compare with price. Only allowed if the billing_method is time_and_materials, or the group is already time_and_materials. */
		external_budget?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		} | null;
		/** Also known as "cost budget". Value set by user to compare with cost. */
		internal_budget?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		} | null;
		start_date?: string;
		end_date?: string;
		assignees?: Array<
			{
				type?: string;
				id?: string;
			} & {
				type: 'team' | 'user';
			}
		>;
	};
	'projectGroups.delete': {
		id: string;
		delete_strategy:
			| 'ungroup_tasks_and_materials'
			| 'delete_tasks_and_materials'
			| 'delete_tasks_materials_and_unbilled_timetrackings';
	};
	'projectGroups.duplicate': {
		/** The id of the group that is being duplicated */
		origin_id: string;
	};
	'projectGroups.get': {
		id: string;
	};
	'projectGroups.list': {
		filter?: {
			ids?: Array<string>;
			project_id?: string;
		};
		page?: {
			size?: number;
			number?: number;
		};
	};
	'projectGroups.unassign': {
		id: string;
		assignee: {
			type?: string;
			id?: string;
		} & {
			type: 'team' | 'user';
		};
	};
	'projectGroups.update': {
		id: string;
		title?: string;
		/** If `null`, the description is cleared. */
		description?: string | null;
		color?:
			| '#00B2B2'
			| '#008A8C'
			| '#992600'
			| '#ED9E00'
			| '#D157D3'
			| '#A400B2'
			| '#0071F2'
			| '#004DA6'
			| '#64788F'
			| '#C0C0C4'
			| '#82828C'
			| ('#1A1C20' & TeamleaderJsonValue);
		billing_method?: {
			value: string;
			update_strategy: 'none' | 'cascade';
		} & {
			value?:
				| 'time_and_materials'
				| 'fixed_price'
				| 'parent_fixed_price'
				| 'non_billable';
		};
		/** Only allowed if the billing_method is fixed_price, or the group is already fixed_price. */
		fixed_price?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		} | null;
		/** Also known as "budget". Value set by user to compare with price. Only allowed if the billing_method is time_and_materials, or the group is already time_and_materials. */
		external_budget?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		} | null;
		/** "cost budget". Value set by user to compare with cost. */
		internal_budget?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		} | null;
		start_date?: string | null;
		end_date?: string | null;
	};
	'projectLines.addToGroup': {
		/** The ID of the task or material. May not be a group. */
		line_id: string;
		group_id: string;
	};
	'projectLines.list': {
		project_id: string;
		filter?: {
			types?: Array<'nextgenTask' | 'nextgenMaterial' | 'nextgenProjectGroup'>;
			/** To fetch unassigned lines, provide `null` instead of the type/id object */
			assignees?: Array<
				{
					type?: string;
					id?: string;
				} & {
					type: 'team' | 'user';
				}
			>;
		};
	};
	'projectLines.removeFromGroup': {
		/** The ID of the task or material. May not be a group. */
		line_id: string;
	};
	'projectMaterials.assign': {
		id: string;
		assignee: {
			type?: string;
			id?: string;
		} & {
			type: 'team' | 'user';
		};
	};
	'projectMaterials.create': {
		project_id: string;
		title: string;
		/** If omitted the material is not added to a group. */
		group_id?: string;
		/** If `after_id` is null, material is placed on top of the project/group. If `after_id` is not provided, material is placed at the bottom of the project/group. */
		after_id?: string | null;
		description?: string;
		/** `parent_fixed_price` is only valid if the parent is fixed price. */
		billing_method?:
			| 'fixed_price'
			| 'unit_price'
			| 'non_billable'
			| 'parent_fixed_price';
		quantity?: number;
		quantity_estimated?: number;
		unit_price?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		} | null;
		unit_cost?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		} | null;
		unit_id?: string;
		fixed_price?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		} | null;
		external_budget?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		} | null;
		internal_budget?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		} | null;
		start_date?: string;
		end_date?: string;
		product_id?: string;
		assignees?: Array<
			{
				type?: string;
				id?: string;
			} & {
				type: 'team' | 'user';
			}
		>;
	};
	'projectMaterials.delete': {
		id: string;
	};
	'projectMaterials.duplicate': {
		/** The id of the material that is being duplicated */
		origin_id: string;
	};
	'projectMaterials.get': {
		id: string;
	};
	'projectMaterials.list': {
		filter?: {
			ids?: Array<string>;
		};
		page?: {
			size?: number;
			number?: number;
		};
	};
	'projectMaterials.unassign': {
		id: string;
		assignee: {
			type?: string;
			id?: string;
		} & {
			type: 'team' | 'user';
		};
	};
	'projectMaterials.update': {
		id: string;
		title?: string;
		description?: string | null;
		status?: 'to_do' | 'in_progress' | 'on_hold' | 'done';
		/** `parent_fixed_price` is only valid if the parent is fixed price. */
		billing_method?:
			| 'fixed_price'
			| 'unit_price'
			| 'non_billable'
			| 'parent_fixed_price';
		quantity?: number | null;
		quantity_estimated?: number | null;
		unit_price?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		} | null;
		unit_cost?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		} | null;
		unit_id?: string | null;
		fixed_price?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		} | null;
		external_budget?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		} | null;
		internal_budget?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		} | null;
		start_date?: string | null;
		end_date?: string | null;
		product_id?: string | null;
	};
	'projectTasks.assign': {
		id: string;
		assignee: {
			type?: string;
			id?: string;
		} & {
			type: 'team' | 'user';
		};
	};
	'projectTasks.create': {
		project_id: string;
		title: string;
		/** If omitted the task is not added to a group. */
		group_id?: string;
		/** Cannot be null if `billing_method` is `task_type_rate`. */
		work_type_id?: string;
		/** DEPRECATED - Use `work_type_id` instead. */
		task_type_id?: string;
		description?: string;
		billing_method?:
			| 'user_rate'
			| 'work_type_rate'
			| 'custom_rate'
			| 'fixed_price'
			| 'parent_fixed_price'
			| 'non_billable';
		fixed_price?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		} | null;
		external_budget?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		} | null;
		internal_budget?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		} | null;
		custom_rate?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		} | null;
		start_date?: string;
		end_date?: string;
		time_estimated?: {
			value?: number;
			unit?: string;
		} & {
			value: number;
			unit: 'hours' | 'minutes' | 'seconds';
		};
		assignees?: Array<
			{
				type?: string;
				id?: string;
			} & {
				type: 'team' | 'user';
			}
		>;
	};
	'projectTasks.delete': {
		id: string;
		delete_strategy: 'unlink_time_tracking' | 'delete_time_tracking';
	};
	'projectTasks.duplicate': {
		/** The id of the task that is being duplicated */
		origin_id: string;
	};
	'projectTasks.get': {
		id: string;
	};
	'projectTasks.list': {
		filter?: {
			ids?: Array<string>;
		};
		page?: {
			size?: number;
			number?: number;
		};
	};
	'projectTasks.unassign': {
		id: string;
		assignee: {
			type?: string;
			id?: string;
		} & {
			type: 'team' | 'user';
		};
	};
	'projectTasks.update': {
		id: string;
		/** Cannot be null if `billing_method` is `work_type_rate`. */
		work_type_id?: string | null;
		/** DEPRECATED - Use `work_type_id` instead. */
		task_type_id?: string | null;
		status?: 'to_do' | 'in_progress' | 'on_hold' | 'done';
		title?: string;
		description?: string | null;
		billing_method?:
			| 'user_rate'
			| 'work_type_rate'
			| 'custom_rate'
			| 'fixed_price'
			| 'parent_fixed_price'
			| 'non_billable';
		fixed_price?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		} | null;
		external_budget?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		} | null;
		internal_budget?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		} | null;
		custom_rate?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		} | null;
		start_date?: string | null;
		end_date?: string | null;
		time_estimated?:
			| ({
					value?: number;
					unit?: string;
			  } & {
					value: number;
					unit: 'hours' | 'minutes' | 'seconds';
			  })
			| null;
	};
	'projects.addCustomer': {
		id: string;
		customer: {
			type: 'contact' | 'company';
			id: string;
		};
	};
	'projects.addDeal': {
		id: string;
		deal_id: string;
	};
	'projects.addOwner': {
		id: string;
		user_id: string;
	};
	'projects.addQuotation': {
		id: string;
		quotation_id: string;
	};
	'projects.assign': {
		id: string;
		assignee: {
			type?: string;
			id?: string;
		} & {
			type: 'team' | 'user';
		};
	};
	'projects.close': {
		id: string;
		closing_strategy: 'mark_tasks_and_materials_as_done' | 'none';
	};
	'projects.create': {
		title: string;
		description?: string;
		/** The creator is automatically added as an owner, these are additional owners to be added */
		owner_ids?: Array<string>;
		time_budget?: {
			value?: number;
			unit?: string;
		} & {
			unit: 'hours' | 'minutes' | 'seconds';
		};
		billing_method?: 'time_and_materials' | 'fixed_price' | 'non_billable';
		/** Also known as "budget". Value set by user to compare with price. Must be higher than or equal to zero, and lower than 100000000000 (100 billion). Only allowed for time_and_materials billing method. Currently only EUR is supported. */
		external_budget?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		} | null;
		/** Also known as "cost budget". Value set by user to compare with cost. Must be higher than or equal to zero, and lower than 100000000000 (100 billion). */
		internal_budget?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		} | null;
		fixed_price?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		} | null;
		/** Should not be after end_date if provided */
		start_date?: string;
		/** Should not be before start_date if provided */
		end_date?: string;
		purchase_order_number?: string;
		company_entity_id?: string;
		color?:
			| '#00B2B2'
			| '#008A8C'
			| '#992600'
			| '#ED9E00'
			| '#D157D3'
			| '#A400B2'
			| '#0071F2'
			| '#004DA6'
			| '#64788F'
			| '#C0C0C4'
			| '#82828C'
			| ('#1A1C20' & TeamleaderJsonValue);
		customers?: Array<{
			type: 'contact' | 'company';
			id: string;
		}>;
		assignees?: Array<
			{
				type?: string;
				id?: string;
			} & {
				type: 'team' | 'user';
			}
		>;
		deal_ids?: Array<string>;
		quotation_ids?: Array<string>;
		initial_time_tracked?: {
			value?: number;
			unit?: string;
		} & {
			unit: 'hours' | 'minutes' | 'seconds';
		};
		/** Must be higher than or equal to zero, and lower than 100000000000 (100 billion). */
		initial_price?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		};
		/** Must be higher than or equal to zero, and lower than 100000000000 (100 billion). */
		initial_cost?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		};
		/** Must be higher than or equal to zero, and lower than 100000000000 (100 billion). */
		initial_amount_billed?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		};
		/** Must be higher than or equal to zero, and lower than 100000000000 (100 billion). */
		initial_amount_paid?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		};
		/** Auto-increment custom fields are not supported on projects. */
		custom_fields?: Array<{
			id?: string;
			value?:
				| string
				| number
				| Array<string>
				| boolean
				| ({
						id?: string;
						type?: string;
				  } & {
						type?: 'company' | 'contact' | 'product' | 'user';
				  });
		}>;
	};
	'projects.delete': {
		id: string;
		delete_strategy:
			| 'unlink_tasks_and_time_trackings'
			| 'delete_tasks_and_time_trackings'
			| 'delete_tasks_unlink_time_trackings';
	};
	'projects.duplicate': {
		id: string;
		title: string;
	};
	'projects.get': {
		id: string;
		/** Comma-separated list of optional includes */
		includes?: string;
	};
	'projects.list': {
		filter?: {
			ids?: Array<string>;
			status?:
				| 'open'
				| 'planned'
				| 'running'
				| 'overdue'
				| 'over_budget'
				| 'closed';
			quotation_ids?: Array<string>;
			deal_ids?: Array<string>;
			/** Filters on the project number, title, customer names, assignee names and owner names. Terms are split on spaces and all terms need to match. */
			term?: string;
			customers?: Array<{
				type: 'contact' | 'company';
				id: string;
			}>;
			/** Filters on the names of the project's customers */
			customer_name?: {
				operator: 'contains' | 'does_not_contain';
				/** Matched case-insensitively. `does_not_contain` also returns projects without customers. */
				value: string;
			};
			/** Filters on the names of the project's external parties */
			external_party_name?: {
				operator: 'contains' | 'does_not_contain';
				/** Matched case-insensitively. `does_not_contain` also returns projects without external parties. */
				value: string;
			};
			/** Filters by creation date */
			created_at?: {
				operator: 'between' | 'equals' | 'before' | 'after';
				/** Required if operator is `equals`, `before`, or `after` */
				value?: string;
				/** Required if operator is `between` */
				start?: string;
				/** Required if operator is `between` */
				end?: string;
			};
			/** Filters by last update date */
			updated_at?: {
				operator: 'between' | 'equals' | 'before' | 'after';
				/** Required if operator is `equals`, `before`, or `after` */
				value?: string;
				/** Required if operator is `between` */
				start?: string;
				/** Required if operator is `between` */
				end?: string;
			};
		};
		page?: {
			size?: number;
			number?: number;
		};
		/** Sorting on `cost` or `margin` is only available to administrators and users with the "Costs on projects" permission */
		sort?: Array<
			{
				field: string;
				order?: 'asc' | 'desc';
			} & {
				field?:
					| 'amount_billed'
					| 'amount_paid'
					| 'amount_unbilled'
					| 'cost'
					| 'created_at'
					| 'customer'
					| 'end_date'
					| 'external_budget_spent'
					| 'external_budget'
					| 'internal_budget'
					| 'margin'
					| 'price'
					| 'project_key'
					| 'start_date'
					| 'status'
					| 'time_budget'
					| 'time_estimated'
					| 'time_tracked'
					| 'title'
					| 'updated_at';
				order?: TeamleaderJsonValue;
			}
		>;
		/** Comma-separated list of optional includes */
		includes?: string;
	};
	'projects.removeCustomer': {
		id: string;
		customer: {
			type: 'contact' | 'company';
			id: string;
		};
	};
	'projects.removeDeal': {
		id: string;
		deal_id: string;
	};
	'projects.removeOwner': {
		id: string;
		user_id: string;
	};
	'projects.removeQuotation': {
		id: string;
		quotation_id: string;
	};
	'projects.reopen': {
		id: string;
	};
	'projects.unassign': {
		id: string;
		assignee: {
			type?: string;
			id?: string;
		} & {
			type: 'team' | 'user';
		};
	};
	'projects.update': {
		id: string;
		title?: string;
		description?: string | null;
		time_budget?:
			| ({
					value?: number;
					unit?: string;
			  } & {
					unit: 'hours' | 'minutes' | 'seconds';
			  })
			| null;
		billing_method?: {
			value: string;
			update_strategy: 'none' | 'cascade';
		} & {
			value?: 'time_and_materials' | 'fixed_price' | 'non_billable';
		};
		external_budget?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		} | null;
		internal_budget?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		} | null;
		fixed_price?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		} | null;
		/** Should not be after end_date if provided */
		start_date?: string | null;
		/** Should not be before start_date if provided */
		end_date?: string | null;
		purchase_order_number?: string | null;
		company_entity_id?: string | null;
		color?:
			| '#00B2B2'
			| '#008A8C'
			| '#992600'
			| '#ED9E00'
			| '#D157D3'
			| '#A400B2'
			| '#0071F2'
			| '#004DA6'
			| '#64788F'
			| '#C0C0C4'
			| '#82828C'
			| ('#1A1C20' & TeamleaderJsonValue);
		initial_time_tracked?:
			| ({
					value?: number;
					unit?: string;
			  } & {
					unit: 'hours' | 'minutes' | 'seconds';
			  })
			| null;
		/** Must be higher than or equal to zero, and lower than 100000000000 (100 billion). */
		initial_price?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		} | null;
		/** Must be higher than or equal to zero, and lower than 100000000000 (100 billion). */
		initial_cost?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		} | null;
		/** Must be higher than or equal to zero, and lower than 100000000000 (100 billion). */
		initial_amount_billed?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		} | null;
		/** Must be higher than or equal to zero, and lower than 100000000000 (100 billion). */
		initial_amount_paid?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		} | null;
		/** Auto-increment custom fields are not supported on projects. */
		custom_fields?: Array<{
			id?: string;
			value?:
				| string
				| number
				| Array<string>
				| boolean
				| ({
						id?: string;
						type?: string;
				  } & {
						type?: 'company' | 'contact' | 'product' | 'user';
				  });
		}>;
	};
	'quotations.accept': {
		id: string;
	};
	'quotations.create': {
		deal_id: string;
		currency?: {
			code:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
			exchange_rate: number;
		};
		/** A quotation needs `grouped_lines` and/or `text` to be valid */
		grouped_lines?: Array<{
			section?: {
				title: string;
			};
			line_items: Array<
				{
					quantity: number;
					description: string;
					/** Uses Markdown formatting */
					extended_description?: string | null;
					unit_of_measure_id?: string | null;
					unit_price?: {
						amount: number;
						tax: 'excluding';
					};
					tax_rate_id: string;
					discount?: {
						value?: number;
						/** Values between 0 and 100 */
						type?: 'percentage';
					} & Record<string, TeamleaderJsonValue>;
					product_id?: string;
				} & {
					extended_description?: string;
					/** This is purely informational and does not affect the quotation besides adding a reference to the product */
					product_id?: string;
					purchase_price?: {
						amount: number;
						currency:
							| 'BAM'
							| 'CAD'
							| 'CHF'
							| 'CLP'
							| 'CNY'
							| 'COP'
							| 'CZK'
							| 'DKK'
							| 'EUR'
							| 'GBP'
							| 'INR'
							| 'ISK'
							| 'JPY'
							| 'MAD'
							| 'MXN'
							| 'NOK'
							| 'PEN'
							| 'PLN'
							| 'RON'
							| 'SEK'
							| 'TRY'
							| 'USD'
							| 'ZAR';
					} | null;
					periodicity?:
						| (
								| {
										unit: 'week';
										period: 1 | 2;
								  }
								| {
										unit: 'month';
										period: 1 | 2 | 3 | 4 | 6;
								  }
								| {
										unit: 'year';
										period: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
								  }
						  )
						| null;
				}
			>;
		}>;
		discounts?: Array<{
			/** Values between 0 and 100 */
			type?: 'percentage';
			value?: number;
			description?: string;
		}>;
		/** Uses Markdown formatting. A quotation needs `grouped_lines` and/or `text` to be valid */
		text?: string;
		/** Between 1 and 80 characters. Only letters, digits and limited punctuation are accepted; characters such as `/`, `\`, `*`, `?`, `<`, `>` and `|` are rejected. If omitted, a name is generated based on the quotation number. */
		name?: string;
		document_template_id?: string;
		expiry?: {
			expires_after?: string;
			action_after_expiry?: 'lock' | 'none';
		} & {
			expires_after?: string | null;
		} & TeamleaderJsonValue;
	};
	'quotations.delete': {
		id: string;
	};
	'quotations.download': {
		id: string;
		format: 'pdf';
	};
	'quotations.get': {
		id: string;
	};
	'quotations.list': {
		filter?: {
			ids?: Array<string>;
		};
		page?: {
			size?: number;
			number?: number;
		};
	};
	'quotations.send': {
		/** list of quotation ids you wish to send. These quotations need to come from the same deal. */
		quotations: Array<string>;
		from?: {
			sender: {
				type: 'user' | 'department';
				id: string;
			};
			email_address: string;
		};
		recipients: {
			to: Array<{
				customer?: {
					type: 'contact' | 'company';
					id: string;
				} | null;
				email_address: string;
			}>;
			cc?: Array<{
				customer?: {
					type: 'contact' | 'company';
					id: string;
				} | null;
				email_address: string;
			}>;
			bcc?: Array<{
				customer?: {
					type: 'contact' | 'company';
					id: string;
				} | null;
				email_address: string;
			}>;
		};
		subject: string;
		/** the shortcode '#LINK' will be replaced with the cloudsign url */
		content: string;
		/** an array of file ids */
		attachments?: Array<string>;
		language:
			| 'en'
			| 'nl'
			| 'fr'
			| 'ch'
			| 'jp'
			| 'de'
			| 'es'
			| 'pt'
			| 'it'
			| 'gr'
			| 'tr'
			| 'cs'
			| 'so'
			| 'sk'
			| 'ru'
			| 'ko'
			| 'ir'
			| 'iq'
			| 'hu'
			| 'gh'
			| 'bg'
			| 'bs'
			| 'br'
			| 'ar'
			| 'ag'
			| 'al'
			| 'af'
			| 'ro'
			| 'pl'
			| 'ca'
			| 'da'
			| 'uk'
			| 'no'
			| 'fi'
			| 'sv';
	};
	'quotations.update': {
		id: string;
		currency?: {
			code:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
			exchange_rate: number;
		};
		/** A quotation needs `grouped_lines` and/or `text` to be valid */
		grouped_lines?: Array<{
			section?: {
				title: string;
			};
			line_items: Array<
				{
					quantity: number;
					description: string;
					/** Uses Markdown formatting */
					extended_description?: string | null;
					unit_of_measure_id?: string | null;
					unit_price?: {
						amount: number;
						tax: 'excluding';
					};
					tax_rate_id: string;
					discount?: {
						value?: number;
						/** Values between 0 and 100 */
						type?: 'percentage';
					} & Record<string, TeamleaderJsonValue>;
					product_id?: string;
				} & {
					extended_description?: string;
					/** This is purely informational and does not affect the quotation besides adding a reference to the product */
					product_id?: string;
					purchase_price?: {
						amount: number;
						currency:
							| 'BAM'
							| 'CAD'
							| 'CHF'
							| 'CLP'
							| 'CNY'
							| 'COP'
							| 'CZK'
							| 'DKK'
							| 'EUR'
							| 'GBP'
							| 'INR'
							| 'ISK'
							| 'JPY'
							| 'MAD'
							| 'MXN'
							| 'NOK'
							| 'PEN'
							| 'PLN'
							| 'RON'
							| 'SEK'
							| 'TRY'
							| 'USD'
							| 'ZAR';
					} | null;
					periodicity?:
						| (
								| {
										unit: 'week';
										period: 1 | 2;
								  }
								| {
										unit: 'month';
										period: 1 | 2 | 3 | 4 | 6;
								  }
								| {
										unit: 'year';
										period: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
								  }
						  )
						| null;
				}
			>;
		}>;
		discounts?: Array<{
			/** Values between 0 and 100 */
			type?: 'percentage';
			value?: number;
			description?: string;
		}>;
		/** Uses Markdown formatting. A quotation needs `grouped_lines` and/or `text` to be valid */
		text?: string | null;
		/** Between 1 and 80 characters. Only letters, digits and limited punctuation are accepted; characters such as `/`, `\`, `*`, `?`, `<`, `>` and `|` are rejected. */
		name?: string;
		document_template_id?: string;
		expiry?: {
			expires_after?: string;
			action_after_expiry?: 'lock' | 'none';
		} & {
			expires_after?: string | null;
		} & TeamleaderJsonValue;
	};
	'receipts.approve': {
		id: string;
	};
	'receipts.create': {
		title: string;
		supplier_id?: string | null;
		document_number?: string | null;
		receipt_date?: string | null;
		currency: {
			code:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| ('ZAR' & TeamleaderJsonValue);
		};
		total?: {
			tax_inclusive?: {
				amount: number;
			} | null;
		};
		/** Default company entity will be used if not provided */
		company_entity_id?: string;
		file_id?: string | null;
	};
	'receipts.delete': {
		id: string;
	};
	'receipts.get': {
		id: string;
	};
	'receipts.listPayments': {
		id: string;
	};
	'receipts.markAsPendingReview': {
		id: string;
	};
	'receipts.refuse': {
		id: string;
	};
	'receipts.registerPayment': {
		id: string;
		payment: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		};
		paid_at: string;
		payment_method_id?: string | null;
		remark?: string | null;
	};
	'receipts.removePayment': {
		id: string;
		payment_id: string;
	};
	'receipts.sendToBookkeeping': {
		id: string;
	};
	'receipts.update': {
		id: string;
		title?: string;
		supplier_id?: string | null;
		document_number?: string | null;
		receipt_date?: string | null;
		currency?: {
			code:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| ('ZAR' & TeamleaderJsonValue);
		};
		total?: {
			tax_inclusive?: {
				amount: number;
			} | null;
		};
		company_entity_id?: string;
		file_id?: string | null;
	};
	'receipts.updatePayment': {
		id: string;
		payment_id: string;
		payment?: {
			amount: number;
			currency:
				| 'BAM'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EUR'
				| 'GBP'
				| 'INR'
				| 'ISK'
				| 'JPY'
				| 'MAD'
				| 'MXN'
				| 'NOK'
				| 'PEN'
				| 'PLN'
				| 'RON'
				| 'SEK'
				| 'TRY'
				| 'USD'
				| 'ZAR';
		};
		paid_at?: string;
		payment_method_id?: string | null;
		remark?: string | null;
	};
	'reservations.create': {
		plannable_item_id: string;
		date: string;
		duration: {
			unit?: 'minutes';
			value?: number;
		};
		assignee: {
			type?: string;
			id?: string;
		} & {
			type: 'team' | 'user';
		};
	};
	'reservations.delete': {
		id: string;
	};
	'reservations.list': {
		filter?: {
			plannable_item_ids?: Array<string>;
			project_ids?: Array<string>;
			work_type_ids?: Array<string>;
			start_date?: string;
			end_date?: string;
			/** To fetch unassigned reservations, provide `null` instead of the type/id object */
			assignees?: Array<
				{
					type?: string;
					id?: string;
				} & {
					type: 'team' | 'user';
				}
			>;
			sources?: Array<
				{
					id?: string;
					type?: string;
				} & {
					type?:
						| 'call'
						| 'closingDay'
						| 'dayOffType'
						| 'externalEvent'
						| 'meeting'
						| 'task';
				}
			>;
			source_types?: Array<
				| 'call'
				| 'closingDay'
				| 'dayOffType'
				| 'externalEvent'
				| 'meeting'
				| 'task'
			>;
			term?: string;
		};
		page?: {
			size?: number;
			number?: number;
		};
	};
	'reservations.update': {
		id: string;
		date?: string;
		duration?: {
			unit?: 'minutes';
			value?: number;
		};
		assignee?: {
			type?: string;
			id?: string;
		} & {
			type: 'team' | 'user';
		};
	};
	'subscriptions.create': {
		invoicee: {
			customer: {
				type: 'contact' | 'company';
				id: string;
			};
			for_attention_of?:
				| {
						name: string;
				  }
				| {
						contact_id: string;
				  };
		};
		department_id: string;
		starts_on: string;
		billing_cycle: {
			periodicity?:
				| {
						unit: 'week';
						period: 1 | 2;
				  }
				| {
						unit: 'month';
						period: 1 | 2 | 3 | 4 | 6;
				  }
				| {
						unit: 'year';
						period: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
				  };
			days_in_advance?: 0 | 7 | 14 | 21 | 28;
		} & TeamleaderJsonValue;
		title: string;
		grouped_lines: Array<{
			section?: {
				title?: string;
			};
			line_items: Array<
				{
					quantity: number;
					description: string;
					/** Uses Markdown formatting */
					extended_description?: string | null;
					unit_of_measure_id?: string | null;
					unit_price?: {
						amount: number;
						tax: 'excluding';
					};
					tax_rate_id: string;
					discount?: {
						value?: number;
						/** Values between 0 and 100 */
						type?: 'percentage';
					} & Record<string, TeamleaderJsonValue>;
					product_id?: string;
				} & {
					withholding_tax_rate_id?: string;
					/** These are ledger accounts */
					product_category_id?: string;
				}
			>;
		}>;
		ends_on?: string | null;
		deal_id?: string;
		project_id?: string;
		note?: string;
		invoice_content?:
			| 'goods'
			| 'services'
			| 'goods_and_services'
			| (null & TeamleaderJsonValue);
		payment_term: {
			type?: 'cash' | 'end_of_month' | 'after_invoice_date';
			/** Modifier "X" for the above statements. Not required when type is 'cash'. */
			days?: number;
		};
		invoice_generation:
			| {
					action: string;
					payment_method?: 'direct_debit';
			  }
			| {
					action: string;
					/** Only provided when action is "book_and_send". Method "email" is always required; when "peppol" is used, "email" acts as the fallback for when Peppol sending fails. */
					sending_methods: Array<{
						method: 'email' | 'peppol' | 'postal_service';
					}>;
					payment_method?: 'direct_debit';
			  };
		custom_fields?: Array<{
			id?: string;
			value?:
				| string
				| number
				| Array<string>
				| boolean
				| ({
						id?: string;
						type?: string;
				  } & {
						type?: 'company' | 'contact' | 'product' | 'user';
				  });
		}>;
		document_template_id?: string;
		purchase_order_number?: string | null;
		delivery_information?: {
			type: 'set_days_after_invoice_date';
			number_of_days_after_invoice_date: number;
		} | null;
	};
	'subscriptions.deactivate': {
		id: string;
	};
	'subscriptions.get': {
		id: string;
	};
	'subscriptions.list': {
		filter?: {
			ids?: Array<string>;
			/** Find subscriptions that generated the given invoice */
			invoice_id?: string;
			/** Filter on subscriptions created from a deal */
			deal_id?: string;
			/** Filter on subscriptions of a specific department (company entity) */
			department_id?: string;
			customer?: {
				type: 'contact' | 'company';
				id: string;
			};
			/** Filters on status: * `active` - Filters on active subscriptions * `deactivated` - Filters on deactivated subscriptions */
			status?: Array<'active' | 'deactivated'>;
		};
		page?: {
			size?: number;
			number?: number;
		};
		sort?: Array<
			{
				field: string;
				order?: 'asc' | 'desc';
			} & {
				field?: 'title' | 'created_at' | 'status';
			}
		>;
	};
	'subscriptions.update': {
		id: string;
		/** Can only be provided if no invoices have been created yet. */
		starts_on?: string;
		billing_cycle?: {
			periodicity?:
				| {
						unit: 'week';
						period: 1 | 2;
				  }
				| {
						unit: 'month';
						period: 1 | 2 | 3 | 4 | 6;
				  }
				| {
						unit: 'year';
						period: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
				  };
			days_in_advance?: 0 | 7 | 14 | 21 | 28;
		} & Record<string, TeamleaderJsonValue> &
			TeamleaderJsonValue;
		ends_on?: string | null;
		title?: string;
		invoicee?: {
			customer: {
				type: 'contact' | 'company';
				id: string;
			};
			for_attention_of?:
				| {
						name: string;
				  }
				| {
						contact_id: string;
				  };
		};
		department_id?: string;
		payment_term?: {
			type?: 'cash' | 'end_of_month' | 'after_invoice_date';
			/** Modifier "X" for the above statements. Not required when type is 'cash'. */
			days?: number;
		} | null;
		project_id?: string | null;
		deal_id?: string | null;
		note?: string | null;
		invoice_content?:
			| 'goods'
			| 'services'
			| 'goods_and_services'
			| (null & TeamleaderJsonValue);
		grouped_lines?: Array<{
			section?: {
				title?: string;
			};
			line_items: Array<
				{
					quantity: number;
					description: string;
					/** Uses Markdown formatting */
					extended_description?: string | null;
					unit_of_measure_id?: string | null;
					unit_price?: {
						amount: number;
						tax: 'excluding';
					};
					tax_rate_id: string;
					discount?: {
						value?: number;
						/** Values between 0 and 100 */
						type?: 'percentage';
					} & Record<string, TeamleaderJsonValue>;
					product_id?: string;
				} & {
					withholding_tax_rate_id?: string;
					/** These are ledger accounts */
					product_category_id?: string;
				}
			>;
		}>;
		invoice_generation?:
			| {
					action: string;
					payment_method?: 'direct_debit';
			  }
			| {
					action: string;
					/** Only provided when action is "book_and_send". Method "email" is always required; when "peppol" is used, "email" acts as the fallback for when Peppol sending fails. */
					sending_methods: Array<{
						method: 'email' | 'peppol' | 'postal_service';
					}>;
					payment_method?: 'direct_debit' | null;
			  };
		custom_fields?: Array<{
			id?: string;
			value?:
				| string
				| number
				| Array<string>
				| boolean
				| ({
						id?: string;
						type?: string;
				  } & {
						type?: 'company' | 'contact' | 'product' | 'user';
				  });
		}>;
		document_template_id?: string;
		purchase_order_number?: string | null;
		delivery_information?: {
			type: 'set_days_after_invoice_date';
			number_of_days_after_invoice_date: number;
		} | null;
	};
	'tags.list': {
		page?: {
			size?: number;
			number?: number;
		};
		sort?: Array<
			{
				field: string;
				order?: 'asc' | 'desc';
			} & {
				field?: 'tag';
				order?: 'asc';
			}
		>;
	};
	'tasks.complete': {
		id: string;
	};
	'tasks.create': {
		title: string;
		description?: string;
		due_on: string;
		work_type_id: string;
		/** Only available for users that have access to the old projects module */
		milestone_id?: string;
		/** Only available for users that have access to the new projects module */
		project_id?: string;
		deal_id?: string;
		ticket_id?: string;
		estimated_duration?: {
			unit?: 'min';
			value?: number;
		};
		/** Use null if the task is unassigned */
		assignee?:
			| ({
					type?: string;
					id?: string;
			  } & {
					type?: 'team' | 'user';
			  })
			| null;
		customer?: {
			type: 'contact' | 'company';
			id: string;
		};
		custom_fields?: Array<{
			id?: string;
			value?:
				| string
				| number
				| Array<string>
				| boolean
				| ({
						id?: string;
						type?: string;
				  } & {
						type?: 'company' | 'contact' | 'product' | 'user';
				  });
		}>;
	};
	'tasks.delete': {
		id: string;
	};
	'tasks.get': {
		id: string;
	};
	'tasks.list': {
		filter?: {
			/** Task ids or nextgen task ids. Passing a nextgen task id returns the task that is linked to that nextgen task. */
			ids?: Array<string>;
			/** Returns tasks that are assigned to this user or to a team to which this user belongs. When passing `null`, it returns tasks that are unassigned. */
			user_id?: string | null;
			milestone_id?: string;
			completed?: boolean;
			scheduled?: boolean;
			due_by?: string;
			due_from?: string;
			/** Searches for a term in the description. */
			term?: string;
			customer?: {
				type: 'contact' | 'company';
				id: string;
			};
		};
		page?: {
			size?: number;
			number?: number;
		};
		sort?: Array<
			{
				field: string;
				order?: 'asc' | 'desc';
			} & {
				field?: 'created_at' | 'due_on';
			}
		>;
	};
	'tasks.reopen': {
		id: string;
	};
	'tasks.schedule': {
		id: string;
		starts_at: string;
		ends_at: string;
		/** ID of the user in whose calendar the task is scheduled. Defaults to the authenticated user. Requires access to that user's calendar. This does not change the task's assignee. */
		assignee_id?: string;
	};
	'tasks.update': {
		id: string;
		title?: string;
		description?: string;
		due_on?: string;
		work_type_id?: string;
		/** Only available for users that have access to the old projects module */
		milestone_id?: string | null;
		/** Only available for users that have access to the new projects module */
		project_id?: string | null;
		deal_id?: string | null;
		ticket_id?: string | null;
		estimated_duration?: {
			unit?: 'min';
			value?: number;
		};
		/** Use null if the task is unassigned */
		assignee?:
			| ({
					type?: string;
					id?: string;
			  } & {
					type?: 'team' | 'user';
			  })
			| null;
		customer?: {
			type: 'contact' | 'company';
			id: string;
		};
		custom_fields?: Array<{
			id?: string;
			value?:
				| string
				| number
				| Array<string>
				| boolean
				| ({
						id?: string;
						type?: string;
				  } & {
						type?: 'company' | 'contact' | 'product' | 'user';
				  });
		}>;
	};
	'taxRates.list': {
		filter?: {
			/** The ID of the department you wish to filter on. */
			department_id?: string;
		};
		page?: {
			size?: number;
			number?: number;
		};
		sort?: Array<
			{
				field: string;
				order?: 'asc' | 'desc';
			} & {
				field?: 'department_id' | 'rate' | 'description';
				order?: 'asc' | 'desc';
			}
		>;
		/** Comma-separated list of optional includes */
		includes?: string;
	};
	'teams.list': {
		filter?: {
			ids?: Array<string>;
			/** Filters on name */
			term?: string;
			/** Filters on teams for which a user is team lead for */
			team_lead_id?: string;
		};
		sort?: Array<
			{
				field: string;
				order?: 'asc' | 'desc';
			} & {
				field?: 'name';
			}
		>;
	};
	'ticketStatus.list': {
		filter?: {
			ids?: Array<string>;
		};
	};
	'tickets.addInternalMessage': {
		id: string;
		/** Uses HTML formatting */
		body: string;
		ticket_status_id?: string;
		/** All files must have the ticket as a subject */
		attachments?: Array<string>;
	};
	'tickets.addReply': {
		id: string;
		/** Uses HTML formatting */
		body: string;
		ticket_status_id?: string;
		/** All files must have the ticket as a subject */
		attachments?: Array<string>;
	};
	'tickets.create': {
		subject: string;
		customer: {
			type: 'contact' | 'company';
			id: string;
		};
		ticket_status_id: string;
		assignee?: {
			type?: string;
			id?: string;
		} & {
			type: 'user';
		};
		custom_fields?: Array<{
			id?: string;
			value?:
				| string
				| number
				| Array<string>
				| boolean
				| ({
						id?: string;
						type?: string;
				  } & {
						type?: 'company' | 'contact' | 'product' | 'user';
				  });
		}>;
		/** Uses Markdown formatting */
		description?: string;
		participant?: {
			customer: {
				type: 'company';
				id: string;
			};
		};
		/** Create & send an initial autoreply according to configuration (default: automatic). */
		initial_reply?: 'automatic' | 'disabled';
		/** Links the ticket to a milestone. Only applicable to accounts using legacy projects. A ticket can be linked to either a `milestone_id` or a `project_id`, but not both. */
		milestone_id?: string;
		/** Links the ticket to a project. Only applicable to accounts using the new projects. A ticket can be linked to either a `milestone_id` or a `project_id`, but not both. */
		project_id?: string;
	};
	'tickets.get': {
		id: string;
	};
	'tickets.getMessage': {
		message_id?: string;
	};
	'tickets.importMessage': {
		id: string;
		/** Uses HTML formatting */
		body: string;
		sent_by: {
			type?: 'company' | 'contact' | 'user';
			id?: string;
		} & TeamleaderJsonValue;
		sent_at: string;
		/** All files must have the ticket as a subject */
		attachments?: Array<string>;
	};
	'tickets.list': {
		filter?: {
			ids?: Array<string>;
			relates_to?: {
				id?: string;
				type?: string;
			} & {
				type: 'contact' | 'company';
			};
			/** an array of project ids */
			project_ids?: Array<string>;
			/** Only lists tickets assigned to one of these users. Pass `null` as an entry to include tickets that are unassigned, e.g. `["f29abf48-337d-44b4-aad4-585f5277a456", null]`, or `[null]` for the unassigned ones only. */
			assignee_ids?: Array<string | null>;
			exclude?: {
				status_ids?: Array<string>;
			};
		};
		page?: {
			size?: number;
			number?: number;
		};
	};
	'tickets.listMessages': {
		id?: string;
		filter?: {
			type?: 'customer' | 'internal' | 'thirdParty';
			created_before?: string;
			created_after?: string;
		};
		page?: {
			size?: number;
			number?: number;
		};
	};
	'tickets.update': {
		id: string;
		subject?: string;
		/** Uses Markdown formatting */
		description?: string;
		ticket_status_id?: string;
		customer?: {
			type: 'contact' | 'company';
			id: string;
		};
		assignee?:
			| ({
					type?: string;
					id?: string;
			  } & {
					type: 'user';
			  })
			| null;
		participant?: {
			customer: {
				type: 'company';
				id: string;
			} | null;
		} | null;
		custom_fields?: Array<{
			id?: string;
			value?:
				| string
				| number
				| Array<string>
				| boolean
				| ({
						id?: string;
						type?: string;
				  } & {
						type?: 'company' | 'contact' | 'product' | 'user';
				  });
		}>;
		/** Links the ticket to a milestone. Only applicable to accounts using legacy projects. A ticket can be linked to either a `milestone_id` or a `project_id`, but not both. */
		milestone_id?: string | null;
		/** Links the ticket to a project. Only applicable to accounts using the new projects. A ticket can be linked to either a `milestone_id` or a `project_id`, but not both. */
		project_id?: string | null;
	};
	'timeTracking.create': {
		work_type_id?: string;
		description?: string;
		subject?: {
			id?: string;
			type?: string;
		} & {
			type:
				| 'company'
				| 'contact'
				| 'event'
				| 'milestone'
				| 'nextgenTask'
				| 'ticket'
				| 'todo';
		};
		invoiceable?: boolean;
		/** To add tracked time for a different user. */
		user_id?: string;
		started_at?: string;
		duration?: number;
		ended_at?: string;
		/** Only available if duration time tracking is enabled. */
		started_on?: string;
	};
	'timeTracking.delete': {
		id: string;
	};
	'timeTracking.get': {
		id: string;
		/** Comma-separated list of optional includes */
		includes?: string;
	};
	'timeTracking.list': {
		filter?: {
			ids?: Array<string>;
			user_id?: string;
			/** Start of the period for which to return time tracking. This includes time tracking that started on the date provided. */
			started_after?: string;
			/** End of the period for which to return time tracking. This includes time tracking that started on the date provided. */
			started_before?: string;
			/** Start of the period for which to return time tracking. This includes time tracking that ended at the date provided. */
			ended_after?: string;
			/** End of the period for which to return time tracking. This includes time tracking that ended at the date provided. */
			ended_before?: string;
			subject?: {
				id?: string;
				type?: string;
			} & {
				type: 'company' | 'contact' | 'event' | 'todo' | 'milestone' | 'ticket';
			};
			/** Include all tracked time with one of the provided subject types. For tracked time without a subject type, provide `null` */
			subject_types?: Array<
				'company' | 'contact' | 'event' | 'todo' | 'milestone' | 'ticket'
			>;
			relates_to?: {
				id?: string;
				type?: string;
			} & {
				type:
					| 'milestone'
					| 'project'
					| 'nextgenProject'
					| 'nextgenProjectGroup';
			};
		};
		sort?: Array<
			{
				field: string;
				order?: 'asc' | 'desc';
			} & {
				field?: 'starts_on';
			}
		>;
		page?: {
			size?: number;
			number?: number;
		};
		/** Comma-separated list of optional includes */
		includes?: string;
	};
	'timeTracking.resume': {
		id: string;
		/** If not provided, current time will be used */
		started_at?: string;
	};
	'timeTracking.update': {
		id: string;
		work_type_id?: string | null;
		/** In seconds */
		duration: number;
		description?: string | null;
		subject?:
			| ({
					id?: string;
					type?: string;
			  } & {
					type:
						| 'company'
						| 'contact'
						| 'event'
						| 'todo'
						| 'milestone'
						| 'ticket';
			  })
			| null;
		invoiceable?: boolean;
		started_at?: string;
		/** Only available if duration time tracking is enabled. */
		started_on?: string;
	};
	'timers.getCurrent': Record<string, never>;
	'timers.start': {
		work_type_id?: string;
		/** If not provided, current time will be used */
		started_at?: string;
		description?: string;
		subject?: {
			id?: string;
			type?: string;
		} & {
			type: 'company' | 'contact' | 'event' | 'todo' | 'milestone' | 'ticket';
		};
		invoiceable?: boolean;
	};
	'timers.stop': Record<string, never>;
	'timers.update': {
		work_type_id?: string | null;
		started_at?: string;
		description?: string | null;
		subject?:
			| ({
					id?: string;
					type?: string;
			  } & {
					type:
						| 'company'
						| 'contact'
						| 'event'
						| 'todo'
						| 'milestone'
						| 'ticket';
			  })
			| null;
		invoiceable?: boolean;
	};
	'unitsOfMeasure.list': Record<string, never>;
	'userAvailability.getDaily': {
		period: {
			start_date?: string;
			end_date?: string;
		} & TeamleaderJsonValue;
		filter?: {
			assignees?: Array<
				{
					type?: string;
					id?: string;
				} & {
					type: 'team' | 'user';
				}
			>;
		};
		page?: {
			size?: number;
			number?: number;
		};
	};
	'userAvailability.getTotal': {
		period: {
			start_date?: string;
			end_date?: string;
		} & TeamleaderJsonValue;
		filter?: {
			assignees?: Array<
				{
					type?: string;
					id?: string;
				} & {
					type: 'team' | 'user';
				}
			>;
		};
		page?: {
			size?: number;
			number?: number;
		};
	};
	'userSchedules.list': {
		filter: {
			/** The users for which to return working schedules. */
			user_ids: Array<string>;
			/** Start of the date range (inclusive) in `YYYY-MM-DD` format. */
			from: string;
			/** End of the date range (inclusive) in `YYYY-MM-DD` format. Must be on or after `from`, and the range may span at most 7 days. */
			until: string;
		};
		page?: {
			size?: number;
			number?: number;
		};
	};
	'users.get': {
		id: string;
		/** when used, the response will include `external_rate` */
		includes?: string;
	};
	'users.getMe': Record<string, never>;
	'users.list': {
		filter?: {
			ids?: Array<string>;
			/** Filters on first name, last name, email and function */
			term?: string;
			/** Filters on status: * `active` - Filters on active users * `deactivated` - Filters on deactivated users */
			status?: Array<'active' | 'deactivated'>;
		};
		sort?: Array<
			{
				field: string;
				order?: 'asc' | 'desc';
			} & {
				field?: 'first_name' | 'last_name' | 'email' | 'function';
			}
		>;
		page?: {
			size?: number;
			number?: number;
		};
	};
	'users.listDaysOff': {
		id: string;
		filter?: {
			/** Start of the period for which to return days off. */
			starts_after?: string;
			/** End of the period for which to return days off. */
			ends_before?: string;
		};
		page?: {
			size?: number;
			number?: number;
		};
	};
	'webhooks.list': Record<string, never>;
	'webhooks.register': {
		/** Your webhook URL */
		url: string;
		/** Array of event types that fire the webhook */
		types: Array<
			| 'account.deactivated'
			| 'account.deleted'
			| 'call.added'
			| 'call.completed'
			| 'call.deleted'
			| 'call.updated'
			| 'company.added'
			| 'company.deleted'
			| 'company.updated'
			| 'contact.added'
			| 'contact.deleted'
			| 'contact.linkedToCompany'
			| 'contact.unlinkedFromCompany'
			| 'contact.updatedLinkToCompany'
			| 'contact.updated'
			| 'creditNote.booked'
			| 'creditNote.deleted'
			| 'creditNote.peppolSubmissionFailed'
			| 'creditNote.peppolSubmissionSucceeded'
			| 'creditNote.sent'
			| 'creditNote.updated'
			| 'deal.created'
			| 'deal.deleted'
			| 'deal.lost'
			| 'deal.moved'
			| 'deal.updated'
			| 'deal.won'
			| 'incomingCreditNote.added'
			| 'incomingCreditNote.approved'
			| 'incomingCreditNote.bookkeepingSubmissionFailed'
			| 'incomingCreditNote.bookkeepingSubmissionSucceeded'
			| 'incomingCreditNote.deleted'
			| 'incomingCreditNote.refused'
			| 'incomingCreditNote.updated'
			| 'incomingInvoice.added'
			| 'incomingInvoice.approved'
			| 'incomingInvoice.bookkeepingSubmissionFailed'
			| 'incomingInvoice.bookkeepingSubmissionSucceeded'
			| 'incomingInvoice.deleted'
			| 'incomingInvoice.refused'
			| 'incomingInvoice.updated'
			| 'invoice.booked'
			| 'invoice.deleted'
			| 'invoice.drafted'
			| 'invoice.paymentRegistered'
			| 'invoice.paymentRemoved'
			| 'invoice.peppolSubmissionFailed'
			| 'invoice.peppolSubmissionSucceeded'
			| 'invoice.sent'
			| 'invoice.updated'
			| 'meeting.created'
			| 'meeting.completed'
			| 'meeting.deleted'
			| 'meeting.updated'
			| 'milestone.created'
			| 'milestone.updated'
			| 'nextgenProject.created'
			| 'nextgenProject.updated'
			| 'nextgenProject.closed'
			| 'nextgenProject.deleted'
			| 'nextgenTask.completed'
			| 'nextgenTask.created'
			| 'nextgenTask.deleted'
			| 'nextgenTask.updated'
			| 'product.added'
			| 'product.updated'
			| 'product.deleted'
			| 'project.created'
			| 'project.deleted'
			| 'project.updated'
			| 'receipt.added'
			| 'receipt.approved'
			| 'receipt.bookkeepingSubmissionFailed'
			| 'receipt.bookkeepingSubmissionSucceeded'
			| 'receipt.deleted'
			| 'receipt.refused'
			| 'receipt.updated'
			| 'subscription.added'
			| 'subscription.deactivated'
			| 'subscription.deleted'
			| 'subscription.updated'
			| 'task.completed'
			| 'task.created'
			| 'task.deleted'
			| 'task.updated'
			| 'ticket.closed'
			| 'ticket.created'
			| 'ticket.deleted'
			| 'ticket.reopened'
			| 'ticket.updated'
			| 'ticketMessage.added'
			| 'timeTracking.added'
			| 'timeTracking.deleted'
			| 'timeTracking.updated'
			| 'user.deactivated'
		>;
	};
	'webhooks.unregister': {
		/** Your webhook URL */
		url: string;
		/** Array of event types that fire the webhook */
		types: Array<
			| 'account.deactivated'
			| 'account.deleted'
			| 'call.added'
			| 'call.completed'
			| 'call.deleted'
			| 'call.updated'
			| 'company.added'
			| 'company.deleted'
			| 'company.updated'
			| 'contact.added'
			| 'contact.deleted'
			| 'contact.linkedToCompany'
			| 'contact.unlinkedFromCompany'
			| 'contact.updatedLinkToCompany'
			| 'contact.updated'
			| 'creditNote.booked'
			| 'creditNote.deleted'
			| 'creditNote.peppolSubmissionFailed'
			| 'creditNote.peppolSubmissionSucceeded'
			| 'creditNote.sent'
			| 'creditNote.updated'
			| 'deal.created'
			| 'deal.deleted'
			| 'deal.lost'
			| 'deal.moved'
			| 'deal.updated'
			| 'deal.won'
			| 'incomingCreditNote.added'
			| 'incomingCreditNote.approved'
			| 'incomingCreditNote.bookkeepingSubmissionFailed'
			| 'incomingCreditNote.bookkeepingSubmissionSucceeded'
			| 'incomingCreditNote.deleted'
			| 'incomingCreditNote.refused'
			| 'incomingCreditNote.updated'
			| 'incomingInvoice.added'
			| 'incomingInvoice.approved'
			| 'incomingInvoice.bookkeepingSubmissionFailed'
			| 'incomingInvoice.bookkeepingSubmissionSucceeded'
			| 'incomingInvoice.deleted'
			| 'incomingInvoice.refused'
			| 'incomingInvoice.updated'
			| 'invoice.booked'
			| 'invoice.deleted'
			| 'invoice.drafted'
			| 'invoice.paymentRegistered'
			| 'invoice.paymentRemoved'
			| 'invoice.peppolSubmissionFailed'
			| 'invoice.peppolSubmissionSucceeded'
			| 'invoice.sent'
			| 'invoice.updated'
			| 'meeting.created'
			| 'meeting.completed'
			| 'meeting.deleted'
			| 'meeting.updated'
			| 'milestone.created'
			| 'milestone.updated'
			| 'nextgenProject.created'
			| 'nextgenProject.updated'
			| 'nextgenProject.closed'
			| 'nextgenProject.deleted'
			| 'nextgenTask.completed'
			| 'nextgenTask.created'
			| 'nextgenTask.deleted'
			| 'nextgenTask.updated'
			| 'product.added'
			| 'product.updated'
			| 'product.deleted'
			| 'project.created'
			| 'project.deleted'
			| 'project.updated'
			| 'receipt.added'
			| 'receipt.approved'
			| 'receipt.bookkeepingSubmissionFailed'
			| 'receipt.bookkeepingSubmissionSucceeded'
			| 'receipt.deleted'
			| 'receipt.refused'
			| 'receipt.updated'
			| 'subscription.added'
			| 'subscription.deactivated'
			| 'subscription.deleted'
			| 'subscription.updated'
			| 'task.completed'
			| 'task.created'
			| 'task.deleted'
			| 'task.updated'
			| 'ticket.closed'
			| 'ticket.created'
			| 'ticket.deleted'
			| 'ticket.reopened'
			| 'ticket.updated'
			| 'ticketMessage.added'
			| 'timeTracking.added'
			| 'timeTracking.deleted'
			| 'timeTracking.updated'
			| 'user.deactivated'
		>;
	};
	'withholdingTaxRates.list': {
		filter?: {
			/** The ID of the department you wish to filter on. */
			department_id?: string;
		};
	};
	'workTypes.list': {
		filter?: {
			ids?: Array<string>;
			/** Searches in the work type name only */
			term?: string;
		};
		page?: {
			size?: number;
			number?: number;
		};
	};
};

export type TeamleaderOperationOutputs = {
	'accounts.getProjectsVersion': {
		data?: {
			status?: string | null;
			/** Date when the account will be automatically switched to `projects-v2` version (optional). */
			will_be_automatically_switched_on?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'activityTypes.list': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
		}> | null;
	} & TeamleaderJsonValue;
	'bookkeepingSubmissions.list': {
		data?: Array<{
			/** UUID of the Bookkeeping Submission */
			id?: string | null;
			subject?: {
				id?: string | null;
				type?: string | null;
			} | null;
			/** email address where the bookkeeping submission was sent */
			email_address?: string | null;
			/** the current status of the bookkeeping submission */
			status?: string | null;
			created_at?: string | null;
		}> | null;
	};
	'businessTypes.list': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
			country?: string | null;
		}> | null;
	} & TeamleaderJsonValue;
	'callOutcomes.list': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
		}> | null;
	} & TeamleaderJsonValue;
	'calls.complete': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'calls.create': {
		data?: {
			id?: string | null;
			type?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'calls.delete': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'calls.get': {
		data?: {
			id?: string | null;
			added_at?: string | null;
			completed_at?: string | null;
			participant?: {
				customer?: {
					id?: string | null;
					type?: string | null;
				} | null;
				contact?: {
					id?: string | null;
					type?: string | null;
				} | null;
			} | null;
			description?: string | null;
			outcome?: {
				id?: string | null;
				type?: string | null;
			} | null;
			outcome_summary?: string | null;
			assignee?: {
				id?: string | null;
				type?: string | null;
			} | null;
			scheduled_at?: string | null;
			status?: string | null;
			deal?: {
				id?: string | null;
				type?: string | null;
			} | null;
			custom_fields?: Array<{
				definition?: {
					type?: string | null;
					id?: string | null;
				} | null;
				value?:
					| (
							| string
							| number
							| Array<string>
							| boolean
							| ({
									id?: string | null;
									type?: string | null;
							  } & {
									/** For related Teamleader objects */
									type?: string | null;
							  })
					  )
					| null;
			}> | null;
		} | null;
	} & TeamleaderJsonValue;
	'calls.list': {
		data?: Array<{
			id?: string | null;
			added_at?: string | null;
			participant?: {
				customer?: {
					id?: string | null;
					type?: string | null;
				} | null;
				contact?: {
					id?: string | null;
					type?: string | null;
				} | null;
			} | null;
			description?: string | null;
			outcome?: {
				id?: string | null;
				type?: string | null;
			} | null;
			outcome_summary?: string | null;
			assignee?: {
				id?: string | null;
				type?: string | null;
			} | null;
			scheduled_at?: string | null;
			status?: string | null;
			deal?: {
				id?: string | null;
				type?: string | null;
			} | null;
		}> | null;
		meta?:
			| ({
					page?: {
						size?: number | null;
						number?: number | null;
					} | null;
					matches?: number | null;
			  } & TeamleaderJsonValue)
			| null;
	} & TeamleaderJsonValue;
	'calls.update': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'closingDays.create': {
		data?: {
			type?: string | null;
			id?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'closingDays.delete': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'closingDays.list': {
		data?: Array<{
			id?: string | null;
			date?: string | null;
		}> | null;
		meta?:
			| ({
					page?: {
						size?: number | null;
						number?: number | null;
					} | null;
					matches?: number | null;
			  } & TeamleaderJsonValue)
			| null;
	} & TeamleaderJsonValue;
	'cloudPlatforms.getUrl': {
		data?:
			| (
					| {
							public?: string | null;
							preview?: string | null;
					  }
					| {
							url?: string | null;
					  }
			  )
			| null;
	} & TeamleaderJsonValue;
	'commercialDiscounts.list': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
			department?: {
				id?: string | null;
				type?: string | null;
			} | null;
		}> | null;
	} & TeamleaderJsonValue;
	'companies.create': {
		data?: {
			id?: string | null;
			type?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'companies.delete': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'companies.get': {
		data?: {
			id?: string | null;
			name?: string | null;
			/** + Members + `active` + `deactivated` */
			status?: string | null;
			business_type?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: string | null;
				  })
				| null;
			vat_number?: string | null;
			national_identification_number?: string | null;
			emails?: Array<
				{
					type?: string | null;
					email?: string | null;
				} & {
					type?: string | null;
				}
			> | null;
			telephones?: Array<{
				type?: string | null;
				number?: string | null;
			}> | null;
			website?: string | null;
			addresses?: Array<{
				type?: string | null;
				address?:
					| ({
							line_1?: string | null;
							postal_code?: string | null;
							city?: string | null;
							country?: string | null;
							area_level_two?:
								| ({
										id?: string | null;
										type?: string | null;
								  } & {
										type?: string | null;
								  })
								| null;
					  } & {
							addressee?: string | null;
					  })
					| null;
			}> | null;
			iban?: string | null;
			bic?: string | null;
			language?: string | null;
			preferred_currency?: string | null;
			payment_term?: {
				type?: string | null;
				/** Modifier "X" for the above statements. Not required when type is 'cash'. */
				days?: number | null;
			} | null;
			invoicing_preferences?: {
				electronic_invoicing_address?: string | null;
			} | null;
			responsible_user?: {
				id?: string | null;
				type?: string | null;
			} | null;
			/** This is the background information in Markdown */
			remarks?: string | null;
			added_at?: string | null;
			updated_at?: string | null;
			web_url?: string | null;
			tags?: Array<string> | null;
			custom_fields?: Array<{
				definition?: {
					type?: string | null;
					id?: string | null;
				} | null;
				value?:
					| (
							| string
							| number
							| Array<string>
							| boolean
							| ({
									id?: string | null;
									type?: string | null;
							  } & {
									/** For related Teamleader objects */
									type?: string | null;
							  })
					  )
					| null;
			}> | null;
			marketing_mails_consent?: boolean | null;
			/** Only included with request parameter `includes=related_companies` */
			related_companies?: Array<{
				id?: string | null;
				type?: string | null;
			}> | null;
			/** Only included with request parameter `includes=related_contacts` */
			related_contacts?: Array<{
				type?: string | null;
				id?: string | null;
				position?: string | null;
				secondary_position?: string | null;
				division?: string | null;
				is_decision_maker?: boolean | null;
			}> | null;
			/** Only included when the account has access to price lists. `null` when no price list is set on the company. */
			price_list?: {
				type?: string | null;
				id?: string | null;
			} | null;
		} | null;
	} & TeamleaderJsonValue;
	'companies.list': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
			status?: string | null;
			business_type?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: string | null;
				  })
				| null;
			vat_number?: string | null;
			national_identification_number?: string | null;
			emails?: Array<
				{
					type?: string | null;
					email?: string | null;
				} & {
					type?: string | null;
				}
			> | null;
			telephones?: Array<{
				type?: string | null;
				number?: string | null;
			}> | null;
			website?: string | null;
			primary_address?: {
				line_1?: string | null;
				postal_code?: string | null;
				city?: string | null;
				country?: string | null;
				area_level_two?:
					| ({
							id?: string | null;
							type?: string | null;
					  } & {
							type?: string | null;
					  })
					| null;
			} | null;
			iban?: string | null;
			bic?: string | null;
			language?: string | null;
			preferred_currency?: string | null;
			payment_term?: {
				type?: string | null;
				/** Modifier "X" for the above statements. Not required when type is 'cash'. */
				days?: number | null;
			} | null;
			invoicing_preferences?: {
				electronic_invoicing_address?: string | null;
			} | null;
			responsible_user?: {
				id?: string | null;
				type?: string | null;
			} | null;
			added_at?: string | null;
			updated_at?: string | null;
			web_url?: string | null;
			tags?: Array<string> | null;
			marketing_mails_consent?: boolean | null;
			/** Only included with request parameter `includes=custom_fields` */
			custom_fields?: Array<{
				definition?: {
					type?: string | null;
					id?: string | null;
				} | null;
				value?:
					| (
							| string
							| number
							| Array<string>
							| boolean
							| ({
									id?: string | null;
									type?: string | null;
							  } & {
									/** For related Teamleader objects */
									type?: string | null;
							  })
					  )
					| null;
			}> | null;
			/** Only included when the account has access to price lists. `null` when no price list is set on the company. */
			price_list?: {
				type?: string | null;
				id?: string | null;
			} | null;
		}> | null;
	} & TeamleaderJsonValue;
	'companies.tag': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'companies.untag': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'companies.update': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'companies.uploadLogo': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.create': {
		data?: {
			id?: string | null;
			type?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'contacts.delete': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.get': {
		data?: {
			id?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			/** + Members + `active` + `deactivated` */
			status?: string | null;
			salutation?: string | null;
			vat_number?: string | null;
			emails?: Array<
				{
					type?: string | null;
					email?: string | null;
				} & {
					type?: string | null;
				}
			> | null;
			telephones?: Array<{
				type?: string | null;
				number?: string | null;
			}> | null;
			website?: string | null;
			addresses?: Array<{
				type?: string | null;
				address?:
					| ({
							line_1?: string | null;
							postal_code?: string | null;
							city?: string | null;
							country?: string | null;
							area_level_two?:
								| ({
										id?: string | null;
										type?: string | null;
								  } & {
										type?: string | null;
								  })
								| null;
					  } & {
							addressee?: string | null;
					  })
					| null;
			}> | null;
			gender?: string | null;
			birthdate?: string | null;
			iban?: string | null;
			bic?: string | null;
			national_identification_number?: string | null;
			companies?: Array<{
				position?: string | null;
				secondary_position?: string | null;
				division?: string | null;
				decision_maker?: boolean | null;
				company?: {
					id?: string | null;
					type?: string | null;
				} | null;
			}> | null;
			language?: string | null;
			payment_term?: {
				type?: string | null;
				/** Modifier "X" for the above statements. Not required when type is 'cash'. */
				days?: number | null;
			} | null;
			invoicing_preferences?: {
				electronic_invoicing_address?: string | null;
			} | null;
			/** This is the background information in Markdown */
			remarks?: string | null;
			tags?: Array<string> | null;
			custom_fields?: Array<{
				definition?: {
					type?: string | null;
					id?: string | null;
				} | null;
				value?:
					| (
							| string
							| number
							| Array<string>
							| boolean
							| ({
									id?: string | null;
									type?: string | null;
							  } & {
									/** For related Teamleader objects */
									type?: string | null;
							  })
					  )
					| null;
			}> | null;
			marketing_mails_consent?: boolean | null;
			added_at?: string | null;
			updated_at?: string | null;
			web_url?: string | null;
			/** Only included when the account has access to price lists. `null` when no price list is set on the contact. */
			price_list?: {
				type?: string | null;
				id?: string | null;
			} | null;
		} | null;
	} & TeamleaderJsonValue;
	'contacts.linkToCompany': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.list': {
		data?: Array<{
			id?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			status?: string | null;
			salutation?: string | null;
			emails?: Array<
				{
					type?: string | null;
					email?: string | null;
				} & {
					type?: string | null;
				}
			> | null;
			telephones?: Array<{
				type?: string | null;
				number?: string | null;
			}> | null;
			website?: string | null;
			primary_address?: {
				line_1?: string | null;
				postal_code?: string | null;
				city?: string | null;
				country?: string | null;
				area_level_two?:
					| ({
							id?: string | null;
							type?: string | null;
					  } & {
							type?: string | null;
					  })
					| null;
			} | null;
			gender?: string | null;
			birthdate?: string | null;
			iban?: string | null;
			bic?: string | null;
			national_identification_number?: string | null;
			language?: string | null;
			payment_term?: {
				type?: string | null;
				/** Modifier "X" for the above statements. Not required when type is 'cash'. */
				days?: number | null;
			} | null;
			invoicing_preferences?: {
				electronic_invoicing_address?: string | null;
			} | null;
			tags?: Array<string> | null;
			added_at?: string | null;
			updated_at?: string | null;
			web_url?: string | null;
			marketing_mails_consent?: boolean | null;
			/** Only included with request parameter `includes=custom_fields` */
			custom_fields?: Array<{
				definition?: {
					type?: string | null;
					id?: string | null;
				} | null;
				value?:
					| (
							| string
							| number
							| Array<string>
							| boolean
							| ({
									id?: string | null;
									type?: string | null;
							  } & {
									/** For related Teamleader objects */
									type?: string | null;
							  })
					  )
					| null;
			}> | null;
			/** Only included when the account has access to price lists. `null` when no price list is set on the contact. */
			price_list?: {
				type?: string | null;
				id?: string | null;
			} | null;
		}> | null;
	} & TeamleaderJsonValue;
	'contacts.tag': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.unlinkFromCompany': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.untag': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.update': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.updateCompanyLink': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.uploadAvatar': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'creditNotes.download': {
		data?: {
			/** A temporary url where the requested file can be downloaded */
			location?: string | null;
			/** Expiration time of the temporary download link */
			expires?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'creditNotes.get': {
		data?: Array<{
			id?: string | null;
			department?: {
				id?: string | null;
				type?: string | null;
			} | null;
			credit_note_number?: string | null;
			credit_note_date?: string | null;
			status?: string | null;
			invoice?: {
				id?: string | null;
				type?: string | null;
			} | null;
			paid?: boolean | null;
			paid_at?: string | null;
			invoicee?: {
				name?: string | null;
				vat_number?: string | null;
				customer?: {
					id?: string | null;
					type?: string | null;
				} | null;
				email?: string | null;
				national_identification_number?: string | null;
			} | null;
			discounts?: Array<{
				/** Values between 0 and 100 */
				type?: string | null;
				value?: number | null;
				description?: string | null;
			}> | null;
			total?: {
				tax_exclusive?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
				tax_inclusive?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
				payable?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
				taxes?: Array<{
					rate?: number | null;
					taxable?: {
						amount?: number | null;
						currency?: string | null;
					} | null;
					tax?: {
						amount?: number | null;
						currency?: string | null;
					} | null;
				}> | null;
			} | null;
			grouped_lines?: Array<{
				section?: {
					title?: string | null;
				} | null;
				line_items?: Array<
					{
						product?: {
							id?: string | null;
							type?: string | null;
						} | null;
						quantity?: number | null;
						description?: string | null;
						/** Uses Markdown formatting */
						extended_description?: string | null;
						unit?: {
							id?: string | null;
							type?: string | null;
						} | null;
						unit_price?: Record<string, TeamleaderJsonValue> | null;
						tax?: {
							id?: string | null;
							type?: string | null;
						} | null;
						discount?: {
							value?: number | null;
							/** Values between 0 and 100 */
							type?: string | null;
						} | null;
						total?: {
							tax_exclusive?: {
								amount?: number | null;
								currency?: string | null;
							} | null;
							tax_exclusive_before_discount?: {
								amount?: number | null;
								currency?: string | null;
							} | null;
							tax_inclusive?: {
								amount?: number | null;
								currency?: string | null;
							} | null;
							tax_inclusive_before_discount?: {
								amount?: number | null;
								currency?: string | null;
							} | null;
						} | null;
					} & {
						extended_description?: string | null;
						/** These are ledger accounts */
						product_category?: {
							id?: string | null;
							type?: string | null;
						} | null;
						unit_price?:
							| ({
									amount?: number | null;
									currency?: string | null;
							  } & Record<string, TeamleaderJsonValue> & {
										tax?: string | null;
									} & Record<string, TeamleaderJsonValue>)
							| null;
					}
				> | null;
			}> | null;
			currency?: string | null;
			currency_exchange_rate?: {
				from?: (string & TeamleaderJsonValue) | null;
				to?: (string & TeamleaderJsonValue) | null;
				rate?: number | null;
			} | null;
			created_at?: string | null;
			updated_at?: string | null;
			document_template?: {
				id?: string | null;
				type?: string | null;
			} | null;
			peppol_status?: string | (null & TeamleaderJsonValue) | null;
		}> | null;
	} & TeamleaderJsonValue;
	'creditNotes.list': {
		data?: Array<{
			id?: string | null;
			department?: {
				id?: string | null;
				type?: string | null;
			} | null;
			credit_note_number?: string | null;
			credit_note_date?: string | null;
			status?: string | null;
			invoice?: {
				id?: string | null;
				type?: string | null;
			} | null;
			paid?: boolean | null;
			paid_at?: string | null;
			invoicee?: {
				name?: string | null;
				vat_number?: string | null;
				customer?: {
					id?: string | null;
					type?: string | null;
				} | null;
			} | null;
			total?: {
				tax_exclusive?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
				tax_inclusive?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
				payable?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
				taxes?: Array<{
					rate?: number | null;
					taxable?: {
						amount?: number | null;
						currency?: string | null;
					} | null;
					tax?: {
						amount?: number | null;
						currency?: string | null;
					} | null;
				}> | null;
			} | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
	} & TeamleaderJsonValue;
	'creditNotes.sendViaPeppol': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'currencies.getExchangeRates': {
		data?: Array<{
			code?: string | null;
			symbol?: string | null;
			name?: string | null;
			/** The exchange rate from the provided base currency to the listed currency */
			exchange_rate?: number | null;
		}> | null;
	} & TeamleaderJsonValue;
	'customFieldDefinitions.create': {
		data?:
			| ({
					id?: string | null;
					type?: string | null;
			  } & {
					type?: string | null;
			  })
			| null;
	} & TeamleaderJsonValue;
	'customFieldDefinitions.get': {
		data?: {
			id?: string | null;
			context?: (string & TeamleaderJsonValue) | null;
			type?: string | null;
			label?: string | null;
			group?: string | null;
			required?: boolean | null;
			configuration?: {
				/** Only returned for `single_select` and `multi_select` types */
				options?: Array<{
					id?: string | null;
					value?: string | null;
				}> | null;
				extra_option_allowed?: boolean | null;
			} | null;
		} | null;
	} & TeamleaderJsonValue;
	'customFieldDefinitions.list': {
		data?: Array<{
			id?: string | null;
			context?: (string & TeamleaderJsonValue) | null;
			type?: string | null;
			label?: string | null;
			group?: string | null;
			required?: boolean | null;
			configuration?: {
				/** Only returned for `single_select` and `multi_select` types */
				options?: Array<{
					id?: string | null;
					value?: string | null;
				}> | null;
				extra_option_allowed?: boolean | null;
				/** Only returned for `single_select` type */
				default_value?: string | null;
			} | null;
		}> | null;
	} & TeamleaderJsonValue;
	'dayOffTypes.create': {
		data?: {
			id?: string | null;
			type?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'dayOffTypes.delete': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'dayOffTypes.list': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
		}> | null;
	} & TeamleaderJsonValue;
	'dayOffTypes.update': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'daysOff.deleteMany': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'daysOff.import': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'dealPhases.create': {
		data?: {
			id?: string | null;
			type?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'dealPhases.delete': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'dealPhases.list': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
			/** Only returned when user has access to planning and deal automation */
			actions?: Array<string> | null;
			requires_attention_after?:
				| ({
						amount?: number | null;
						unit?: string | null;
				  } & TeamleaderJsonValue)
				| null;
			probability?: number | null;
		}> | null;
	} & TeamleaderJsonValue;
	'dealPhases.move': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'dealPhases.update': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'dealPipelines.create': {
		data?: {
			id?: string | null;
			type?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'dealPipelines.delete': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'dealPipelines.duplicate': {
		data?: {
			type?: string | null;
			id?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'dealPipelines.list': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
		}> | null;
		meta?:
			| ({
					page?: {
						size?: number | null;
						number?: number | null;
					} | null;
					matches?: number | null;
			  } & {
					default?: string | null;
					/** Only included with request parameter `includes=pagination` */
					matches?: number | null;
			  })
			| null;
	} & TeamleaderJsonValue;
	'dealPipelines.markAsDefault': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'dealPipelines.update': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'dealSources.list': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
		}> | null;
	} & TeamleaderJsonValue;
	'deals.create': {
		data?: {
			id?: string | null;
			type?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'deals.delete': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'deals.get': {
		data?: {
			id?: string | null;
			title?: string | null;
			/** This is the remarks field */
			summary?: string | null;
			reference?: string | null;
			status?: string | null;
			lead?: {
				customer?: {
					type?: string | null;
					id?: string | null;
				} | null;
				contact_person?: {
					id?: string | null;
					type?: string | null;
				} | null;
			} | null;
			department?: {
				id?: string | null;
				type?: string | null;
			} | null;
			estimated_value?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			estimated_closing_date?: string | null;
			estimated_probability?: number | null;
			weighted_value?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			purchase_order_number?: string | null;
			current_phase?: {
				id?: string | null;
				type?: string | null;
			} | null;
			responsible_user?: {
				id?: string | null;
				type?: string | null;
			} | null;
			/** Only included with request parameter `includes=second_responsible_user`. This requires the second deal responsible feature to be enabled. Contact support.focus@teamleader.eu to enable it */
			second_responsible_user?: {
				id?: string | null;
				type?: string | null;
			} | null;
			closed_at?: string | null;
			source?: {
				id?: string | null;
				type?: string | null;
			} | null;
			phase_history?: Array<{
				phase?: {
					id?: string | null;
					type?: string | null;
				} | null;
				started_at?: string | null;
				started_by?: {
					id?: string | null;
					type?: string | null;
				} | null;
			}> | null;
			quotations?: Array<{
				id?: string | null;
				type?: string | null;
			}> | null;
			lost_reason?: {
				reason?: {
					id?: string | null;
					type?: string | null;
				} | null;
				remark?: string | null;
			} | null;
			created_at?: string | null;
			updated_at?: string | null;
			web_url?: string | null;
			custom_fields?: Array<{
				definition?: {
					type?: string | null;
					id?: string | null;
				} | null;
				value?:
					| (
							| string
							| number
							| Array<string>
							| boolean
							| ({
									id?: string | null;
									type?: string | null;
							  } & {
									/** For related Teamleader objects */
									type?: string | null;
							  })
					  )
					| null;
			}> | null;
			currency_exchange_rate?: {
				from?: (string & TeamleaderJsonValue) | null;
				to?: (string & TeamleaderJsonValue) | null;
				rate?: number | null;
			} | null;
			pipeline?: {
				type?: string | null;
				id?: string | null;
			} | null;
		} | null;
	} & TeamleaderJsonValue;
	'deals.list': {
		data?: Array<{
			id?: string | null;
			title?: string | null;
			/** This is the remarks field */
			summary?: string | null;
			reference?: string | null;
			status?: string | null;
			lead?: {
				customer?: {
					type?: string | null;
					id?: string | null;
				} | null;
				contact_person?: {
					id?: string | null;
					type?: string | null;
				} | null;
			} | null;
			department?: {
				id?: string | null;
				type?: string | null;
			} | null;
			estimated_value?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			estimated_closing_date?: string | null;
			estimated_probability?: number | null;
			weighted_value?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			purchase_order_number?: string | null;
			current_phase?: {
				id?: string | null;
				type?: string | null;
			} | null;
			responsible_user?: {
				id?: string | null;
				type?: string | null;
			} | null;
			/** Only included with request parameter `includes=second_responsible_user`. This requires the second deal responsible feature to be enabled. Contact support.focus@teamleader.eu to enable it */
			second_responsible_user?: {
				id?: string | null;
				type?: string | null;
			} | null;
			closed_at?: string | null;
			source?: {
				id?: string | null;
				type?: string | null;
			} | null;
			lost_reason?: {
				reason?: {
					id?: string | null;
					type?: string | null;
				} | null;
				remark?: string | null;
			} | null;
			created_at?: string | null;
			updated_at?: string | null;
			web_url?: string | null;
			/** Only included with request parameter `includes=custom_fields` */
			custom_fields?: Array<{
				definition?: {
					type?: string | null;
					id?: string | null;
				} | null;
				value?:
					| (
							| string
							| number
							| Array<string>
							| boolean
							| ({
									id?: string | null;
									type?: string | null;
							  } & {
									/** For related Teamleader objects */
									type?: string | null;
							  })
					  )
					| null;
			}> | null;
			currency_exchange_rate?: {
				from?: (string & TeamleaderJsonValue) | null;
				to?: (string & TeamleaderJsonValue) | null;
				rate?: number | null;
			} | null;
			pipeline?: {
				type?: string | null;
				id?: string | null;
			} | null;
		}> | null;
	} & TeamleaderJsonValue;
	'deals.lose': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'deals.move': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'deals.update': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'deals.win': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'departments.get': {
		data?: {
			id?: string | null;
			name?: string | null;
			vat_number?: string | null;
			address?: {
				line_1?: string | null;
				postal_code?: string | null;
				city?: string | null;
				country?: string | null;
				area_level_two?:
					| ({
							id?: string | null;
							type?: string | null;
					  } & {
							type?: string | null;
					  })
					| null;
			} | null;
			emails?: Array<
				{
					type?: string | null;
					email?: string | null;
				} & {
					type?: string | null;
				}
			> | null;
			telephones?: Array<{
				type?: string | null;
				number?: string | null;
			}> | null;
			website?: string | null;
			currency?: string | null;
			iban?: string | null;
			bic?: string | null;
			fiscal_regime?: string | null;
			status?: string | null;
		} | null;
	};
	'departments.list': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
			vat_number?: string | null;
			currency?: string | null;
			emails?: Array<
				{
					type?: string | null;
					email?: string | null;
				} & {
					type?: string | null;
				}
			> | null;
			status?: string | null;
		}> | null;
	} & TeamleaderJsonValue;
	'documentTemplates.list': {
		data?: Array<{
			id?: string | null;
			department?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: string | null;
				  })
				| null;
			document_type?: (string & TeamleaderJsonValue) | null;
			is_default?: boolean | null;
			name?: string | null;
			status?: string | null;
		}> | null;
	} & TeamleaderJsonValue;
	'emailTracking.create': {
		data?: {
			id?: string | null;
			type?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'emailTracking.list': {
		data?: Array<{
			id?: string | null;
			title?: string | null;
			content?: string | null;
			subject?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: string | null;
				  })
				| null;
			added_at?: string | null;
			attachments?: Array<{
				id?: string | null;
				type?: string | null;
			}> | null;
		}> | null;
	} & TeamleaderJsonValue;
	'events.cancel': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'events.create': {
		data?: {
			id?: string | null;
			type?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'events.get': {
		data?: {
			id?: string | null;
			title?: string | null;
			description?: string | null;
			creator?: {
				id?: string | null;
				type?: string | null;
			} | null;
			task?: {
				id?: string | null;
				type?: string | null;
			} | null;
			activity_type?: {
				id?: string | null;
				type?: string | null;
			} | null;
			starts_at?: string | null;
			ends_at?: string | null;
			location?: string | null;
			attendees?: Array<{
				type?: string | null;
				id?: string | null;
			}> | null;
			links?: Array<
				{
					id?: string | null;
					type?: string | null;
				} & {
					type?: string | null;
				}
			> | null;
		} | null;
	} & TeamleaderJsonValue;
	'events.list': {
		data?: Array<{
			id?: string | null;
			creator?: {
				id?: string | null;
				type?: string | null;
			} | null;
			task?: {
				id?: string | null;
				type?: string | null;
			} | null;
			activity_type?: {
				id?: string | null;
				type?: string | null;
			} | null;
			title?: string | null;
			description?: string | null;
			starts_at?: string | null;
			ends_at?: string | null;
			location?: string | null;
			attendees?: Array<{
				type?: string | null;
				id?: string | null;
			}> | null;
			links?: Array<
				{
					id?: string | null;
					type?: string | null;
				} & {
					type?: string | null;
				}
			> | null;
		}> | null;
	} & TeamleaderJsonValue;
	'events.update': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'expenses.list': {
		data?: Array<{
			source?: {
				type?: string | null;
				id?: string | null;
			} | null;
			origin?: {
				type?: string | null;
				id?: string | null;
			} | null;
			title?: string | null;
			supplier?: {
				type?: string | null;
				id?: string | null;
			} | null;
			document_number?: string | null;
			document_date?: string | null;
			due_date?: string | null;
			currency?: {
				code?: string | null;
			} | null;
			total?: {
				tax_exclusive?: {
					amount?: number | null;
				} | null;
				tax_inclusive?: {
					amount?: number | null;
				} | null;
			} | null;
			company_entity?: {
				type?: string | null;
				id?: string | null;
			} | null;
			file?: {
				type?: string | null;
				id?: string | null;
			} | null;
			payment_reference?: string | null;
			review_status?: string | null;
			bookkeeping_status?: string | null;
			iban_number?: string | null;
			payment_status?: string | null;
			paid_amount?: number | null;
			paid_at?: string | null;
		}> | null;
		meta?:
			| ({
					page?: {
						size?: number | null;
						number?: number | null;
					} | null;
					matches?: number | null;
			  } & TeamleaderJsonValue)
			| null;
	};
	'files.delete': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'files.download': {
		data?: {
			/** A temporary url where the requested file can be downloaded */
			location?: string | null;
			/** Expiration time of the temporary download url */
			expires_at?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'files.get': {
		data?: {
			id?: string | null;
			subject?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: string | null;
				  })
				| null;
			name?: string | null;
			mime_type?: string | null;
			/** file size in bytes. */
			size?: number | null;
			updated_at?: string | null;
			uploaded_by?: {
				id?: string | null;
				type?: string | null;
			} | null;
			folder?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'files.list': {
		data?: Array<{
			id?: string | null;
			subject?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: string | null;
				  })
				| null;
			name?: string | null;
			mime_type?: string | null;
			/** file size in bytes. */
			size?: number | null;
			updated_at?: string | null;
			uploaded_by?: {
				id?: string | null;
				type?: string | null;
			} | null;
			folder?: string | null;
		}> | null;
	} & TeamleaderJsonValue;
	'files.upload': {
		data?: {
			/** The temporary API endpoint (URL) that should be used for sending a POST request to with the binary file contents (not form-data) to complete the file upload. */
			location?: string | null;
			/** Expiration time of the temporary API endpoint. */
			expires_at?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'incomingCreditNotes.approve': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'incomingCreditNotes.create': {
		data?: {
			type?: string | null;
			id?: string | null;
		} | null;
	};
	'incomingCreditNotes.delete': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'incomingCreditNotes.get': {
		data?: {
			id?: string | null;
			title?: string | null;
			origin?: {
				type?: string | null;
				id?: string | null;
			} | null;
			supplier?: {
				type?: string | null;
				id?: string | null;
			} | null;
			document_number?: string | null;
			invoice_date?: string | null;
			due_date?: string | null;
			currency?: {
				code?: string | null;
			} | null;
			total?: {
				tax_exclusive?: {
					amount?: number | null;
				} | null;
				tax_inclusive?: {
					amount?: number | null;
				} | null;
			} | null;
			company_entity?: {
				type?: string | null;
				id?: string | null;
			} | null;
			file?: {
				type?: string | null;
				id?: string | null;
			} | null;
			payment_reference?: string | null;
			review_status?: string | null;
			iban_number?: string | null;
			payment_status?: string | null;
		} | null;
	};
	'incomingCreditNotes.listPayments': {
		data?: Array<{
			id?: string | null;
			payment?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			paid_at?: string | null;
			payment_method?: {
				type?: string | null;
				id?: string | null;
			} | null;
			remark?: string | null;
		}> | null;
		meta?: {
			total?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
		} | null;
	};
	'incomingCreditNotes.markAsPendingReview': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'incomingCreditNotes.refuse': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'incomingCreditNotes.registerPayment': {
		data?: {
			type?: string | null;
			id?: string | null;
		} | null;
	};
	'incomingCreditNotes.removePayment': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'incomingCreditNotes.sendToBookkeeping': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'incomingCreditNotes.update': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'incomingCreditNotes.updatePayment':
		| TeamleaderJsonValue
		| {
				/** Teamleader accepted the call; it answered with no body. */ success: true;
		  };
	'incomingInvoices.approve': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'incomingInvoices.create': {
		data?: {
			type?: string | null;
			id?: string | null;
		} | null;
	};
	'incomingInvoices.delete': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'incomingInvoices.get': {
		data?: {
			id?: string | null;
			title?: string | null;
			origin?: {
				type?: string | null;
				id?: string | null;
			} | null;
			supplier?: {
				type?: string | null;
				id?: string | null;
			} | null;
			document_number?: string | null;
			invoice_date?: string | null;
			due_date?: string | null;
			currency?: {
				code?: string | null;
			} | null;
			total?: {
				tax_exclusive?: {
					amount?: number | null;
				} | null;
				tax_inclusive?: {
					amount?: number | null;
				} | null;
			} | null;
			company_entity?: {
				type?: string | null;
				id?: string | null;
			} | null;
			file?: {
				type?: string | null;
				id?: string | null;
			} | null;
			payment_reference?: string | null;
			review_status?: string | null;
			iban_number?: string | null;
			payment_status?: string | null;
		} | null;
	};
	'incomingInvoices.listPayments': {
		data?: Array<{
			id?: string | null;
			payment?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			paid_at?: string | null;
			payment_method?: {
				type?: string | null;
				id?: string | null;
			} | null;
			remark?: string | null;
		}> | null;
		meta?: {
			total?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
		} | null;
	};
	'incomingInvoices.markAsPendingReview': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'incomingInvoices.refuse': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'incomingInvoices.registerPayment': {
		data?: {
			type?: string | null;
			id?: string | null;
		} | null;
	};
	'incomingInvoices.removePayment':
		| TeamleaderJsonValue
		| {
				/** Teamleader accepted the call; it answered with no body. */ success: true;
		  };
	'incomingInvoices.sendToBookkeeping': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'incomingInvoices.update': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'incomingInvoices.updatePayment':
		| TeamleaderJsonValue
		| {
				/** Teamleader accepted the call; it answered with no body. */ success: true;
		  };
	'invoices.book': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'invoices.copy': {
		data?: {
			id?: string | null;
			type?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'invoices.credit': {
		data?: {
			id?: string | null;
			type?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'invoices.creditPartially': {
		data?: {
			id?: string | null;
			type?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'invoices.delete': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'invoices.download': {
		data?: {
			/** A temporary url where the requested file can be downloaded */
			location?: string | null;
			/** Expiration time of the temporary download link */
			expires?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'invoices.draft': {
		data?: {
			id?: string | null;
			type?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'invoices.get': {
		data?: {
			id?: string | null;
			department?: {
				id?: string | null;
				type?: string | null;
			} | null;
			invoice_number?: string | null;
			invoice_date?: string | null;
			status?: string | null;
			due_on?: string | null;
			paid?: boolean | null;
			paid_at?: string | null;
			sent?: boolean | null;
			purchase_order_number?: string | null;
			invoicee?: {
				name?: string | null;
				vat_number?: string | null;
				customer?: {
					id?: string | null;
					type?: string | null;
				} | null;
				for_attention_of?: {
					name?: string | null;
					contact?: {
						id?: string | null;
						type?: string | null;
					} | null;
				} | null;
				email?: string | null;
				national_identification_number?: string | null;
			} | null;
			discounts?: Array<{
				/** Values between 0 and 100 */
				type?: string | null;
				value?: number | null;
				description?: string | null;
			}> | null;
			grouped_lines?: Array<{
				section?: {
					title?: string | null;
				} | null;
				line_items?: Array<
					{
						product?: {
							id?: string | null;
							type?: string | null;
						} | null;
						quantity?: number | null;
						description?: string | null;
						/** Uses Markdown formatting */
						extended_description?: string | null;
						unit?: {
							id?: string | null;
							type?: string | null;
						} | null;
						unit_price?: Record<string, TeamleaderJsonValue> | null;
						tax?: {
							id?: string | null;
							type?: string | null;
						} | null;
						discount?: {
							value?: number | null;
							/** Values between 0 and 100 */
							type?: string | null;
						} | null;
						total?: {
							tax_exclusive?: {
								amount?: number | null;
								currency?: string | null;
							} | null;
							tax_exclusive_before_discount?: {
								amount?: number | null;
								currency?: string | null;
							} | null;
							tax_inclusive?: {
								amount?: number | null;
								currency?: string | null;
							} | null;
							tax_inclusive_before_discount?: {
								amount?: number | null;
								currency?: string | null;
							} | null;
						} | null;
					} & {
						/** These are ledger accounts */
						product_category?: {
							id?: string | null;
							type?: string | null;
						} | null;
						unit_price?:
							| ({
									amount?: number | null;
									tax?: string | null;
							  } & Record<string, TeamleaderJsonValue>)
							| null;
						withheld_tax?: {
							id?: string | null;
							type?: string | null;
						} | null;
					}
				> | null;
			}> | null;
			total?: {
				tax_exclusive?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
				tax_exclusive_before_discount?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
				tax_inclusive?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
				tax_inclusive_before_discount?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
				taxes?: Array<{
					rate?: number | null;
					taxable?: {
						amount?: number | null;
						currency?: string | null;
					} | null;
					tax?: {
						amount?: number | null;
						currency?: string | null;
					} | null;
				}> | null;
				withheld_taxes?: Array<{
					id?: string | null;
					taxable?: {
						amount?: number | null;
						currency?: string | null;
					} | null;
					withheld?: {
						amount?: number | null;
						currency?: string | null;
					} | null;
				}> | null;
				payable?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
				due?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
				due_incasso_inclusive?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
				fixed_late_fee?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
				interest?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
			} | null;
			payment_term?: {
				type?: string | null;
				/** Modifier "X" for the above statements. Not required when type is 'cash'. */
				days?: number | null;
			} | null;
			payments?: Array<{
				paid_at?: string | null;
				payment?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
			}> | null;
			payment_reference?: string | null;
			/** This is the remarks field */
			note?: string | null;
			invoice_content?: string | (null & TeamleaderJsonValue) | null;
			currency?: string | null;
			currency_exchange_rate?: {
				from?: (string & TeamleaderJsonValue) | null;
				to?: (string & TeamleaderJsonValue) | null;
				rate?: number | null;
			} | null;
			expected_payment_method?:
				| (
						| {
								method?: string | null;
								reference?: string | null;
						  }
						| {
								method?: string | null;
						  }
				  )
				| null;
			file?: {
				id?: string | null;
				type?: string | null;
			} | null;
			deal?: {
				id?: string | null;
				type?: string | null;
			} | null;
			project?: {
				id?: string | null;
				type?: string | null;
			} | null;
			on_hold_since?: string | null;
			custom_fields?: Array<{
				definition?: {
					type?: string | null;
					id?: string | null;
				} | null;
				value?:
					| (
							| string
							| number
							| Array<string>
							| boolean
							| ({
									id?: string | null;
									type?: string | null;
							  } & {
									/** For related Teamleader objects */
									type?: string | null;
							  })
					  )
					| null;
			}> | null;
			created_at?: string | null;
			updated_at?: string | null;
			document_template?: {
				id?: string | null;
				type?: string | null;
			} | null;
			delivery_date?: string | null;
			peppol_status?: string | (null & TeamleaderJsonValue) | null;
		} | null;
	};
	'invoices.list': {
		data?: Array<{
			id?: string | null;
			department?: {
				id?: string | null;
				type?: string | null;
			} | null;
			invoice_number?: string | null;
			invoice_date?: string | null;
			status?: string | null;
			due_on?: string | null;
			paid?: boolean | null;
			paid_at?: string | null;
			sent?: boolean | null;
			purchase_order_number?: string | null;
			payment_reference?: string | null;
			invoicee?: {
				name?: string | null;
				vat_number?: string | null;
				customer?: {
					id?: string | null;
					type?: string | null;
				} | null;
				for_attention_of?: {
					name?: string | null;
					contact?: {
						id?: string | null;
						type?: string | null;
					} | null;
				} | null;
			} | null;
			total?: {
				tax_exclusive?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
				tax_inclusive?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
				payable?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
				taxes?: Array<{
					rate?: number | null;
					taxable?: {
						amount?: number | null;
						currency?: string | null;
					} | null;
					tax?: {
						amount?: number | null;
						currency?: string | null;
					} | null;
				}> | null;
				due?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
				due_incasso_inclusive?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
				fixed_late_fee?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
				interest?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
			} | null;
			currency_exchange_rate?: {
				from?: (string & TeamleaderJsonValue) | null;
				to?: (string & TeamleaderJsonValue) | null;
				rate?: number | null;
			} | null;
			created_at?: string | null;
			updated_at?: string | null;
			web_url?: string | null;
			file?: {
				id?: string | null;
				type?: string | null;
			} | null;
			deal?: {
				id?: string | null;
				type?: string | null;
			} | null;
			project?: {
				id?: string | null;
				type?: string | null;
			} | null;
			subscription?: {
				id?: string | null;
				type?: string | null;
			} | null;
			delivery_date?: string | null;
		}> | null;
	} & TeamleaderJsonValue;
	'invoices.registerPayment': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'invoices.removePayments': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'invoices.send': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'invoices.sendViaPeppol': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'invoices.update': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'invoices.updateBooked': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'legacyMilestones.close': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'legacyMilestones.create': {
		data?: {
			id?: string | null;
			type?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'legacyMilestones.delete': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'legacyMilestones.get': {
		data?: {
			id?: string | null;
			project?: {
				id?: string | null;
				type?: string | null;
			} | null;
			starts_on?: string | null;
			due_on?: string | null;
			name?: string | null;
			description?: string | null;
			responsible_user?: {
				id?: string | null;
				type?: string | null;
			} | null;
			status?: string | null;
			invoicing_method?: string | null;
			depends_on?: {
				id?: string | null;
				type?: string | null;
			} | null;
			dependency_for?: Array<{
				id?: string | null;
				type?: string | null;
			}> | null;
			actuals?:
				| ({
						billable_amount?: {
							amount?: number | null;
							currency?: string | null;
						} | null;
						costs?: {
							amount?: number | null;
							currency?: string | null;
						} | null;
						result?: {
							amount?: number | null;
							currency?: string | null;
						} | null;
				  } & TeamleaderJsonValue)
				| null;
			budget?:
				| ({
						provided?: {
							amount?: number | null;
							currency?: string | null;
						} | null;
						spent?: {
							amount?: number | null;
							currency?: string | null;
						} | null;
						remaining?: {
							amount?: number | null;
							currency?: string | null;
						} | null;
						/** The amount of money still expected to be spent. This is null if there is not enough data to calculate */
						allocated?: {
							amount?: number | null;
							currency?: string | null;
						} | null;
						/** A prediction of the spent budget upon milestone completion. This is null if there is not enough data to calculate */
						forecasted?: {
							amount?: number | null;
							currency?: string | null;
						} | null;
				  } & TeamleaderJsonValue)
				| null;
			custom_fields?: Array<{
				definition?: {
					type?: string | null;
					id?: string | null;
				} | null;
				value?:
					| (
							| string
							| number
							| Array<string>
							| boolean
							| ({
									id?: string | null;
									type?: string | null;
							  } & {
									/** For related Teamleader objects */
									type?: string | null;
							  })
					  )
					| null;
			}> | null;
		} | null;
	} & TeamleaderJsonValue;
	'legacyMilestones.list': {
		data?: Array<{
			id?: string | null;
			project?: {
				id?: string | null;
				type?: string | null;
			} | null;
			starts_on?: string | null;
			due_on?: string | null;
			name?: string | null;
			responsible_user?: {
				id?: string | null;
				type?: string | null;
			} | null;
			status?: string | null;
			invoicing_method?: string | null;
			depends_on?: {
				id?: string | null;
				type?: string | null;
			} | null;
			dependency_for?: Array<{
				id?: string | null;
				type?: string | null;
			}> | null;
			actuals?:
				| ({
						billable_amount?: {
							amount?: number | null;
							currency?: string | null;
						} | null;
						costs?: {
							amount?: number | null;
							currency?: string | null;
						} | null;
						result?: {
							amount?: number | null;
							currency?: string | null;
						} | null;
				  } & TeamleaderJsonValue)
				| null;
			budget?:
				| ({
						provided?: {
							amount?: number | null;
							currency?: string | null;
						} | null;
						spent?: {
							amount?: number | null;
							currency?: string | null;
						} | null;
						remaining?: {
							amount?: number | null;
							currency?: string | null;
						} | null;
						/** The amount of money still expected to be spent. This is null if there is not enough data to calculate */
						allocated?: {
							amount?: number | null;
							currency?: string | null;
						} | null;
						/** A prediction of the spent budget upon milestone completion. This is null if there is not enough data to calculate */
						forecasted?: {
							amount?: number | null;
							currency?: string | null;
						} | null;
				  } & TeamleaderJsonValue)
				| null;
		}> | null;
	} & TeamleaderJsonValue;
	'legacyMilestones.open': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'legacyMilestones.update': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'legacyProjects.addParticipant': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'legacyProjects.close': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'legacyProjects.create': {
		data?: {
			id?: string | null;
			type?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'legacyProjects.delete': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'legacyProjects.get': {
		data?: {
			id?: string | null;
			reference?: string | null;
			title?: string | null;
			description?: string | null;
			status?: string | null;
			customer?: {
				type?: string | null;
				id?: string | null;
			} | null;
			starts_on?: string | null;
			due_on?: string | null;
			source?: {
				id?: string | null;
				type?: string | null;
			} | null;
			milestones?: Array<{
				id?: string | null;
				type?: string | null;
			}> | null;
			participants?: Array<{
				participant?:
					| ({
							id?: string | null;
							type?: string | null;
					  } & {
							type?: string | null;
					  })
					| null;
				role?: string | null;
			}> | null;
			purchase_order_number?: string | null;
			custom_fields?: Array<{
				definition?: {
					type?: string | null;
					id?: string | null;
				} | null;
				value?:
					| (
							| string
							| number
							| Array<string>
							| boolean
							| ({
									id?: string | null;
									type?: string | null;
							  } & {
									/** For related Teamleader objects */
									type?: string | null;
							  })
					  )
					| null;
			}> | null;
			actuals?:
				| ({
						billable_amount?: {
							amount?: number | null;
							currency?: string | null;
						} | null;
						costs?: {
							amount?: number | null;
							currency?: string | null;
						} | null;
						result?: {
							amount?: number | null;
							currency?: string | null;
						} | null;
						profit_percentage?: number | null;
				  } & TeamleaderJsonValue)
				| null;
			budget?:
				| ({
						provided?: {
							amount?: number | null;
							currency?: string | null;
						} | null;
						spent?: {
							total?: {
								amount?: number | null;
								currency?: string | null;
							} | null;
							time?: {
								amount?: number | null;
								currency?: string | null;
							} | null;
							materials?: {
								amount?: number | null;
								currency?: string | null;
							} | null;
						} | null;
						remaining?: {
							amount?: number | null;
							currency?: string | null;
						} | null;
						/** The amount of money still expected to be spent. This is null if there is not enough data to calculate */
						allocated?: {
							amount?: number | null;
							currency?: string | null;
						} | null;
						/** A prediction of the spent budget upon project completion. This is null if there is not enough data to calculate */
						forecasted?: {
							amount?: number | null;
							currency?: string | null;
						} | null;
				  } & TeamleaderJsonValue)
				| null;
		} | null;
	} & TeamleaderJsonValue;
	'legacyProjects.list': {
		data?: Array<{
			id?: string | null;
			reference?: string | null;
			title?: string | null;
			description?: string | null;
			status?: string | null;
			customer?: {
				id?: string | null;
				type?: string | null;
			} | null;
			starts_on?: string | null;
			due_on?: string | null;
			created_at?: string | null;
			source?: {
				id?: string | null;
				type?: string | null;
			} | null;
			actuals?:
				| ({
						billable_amount?: {
							amount?: number | null;
							currency?: string | null;
						} | null;
						costs?: {
							amount?: number | null;
							currency?: string | null;
						} | null;
						result?: {
							amount?: number | null;
							currency?: string | null;
						} | null;
						profit_percentage?: number | null;
				  } & TeamleaderJsonValue)
				| null;
			budget?:
				| ({
						provided?: {
							amount?: number | null;
							currency?: string | null;
						} | null;
						spent?: {
							total?: {
								amount?: number | null;
								currency?: string | null;
							} | null;
							time?: {
								amount?: number | null;
								currency?: string | null;
							} | null;
							materials?: {
								amount?: number | null;
								currency?: string | null;
							} | null;
						} | null;
						remaining?: {
							amount?: number | null;
							currency?: string | null;
						} | null;
						/** The amount of money still expected to be spent. This is null if there is not enough data to calculate */
						allocated?: {
							amount?: number | null;
							currency?: string | null;
						} | null;
						/** A prediction of the spent budget upon project completion. This is null if there is not enough data to calculate */
						forecasted?: {
							amount?: number | null;
							currency?: string | null;
						} | null;
				  } & TeamleaderJsonValue)
				| null;
		}> | null;
	} & TeamleaderJsonValue;
	'legacyProjects.reopen': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'legacyProjects.update': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'legacyProjects.updateParticipant': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'levelTwoAreas.list': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
			country?: string | null;
		}> | null;
	} & TeamleaderJsonValue;
	'lostReasons.list': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
		}> | null;
	} & TeamleaderJsonValue;
	'mailTemplates.list': {
		data?: Array<{
			id?: string | null;
			department?: {
				id?: string | null;
				type?: string | null;
			} | null;
			name?: string | null;
			content?: {
				subject?: string | null;
				body?: string | null;
			} | null;
			language?: string | null;
			type?: string | null;
		}> | null;
	} & TeamleaderJsonValue;
	'meetings.complete': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'meetings.createReport': {
		data?: {
			id?: string | null;
			type?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'meetings.delete': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'meetings.get': {
		data?: {
			id?: string | null;
			title?: string | null;
			description?: string | null;
			created_at?: string | null;
			created_by?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: string | null;
				  })
				| null;
			scheduled_at?: string | null;
			duration?: {
				unit?: string | null;
				value?: number | null;
			} | null;
			/** Only included with request parameter `includes=tracked_time` */
			tracked_time?: {
				total?:
					| ({
							value?: number | null;
							unit?: string | null;
					  } & {
							unit?: string | null;
					  })
					| null;
			} | null;
			/** Only included with request parameter `includes=estimated_time` */
			estimated_time?: {
				total?:
					| ({
							value?: number | null;
							unit?: string | null;
					  } & {
							unit?: string | null;
					  })
					| null;
			} | null;
			customer?: {
				type?: string | null;
				id?: string | null;
			} | null;
			project?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: string | null;
				  })
				| null;
			milestone?: {
				id?: string | null;
				type?: string | null;
			} | null;
			group?: {
				id?: string | null;
				type?: string | null;
			} | null;
			deal?: {
				id?: string | null;
				type?: string | null;
			} | null;
			location?:
				| (
						| {
								type?: string | null;
						  }
						| {
								type?: string | null;
								address?: {
									line_1?: string | null;
									postal_code?: string | null;
									city?: string | null;
									country?: string | null;
									area_level_two?:
										| ({
												id?: string | null;
												type?: string | null;
										  } & {
												type?: string | null;
										  })
										| null;
								} | null;
						  }
						| {
								type?: string | null;
								id?: string | null;
								address?: {
									line_1?: string | null;
									postal_code?: string | null;
									city?: string | null;
									country?: string | null;
									area_level_two?:
										| ({
												id?: string | null;
												type?: string | null;
										  } & {
												type?: string | null;
										  })
										| null;
								} | null;
						  }
				  )
				| null;
			customer_meeting_room?: {
				id?: string | null;
				type?: string | null;
			} | null;
			attendees?: Array<{
				type?: string | null;
				id?: string | null;
			}> | null;
			custom_fields?: Array<{
				definition?: {
					type?: string | null;
					id?: string | null;
				} | null;
				value?:
					| (
							| string
							| number
							| Array<string>
							| boolean
							| ({
									id?: string | null;
									type?: string | null;
							  } & {
									/** For related Teamleader objects */
									type?: string | null;
							  })
					  )
					| null;
			}> | null;
			status?: string | null;
			recurrence?: {
				id?: string | null;
				type?: string | null;
			} | null;
			workOrder?: {
				id?: string | null;
				type?: string | null;
			} | null;
		} | null;
	};
	'meetings.list': {
		data?: Array<{
			id?: string | null;
			title?: string | null;
			description?: string | null;
			created_at?: string | null;
			created_by?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: string | null;
				  })
				| null;
			scheduled_at?: string | null;
			duration?: {
				unit?: string | null;
				value?: number | null;
			} | null;
			/** Only included with request parameter `includes=tracked_time` */
			tracked_time?: {
				total?:
					| ({
							value?: number | null;
							unit?: string | null;
					  } & {
							unit?: string | null;
					  })
					| null;
			} | null;
			/** Only included with request parameter `includes=estimated_time` */
			estimated_time?: {
				total?:
					| ({
							value?: number | null;
							unit?: string | null;
					  } & {
							unit?: string | null;
					  })
					| null;
			} | null;
			customer?: {
				type?: string | null;
				id?: string | null;
			} | null;
			project?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: string | null;
				  })
				| null;
			milestone?: {
				id?: string | null;
				type?: string | null;
			} | null;
			group?: {
				id?: string | null;
				type?: string | null;
			} | null;
			attendees?: Array<{
				type?: string | null;
				id?: string | null;
			}> | null;
			status?: string | null;
			recurrence?: {
				id?: string | null;
				type?: string | null;
			} | null;
		}> | null;
	} & TeamleaderJsonValue;
	'meetings.schedule': {
		data?: {
			id?: string | null;
			type?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'meetings.update': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'migrate.getActivityTypeId': {
		data?: {
			id?: string | null;
			type?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'migrate.getId': {
		data?: {
			type?: string | null;
			id?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'migrate.getTaxRateId': {
		data?: {
			id?: string | null;
			type?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'notes.create': {
		data?: {
			id?: string | null;
			type?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'notes.delete': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'notes.list': {
		data?: Array<{
			id?: string | null;
			content?: string | null;
			subject?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: string | null;
				  })
				| null;
			added_at?: string | null;
		}> | null;
	} & TeamleaderJsonValue;
	'notes.update': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'orders.get': {
		data?: {
			id?: string | null;
			name?: string | null;
			order_date?: string | null;
			order_number?: number | null;
			delivery_date?: string | null;
			payment_term?:
				| ({
						type?: string | null;
						/** Modifier "X" for the above statements. Not required when type is 'cash'. */
						days?: number | null;
				  } & Record<string, TeamleaderJsonValue>)
				| null;
			grouped_lines?: Array<{
				section?: {
					title?: string | null;
				} | null;
				line_items?: Array<
					{
						product?: {
							id?: string | null;
							type?: string | null;
						} | null;
						quantity?: number | null;
						description?: string | null;
						/** Uses Markdown formatting */
						extended_description?: string | null;
						unit?: {
							id?: string | null;
							type?: string | null;
						} | null;
						unit_price?: Record<string, TeamleaderJsonValue> | null;
						tax?: {
							id?: string | null;
							type?: string | null;
						} | null;
						discount?: {
							value?: number | null;
							/** Values between 0 and 100 */
							type?: string | null;
						} | null;
						total?: {
							tax_exclusive?: {
								amount?: number | null;
								currency?: string | null;
							} | null;
							tax_exclusive_before_discount?: {
								amount?: number | null;
								currency?: string | null;
							} | null;
							tax_inclusive?: {
								amount?: number | null;
								currency?: string | null;
							} | null;
							tax_inclusive_before_discount?: {
								amount?: number | null;
								currency?: string | null;
							} | null;
						} | null;
					} & {
						/** These are ledger accounts */
						product_category?: {
							id?: string | null;
							type?: string | null;
						} | null;
						unit_price?:
							| ({
									amount?: number | null;
									tax?: string | null;
							  } & Record<string, TeamleaderJsonValue>)
							| null;
						project?:
							| ({
									id?: string | null;
									type?: string | null;
							  } & {
									type?: TeamleaderJsonValue | null;
							  })
							| null;
						group?:
							| ({
									id?: string | null;
									type?: string | null;
							  } & {
									type?: TeamleaderJsonValue | null;
							  })
							| null;
						purchase_price?: {
							amount?: number | null;
							currency?: string | null;
						} | null;
					}
				> | null;
			}> | null;
			total?: {
				tax_exclusive?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
				tax_inclusive?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
				purchase_price_tax_exclusive?:
					| ({
							amount?: number | null;
							currency?: string | null;
					  } & Record<string, TeamleaderJsonValue>)
					| null;
				purchase_price_tax_inclusive?:
					| ({
							amount?: number | null;
							currency?: string | null;
					  } & Record<string, TeamleaderJsonValue>)
					| null;
				taxes?: Array<{
					rate?: number | null;
					taxable?: {
						amount?: number | null;
						currency?: string | null;
					} | null;
					tax?: {
						amount?: number | null;
						currency?: string | null;
					} | null;
				}> | null;
			} | null;
			web_url?: string | null;
			supplier?: {
				type?: string | null;
				id?: string | null;
			} | null;
			department?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & Record<string, TeamleaderJsonValue>)
				| null;
			deal?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & Record<string, TeamleaderJsonValue>)
				| null;
			project?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & Record<string, TeamleaderJsonValue>)
				| null;
			assignee?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & Record<string, TeamleaderJsonValue>)
				| null;
			/** Only included with request parameter `includes=custom_fields` */
			custom_fields?: Array<{
				definition?: {
					type?: string | null;
					id?: string | null;
				} | null;
				value?:
					| (
							| string
							| number
							| Array<string>
							| boolean
							| ({
									id?: string | null;
									type?: string | null;
							  } & {
									/** For related Teamleader objects */
									type?: string | null;
							  })
					  )
					| null;
			}> | null;
		} | null;
	};
	'orders.list': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
			order_date?: string | null;
			order_number?: number | null;
			delivery_date?: string | null;
			payment_term?:
				| ({
						type?: string | null;
						/** Modifier "X" for the above statements. Not required when type is 'cash'. */
						days?: number | null;
				  } & Record<string, TeamleaderJsonValue>)
				| null;
			total?: {
				tax_exclusive?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
				tax_inclusive?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
				purchase_price_tax_exclusive?:
					| ({
							amount?: number | null;
							currency?: string | null;
					  } & Record<string, TeamleaderJsonValue>)
					| null;
				purchase_price_tax_inclusive?:
					| ({
							amount?: number | null;
							currency?: string | null;
					  } & Record<string, TeamleaderJsonValue>)
					| null;
				taxes?: Array<{
					rate?: number | null;
					taxable?: {
						amount?: number | null;
						currency?: string | null;
					} | null;
					tax?: {
						amount?: number | null;
						currency?: string | null;
					} | null;
				}> | null;
			} | null;
			web_url?: string | null;
			supplier?: {
				type?: string | null;
				id?: string | null;
			} | null;
			department?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & Record<string, TeamleaderJsonValue>)
				| null;
			deal?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & Record<string, TeamleaderJsonValue>)
				| null;
			project?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & Record<string, TeamleaderJsonValue>)
				| null;
			assignee?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & Record<string, TeamleaderJsonValue>)
				| null;
			/** Only included with request parameter `includes=custom_fields` */
			custom_fields?: Array<{
				definition?: {
					type?: string | null;
					id?: string | null;
				} | null;
				value?:
					| (
							| string
							| number
							| Array<string>
							| boolean
							| ({
									id?: string | null;
									type?: string | null;
							  } & {
									/** For related Teamleader objects */
									type?: string | null;
							  })
					  )
					| null;
			}> | null;
		}> | null;
	};
	'paymentMethods.list': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
			status?: string | null;
		}> | null;
	} & TeamleaderJsonValue;
	'paymentTerms.list': {
		data?: Array<{
			id?: string | null;
			/** * `cash` - Direct payment, often cash. * `end_of_month` - End of the month of Xth day after the invoice date. * `after_invoice_date` - X days after invoice date. */
			type?: string | null;
			/** Modifier "X" for the above statements. Not required when type is 'cash'. */
			days?: number | null;
		}> | null;
		meta?: {
			default?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'plannableItems.get': {
		data?: {
			id?: string | null;
			source?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: string | null;
				  })
				| null;
			total_duration?: {
				unit?: string | null;
				value?: number | null;
			} | null;
			planned_duration?: {
				unit?: string | null;
				value?: number | null;
			} | null;
			unplanned_duration?: {
				unit?: string | null;
				value?: number | null;
			} | null;
		} | null;
	} & TeamleaderJsonValue;
	'plannableItems.list': {
		data?: Array<{
			id?: string | null;
			source?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: string | null;
				  })
				| null;
			total_duration?: {
				unit?: string | null;
				value?: number | null;
			} | null;
			planned_duration?: {
				unit?: string | null;
				value?: number | null;
			} | null;
			unplanned_duration?: {
				unit?: string | null;
				value?: number | null;
			} | null;
		}> | null;
	} & TeamleaderJsonValue;
	'priceLists.list': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
			calculation_method?: string | null;
		}> | null;
	} & TeamleaderJsonValue;
	'productCategories.list': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
			ledgers?: Array<{
				department?: {
					id?: string | null;
					type?: string | null;
				} | null;
				ledger_account_number?: string | null;
			}> | null;
		}> | null;
	} & TeamleaderJsonValue;
	'products.create': {
		data?: {
			id?: string | null;
			type?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'products.delete': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'products.get': {
		data?: {
			id?: string | null;
			name?: string | null;
			/** The description of the product in Markdown */
			description?: string | null;
			code?: string | null;
			purchase_price?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			selling_price?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			unit?: {
				id?: string | null;
				type?: string | null;
			} | null;
			tax?: {
				id?: string | null;
				type?: string | null;
			} | null;
			/** Only included with request parameter `includes=suppliers` */
			suppliers?: Array<{
				supplier?: {
					type?: string | null;
					id?: string | null;
				} | null;
				purchase_price?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
				product_code?: string | null;
				minimum_order_amount?: number | null;
				classification?: string | null;
			}> | null;
			custom_fields?: Array<{
				definition?: {
					type?: string | null;
					id?: string | null;
				} | null;
				value?:
					| (
							| string
							| number
							| Array<string>
							| boolean
							| ({
									id?: string | null;
									type?: string | null;
							  } & {
									/** For related Teamleader objects */
									type?: string | null;
							  })
					  )
					| null;
			}> | null;
			price_list_prices?: Array<Array<TeamleaderJsonValue>> | null;
			/** These are ledger accounts */
			product_category?: {
				id?: string | null;
				type?: string | null;
			} | null;
			stock?:
				| ({
						amount?: number | null;
				  } & TeamleaderJsonValue)
				| null;
			configuration?: {
				/** Only available when stock management feature is enabled */
				stock_threshold?: {
					minimum?: number | null;
					action?: string | null;
				} | null;
			} | null;
			added_at?: string | null;
			updated_at?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'products.list': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
			/** The description of the product in Markdown */
			description?: string | null;
			code?: string | null;
			unit?: {
				id?: string | null;
				type?: string | null;
			} | null;
			added_at?: string | null;
			updated_at?: string | null;
			stock?:
				| ({
						amount?: number | null;
				  } & TeamleaderJsonValue)
				| null;
			configuration?: {
				/** Only available when stock management feature is enabled */
				stock_threshold?: {
					minimum?: number | null;
					action?: string | null;
				} | null;
			} | null;
		}> | null;
	} & TeamleaderJsonValue;
	'products.update': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'projectExternalParties.addToProject': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'projectExternalParties.delete': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'projectExternalParties.update': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'projectGroups.assign': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'projectGroups.create': {
		data?: {
			id?: string | null;
			type?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'projectGroups.delete': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'projectGroups.duplicate': {
		data?: {
			id?: string | null;
			type?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'projectGroups.get': {
		data?: {
			id?: string | null;
			project?: {
				id?: string | null;
				type?: string | null;
			} | null;
			title?: string | null;
			description?: string | null;
			color?: (string & TeamleaderJsonValue) | null;
			billing_method?: string | null;
			billing_status?: (string & TeamleaderJsonValue) | null;
			amount_billed?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			fixed_amount_billed?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			external_budget?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			external_budget_spent?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			internal_budget?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			price?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			fixed_price?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			calculated_price?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			cost?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			margin?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			/** `null` if the user does not have access to "Costs on projects" */
			margin_percentage?: number | null;
			assignees?: Array<{
				assignee?:
					| ({
							type?: string | null;
							id?: string | null;
					  } & {
							type?: string | null;
					  })
					| null;
				assign_type?: string | null;
			}> | null;
			start_date?: string | null;
			end_date?: string | null;
			/** The total of all time estimated for every item in this group. Value in seconds, rounded to the nearest minute. */
			time_estimated?:
				| ({
						value?: number | null;
						unit?: string | null;
				  } & {
						unit?: string | null;
				  })
				| null;
			/** The total of all time tracked for every item in this group. */
			time_tracked?:
				| ({
						value?: number | null;
						unit?: string | null;
				  } & {
						unit?: string | null;
				  })
				| null;
		} | null;
	} & TeamleaderJsonValue;
	'projectGroups.list': {
		data?: Array<{
			id?: string | null;
			project?: {
				id?: string | null;
				type?: string | null;
			} | null;
			title?: string | null;
			color?: (string & TeamleaderJsonValue) | null;
			billing_method?: string | null;
			billing_status?: (string & TeamleaderJsonValue) | null;
			amount_billed?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			fixed_amount_billed?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			external_budget?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			external_budget_spent?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			internal_budget?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			price?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			fixed_price?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			calculated_price?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			cost?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			margin?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			/** `null` if the user does not have access to "Costs on projects" */
			margin_percentage?: number | null;
			assignees?: Array<{
				assignee?:
					| ({
							type?: string | null;
							id?: string | null;
					  } & {
							type?: string | null;
					  })
					| null;
				assign_type?: string | null;
			}> | null;
			start_date?: string | null;
			end_date?: string | null;
			/** The total of all time estimated for every item in this group. Value in seconds, rounded to the nearest minute. */
			time_estimated?:
				| ({
						value?: number | null;
						unit?: string | null;
				  } & {
						unit?: string | null;
				  })
				| null;
			/** The total of all time tracked for every item in this group. */
			time_tracked?:
				| ({
						value?: number | null;
						unit?: string | null;
				  } & {
						unit?: string | null;
				  })
				| null;
		}> | null;
	} & TeamleaderJsonValue;
	'projectGroups.unassign': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'projectGroups.update': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'projectLines.addToGroup': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'projectLines.list': {
		data?: Array<{
			line?: {
				type?: string | null;
				id?: string | null;
			} | null;
			/** If null, this line is not a part of a group. */
			group?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: TeamleaderJsonValue | null;
				  })
				| null;
		}> | null;
	} & TeamleaderJsonValue;
	'projectLines.removeFromGroup': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'projectMaterials.assign': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'projectMaterials.create': {
		data?: {
			id?: string | null;
			type?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'projectMaterials.delete': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'projectMaterials.duplicate': {
		data?: {
			id?: string | null;
			type?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'projectMaterials.get': {
		data?: {
			id?: string | null;
			project?: {
				id?: string | null;
				type?: string | null;
			} | null;
			/** If `null`, the material is not in any group. */
			group?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: TeamleaderJsonValue | null;
				  })
				| null;
			title?: string | null;
			/** Can be `null`. */
			description?: string | null;
			status?: string | null;
			billing_method?: string | null;
			billing_status?: (string & TeamleaderJsonValue) | null;
			quantity?: number | null;
			quantity_estimated?: number | null;
			unit_price?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			unit_cost?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			/** `null` if the default unit is used */
			unit?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: TeamleaderJsonValue | null;
				  })
				| null;
			amount_billed?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			external_budget?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			external_budget_spent?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			internal_budget?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			price?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			fixed_price?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			cost?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			margin?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			/** `null` if the user does not have access to "Costs on projects" */
			margin_percentage?: number | null;
			assignees?: Array<
				{
					assignee?:
						| ({
								type?: string | null;
								id?: string | null;
						  } & {
								type?: string | null;
						  })
						| null;
					assign_type?: string | null;
				} & {
					assign_type?: string | null;
				}
			> | null;
			start_date?: string | null;
			end_date?: string | null;
			/** `null` if no product is coupled to the material */
			product?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: TeamleaderJsonValue | null;
				  })
				| null;
		} | null;
	} & TeamleaderJsonValue;
	'projectMaterials.list': {
		data?: Array<{
			id?: string | null;
			project?: {
				id?: string | null;
				type?: string | null;
			} | null;
			/** If `null`, the material is not in any group. */
			group?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: TeamleaderJsonValue | null;
				  })
				| null;
			title?: string | null;
			status?: string | null;
			billing_method?: string | null;
			billing_status?: (string & TeamleaderJsonValue) | null;
			quantity?: number | null;
			quantity_estimated?: number | null;
			unit_price?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			unit_cost?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			/** `null` if the default unit is used */
			unit?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: TeamleaderJsonValue | null;
				  })
				| null;
			amount_billed?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			external_budget?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			external_budget_spent?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			internal_budget?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			price?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			fixed_price?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			cost?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			margin?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			/** `null` if the user does not have access to "Costs on projects" */
			margin_percentage?: number | null;
			assignees?: Array<
				{
					assignee?:
						| ({
								type?: string | null;
								id?: string | null;
						  } & {
								type?: string | null;
						  })
						| null;
					assign_type?: string | null;
				} & {
					assign_type?: string | null;
				}
			> | null;
			start_date?: string | null;
			end_date?: string | null;
			/** `null` if no product is coupled to the material */
			product?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: TeamleaderJsonValue | null;
				  })
				| null;
		}> | null;
	} & TeamleaderJsonValue;
	'projectMaterials.unassign': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'projectMaterials.update': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'projectTasks.assign': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'projectTasks.create': {
		data?: {
			id?: string | null;
			type?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'projectTasks.delete': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'projectTasks.duplicate': {
		data?: {
			id?: string | null;
			type?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'projectTasks.get': {
		data?: {
			id?: string | null;
			project?: {
				id?: string | null;
				type?: string | null;
			} | null;
			/** If `null`, the task is not in any group. */
			group?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: TeamleaderJsonValue | null;
				  })
				| null;
			/** If null, the task does not have a specific work type. */
			work_type?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: TeamleaderJsonValue | null;
				  })
				| null;
			/** DEPRECATED - Use `work_type` instead. */
			task_type?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: TeamleaderJsonValue | null;
				  })
				| null;
			status?: string | null;
			title?: string | null;
			description?: string | null;
			billing_method?: string | null;
			billing_status?: (string & TeamleaderJsonValue) | null;
			custom_rate?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			amount_billed?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			/** Also known as "budget". Value set by user to compare with price. */
			external_budget?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			/** Simulated price if billing method were time_and_materials (dependent on type). */
			external_budget_spent?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			/** Also known as "cost budget". Value set by user to compare with cost. */
			internal_budget?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			price?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			unit_price?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			fixed_price?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			cost?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			unit_cost?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			margin?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			/** `null` if the user does not have access to "Costs on projects" */
			margin_percentage?: number | null;
			assignees?: Array<
				{
					assignee?:
						| ({
								type?: string | null;
								id?: string | null;
						  } & {
								type?: string | null;
						  })
						| null;
					assign_type?: string | null;
				} & {
					assign_type?: string | null;
				}
			> | null;
			start_date?: string | null;
			end_date?: string | null;
			/** Value in seconds, rounded to the nearest minute. */
			time_estimated?:
				| ({
						value?: number | null;
						unit?: string | null;
				  } & {
						unit?: string | null;
				  })
				| null;
			/** The total of all time tracked for this task. */
			time_tracked?:
				| ({
						value?: number | null;
						unit?: string | null;
				  } & {
						unit?: string | null;
				  })
				| null;
			custom_fields?: Array<{
				definition?: {
					type?: string | null;
					id?: string | null;
				} | null;
				value?:
					| (
							| string
							| number
							| Array<string>
							| boolean
							| ({
									id?: string | null;
									type?: string | null;
							  } & {
									/** For related Teamleader objects */
									type?: string | null;
							  })
					  )
					| null;
			}> | null;
		} | null;
	} & TeamleaderJsonValue;
	'projectTasks.list': {
		data?: Array<{
			id?: string | null;
			project?: {
				id?: string | null;
				type?: string | null;
			} | null;
			/** If `null`, the task is not in any group. */
			group?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: TeamleaderJsonValue | null;
				  })
				| null;
			/** If null, the task does not have a specific work type. */
			work_type?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: TeamleaderJsonValue | null;
				  })
				| null;
			/** DEPRECATED - Use `work_type` instead. */
			task_type?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: TeamleaderJsonValue | null;
				  })
				| null;
			status?: string | null;
			title?: string | null;
			billing_method?: string | null;
			billing_status?: (string & TeamleaderJsonValue) | null;
			custom_rate?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			amount_billed?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			/** Also known as "budget". Value set by user to compare with price. */
			external_budget?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			/** Simulated price if billing method were time_and_materials (dependent on type). */
			external_budget_spent?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			/** Also known as "cost budget". Value set by user to compare with cost. */
			internal_budget?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			price?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			unit_price?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			fixed_price?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			cost?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			unit_cost?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			margin?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			/** `null` if the user does not have access to "Costs on projects" */
			margin_percentage?: number | null;
			assignees?: Array<
				{
					assignee?:
						| ({
								type?: string | null;
								id?: string | null;
						  } & {
								type?: string | null;
						  })
						| null;
					assign_type?: string | null;
				} & {
					assign_type?: string | null;
				}
			> | null;
			start_date?: string | null;
			end_date?: string | null;
			/** Value in seconds, rounded to the nearest minute. */
			time_estimated?:
				| ({
						value?: number | null;
						unit?: string | null;
				  } & {
						unit?: string | null;
				  })
				| null;
			/** The total of all time tracked for this task. */
			time_tracked?:
				| ({
						value?: number | null;
						unit?: string | null;
				  } & {
						unit?: string | null;
				  })
				| null;
		}> | null;
	} & TeamleaderJsonValue;
	'projectTasks.unassign': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'projectTasks.update': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'projects.addCustomer': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'projects.addDeal': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'projects.addOwner': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'projects.addQuotation': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'projects.assign': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'projects.close': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'projects.create': {
		data?: {
			id?: string | null;
			type?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'projects.delete': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'projects.duplicate': {
		data?: {
			id?: string | null;
			type?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'projects.get': {
		data?: {
			id?: string | null;
			/** Positive, sequential integer representing the index of the project for the account */
			project_key?: number | null;
			title?: string | null;
			description?: string | null;
			status?: string | null;
			update_rights?: string | null;
			billing_method?: string | null;
			/** Value in seconds, rounded to the nearest minute */
			time_budget?:
				| ({
						value?: number | null;
						unit?: string | null;
				  } & {
						unit?: string | null;
				  })
				| null;
			time_tracked?:
				| ({
						value?: number | null;
						unit?: string | null;
				  } & {
						unit?: string | null;
				  })
				| null;
			amount_billed?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			fixed_amount_billed?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			amount_paid?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			external_budget?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			task_external_budget_spent?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			material_external_budget_spent?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			external_budget_spent?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			internal_budget?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			price?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			fixed_price?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			calculated_price?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			cost?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			margin?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			/** `null` if the user does not have access to "Costs on projects" */
			margin_percentage?: number | null;
			start_date?: string | null;
			end_date?: string | null;
			purchase_order_number?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			company_entity?: {
				id?: string | null;
				type?: string | null;
			} | null;
			owners?: Array<{
				id?: string | null;
				type?: string | null;
			}> | null;
			color?: (string & TeamleaderJsonValue) | null;
			assignees?: Array<{
				assignee?:
					| ({
							type?: string | null;
							id?: string | null;
					  } & {
							type?: string | null;
					  })
					| null;
				assign_type?: string | null;
			}> | null;
			customers?: Array<{
				type?: string | null;
				id?: string | null;
			}> | null;
			deals?: Array<{
				id?: string | null;
				type?: string | null;
			}> | null;
			quotations?: Array<{
				id?: string | null;
				type?: string | null;
			}> | null;
			custom_user_rates?: Array<{
				user?: {
					id?: string | null;
					type?: string | null;
				} | null;
				custom_rate?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
			}> | null;
			/** Auto-increment custom fields are not supported on projects. */
			custom_fields?: Array<{
				definition?: {
					type?: string | null;
					id?: string | null;
				} | null;
				value?:
					| (
							| string
							| number
							| Array<string>
							| boolean
							| ({
									id?: string | null;
									type?: string | null;
							  } & {
									/** For related Teamleader objects */
									type?: string | null;
							  })
					  )
					| null;
			}> | null;
			/** Only included if `legacy_project` is in the optional includes. `null` if there is no corresponding legacy project */
			legacy_project?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: string | null;
				  })
				| null;
			external_parties?: Array<{
				id?: string | null;
				customer?: {
					type?: string | null;
					id?: string | null;
				} | null;
				function?: string | null;
				sub_function?: string | null;
			}> | null;
		} | null;
	} & TeamleaderJsonValue;
	'projects.list': {
		data?: Array<{
			id?: string | null;
			/** Positive, sequential integer representing the index of the project for the account */
			project_key?: number | null;
			title?: string | null;
			description?: string | null;
			status?: string | null;
			billing_method?: string | null;
			/** Value in seconds, rounded to the nearest minute */
			time_budget?:
				| ({
						value?: number | null;
						unit?: string | null;
				  } & {
						unit?: string | null;
				  })
				| null;
			/** Combined value of all time estimated by lines linked to project, value in seconds, rounded to the nearest minute. */
			time_estimated?:
				| ({
						value?: number | null;
						unit?: string | null;
				  } & {
						unit?: string | null;
				  })
				| null;
			time_tracked?:
				| ({
						value?: number | null;
						unit?: string | null;
				  } & {
						unit?: string | null;
				  })
				| null;
			amount_billed?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			/** Price of the project minus the amount billed. */
			amount_unbilled?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			fixed_amount_billed?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			amount_paid?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			/** Also known as "budget". Value set by user to compare with price. */
			external_budget?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			/** Simulated price if billing method were time_and_materials (dependent on type). */
			external_budget_spent?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			internal_budget?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			price?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			fixed_price?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			calculated_price?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			cost?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			margin?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			/** `null` if the user does not have access to "Costs on projects" */
			margin_percentage?: number | null;
			start_date?: string | null;
			end_date?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			company_entity?: {
				id?: string | null;
				type?: string | null;
			} | null;
			owners?: Array<{
				id?: string | null;
				type?: string | null;
			}> | null;
			color?: (string & TeamleaderJsonValue) | null;
			assignees?: Array<{
				assignee?:
					| ({
							type?: string | null;
							id?: string | null;
					  } & {
							type?: string | null;
					  })
					| null;
				assign_type?: string | null;
			}> | null;
			customers?: Array<{
				type?: string | null;
				id?: string | null;
			}> | null;
			deals?: Array<{
				id?: string | null;
				type?: string | null;
			}> | null;
			quotations?: Array<{
				id?: string | null;
				type?: string | null;
			}> | null;
			/** Only included if `legacy_project` is in the optional includes. `null` if there is no corresponding legacy project */
			legacy_project?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: string | null;
				  })
				| null;
			/** Only included with request parameter `includes=custom_fields` */
			custom_fields?: Array<{
				definition?: {
					type?: string | null;
					id?: string | null;
				} | null;
				value?:
					| (
							| string
							| number
							| Array<string>
							| boolean
							| ({
									id?: string | null;
									type?: string | null;
							  } & {
									/** For related Teamleader objects */
									type?: string | null;
							  })
					  )
					| null;
			}> | null;
		}> | null;
		meta?:
			| ({
					page?: {
						size?: number | null;
						number?: number | null;
					} | null;
					matches?: number | null;
			  } & TeamleaderJsonValue)
			| null;
	} & TeamleaderJsonValue;
	'projects.removeCustomer': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'projects.removeDeal': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'projects.removeOwner': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'projects.removeQuotation': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'projects.reopen': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'projects.unassign': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'projects.update': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'quotations.accept': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'quotations.create': {
		data?: {
			id?: string | null;
			type?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'quotations.delete': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'quotations.download': {
		data?: {
			/** A temporary url where the requested file can be downloaded */
			location?: string | null;
			/** Expiration time of the temporary download link */
			expires?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'quotations.get': {
		data?: {
			id?: string | null;
			deal?: {
				id?: string | null;
				type?: string | null;
			} | null;
			grouped_lines?: Array<{
				section?: {
					title?: string | null;
				} | null;
				line_items?: Array<
					{
						product?: {
							id?: string | null;
							type?: string | null;
						} | null;
						quantity?: number | null;
						description?: string | null;
						/** Uses Markdown formatting */
						extended_description?: string | null;
						unit?: {
							id?: string | null;
							type?: string | null;
						} | null;
						unit_price?: Record<string, TeamleaderJsonValue> | null;
						tax?: {
							id?: string | null;
							type?: string | null;
						} | null;
						discount?: {
							value?: number | null;
							/** Values between 0 and 100 */
							type?: string | null;
						} | null;
						total?: {
							tax_exclusive?: {
								amount?: number | null;
								currency?: string | null;
							} | null;
							tax_exclusive_before_discount?: {
								amount?: number | null;
								currency?: string | null;
							} | null;
							tax_inclusive?: {
								amount?: number | null;
								currency?: string | null;
							} | null;
							tax_inclusive_before_discount?: {
								amount?: number | null;
								currency?: string | null;
							} | null;
						} | null;
					} & {
						extended_description?: string | null;
						unit_price?:
							| ({
									amount?: number | null;
									currency?: string | null;
							  } & Record<string, TeamleaderJsonValue> & {
										tax?: string | null;
									} & Record<string, TeamleaderJsonValue>)
							| null;
						purchase_price?: {
							amount?: number | null;
							currency?: string | null;
						} | null;
						periodicity?: {
							unit?: string | null;
							period?: number | null;
						} | null;
					}
				> | null;
			}> | null;
			currency?: string | null;
			currency_exchange_rate?: {
				from?: (string & TeamleaderJsonValue) | null;
				to?: (string & TeamleaderJsonValue) | null;
				rate?: number | null;
			} | null;
			/** Uses Markdown formatting */
			text?: string | null;
			total?: {
				tax_exclusive?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
				tax_inclusive?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
				taxes?: Array<{
					rate?: number | null;
					taxable?: {
						amount?: number | null;
						currency?: string | null;
					} | null;
					tax?: {
						amount?: number | null;
						currency?: string | null;
					} | null;
				}> | null;
				purchase_price?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
			} | null;
			discounts?: Array<{
				/** Values between 0 and 100 */
				type?: string | null;
				value?: number | null;
				description?: string | null;
			}> | null;
			created_at?: string | null;
			updated_at?: string | null;
			status?: string | null;
			name?: string | null;
			document_template?: {
				id?: string | null;
				type?: string | null;
			} | null;
			expiry?:
				| ({
						expires_after?: string | null;
						action_after_expiry?: string | null;
				  } & TeamleaderJsonValue)
				| null;
		} | null;
	} & TeamleaderJsonValue;
	'quotations.list': {
		data?: Array<{
			id?: string | null;
			deal?: {
				id?: string | null;
				type?: string | null;
			} | null;
			currency_exchange_rate?: {
				from?: (string & TeamleaderJsonValue) | null;
				to?: (string & TeamleaderJsonValue) | null;
				rate?: number | null;
			} | null;
			total?: {
				tax_exclusive?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
				tax_inclusive?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
				taxes?: Array<{
					rate?: number | null;
					taxable?: {
						amount?: number | null;
						currency?: string | null;
					} | null;
					tax?: {
						amount?: number | null;
						currency?: string | null;
					} | null;
				}> | null;
				purchase_price?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
			} | null;
			created_at?: string | null;
			updated_at?: string | null;
			status?: string | null;
			name?: string | null;
			expiry?:
				| ({
						expires_after?: string | null;
						action_after_expiry?: string | null;
				  } & TeamleaderJsonValue)
				| null;
		}> | null;
	} & TeamleaderJsonValue;
	'quotations.send': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'quotations.update': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'receipts.approve': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'receipts.create': {
		data?:
			| ({
					id?: string | null;
					type?: string | null;
			  } & {
					type?: TeamleaderJsonValue | null;
					id?: TeamleaderJsonValue | null;
			  })
			| null;
	};
	'receipts.delete': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'receipts.get': {
		data?: {
			id?: string | null;
			title?: string | null;
			origin?: {
				type?: string | null;
				id?: string | null;
			} | null;
			supplier?: {
				type?: string | null;
				id?: string | null;
			} | null;
			document_number?: string | null;
			receipt_date?: string | null;
			currency?: {
				code?: string | null;
			} | null;
			total?: {
				tax_inclusive?: {
					amount?: number | null;
				} | null;
			} | null;
			company_entity?: {
				type?: string | null;
				id?: string | null;
			} | null;
			file?: {
				type?: string | null;
				id?: string | null;
			} | null;
			review_status?: string | null;
			payment_status?: string | null;
		} | null;
	};
	'receipts.listPayments': {
		data?: Array<{
			id?: string | null;
			payment?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			paid_at?: string | null;
			payment_method?: {
				type?: string | null;
				id?: string | null;
			} | null;
			remark?: string | null;
		}> | null;
		meta?: {
			total?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
		} | null;
	};
	'receipts.markAsPendingReview': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'receipts.refuse': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'receipts.registerPayment': {
		data?: {
			type?: string | null;
			id?: string | null;
		} | null;
	};
	'receipts.removePayment':
		| TeamleaderJsonValue
		| {
				/** Teamleader accepted the call; it answered with no body. */ success: true;
		  };
	'receipts.sendToBookkeeping': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'receipts.update': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'receipts.updatePayment':
		| TeamleaderJsonValue
		| {
				/** Teamleader accepted the call; it answered with no body. */ success: true;
		  };
	'reservations.create': {
		data?: {
			id?: string | null;
			type?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'reservations.delete': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'reservations.list': {
		data?: Array<{
			id?: string | null;
			plannable_item?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: string | null;
				  })
				| null;
			date?: string | null;
			duration?: {
				unit?: string | null;
				value?: number | null;
			} | null;
			assignee?:
				| ({
						type?: string | null;
						id?: string | null;
				  } & {
						type?: string | null;
				  })
				| null;
			origin?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: string | null;
				  })
				| null;
		}> | null;
	} & TeamleaderJsonValue;
	'reservations.update': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'subscriptions.create': {
		data?: {
			id?: string | null;
			type?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'subscriptions.deactivate': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'subscriptions.get': {
		data?: {
			id?: string | null;
			title?: string | null;
			/** Uses Markdown formatting */
			note?: string | null;
			invoice_content?: string | (null & TeamleaderJsonValue) | null;
			status?: string | null;
			department?: {
				id?: string | null;
				type?: string | null;
			} | null;
			invoicee?: {
				customer?: {
					type?: string | null;
					id?: string | null;
				} | null;
				for_attention_of?: {
					name?: string | null;
					contact?: {
						id?: string | null;
						type?: string | null;
					} | null;
				} | null;
			} | null;
			project?: {
				id?: string | null;
				type?: string | null;
			} | null;
			next_renewal_date?: string | null;
			total?: {
				tax_exclusive?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
				tax_inclusive?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
				taxes?: Array<{
					rate?: number | null;
					taxable?: {
						amount?: number | null;
						currency?: string | null;
					} | null;
					tax?: {
						amount?: number | null;
						currency?: string | null;
					} | null;
				}> | null;
			} | null;
			web_url?: string | null;
			starts_on?: string | null;
			ends_on?: string | null;
			billing_cycle?:
				| ({
						periodicity?: {
							unit?: string | null;
							period?: number | null;
						} | null;
						days_in_advance?: number | null;
				  } & TeamleaderJsonValue)
				| null;
			payment_term?: {
				type?: string | null;
				/** Modifier "X" for the above statements. Not required when type is 'cash'. */
				days?: number | null;
			} | null;
			grouped_lines?: Array<{
				section?: {
					title?: string | null;
				} | null;
				line_items?: Array<
					{
						product?: {
							id?: string | null;
							type?: string | null;
						} | null;
						quantity?: number | null;
						description?: string | null;
						/** Uses Markdown formatting */
						extended_description?: string | null;
						unit?: {
							id?: string | null;
							type?: string | null;
						} | null;
						unit_price?: Record<string, TeamleaderJsonValue> | null;
						tax?: {
							id?: string | null;
							type?: string | null;
						} | null;
						discount?: {
							value?: number | null;
							/** Values between 0 and 100 */
							type?: string | null;
						} | null;
						total?: {
							tax_exclusive?: {
								amount?: number | null;
								currency?: string | null;
							} | null;
							tax_exclusive_before_discount?: {
								amount?: number | null;
								currency?: string | null;
							} | null;
							tax_inclusive?: {
								amount?: number | null;
								currency?: string | null;
							} | null;
							tax_inclusive_before_discount?: {
								amount?: number | null;
								currency?: string | null;
							} | null;
						} | null;
					} & {
						/** These are ledger accounts */
						product_category?: {
							id?: string | null;
							type?: string | null;
						} | null;
						unit_price?:
							| ({
									amount?: number | null;
									tax?: string | null;
							  } & Record<string, TeamleaderJsonValue>)
							| null;
						withheld_tax?: {
							id?: string | null;
							type?: string | null;
						} | null;
					}
				> | null;
			}> | null;
			invoice_generation?: {
				action?: string | null;
				/** Only provided when action is "book_and_send". */
				sending_methods?: Array<{
					method?: string | null;
				}> | null;
				payment_method?: string | null;
			} | null;
			custom_fields?: Array<{
				definition?: {
					type?: string | null;
					id?: string | null;
				} | null;
				value?:
					| (
							| string
							| number
							| Array<string>
							| boolean
							| ({
									id?: string | null;
									type?: string | null;
							  } & {
									/** For related Teamleader objects */
									type?: string | null;
							  })
					  )
					| null;
			}> | null;
			document_template?: {
				id?: string | null;
				type?: string | null;
			} | null;
			currency?: string | null;
			purchase_order_number?: string | null;
			delivery_information?: {
				type?: string | null;
				number_of_days_after_invoice_date?: number | null;
			} | null;
			created_at?: string | null;
		} | null;
	};
	'subscriptions.list': {
		data?: Array<{
			id?: string | null;
			title?: string | null;
			/** Uses Markdown formatting */
			note?: string | null;
			invoice_content?: string | (null & TeamleaderJsonValue) | null;
			status?: string | null;
			department?: {
				id?: string | null;
				type?: string | null;
			} | null;
			invoicee?: {
				customer?: {
					type?: string | null;
					id?: string | null;
				} | null;
				for_attention_of?: {
					name?: string | null;
					contact?: {
						id?: string | null;
						type?: string | null;
					} | null;
				} | null;
			} | null;
			project?: {
				id?: string | null;
				type?: string | null;
			} | null;
			starts_on?: string | null;
			ends_on?: string | null;
			next_renewal_date?: string | null;
			billing_cycle?: {
				periodicity?: {
					unit?: string | null;
					period?: number | null;
				} | null;
				days_in_advance?: number | null;
			} | null;
			total?: {
				tax_exclusive?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
				tax_inclusive?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
				taxes?: Array<{
					rate?: number | null;
					taxable?: {
						amount?: number | null;
						currency?: string | null;
					} | null;
					tax?: {
						amount?: number | null;
						currency?: string | null;
					} | null;
				}> | null;
			} | null;
			web_url?: string | null;
			purchase_order_number?: string | null;
			delivery_information?: {
				type?: string | null;
				number_of_days_after_invoice_date?: number | null;
			} | null;
			created_at?: string | null;
		}> | null;
	};
	'subscriptions.update': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'tags.list': {
		data?: Array<{
			tag?: string | null;
		}> | null;
	} & TeamleaderJsonValue;
	'tasks.complete': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.create': {
		data?: {
			id?: string | null;
			type?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'tasks.delete': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.get': {
		data?: {
			id?: string | null;
			title?: string | null;
			description?: string | null;
			completed?: boolean | null;
			completed_at?: string | null;
			due_on?: string | null;
			estimated_duration?: {
				unit?: string | null;
				value?: number | null;
			} | null;
			work_type?: {
				id?: string | null;
				type?: string | null;
			} | null;
			/** Null if the task is unassigned */
			assignee?:
				| ({
						type?: string | null;
						id?: string | null;
				  } & {
						type?: string | null;
				  })
				| null;
			customer?: {
				type?: string | null;
				id?: string | null;
			} | null;
			milestone?: {
				id?: string | null;
				type?: string | null;
			} | null;
			deal?: {
				id?: string | null;
				type?: string | null;
			} | null;
			project?: {
				id?: string | null;
				type?: string | null;
			} | null;
			ticket?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: TeamleaderJsonValue | null;
				  })
				| null;
			/** The task in a nextgen project that this task is linked to. Null if the task is not linked to a nextgen task. */
			nextgen_task?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: TeamleaderJsonValue | null;
				  })
				| null;
			custom_fields?: Array<{
				definition?: {
					type?: string | null;
					id?: string | null;
				} | null;
				value?:
					| (
							| string
							| number
							| Array<string>
							| boolean
							| ({
									id?: string | null;
									type?: string | null;
							  } & {
									/** For related Teamleader objects */
									type?: string | null;
							  })
					  )
					| null;
			}> | null;
			priority?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'tasks.list': {
		data?: Array<{
			id?: string | null;
			title?: string | null;
			description?: string | null;
			completed?: boolean | null;
			completed_at?: string | null;
			due_on?: string | null;
			added_at?: string | null;
			estimated_duration?: {
				unit?: string | null;
				value?: number | null;
			} | null;
			work_type?: {
				id?: string | null;
				type?: string | null;
			} | null;
			/** Null if the task is unassigned */
			assignee?:
				| ({
						type?: string | null;
						id?: string | null;
				  } & {
						type?: string | null;
				  })
				| null;
			customer?: {
				type?: string | null;
				id?: string | null;
			} | null;
			milestone?: {
				id?: string | null;
				type?: string | null;
			} | null;
			deal?: {
				id?: string | null;
				type?: string | null;
			} | null;
			project?: {
				id?: string | null;
				type?: string | null;
			} | null;
			ticket?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: TeamleaderJsonValue | null;
				  })
				| null;
			priority?: string | null;
		}> | null;
	} & TeamleaderJsonValue;
	'tasks.reopen': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.schedule': {
		data?: {
			id?: string | null;
			type?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'tasks.update': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'taxRates.list': {
		data?: Array<{
			id?: string | null;
			description?: string | null;
			rate?: number | null;
			department?: {
				id?: string | null;
				type?: string | null;
			} | null;
		}> | null;
		meta?:
			| ({
					page?: {
						size?: number | null;
						number?: number | null;
					} | null;
					matches?: number | null;
			  } & TeamleaderJsonValue)
			| null;
	} & TeamleaderJsonValue;
	'teams.list': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
			team_lead?: {
				id?: string | null;
				type?: string | null;
			} | null;
			members?: Array<{
				id?: string | null;
				type?: string | null;
			}> | null;
		}> | null;
	} & TeamleaderJsonValue;
	'ticketStatus.list': {
		data?: Array<{
			id?: string | null;
			status?: string | null;
			/** Only available for `custom` type of status. */
			label?: string | null;
		}> | null;
	} & TeamleaderJsonValue;
	'tickets.addInternalMessage': {
		data?: {
			id?: string | null;
			type?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'tickets.addReply': {
		data?: {
			id?: string | null;
			type?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'tickets.create': {
		data?: {
			id?: string | null;
			type?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'tickets.get': {
		id?: string | null;
		reference?: number | null;
		subject?: string | null;
		status?: {
			id?: string | null;
			type?: string | null;
		} | null;
		/** Null if unassigned */
		assignee?: {
			type?: string | null;
			id?: string | null;
		} | null;
		created_at?: string | null;
		closed_at?: string | null;
		customer?: {
			type?: string | null;
			id?: string | null;
		} | null;
		participant?: {
			customer?: {
				id?: string | null;
				type?: string | null;
			} | null;
		} | null;
		last_message_at?: string | null;
		description?: string | null;
		project?: {
			id?: string | null;
			type?: string | null;
		} | null;
		milestone?: {
			id?: string | null;
			type?: string | null;
		} | null;
		custom_fields?: Array<{
			definition?: {
				type?: string | null;
				id?: string | null;
			} | null;
			value?:
				| (
						| string
						| number
						| Array<string>
						| boolean
						| ({
								id?: string | null;
								type?: string | null;
						  } & {
								/** For related Teamleader objects */
								type?: string | null;
						  })
				  )
				| null;
		}> | null;
	} & TeamleaderJsonValue;
	'tickets.getMessage': {
		message_id?: string | null;
		/** Uses HTML formatting */
		body?: string | null;
		/** Uses HTML formatting */
		raw_body?: string | null;
		created_at?: string | null;
		sent_by?: {
			type?: string | null;
			id?: string | null;
		} | null;
		ticket?: {
			id?: string | null;
			type?: string | null;
		} | null;
		attachments?: Array<{
			id?: string | null;
			type?: string | null;
		}> | null;
		type?: string | null;
	} & TeamleaderJsonValue;
	'tickets.importMessage': {
		data?: {
			id?: string | null;
			type?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'tickets.list': {
		data?: Array<{
			id?: string | null;
			reference?: number | null;
			subject?: string | null;
			status?: {
				id?: string | null;
				type?: string | null;
			} | null;
			/** Null if unassigned */
			assignee?: {
				type?: string | null;
				id?: string | null;
			} | null;
			created_at?: string | null;
			closed_at?: string | null;
			customer?: {
				type?: string | null;
				id?: string | null;
			} | null;
			participant?: {
				customer?: {
					id?: string | null;
					type?: string | null;
				} | null;
			} | null;
			project?: {
				id?: string | null;
				type?: string | null;
			} | null;
			milestone?: {
				id?: string | null;
				type?: string | null;
			} | null;
			last_message_at?: string | null;
		}> | null;
	} & TeamleaderJsonValue;
	'tickets.listMessages': {
		data?: Array<{
			message_id?: string | null;
			/** Uses HTML formatting */
			body?: string | null;
			type?: string | null;
			created_at?: string | null;
			sent_by?: {
				type?: string | null;
				id?: string | null;
			} | null;
			attachments?: Array<{
				id?: string | null;
				type?: string | null;
			}> | null;
		}> | null;
		meta?:
			| ({
					page?: {
						size?: number | null;
						number?: number | null;
					} | null;
					matches?: number | null;
			  } & TeamleaderJsonValue)
			| null;
	} & TeamleaderJsonValue;
	'tickets.update': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'timeTracking.create': {
		data?: {
			id?: string | null;
			type?: string | null;
		} | null;
	};
	'timeTracking.delete': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'timeTracking.get': {
		data?: {
			id?: string | null;
			user?: {
				id?: string | null;
				type?: string | null;
			} | null;
			work_type?: {
				id?: string | null;
				type?: string | null;
			} | null;
			started_on?: string | null;
			started_at?: string | null;
			ended_at?: string | null;
			/** In seconds */
			duration?: number | null;
			description?: string | null;
			subject?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: string | null;
				  })
				| null;
			invoiceable?: boolean | null;
			/** If true, the freeze time window has passed since creating it */
			locked?: boolean | null;
			billing_info?: {
				type?: string | null;
				invoice?: {
					id?: string | null;
					type?: string | null;
				} | null;
			} | null;
			/** Only included with request parameter `includes=materials` */
			materials?: Array<{
				product?: {
					id?: string | null;
					type?: string | null;
				} | null;
				description?: string | null;
				unit_price?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
				quantity?: number | null;
			}> | null;
			/** Only included with request parameter `includes=relates_to` */
			relates_to?: Array<
				{
					id?: string | null;
					type?: string | null;
				} & {
					type?: string | null;
				}
			> | null;
			/** Only included for users with access to invoicing */
			hourly_rate?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
		} | null;
		meta?: {
			/** If true, the current user can update the entry even if it is locked */
			updatable?: boolean | null;
		} | null;
	} & TeamleaderJsonValue;
	'timeTracking.list': {
		data?: Array<{
			id?: string | null;
			user?: {
				id?: string | null;
				type?: string | null;
			} | null;
			work_type?: {
				id?: string | null;
				type?: string | null;
			} | null;
			started_on?: string | null;
			started_at?: string | null;
			ended_at?: string | null;
			/** In seconds */
			duration?: number | null;
			description?: string | null;
			subject?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: string | null;
				  })
				| null;
			invoiceable?: boolean | null;
			billing_info?: {
				type?: string | null;
				invoice?: {
					id?: string | null;
					type?: string | null;
				} | null;
			} | null;
			/** Only included with request parameter `includes=materials` */
			materials?: Array<{
				product?: {
					id?: string | null;
					type?: string | null;
				} | null;
				description?: string | null;
				unit_price?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
				quantity?: number | null;
			}> | null;
			/** Only included with request parameter `includes=relates_to` */
			relates_to?: Array<
				{
					id?: string | null;
					type?: string | null;
				} & {
					type?: string | null;
				}
			> | null;
			/** Only included for users with access to invoicing */
			hourly_rate?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
		}> | null;
	} & TeamleaderJsonValue;
	'timeTracking.resume': {
		data?: {
			id?: string | null;
			type?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'timeTracking.update': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'timers.getCurrent': {
		data?: {
			id?: string | null;
			user?: {
				id?: string | null;
				type?: string | null;
			} | null;
			work_type?: {
				id?: string | null;
				type?: string | null;
			} | null;
			started_at?: string | null;
			description?: string | null;
			subject?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: string | null;
				  })
				| null;
			invoiceable?: boolean | null;
		} | null;
	} & TeamleaderJsonValue;
	'timers.start': {
		data?: {
			id?: string | null;
			type?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'timers.stop': {
		data?: {
			id?: string | null;
			type?: string | null;
		} | null;
	} & TeamleaderJsonValue;
	'timers.update': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'unitsOfMeasure.list': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
		}> | null;
	} & TeamleaderJsonValue;
	'userAvailability.getDaily': {
		data?: Array<{
			user?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: string | null;
				  })
				| null;
			availabilities?: Array<{
				date?: string | null;
				availability?: {
					/** Total available time based on working hours */
					gross_time_available?: {
						unit?: string | null;
						value?: number | null;
					} | null;
					/** Gross time available minus days off */
					net_time_available?: {
						unit?: string | null;
						value?: number | null;
					} | null;
					planned_time?: {
						unit?: string | null;
						value?: number | null;
					} | null;
					unplanned_time?: {
						unit?: string | null;
						value?: number | null;
					} | null;
				} | null;
			}> | null;
		}> | null;
	} & TeamleaderJsonValue;
	'userAvailability.getTotal': {
		data?: Array<{
			user?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: string | null;
				  })
				| null;
			availability?: {
				/** Total available time based on working hours */
				gross_time_available?: {
					unit?: string | null;
					value?: number | null;
				} | null;
				/** Gross time available minus days off */
				net_time_available?: {
					unit?: string | null;
					value?: number | null;
				} | null;
				planned_time?: {
					unit?: string | null;
					value?: number | null;
				} | null;
				unplanned_time?: {
					unit?: string | null;
					value?: number | null;
				} | null;
			} | null;
		}> | null;
	} & TeamleaderJsonValue;
	'userSchedules.list': {
		data?: Array<{
			user?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: string | null;
				  })
				| null;
			/** The working schedule expanded per day over the requested range. Non-working days are omitted. */
			schedule?: Array<{
				/** The day in `YYYY-MM-DD` format. */
				date?: string | null;
				periods?: Array<{
					type?: string | null;
					start?: {
						/** The time of day in 24-hour hh:mm format. The time will be reported in the user's time zone. */
						time?: string | null;
					} | null;
					end?: {
						/** The time of day in 24-hour hh:mm format. The time will be reported in the user's time zone. */
						time?: string | null;
					} | null;
				}> | null;
			}> | null;
		}> | null;
		meta?:
			| ({
					page?: {
						size?: number | null;
						number?: number | null;
					} | null;
					matches?: number | null;
			  } & TeamleaderJsonValue)
			| null;
	} & TeamleaderJsonValue;
	'users.get': {
		data?: {
			id?: string | null;
			account?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: string | null;
				  })
				| null;
			first_name?: string | null;
			last_name?: string | null;
			email?: string | null;
			telephones?: Array<{
				type?: string | null;
				number?: string | null;
			}> | null;
			language?: (string & TeamleaderJsonValue) | null;
			function?: string | null;
			time_zone?: string | null;
			status?: string | null;
			teams?: Array<
				{
					id?: string | null;
					type?: string | null;
				} & {
					type?: string | null;
				}
			> | null;
			external_rate?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
		} | null;
	} & TeamleaderJsonValue;
	'users.getMe': {
		data?: {
			id?: string | null;
			account?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: string | null;
				  })
				| null;
			first_name?: string | null;
			last_name?: string | null;
			email?: string | null;
			email_verification_status?: string | null;
			telephones?: Array<{
				type?: string | null;
				number?: string | null;
			}> | null;
			language?: (string & TeamleaderJsonValue) | null;
			function?: string | null;
			time_zone?: string | null;
			preferences?: {
				invoiceable?: boolean | null;
				historic_time_tracking_limit?: {
					unit?: string | null;
					value?: number | null;
				} | null;
				whitelabeling?: boolean | null;
			} | null;
			teams?: Array<
				{
					id?: string | null;
					type?: string | null;
				} & {
					type?: string | null;
				}
			> | null;
		} | null;
	} & TeamleaderJsonValue;
	'users.list': {
		data?: Array<{
			id?: string | null;
			account?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: string | null;
				  })
				| null;
			first_name?: string | null;
			last_name?: string | null;
			email?: string | null;
			telephones?: Array<{
				type?: string | null;
				number?: string | null;
			}> | null;
			language?: string | null;
			function?: string | null;
			status?: string | null;
			teams?: Array<
				{
					id?: string | null;
					type?: string | null;
				} & {
					type?: string | null;
				}
			> | null;
		}> | null;
	} & TeamleaderJsonValue;
	'users.listDaysOff': {
		data?: Array<{
			id?: string | null;
			starts_at?: string | null;
			ends_at?: string | null;
			user?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: string | null;
				  })
				| null;
			leave_type?:
				| ({
						id?: string | null;
						type?: string | null;
				  } & {
						type?: string | null;
				  })
				| null;
			status?: string | null;
		}> | null;
		meta?:
			| ({
					page?: {
						size?: number | null;
						number?: number | null;
					} | null;
					matches?: number | null;
			  } & TeamleaderJsonValue)
			| null;
	} & TeamleaderJsonValue;
	'webhooks.list': {
		data?: Array<{
			/** Your webhook URL */
			url?: string | null;
			/** Array of event types that fire the webhook */
			types?: Array<string> | null;
		}> | null;
	};
	'webhooks.register': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.unregister': {
		/** Teamleader accepted the call; it answered with no body. */
		success: true;
	};
	'withholdingTaxRates.list': {
		data?: Array<{
			id?: string | null;
			description?: string | null;
			rate?: number | null;
			department?: {
				id?: string | null;
				type?: string | null;
			} | null;
		}> | null;
	} & TeamleaderJsonValue;
	'workTypes.list': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
		}> | null;
	} & TeamleaderJsonValue;
};
