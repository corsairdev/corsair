// Generated from companieshouse-manifest.json. Edit the manifest, then run pnpm generate:types.

export type CompaniesHouseJsonValue =
	| null
	| boolean
	| number
	| string
	| CompaniesHouseJsonValue[]
	| { [key: string]: CompaniesHouseJsonValue | undefined };

export const COMPANIESHOUSE_OPERATION_IDS = [
	'charges.get',
	'charges.list',
	'companies.exemptions',
	'companies.get',
	'companies.insolvency',
	'companies.registeredOffice',
	'companies.registers',
	'companies.ukEstablishments',
	'controllers.corporate',
	'controllers.corporateBeneficialOwner',
	'controllers.getStatement',
	'controllers.individual',
	'controllers.individualBeneficialOwner',
	'controllers.legalPerson',
	'controllers.legalPersonBeneficialOwner',
	'controllers.list',
	'controllers.notifications',
	'controllers.protected',
	'controllers.protectedBeneficialOwner',
	'controllers.statements',
	'disqualifications.corporate',
	'disqualifications.individual',
	'filings.get',
	'filings.list',
	'officers.appointments',
	'officers.get',
	'officers.list',
	'search.advancedCompanies',
	'search.all',
	'search.alphabeticalCompanies',
	'search.companies',
	'search.disqualifiedOfficers',
	'search.dissolvedCompanies',
	'search.officers',
] as const;

export type CompaniesHouseOperationId =
	(typeof COMPANIESHOUSE_OPERATION_IDS)[number];

export type CompaniesHouseOperationInputs = {
	'charges.get': {
		/** The company number that the charge is required for. */
		company_number: string;
		/** The id of the charge details that are required. */
		charge_id: string;
	};
	'charges.list': {
		/** The company number that the charge list is required for. */
		company_number: string;
		/** The number of charges to return per page. */
		items_per_page?: number;
		/** The index into the entire result set that this result page starts. */
		start_index?: number;
	};
	'companies.exemptions': {
		/** The company number that the exemptions list is required for. */
		company_number: string;
	};
	'companies.get': {
		/** The company number of the basic information to return. */
		company_number: string;
	};
	'companies.insolvency': {
		/** The company number of the basic information to return. */
		company_number: string;
	};
	'companies.registeredOffice': {
		/** Company number for registered office address */
		company_number: string;
	};
	'companies.registers': {
		/** The company number of the register information to return. */
		company_number: string;
	};
	'companies.ukEstablishments': {
		/** Company number */
		company_number: string;
	};
	'controllers.corporate': {
		/** The company number of the corporate entity with significant control details being requested. */
		company_number: string;
		/** The notification id of the corporate entity with significant control notification being requested. */
		notification_id: string;
	};
	'controllers.corporateBeneficialOwner': {
		/** The company number of the corporate entity beneficial owner details being requested. */
		company_number: string;
		/** The notification id of the corporate entity beneficial owner notification being requested. */
		notification_id: string;
	};
	'controllers.getStatement': {
		/** The company number of the persons with significant control statements list being requested. */
		company_number: string;
		/** The id of the person with significant control statement details being requested. */
		statement_id: string;
	};
	'controllers.individual': {
		/** The company number of the person with significant control details being requested. */
		company_number: string;
		/** The notification id of the person with significant control notification being requested. */
		notification_id: string;
	};
	'controllers.individualBeneficialOwner': {
		/** The company number of the individual beneficial owner details being requested. */
		company_number: string;
		/** The notification id of the individual beneficial owner notification being requested. */
		notification_id: string;
	};
	'controllers.legalPerson': {
		/** The company number of the legal person with significant control details being requested. */
		company_number: string;
		/** The notification id of the legal person with significant control notification being requested. */
		notification_id: string;
	};
	'controllers.legalPersonBeneficialOwner': {
		/** The company number of the legal person beneficial owner details being requested. */
		company_number: string;
		/** The notification id of the legal person beneficial owner notification being requested. */
		notification_id: string;
	};
	'controllers.list': {
		/** The company number of the persons with significant control list being requested. */
		company_number: string;
		/** The number of persons with significant control to return per page. */
		items_per_page: string;
		/** The offset into the entire result set that this page starts. */
		start_index: string;
		/** Display register specific information. If register is held at Companies House and register_view is set to true, only PSCs which are active or were terminated during election period are shown. Accepted values are: -`true` -`false` Defaults to false. */
		register_view: string;
	};
	'controllers.notifications': {
		/** The person with significant control id of the notification list being requested */
		psc_id: string;
		/** Use “active” to return only active notifications. */
		filter?: string;
		/** The number of notifications to return per page. */
		items_per_page?: number;
		/** The first row of data to retrieve, starting at 0. Use this parameter as a pagination mechanism along with the items_per_page parameter. */
		start_index?: number;
	};
	'controllers.protected': {
		/** The company number of the super secure person with significant control details being requested. */
		company_number: string;
		/** The id of the super secure person with significant control details being requested. */
		super_secure_id: string;
	};
	'controllers.protectedBeneficialOwner': {
		/** The company number of the super secure beneficial owner details being requested. */
		company_number: string;
		/** The id of the super secure beneficial owner details being requested. */
		super_secure_id: string;
	};
	'controllers.statements': {
		/** The company number of the persons with significant control statements list being requested. */
		company_number: string;
		/** Number of statements to return per page. */
		items_per_page: number;
		/** The offset into the entire result set that this page starts. */
		start_index: number;
		/** Display register specific information. If register is held at Companies House and register_view is set to true, only statements which are active or were withdrawn during election period are shown. Accepted values are: -`true` -`false` Defaults to false. */
		register_view: string;
	};
	'disqualifications.corporate': {
		/** The disqualified officer id. */
		officer_id: string;
	};
	'disqualifications.individual': {
		/** The disqualified officer's id. */
		officer_id: string;
	};
	'filings.get': {
		/** The company number that the single filing is required for. */
		company_number: string;
		/** The transaction id that the filing history is required for. */
		transaction_id: string;
	};
	'filings.list': {
		/** One or more comma-separated categories to filter by (inclusive). */
		category?: string;
		/** The company number that the filing history is required for. */
		company_number: string;
		/** The number of filing history items to return per page. */
		items_per_page?: number;
		/** The index into the entire result set that this result page starts. */
		start_index?: number;
	};
	'officers.appointments': {
		/** The officer id of the appointment list being requested. */
		officer_id: string;
		/** Use “active” to return only active appointments. */
		filter?: string;
		/** The number of appointments to return per page. */
		items_per_page?: number;
		/** The first row of data to retrieve, starting at 0. Use this parameter as a pagination mechanism along with the items_per_page parameter. */
		start_index?: number;
	};
	'officers.get': {
		/** The company number of the officer list being requested. */
		company_number: string;
		/** The appointment id of the company officer appointment being requested. */
		appointment_id: string;
	};
	'officers.list': {
		/** The company number of the officer list being requested. */
		company_number: string;
		/** The number of officers to return per page. */
		items_per_page?: number;
		/** The register_type determines which officer type is returned for the registers view.The register_type field will only work if registers_view is set to true */
		register_type?: 'directors' | 'secretaries' | 'llp_members';
		/** Display register specific information. If given register is held at Companies House, registers_view set to true and correct register_type specified, only active officers will be returned. Defaults to false */
		register_view?: 'true' | 'false';
		/** The offset into the entire result set that this page starts. */
		start_index?: number;
		/** The field by which to order the result set. */
		order_by?: 'appointed_on' | 'resigned_on' | 'surname';
	};
	'search.advancedCompanies': {
		/** The company name includes advanced search filter */
		company_name_includes?: string;
		/** The company name excludes advanced search filter */
		company_name_excludes?: string;
		/** The company status advanced search filter. To search using multiple values, use a comma delimited list or multiple of the same key i.e. company_status=xxx&company_status=yyy */
		company_status?: string;
		/** The company subtype advanced search filter. To search using multiple values, use a comma delimited list or multiple of the same key i.e. company_subtype=xxx&company_subtype=yyy */
		company_subtype?: string;
		/** The company type advanced search filter. To search using multiple values, use a comma delimited list or multiple of the same key i.e. company_type=xxx&company_type=yyy */
		company_type?: string;
		/** The dissolved from date advanced search filter */
		dissolved_from?: string;
		/** The dissolved to date advanced search filter */
		dissolved_to?: string;
		/** The incorporated from date advanced search filter */
		incorporated_from?: string;
		/** The incorporated to date advanced search filter */
		incorporated_to?: string;
		/** The location advanced search filter */
		location?: string;
		/** The SIC codes advanced search filter. To search using multiple values, use a comma delimited list or multiple of the same key i.e. sic_codes=xxx&sic_codes=yyy */
		sic_codes?: string;
		/** The maximum number of results matching the search term(s) to return with a range of 1 to 5000 */
		size?: string;
		/** The point at which results will start from i.e show search results from result 20 (used for paging) */
		start_index?: string;
	};
	'search.all': {
		/** The term being searched for. */
		q: string;
		/** The number of search results to return per page. */
		items_per_page?: number;
		/** The index of the first result item to return. */
		start_index?: number;
	};
	'search.alphabeticalCompanies': {
		/** The company name being searched for */
		q: string;
		/** The ordered_alpha_key_with_id used for paging */
		search_above?: string;
		/** The ordered_alpha_key_with_id used for paging */
		search_below?: string;
		/** The maximum number of results matching the search term(s) to return with a range of 1 to 100 */
		size?: string;
	};
	'search.companies': {
		/** The term being searched for. */
		q: string;
		/** The number of search results to return per page. */
		items_per_page?: number;
		/** The index of the first result item to return. */
		start_index?: number;
		/** Enumerable options to restrict search results. Space separate multiple restriction options to combine functionality. For a "company name availability" search use "active-companies legally-equivalent-company-name" together. */
		restrictions?: string;
	};
	'search.disqualifiedOfficers': {
		/** The term being searched for. */
		q: string;
		/** The number of search results to return per page. */
		items_per_page?: number;
		/** The index of the first result item to return. */
		start_index?: number;
	};
	'search.dissolvedCompanies': {
		/** The company name being searched for */
		q: string;
		/** Determines type of search. Options are alphabetical, best-match, previous-name-dissolved */
		search_type: string;
		/** The ordered_alpha_key_with_id used for alphabetical paging */
		search_above?: string;
		/** The ordered_alpha_key_with_id used for alphabetical paging */
		search_below?: string;
		/** The maximum number of results matching the search term(s) to return with a range of 1 to 100 */
		size?: string;
		/** Used in best-match and previous-name-dissolved search-type */
		start_index?: string;
	};
	'search.officers': {
		/** The term being searched for. */
		q: string;
		/** The number of search results to return per page. */
		items_per_page?: number;
		/** The index of the first result item to return. */
		start_index?: number;
	};
};

export type CompaniesHouseOperationOutputs = {
	'charges.get': {
		etag?: string | null;
		/** The id of the charge */
		id?: string | null;
		/** The charge code is a replacement of the mortgage description */
		charge_code?: string | null;
		/** Classification information */
		classification?:
			| (
					| {
							/** The type of charge classication. For enumeration descriptions see `classificationDesc` section in the [enumeration mappings](https://github.com/companieshouse/api-enumerations/blob/master/mortgage_descriptions.yml) */
							type?: string | null;
							/** Details of the charge classification */
							description?: string | null;
					  }
					| Array<{
							/** The type of charge classication. For enumeration descriptions see `classificationDesc` section in the [enumeration mappings](https://github.com/companieshouse/api-enumerations/blob/master/mortgage_descriptions.yml) */
							type?: string | null;
							/** Details of the charge classification */
							description?: string | null;
					  }>
			  )
			| null;
		/** The charge number is used to reference an individual charge */
		charge_number?: number | null;
		/** The status of the charge. For enumeration descriptions see `status` section in the [enumeration mappings](https://github.com/companieshouse/api-enumerations/blob/master/mortgage_descriptions.yml) */
		status?: string | null;
		/** Cease/release information about the charge. For enumeration descriptions see `assets-ceased-released` section in the [enumeration mappings](https://github.com/companieshouse/api-enumerations/blob/master/mortgage_descriptions.yml) */
		assests_ceased_released?: string | null;
		/** The date the property or undertaking was acquired on */
		acquired_on?: string | null;
		/** The date the charge was submitted to Companies House */
		delivered_on?: string | null;
		/** The date the issue was resolved on */
		resolved_on?: string | null;
		/** The date by which the series of debentures were created */
		covering_instrument_date?: string | null;
		/** The date the charge was created */
		created_on?: string | null;
		/** The date the charge was satisfied */
		satisfied_on?: string | null;
		/** Details of charge or undertaking */
		particulars?:
			| (
					| {
							/** The type of charge particulars. For enumeration descriptions see `particular-description` section in the [enumeration mappings](https://github.com/companieshouse/api-enumerations/blob/master/mortgage_descriptions.yml) */
							type?: string | null;
							/** Details of charge particulars */
							description?: string | null;
							/** The charge contains a floating charge */
							contains_floating_charge?: boolean | null;
							/** The charge contains a fixed charge */
							contains_fixed_charge?: boolean | null;
							/** The floating charge covers all the property or undertaking or the company */
							floating_charge_covers_all?: boolean | null;
							/** The charge contains a negative pledge */
							contains_negative_pledge?: boolean | null;
							/** The chargor is acting as a bare trustee for the property */
							chargor_acting_as_bare_trustee?: boolean | null;
					  }
					| Array<{
							/** The type of charge particulars. For enumeration descriptions see `particular-description` section in the [enumeration mappings](https://github.com/companieshouse/api-enumerations/blob/master/mortgage_descriptions.yml) */
							type?: string | null;
							/** Details of charge particulars */
							description?: string | null;
							/** The charge contains a floating charge */
							contains_floating_charge?: boolean | null;
							/** The charge contains a fixed charge */
							contains_fixed_charge?: boolean | null;
							/** The floating charge covers all the property or undertaking or the company */
							floating_charge_covers_all?: boolean | null;
							/** The charge contains a negative pledge */
							contains_negative_pledge?: boolean | null;
							/** The chargor is acting as a bare trustee for the property */
							chargor_acting_as_bare_trustee?: boolean | null;
					  }>
			  )
			| null;
		/** Information about what is secured against this charge */
		secured_details?:
			| (
					| {
							/** The type of secured details. For enumeration descriptions see `secured-details-description` section in the [enumeration mappings](https://github.com/companieshouse/api-enumerations/blob/master/mortgage_descriptions.yml) */
							type?: string | null;
							/** Details of the amount or obligation secured by the charge */
							description?: string | null;
					  }
					| Array<{
							/** The type of secured details. For enumeration descriptions see `secured-details-description` section in the [enumeration mappings](https://github.com/companieshouse/api-enumerations/blob/master/mortgage_descriptions.yml) */
							type?: string | null;
							/** Details of the amount or obligation secured by the charge */
							description?: string | null;
					  }>
			  )
			| null;
		/** Information about alterations for Scottish companies */
		scottish_alterations?: Array<{
			/** The charge has alterations to order */
			has_alterations_to_order?: boolean | null;
			/** The charge has alterations to prohibitions */
			has_alterations_to_prohibitions?: boolean | null;
			/** The charge has provisions restricting the creation of further charges */
			has_alterations_to_provisions?: boolean | null;
		}> | null;
		/** Charge has more than four person entitled */
		more_than_four_persons_entitled?: boolean | null;
		/** People that are entitled to the charge */
		persons_entitled?: Array<{
			/** The name of the person entitled. */
			name?: string | null;
		}> | null;
		/** Transactions that have been filed for the charge. */
		transactions?: Array<{
			/** Filing type which created, updated or satisfied the charge */
			filing_type?: string | null;
			/** The date the filing was submitted to Companies House */
			delivered_on?: string | null;
			/** The insolvency case related to this filing */
			insolvency_case_number?: string | null;
			/** The resources related to this filing */
			links?:
				| (
						| {
								/** Link to the charge filing data */
								filing?: string | null;
								/** Link to the insolvency case related to this filing */
								insolvency_case?: string | null;
						  }
						| Array<{
								/** Link to the charge filing data */
								filing?: string | null;
								/** Link to the insolvency case related to this filing */
								insolvency_case?: string | null;
						  }>
				  )
				| null;
		}> | null;
		/** Transactions that have been filed for the charge. */
		insolvency_cases?: Array<{
			/** The number of this insolvency case */
			case_number?: string | null;
			/** The resources related to this insolvency case */
			links?:
				| (
						| {
								/** Link to the insolvency case data */
								case?: string | null;
						  }
						| Array<{
								/** Link to the insolvency case data */
								case?: string | null;
						  }>
				  )
				| null;
		}> | null;
		/** The resources related to this charge */
		links?:
			| (
					| {
							/** Link to the this charge data */
							self?: string | null;
					  }
					| Array<{
							/** Link to the this charge data */
							self?: string | null;
					  }>
			  )
			| null;
	};
	'charges.list': {
		/** The ETag of the resource. */
		etag?: string | null;
		/** Total number of charges returned by the API (filtering applies). */
		total_count?: number | null;
		/** Total number of charges before filtering. */
		unfiltered_count?: number | null;
		/** Number of satisfied charges */
		satisfied_count?: number | null;
		/** Number of satisfied charges */
		part_satisfied_count?: number | null;
		/** List of charges */
		items?: Array<{
			etag?: string | null;
			/** The id of the charge */
			id?: string | null;
			/** The charge code is a replacement of the mortgage description */
			charge_code?: string | null;
			/** Classification information */
			classification?:
				| (
						| {
								/** The type of charge classication. For enumeration descriptions see `classificationDesc` section in the [enumeration mappings](https://github.com/companieshouse/api-enumerations/blob/master/mortgage_descriptions.yml) */
								type?: string | null;
								/** Details of the charge classification */
								description?: string | null;
						  }
						| Array<{
								/** The type of charge classication. For enumeration descriptions see `classificationDesc` section in the [enumeration mappings](https://github.com/companieshouse/api-enumerations/blob/master/mortgage_descriptions.yml) */
								type?: string | null;
								/** Details of the charge classification */
								description?: string | null;
						  }>
				  )
				| null;
			/** The charge number is used to reference an individual charge */
			charge_number?: number | null;
			/** The status of the charge. For enumeration descriptions see `status` section in the [enumeration mappings](https://github.com/companieshouse/api-enumerations/blob/master/mortgage_descriptions.yml) */
			status?: string | null;
			/** Cease/release information about the charge. For enumeration descriptions see `assets-ceased-released` section in the [enumeration mappings](https://github.com/companieshouse/api-enumerations/blob/master/mortgage_descriptions.yml) */
			assests_ceased_released?: string | null;
			/** The date the property or undertaking was acquired on */
			acquired_on?: string | null;
			/** The date the charge was submitted to Companies House */
			delivered_on?: string | null;
			/** The date the issue was resolved on */
			resolved_on?: string | null;
			/** The date by which the series of debentures were created */
			covering_instrument_date?: string | null;
			/** The date the charge was created */
			created_on?: string | null;
			/** The date the charge was satisfied */
			satisfied_on?: string | null;
			/** Details of charge or undertaking */
			particulars?:
				| (
						| {
								/** The type of charge particulars. For enumeration descriptions see `particular-description` section in the [enumeration mappings](https://github.com/companieshouse/api-enumerations/blob/master/mortgage_descriptions.yml) */
								type?: string | null;
								/** Details of charge particulars */
								description?: string | null;
								/** The charge contains a floating charge */
								contains_floating_charge?: boolean | null;
								/** The charge contains a fixed charge */
								contains_fixed_charge?: boolean | null;
								/** The floating charge covers all the property or undertaking or the company */
								floating_charge_covers_all?: boolean | null;
								/** The charge contains a negative pledge */
								contains_negative_pledge?: boolean | null;
								/** The chargor is acting as a bare trustee for the property */
								chargor_acting_as_bare_trustee?: boolean | null;
						  }
						| Array<{
								/** The type of charge particulars. For enumeration descriptions see `particular-description` section in the [enumeration mappings](https://github.com/companieshouse/api-enumerations/blob/master/mortgage_descriptions.yml) */
								type?: string | null;
								/** Details of charge particulars */
								description?: string | null;
								/** The charge contains a floating charge */
								contains_floating_charge?: boolean | null;
								/** The charge contains a fixed charge */
								contains_fixed_charge?: boolean | null;
								/** The floating charge covers all the property or undertaking or the company */
								floating_charge_covers_all?: boolean | null;
								/** The charge contains a negative pledge */
								contains_negative_pledge?: boolean | null;
								/** The chargor is acting as a bare trustee for the property */
								chargor_acting_as_bare_trustee?: boolean | null;
						  }>
				  )
				| null;
			/** Information about what is secured against this charge */
			secured_details?:
				| (
						| {
								/** The type of secured details. For enumeration descriptions see `secured-details-description` section in the [enumeration mappings](https://github.com/companieshouse/api-enumerations/blob/master/mortgage_descriptions.yml) */
								type?: string | null;
								/** Details of the amount or obligation secured by the charge */
								description?: string | null;
						  }
						| Array<{
								/** The type of secured details. For enumeration descriptions see `secured-details-description` section in the [enumeration mappings](https://github.com/companieshouse/api-enumerations/blob/master/mortgage_descriptions.yml) */
								type?: string | null;
								/** Details of the amount or obligation secured by the charge */
								description?: string | null;
						  }>
				  )
				| null;
			/** Information about alterations for Scottish companies */
			scottish_alterations?: Array<{
				/** The charge has alterations to order */
				has_alterations_to_order?: boolean | null;
				/** The charge has alterations to prohibitions */
				has_alterations_to_prohibitions?: boolean | null;
				/** The charge has provisions restricting the creation of further charges */
				has_alterations_to_provisions?: boolean | null;
			}> | null;
			/** Charge has more than four person entitled */
			more_than_four_persons_entitled?: boolean | null;
			/** People that are entitled to the charge */
			persons_entitled?: Array<{
				/** The name of the person entitled. */
				name?: string | null;
			}> | null;
			/** Transactions that have been filed for the charge. */
			transactions?: Array<{
				/** Filing type which created, updated or satisfied the charge */
				filing_type?: string | null;
				/** The date the filing was submitted to Companies House */
				delivered_on?: string | null;
				/** The insolvency case related to this filing */
				insolvency_case_number?: string | null;
				/** The resources related to this filing */
				links?:
					| (
							| {
									/** Link to the charge filing data */
									filing?: string | null;
									/** Link to the insolvency case related to this filing */
									insolvency_case?: string | null;
							  }
							| Array<{
									/** Link to the charge filing data */
									filing?: string | null;
									/** Link to the insolvency case related to this filing */
									insolvency_case?: string | null;
							  }>
					  )
					| null;
			}> | null;
			/** Transactions that have been filed for the charge. */
			insolvency_cases?: Array<{
				/** The number of this insolvency case */
				case_number?: string | null;
				/** The resources related to this insolvency case */
				links?:
					| (
							| {
									/** Link to the insolvency case data */
									case?: string | null;
							  }
							| Array<{
									/** Link to the insolvency case data */
									case?: string | null;
							  }>
					  )
					| null;
			}> | null;
			/** The resources related to this charge */
			links?:
				| (
						| {
								/** Link to the this charge data */
								self?: string | null;
						  }
						| Array<{
								/** Link to the this charge data */
								self?: string | null;
						  }>
				  )
				| null;
		}> | null;
	};
	'companies.exemptions': {
		/** A set of URLs related to the resource, including self. */
		links?: Array<{
			/** The URL of this resource. */
			self?: string | null;
		}> | null;
		kind?: string | null;
		/** The ETag of the resource. */
		etag?: string | null;
		/** Company exemptions information. */
		exemptions?: {
			/** If present the company has been or is exempt from keeping a PSC register, as it has voting shares admitted to trading on a regulated market other than the UK. */
			psc_exempt_as_trading_on_regulated_market?: {
				/** List of dates */
				items?: Array<{
					/** Exemption valid from. */
					exempt_from?: string | null;
					/** Exemption valid to. */
					exempt_to?: string | null;
				}> | null;
				/** The exemption type. */
				exemption_type?: string | null;
			} | null;
			/** If present the company has been or is exempt from keeping a PSC register, as it has voting shares admitted to trading on a market listed in the Register of People with Significant Control Regulations 2016. */
			psc_exempt_as_shares_admitted_on_market?: {
				/** List of dates */
				items?: Array<{
					/** Exemption valid from. */
					exempt_from?: string | null;
					/** Exemption valid to. */
					exempt_to?: string | null;
				}> | null;
				/** The exemption type. */
				exemption_type?: string | null;
			} | null;
			/** If present the company has been or is exempt from keeping a PSC register, as it has voting shares admitted to trading on a UK regulated market. */
			psc_exempt_as_trading_on_uk_regulated_market?: {
				/** List of dates */
				items?: Array<{
					/** Exemption valid from. */
					exempt_from?: string | null;
					/** Exemption valid to. */
					exempt_to?: string | null;
				}> | null;
				/** The exemption type. */
				exemption_type?: string | null;
			} | null;
			/** If present the company has been or is exempt from keeping a PSC register, as it has voting shares admitted to trading on an EU regulated market. */
			psc_exempt_as_trading_on_eu_regulated_market?: {
				/** List of dates */
				items?: Array<{
					/** Exemption valid from. */
					exempt_from?: string | null;
					/** Exemption valid to. */
					exempt_to?: string | null;
				}> | null;
				/** The exemption type. */
				exemption_type?: string | null;
			} | null;
			/** If present the company has been or is exempt from keeping a PSC register, because it is a DTR issuer and the shares are admitted to trading on a regulated market. */
			disclosure_transparency_rules_chapter_five_applies?: {
				/** List of exemption periods. */
				items?: Array<{
					/** Exemption valid from. */
					exempt_from?: string | null;
					/** Exemption valid to. */
					exempt_to?: string | null;
				}> | null;
				/** The exemption type. */
				exemption_type?: string | null;
			} | null;
		} | null;
	};
	'companies.get': {
		/** Company accounts information. */
		accounts?: {
			/** The Accounting Reference Date (ARD) of the company. */
			accounting_reference_date?: {
				/** The Accounting Reference Date (ARD) day. */
				day?: (number | string) | null;
				/** The Accounting Reference Date (ARD) month. */
				month?: (number | string) | null;
			} | null;
			/** The last company accounts filed. */
			last_accounts?: {
				/** Deprecated. Please use accounts.last_accounts.period_end_on */
				made_up_to?: string | null;
				/** The last day of the most recently filed accounting period. */
				period_end_on?: string | null;
				/** The first day of the most recently filed accounting period. */
				period_start_on?: string | null;
				/** The type of the last company accounts filed. For enumeration descriptions see `account_type` section in the [enumeration mappings](https://github.com/companieshouse/api-enumerations/blob/master/constants.yml). */
				type?: string | null;
			} | null;
			/** Deprecated. Please use accounts.next_accounts.due_on */
			next_due?: string | null;
			/** Deprecated. Please use accounts.next_accounts.period_end_on */
			next_made_up_to?: string | null;
			/** Deprecated. Please use accounts.next_accounts.overdue */
			overdue?: boolean | null;
			/** The next company accounts filed. */
			next_accounts?: {
				/** The date the next company accounts are due */
				due_on?: string | null;
				/** Flag indicating if the company accounts are overdue. */
				overdue?: boolean | null;
				/** The last day of the next accounting period to be filed. */
				period_end_on?: string | null;
				/** The first day of the next accounting period to be filed. */
				period_start_on?: string | null;
			} | null;
		} | null;
		/** Annual return information. This member is only returned if a confirmation statement has not be filed. */
		annual_return?: {
			/** The date the last annual return was made up to. */
			last_made_up_to?: string | null;
			/** The date the next annual return is due. This member will only be returned if a confirmation statement has not been filed and the date is before 28th July 2016, otherwise refer to `confirmation_statement.next_due` */
			next_due?: string | null;
			/** The date the next annual return should be made up to. This member will only be returned if a confirmation statement has not been filed and the date is before 30th July 2016, otherwise refer to `confirmation_statement.next_made_up_to` */
			next_made_up_to?: string | null;
			/** Flag indicating if the annual return is overdue. */
			overdue?: boolean | null;
		} | null;
		/** Flag indicating whether this company can file. */
		can_file?: boolean | null;
		/** Confirmation statement information (N.B. refers to the Annual Statement where type is registered-overseas-entity) */
		confirmation_statement?: {
			/** The date to which the company last made a confirmation statement. */
			last_made_up_to?: string | null;
			/** The date by which the next confimation statement must be received. */
			next_due?: string | null;
			/** The date to which the company must next make a confirmation statement. */
			next_made_up_to?: string | null;
			/** Flag indicating if the confirmation statement is overdue */
			overdue?: boolean | null;
		} | null;
		/** The name of the company. */
		company_name?: string | null;
		/** The jurisdiction specifies the political body responsible for the company. */
		jurisdiction?: string | null;
		/** The number of the company. */
		company_number?: string | null;
		/** The date when the company was created. */
		date_of_creation?: string | null;
		/** The date which the company was converted/closed, dissolved or removed. Please refer to company status to determine which. */
		date_of_cessation?: string | null;
		/** The ETag of the resource. */
		etag?: string | null;
		/** Deprecated. Please use links.insolvency */
		has_been_liquidated?: boolean | null;
		/** Deprecated. Please use links.charges */
		has_charges?: boolean | null;
		/** Deprecated. Please use subtype */
		is_community_interest_company?: boolean | null;
		/** The subtype of the company. Possible values are: */
		subtype?: string | null;
		/** Returned if Companies House is not the primary source of data for this company. For enumeration descriptions see partial_data_available section in the enumeration mappings (https://github.com/companieshouse/api-enumerations/blob/master/constants.yml). */
		partial_data_available?: string | null;
		/** The number given by an external registration body. */
		external_registration_number?: string | null;
		/** Foreign company details. */
		foreign_company_details?: {
			/** Company origin informations */
			originating_registry?: {
				/** Country in which company was incorporated. */
				country?: string | null;
				/** Identity of register in country of incorporation. */
				name?: string | null;
			} | null;
			/** Registration number in company of incorporation. */
			registration_number?: string | null;
			/** Law governing the company in country of incorporation. */
			governed_by?: string | null;
			/** Legal form of the company in the country of incorporation. */
			company_type?: string | null;
			/** Is it a financial or credit institution. */
			is_a_credit_finance_institution?: boolean | null;
			/** Foreign company account information. */
			accounts?: {
				/** Date account period starts under parent law. */
				'account_period_from:'?: {
					/** Day on which accounting period starts under parent law. */
					day?: number | null;
					/** Month in which accounting period starts under parent law. */
					month?: number | null;
				} | null;
				/** Date account period ends under parent law. */
				account_period_to?: {
					/** Day on which accounting period ends under parent law. */
					day?: number | null;
					/** Month in which accounting period ends under parent law. */
					month?: number | null;
				} | null;
				/** Time allowed from period end for disclosure of accounts under parent law. */
				must_file_within?: {
					/** Number of months within which to file. */
					months?: number | null;
				} | null;
			} | null;
			/** Type of business undertaken by the company. */
			business_activity?: string | null;
			/** Accounts requirement. */
			accounting_requirement?: {
				/** Type of accounting requirement that applies. For enumeration descriptions see `foreign_account_type` section in the [enumeration mappings] (https://github.com/companieshouse/api-enumerations/blob/master/constants.yml). */
				foreign_account_type?: string | null;
				/** Describes how the publication date is derived. For enumeration descriptions see `terms_of_account_publication` section in the [enumeration mappings] (https://github.com/companieshouse/api-enumerations/blob/master/constants.yml). */
				terms_of_account_publication?: string | null;
			} | null;
		} | null;
		/** The date of last full members list update. */
		last_full_members_list_date?: string | null;
		/** The address of the company's registered office. */
		registered_office_address?: {
			/** The care of name. */
			care_of?: string | null;
			/** The first line of the address. */
			address_line_1?: string | null;
			/** The second line of the address. */
			address_line_2?: string | null;
			/** The country. */
			country?: string | null;
			/** The locality e.g London. */
			locality?: string | null;
			/** The post-office box number. */
			po_box?: string | null;
			/** The postal code e.g CF14 3UZ. */
			postal_code?: string | null;
			/** The property name or number. */
			premises?: string | null;
			/** The region e.g Surrey. */
			region?: string | null;
		} | null;
		/** The correspondence address of a Registered overseas entity */
		service_address?: {
			/** The care of name. */
			care_of?: string | null;
			/** The first line of the address. */
			address_line_1?: string | null;
			/** The second line of the address. */
			address_line_2?: string | null;
			/** The country e.g. United Kingdom. */
			country?: string | null;
			/** The locality e.g London. */
			locality?: string | null;
			/** The post-office box number. */
			po_box?: string | null;
			/** The postal code e.g CF14 3UZ. */
			postal_code?: string | null;
			/** The region e.g Surrey. */
			region?: string | null;
		} | null;
		/** The total count of super secure managing officers for a `registered-overseas-entity`. */
		super_secure_managing_officer_count?: number | null;
		/** SIC codes for this company. */
		sic_codes?: Array<string> | null;
		/** The previous names of this company. */
		previous_company_names?: Array<{
			/** The previous company name */
			name?: string | null;
			/** The date from which the company name was effective. */
			effective_from?: string | null;
			/** The date on which the company name ceased. */
			ceased_on?: string | null;
		}> | null;
		/** A corporate level message published by Companies House about a company, or situations affecting the company, or its information. */
		corporate_annotation?: Array<{
			/** The date on which the corporate annotation was created. */
			created_on?: string | null;
			/** The details of a corporate annotation which has a corporate_annotation.type of “other”. */
			description?: string | null;
			/** The type of corporate annotation. For enumeration descriptions see `corporate_annotation_type` section in the [enumeration mappings] (https://github.com/companieshouse/api-enumerations/blob/master/constants.yml). */
			type?: string | null;
		}> | null;
		/** The status of the company. For enumeration descriptions see `company_status` section in the [enumeration mappings] (https://github.com/companieshouse/api-enumerations/blob/master/constants.yml) */
		company_status?: string | null;
		/** Extra details about the status of the company. For enumeration descriptions see `company_status_detail` section in the [enumeration mappings](https://github.com/companieshouse/api-enumerations/blob/master/constants.yml). */
		company_status_detail?: string | null;
		/** The type of the company. For enumeration descriptions see `company_type` section in the [enumeration mappings](https://github.com/companieshouse/api-enumerations/blob/master/constants.yml) */
		type?: string | null;
		/** Deprecated. Please use links.insolvency */
		has_insolvency_history?: boolean | null;
		/** Flag indicating whether post can be delivered to the registered office. */
		undeliverable_registered_office_address?: boolean | null;
		/** Flag indicating registered office address as been replaced. */
		registered_office_is_in_dispute?: boolean | null;
		/** UK branch of a foreign company. */
		branch_company_details?: {
			/** Type of business undertaken by the UK establishment. */
			business_activity?: string | null;
			/** Parent company number. */
			parent_company_number?: string | null;
			/** Parent company name. */
			parent_company_name?: string | null;
		} | null;
		/** A set of URLs related to the resource, including self. */
		links?: {
			/** The URL of the resource. */
			self?: string | null;
			/** The URL of the persons with significant control list resource. */
			persons_with_significant_control?: string | null;
			/** The URL of the persons with significant control statements list resource. */
			persons_with_significant_control_statements?: string | null;
			/** The URL of the registers resource for this company */
			registers?: string | null;
			/** The URL of the uk establishments list resource for this company. */
			'uk-establishments'?: string | null;
			/** The URL of the overseas details resource for this company. */
			overseas?: string | null;
			/** The URL of the company's officer list resource. */
			officers?: string | null;
			/** The URL of the company's insolvency list resource. */
			insolvency?: string | null;
			/** The URL of the company's filing history list resource. */
			filing_history?: string | null;
			/** The URL of the company's charges list resource. */
			charges?: string | null;
			/** The URL of the company's exemptions list resource. */
			exemptions?: string | null;
		} | null;
	};
	'companies.insolvency': {
		/** The ETag of the resource. */
		etag?: string | null;
		/** List of insolvency cases. */
		cases?: Array<{
			/** The type of case. For enumeration descriptions see `insolvency_case_type` section in the [enumeration mappings] (https://github.com/companieshouse/api-enumerations/blob/master/constants.yml). */
			type?: string | null;
			/** The dates specific to the case. */
			dates?: Array<{
				/** Describes what date is represented by the associated `date` element. For enumeration descriptions see `insolvency_case_date_type` section in the [enumeration mappings] (https://github.com/companieshouse/api-enumerations/blob/master/constants.yml). */
				type?: string | null;
				/** The case date, described by `date_type`. */
				date?: string | null;
			}> | null;
			/** The dates specific to the case. */
			notes?: Array<string> | null;
			/** The practitioners for the case. */
			practitioners?: Array<{
				/** The name of the practitioner. */
				name?: string | null;
				/** The practitioners' address. */
				address?:
					| (
							| {
									/** The first line of the address. */
									address_line_1?: string | null;
									/** The second line of the address. */
									address_line_2?: string | null;
									/** The locality. For example London. */
									locality?: string | null;
									/** The region. For example Surrey. */
									region?: string | null;
									/** The postal code. For example CF14 3UZ. */
									postal_code?: string | null;
									/** The country. */
									country?: string | null;
							  }
							| Array<{
									/** The first line of the address. */
									address_line_1?: string | null;
									/** The second line of the address. */
									address_line_2?: string | null;
									/** The locality. For example London. */
									locality?: string | null;
									/** The region. For example Surrey. */
									region?: string | null;
									/** The postal code. For example CF14 3UZ. */
									postal_code?: string | null;
									/** The country. */
									country?: string | null;
							  }>
					  )
					| null;
				/** The date the practitioner was appointed on. */
				appointed_on?: string | null;
				/** The date the practitioner ceased to act for the case. */
				ceased_to_act_on?: string | null;
				/** The type of role. */
				role?: string | null;
			}> | null;
			/** The practitioners for the case. */
			links?: {
				/** The link to the charge this case is lodged against. */
				charge?: string | null;
			} | null;
			/** The case number. */
			number?: string | null;
		}> | null;
		status?: (string | Array<string>) | null;
	};
	'companies.registeredOffice': {
		/** The ETag of the resource. */
		etag?: string | null;
		/** The type of resource. */
		kind?: string | null;
		/** Links to the related resources */
		links?: {
			/** URL to this resource. */
			self?: string | null;
		} | null;
		/** The property name or number. */
		premises?: string | null;
		/** The first line of the address. */
		address_line_1?: string | null;
		/** The second line of the address. */
		address_line_2?: string | null;
		/** The locality e.g London. */
		locality?: string | null;
		/** The region e.g Surrey. */
		region?: string | null;
		/** The postal code e.g CF14 3UZ. */
		postal_code?: string | null;
		/** The country. */
		country?: string | null;
		/** Setting this to true confirms that the new registered office address is an appropriate address as outlined in section 86(2) of the Companies Act 2006. */
		accept_appropriate_office_address_statement?: boolean | null;
	};
	'companies.registers': {
		/** A set of URLs related to the resource, including self. */
		links?: {
			/** The URL of the resource. */
			self?: string | null;
		} | null;
		/** The number of the company. */
		company_number?: string | null;
		kind?: string | null;
		/** company registers information. */
		registers?: {
			/** List of registered company directors. */
			directors?: {
				/** The register type. */
				register_type?: string | null;
				items?: Array<{
					/** The date registered on */
					moved_on?: string | null;
					/** Location of registration */
					register_moved_to?: string | null;
					/** A set of URLs related to the resource. */
					links?: {
						/** The URL of the transaction for the resource. */
						filing?: string | null;
					} | null;
				}> | null;
				/** A set of URLs related to the resource. */
				links?: {
					/** The URL for the resource. */
					directors_register?: string | null;
				} | null;
			} | null;
			/** List of registered company secretaries. */
			secretaries?: {
				/** The register type. */
				register_type?: string | null;
				items?: Array<{
					/** The date registered on */
					moved_on?: string | null;
					/** Location of registration */
					register_moved_to?: string | null;
					/** A set of URLs related to the resource. */
					links?: {
						/** The URL of the transaction for the resource. */
						filing?: string | null;
					} | null;
				}> | null;
				/** A set of URLs related to the resource. */
				links?: {
					/** The URL for the resource. */
					secretaries_register?: string | null;
				} | null;
			} | null;
			/** List of registered company persons with significant control. */
			persons_with_significant_control?: {
				/** The register type. */
				register_type?: string | null;
				items?: Array<{
					/** The date registered on */
					moved_on?: string | null;
					/** Location of registration */
					register_moved_to?: string | null;
					/** A set of URLs related to the resource. */
					links?: {
						/** The URL of the transaction for the resource. */
						filing?: string | null;
					} | null;
				}> | null;
				/** A set of URLs related to the resource. */
				links?: {
					/** The URL for the resource. */
					persons_with_significant_control_register?: string | null;
				} | null;
			} | null;
			/** List of register addresses. */
			usual_residential_address?: {
				/** The register type. */
				register_type?: string | null;
				items?: Array<{
					/** The date registered on */
					moved_on?: string | null;
					/** Location of registration */
					register_moved_to?: string | null;
					/** A set of URLs related to the resource. */
					links?: {
						/** The URL of the transaction for the resource. */
						filing?: string | null;
					} | null;
				}> | null;
				/** A set of URLs related to the resource. */
				links?: {
					/** The URL for the resource. */
					usual_residential_address?: string | null;
				} | null;
			} | null;
			/** List of register addresses. */
			llp_usual_residential_address?: {
				/** The register type. */
				register_type?: string | null;
				items?: Array<{
					/** The date registered on */
					moved_on?: string | null;
					/** Location of registration */
					register_moved_to?: string | null;
					/** A set of URLs related to the resource. */
					links?: {
						/** The URL of the transaction for the resource. */
						filing?: string | null;
					} | null;
				}> | null;
				/** A set of URLs related to the resource. */
				links?: {
					/** The URL for the resource. */
					llp_usual_residential_address?: string | null;
				} | null;
			} | null;
			/** List of registered company members.. */
			members?: {
				/** The register type. */
				register_type?: string | null;
				items?: Array<{
					/** The date registered on */
					moved_on?: string | null;
					/** Location of registration */
					register_moved_to?: string | null;
					/** A set of URLs related to the resource. */
					links?: {
						/** The URL of the transaction for the resource. */
						filing?: string | null;
					} | null;
				}> | null;
				/** A set of URLs related to the resource. */
				links?: {
					/** The URL for the resource. */
					members?: string | null;
				} | null;
			} | null;
			/** List of registered llp members. */
			llp_members?: {
				/** The register type. */
				register_type?: string | null;
				items?: Array<{
					/** The date registered on */
					moved_on?: string | null;
					/** Location of registration */
					register_moved_to?: string | null;
					/** A set of URLs related to the resource. */
					links?: {
						/** The URL of the transaction for the resource. */
						filing?: string | null;
					} | null;
				}> | null;
				/** A set of URLs related to the resource. */
				links?: {
					/** The URL for the resource. */
					llp_members?: string | null;
				} | null;
			} | null;
		} | null;
		/** The ETag of the resource. */
		etag?: string | null;
	};
	'companies.ukEstablishments': {
		/** The ETag of the resource. */
		etag?: string | null;
		/** UK Establishment companies. */
		kind?: string | null;
		/** UK Establishment Resources related to this company. */
		links?: {
			/** Link to this company. */
			self?: string | null;
		} | null;
		/** List of UK Establishment companies. */
		items?: Array<{
			/** The number of the company. */
			company_number?: string | null;
			/** The name of the company. */
			company_name?: string | null;
			/** Company status. */
			company_status?: string | null;
			/** The locality e.g London. */
			locality?: string | null;
			/** Resources related to this company. */
			links?: {
				/** The link to the company. */
				company?: string | null;
			} | null;
		}> | null;
	};
	'controllers.corporate': {
		/** The ETag of the resource. */
		etag?: string | null;
		/** The date that Companies House was notified about this person with significant control. */
		notified_on?: string | null;
		/** The date that Companies House was notified about the cessation of this person with significant control. */
		ceased_on?: string | null;
		kind?: string | null;
		/** Name of the person with significant control. */
		name?: string | null;
		/** A set of URLs related to the resource, including self. */
		links?: {
			/** The URL of the resource. */
			self?: string | null;
			/** The URL of the statement linked to this person with significant control. */
			statement?: string | null;
			/** Links to other persons with significant control resources associated with this person with significant control. */
			persons_with_significant_control?: {
				/** Link to the persons with significant control notification resource that this notification is associated with. */
				notifications?: string | null;
			} | null;
		} | null;
		/** The address of the person with significant control. */
		address?: {
			/** The first line of the address. */
			address_line_1?: string | null;
			/** The second line of the address. */
			address_line_2?: string | null;
			/** Care of name. */
			care_of?: string | null;
			/** The country. For example, UK. */
			country?: string | null;
			/** The locality. For example London. */
			locality?: string | null;
			/** The post-officer box number. */
			po_box?: string | null;
			/** The postal code. For example CF14 3UZ. */
			postal_code?: string | null;
			/** The property name or number. */
			premises?: string | null;
			/** The region. For example Surrey. */
			region?: string | null;
		} | null;
		identification?: {
			/** The legal authority supervising the corporate entity with significant control. */
			legal_authority?: string | null;
			/** The legal form of the corporate entity with significant control as defined by its country of registration. */
			legal_form?: string | null;
			/** The place the corporate entity with significant control is registered. */
			place_registered?: string | null;
			/** The registration number of the corporate entity with significant control. */
			registration_number?: string | null;
			/** The country or state the corporate entity with significant control is registered in. */
			country_registered?: string | null;
		} | null;
		/** Indicates the nature of control the person with significant control holds. For enumeration descriptions see `description` section in the [enumeration mappings](https://github.com/companieshouse/api-enumerations/blob/master/psc_descriptions.yml) file. */
		natures_of_control?: Array<CompaniesHouseJsonValue> | null;
	};
	'controllers.corporateBeneficialOwner': {
		/** The ETag of the resource. */
		etag?: string | null;
		/** The date that Companies House was notified about this beneficial owner. */
		notified_on?: string | null;
		/** The date that Companies House was notified about the cessation of this beneficial owner. */
		ceased_on?: string | null;
		kind?: string | null;
		/** Name of the beneficial owner. */
		name?: string | null;
		/** A set of URLs related to the resource, including self. */
		links?: {
			/** Links to other persons with significant control resources associated with this person with significant control. */
			persons_with_significant_control?: {
				/** Link to the persons with significant control notification resource that this notification is associated with. */
				notifications?: string | null;
			} | null;
			/** The URL of the resource. */
			self?: string | null;
			/** The URL of the statement linked to this beneficial owner. */
			statement?: string | null;
		} | null;
		/** The address of the beneficial owner. */
		address?: {
			/** The first line of the address. */
			address_line_1?: string | null;
			/** The second line of the address. */
			address_line_2?: string | null;
			/** The care of name. */
			care_of?: string | null;
			/** The country. For example, United Kingdom. */
			country?: string | null;
			/** The locality. For example London. */
			locality?: string | null;
			/** The post-officer box number. */
			po_box?: string | null;
			/** The postal code. For example CF14 3UZ. */
			postal_code?: string | null;
			/** The property name or number. */
			premises?: string | null;
			/** The region. For example Surrey. */
			region?: string | null;
		} | null;
		/** The principal/registered office address of a corporate-entity-beneficial-owner of a registered-overseas-entity. */
		principal_office_address?: {
			/** The first line of the address. */
			address_line_1?: string | null;
			/** The second line of the address. */
			address_line_2?: string | null;
			/** The care of name. */
			care_of?: string | null;
			/** The country. For example, United Kingdom. */
			country?: string | null;
			/** The locality. For example London. */
			locality?: string | null;
			/** The post-officer box number. */
			po_box?: string | null;
			/** The postal code. For example CF14 3UZ. */
			postal_code?: string | null;
			/** The property name or number. */
			premises?: string | null;
			/** The region. For example Surrey. */
			region?: string | null;
		} | null;
		identification?: {
			/** The legal authority supervising the corporate entity beneficial owner. */
			legal_authority?: string | null;
			/** The legal form of the corporate entity beneficial owner as defined by its country of registration. */
			legal_form?: string | null;
			/** The place the corporate entity beneficial owner is registered. */
			place_registered?: string | null;
			/** The registration number of the corporate entity beneficial owner. */
			registration_number?: string | null;
			/** The country or state the corporate entity beneficial owner is registered in. */
			country_registered?: string | null;
		} | null;
		/** Indicates the nature of control the beneficial owner holds. For enumeration descriptions see `description` section in the [enumeration mappings](https://github.com/companieshouse/api-enumerations/blob/master/psc_descriptions.yml) file. */
		natures_of_control?: Array<CompaniesHouseJsonValue> | null;
		/** Flag indicating if the beneficial owner was declared as being sanctioned on the latest filing of the overseas entity */
		is_sanctioned?: boolean | null;
	};
	'controllers.getStatement': {
		/** The ETag of the resource. */
		etag?: string | null;
		kind?: string | null;
		/** The date that the person with significant control statement was processed by Companies House. */
		notified_on?: string | null;
		/** The date that Companies House was notified about the cessation of this person with significant control. */
		ceased_on?: string | null;
		/** The reason for the company withdrawing a <code>restrictions-notice-issued-to-psc</code> statement */
		restrictions_notice_withdrawal_reason?: string | null;
		/** Indicates the type of statement filed. For enumeration descriptions see `statement_description` section in the [enumeration mappings](https://github.com/companieshouse/api-enumerations/blob/master/psc_descriptions.yml) file. */
		statement?: string | null;
		/** The name of the psc linked to this statement. */
		linked_psc_name?: string | null;
		/** A set of URLs related to the resource, including self. */
		links?: {
			/** The URL of the resource. */
			self?: string | null;
			/** The URL of the person with significant control linked to this statement. */
			person_with_significant_control?: string | null;
		} | null;
	};
	'controllers.individual': {
		/** The ETag of the resource. */
		etag?: string | null;
		/** The date that Companies House was notified about this person with significant control. */
		notified_on?: string | null;
		/** The date that Companies House was notified about the cessation of this person with significant control. */
		ceased_on?: string | null;
		kind?: string | null;
		/** The place of residence of the person with significant control. */
		country_of_residence?: string | null;
		/** The date of birth of the person with significant control. */
		date_of_birth?: {
			/** The day of the date of birth. */
			day?: number | null;
			/** The month of date of birth. */
			month?: number | null;
			/** The year of date of birth. */
			year?: number | null;
		} | null;
		/** Name of the person with significant control. Generated by combining the name elements. */
		name?: string | null;
		/** A document encapsulating the separate elements of a person with significant control's name. */
		name_elements?: {
			/** The forename of the person with significant control. */
			forename?: string | null;
			/** Title of the person with significant control. */
			title?: string | null;
			/** The middle name of the person with significant control. */
			middle_name?: string | null;
			/** The surname of the person with significant control. */
			surname?: string | null;
		} | null;
		/** A set of URLs related to the resource, including self. */
		links?: {
			/** The URL of the resource. */
			self?: string | null;
			/** The URL of the statement linked to this person with significant control. */
			statement?: string | null;
			/** Links to other persons with significant control resources associated with this person with significant control. */
			persons_with_significant_control?: {
				/** Link to the persons with significant control notification resource that this notification is associated with. */
				notifications?: string | null;
			} | null;
		} | null;
		/** The nationality of the person with significant control. */
		nationality?: string | null;
		/** The service address of the person with significant control. If given, this address will be shown on the public record instead of the residential address. */
		address?: {
			/** The first line of the address. */
			address_line_1?: string | null;
			/** The second line of the address. */
			address_line_2?: string | null;
			/** Care of name. */
			care_of?: string | null;
			/** The country. For example, UK. */
			country?: string | null;
			/** The locality. For example London. */
			locality?: string | null;
			/** The post-officer box number. */
			po_box?: string | null;
			/** The postal code. For example CF14 3UZ. */
			postal_code?: string | null;
			/** The property name or number. */
			premises?: string | null;
			/** The region. For example Surrey. */
			region?: string | null;
		} | null;
		/** Indicates the nature of control the person with significant control holds. For enumeration descriptions see `description` section in the [enumeration mappings](https://github.com/companieshouse/api-enumerations/blob/master/psc_descriptions.yml) file. */
		natures_of_control?: Array<CompaniesHouseJsonValue> | null;
		/** Information relating to the identity verification of the person with significant control */
		identity_verification_details?: {
			/** The Anti-Money Laundering supervisory bodies that the authorised corporate service provider was registered with when verifying the person with significant control */
			anti_money_laundering_supervisory_bodies?: Array<string> | null;
			/** The date on which the identity verification statement was removed for the notification */
			appointment_verification_end_on?: string | null;
			/** The date from which an identity verification statement can be supplied for the notification */
			appointment_verification_statement_date?: string | null;
			/** The date by which an identity verification statement must be supplied for the notification */
			appointment_verification_statement_due_on?: string | null;
			/** The date on which the identity verification statement was supplied for the notification */
			appointment_verification_start_on?: string | null;
			/** The name of the authorised corporate service provider that verified the identity of the person with significant control */
			authorised_corporate_service_provider_name?: string | null;
			/** The date on which the authorised corporate service provider verified the identity of the person with significant control */
			identity_verified_on?: string | null;
			/** The name provided to the authorised corporate service provider by which the person with significant control prefers to be known */
			preferred_name?: string | null;
		} | null;
	};
	'controllers.individualBeneficialOwner': {
		/** The ETag of the resource. */
		etag?: string | null;
		/** The date that Companies House was notified about this beneficial owner. */
		notified_on?: string | null;
		/** The date that Companies House was notified about the cessation of this beneficial owner. */
		ceased_on?: string | null;
		kind?: string | null;
		/** The date of birth of the beneficial owner. */
		date_of_birth?: {
			/** The day of the date of birth. */
			day?: number | null;
			/** The month of date of birth. */
			month?: number | null;
			/** The year of date of birth. */
			year?: number | null;
		} | null;
		/** Name of the beneficial owner. Generated by combining the name elements. */
		name?: string | null;
		/** A document encapsulating the separate elements of a beneficial owner's name. */
		name_elements?: {
			/** The forename of the beneficial owner. */
			forename?: string | null;
			/** Title of the beneficial owner. */
			title?: string | null;
			/** The middle name of the beneficial owner. */
			middle_name?: string | null;
			/** The surname of the beneficial owner. */
			surname?: string | null;
		} | null;
		/** A set of URLs related to the resource, including self. */
		links?: {
			/** Links to other persons with significant control resources associated with this person with significant control. */
			persons_with_significant_control?: {
				/** Link to the persons with significant control notification resource that this notification is associated with. */
				notifications?: string | null;
			} | null;
			/** The URL of the resource. */
			self?: string | null;
			/** The URL of the statement linked to this beneficial owner. */
			statement?: string | null;
		} | null;
		/** The nationality of the beneficial owner. */
		nationality?: string | null;
		/** The service address of the beneficial owner. If given, this address will be shown on the public record instead of the residential address. */
		address?: {
			/** The first line of the address. */
			address_line_1?: string | null;
			/** The second line of the address. */
			address_line_2?: string | null;
			/** The care of name. */
			care_of?: string | null;
			/** The country. For example, United Kingdom. */
			country?: string | null;
			/** The locality. For example London. */
			locality?: string | null;
			/** The post-officer box number. */
			po_box?: string | null;
			/** The postal code. For example CF14 3UZ. */
			postal_code?: string | null;
			/** The property name or number. */
			premises?: string | null;
			/** The region. For example Surrey. */
			region?: string | null;
		} | null;
		/** Indicates the nature of control the beneficial owner holds. For enumeration descriptions see `description` section in the [enumeration mappings](https://github.com/companieshouse/api-enumerations/blob/master/psc_descriptions.yml) file. */
		natures_of_control?: Array<CompaniesHouseJsonValue> | null;
		/** Flag indicating if the beneficial owner was declared as being sanctioned on the latest filing of the overseas entity */
		is_sanctioned?: boolean | null;
	};
	'controllers.legalPerson': {
		/** The ETag of the resource. */
		etag?: string | null;
		/** The date that Companies House was notified about this person with significant control. */
		notified_on?: string | null;
		/** The date that Companies House was notified about the cessation of this person with significant control. */
		ceased_on?: string | null;
		kind?: string | null;
		/** Name of the person with significant control. */
		name?: string | null;
		/** A set of URLs related to the resource, including self. */
		links?: {
			/** The URL of the resource. */
			self?: string | null;
			/** The URL of the statement linked to this person with significant control. */
			statement?: string | null;
			/** Links to other persons with significant control resources associated with this person with significant control. */
			persons_with_significant_control?: {
				/** Link to the persons with significant control notification resource that this notification is associated with. */
				notifications?: string | null;
			} | null;
		} | null;
		/** The address of the person with significant control. */
		address?: {
			/** The first line of the address. */
			address_line_1?: string | null;
			/** The second line of the address. */
			address_line_2?: string | null;
			/** Care of name. */
			care_of?: string | null;
			/** The country. For example, UK. */
			country?: string | null;
			/** The locality. For example London. */
			locality?: string | null;
			/** The post-officer box number. */
			po_box?: string | null;
			/** The postal code. For example CF14 3UZ. */
			postal_code?: string | null;
			/** The property name or number. */
			premises?: string | null;
			/** The region. For example Surrey. */
			region?: string | null;
		} | null;
		identification?: {
			/** The legal authority supervising the legal person with significant control. */
			legal_authority?: string | null;
			/** The legal form of the legal person with significant control as defined by its country of registration. */
			legal_form?: string | null;
		} | null;
		/** Indicates the nature of control the person with significant control holds. For enumeration descriptions see `description` section in the [enumeration mappings](https://github.com/companieshouse/api-enumerations/blob/master/psc_descriptions.yml) file. */
		natures_of_control?: Array<CompaniesHouseJsonValue> | null;
	};
	'controllers.legalPersonBeneficialOwner': {
		/** The ETag of the resource. */
		etag?: string | null;
		/** The date that Companies House was notified about this beneficial owner. */
		notified_on?: string | null;
		/** The date that Companies House was notified about the cessation of this beneficial owner. */
		ceased_on?: string | null;
		kind?: string | null;
		/** Name of the beneficial owner. */
		name?: string | null;
		/** A set of URLs related to the resource, including self. */
		links?: {
			/** Links to other persons with significant control resources associated with this person with significant control. */
			persons_with_significant_control?: {
				/** Link to the persons with significant control notification resource that this notification is associated with. */
				notifications?: string | null;
			} | null;
			/** The URL of the resource. */
			self?: string | null;
			/** The URL of the statement linked to this beneficial owner. */
			statement?: string | null;
		} | null;
		/** The address of the beneficial owner. */
		address?: {
			/** The first line of the address. */
			address_line_1?: string | null;
			/** The second line of the address. */
			address_line_2?: string | null;
			/** The care of name. */
			care_of?: string | null;
			/** The country. For example, United Kingdom. */
			country?: string | null;
			/** The locality. For example London. */
			locality?: string | null;
			/** The post-officer box number. */
			po_box?: string | null;
			/** The postal code. For example CF14 3UZ. */
			postal_code?: string | null;
			/** The property name or number. */
			premises?: string | null;
			/** The region. For example Surrey. */
			region?: string | null;
		} | null;
		/** The principal/registered office address of a legal-person-beneficial-owner of a registered-overseas-entity. */
		principal_office_address?: {
			/** The first line of the address. */
			address_line_1?: string | null;
			/** The second line of the address. */
			address_line_2?: string | null;
			/** The care of name. */
			care_of?: string | null;
			/** The country. For example, United Kingdom. */
			country?: string | null;
			/** The locality. For example London. */
			locality?: string | null;
			/** The post-officer box number. */
			po_box?: string | null;
			/** The postal code. For example CF14 3UZ. */
			postal_code?: string | null;
			/** The property name or number. */
			premises?: string | null;
			/** The region. For example Surrey. */
			region?: string | null;
		} | null;
		identification?: {
			/** The legal authority supervising the legal person beneficial owner. */
			legal_authority?: string | null;
			/** The legal form of the legal person beneficial owner as defined by its country of registration. */
			legal_form?: string | null;
		} | null;
		/** Indicates the nature of control the beneficial owner holds. For enumeration descriptions see `description` section in the [enumeration mappings](https://github.com/companieshouse/api-enumerations/blob/master/psc_descriptions.yml) file. */
		natures_of_control?: Array<CompaniesHouseJsonValue> | null;
		/** Flag indicating if the beneficial owner was declared as being sanctioned on the latest filing of the overseas entity */
		is_sanctioned?: boolean | null;
	};
	'controllers.list': {
		/** The number of persons with significant control to return per page. */
		items_per_page?: number | null;
		/** The list of persons with significant control. */
		items?: Array<{
			/** The ETag of the resource. */
			etag?: string | null;
			/** The date that Companies House was notified about this person with significant control. */
			notified_on?: string | null;
			/** The date that Companies House was notified about the cessation of this person with significant control. */
			ceased_on?: string | null;
			/** The place of residence of the person with significant control. */
			country_of_residence?: string | null;
			/** The date of birth of the person with significant control. */
			date_of_birth?: {
				/** The month of date of birth. */
				month?: number | null;
				/** The year of date of birth. */
				year?: number | null;
			} | null;
			/** Name of the person with significant control. */
			name?: string | null;
			/** A document encapsulating the separate elements of a person with significant control's name. */
			name_elements?: {
				/** The forename of the person with significant control. */
				forename?: string | null;
				/** Title of the person with significant control. */
				title?: string | null;
				/** The middle name of the person with significant control. */
				middle_name?: string | null;
				/** The surname of the person with significant control. */
				surname?: string | null;
			} | null;
			/** A set of URLs related to the resource, including self. */
			links?: {
				/** The URL of the resource. */
				self?: string | null;
				/** The URL of the statement linked to this person with significant control. */
				statement?: string | null;
				/** Links to other persons with significant control resources associated with this person with significant control list item. */
				persons_with_significant_control?: {
					/** Link to the persons with significant control notification resource that this notification is associated with. */
					notifications?: string | null;
				} | null;
			} | null;
			/** The nationality of the person with significant control. */
			nationality?: string | null;
			identification?: {
				/** The legal authority supervising the corporate entity or legal person with significant control. */
				legal_authority?: string | null;
				/** The legal form of the corporate entity or legal person with significant control as defined by its country of registration. */
				legal_form?: string | null;
				/** The place the corporate entity with significant control is registered. */
				place_registered?: string | null;
				/** The registration number of the corporate entity with significant control. */
				registration_number?: string | null;
				/** The country or state the corporate entity with significant control is registered in. */
				country_registered?: string | null;
			} | null;
			/** Information relating to the identity verification of the person with significant control */
			identity_verification_details?: {
				/** The Anti-Money Laundering supervisory bodies that the authorised corporate service provider was registered with when verifying the person with significant control */
				anti_money_laundering_supervisory_bodies?: Array<string> | null;
				/** The date on which the identity verification statement was removed for the notification */
				appointment_verification_end_on?: string | null;
				/** The date from which an identity verification statement can be supplied for the notification */
				appointment_verification_statement_date?: string | null;
				/** The date by which an identity verification statement must be supplied for the notification */
				appointment_verification_statement_due_on?: string | null;
				/** The date on which the identity verification statement was supplied for the notification */
				appointment_verification_start_on?: string | null;
				/** The name of the authorised corporate service provider that verified the identity of the person with significant control */
				authorised_corporate_service_provider_name?: string | null;
				/** The date on which the authorised corporate service provider verified the identity of the person with significant control */
				identity_verified_on?: string | null;
				/** The name provided to the authorised corporate service provider by which the person with significant control prefers to be known */
				preferred_name?: string | null;
			} | null;
			/** Presence of that indicator means the super secure person status is ceased <br /> */
			ceased?: boolean | null;
			/** Description of the super secure legal statement <br /> */
			description?: string | null;
			kind?: string | null;
			/** The service address of the person with significant control. If given, this address will be shown on the public record instead of the residential address. */
			address?: {
				/** The first line of the address. */
				address_line_1?: string | null;
				/** The second line of the address. */
				address_line_2?: string | null;
				/** Care of name. */
				care_of?: string | null;
				/** The country. For example, UK. */
				country?: string | null;
				/** The locality. For example London. */
				locality?: string | null;
				/** The post-officer box number. */
				po_box?: string | null;
				/** The postal code. For example CF14 3UZ. */
				postal_code?: string | null;
				/** The property name or number. */
				premises?: string | null;
				/** The region. For example Surrey. */
				region?: string | null;
			} | null;
			/** Indicates the nature of control the person with significant control holds. For enumeration descriptions see `description` section in the [enumeration mappings](https://github.com/companieshouse/api-enumerations/blob/master/psc_descriptions.yml) file. */
			natures_of_control?: Array<string> | null;
			/** Flag indicating if the beneficial owner was declared as being sanctioned on the latest filing of the overseas entity */
			is_sanctioned?: boolean | null;
			/** The principal/registered office address of a corporate-entity-beneficial-owner or legal-person-beneficial-owner of a registered-overseas-entity. */
			principal_office_address?: {
				/** The first line of the address. */
				address_line_1?: string | null;
				/** The second line of the address. */
				address_line_2?: string | null;
				/** The care of name. */
				care_of?: string | null;
				/** The country. For example, United Kingdom. */
				country?: string | null;
				/** The locality. For example London. */
				locality?: string | null;
				/** The post-officer box number. */
				po_box?: string | null;
				/** The postal code. For example CF14 3UZ. */
				postal_code?: string | null;
				/** The property name or number. */
				premises?: string | null;
				/** The region. For example Surrey. */
				region?: string | null;
			} | null;
		}> | null;
		/** The offset into the entire result set that this page starts. */
		start_index?: number | null;
		/** The total number of persons with significant control in this result set. */
		total_results?: number | null;
		/** The number of active persons with significant control in this result set. */
		active_count?: number | null;
		/** The number of ceased persons with significant control in this result set. */
		ceased_count?: number | null;
		/** A set of URLs related to the resource, including self. */
		links?: {
			/** The URL of the resource. */
			self?: string | null;
			/** The URL of the person with significant control list resource. */
			persons_with_significant_control_list?: string | null;
		} | null;
	};
	'controllers.notifications': {
		/** The number of active persons with significant control notifications in this result set. */
		active_count?: number | null;
		/** The number of ceased persons with significant control notifications in this result set. */
		ceased_count?: number | null;
		/** The date of birth of the person with significant control. */
		date_of_birth?: {
			/** The month of date of birth. */
			month?: number | null;
			/** The year of date of birth. */
			year?: number | null;
		} | null;
		/** The number of inactive persons with significant control notifications in this result set. */
		inactive_count?: number | null;
		/** The list of person with significant control notifications. */
		items?: Array<{
			/** The service address of the person with significant control. If given, this address will be shown on the public record instead of the residential address. */
			address?: {
				/** The first line of the address. */
				address_line_1?: string | null;
				/** The second line of the address. */
				address_line_2?: string | null;
				/** Care of name. */
				care_of?: string | null;
				/** The country. For example, UK. */
				country?: string | null;
				/** The locality. For example London. */
				locality?: string | null;
				/** The post-office box number. */
				po_box?: string | null;
				/** The postal code. For example CF14 3UZ. */
				postal_code?: string | null;
				/** The property name or number. */
				premises?: string | null;
				/** The region. For example Surrey. */
				region?: string | null;
			} | null;
			/** The company information of the notification. */
			notified_to?: {
				/** The name of the company the person with significant control is notified to. */
				company_name?: string | null;
				/** The number of the company the person with significant control is notified to. */
				company_number?: string | null;
				/** The status of the company the person with significant control is notified to. */
				company_status?: string | null;
			} | null;
			/** The date that Companies House was notified about the cessation of this person with significant control. */
			ceased_on?: string | null;
			/** The place of residence of the person with significant control. */
			country_of_residence?: string | null;
			/** The ETag of the resource. */
			etag?: string | null;
			/** Information related to the registration of either a `corporate-entity-person-with-significant-control` or a `corporate-entity-beneficial-owner`. */
			identification?: {
				/** The country or state the corporate entity with significant control is registered in. */
				country_registered?: string | null;
				/** The legal authority supervising the corporate entity or legal person with significant control. */
				legal_authority?: string | null;
				/** The legal form of the corporate entity or legal person with significant control as defined by its country of registration. */
				legal_form?: string | null;
				/** The place the corporate entity with significant control is registered. */
				place_registered?: string | null;
				/** The registration number of the corporate entity with significant control. */
				registration_number?: string | null;
			} | null;
			/** Information relating to the identity verification of the person with significant control. */
			identity_verification_details?: {
				/** The Anti-Money Laundering supervisory bodies that the authorised corporate service provider was registered with when verifying the person with significant control */
				anti_money_laundering_supervisory_bodies?: Array<string> | null;
				/** The date on which the identity verification statement was removed for the notification. */
				appointment_verification_end_on?: string | null;
				/** The date on which the identity verification statement was supplied for the notification. */
				appointment_verification_start_on?: string | null;
				/** The date from which an identity verification statement can be supplied for the notification. */
				appointment_verification_statement_date?: string | null;
				/** The date by which an identity verification statement must be supplied for the notification. */
				appointment_verification_statement_due_on?: string | null;
				/** The name of the authorised corporate service provider that verified the identity of the person with significant control. */
				authorised_corporate_service_provider_name?: string | null;
				/** The date on which the authorised corporate service provider verified the identity of the person with significant control. */
				identity_verified_on?: string | null;
				/** The name provided to the authorised corporate service provider by which the person with significant control prefers to be known. */
				preferred_name?: string | null;
			} | null;
			/** Flag indicating if the beneficial owner was declared as being sanctioned on the latest filing of the overseas entity. */
			is_sanctioned?: boolean | null;
			/** Possible values are: <ul><li>individual-person-with-significant-control</li><li>corporate-entity-person-with-significant-control</li><li>legal-person-with-significant-control</li><li>individual-beneficial-owner</li><li>corporate-entity-beneficial-owner</li><li>legal-person-beneficial-owner</li></ul> */
			kind?: string | null;
			/** Links to other resources associated with this person with significant control notification resource. */
			links?: {
				/** Link to the company profile resource that this notification is associated with. */
				company?: string | null;
			} | null;
			/** Name of the person with significant control. */
			name?: string | null;
			/** A document encapsulating the separate elements of a person with significant control's name. */
			name_elements?: {
				/** The forename of the person with significant control. */
				forename?: string | null;
				/** The middle name of the person with significant control. */
				middle_name?: string | null;
				/** The surname of the person with significant control. */
				surname?: string | null;
				/** Title of the person with significant control. */
				title?: string | null;
			} | null;
			/** The nationality of the person with significant control. */
			nationality?: string | null;
			/** Indicates the nature of control the person with significant control holds. For enumeration descriptions see `description` [section in the enumeration mappings file](https://github.com/companieshouse/api-enumerations/blob/master/psc_descriptions.yml). */
			natures_of_control?: Array<string> | null;
			/** The date that Companies House was notified about this person with significant control. */
			notified_on?: string | null;
			/** The principal/registered office address of a corporate-entity-beneficial-owner or legal-person-beneficial-owner of a registered-overseas-entity. */
			principal_office_address?: {
				/** The first line of the address. */
				address_line_1?: string | null;
				/** The second line of the address. */
				address_line_2?: string | null;
				/** The care of name. */
				care_of?: string | null;
				/** The country. For example, United Kingdom. */
				country?: string | null;
				/** The locality. For example London. */
				locality?: string | null;
				/** The post-office box number. */
				po_box?: string | null;
				/** The postal code. For example CF14 3UZ. */
				postal_code?: string | null;
				/** The property name or number. */
				premises?: string | null;
				/** The region. For example Surrey. */
				region?: string | null;
			} | null;
		}> | null;
		/** The number of persons with significant control notifications to return per page. */
		items_per_page?: number | null;
		/** Possible values are: <ul><li>personal-notification</li></ul> */
		kind?: string | null;
		/** Links to other resources associated with this person with significant control notification resource. */
		links?: {
			/** Link to this person with significant control notification resource. */
			self?: string | null;
		} | null;
		/** The person with significant control name. */
		name?: string | null;
		/** The first row of data to retrieve, starting at 0. Use this parameter as a pagination mechanism along with the items_per_page parameter. */
		start_index?: number | null;
		/** The total number of persons with significant control notifications in this result set. */
		total_results?: number | null;
	};
	'controllers.protected': {
		/** The ETag of the resource. */
		etag?: string | null;
		kind?: string | null;
		/** Description of the super secure legal statement */
		description?: string | null;
		/** Information relating to the identity verification of the person with significant control */
		identity_verification_details?: {
			/** The date on which the identity verification statement was removed for the notification */
			appointment_verification_end_on?: string | null;
			/** The date on which the identity verification statement was supplied for the notification */
			appointment_verification_start_on?: string | null;
		} | null;
		/** Presence of that indicator means the super secure person status is ceased */
		ceased?: boolean | null;
		/** A set of URLs related to the resource, including self. */
		links?: {
			/** The URL of the resource. */
			self?: string | null;
		} | null;
	};
	'controllers.protectedBeneficialOwner': {
		/** The ETag of the resource. */
		etag?: string | null;
		kind?: string | null;
		/** Description of the super secure legal statement */
		description?: string | null;
		/** Presence of this indicator means the super secure beneficial owner status is ceased */
		ceased?: boolean | null;
		/** A set of URLs related to the resource, including self. */
		links?: {
			/** The URL of the resource. */
			self?: string | null;
		} | null;
	};
	'controllers.statements': {
		/** The number of persons with significant control statements to return per page. */
		items_per_page?: number | null;
		/** The list of persons with significant control statements. */
		items?: Array<{
			/** The ETag of the resource. */
			etag?: string | null;
			kind?: string | null;
			/** The date that the person with significant control statement was processed by Companies House. */
			notified_on?: string | null;
			/** The date that Companies House was notified about the cessation of this person with significant control. */
			ceased_on?: string | null;
			/** The reason for the company withdrawing a <code>restrictions-notice-issued-to-psc</code> statement */
			restrictions_notice_withdrawal_reason?: string | null;
			/** Indicates the type of statement filed. For enumeration descriptions see `statement_description` section in the [enumeration mappings](https://github.com/companieshouse/api-enumerations/blob/master/psc_descriptions.yml) file. */
			statement?: string | null;
			/** The name of the psc linked to this statement. */
			linked_psc_name?: string | null;
			/** A set of URLs related to the resource, including self. */
			links?: {
				/** The URL of the resource. */
				self?: string | null;
				/** The URL of the person with significant control linked to this statement. */
				person_with_significant_control?: string | null;
			} | null;
		}> | null;
		/** The offset into the entire result set that this page starts. */
		start_index?: number | null;
		/** The total number of persons with significant control statements in this result set. */
		total_results?: number | null;
		/** The number of active persons with significant control statements in this result set. */
		active_count?: number | null;
		/** The number of ceased persons with significant control statements in this result set. */
		ceased_count?: number | null;
		/** A set of URLs related to the resource, including self. */
		links?: {
			/** The URL of the resource. */
			self?: string | null;
			/** The URL of the persons with significant control statements list resource. */
			persons_with_significant_control_statements_list?: string | null;
		} | null;
	};
	'disqualifications.corporate': {
		/** The registration number of the disqualified officer. */
		company_number?: string | null;
		/** The country in which the disqualified officer was registered. */
		country_of_registration?: string | null;
		/** The ETag of the resource. */
		etag?: string | null;
		kind?: string | null;
		/** The name of the disqualified officer. */
		name?: string | null;
		/** Links to other resources associated with this officer disqualification resource. */
		links?: {
			/** Link to this disqualification resource. */
			self?: string | null;
		} | null;
		/** The officer's disqualifications. */
		disqualifications?: Array<{
			/** The case identifier of the disqualification. */
			case_identifier?: string | null;
			/** The address of the disqualified officer as provided by the disqualifying authority. */
			address?: {
				/** The first line of the address. */
				address_line_1?: string | null;
				/** The second line of the address. */
				address_line_2?: string | null;
				/** The country. For example, UK. */
				country?: string | null;
				/** The locality. For example London. */
				locality?: string | null;
				/** The postal code. For example CF14 3UZ. */
				postal_code?: string | null;
				/** The property name or number. */
				premises?: string | null;
				/** The region. For example Surrey. */
				region?: string | null;
			} | null;
			/** The companies in which the misconduct took place. */
			company_names?: Array<string> | null;
			/** The name of the court that handled the disqualification case. */
			court_name?: string | null;
			/** An enumeration type that provides the disqualifying authority that handled the disqualification case. For enumeration descriptions see `disqualification_type` section in the [enumeration mappings] (https://github.com/companieshouse/api-enumerations/blob/master/disqualified_officer_descriptions.yml) */
			disqualification_type?: string | null;
			/** The date that the disqualification starts. */
			disqualified_from?: string | null;
			/** The date that the disqualification ends. */
			disqualified_until?: string | null;
			/** The date the disqualification hearing was on. */
			heard_on?: string | null;
			/** The date the disqualification undertaking was agreed on. */
			undertaken_on?: string | null;
			/** The latest variation made to the disqualification. */
			last_variation?: Array<{
				/** The date the variation was made against the disqualification. */
				varied_on?: string | null;
				/** The case identifier of the variation. */
				case_identifier?: string | null;
				/** The name of the court that handled the variation case. */
				court_name?: string | null;
			}> | null;
			/** The reason for the disqualification. */
			reason?: {
				/** An enumeration type that provides the description for the reason of disqualification. For enumeration descriptions see `description_identifier` section in the [enumeration mappings](https://github.com/companieshouse/api-enumerations/blob/master/disqualified_officer_descriptions.yml) */
				description_identifier?: string | null;
				/** An enumeration type that provides the law under which the disqualification was made. For enumeration descriptions see `act` section in the [enumeration mappings](https://github.com/companieshouse/api-enumerations/blob/master/disqualified_officer_descriptions.yml) */
				act?: string | null;
				/** The article of the act under which the disqualification was made. Only applicable if `reason.act` is `company-directors-disqualification-northern-ireland-order-2002`. */
				article?: string | null;
				/** The section of the act under which the disqualification was made. Only applicable if `reason.act` is `company-directors-disqualification-act-1986` or `sanctions-anti-money-laundering-act-2018` or `sanctions-counter-terrorism-regulations-2019`. */
				section?: string | null;
			} | null;
		}> | null;
		/** Permissions that the disqualified officer has to act outside of their disqualification. */
		permissions_to_act?: Array<{
			/** The companies for which the disqualified officer has permission to act. */
			company_names?: Array<string> | null;
			/** The name of the court that granted the permission to act. */
			court_name?: string | null;
			/** The date that the permission ends. */
			expires_on?: string | null;
			/** The date that the permission starts. */
			granted_on?: string | null;
		}> | null;
		/** The disqualified officer's person number. */
		person_number?: string | null;
	};
	'disqualifications.individual': {
		/** The disqualified officer's date of birth. */
		date_of_birth?: string | null;
		/** The ETag of the resource. */
		etag?: string | null;
		/** The forename of the disqualified officer. */
		forename?: string | null;
		/** The honours that the disqualified officer has. */
		honours?: string | null;
		kind?: string | null;
		/** The nationality of the disqualified officer. */
		nationality?: string | null;
		/** The other forenames of the disqualified officer. */
		other_forenames?: string | null;
		/** The surname of the disqualified officer. */
		surname?: string | null;
		/** The title of the disqualified officer. */
		title?: string | null;
		/** Links to other resources associated with this officer disqualification resource. */
		links?: {
			/** Link to this disqualification resource. */
			self?: string | null;
		} | null;
		/** The officer's disqualifications. */
		disqualifications?: Array<{
			/** The case identifier of the disqualification. */
			case_identifier?: string | null;
			/** The address of the disqualified officer as provided by the disqualifying authority. */
			address?: {
				/** The first line of the address. */
				address_line_1?: string | null;
				/** The second line of the address. */
				address_line_2?: string | null;
				/** The country. For example, UK. */
				country?: string | null;
				/** The locality. For example London. */
				locality?: string | null;
				/** The postal code. For example CF14 3UZ. */
				postal_code?: string | null;
				/** The property name or number. */
				premises?: string | null;
				/** The region. For example Surrey. */
				region?: string | null;
			} | null;
			/** The companies in which the misconduct took place. */
			company_names?: Array<string> | null;
			/** The name of the court that handled the disqualification case. */
			court_name?: string | null;
			/** An enumeration type that provides the disqualifying authority that handled the disqualification case. For enumeration descriptions see `disqualification_type` section in the [enumeration mappings] (https://github.com/companieshouse/api-enumerations/blob/master/disqualified_officer_descriptions.yml) */
			disqualification_type?: string | null;
			/** The date that the disqualification starts. */
			disqualified_from?: string | null;
			/** The date that the disqualification ends. */
			disqualified_until?: string | null;
			/** The date the disqualification hearing was on. */
			heard_on?: string | null;
			/** The date the disqualification undertaking was agreed on. */
			undertaken_on?: string | null;
			/** The latest variation made to the disqualification. */
			last_variation?: Array<{
				/** The date the variation was made against the disqualification. */
				varied_on?: string | null;
				/** The case identifier of the variation. */
				case_identifier?: string | null;
				/** The name of the court that handled the variation case. */
				court_name?: string | null;
			}> | null;
			/** The reason for the disqualification. */
			reason?: {
				/** An enumeration type that provides the description for the reason of disqualification. For enumeration descriptions see `description_identifier` section in the [enumeration mappings](https://github.com/companieshouse/api-enumerations/blob/master/disqualified_officer_descriptions.yml) */
				description_identifier?: string | null;
				/** An enumeration type that provides the law under which the disqualification was made. For enumeration descriptions see `act` section in the [enumeration mappings](https://github.com/companieshouse/api-enumerations/blob/master/disqualified_officer_descriptions.yml) */
				act?: string | null;
				/** The article of the act under which the disqualification was made. Only applicable if `reason.act` is `company-directors-disqualification-northern-ireland-order-2002`. */
				article?: string | null;
				/** The section of the act under which the disqualification was made. Only applicable if `reason.act` is `company-directors-disqualification-act-1986` or `sanctions-anti-money-laundering-act-2018` or `sanctions-counter-terrorism-regulations-2019`. */
				section?: string | null;
			} | null;
		}> | null;
		/** Permissions to act that have been granted for the disqualified officer. */
		permissions_to_act?: Array<{
			/** The companies for which the disqualified officer has permission to act. */
			company_names?: Array<string> | null;
			/** The name of the court that granted the permission to act. */
			court_name?: string | null;
			/** The date that the permission ends. */
			expires_on?: string | null;
			/** The date that the permission starts. */
			granted_on?: string | null;
		}> | null;
		/** The disqualified officer's person number. */
		person_number?: string | null;
	};
	'filings.get': {
		/** Annotations for the filing */
		annotations?: Array<{
			/** The annotation text. */
			annotation?: string | null;
			/** The date the annotation was added. */
			date?: string | null;
			/** A description of the annotation. For enumeration descriptions see `description` section in the [enumeration mappings](https://github.com/companieshouse/api-enumerations/blob/master/filing_history_descriptions.yml) file. */
			description?: string | null;
		}> | null;
		/** Any filings associated with the current item */
		associated_filings?: Array<{
			/** The date the associated filing was processed. */
			date?: string | null;
			/** A description of the associated filing. For enumeration descriptions see `description` section in the [enumeration mappings](https://github.com/companieshouse/api-enumerations/blob/master/filing_history_descriptions.yml) file. */
			description?: string | null;
			/** The type of the associated filing. */
			type?: string | null;
		}> | null;
		/** The barcode of the document. */
		barcode?: string | null;
		/** The transaction ID of the filing. */
		transaction_id?: string | null;
		/** The category of the document filed. */
		category?: string | null;
		/** The date the filing was processed. */
		date?: string | null;
		/** A description of the filing. For enumeration descriptions see `description` section in the [enumeration mappings](https://github.com/companieshouse/api-enumerations/blob/master/filing_history_descriptions.yml) file. */
		description?: string | null;
		/** Links to other resources associated with this filing history item. */
		links?: {
			/** Link to this filing history item. */
			self?: string | null;
			/** Link to the document metadata associated with this filing history item. See the Document API documentation for more details. */
			document_metadata?: string | null;
		} | null;
		/** Number of pages within the PDF document (links.document_metadata) */
		pages?: number | null;
		/** If true, indicates this is a paper filing. */
		paper_filed?: boolean | null;
		/** Resolutions for the filing */
		resolutions?: Array<{
			/** The category of the resolution filed. */
			category?: string | null;
			/** A description of the associated filing. For enumeration descriptions see `description` section in the [enumeration mappings] (https://github.com/companieshouse/api-enumerations/blob/master/filing_history_descriptions.yml) file. */
			description?: string | null;
			/** The document id of the resolution. */
			document_id?: string | null;
			/** The date the resolution was processed. */
			receive_date?: string | null;
			/** The sub-category of the document filed. */
			subcategory?: string | null;
			/** The type of the associated filing. */
			type?: string | null;
		}> | null;
		/** The sub-category of the document filed. */
		subcategory?: string | null;
		/** The type of filing. */
		type?: string | null;
	};
	'filings.list': {
		/** The status of this filing history. */
		filing_history_status?: string | null;
		/** The ETag of the resource. */
		etag?: string | null;
		/** The filing history items. */
		items?: Array<{
			/** Annotations for the filing */
			annotations?: Array<{
				/** The annotation text. */
				annotation?: string | null;
				/** The date the annotation was added. */
				date?: string | null;
				/** A description of the annotation. For enumeration descriptions see `description` section in the [enumeration mappings](https://github.com/companieshouse/api-enumerations/blob/master/filing_history_descriptions.yml) file. */
				description?: string | null;
			}> | null;
			/** Any filings associated with the current item */
			associated_filings?: Array<{
				/** The date the associated filing was processed. */
				date?: string | null;
				/** A description of the associated filing. For enumeration descriptions see `description` section in the [enumeration mappings](https://github.com/companieshouse/api-enumerations/blob/master/filing_history_descriptions.yml) file. */
				description?: string | null;
				/** The type of the associated filing. */
				type?: string | null;
			}> | null;
			/** The barcode of the document. */
			barcode?: string | null;
			/** The transaction ID of the filing. */
			transaction_id?: string | null;
			/** The category of the document filed. */
			category?: string | null;
			/** The date the filing was processed. */
			date?: string | null;
			/** A description of the filing. For enumeration descriptions see `description` section in the [enumeration mappings](https://github.com/companieshouse/api-enumerations/blob/master/filing_history_descriptions.yml) file. */
			description?: string | null;
			/** Links to other resources associated with this filing history item. */
			links?: {
				/** Link to this filing history item. */
				self?: string | null;
				/** Link to the document metadata associated with this filing history item. See the Document API documentation for more details. */
				document_metadata?: string | null;
			} | null;
			/** Number of pages within the PDF document (links.document_metadata) */
			pages?: number | null;
			/** If true, indicates this is a paper filing. */
			paper_filed?: boolean | null;
			/** Resolutions for the filing */
			resolutions?: Array<{
				/** The category of the resolution filed. */
				category?: string | null;
				/** A description of the associated filing. For enumeration descriptions see `description` section in the [enumeration mappings] (https://github.com/companieshouse/api-enumerations/blob/master/filing_history_descriptions.yml) file. */
				description?: string | null;
				/** The document id of the resolution. */
				document_id?: string | null;
				/** The date the resolution was processed. */
				receive_date?: string | null;
				/** The sub-category of the document filed. */
				subcategory?: string | null;
				/** The type of the associated filing. */
				type?: string | null;
			}> | null;
			/** The sub-category of the document filed. */
			subcategory?: string | null;
			/** The type of filing. */
			type?: string | null;
		}> | null;
		/** The number of filing history items returned per page. */
		items_per_page?: number | null;
		/** Indicates this resource is a filing history. */
		kind?: string | null;
		/** The index into the entire result set that this result page starts. */
		start_index?: number | null;
		/** The total number of filing history items for this company. */
		total_count?: number | null;
	};
	'officers.appointments': {
		/** The officer's date of birth details. */
		date_of_birth?: {
			/** The month the officer was born in. */
			month?: number | null;
			/** The year the officer was born in. */
			year?: number | null;
		} | null;
		/** The ETag of the resource. */
		etag?: string | null;
		/** Indicator representing if the officer is a corporate body. */
		is_corporate_officer?: boolean | null;
		/** The list of officer appointments. */
		items?: Array<{
			/** The correspondence address of the officer. */
			address?: {
				/** The first line of the address. */
				address_line_1?: string | null;
				/** The second line of the address. */
				address_line_2?: string | null;
				/** The care of name. */
				care_of?: string | null;
				/** The country. For example, UK. */
				country?: string | null;
				/** The locality. For example London. */
				locality?: string | null;
				/** The post-office box number. */
				po_box?: string | null;
				/** The postal code. For example CF14 3UZ. */
				postal_code?: string | null;
				/** The property name or number. */
				premises?: string | null;
				/** The region. For example Surrey. */
				region?: string | null;
			} | null;
			/** The date the officer was appointed before. Only present when the `is_pre_1992_appointment` attribute is `true`. */
			appointed_before?: string | null;
			/** The date on which the officer was appointed. For the officer roles of `corporate-managing-officer` and `managing-officer` this is the date on which Companies House was notified about the officer. */
			appointed_on?: string | null;
			/** The company information of the appointment. */
			appointed_to?: {
				/** The name of the company the officer is acting for. */
				company_name?: string | null;
				/** The number of the company the officer is acting for. */
				company_number?: string | null;
				/** The status of the company the officer is acting for. */
				company_status?: string | null;
			} | null;
			/** The contact at the `corporate-managing-officer` of a `registered-overseas-entity`. */
			contact_details?: {
				/** The name of the contact. */
				contact_name?: string | null;
			} | null;
			/** The full name of the officer. */
			name?: string | null;
			/** The officer's place of residence. */
			country_of_residence?: string | null;
			/** Former names for the officer, if there are any. */
			former_names?: Array<{
				/** Former forenames of the officer. */
				forenames?: string | null;
				/** Former surnames of the officer. */
				surname?: string | null;
			}> | null;
			/** Only one from `eea`, `non-eea`, `uk-limited-company`, `other-corporate-body-or-firm` or `registered-overseas-entity-corporate-managing-officer` can be supplied, not multiples of them. */
			identification?: {
				/** The officer's identity type */
				identification_type?: string | null;
				/** The legal authority supervising the company. */
				legal_authority?: string | null;
				/** The legal form of the company as defined by its country of registration. */
				legal_form?: string | null;
				/** Place registered. */
				place_registered?: string | null;
				/** Company registration number. */
				registration_number?: string | null;
			} | null;
			/** Information relating to the identity verification of the officer */
			identity_verification_details?: {
				/** The Anti-Money Laundering supervisory bodies that the authorised corporate service provider was registered with when verifying the officer. */
				anti_money_laundering_supervisory_bodies?: Array<string> | null;
				/** The date on which the identity verification statement was removed for the appointment. */
				appointment_verification_end_on?: string | null;
				/** The date by which an identity verification statement must be supplied for the appointment. */
				appointment_verification_statement_due_on?: string | null;
				/** The date on which the identity verification statement was supplied for the appointment. */
				appointment_verification_start_on?: string | null;
				/** The name of the authorised corporate service provider that verified the identity of the officer. */
				authorised_corporate_service_provider_name?: string | null;
				/** The date on which the authorised corporate service provider verified the identity of the officer. */
				identity_verified_on?: string | null;
				/** The name provided to the authorised corporate service provider by which the officer prefers to be known. */
				preferred_name?: string | null;
			} | null;
			/** Indicator representing if the officer was appointed before their appointment date. */
			is_pre_1992_appointment?: boolean | null;
			/** Links to other resources associated with this officer appointment item. */
			links?: {
				/** Link to the company profile resource that this appointment is associated with. */
				company?: string | null;
			} | null;
			/** A document encapsulating the separate elements of a natural officer's name. */
			name_elements?: {
				/** The forename of the officer. */
				forename?: string | null;
				/** Title of the officer. */
				title?: string | null;
				/** Other forenames of the officer. */
				other_forenames?: string | null;
				/** The surname of the officer. */
				surname?: string | null;
				/** Honours an officer might have. */
				honours?: string | null;
			} | null;
			/** The officer's nationality. */
			nationality?: string | null;
			/** The officer's occupation. */
			occupation?: string | null;
			officer_role?: string | null;
			/** The principal/registered office address of a `corporate-managing-officer` of a `registered-overseas-entity`. */
			principal_office_address?: {
				/** The first line of the address. */
				address_line_1?: string | null;
				/** The second line of the address. */
				address_line_2?: string | null;
				/** The care of name. */
				care_of?: string | null;
				/** The country. For example, UK. */
				country?: string | null;
				/** The locality. For example London. */
				locality?: string | null;
				/** The post-office box number. */
				po_box?: string | null;
				/** The postal code. For example CF14 3UZ. */
				postal_code?: string | null;
				/** The property name or number. */
				premises?: string | null;
				/** The region. For example Surrey. */
				region?: string | null;
			} | null;
			/** The date the officer was resigned. For the officer roles of `corporate-managing-officer` and `managing-officer` this is the date on which Companies House was notified about the officers cessation. */
			resigned_on?: string | null;
			/** The responsibilities of the managing officer of a `registered-overseas-entity`. */
			responsibilities?: string | null;
		}> | null;
		/** The number of officer appointments to return per page. */
		items_per_page?: number | null;
		kind?: string | null;
		/** Links to other resources associated with this officer appointment resource. */
		links?: {
			/** Link to this officer appointment resource. */
			self?: string | null;
		} | null;
		/** The corporate or natural officer name. */
		name?: string | null;
		/** The first row of data to retrieve, starting at 0. Use this parameter as a pagination mechanism along with the `items_per_page` parameter. */
		start_index?: number | null;
		/** The total number of officer appointments in this result set. */
		total_results?: number | null;
	};
	'officers.get': {
		/** The correspondence address of the officer. */
		address?: {
			/** The first line of the address. */
			address_line_1?: string | null;
			/** The second line of the address. */
			address_line_2?: string | null;
			/** The care of name. */
			care_of?: string | null;
			/** The country e.g. United Kingdom. */
			country?: string | null;
			/** The locality e.g. London. */
			locality?: string | null;
			/** The post-office box number. */
			po_box?: string | null;
			/** The postal code e.g. CF14 3UZ. */
			postal_code?: string | null;
			/** The property name or number. */
			premises?: string | null;
			/** The region e.g. Surrey. */
			region?: string | null;
		} | null;
		/** The date on which the officer was appointed. For the officer roles of `corporate-managing-officer` and `managing-officer` this is the date on which Companies House was notified about the officer. */
		appointed_on?: string | null;
		/** The contact at the `corporate-managing-officer` of a `registered-overseas-entity`. */
		contact_details?: {
			/** The name of the contact. */
			contact_name?: string | null;
		} | null;
		/** The officer's place of residence. */
		country_of_residence?: string | null;
		/** Details of director date of birth. */
		date_of_birth?: {
			/** The month of date of birth. */
			month?: number | null;
			/** The year of date of birth. */
			year?: number | null;
		} | null;
		/** Links to other resources associated with this officer list item. */
		links?: {
			/** Link to this individual company officer appointment resource. */
			self?: string | null;
			/** Links to other officer resources associated with this officer list item. */
			officer?: {
				/** Link to the officer appointment resource that this appointment is associated with. */
				appointments?: string | null;
			} | null;
		} | null;
		/** Corporate or natural officer name. */
		name?: string | null;
		/** The officer's nationality. */
		nationality?: string | null;
		/** The officer's job title. */
		occupation?: string | null;
		officer_role?: string | null;
		/** Unique person identifier as displayed in bulk products 195, 198, 208, 209 and 216. */
		person_number?: string | null;
		/** The principal/registered office address of a `corporate-managing-officer` of a `registered-overseas-entity`. */
		principal_office_address?: {
			/** The first line of the address. */
			address_line_1?: string | null;
			/** The second line of the address. */
			address_line_2?: string | null;
			/** The care of name. */
			care_of?: string | null;
			/** The country e.g. United Kingdom. */
			country?: string | null;
			/** The locality e.g. London. */
			locality?: string | null;
			/** The post-office box number. */
			po_box?: string | null;
			/** The postal code e.g. CF14 3UZ. */
			postal_code?: string | null;
			/** The property name or number. */
			premises?: string | null;
			/** The region e.g. Surrey. */
			region?: string | null;
		} | null;
		/** The date the officer was resigned. For the officer roles of `corporate-managing-officer` and `managing-officer` this is the date on which Companies House was notified about the officers cessation. */
		resigned_on?: string | null;
		/** The responsibilities of the managing officer of a `registered-overseas-entity`. */
		responsibilities?: string | null;
		/** Former names for the officer. */
		former_names?: Array<{
			/** Former forenames of the officer. */
			forenames?: string | null;
			/** Former surnames of the officer. */
			surname?: string | null;
		}> | null;
		/** Only one from `eea`, `non-eea`, `uk-limited-company`, `other-corporate-body-or-firm` or `registered-overseas-entity-corporate-managing-officer` can be supplied, not multiples of them. */
		identification?: {
			/** The officer's identity type */
			identification_type?: string | null;
			/** The legal authority supervising the company. */
			legal_authority?: string | null;
			/** The legal form of the company as defined by its country of registration. */
			legal_form?: string | null;
			/** Place registered. */
			place_registered?: string | null;
			/** Company registration number. */
			registration_number?: string | null;
		} | null;
		/** Information relating to the identity verification of the officer */
		identity_verification_details?: {
			/** The Anti-Money Laundering supervisory bodies that the authorised corporate service provider was registered with when verifying the officer. */
			anti_money_laundering_supervisory_bodies?: Array<string> | null;
			/** The date on which the identity verification statement was removed for the appointment. */
			appointment_verification_end_on?: string | null;
			/** The date by which an identity verification statement must be supplied for the appointment. */
			appointment_verification_statement_due_on?: string | null;
			/** The date on which the identity verification statement was supplied for the appointment. */
			appointment_verification_start_on?: string | null;
			/** The name of the authorised corporate service provider that verified the identity of the officer. */
			authorised_corporate_service_provider_name?: string | null;
			/** The date on which the authorised corporate service provider verified the identity of the officer. */
			identity_verified_on?: string | null;
			/** The name provided to the authorised corporate service provider by which the officer prefers to be known. */
			preferred_name?: string | null;
		} | null;
		/** The date the officer was appointed before. Only present when the <code>is_pre_1992_appointment</code> attribute is <code>true</code>. */
		appointed_before?: string | null;
		/** The Etag of the resource */
		etag?: string | null;
		/** Indicator representing if the officer was appointed before their appointment date. */
		is_pre_1992_appointment?: boolean | null;
	};
	'officers.list': {
		/** The number of active officers in this result set. */
		active_count?: number | null;
		/** The ETag of the resource. */
		etag?: string | null;
		/** The list of officers. */
		items?: Array<{
			/** The correspondence address of the officer. */
			address?: {
				/** The first line of the address. */
				address_line_1?: string | null;
				/** The second line of the address. */
				address_line_2?: string | null;
				/** The care of name. */
				care_of?: string | null;
				/** The country e.g. United Kingdom. */
				country?: string | null;
				/** The locality e.g. London. */
				locality?: string | null;
				/** The post-office box number. */
				po_box?: string | null;
				/** The postal code e.g. CF14 3UZ. */
				postal_code?: string | null;
				/** The property name or number. */
				premises?: string | null;
				/** The region e.g. Surrey. */
				region?: string | null;
			} | null;
			/** The date on which the officer was appointed. For the officer roles of `corporate-managing-officer` and `managing-officer` this is the date on which Companies House was notified about the officer. */
			appointed_on?: string | null;
			/** The contact at the `corporate-managing-officer` of a `registered-overseas-entity`. */
			contact_details?: {
				/** The name of the contact. */
				contact_name?: string | null;
			} | null;
			/** The officer's place of residence. */
			country_of_residence?: string | null;
			/** Details of director date of birth. */
			date_of_birth?: {
				/** The month of date of birth. */
				month?: number | null;
				/** The year of date of birth. */
				year?: number | null;
			} | null;
			/** Links to other resources associated with this officer list item. */
			links?: {
				/** Link to this individual company officer appointment resource. */
				self?: string | null;
				/** Links to other officer resources associated with this officer list item. */
				officer?: {
					/** Link to the officer appointment resource that this appointment is associated with. */
					appointments?: string | null;
				} | null;
			} | null;
			/** Corporate or natural officer name. */
			name?: string | null;
			/** The officer's nationality. */
			nationality?: string | null;
			/** The officer's job title. */
			occupation?: string | null;
			officer_role?: string | null;
			/** Unique person identifier as displayed in bulk products 195, 198, 208, 209 and 216. */
			person_number?: string | null;
			/** The principal/registered office address of a `corporate-managing-officer` of a `registered-overseas-entity`. */
			principal_office_address?: {
				/** The first line of the address. */
				address_line_1?: string | null;
				/** The second line of the address. */
				address_line_2?: string | null;
				/** The care of name. */
				care_of?: string | null;
				/** The country e.g. United Kingdom. */
				country?: string | null;
				/** The locality e.g. London. */
				locality?: string | null;
				/** The post-office box number. */
				po_box?: string | null;
				/** The postal code e.g. CF14 3UZ. */
				postal_code?: string | null;
				/** The property name or number. */
				premises?: string | null;
				/** The region e.g. Surrey. */
				region?: string | null;
			} | null;
			/** The date the officer was resigned. For the officer roles of `corporate-managing-officer` and `managing-officer` this is the date on which Companies House was notified about the officers cessation. */
			resigned_on?: string | null;
			/** The responsibilities of the managing officer of a `registered-overseas-entity`. */
			responsibilities?: string | null;
			/** Former names for the officer. */
			former_names?: Array<{
				/** Former forenames of the officer. */
				forenames?: string | null;
				/** Former surnames of the officer. */
				surname?: string | null;
			}> | null;
			/** Only one from `eea`, `non-eea`, `uk-limited-company`, `other-corporate-body-or-firm` or `registered-overseas-entity-corporate-managing-officer` can be supplied, not multiples of them. */
			identification?: {
				/** The officer's identity type */
				identification_type?: string | null;
				/** The legal authority supervising the company. */
				legal_authority?: string | null;
				/** The legal form of the company as defined by its country of registration. */
				legal_form?: string | null;
				/** Place registered. */
				place_registered?: string | null;
				/** Company registration number. */
				registration_number?: string | null;
			} | null;
			/** Information relating to the identity verification of the officer */
			identity_verification_details?: {
				/** The Anti-Money Laundering supervisory bodies that the authorised corporate service provider was registered with when verifying the officer. */
				anti_money_laundering_supervisory_bodies?: Array<string> | null;
				/** The date on which the identity verification statement was removed for the appointment. */
				appointment_verification_end_on?: string | null;
				/** The date by which an identity verification statement must be supplied for the appointment. */
				appointment_verification_statement_due_on?: string | null;
				/** The date on which the identity verification statement was supplied for the appointment. */
				appointment_verification_start_on?: string | null;
				/** The name of the authorised corporate service provider that verified the identity of the officer. */
				authorised_corporate_service_provider_name?: string | null;
				/** The date on which the authorised corporate service provider verified the identity of the officer. */
				identity_verified_on?: string | null;
				/** The name provided to the authorised corporate service provider by which the officer prefers to be known. */
				preferred_name?: string | null;
			} | null;
			/** The date the officer was appointed before. Only present when the <code>is_pre_1992_appointment</code> attribute is <code>true</code>. */
			appointed_before?: string | null;
			/** The Etag of the resource */
			etag?: string | null;
			/** Indicator representing if the officer was appointed before their appointment date. */
			is_pre_1992_appointment?: boolean | null;
		}> | null;
		/** The number of officers to return per page. */
		items_per_page?: number | null;
		kind?: string | null;
		/** Links to other resources associated with this officer list resource. */
		links?: {
			/** Link to this officer list resource. */
			self?: string | null;
		} | null;
		/** The number of resigned officers in this result set. */
		resigned_count?: number | null;
		/** The offset into the entire result set that this page starts. */
		start_index?: number | null;
		/** The total number of officers in this result set. */
		total_results?: number | null;
	};
	'search.advancedCompanies': {
		etag?: string | null;
		items?: Array<{
			/** The company name associated with the company */
			company_name?: string | null;
			/** The company number of the company */
			company_number?: string | null;
			/** The status of the company. For enumeration descriptions see `company_status` section in the [enumeration mappings] (https://github.com/companieshouse/api-enumerations/blob/master/constants.yml) */
			company_status?: string | null;
			/** The type of the company. For enumeration descriptions see `company_type` section in the [enumeration mappings](https://github.com/companieshouse/api-enumerations/blob/master/constants.yml) */
			company_type?: string | null;
			/** The subtype of the company. For enumeration descriptions see `company_subtype` section in the [enumeration mappings](https://github.com/companieshouse/api-enumerations/blob/master/constants.yml) */
			company_subtype?: string | null;
			/** The type of search result */
			kind?: string | null;
			/** The link to the company */
			links?: {
				/** The link to the company */
				company_profile?: string | null;
			} | null;
			/** The date that the company was dissolved */
			date_of_cessation?: string | null;
			/** The date that the company was incorporated */
			date_of_creation?: string | null;
			/** This will only appear if there are ROA details in the company record */
			registered_office_address?: {
				/** The first line of the address e.g Crown Way */
				address_line_1?: string | null;
				/** The second line of the address */
				address_line_2?: string | null;
				/** The town associated to the ROA e.g Cardiff */
				locality?: string | null;
				/** The postal code e.g CF14 3UZ */
				postal_code?: string | null;
				/** The region e.g Surrey. */
				region?: string | null;
				/** The country. */
				country?: string | null;
			} | null;
			/** SIC codes for this company */
			sic_codes?: Array<string> | null;
		}> | null;
		kind?: string | null;
		top_hit?:
			| ({
					/** The company name associated with the company */
					company_name?: string | null;
					/** The company number of the company */
					company_number?: string | null;
					/** The status of the company. For enumeration descriptions see `company_status` section in the [enumeration mappings] (https://github.com/companieshouse/api-enumerations/blob/master/constants.yml) */
					company_status?: string | null;
					/** The type of the company. For enumeration descriptions see `company_type` section in the [enumeration mappings](https://github.com/companieshouse/api-enumerations/blob/master/constants.yml) */
					company_type?: string | null;
					/** The subtype of the company. For enumeration descriptions see `company_subtype` section in the [enumeration mappings](https://github.com/companieshouse/api-enumerations/blob/master/constants.yml) */
					company_subtype?: string | null;
					/** The type of search result */
					kind?: string | null;
					/** The link to the company */
					links?: {
						/** The link to the company */
						company_profile?: string | null;
					} | null;
					/** The date that the company was dissolved */
					date_of_cessation?: string | null;
					/** The date that the company was incorporated */
					date_of_creation?: string | null;
					/** This will only appear if there are ROA details in the company record */
					registered_office_address?: {
						/** The first line of the address e.g Crown Way */
						address_line_1?: string | null;
						/** The second line of the address */
						address_line_2?: string | null;
						/** The town associated to the ROA e.g Cardiff */
						locality?: string | null;
						/** The postal code e.g CF14 3UZ */
						postal_code?: string | null;
						/** The region e.g Surrey. */
						region?: string | null;
						/** The country. */
						country?: string | null;
					} | null;
					/** SIC codes for this company */
					sic_codes?: Array<string> | null;
			  } & CompaniesHouseJsonValue)
			| null;
		/** The number of matches found using advanced search */
		hits?: string | null;
	};
	'search.all': {
		/** The number of further search results available for the current search. */
		total_results?: number | null;
		/** The index into the entire result set that this result page starts. */
		start_index?: number | null;
		/** The number of search items returned per page. */
		items_per_page?: number | null;
		/** The ETag of the resource */
		etag?: string | null;
	} & {
		/** The type of search response returned. */
		kind?: string | null;
		/** The results of the completed search. See `items.kind` for details of each specific result resource returned., */
		items?: Array<
			{
				/** The title of the search result. */
				title?: string | null;
				/** A single line address. This will be the address that matched within the indexed document or the primary address otherwise (as returned by the `address` member). */
				address_snippet?: string | null;
				/** The URL of the search result. */
				links?: {
					/** The URL of the resource being returned by the search item. */
					self?: string | null;
				} | null;
				/** The result description. */
				description?: string | null;
				/** Summary information for the result showing additional details that have matched. */
				snippet?: string | null;
				/** A list of members and arrays of character offset defining substrings that matched the search terms. */
				matches?: {
					/** An array of character offset into the `title` string. These always occur in pairs and define the start and end of substrings in the member `title` that matched the search terms. The first character of the string is index 1. */
					title?: Array<number> | null;
					/** An array of character offset into the `snippet` string. These always occur in pairs and define the start and end of substrings in the member `snippet` that matched the search terms. The first character of the string is index 1. */
					snippet?: Array<number> | null;
					/** An array of character offset into the `address_snippet` string. These always occur in pairs and define the start and end of substrings in the member `address_snippet` that matched the search terms. */
					address_snippet?: Array<number> | null;
				} | null;
			} & {
				/** The type of search result. Refer to the full resource descriptions [CompanySearch resource](api/docs/company/company_number/CompanySearch-resource.html) [OfficerSearch resource] (api/docs/company/company_number/OfficerSearch-resource.html) and [DisqualifiedOfficerSearch… */
				kind?: string | null;
				/** An array of enumeration types that make up the search description. See search_descriptions_raw.yaml in api-enumerations */
				description_identifier?: Array<string> | null;
				/** The address of the company's registered office. */
				address?: {
					/** The first line of the address. */
					address_line_1?: string | null;
					/** The second line of the address. */
					address_line_2?: string | null;
					/** The country. */
					country?: string | null;
					/** The locality e.g London. */
					locality?: string | null;
					/** The post-office box number. */
					po_box?: string | null;
					/** The postal code e.g CF14 3UZ. */
					postal_code?: string | null;
					/** The care of name. */
					care_of?: string | null;
					/** The region e.g Surrey. */
					region?: string | null;
				} | null;
			}
		> | null;
	};
	'search.alphabeticalCompanies': {
		items?: Array<{
			/** The company name associated with the company */
			company_name?: string | null;
			/** The company number of the company */
			company_number?: string | null;
			/** The status of the company */
			company_status?: string | null;
			/** The alphakey with it's id associated with the company */
			ordered_alpha_key_with_id?: string | null;
			/** The type of search result */
			kind?: string | null;
			/** The link to the company */
			links?: {
				/** The link to the company */
				company_profile?: string | null;
			} | null;
			/** The type of company associated with the company */
			company_type?: string | null;
		}> | null;
		kind?: string | null;
		top_hit?:
			| ({
					/** The company name associated with the company */
					company_name?: string | null;
					/** The company number of the company */
					company_number?: string | null;
					/** The status of the company */
					company_status?: string | null;
					/** The alphakey with it's id associated with the company */
					ordered_alpha_key_with_id?: string | null;
					/** The type of search result */
					kind?: string | null;
					/** The link to the company */
					links?: {
						/** The link to the company */
						company_profile?: string | null;
					} | null;
					/** The type of company associated with the company */
					company_type?: string | null;
			  } & CompaniesHouseJsonValue)
			| null;
	};
	'search.companies': {
		/** The number of further search results available for the current search. */
		total_results?: number | null;
		/** The index into the entire result set that this result page starts. */
		start_index?: number | null;
		/** The number of search items returned per page. */
		items_per_page?: number | null;
		/** The ETag of the resource */
		etag?: string | null;
	} & {
		/** The type of search response returned. */
		kind?: string | null;
		/** The results of the completed search. */
		items?: Array<
			{
				/** The title of the search result. */
				title?: string | null;
				/** A single line address. This will be the address that matched within the indexed document or the primary address otherwise (as returned by the `address` member). */
				address_snippet?: string | null;
				/** The URL of the search result. */
				links?: {
					/** The URL of the resource being returned by the search item. */
					self?: string | null;
				} | null;
				/** The result description. */
				description?: string | null;
				/** Summary information for the result showing additional details that have matched. */
				snippet?: string | null;
				/** A list of members and arrays of character offset defining substrings that matched the search terms. */
				matches?: {
					/** An array of character offset into the `title` string. These always occur in pairs and define the start and end of substrings in the member `title` that matched the search terms. The first character of the string is index 1. */
					title?: Array<number> | null;
					/** An array of character offset into the `snippet` string. These always occur in pairs and define the start and end of substrings in the member `snippet` that matched the search terms. The first character of the string is index 1. */
					snippet?: Array<number> | null;
					/** An array of character offset into the `address_snippet` string. These always occur in pairs and define the start and end of substrings in the member `address_snippet` that matched the search terms. */
					address_snippet?: Array<number> | null;
				} | null;
			} & {
				/** The type of search result. */
				kind?: string | null;
				/** An array of enumeration types that make up the search description. See search_descriptions_raw.yaml in api-enumerations */
				description_identifier?: Array<string> | null;
				/** The company registration / incorporation number of the company. */
				company_number?: string | null;
				/** The date the company was created. */
				date_of_creation?: string | null;
				/** The date the company ended. */
				date_of_cessation?: string | null;
				/** The company type. */
				company_type?: string | null;
				/** The company status. */
				company_status?: string | null;
				/** The address of the company's registered office. */
				address?: {
					/** The first line of the address. */
					address_line_1?: string | null;
					/** The second line of the address. */
					address_line_2?: string | null;
					/** The country. */
					country?: string | null;
					/** The locality e.g London. */
					locality?: string | null;
					/** The post-office box number. */
					po_box?: string | null;
					/** The postal code e.g CF14 3UZ. */
					postal_code?: string | null;
					/** The care of name. */
					care_of?: string | null;
					/** The region e.g Surrey. */
					region?: string | null;
				} | null;
			}
		> | null;
	};
	'search.disqualifiedOfficers': {
		/** The number of further search results available for the current search. */
		total_results?: number | null;
		/** The index into the entire result set that this result page starts. */
		start_index?: number | null;
		/** The number of search items returned per page. */
		items_per_page?: number | null;
		/** The ETag of the resource */
		etag?: string | null;
	} & {
		/** The type of response returned. */
		kind?: string | null;
		/** The results of the completed search. */
		items?: Array<
			{
				/** The title of the search result. */
				title?: string | null;
				/** A single line address. This will be the address that matched within the indexed document or the primary address otherwise (as returned by the `address` member). */
				address_snippet?: string | null;
				/** The URL of the search result. */
				links?: {
					/** The URL of the resource being returned by the search item. */
					self?: string | null;
				} | null;
				/** The result description. */
				description?: string | null;
				/** Summary information for the result showing additional details that have matched. */
				snippet?: string | null;
				/** A list of members and arrays of character offset defining substrings that matched the search terms. */
				matches?: {
					/** An array of character offset into the `title` string. These always occur in pairs and define the start and end of substrings in the member `title` that matched the search terms. The first character of the string is index 1. */
					title?: Array<number> | null;
					/** An array of character offset into the `snippet` string. These always occur in pairs and define the start and end of substrings in the member `snippet` that matched the search terms. The first character of the string is index 1. */
					snippet?: Array<number> | null;
					/** An array of character offset into the `address_snippet` string. These always occur in pairs and define the start and end of substrings in the member `address_snippet` that matched the search terms. */
					address_snippet?: Array<number> | null;
				} | null;
			} & {
				/** Describes the type of result returned. */
				kind?: string | null;
				/** The disqualified officer's date of birth. */
				date_of_birth?: string | null;
				/** An array of enumeration types that make up the search description. See search_descriptions_raw.yaml in api-enumerations. */
				description_identifiers?: Array<string> | null;
				/** The address of the disqualified officer as provided by the disqualifying authority. */
				address?: {
					/** The first line of the address. */
					address_line_1?: string | null;
					/** The second line of the address. */
					address_line_2?: string | null;
					/** The country. For example UK. */
					country?: string | null;
					/** The locality. For example London. */
					locality?: string | null;
					/** The postal code. For example CF14 3UZ. */
					postal_code?: string | null;
					/** The property name or number. */
					premises?: string | null;
					/** The region. For example Surrey. */
					region?: string | null;
				} | null;
			}
		> | null;
	};
	'search.dissolvedCompanies': {
		etag?: string | null;
		items?: Array<{
			/** The company name associated with the dissolved company */
			company_name?: string | null;
			/** The company number of the dissolved company */
			company_number?: string | null;
			/** The status of the company */
			company_status?: string | null;
			/** The alphakey with it's id associated with the dissolved company */
			ordered_alpha_key_with_id?: string | null;
			/** The type of search result */
			kind?: string | null;
			/** The date that the company was dissolved */
			date_of_cessation?: string | null;
			/** The date that the company was incorporated */
			date_of_creation?: string | null;
			/** This will only appear if there are ROA details in the company record */
			registered_office_address?: {
				/** The first line of the address e.g Crown Way */
				address_line_1?: string | null;
				/** The second line of the address */
				address_line_2?: string | null;
				/** The town associated to the ROA e.g Cardiff */
				locality?: string | null;
				/** The postal code e.g CF14 3UZ */
				postal_code?: string | null;
			} | null;
			previous_company_names?: Array<{
				/** The company number of the dissolved company */
				company_number?: string | null;
				/** The date that the company ceased being known under the company name */
				ceased_on?: string | null;
				/** The date that the company started being known under the company name */
				effective_from?: string | null;
				/** The previous name of the company */
				name?: string | null;
			}> | null;
			matched_previous_company_name?: {
				/** The company number of the dissolved company */
				company_number?: string | null;
				/** The date that the company ceased being known under the company name */
				ceased_on?: string | null;
				/** The date that the company started being known under the company name */
				effective_from?: string | null;
				/** The previous name of the company */
				name?: string | null;
			} | null;
		}> | null;
		kind?: string | null;
		top_hit?:
			| ({
					/** The company name associated with the dissolved company */
					company_name?: string | null;
					/** The company number of the dissolved company */
					company_number?: string | null;
					/** The status of the company */
					company_status?: string | null;
					/** The alphakey with it's id associated with the dissolved company */
					ordered_alpha_key_with_id?: string | null;
					/** The type of search result */
					kind?: string | null;
					/** The date that the company was dissolved */
					date_of_cessation?: string | null;
					/** The date that the company was incorporated */
					date_of_creation?: string | null;
					/** This will only appear if there are ROA details in the company record */
					registered_office_address?: {
						/** The first line of the address e.g Crown Way */
						address_line_1?: string | null;
						/** The second line of the address */
						address_line_2?: string | null;
						/** The town associated to the ROA e.g Cardiff */
						locality?: string | null;
						/** The postal code e.g CF14 3UZ */
						postal_code?: string | null;
					} | null;
					previous_company_names?: Array<{
						/** The company number of the dissolved company */
						company_number?: string | null;
						/** The date that the company ceased being known under the company name */
						ceased_on?: string | null;
						/** The date that the company started being known under the company name */
						effective_from?: string | null;
						/** The previous name of the company */
						name?: string | null;
					}> | null;
					matched_previous_company_name?: {
						/** The company number of the dissolved company */
						company_number?: string | null;
						/** The date that the company ceased being known under the company name */
						ceased_on?: string | null;
						/** The date that the company started being known under the company name */
						effective_from?: string | null;
						/** The previous name of the company */
						name?: string | null;
					} | null;
			  } & CompaniesHouseJsonValue)
			| null;
		/** The number of hits returned on a best-match or previous-company-names search */
		hits?: string | null;
	};
	'search.officers': {
		/** The number of further search results available for the current search. */
		total_results?: number | null;
		/** The index into the entire result set that this result page starts. */
		start_index?: number | null;
		/** The number of search items returned per page. */
		items_per_page?: number | null;
		/** The ETag of the resource */
		etag?: string | null;
	} & {
		/** The type of response returned. */
		kind?: string | null;
		/** The results of the completed search. */
		items?: Array<
			{
				/** The title of the search result. */
				title?: string | null;
				/** A single line address. This will be the address that matched within the indexed document or the primary address otherwise (as returned by the `address` member). */
				address_snippet?: string | null;
				/** The URL of the search result. */
				links?: {
					/** The URL of the resource being returned by the search item. */
					self?: string | null;
				} | null;
				/** The result description. */
				description?: string | null;
				/** Summary information for the result showing additional details that have matched. */
				snippet?: string | null;
				/** A list of members and arrays of character offset defining substrings that matched the search terms. */
				matches?: {
					/** An array of character offset into the `title` string. These always occur in pairs and define the start and end of substrings in the member `title` that matched the search terms. The first character of the string is index 1. */
					title?: Array<number> | null;
					/** An array of character offset into the `snippet` string. These always occur in pairs and define the start and end of substrings in the member `snippet` that matched the search terms. The first character of the string is index 1. */
					snippet?: Array<number> | null;
					/** An array of character offset into the `address_snippet` string. These always occur in pairs and define the start and end of substrings in the member `address_snippet` that matched the search terms. */
					address_snippet?: Array<number> | null;
				} | null;
			} & {
				/** Describes the type of result returned. */
				kind?: string | null;
				/** The officer date of birth details. */
				date_of_birth?: {
					/** The month the officer was born in. */
					month?: number | null;
					/** The year the officer was born in. */
					year?: number | null;
				} | null;
				/** The total number of appointments the officer has. */
				appointment_count?: number | null;
				/** An array of enumeration types that make up the search description. See search_descriptions_raw.yaml in api-enumerations. */
				description_identifiers?: Array<string> | null;
				/** The service address of the officer. */
				address?: {
					/** The first line of the address. */
					address_line_1?: string | null;
					/** The second line of the address. */
					address_line_2?: string | null;
					/** The care of name. */
					care_of?: string | null;
					/** The country. For example UK. */
					country?: string | null;
					/** The locality. For example London. */
					locality?: string | null;
					/** The post-office box number. */
					po_box?: string | null;
					/** The postal code. For example CF14 3UZ. */
					postal_code?: string | null;
					/** The property name or number. */
					premises?: string | null;
					/** The region. For example Surrey. */
					region?: string | null;
				} | null;
			}
		> | null;
	};
};
