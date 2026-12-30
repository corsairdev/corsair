// Generated from Payfit's OpenAPI spec (https://developers.payfit.io/openapi/partner-api.json,
// fetched 2026-12-11); payfit-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type PayfitJsonValue =
	| null
	| boolean
	| number
	| string
	| PayfitJsonValue[]
	| { [key: string]: PayfitJsonValue | undefined };

export const PAYFIT_OPERATION_IDS = [
	'absences.create',
	'absences.delete',
	'absences.list',
	'accounting.list',
	'billingDeclarations.create',
	'collaborators.create',
	'collaborators.get',
	'collaborators.list',
	'companies.get',
	'companies.getFrench',
	'contractTime.list',
	'contracts.create',
	'contracts.get',
	'contracts.getFrench',
	'contracts.list',
	'contracts.listFrench',
	'healthInsurance.regularize',
	'healthInsurance.updateAffiliation',
	'healthInsuranceContracts.list',
	'incomeTaxDocuments.list',
	'mealVouchers.list',
	'netPay.get',
	'payrollStatus.get',
	'payslips.list',
	'pensionDocuments.list',
	'providentFund.updateAffiliation',
	'providentFundContracts.list',
] as const;

export type PayfitOperationId = (typeof PAYFIT_OPERATION_IDS)[number];

export type PayfitOperationInputs = {
	'absences.create': {
		/** The id of the company */
		companyId: string;
		/** Contract ID of the absence owner. */
		contractId: string;
		/** Type of absence to create. */
		type:
			| 'fr_conges_payes'
			| 'fr_rtt'
			| 'fr_repos'
			| 'fr_sans_solde'
			| 'fr_teletravail'
			| 'fr_ecole'
			| 'fr_maladie_ordinaire'
			| 'fr_mariage_salarie'
			| 'fr_pacs_salarie'
			| 'fr_mariage_enfant'
			| 'fr_mariage_frere_ou_soeur'
			| 'fr_mariage_beau_frere_ou_belle_soeur'
			| 'fr_mariage_ascendant'
			| 'fr_mariage_petit_enfant'
			| 'fr_deces_beau_pere_ou_belle_mere'
			| 'fr_deces_conjoint'
			| 'fr_deces_enfant'
			| 'fr_deces_frere_ou_soeur'
			| 'fr_deces_grand_parent'
			| 'fr_deces_pere_ou_mere'
			| 'fr_deces_beau_frere_ou_belle_soeur'
			| 'fr_deces_gendre_ou_belle_fille'
			| 'fr_deces_petit_enfant'
			| 'fr_demenagement'
			| 'fr_echographie_prenatale'
			| 'fr_conjoint_malade_ou_hospitalise'
			| 'fr_handicap_enfant'
			| 'fr_examen_professionnel_formation_continue'
			| 'fr_appel_preparation_defense'
			| 'fr_ceremonie_enfant_communion_solennelle'
			| 'fr_demarches_adoption'
			| 'es_huelga'
			| 'es_permiso_por_convenio_no_remunerado'
			| 'es_permiso_parental'
			| 'es_vacaciones'
			| 'es_teletrabajo'
			| 'es_descanso_horas_extras'
			| 'es_descanso_por_festivo_trabajado'
			| 'es_visita_medica'
			| 'es_permiso_por_matrimonio'
			| 'es_deber_inexcusable'
			| 'es_examenes_prenatales'
			| 'es_tecnicas_de_preparacion_al_parto'
			| 'es_adopcion'
			| 'es_mudanza'
			| 'es_permiso_por_examenes'
			| 'es_permiso_por_formacion'
			| 'es_asuntos_propios'
			| 'es_jornada_de_licencia'
			| 'es_lactancia_acumulada'
			| 'es_prematuros_hospitalizados'
			| 'es_permiso_especial_fuerza_mayor'
			| 'es_otro_asunto_personal'
			| 'es_fallecimiento_pariente_de_primer_grado_de_consanguinidad'
			| 'es_fallecimiento_pariente_de_segundo_grado_de_consanguinidad'
			| 'es_hospitalizacion_de_un_familiar'
			| 'es_intervencion_quirurgica_sin_hospitalizacion'
			| 'es_accidente_o_enfermedad_grave'
			| 'es_permiso_asistencia_a_matrimonio'
			| 'es_fallecimiento_pariente_de_tercer_grado_de_consanguinidad'
			| 'es_otro_asunto_familiar'
			| 'es_permiso_por_horas'
			| 'uk_annual_leave'
			| 'uk_remote'
			| 'uk_sick_leave'
			| 'uk_unpaid_leave'
			| 'uk_compassionate_leave'
			| 'uk_custom_leave_1'
			| 'uk_custom_leave_2'
			| 'uk_custom_leave_3'
			| 'uk_custom_leave_4'
			| 'uk_custom_leave_5';
		/** Date and moment of the day when the absence starts. */
		startDate: {
			/** Date of the absence in the format YYYY-MM-DD. */
			date: string;
			/** Moment of the day when the absence starts. */
			moment: 'beginning-of-day' | 'middle-of-day' | 'end-of-day';
		};
		/** Date and moment of the day when the absence ends. */
		endDate: {
			/** Date of the absence in the format YYYY-MM-DD. */
			date: string;
			/** Moment of the day when the absence ends. */
			moment: 'beginning-of-day' | 'middle-of-day' | 'end-of-day';
		};
	};
	'absences.delete': {
		/** The id of the company */
		companyId: string;
		/** The ID of the absence. */
		absenceId: string;
		/** Optional comment recorded on the absence cancellation. */
		comment?: string;
	};
	'absences.list': {
		/** The id of the company */
		companyId: string;
		/** The encoded pagination token */
		nextPageToken?: string;
		/** Allows to define the maximum number of items to fetch at once. (Max: 50, Default: 10) */
		maxResults?: string;
		/** Filter by contractId. */
		contractId?: string;
		/** Filter by status. Defaults to `approved`. Multiple statuses can be provided, separated by commas, for example `status=approved,pending_approval`. If `all` is provided, all absences will be returned, regardless of their status. Possible statuses are: - approved - pending_approval - declined -… */
		status?: string;
		/** Defines the minimal begin date of absences to fetch. Every absences with params.beginDate <= absences.endDate will be included. */
		beginDate?: string;
		/** Defines the maximal end date of absences to fetch. Every absences with params.endDate >= absences.startDate will be included. */
		endDate?: string;
	};
	'accounting.list': {
		/** The id of the company */
		companyId: string;
		/** The month to fetch the data for. This must be in the format YYYYMM, January being the month "01". */
		date: string;
	};
	'billingDeclarations.create': {
		/** The id of the company */
		companyId: string;
		/** The month of declaration application. This must be in the format YYYYMM, January being the month "01". */
		monthOfApplication: string;
		/** Quantity for each product. */
		quantityByProducts?: Array<{
			/** The product name. */
			productName: string;
			/** The quantity of this product. This can be a number of employees, a MRR, a number of meals vouchers, etc. */
			quantity: number;
		}>;
		/** Number of employees in the company per product. */
		employeesByProducts?: Array<{
			/** The product name. */
			productName: string;
			/** The number of employees for this product. */
			numberOfEmployees: number;
		}>;
	};
	'collaborators.create': {
		/** The id of the company */
		companyId: string;
		/** First name of the employee. */
		firstName: string;
		/** Last name of the employee. */
		lastName: string;
		/** Additional name information of an employee. In France it can be the "nom d'usage", in Spain it can be the "segundo apellido", in UK it can be the "middle name". */
		otherName?: string;
		/** Personal email of the employee. */
		personalEmail: string;
		/** Social security number of the employee. Length allowed by country: GB: 12, ES: 14, FR: 15 */
		socialSecurityNumber?: string;
		/** Personal address of the employee. */
		personalAddress?: {
			streetNumber: number;
			addressFirstLine: string;
			addressSecondLine?: string;
			city: string;
			state?: string;
			postCode: string;
			country:
				| 'AD'
				| 'AE'
				| 'AF'
				| 'AG'
				| 'AI'
				| 'AL'
				| 'AM'
				| 'AN'
				| 'AO'
				| 'AQ'
				| 'AR'
				| 'AS'
				| 'AT'
				| 'AU'
				| 'AW'
				| 'AX'
				| 'AZ'
				| 'BA'
				| 'BB'
				| 'BD'
				| 'BE'
				| 'BF'
				| 'BG'
				| 'BH'
				| 'BI'
				| 'BJ'
				| 'BL'
				| 'BM'
				| 'BN'
				| 'BO'
				| 'BQ'
				| 'BR'
				| 'BS'
				| 'BT'
				| 'BU'
				| 'BV'
				| 'BW'
				| 'BY'
				| 'BZ'
				| 'CA'
				| 'CC'
				| 'CD'
				| 'CF'
				| 'CG'
				| 'CH'
				| 'CI'
				| 'CK'
				| 'CL'
				| 'CM'
				| 'CN'
				| 'CO'
				| 'CR'
				| 'CS'
				| 'CU'
				| 'CV'
				| 'CW'
				| 'CX'
				| 'CY'
				| 'CZ'
				| 'DD'
				| 'DE'
				| 'DJ'
				| 'DK'
				| 'DM'
				| 'DO'
				| 'DZ'
				| 'EC'
				| 'EE'
				| 'EG'
				| 'EH'
				| 'ER'
				| 'ES'
				| 'ET'
				| 'FI'
				| 'FJ'
				| 'FK'
				| 'FM'
				| 'FO'
				| 'FQ'
				| 'FR'
				| 'GA'
				| 'GB'
				| 'GD'
				| 'GE'
				| 'GF'
				| 'GG'
				| 'GH'
				| 'GI'
				| 'GL'
				| 'GM'
				| 'GN'
				| 'GP'
				| 'GQ'
				| 'GR'
				| 'GS'
				| 'GT'
				| 'GU'
				| 'GW'
				| 'GY'
				| 'HK'
				| 'HM'
				| 'HN'
				| 'HR'
				| 'HT'
				| 'HU'
				| 'HV'
				| 'ID'
				| 'IE'
				| 'IL'
				| 'IM'
				| 'IN'
				| 'IO'
				| 'IQ'
				| 'IR'
				| 'IS'
				| 'IT'
				| 'JE'
				| 'JM'
				| 'JO'
				| 'JP'
				| 'JT'
				| 'KE'
				| 'KG'
				| 'KH'
				| 'KI'
				| 'KM'
				| 'KN'
				| 'KP'
				| 'KR'
				| 'KW'
				| 'KY'
				| 'KZ'
				| 'LA'
				| 'LB'
				| 'LC'
				| 'LI'
				| 'LK'
				| 'LR'
				| 'LS'
				| 'LT'
				| 'LU'
				| 'LV'
				| 'LY'
				| 'MA'
				| 'MC'
				| 'MD'
				| 'ME'
				| 'MF'
				| 'MG'
				| 'MH'
				| 'MI'
				| 'MK'
				| 'ML'
				| 'MM'
				| 'MN'
				| 'MO'
				| 'MP'
				| 'MQ'
				| 'MR'
				| 'MS'
				| 'MT'
				| 'MU'
				| 'MV'
				| 'MW'
				| 'MX'
				| 'MY'
				| 'MZ'
				| 'NA'
				| 'NC'
				| 'NE'
				| 'NF'
				| 'NG'
				| 'NH'
				| 'NI'
				| 'NL'
				| 'NO'
				| 'NP'
				| 'NQ'
				| 'NR'
				| 'NT'
				| 'NU'
				| 'NZ'
				| 'OM'
				| 'PA'
				| 'PC'
				| 'PE'
				| 'PF'
				| 'PG'
				| 'PH'
				| 'PK'
				| 'PL'
				| 'PM'
				| 'PN'
				| 'PR'
				| 'PS'
				| 'PT'
				| 'PU'
				| 'PW'
				| 'PY'
				| 'PZ'
				| 'QA'
				| 'RE'
				| 'RH'
				| 'RO'
				| 'RS'
				| 'RU'
				| 'RW'
				| 'SA'
				| 'SB'
				| 'SC'
				| 'SD'
				| 'SE'
				| 'SG'
				| 'SH'
				| 'SI'
				| 'SJ'
				| 'SK'
				| 'SL'
				| 'SM'
				| 'SN'
				| 'SO'
				| 'SR'
				| 'SS'
				| 'ST'
				| 'SU'
				| 'SV'
				| 'SX'
				| 'SY'
				| 'SZ'
				| 'TC'
				| 'TD'
				| 'TF'
				| 'TG'
				| 'TH'
				| 'TJ'
				| 'TK'
				| 'TL'
				| 'TM'
				| 'TN'
				| 'TO'
				| 'TP'
				| 'TR'
				| 'TT'
				| 'TV'
				| 'TW'
				| 'TZ'
				| 'UA'
				| 'UG'
				| 'UM'
				| 'US'
				| 'UY'
				| 'UZ'
				| 'VA'
				| 'VC'
				| 'VD'
				| 'VE'
				| 'VG'
				| 'VI'
				| 'VN'
				| 'VU'
				| 'WF'
				| 'WK'
				| 'WS'
				| 'XK'
				| 'YD'
				| 'YE'
				| 'YT'
				| 'YU'
				| 'ZA'
				| 'ZM'
				| 'ZR'
				| 'ZW';
		};
		/** Birth information of the employee. */
		birthInformation?: {
			/** Date of birth of the employee. The birth date of the employee in YYYY-MM-DD format. Must be in the past. */
			birthDate: string;
			/** Place of birth of the employee. */
			birthPlace?: string;
			/** Country of birth of the employee. */
			birthCountry?:
				| 'AD'
				| 'AE'
				| 'AF'
				| 'AG'
				| 'AI'
				| 'AL'
				| 'AM'
				| 'AN'
				| 'AO'
				| 'AQ'
				| 'AR'
				| 'AS'
				| 'AT'
				| 'AU'
				| 'AW'
				| 'AX'
				| 'AZ'
				| 'BA'
				| 'BB'
				| 'BD'
				| 'BE'
				| 'BF'
				| 'BG'
				| 'BH'
				| 'BI'
				| 'BJ'
				| 'BL'
				| 'BM'
				| 'BN'
				| 'BO'
				| 'BQ'
				| 'BR'
				| 'BS'
				| 'BT'
				| 'BU'
				| 'BV'
				| 'BW'
				| 'BY'
				| 'BZ'
				| 'CA'
				| 'CC'
				| 'CD'
				| 'CF'
				| 'CG'
				| 'CH'
				| 'CI'
				| 'CK'
				| 'CL'
				| 'CM'
				| 'CN'
				| 'CO'
				| 'CR'
				| 'CS'
				| 'CU'
				| 'CV'
				| 'CW'
				| 'CX'
				| 'CY'
				| 'CZ'
				| 'DD'
				| 'DE'
				| 'DJ'
				| 'DK'
				| 'DM'
				| 'DO'
				| 'DZ'
				| 'EC'
				| 'EE'
				| 'EG'
				| 'EH'
				| 'ER'
				| 'ES'
				| 'ET'
				| 'FI'
				| 'FJ'
				| 'FK'
				| 'FM'
				| 'FO'
				| 'FQ'
				| 'FR'
				| 'GA'
				| 'GB'
				| 'GD'
				| 'GE'
				| 'GF'
				| 'GG'
				| 'GH'
				| 'GI'
				| 'GL'
				| 'GM'
				| 'GN'
				| 'GP'
				| 'GQ'
				| 'GR'
				| 'GS'
				| 'GT'
				| 'GU'
				| 'GW'
				| 'GY'
				| 'HK'
				| 'HM'
				| 'HN'
				| 'HR'
				| 'HT'
				| 'HU'
				| 'HV'
				| 'ID'
				| 'IE'
				| 'IL'
				| 'IM'
				| 'IN'
				| 'IO'
				| 'IQ'
				| 'IR'
				| 'IS'
				| 'IT'
				| 'JE'
				| 'JM'
				| 'JO'
				| 'JP'
				| 'JT'
				| 'KE'
				| 'KG'
				| 'KH'
				| 'KI'
				| 'KM'
				| 'KN'
				| 'KP'
				| 'KR'
				| 'KW'
				| 'KY'
				| 'KZ'
				| 'LA'
				| 'LB'
				| 'LC'
				| 'LI'
				| 'LK'
				| 'LR'
				| 'LS'
				| 'LT'
				| 'LU'
				| 'LV'
				| 'LY'
				| 'MA'
				| 'MC'
				| 'MD'
				| 'ME'
				| 'MF'
				| 'MG'
				| 'MH'
				| 'MI'
				| 'MK'
				| 'ML'
				| 'MM'
				| 'MN'
				| 'MO'
				| 'MP'
				| 'MQ'
				| 'MR'
				| 'MS'
				| 'MT'
				| 'MU'
				| 'MV'
				| 'MW'
				| 'MX'
				| 'MY'
				| 'MZ'
				| 'NA'
				| 'NC'
				| 'NE'
				| 'NF'
				| 'NG'
				| 'NH'
				| 'NI'
				| 'NL'
				| 'NO'
				| 'NP'
				| 'NQ'
				| 'NR'
				| 'NT'
				| 'NU'
				| 'NZ'
				| 'OM'
				| 'PA'
				| 'PC'
				| 'PE'
				| 'PF'
				| 'PG'
				| 'PH'
				| 'PK'
				| 'PL'
				| 'PM'
				| 'PN'
				| 'PR'
				| 'PS'
				| 'PT'
				| 'PU'
				| 'PW'
				| 'PY'
				| 'PZ'
				| 'QA'
				| 'RE'
				| 'RH'
				| 'RO'
				| 'RS'
				| 'RU'
				| 'RW'
				| 'SA'
				| 'SB'
				| 'SC'
				| 'SD'
				| 'SE'
				| 'SG'
				| 'SH'
				| 'SI'
				| 'SJ'
				| 'SK'
				| 'SL'
				| 'SM'
				| 'SN'
				| 'SO'
				| 'SR'
				| 'SS'
				| 'ST'
				| 'SU'
				| 'SV'
				| 'SX'
				| 'SY'
				| 'SZ'
				| 'TC'
				| 'TD'
				| 'TF'
				| 'TG'
				| 'TH'
				| 'TJ'
				| 'TK'
				| 'TL'
				| 'TM'
				| 'TN'
				| 'TO'
				| 'TP'
				| 'TR'
				| 'TT'
				| 'TV'
				| 'TW'
				| 'TZ'
				| 'UA'
				| 'UG'
				| 'UM'
				| 'US'
				| 'UY'
				| 'UZ'
				| 'VA'
				| 'VC'
				| 'VD'
				| 'VE'
				| 'VG'
				| 'VI'
				| 'VN'
				| 'VU'
				| 'WF'
				| 'WK'
				| 'WS'
				| 'XK'
				| 'YD'
				| 'YE'
				| 'YT'
				| 'YU'
				| 'ZA'
				| 'ZM'
				| 'ZR'
				| 'ZW';
		};
		/** Personal phone number of the employee. */
		personalPhoneNumber?: string;
		/** The number of children must be an integer between 0 and 20. */
		numberOfChildren?: number;
		/** Gender of the employee. */
		gender?: 'MALE' | 'FEMALE';
		/** Reserved for internal use. Do not use this field; omit it or set it to false. */
		inviteCollaborator?: boolean;
	};
	'collaborators.get': {
		/** The id of the company */
		companyId: string;
		/** The id of collaborator to fetch */
		collaboratorId: string;
	};
	'collaborators.list': {
		/** The id of the company */
		companyId: string;
		/** The encoded pagination token */
		nextPageToken?: string;
		/** Allows to define the maximum number of items to fetch at once. (Max: 50, Default: 10) */
		maxResults?: string;
		/** Filter by email. Important note: only emails in the collaborator's contracts are used for the search, so you can't filter by the login email. */
		email?: string;
	};
	'companies.get': {
		/** The id of the company */
		companyId: string;
	};
	'companies.getFrench': {
		/** The id of the company */
		companyId: string;
	};
	'contractTime.list': {
		/** The id of the company */
		companyId: string;
		/** The encoded pagination token */
		nextPageToken?: string;
		/** Allows to define the maximum number of items to fetch at once. (Max: 50, Default: 10) */
		maxResults?: string;
		/** The month to fetch the data for. This must be in the format YYYYMM, January being the month "01". */
		date: string;
	};
	'contracts.create': {
		/** The id of the company */
		companyId: string;
		/** The id of the collaborator */
		collaboratorId: string;
		/** Job title on the contract. */
		jobTitle: string;
		/** Start date of a contract in the format YYYY-MM-DD. */
		startDate: string;
	};
	'contracts.get': {
		/** The id of the company */
		companyId: string;
		/** The id of the contract */
		contractId: string;
	};
	'contracts.getFrench': {
		/** The id of the company */
		companyId: string;
		/** The id of the contract */
		contractId: string;
	};
	'contracts.list': {
		/** The id of the company */
		companyId: string;
		/** The encoded pagination token */
		nextPageToken?: string;
		/** Allows to define the maximum number of items to fetch at once. (Max: 50, Default: 10) */
		maxResults?: string;
		/** Allow to returns the in progress contracts (or in creation) */
		includeInProgressContracts?: string;
	};
	'contracts.listFrench': {
		/** The id of the company */
		companyId: string;
		/** The encoded pagination token */
		nextPageToken?: string;
		/** Allows to define the maximum number of items to fetch at once. (Max: 50, Default: 10) */
		maxResults?: string;
		/** Deprecated. The groups of fields to include in the response, in addition to the default fields. | Possible values are "securite-sociale" (it will require the `collaborators:social-security:read` oauth scope) */
		fields?: Array<'securite-sociale'>;
		/** Allow to returns the in progress contracts (or in creation) */
		includeInProgressContracts?: string;
	};
	'healthInsurance.regularize': {
		/** The id of the company */
		companyId: string;
		/** The id of the contract */
		contractId: string;
		healthInsuranceContractIds: Array<string>;
		effectiveDate: string;
	};
	'healthInsurance.updateAffiliation': {
		/** The id of the company */
		companyId: string;
		/** The id of the contract */
		contractId: string;
		healthInsuranceContractIds: Array<string>;
		/** Whether the employee is exempted from health insurance */
		employeeIsExempted?: boolean;
	};
	'healthInsuranceContracts.list': {
		/** The id of the company */
		companyId: string;
	};
	'incomeTaxDocuments.list': {
		/** The id of the company */
		companyId: string;
	};
	'mealVouchers.list': {
		/** The id of the company */
		companyId: string;
		/** The month to fetch the data for. This must be in the format YYYYMM, January being the month "01". */
		date: string;
		/** The encoded pagination token */
		nextPageToken?: string;
		/** Allows to define the maximum number of items to fetch at once. (Max: 50, Default: 10) */
		maxResults?: string;
	};
	'netPay.get': {
		/** The id of the company */
		companyId: string;
		/** The ID of the collaborator. */
		collaboratorId: string;
	};
	'payrollStatus.get': {
		/** The id of the company */
		companyId: string;
		/** The month to fetch the data for. This must be in the format YYYYMM, January being the month "01". */
		date: string;
	};
	'payslips.list': {
		/** The id of the company */
		companyId: string;
		/** The id of collaborator to fetch payslips */
		collaboratorId: string;
	};
	'pensionDocuments.list': {
		/** The id of the company */
		companyId: string;
	};
	'providentFund.updateAffiliation': {
		/** The id of the company */
		companyId: string;
		/** The id of the contract */
		contractId: string;
		providentFundContractIds: Array<string>;
	};
	'providentFundContracts.list': {
		/** The id of the company */
		companyId: string;
	};
};

export type PayfitOperationOutputs = {
	'absences.create':
		| {
				/** ID of the created absence. */
				id?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'absences.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: PayfitJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Payfit accepted the call; it answered with no body. */ success: true;
		  };
	'absences.list':
		| {
				absences?: Array<{
					/** Id of the absence. */
					id?: string | null;
					/** Contract ID of the absence owner. */
					contractId?: string | null;
					/** Date and moment of the day when the absence starts. */
					startDate?: {
						/** Date of the absence in the format YYYY-MM-DD */
						date?: string | null;
						/** Moment of the day when the absence starts. */
						moment?: string | null;
					} | null;
					/** Date and moment of the day when the absence ends. */
					endDate?: {
						/** Date of the absence in the format YYYY-MM-DD */
						date?: string | null;
						/** Moment of the day when the absence ends. */
						moment?: string | null;
					} | null;
					/** Type of absences. Other is used when the type is not yet defined. */
					type?: string | null;
					status?: string | null;
				}> | null;
				meta?: {
					nextPageToken?: string | null;
					count?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'accounting.list':
		| Array<{
				/** Date of the accounting entry. */
				operationDate?: string | null;
				/** Composition of all sections the collaborator belongs to in Payfit analytical accounting settings. */
				analyticCodes?: Array<{
					/** The type of analytic based on accounting settings (ex: Team). */
					type?: string | null;
					/** The code of analytic based on accounting settings (ex: 6312000). */
					code?: string | null;
					/** The value of analytic based on accounting settings (ex: Sales). */
					value?: string | null;
				}> | null;
				/** The Fullname of the concerned employee. */
				employeeFullName?: string | null;
				/** The contractId of the employee entry. */
				contractId?: string | null;
				/** Refers to an account's unique numerical identifier in an accounting system. */
				accountId?: string | null;
				/** Label of the accounting entry. */
				accountName?: string | null;
				/** Amount of the debit operation. */
				debit?: number | null;
				/** Amount of the credit operation. */
				credit?: number | null;
		  }>
		| { ok: true; status: number; body?: unknown };
	'billingDeclarations.create':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: PayfitJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Payfit accepted the call; it answered with no body. */ success: true;
		  };
	'collaborators.create':
		| {
				collaboratorId?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'collaborators.get':
		| {
				/** Id of the collaborator. */
				id?: string | null;
				/** Custom ID that can be set to a collaborator to ease their synchronization with external software. */
				matricule?: string | null;
				/** Firstname of the collaborator. */
				firstName?: string | null;
				/** Lastname of the collaborator. */
				lastName?: string | null;
				/** Second lastname of the collaborator. For now, it is possible that this field may be contained inside lastName field. */
				secondLastName?: string | null;
				/** Birth name of the collaborator. */
				birthName?: string | null;
				/** Birth date of the collaborator in the format YYYY-MM-DD */
				birthDate?: string | null;
				/** Date the collaborator joined the company in the format YYYY-MM-DD, separate from a contract's start date. */
				startDateInCompany?: string | null;
				/** Annual gross contractual salary for the most recently started active working agreement, or the most recently started agreement if none is active, using its current Jetlang period. Only available for Spanish contracts and if `contracts:compensation:read` scope is set on the token. Returns null… */
				annualGrossSalary?: number | null;
				/** Date of the end of last active or current contract of the collaborator in the format YYYY-MM-DD */
				terminationDate?: string | null;
				/** The gender of the collaborator. */
				gender?: string | null;
				/** Nationality of the collaborator. It will be available if `collaborators:legal-identity:read` scope is set on the token. Possible values:… */
				nationality?: string | null;
				/** Country of birth of the collaborator. It will be available if `collaborators:legal-identity:read` scope is set on the token. */
				countryOfBirth?: string | null;
				/** National identification number of the collaborator (DNI or NIE in Spain). It will be available if `collaborators:legal-identity:read` scope is set on the token. */
				nationalIdentificationNumber?: string | null;
				/** Type of national identification document (`dni` or `nie` in Spain). It will be available if `collaborators:legal-identity:read` scope is set on the token. */
				nationalIdentificationType?: string | null;
				/** "social Security number" of the collaborator. It will be available if `collaborators:social-security:read` scope is set on the token. */
				socialSecurityNumber?: string | null;
				/** "numero technique temporaire" of the collaborator. It is used only for France, as a replacement for the social security number when not available yet for the collaborator. It will be available if `collaborators:social-security:read` scope is set on the token. */
				temporaryTechnicalNumber?: string | null;
				/** The collaborator's BIC (Bank Identifier Code). It will be available if `collaborators:bank-info:read` scope is set on the token.' */
				bic?: string | null;
				/** The collaborator's IBAN (International Bank Account Number). It will be available if `collaborators:bank-info:read` scope is set on the token.' */
				iban?: string | null;
				/** List of emails of the collaborator. */
				emails?: Array<{
					/** Email of the collaborator. */
					email?: string | null;
					/** Indicates whether this is a personal or a professional email. For historical reasons, we can't always tell with certitude if an address is personal or professional, so in some cases the type might be 'unknown'. */
					type?: string | null;
				}> | null;
				/** List of phone numbers of the collaborator. Personal phone number will be available if `collaborators:personal:read` scope is set on the token. */
				phoneNumbers?: Array<{
					/** Phone number of the collaborator. */
					phoneNumber?: string | null;
					/** Type of the phone number. */
					type?: string | null;
				}> | null;
				/** List of addresses of the collaborator. Personal address will be available if `collaborators:personal:read` scope is set on the token. */
				addresses?: Array<{
					/** Address of the collaborator containing the streetNumber, streetType and streetName. */
					address?: string | null;
					/** Postcode of the collaborator's address. */
					postcode?: string | null;
					/** City of the collaborator's address. */
					city?: string | null;
					/** Country of the collaborator's address. */
					country?: string | null;
					/** Type of the address. */
					type?: string | null;
				}> | null;
				/** The manager collaborator's id of the collaborator. If the collaborator does not have a manager this field will be null. Only available if `collaborators:management:read` scope is set on the token. */
				managerId?: string | null;
				/** The team name of the collaborator. If the collaborator doesn't belong to a team, `null` will be returned. Only available if `collaborators:management:read` scope is set on the token. */
				teamName?: string | null;
				/** The list of contracts of the collaborator. Only available if `collaborators:contracts:read` scope is set on the token. */
				contracts?: Array<{
					/** Id of the contract. */
					id?: string | null;
					/** Start date of a contract in the format YYYY-MM-DD. */
					startDate?: string | null;
					/** End date of a contract in the format YYYY-MM-DD. **Warning**: In some cases, a contract can have status `ARCHIVED` but no contract end date. */
					endDate?: string | null;
					/** The status of the contract. */
					status?: string | null;
				}> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'collaborators.list':
		| {
				collaborators?: Array<{
					/** Id of the collaborator. */
					id?: string | null;
					/** Custom ID that can be set to a collaborator to ease their synchronization with external software. */
					matricule?: string | null;
					/** Firstname of the collaborator. */
					firstName?: string | null;
					/** Lastname of the collaborator. */
					lastName?: string | null;
					/** Second lastname of the collaborator. For now, it is possible that this field may be contained inside lastName field. */
					secondLastName?: string | null;
					/** Birth name of the collaborator. */
					birthName?: string | null;
					/** Birth date of the collaborator in the format YYYY-MM-DD */
					birthDate?: string | null;
					/** Date the collaborator joined the company in the format YYYY-MM-DD, separate from a contract's start date. */
					startDateInCompany?: string | null;
					/** Annual gross contractual salary for the most recently started active working agreement, or the most recently started agreement if none is active, using its current Jetlang period. Only available for Spanish contracts and if `contracts:compensation:read` scope is set on the token. Returns null… */
					annualGrossSalary?: number | null;
					/** Date of the end of last active or current contract of the collaborator in the format YYYY-MM-DD */
					terminationDate?: string | null;
					/** The gender of the collaborator. */
					gender?: string | null;
					/** Nationality of the collaborator. It will be available if `collaborators:legal-identity:read` scope is set on the token. Possible values:… */
					nationality?: string | null;
					/** Country of birth of the collaborator. It will be available if `collaborators:legal-identity:read` scope is set on the token. */
					countryOfBirth?: string | null;
					/** National identification number of the collaborator (DNI or NIE in Spain). It will be available if `collaborators:legal-identity:read` scope is set on the token. */
					nationalIdentificationNumber?: string | null;
					/** Type of national identification document (`dni` or `nie` in Spain). It will be available if `collaborators:legal-identity:read` scope is set on the token. */
					nationalIdentificationType?: string | null;
					/** "social Security number" of the collaborator. It will be available if `collaborators:social-security:read` scope is set on the token. */
					socialSecurityNumber?: string | null;
					/** "numero technique temporaire" of the collaborator. It is used only for France, as a replacement for the social security number when not available yet for the collaborator. It will be available if `collaborators:social-security:read` scope is set on the token. */
					temporaryTechnicalNumber?: string | null;
					/** The collaborator's BIC (Bank Identifier Code). It will be available if `collaborators:bank-info:read` scope is set on the token.' */
					bic?: string | null;
					/** The collaborator's IBAN (International Bank Account Number). It will be available if `collaborators:bank-info:read` scope is set on the token.' */
					iban?: string | null;
					/** List of emails of the collaborator. */
					emails?: Array<{
						/** Email of the collaborator. */
						email?: string | null;
						/** Indicates whether this is a personal or a professional email. For historical reasons, we can't always tell with certitude if an address is personal or professional, so in some cases the type might be 'unknown'. */
						type?: string | null;
					}> | null;
					/** List of phone numbers of the collaborator. Personal phone number will be available if `collaborators:personal:read` scope is set on the token. */
					phoneNumbers?: Array<{
						/** Phone number of the collaborator. */
						phoneNumber?: string | null;
						/** Type of the phone number. */
						type?: string | null;
					}> | null;
					/** List of addresses of the collaborator. Personal address will be available if `collaborators:personal:read` scope is set on the token. */
					addresses?: Array<{
						/** Address of the collaborator containing the streetNumber, streetType and streetName. */
						address?: string | null;
						/** Postcode of the collaborator's address. */
						postcode?: string | null;
						/** City of the collaborator's address. */
						city?: string | null;
						/** Country of the collaborator's address. */
						country?: string | null;
						/** Type of the address. */
						type?: string | null;
					}> | null;
					/** The manager collaborator's id of the collaborator. If the collaborator does not have a manager this field will be null. Only available if `collaborators:management:read` scope is set on the token. */
					managerId?: string | null;
					/** The team name of the collaborator. If the collaborator doesn't belong to a team, `null` will be returned. Only available if `collaborators:management:read` scope is set on the token. */
					teamName?: string | null;
					/** The list of contracts of the collaborator. Only available if `collaborators:contracts:read` scope is set on the token. */
					contracts?: Array<{
						/** Id of the contract. */
						id?: string | null;
						/** Start date of a contract in the format YYYY-MM-DD. */
						startDate?: string | null;
						/** End date of a contract in the format YYYY-MM-DD. **Warning**: In some cases, a contract can have status `ARCHIVED` but no contract end date. */
						endDate?: string | null;
						/** The status of the contract. */
						status?: string | null;
					}> | null;
				}> | null;
				meta?: {
					nextPageToken?: string | null;
					count?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'companies.get':
		| {
				/** Id of the company. */
				id?: string | null;
				/** Name of the company. */
				name?: string | null;
				/** Country of the company. */
				country?: string | null;
				/** Identification number of the company (e.g. SIRET for France, CIF for Spain, ...). */
				identificationNumber?: string | null;
				/** The company's address */
				address?: string | null;
				/** The city of the company */
				city?: string | null;
				/** The postal code of the company */
				postalCode?: string | null;
				/** Number of current active contracts within the company. */
				nbActiveContracts?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'companies.getFrench':
		| ({
				/** Id of the company. */
				id?: string | null;
				/** Name of the company. */
				name?: string | null;
				/** Country of the company. */
				country?: string | null;
				/** Identification number of the company (e.g. SIRET for France, CIF for Spain, ...). */
				identificationNumber?: string | null;
				/** The company's address */
				address?: string | null;
				/** The city of the company */
				city?: string | null;
				/** The postal code of the company */
				postalCode?: string | null;
				/** Number of current active contracts within the company. */
				nbActiveContracts?: number | null;
		  } & {
				/** "Système Identification Répertoire Entreprises" of the company. Deprecated: use identificationNumber instead (first 9 characters). */
				siren?: string | null;
				/** "Système Identification Répertoire Etablissements" of the company. Deprecated: use identificationNumber instead. */
				siret?: string | null;
				/** The company's address */
				address?: string | null;
				/** The city of the company */
				city?: string | null;
				/** The postal code of the company */
				postalCode?: string | null;
				/** The method to prorate the health insurance. This field is set only if the 'health-insurance:read' scope is set. */
				healthInsuranceProrationMethod?: string | null;
		  })
		| { ok: true; status: number; body?: unknown };
	'contractTime.list':
		| {
				contracts?: Array<
					{
						/** It will be available if `time:read` scope is set on the token. */
						effectiveWorkedTime?: number | null;
						/** It will be available if `time:read` scope is set on the token. */
						payedWorkedTime?: number | null;
						/** It will be available if `time:read` scope is set on the token. */
						workTimeUnit?: string | null;
					} & {
						contractId?: string | null;
					}
				> | null;
				meta?: {
					nextPageToken?: string | null;
					count?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'contracts.create':
		| Record<string, PayfitJsonValue>
		| { ok: true; status: number; body?: unknown };
	'contracts.get':
		| ({
				/** Weekly hours defined in the contract. It will be available if `contracts:time-information:read` scope is set on the token. */
				standardWeeklyHours?: number | null;
				/** Percentage of weekly hours in the contract. It will be available if `contracts:time-information:read` scope is set on the token. */
				fullTimeEquivalent?: number | null;
				/** Will be set to `true` if `fullTimeEquivalent` is at 1. It will be available if `contracts:time-information:read` scope is set on the token. */
				isFullTime?: boolean | null;
		  } & {
				/** Id of the contract. */
				contractId?: string | null;
				/** Id of the contract's company. */
				companyId?: string | null;
				/** Contract start date. */
				startDate?: string | null;
				/** Contract end date. */
				endDate?: string | null;
				/** Contract probation end date. */
				probationEndDate?: string | null;
				/** Job name of the employee. */
				jobName?: string | null;
				/** Status of the contrat. */
				status?: string | null;
				/** The id of the collaborator linked to the contract. */
				collaboratorId?: string | null;
		  })
		| { ok: true; status: number; body?: unknown };
	'contracts.getFrench':
		| ({
				/** Weekly hours defined in the contract. It will be available if `contracts:time-information:read` scope is set on the token. */
				standardWeeklyHours?: number | null;
				/** Percentage of weekly hours in the contract. It will be available if `contracts:time-information:read` scope is set on the token. */
				fullTimeEquivalent?: number | null;
				/** Will be set to `true` if `fullTimeEquivalent` is at 1. It will be available if `contracts:time-information:read` scope is set on the token. */
				isFullTime?: boolean | null;
		  } & {
				/** Id of the contract. */
				contractId?: string | null;
				/** Id of the contract's company. */
				companyId?: string | null;
				/** Contract start date. */
				startDate?: string | null;
				/** Contract end date. */
				endDate?: string | null;
				/** Contract probation end date. */
				probationEndDate?: string | null;
				/** Job name of the employee. */
				jobName?: string | null;
				/** Status of the contrat. */
				status?: string | null;
				/** The id of the collaborator linked to the contract. */
				collaboratorId?: string | null;
		  } & {
				/** The nature of the contract. Correspond to the variable DSN "S21.G00.40.007" as described in the ["Cahier technique DSN"](https://www.net-entreprises.fr/media/documentation/dsn-cahier-technique-2022.1.pdf#ChangementsContrat.StatutConventionnel). Can be null if the contract is in PENDING status. */
				natureContratDsn?: string | null;
				/** The reason of contract termination. Correspond to the variable DSN "S21.G00.62.002" as described in the ["Cahier technique DSN"](https://www.net-entreprises.fr/media/documentation/dsn-cahier-technique-2022.1.pdf#ChangementsContrat.StatutConventionnel). */
				motifRuptureDeContratDsn?: string | null;
				/** The status of the contract. Correspond to the variable DSN "S21.G00.40.002" as described in the ["Cahier technique DSN"](https://www.net-entreprises.fr/media/documentation/dsn-cahier-technique-2022.1.pdf#ChangementsContrat.StatutConventionnel). Can be null if the contract is in PENDING status. */
				statutConventionnelDsn?: string | null;
				/** The "identifiant de convention collective" of the contract. Correspond to the variable DSN "S21.G00.40.017" as described in the ["Cahier technique DSN"](https://www.net-entreprises.fr/media/documentation/dsn-cahier-technique-2022.1.pdf). If the status of the contract is ARCHIVED, this value… */
				idcc?: string | null;
				/** List of the health insurance contracts the contract is affiliated to. It will be available if `health-insurance:read` scope is set on the token. */
				healthInsuranceContractIds?: Array<string> | null;
				/** List of the provident funds contracts the contract is affiliated to. It will be available if `health-insurance:read` scope is set on the token. */
				providentFundContractIds?: Array<string> | null;
				/** Indicates whether the contract is a contract "cadre dirigeant" or not. */
				estCadreDirigeant?: boolean | null;
				/** Contractual working time modality. It will be available if `contracts:time-information:read` scope is set on the token. */
				workingTimeModality?: string | null;
		  })
		| { ok: true; status: number; body?: unknown };
	'contracts.list':
		| {
				contracts?: Array<
					{
						/** Weekly hours defined in the contract. It will be available if `contracts:time-information:read` scope is set on the token. */
						standardWeeklyHours?: number | null;
						/** Percentage of weekly hours in the contract. It will be available if `contracts:time-information:read` scope is set on the token. */
						fullTimeEquivalent?: number | null;
						/** Will be set to `true` if `fullTimeEquivalent` is at 1. It will be available if `contracts:time-information:read` scope is set on the token. */
						isFullTime?: boolean | null;
					} & {
						/** Id of the contract. */
						contractId?: string | null;
						/** Id of the contract's company. */
						companyId?: string | null;
						/** Contract start date. */
						startDate?: string | null;
						/** Contract end date. */
						endDate?: string | null;
						/** Contract probation end date. */
						probationEndDate?: string | null;
						/** Job name of the employee. */
						jobName?: string | null;
						/** Status of the contrat. */
						status?: string | null;
						/** The id of the collaborator linked to the contract. */
						collaboratorId?: string | null;
					} & {
						/** Firstname of the employee. This field is deprecated, you should use the information on the collaborator entity instead. */
						firstName?: string | null;
						/** Lastname of the employee. This field is deprecated, you should use the information on the collaborator entity instead. */
						lastName?: string | null;
						/** Name given to the employee upon their birth. This field is deprecated, you should use the information on the collaborator entity instead. */
						birthName?: string | null;
						/** Birth date of the employee. This field is deprecated, you should use the information on the collaborator entity instead. */
						birthDate?: string | null;
						/** The contact email of the contract. This email is not guaranteed to be a real email or to belong to a real employee since it is not validated by PayFit. This field is deprecated, you should use the information on the collaborator entity instead. */
						contactEmail?: string | null;
						/** The address of the contract. This field is deprecated, you should use the information on the collaborator entity instead. */
						address?: string | null;
						/** The city address of the contract. This field is deprecated, you should use the information on the collaborator entity instead. */
						city?: string | null;
						/** The postal code address of the contract. This field is deprecated, you should use the information on the collaborator entity instead. */
						postalCode?: string | null;
					}
				> | null;
				meta?: {
					nextPageToken?: string | null;
					count?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'contracts.listFrench':
		| {
				contracts?: Array<
					{
						/** Weekly hours defined in the contract. It will be available if `contracts:time-information:read` scope is set on the token. */
						standardWeeklyHours?: number | null;
						/** Percentage of weekly hours in the contract. It will be available if `contracts:time-information:read` scope is set on the token. */
						fullTimeEquivalent?: number | null;
						/** Will be set to `true` if `fullTimeEquivalent` is at 1. It will be available if `contracts:time-information:read` scope is set on the token. */
						isFullTime?: boolean | null;
					} & {
						/** Id of the contract. */
						contractId?: string | null;
						/** Id of the contract's company. */
						companyId?: string | null;
						/** Contract start date. */
						startDate?: string | null;
						/** Contract end date. */
						endDate?: string | null;
						/** Contract probation end date. */
						probationEndDate?: string | null;
						/** Job name of the employee. */
						jobName?: string | null;
						/** Status of the contrat. */
						status?: string | null;
						/** The id of the collaborator linked to the contract. */
						collaboratorId?: string | null;
					} & {
						/** Firstname of the employee. This field is deprecated, you should use the information on the collaborator entity instead. */
						firstName?: string | null;
						/** Lastname of the employee. This field is deprecated, you should use the information on the collaborator entity instead. */
						lastName?: string | null;
						/** Name given to the employee upon their birth. This field is deprecated, you should use the information on the collaborator entity instead. */
						birthName?: string | null;
						/** Birth date of the employee. This field is deprecated, you should use the information on the collaborator entity instead. */
						birthDate?: string | null;
						/** The contact email of the contract. This email is not guaranteed to be a real email or to belong to a real employee since it is not validated by PayFit. This field is deprecated, you should use the information on the collaborator entity instead. */
						contactEmail?: string | null;
						/** The address of the contract. This field is deprecated, you should use the information on the collaborator entity instead. */
						address?: string | null;
						/** The city address of the contract. This field is deprecated, you should use the information on the collaborator entity instead. */
						city?: string | null;
						/** The postal code address of the contract. This field is deprecated, you should use the information on the collaborator entity instead. */
						postalCode?: string | null;
					} & {
						/** Weekly hours defined in the contract. It will be available if `contracts:time-information:read` scope is set on the token. */
						standardWeeklyHours?: number | null;
						/** Percentage of weekly hours in the contract. It will be available if `contracts:time-information:read` scope is set on the token. */
						fullTimeEquivalent?: number | null;
						/** Will be set to `true` if `fullTimeEquivalent` is at 1. It will be available if `contracts:time-information:read` scope is set on the token. */
						isFullTime?: boolean | null;
					} & {
						/** Id of the contract. */
						contractId?: string | null;
						/** Id of the contract's company. */
						companyId?: string | null;
						/** Contract start date. */
						startDate?: string | null;
						/** Contract end date. */
						endDate?: string | null;
						/** Contract probation end date. */
						probationEndDate?: string | null;
						/** Job name of the employee. */
						jobName?: string | null;
						/** Status of the contrat. */
						status?: string | null;
						/** The id of the collaborator linked to the contract. */
						collaboratorId?: string | null;
					} & {
						/** The nature of the contract. Correspond to the variable DSN "S21.G00.40.007" as described in the ["Cahier technique DSN"](https://www.net-entreprises.fr/media/documentation/dsn-cahier-technique-2022.1.pdf#ChangementsContrat.StatutConventionnel). Can be null if the contract is in PENDING status. */
						natureContratDsn?: string | null;
						/** The reason of contract termination. Correspond to the variable DSN "S21.G00.62.002" as described in the ["Cahier technique DSN"](https://www.net-entreprises.fr/media/documentation/dsn-cahier-technique-2022.1.pdf#ChangementsContrat.StatutConventionnel). */
						motifRuptureDeContratDsn?: string | null;
						/** The status of the contract. Correspond to the variable DSN "S21.G00.40.002" as described in the ["Cahier technique DSN"](https://www.net-entreprises.fr/media/documentation/dsn-cahier-technique-2022.1.pdf#ChangementsContrat.StatutConventionnel). Can be null if the contract is in PENDING status. */
						statutConventionnelDsn?: string | null;
						/** The "identifiant de convention collective" of the contract. Correspond to the variable DSN "S21.G00.40.017" as described in the ["Cahier technique DSN"](https://www.net-entreprises.fr/media/documentation/dsn-cahier-technique-2022.1.pdf). If the status of the contract is ARCHIVED, this value… */
						idcc?: string | null;
						/** List of the health insurance contracts the contract is affiliated to. It will be available if `health-insurance:read` scope is set on the token. */
						healthInsuranceContractIds?: Array<string> | null;
						/** List of the provident funds contracts the contract is affiliated to. It will be available if `health-insurance:read` scope is set on the token. */
						providentFundContractIds?: Array<string> | null;
						/** Indicates whether the contract is a contract "cadre dirigeant" or not. */
						estCadreDirigeant?: boolean | null;
						/** Contractual working time modality. It will be available if `contracts:time-information:read` scope is set on the token. */
						workingTimeModality?: string | null;
					} & {
						/** "Numéro technique temporaire" of the contract */
						numeroTechniqueTemporaire?: string | null;
						/** "Numéro de sécurité sociale" of the contract */
						numeroSecuriteSociale?: string | null;
					}
				> | null;
				meta?: {
					nextPageToken?: string | null;
					count?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'healthInsurance.regularize':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: PayfitJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Payfit accepted the call; it answered with no body. */ success: true;
		  };
	'healthInsurance.updateAffiliation':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: PayfitJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Payfit accepted the call; it answered with no body. */ success: true;
		  };
	'healthInsuranceContracts.list':
		| {
				contracts?: Array<{
					/** The generated PayFit id of the contract */
					idContrat?: string | null;
					/** The reference of the contract */
					refContrat?: string | null;
					codePopulation?: string | null;
					codeOption?: string | null;
					affiliatedContractIds?: Array<string> | null;
					/** The computation type of the health insurance contribution contract (1: Rate; 2: Fixed amount; 3: Rate and fixed amount) */
					modeCalculCotisation?: string | null;
					/** The contribution base (1: Tiers; 2: Gross salary; 3: Tiers and gross salary; 4: PMSS; 5: Tiers, gross salary, and PMSS) */
					baseDeCotisation?: string | null;
					/** The contribution rate supported by employer. Rate from 0 to 1, where 1 represent 100% */
					tauxCotisationPatronale?: number | null;
					/** The contribution rate supported by employee. Rate from 0 to 1, where 1 represent 100% */
					tauxCotisationSalariale?: number | null;
				}> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'incomeTaxDocuments.list':
		| {
				documents?: Array<{
					/** The id of the document */
					documentId?: string | null;
					/** Date when the file has been created. */
					createdAt?: string | null;
					/** The contractId linked to the document */
					contractId?: string | null;
					/** Define the document expectation */
					type?: string | null;
					/** Legal year of the document */
					year?: string | null;
					/** Legal month of the document */
					month?: string | null;
					/** The Payfit api URL to download the document */
					documentUrl?: string | null;
				}> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'mealVouchers.list':
		| {
				mealVouchers?: Array<{
					/** Id of the collaborator. */
					collaboratorId?: string | null;
					/** Represents the number of days a collaborator worked during the month and for which he/she should receive meal vouchers. */
					vouchersCount?: number | null;
					/** Represents the amount of a single meal voucher. */
					voucherAmount?: number | null;
					/** Defines if the voucher can be used to pay a meal on a sunday and on a bank holiday or not. */
					dayOffEligibility?: boolean | null;
					/** Represents the company part amount of a single meal voucher. */
					voucherCompanyPartAmount?: number | null;
					/** Represents the employee part amount of a single meal voucher. */
					voucherEmployeePartAmount?: number | null;
				}> | null;
				meta?: {
					nextPageToken?: string | null;
					count?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'netPay.get':
		| {
				/** Sum of available net pay values in the company's open pay period. */
				amount?: number | null;
				/** ISO 4217 currency code derived from the country. */
				currency?: string | null;
				/** Pay period in YYYY-MM format. */
				payPeriod?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'payrollStatus.get':
		| {
				/** The payroll status */
				status?: string | null;
				/** End execution date of the last payroll for the given month. */
				executionEndDate?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'payslips.list':
		| {
				payslips?: Array<{
					/** The year of the payslip */
					year?: string | null;
					/** The month of the payslip. "01" being January and "12" December */
					month?: string | null;
					/** Contract to which the payslip is associated */
					contractId?: string | null;
					/** Id of the payslip */
					payslipId?: string | null;
					/** Url on the Payfit API to retrieve the payslip file */
					payslipUrl?: string | null;
				}> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'pensionDocuments.list':
		| {
				documents?: Array<{
					/** The id of the document */
					documentId?: string | null;
					/** Date when the file has been created. */
					createdAt?: string | null;
					/** The contractId linked to the document */
					contractId?: string | null;
					/** Legal year of the document */
					year?: string | null;
					/** Legal month of the document */
					month?: string | null;
					/** The Payfit api URL to download the document */
					documentUrl?: string | null;
				}> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'providentFund.updateAffiliation':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: PayfitJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Payfit accepted the call; it answered with no body. */ success: true;
		  };
	'providentFundContracts.list':
		| {
				contracts?: Array<{
					/** The generated PayFit id of the contract */
					idContrat?: string | null;
					/** The reference of the contract */
					refContrat?: string | null;
					codePopulation?: string | null;
					codeOption?: string | null;
					affiliatedContractIds?: Array<string> | null;
					/** The computation type of the provident fund contribution contract (1: Rate; 2: Fixed amount; 3: Rate and fixed amount) */
					modeCalculCotisation?: string | null;
					/** The contribution base (1: Tiers; 2: Gross salary; 3: Tiers and gross salary; 4: PMSS; 5: Tiers, gross salary, and PMSS), 6: Specific basis */
					baseDeCotisation?: string | null;
				}> | null;
		  }
		| { ok: true; status: number; body?: unknown };
};
