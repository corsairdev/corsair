import { z } from 'zod';

// The sampled records left these parts empty, so they are passed on unchecked.
const open = z.unknown();
const DrugEventReportduplicate = z.looseObject({
	duplicatesource: z.string().nullish(),
	duplicatenumb: z.string().nullish(),
});
const DrugEventPrimarysource = z.looseObject({
	reportercountry: z.string().nullish(),
	qualification: z.string().nullish(),
});
const DrugEventSender = z.looseObject({
	sendertype: z.string().nullish(),
	senderorganization: z.string().nullish(),
});
const DrugEventReceiver = z.looseObject({
	receivertype: z.string().nullish(),
	receiverorganization: z.string().nullish(),
});
const DrugEventPatientReaction = z.looseObject({
	reactionmeddraversionpt: z.string().nullish(),
	reactionmeddrapt: z.string().nullish(),
	reactionoutcome: z.string().nullish(),
});
const OpenFdaFields = z.looseObject({
	application_number: z.union([z.string(), z.string().array()]).nullish(),
	brand_name: z.union([z.string(), z.string().array()]).nullish(),
	generic_name: z.union([z.string(), z.string().array()]).nullish(),
	manufacturer_name: z.union([z.string(), z.string().array()]).nullish(),
	product_ndc: z.union([z.string(), z.string().array()]).nullish(),
	product_type: z.union([z.string(), z.string().array()]).nullish(),
	route: z.union([z.string(), z.string().array()]).nullish(),
	substance_name: z.union([z.string(), z.string().array()]).nullish(),
	rxcui: z.union([z.string(), z.string().array()]).nullish(),
	spl_id: z.union([z.string(), z.string().array()]).nullish(),
	spl_set_id: z.union([z.string(), z.string().array()]).nullish(),
	package_ndc: z.union([z.string(), z.string().array()]).nullish(),
	original_packager_product_ndc: z
		.union([z.string(), z.string().array()])
		.nullish(),
	unii: z.union([z.string(), z.string().array()]).nullish(),
	is_original_packager: z.boolean().array().nullish(),
	upc: z.union([z.string(), z.string().array()]).nullish(),
	nui: z.union([z.string(), z.string().array()]).nullish(),
	pharm_class_epc: z.union([z.string(), z.string().array()]).nullish(),
	pharm_class_cs: z.union([z.string(), z.string().array()]).nullish(),
	pharm_class_moa: z.union([z.string(), z.string().array()]).nullish(),
	pharm_class_pe: z.union([z.string(), z.string().array()]).nullish(),
	k_number: z.union([z.string(), z.string().array()]).nullish(),
	registration_number: z.union([z.string(), z.string().array()]).nullish(),
	fei_number: z.union([z.string(), z.string().array()]).nullish(),
	pma_number: z.union([z.string(), z.string().array()]).nullish(),
	device_name: z.union([z.string(), z.string().array()]).nullish(),
	medical_specialty_description: z
		.union([z.string(), z.string().array()])
		.nullish(),
	regulation_number: z.union([z.string(), z.string().array()]).nullish(),
	device_class: z.union([z.string(), z.string().array()]).nullish(),
});
const DrugEventPatientDrugActivesubstance = z.looseObject({
	activesubstancename: z.string().nullish(),
});
const DrugEventPatientDrug = z.looseObject({
	drugcharacterization: z.string().nullish(),
	medicinalproduct: z.string().nullish(),
	drugbatchnumb: z.string().nullish(),
	drugauthorizationnumb: z.string().nullish(),
	drugstructuredosagenumb: z.string().nullish(),
	drugstructuredosageunit: z.string().nullish(),
	drugseparatedosagenumb: z.string().nullish(),
	drugintervaldosageunitnumb: z.string().nullish(),
	drugintervaldosagedefinition: z.string().nullish(),
	drugdosagetext: z.string().nullish(),
	drugdosageform: z.string().nullish(),
	drugadministrationroute: z.string().nullish(),
	drugindication: z.string().nullish(),
	drugstartdateformat: z.string().nullish(),
	drugstartdate: z.string().nullish(),
	drugenddateformat: z.string().nullish(),
	drugenddate: z.string().nullish(),
	drugrecurreadministration: z.string().nullish(),
	openfda: OpenFdaFields.nullish(),
	actiondrug: z.string().nullish(),
	drugcumulativedosagenumb: z.string().nullish(),
	drugcumulativedosageunit: z.string().nullish(),
	activesubstance: DrugEventPatientDrugActivesubstance.nullish(),
	drugadditional: z.string().nullish(),
	drugtreatmentduration: z.string().nullish(),
	drugtreatmentdurationunit: z.string().nullish(),
});
const DrugEventPatientSummary = z.looseObject({
	narrativeincludeclinical: z.string().nullish(),
});
const DrugEventPatient = z.looseObject({
	patientonsetage: z.string().nullish(),
	patientonsetageunit: z.string().nullish(),
	patientweight: z.string().nullish(),
	patientsex: z.string().nullish(),
	reaction: DrugEventPatientReaction.array().nullish(),
	drug: DrugEventPatientDrug.array().nullish(),
	summary: DrugEventPatientSummary.nullish(),
	patientagegroup: z.string().nullish(),
});
export const DrugEvent = z.looseObject({
	safetyreportversion: z.string().nullish(),
	safetyreportid: z.string().nullish(),
	primarysourcecountry: z.string().nullish(),
	occurcountry: z.string().nullish(),
	transmissiondateformat: z.string().nullish(),
	transmissiondate: z.string().nullish(),
	reporttype: z.string().nullish(),
	serious: z.string().nullish(),
	receivedateformat: z.string().nullish(),
	receivedate: z.string().nullish(),
	receiptdateformat: z.string().nullish(),
	receiptdate: z.string().nullish(),
	fulfillexpeditecriteria: z.string().nullish(),
	companynumb: z.string().nullish(),
	duplicate: z.string().nullish(),
	reportduplicate: DrugEventReportduplicate.nullish(),
	primarysource: DrugEventPrimarysource.nullish(),
	sender: DrugEventSender.nullish(),
	receiver: DrugEventReceiver.nullish(),
	patient: DrugEventPatient.nullish(),
	seriousnesshospitalization: z.string().nullish(),
	seriousnessother: z.string().nullish(),
	seriousnessdeath: z.string().nullish(),
	seriousnessdisabling: z.string().nullish(),
	seriousnesslifethreatening: z.string().nullish(),
});
export const DrugLabel = z.looseObject({
	spl_product_data_elements: z.string().array().nullish(),
	indications_and_usage: z.string().array().nullish(),
	dosage_and_administration: z.string().array().nullish(),
	dosage_forms_and_strengths: z.string().array().nullish(),
	contraindications: z.string().array().nullish(),
	warnings_and_cautions: z.string().array().nullish(),
	adverse_reactions: z.string().array().nullish(),
	drug_interactions: z.string().array().nullish(),
	use_in_specific_populations: z.string().array().nullish(),
	pregnancy: z.string().array().nullish(),
	nursing_mothers: z.string().array().nullish(),
	pediatric_use: z.string().array().nullish(),
	geriatric_use: z.string().array().nullish(),
	overdosage: z.string().array().nullish(),
	description: z.string().array().nullish(),
	clinical_pharmacology: z.string().array().nullish(),
	mechanism_of_action: z.string().array().nullish(),
	pharmacodynamics: z.string().array().nullish(),
	pharmacokinetics: z.string().array().nullish(),
	nonclinical_toxicology: z.string().array().nullish(),
	carcinogenesis_and_mutagenesis_and_impairment_of_fertility: z
		.string()
		.array()
		.nullish(),
	clinical_studies: z.string().array().nullish(),
	how_supplied: z.string().array().nullish(),
	information_for_patients: z.string().array().nullish(),
	package_label_principal_display_panel: z.string().array().nullish(),
	set_id: z.string().nullish(),
	id: z.string().nullish(),
	effective_time: z.string().nullish(),
	version: z.string().nullish(),
	openfda: OpenFdaFields.nullish(),
	spl_unclassified_section: z.string().array().nullish(),
	active_ingredient: z.string().array().nullish(),
	purpose: z.string().array().nullish(),
	warnings: z.string().array().nullish(),
	ask_doctor: z.string().array().nullish(),
	when_using: z.string().array().nullish(),
	stop_use: z.string().array().nullish(),
	pregnancy_or_breast_feeding: z.string().array().nullish(),
	keep_out_of_reach_of_children: z.string().array().nullish(),
	inactive_ingredient: z.string().array().nullish(),
	questions: z.string().array().nullish(),
	precautions: z.string().array().nullish(),
	do_not_use: z.string().array().nullish(),
	storage_and_handling: z.string().array().nullish(),
});
const DrugNdcActiveIngredients = z.looseObject({
	name: z.string().nullish(),
	strength: z.string().nullish(),
});
const DrugNdcPackaging = z.looseObject({
	package_ndc: z.string().nullish(),
	description: z.string().nullish(),
	marketing_start_date: z.string().nullish(),
	sample: z.boolean().nullish(),
	marketing_end_date: z.string().nullish(),
});
export const DrugNdc = z.looseObject({
	product_ndc: z.string().nullish(),
	generic_name: z.string().nullish(),
	labeler_name: z.string().nullish(),
	active_ingredients: DrugNdcActiveIngredients.array().nullish(),
	finished: z.boolean().nullish(),
	packaging: DrugNdcPackaging.array().nullish(),
	listing_expiration_date: z.string().nullish(),
	openfda: OpenFdaFields.nullish(),
	marketing_category: z.string().nullish(),
	dosage_form: z.string().nullish(),
	spl_id: z.string().nullish(),
	product_type: z.string().nullish(),
	marketing_start_date: z.string().nullish(),
	product_id: z.string().nullish(),
	brand_name_base: z.string().nullish(),
	dea_schedule: z.string().nullish(),
	brand_name: z.string().nullish(),
	brand_name_suffix: z.string().nullish(),
	route: z.string().array().nullish(),
	application_number: z.string().nullish(),
	pharm_class: z.string().array().nullish(),
	marketing_end_date: z.string().nullish(),
});
export const Enforcement = z.looseObject({
	status: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	country: z.string().nullish(),
	classification: z.string().nullish(),
	openfda: OpenFdaFields.nullish(),
	product_type: z.string().nullish(),
	event_id: z.string().nullish(),
	recalling_firm: z.string().nullish(),
	address_1: z.string().nullish(),
	address_2: z.string().nullish(),
	postal_code: z.string().nullish(),
	voluntary_mandated: z.string().nullish(),
	initial_firm_notification: z.string().nullish(),
	distribution_pattern: z.string().nullish(),
	recall_number: z.string().nullish(),
	product_description: z.string().nullish(),
	product_quantity: z.string().nullish(),
	reason_for_recall: z.string().nullish(),
	recall_initiation_date: z.string().nullish(),
	center_classification_date: z.string().nullish(),
	termination_date: z.string().nullish(),
	report_date: z.string().nullish(),
	code_info: z.string().nullish(),
	more_code_info: z.string().nullish(),
});
const DrugApprovalSubmissionsApplicationDocs = z.looseObject({
	id: z.string().nullish(),
	url: z.string().nullish(),
	date: z.string().nullish(),
	type: z.string().nullish(),
	title: z.string().nullish(),
});
const DrugApprovalSubmissionsSubmissionPropertyType = z.looseObject({
	code: z.string().nullish(),
});
const DrugApprovalSubmissions = z.looseObject({
	submission_type: z.string().nullish(),
	submission_number: z.string().nullish(),
	submission_status: z.string().nullish(),
	submission_status_date: z.string().nullish(),
	review_priority: z.string().nullish(),
	submission_class_code: z.string().nullish(),
	submission_class_code_description: z.string().nullish(),
	application_docs: DrugApprovalSubmissionsApplicationDocs.array().nullish(),
	submission_public_notes: z.string().nullish(),
	submission_property_type:
		DrugApprovalSubmissionsSubmissionPropertyType.array().nullish(),
});
const DrugApprovalProducts = z.looseObject({
	product_number: z.string().nullish(),
	reference_drug: z.string().nullish(),
	brand_name: z.string().nullish(),
	active_ingredients: DrugNdcActiveIngredients.array().nullish(),
	reference_standard: z.string().nullish(),
	dosage_form: z.string().nullish(),
	route: z.string().nullish(),
	marketing_status: z.string().nullish(),
	te_code: z.string().nullish(),
});
export const DrugApproval = z.looseObject({
	submissions: DrugApprovalSubmissions.array().nullish(),
	application_number: z.string().nullish(),
	sponsor_name: z.string().nullish(),
	openfda: OpenFdaFields.nullish(),
	products: DrugApprovalProducts.array().nullish(),
});
export const DrugShortage = z.looseObject({
	update_type: z.string().nullish(),
	initial_posting_date: z.string().nullish(),
	package_ndc: z.string().nullish(),
	generic_name: z.string().nullish(),
	contact_info: z.string().nullish(),
	availability: z.string().nullish(),
	related_info: z.string().nullish(),
	openfda: OpenFdaFields.nullish(),
	update_date: z.string().nullish(),
	therapeutic_category: z.string().array().nullish(),
	dosage_form: z.string().nullish(),
	presentation: z.string().nullish(),
	company_name: z.string().nullish(),
	shortage_reason: z.string().nullish(),
	status: z.string().nullish(),
	discontinued_date: z.string().nullish(),
	change_date: z.string().nullish(),
	resolved_note: z.string().nullish(),
	related_info_link: z.string().nullish(),
});
const DrugOrangeBookProducts = z.looseObject({
	active_ingredients: DrugNdcActiveIngredients.array().nullish(),
	brand_name: z.string().nullish(),
	application_name: z.string().nullish(),
	application_type: z.string().nullish(),
	application_number: z.string().nullish(),
	therapeutic_equivalence_codes: z.string().array().nullish(),
	reference_listed_drug: z.boolean().nullish(),
	reference_standard: z.boolean().nullish(),
	marketing_status: z.string().nullish(),
	application_full_name: z.string().nullish(),
	dosage_form: z.string().nullish(),
	route: z.string().nullish(),
});
const DrugOrangeBookPatents = z.looseObject({
	patent_number: z.string().nullish(),
	expiration_date: z.string().nullish(),
	drug_product_flag: z.boolean().nullish(),
	patent_submission_date: z.string().nullish(),
	patent_use_code: z.string().nullish(),
	drug_substance_flag: z.boolean().nullish(),
	patent_delist_flag: z.boolean().nullish(),
});
const DrugOrangeBookExclusivity = z.looseObject({
	exclusivity_code: z.string().nullish(),
	exclusivity_expiration_date: z.string().nullish(),
});
export const DrugOrangeBook = z.looseObject({
	approval_date: z.string().nullish(),
	product_number: z.string().nullish(),
	products: DrugOrangeBookProducts.array().nullish(),
	approved_prior_to_1982: z.boolean().nullish(),
	patents: DrugOrangeBookPatents.array().nullish(),
	exclusivity: DrugOrangeBookExclusivity.array().nullish(),
});
const DeviceEventDevice = z.looseObject({
	device_event_key: z.string().nullish(),
	implant_flag: z.string().nullish(),
	date_removed_flag: z.string().nullish(),
	device_sequence_number: z.string().nullish(),
	implant_date_year: z.string().nullish(),
	date_removed_year: z.string().nullish(),
	serviced_by_3rd_party_flag: z.string().nullish(),
	date_received: z.string().nullish(),
	brand_name: z.string().nullish(),
	generic_name: z.string().nullish(),
	manufacturer_d_name: z.string().nullish(),
	manufacturer_d_address_1: z.string().nullish(),
	manufacturer_d_address_2: z.string().nullish(),
	manufacturer_d_city: z.string().nullish(),
	manufacturer_d_state: z.string().nullish(),
	manufacturer_d_zip_code: z.string().nullish(),
	manufacturer_d_zip_code_ext: z.string().nullish(),
	manufacturer_d_country: z.string().nullish(),
	manufacturer_d_postal_code: z.string().nullish(),
	device_operator: z.string().nullish(),
	expiration_date_of_device: z.string().nullish(),
	model_number: z.string().nullish(),
	catalog_number: z.string().nullish(),
	lot_number: z.string().nullish(),
	other_id_number: z.string().nullish(),
	device_availability: z.string().nullish(),
	date_returned_to_manufacturer: z.string().nullish(),
	device_report_product_code: z.string().nullish(),
	device_age_text: z.string().nullish(),
	device_evaluated_by_manufacturer: z.string().nullish(),
	combination_product_flag: z.string().nullish(),
	udi_di: z.string().nullish(),
	udi_public: z.string().nullish(),
	openfda: OpenFdaFields.nullish(),
});
const DeviceEventPatient = z.looseObject({
	patient_sequence_number: z.string().nullish(),
	date_received: z.string().nullish(),
	sequence_number_treatment: z.string().array().nullish(),
	sequence_number_outcome: z.string().array().nullish(),
	patient_age: z.string().nullish(),
	patient_sex: z.string().nullish(),
	patient_weight: z.string().nullish(),
	patient_ethnicity: z.string().nullish(),
	patient_race: z.string().nullish(),
	patient_problems: z.string().array().nullish(),
});
const DeviceEventMdrText = z.looseObject({
	mdr_text_key: z.string().nullish(),
	text_type_code: z.string().nullish(),
	patient_sequence_number: z.string().nullish(),
	text: z.string().nullish(),
});
export const DeviceEvent = z.looseObject({
	manufacturer_contact_zip_ext: z.string().nullish(),
	manufacturer_g1_address_2: z.string().nullish(),
	event_location: z.string().nullish(),
	report_to_fda: z.string().nullish(),
	manufacturer_contact_t_name: z.string().nullish(),
	manufacturer_contact_state: z.string().nullish(),
	manufacturer_link_flag: z.string().nullish(),
	manufacturer_contact_address_2: z.string().nullish(),
	manufacturer_g1_city: z.string().nullish(),
	manufacturer_contact_address_1: z.string().nullish(),
	manufacturer_contact_pcity: z.string().nullish(),
	event_type: z.string().nullish(),
	report_number: z.string().nullish(),
	type_of_report: z.string().array().nullish(),
	product_problem_flag: z.string().nullish(),
	date_received: z.string().nullish(),
	manufacturer_address_2: z.string().nullish(),
	pma_pmn_number: z.string().nullish(),
	date_of_event: z.string().nullish(),
	reprocessed_and_reused_flag: z.string().nullish(),
	manufacturer_address_1: z.string().nullish(),
	exemption_number: z.string().nullish(),
	manufacturer_contact_zip_code: z.string().nullish(),
	reporter_occupation_code: z.string().nullish(),
	manufacturer_contact_plocal: z.string().nullish(),
	noe_summarized: z.string().nullish(),
	manufacturer_contact_l_name: z.string().nullish(),
	source_type: z.string().array().nullish(),
	distributor_zip_code_ext: z.string().nullish(),
	manufacturer_g1_postal_code: z.string().nullish(),
	manufacturer_g1_state: z.string().nullish(),
	reporter_country_code: z.string().nullish(),
	manufacturer_contact_area_code: z.string().nullish(),
	date_added: z.string().nullish(),
	manufacturer_contact_f_name: z.string().nullish(),
	previous_use_code: z.string().nullish(),
	device: DeviceEventDevice.array().nullish(),
	product_problems: z.string().nullable().array().nullish(),
	reporter_state_code: z.string().nullish(),
	manufacturer_zip_code: z.string().nullish(),
	suppl_dates_mfr_received: z.string().nullish(),
	mfr_report_type: z.string().nullish(),
	manufacturer_contact_country: z.string().nullish(),
	date_changed: z.string().nullish(),
	health_professional: z.string().nullish(),
	summary_report_flag: z.string().nullish(),
	manufacturer_g1_zip_code_ext: z.string().nullish(),
	manufacturer_contact_extension: z.string().nullish(),
	manufacturer_city: z.string().nullish(),
	manufacturer_contact_phone_number: z.string().nullish(),
	patient: DeviceEventPatient.array().nullish(),
	distributor_city: z.string().nullish(),
	date_report: z.string().nullish(),
	initial_report_to_fda: z.string().nullish(),
	distributor_state: z.string().nullish(),
	event_key: z.string().nullish(),
	manufacturer_g1_country: z.string().nullish(),
	manufacturer_contact_city: z.string().nullish(),
	mdr_report_key: z.string().nullish(),
	removal_correction_number: z.string().nullish(),
	number_devices_in_event: z.string().nullish(),
	date_manufacturer_received: z.string().nullish(),
	manufacturer_name: z.string().nullish(),
	report_source_code: z.string().nullish(),
	remedial_action: z.string().array().nullish(),
	manufacturer_g1_zip_code: z.string().nullish(),
	report_to_manufacturer: z.string().nullish(),
	manufacturer_zip_code_ext: z.string().nullish(),
	manufacturer_g1_name: z.string().nullish(),
	adverse_event_flag: z.string().nullish(),
	distributor_address_1: z.string().nullish(),
	manufacturer_state: z.string().nullish(),
	distributor_address_2: z.string().nullish(),
	manufacturer_postal_code: z.string().nullish(),
	single_use_flag: z.string().nullish(),
	manufacturer_country: z.string().nullish(),
	mdr_text: DeviceEventMdrText.array().nullish(),
	number_patients_in_event: z.string().nullish(),
	distributor_name: z.string().nullish(),
	manufacturer_g1_address_1: z.string().nullish(),
	distributor_zip_code: z.string().nullish(),
	manufacturer_contact_postal_code: z.string().nullish(),
	manufacturer_contact_exchange: z.string().nullish(),
	manufacturer_contact_pcountry: z.string().nullish(),
	suppl_dates_fda_received: z.string().nullish(),
	report_date: z.string().nullish(),
	date_facility_aware: z.string().nullish(),
	date_report_to_manufacturer: z.string().nullish(),
	device_date_of_manufacturer: z.string().nullish(),
	date_report_to_fda: z.string().nullish(),
});
export const DeviceClassification = z.looseObject({
	third_party_flag: z.string().nullish(),
	life_sustain_support_flag: z.string().nullish(),
	gmp_exempt_flag: z.string().nullish(),
	summary_malfunction_reporting: z.string().nullish(),
	product_code: z.string().nullish(),
	openfda: OpenFdaFields.nullish(),
	review_panel: z.string().nullish(),
	medical_specialty: z.string().nullish(),
	device_name: z.string().nullish(),
	review_code: z.string().nullish(),
	unclassified_reason: z.string().nullish(),
	medical_specialty_description: z.string().nullish(),
	device_class: z.string().nullish(),
	definition: z.string().nullish(),
	regulation_number: z.string().nullish(),
	implant_flag: z.string().nullish(),
	submission_type_id: z.string().nullish(),
});
export const Device510k = z.looseObject({
	third_party_flag: z.string().nullish(),
	city: z.string().nullish(),
	advisory_committee_description: z.string().nullish(),
	address_1: z.string().nullish(),
	address_2: z.string().nullish(),
	statement_or_summary: z.string().nullish(),
	product_code: z.string().nullish(),
	openfda: OpenFdaFields.nullish(),
	zip_code: z.string().nullish(),
	applicant: z.string().nullish(),
	decision_date: z.string().nullish(),
	decision_code: z.string().nullish(),
	country_code: z.string().nullish(),
	device_name: z.string().nullish(),
	advisory_committee: z.string().nullish(),
	contact: z.string().nullish(),
	expedited_review_flag: z.string().nullish(),
	k_number: z.string().nullish(),
	state: z.string().nullish(),
	date_received: z.string().nullish(),
	review_advisory_committee: z.string().nullish(),
	postal_code: z.string().nullish(),
	decision_description: z.string().nullish(),
	clearance_type: z.string().nullish(),
});
export const DeviceRecall = z.looseObject({
	cfres_id: z.string().nullish(),
	product_res_number: z.string().nullish(),
	event_date_initiated: z.string().nullish(),
	event_date_posted: z.string().nullish(),
	recall_status: z.string().nullish(),
	event_date_terminated: z.string().nullish(),
	res_event_number: z.string().nullish(),
	product_code: z.string().nullish(),
	product_description: z.string().nullish(),
	code_info: z.string().nullish(),
	firm_fei_number: z.string().nullish(),
	recalling_firm: z.string().nullish(),
	address_1: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	postal_code: z.string().nullish(),
	additional_info_contact: z.string().nullish(),
	reason_for_recall: z.string().nullish(),
	root_cause_description: z.string().nullish(),
	action: z.string().nullish(),
	product_quantity: z.string().nullish(),
	distribution_pattern: z.string().nullish(),
	openfda: OpenFdaFields.nullish(),
	event_date_created: z.string().nullish(),
	k_numbers: z.string().array().nullish(),
	pma_numbers: z.string().array().nullish(),
	address_2: z.string().nullish(),
	country: z.string().nullish(),
});
const DeviceRegistrationRegistrationUsAgent = z.looseObject({
	name: z.string().nullish(),
	business_name: z.string().nullish(),
	bus_phone_area_code: z.string().nullish(),
	bus_phone_num: z.string().nullish(),
	bus_phone_extn: z.string().nullish(),
	fax_area_code: z.string().nullish(),
	fax_num: z.string().nullish(),
	email_address: z.string().nullish(),
	address_line_1: z.string().nullish(),
	address_line_2: z.string().nullish(),
	city: z.string().nullish(),
	state_code: z.string().nullish(),
	iso_country_code: z.string().nullish(),
	zip_code: z.string().nullish(),
	postal_code: z.string().nullish(),
});
const DeviceRegistrationRegistrationOwnerOperatorOfficialCorrespondent =
	z.looseObject({
		first_name: z.string().nullish(),
		middle_initial: z.string().nullish(),
		last_name: z.string().nullish(),
		subaccount_company_name: z.string().nullish(),
		phone_number: z.string().nullish(),
	});
const DeviceRegistrationRegistrationOwnerOperatorContactAddress = z.looseObject(
	{
		address_1: z.string().nullish(),
		address_2: z.string().nullish(),
		city: z.string().nullish(),
		state_code: z.string().nullish(),
		state_province: z.string().nullish(),
		iso_country_code: z.string().nullish(),
		postal_code: z.string().nullish(),
	},
);
const DeviceRegistrationRegistrationOwnerOperator = z.looseObject({
	firm_name: z.string().nullish(),
	owner_operator_number: z.string().nullish(),
	official_correspondent:
		DeviceRegistrationRegistrationOwnerOperatorOfficialCorrespondent.nullish(),
	contact_address:
		DeviceRegistrationRegistrationOwnerOperatorContactAddress.nullish(),
});
const DeviceRegistrationRegistration = z.looseObject({
	registration_number: z.string().nullish(),
	fei_number: z.string().nullish(),
	status_code: z.string().nullish(),
	initial_importer_flag: z.string().nullish(),
	reg_expiry_date_year: z.string().nullish(),
	name: z.string().nullish(),
	address_line_1: z.string().nullish(),
	address_line_2: z.string().nullish(),
	city: z.string().nullish(),
	state_code: z.string().nullish(),
	iso_country_code: z.string().nullish(),
	zip_code: z.string().nullish(),
	postal_code: z.string().nullish(),
	us_agent: DeviceRegistrationRegistrationUsAgent.nullish(),
	owner_operator: DeviceRegistrationRegistrationOwnerOperator.nullish(),
});
const DeviceRegistrationProducts = z.looseObject({
	product_code: z.string().nullish(),
	created_date: z.string().nullish(),
	owner_operator_number: z.string().nullish(),
	exempt: z.string().nullish(),
	openfda: OpenFdaFields.nullish(),
});
export const DeviceRegistration = z.looseObject({
	proprietary_name: z.string().array().nullish(),
	establishment_type: z.string().array().nullish(),
	registration: DeviceRegistrationRegistration.nullish(),
	pma_number: z.string().nullish(),
	k_number: z.string().nullish(),
	products: DeviceRegistrationProducts.array().nullish(),
});
const DeviceUdiSterilization = z.looseObject({
	is_sterile: z.string().nullish(),
	is_sterilization_prior_use: z.string().nullish(),
	sterilization_methods: z.union([z.string(), z.string().array()]).nullish(),
});
const DeviceUdiIdentifiers = z.looseObject({
	id: z.string().nullish(),
	type: z.string().nullish(),
	issuing_agency: z.string().nullish(),
	unit_of_use_id: z.string().nullish(),
	quantity_per_package: z.string().nullish(),
	package_status: z.string().nullish(),
	package_type: z.string().nullish(),
	package_discontinue_date: z.string().nullish(),
});
const DeviceUdiProductCodes = z.looseObject({
	code: z.string().nullish(),
	name: z.string().nullish(),
	openfda: OpenFdaFields.nullish(),
});
const DeviceUdiCustomerContacts = z.looseObject({
	phone: z.string().nullish(),
	email: z.string().nullish(),
	ext: z.string().nullish(),
});
const DeviceUdiGmdnTerms = z.looseObject({
	code: z.string().nullish(),
	name: z.string().nullish(),
	definition: z.string().nullish(),
	implantable: z.string().nullish(),
	code_status: z.string().nullish(),
});
const DeviceUdiPremarketSubmissions = z.looseObject({
	submission_number: z.string().nullish(),
	supplement_number: z.string().nullish(),
});
const DeviceUdiDeviceSizes = z.looseObject({
	type: z.string().nullish(),
	value: z.string().nullish(),
	unit: z.string().nullish(),
	text: z.string().nullish(),
});
const DeviceUdiStorageHigh = z.looseObject({
	unit: z.string().nullish(),
	value: z.string().nullish(),
});
const DeviceUdiStorage = z.looseObject({
	type: z.string().nullish(),
	special_conditions: z.string().nullish(),
	high: DeviceUdiStorageHigh.nullish(),
	low: DeviceUdiStorageHigh.nullish(),
});
export const DeviceUdi = z.looseObject({
	has_donation_id_number: z.string().nullish(),
	mri_safety: z.string().nullish(),
	record_status: z.string().nullish(),
	is_labeled_as_nrl: z.string().nullish(),
	is_rx: z.string().nullish(),
	commercial_distribution_status: z.string().nullish(),
	device_description: z.string().nullish(),
	public_device_record_key: z.string().nullish(),
	has_serial_number: z.string().nullish(),
	public_version_date: z.string().nullish(),
	sterilization: DeviceUdiSterilization.nullish(),
	is_direct_marking_exempt: z.string().nullish(),
	public_version_number: z.string().nullish(),
	labeler_duns_number: z.string().nullish(),
	is_labeled_as_no_nrl: z.string().nullish(),
	identifiers: DeviceUdiIdentifiers.array().nullish(),
	is_single_use: z.string().nullish(),
	is_otc: z.string().nullish(),
	version_or_model_number: z.string().nullish(),
	has_manufacturing_date: z.string().nullish(),
	brand_name: z.string().nullish(),
	is_combination_product: z.string().nullish(),
	is_kit: z.string().nullish(),
	product_codes: DeviceUdiProductCodes.array().nullish(),
	device_count_in_base_package: z.string().nullish(),
	is_pm_exempt: z.string().nullish(),
	has_lot_or_batch_number: z.string().nullish(),
	customer_contacts: DeviceUdiCustomerContacts.array().nullish(),
	catalog_number: z.string().nullish(),
	company_name: z.string().nullish(),
	public_version_status: z.string().nullish(),
	has_expiration_date: z.string().nullish(),
	is_hct_p: z.string().nullish(),
	gmdn_terms: DeviceUdiGmdnTerms.array().nullish(),
	publish_date: z.string().nullish(),
	premarket_submissions: DeviceUdiPremarketSubmissions.array().nullish(),
	device_sizes: DeviceUdiDeviceSizes.array().nullish(),
	storage: DeviceUdiStorage.array().nullish(),
	commercial_distribution_end_date: z.string().nullish(),
});
export const DevicePma = z.looseObject({
	pma_number: z.string().nullish(),
	supplement_number: z.string().nullish(),
	applicant: z.string().nullish(),
	street_1: z.string().nullish(),
	street_2: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	zip: z.string().nullish(),
	zip_ext: z.string().nullish(),
	generic_name: z.string().nullish(),
	trade_name: z.string().nullish(),
	product_code: z.string().nullish(),
	advisory_committee: z.string().nullish(),
	advisory_committee_description: z.string().nullish(),
	supplement_type: z.string().nullish(),
	supplement_reason: z.string().nullish(),
	expedited_review_flag: z.string().nullish(),
	date_received: z.string().nullish(),
	decision_date: z.string().nullish(),
	docket_number: z.string().nullish(),
	decision_code: z.string().nullish(),
	ao_statement: z.string().nullish(),
	openfda: OpenFdaFields.nullish(),
	fed_reg_notice_date: z.string().nullish(),
});
export const CovidSerologyTest = z.looseObject({
	igg_agree: z.string().nullish(),
	sample_id: z.string().nullish(),
	igm_result: z.string().nullish(),
	pan_titer: z.string().nullish(),
	type: z.string().nullish(),
	lot_number: z.string().nullish(),
	igm_igg_agree: z.string().nullish(),
	manufacturer: z.string().nullish(),
	antibody_truth: z.string().nullish(),
	pan_agree: z.string().nullish(),
	panel: z.string().nullish(),
	igm_truth: z.string().nullish(),
	date_performed: z.string().nullish(),
	group: z.string().nullish(),
	days_from_symptom: z.string().nullish(),
	evaluation_id: z.string().nullish(),
	sample_no: z.string().nullish(),
	igm_iga_result: z.string().nullish(),
	igm_iga_agree: z.string().nullish(),
	antibody_agree: z.string().nullish(),
	igm_agree: z.string().nullish(),
	control: z.string().nullish(),
	igg_titer: z.string().nullish(),
	igm_igg_result: z.string().nullish(),
	igg_result: z.string().nullish(),
	iga_result: z.string().nullish(),
	pan_result: z.string().nullish(),
	igg_truth: z.string().nullish(),
	iga_agree: z.string().nullish(),
	device: z.string().nullish(),
	igm_titer: z.string().nullish(),
});
const FoodEventConsumer = z.looseObject({
	age: z.string().nullish(),
	age_unit: z.string().nullish(),
	gender: z.string().nullish(),
});
const FoodEventProducts = z.looseObject({
	role: z.string().nullish(),
	name_brand: z.string().nullish(),
	industry_code: z.string().nullish(),
	industry_name: z.string().nullish(),
});
export const FoodEvent = z.looseObject({
	report_number: z.string().nullish(),
	outcomes: z.string().array().nullish(),
	date_created: z.string().nullish(),
	reactions: z.string().array().nullish(),
	date_started: z.string().nullish(),
	consumer: FoodEventConsumer.nullish(),
	products: FoodEventProducts.array().nullish(),
});
const CosmeticEventProducts = z.looseObject({
	role: z.string().nullish(),
	product_name: z.string().nullish(),
});
export const CosmeticEvent = z.looseObject({
	meddra_version: z.string().nullish(),
	report_number: z.string().nullish(),
	outcomes: z.string().array().nullish(),
	patient: FoodEventConsumer.nullish(),
	event_date: z.string().nullish(),
	latest_received_date: z.string().nullish(),
	reactions: z.string().array().nullish(),
	report_type: z.string().nullish(),
	initial_received_date: z.string().nullish(),
	report_version: z.string().nullish(),
	products: CosmeticEventProducts.array().nullish(),
	legacy_report_id: z.string().nullish(),
});
const AnimalEventReaction = z.looseObject({
	veddra_version: z.string().nullish(),
	veddra_term_code: z.string().nullish(),
	veddra_term_name: z.string().nullish(),
	number_of_animals_affected: z.string().nullish(),
	accuracy: z.string().nullish(),
});
const AnimalEventReceiver = z.looseObject({
	organization: z.string().nullish(),
	street_address: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	postal_code: z.string().nullish(),
	country: z.string().nullish(),
});
const AnimalEventDrugManufacturer = z.looseObject({
	name: z.string().nullish(),
	registration_number: z.string().nullish(),
});
const AnimalEventDrugActiveIngredientsDose = z.looseObject({
	numerator: z.string().nullish(),
	numerator_unit: z.string().nullish(),
	denominator: z.string().nullish(),
	denominator_unit: z.string().nullish(),
});
const AnimalEventDrugActiveIngredients = z.looseObject({
	name: z.string().nullish(),
	dose: AnimalEventDrugActiveIngredientsDose.nullish(),
});
const AnimalEventDrugFrequencyOfAdministration = z.looseObject({
	value: z.string().nullish(),
	unit: z.string().nullish(),
});
const AnimalEventDrug = z.looseObject({
	first_exposure_date: z.string().nullish(),
	last_exposure_date: z.string().nullish(),
	administered_by: z.string().nullish(),
	route: z.string().nullish(),
	lot_number: z.string().nullish(),
	brand_name: z.string().nullish(),
	dosage_form: z.string().nullish(),
	manufacturer: AnimalEventDrugManufacturer.nullish(),
	atc_vet_code: z.string().nullish(),
	active_ingredients: AnimalEventDrugActiveIngredients.array().nullish(),
	product_ndc: z.string().nullish(),
	previous_exposure_to_drug: z.string().nullish(),
	dose: AnimalEventDrugActiveIngredientsDose.nullish(),
	used_according_to_label: z.string().nullish(),
	previous_ae_to_drug: z.string().nullish(),
	frequency_of_administration:
		AnimalEventDrugFrequencyOfAdministration.nullish(),
	lot_expiration: z.string().nullish(),
	off_label_use: z.union([z.string().array(), z.string()]).nullish(),
	manufacturing_date: z.string().nullish(),
	number_of_defective_items: z.string().nullish(),
	ae_abated_after_stopping_drug: z.string().nullish(),
	ae_reappeared_after_resuming_drug: z.string().nullish(),
});
const AnimalEventHealthAssessmentPriorToExposure = z.looseObject({
	condition: z.string().nullish(),
	assessed_by: z.string().nullish(),
});
const AnimalEventAnimalAge = z.looseObject({
	qualifier: z.string().nullish(),
	min: z.string().nullish(),
	unit: z.string().nullish(),
	max: z.string().nullish(),
});
const AnimalEventAnimalWeight = z.looseObject({
	min: z.string().nullish(),
	max: z.string().nullish(),
	unit: z.string().nullish(),
	qualifier: z.string().nullish(),
});
const AnimalEventAnimalBreed = z.looseObject({
	is_crossbred: z.string().nullish(),
	breed_component: z.union([z.string(), z.string().array()]).nullish(),
});
const AnimalEventAnimal = z.looseObject({
	species: z.string().nullish(),
	gender: z.string().nullish(),
	reproductive_status: z.string().nullish(),
	age: AnimalEventAnimalAge.nullish(),
	weight: AnimalEventAnimalWeight.nullish(),
	breed: AnimalEventAnimalBreed.nullish(),
	female_animal_physiological_status: z.string().nullish(),
});
const AnimalEventOutcome = z.looseObject({
	medical_status: z.string().nullish(),
	number_of_animals_affected: z.string().nullish(),
});
export const AnimalEvent = z.looseObject({
	reaction: AnimalEventReaction.array().nullish(),
	receiver: AnimalEventReceiver.nullish(),
	unique_aer_id_number: z.string().nullish(),
	original_receive_date: z.string().nullish(),
	number_of_animals_affected: z.string().nullish(),
	primary_reporter: z.string().nullish(),
	number_of_animals_treated: z.string().nullish(),
	secondary_reporter: z.string().nullish(),
	drug: AnimalEventDrug.array().nullish(),
	health_assessment_prior_to_exposure:
		AnimalEventHealthAssessmentPriorToExposure.nullish(),
	onset_date: z.string().nullish(),
	foreign_or_domestic: z.string().nullish(),
	report_id: z.string().nullish(),
	animal: AnimalEventAnimal.nullish(),
	type_of_information: z.string().nullish(),
	serious_ae: z.string().nullish(),
	outcome: AnimalEventOutcome.array().nullish(),
	treated_for_ae: z.string().nullish(),
	duration: AnimalEventDrugFrequencyOfAdministration.nullish(),
	time_between_exposure_and_onset: z.string().nullish(),
});
export const TobaccoProblem = z.looseObject({
	date_submitted: z.string().nullish(),
	nonuser_affected: z.string().nullish(),
	reported_health_problems: z.string().array().nullish(),
	number_tobacco_products: z.number().nullish(),
	report_id: z.number().nullish(),
	number_health_problems: z.number().nullish(),
	reported_product_problems: z.string().array().nullish(),
	tobacco_products: z.string().array().nullish(),
	number_product_problems: z.number().nullish(),
});
export const CompleteResponseLetter = z.looseObject({
	letter_date: z.string().nullish(),
	approver_title: z.string().nullish(),
	file_name: z.string().nullish(),
	letter_year: z.string().nullish(),
	approval_status: z.string().nullish(),
	approver_name: z.string().nullish(),
	approver_center: z.string().array().nullish(),
	company_rep: z.string().nullish(),
	company_address: z.string().nullish(),
	company_name: z.string().nullish(),
	text: z.string().nullish(),
	application_number: z.string().array().nullish(),
	letter_type: z.string().nullish(),
});
const SubstanceCodes = z.looseObject({
	uuid: z.string().nullish(),
	code: z.string().nullish(),
	type: z.string().nullish(),
	code_system: z.string().nullish(),
	url: z.string().nullish(),
	references: z.string().array().nullish(),
	comments: z.string().nullish(),
});
const SubstanceRelationshipsAmount = z.looseObject({
	uuid: z.string().nullish(),
	average: z.number().nullish(),
	units: z.string().nullish(),
	high: z.number().nullish(),
	low: z.number().nullish(),
	type: z.string().nullish(),
	high_limit: z.number().nullish(),
});
const SubstanceRelationshipsRelatedSubstance = z.looseObject({
	uuid: z.string().nullish(),
	refuuid: z.string().nullish(),
	name: z.string().nullish(),
	unii: z.string().nullish(),
	linking_id: z.string().nullish(),
	ref_pname: z.string().nullish(),
	substance_class: z.string().nullish(),
});
const SubstanceRelationships = z.looseObject({
	uuid: z.string().nullish(),
	amount: SubstanceRelationshipsAmount.nullish(),
	type: z.string().nullish(),
	references: z.string().array().nullish(),
	related_substance: SubstanceRelationshipsRelatedSubstance.nullish(),
	interaction_type: z.string().nullish(),
	qualification: z.string().nullish(),
	comments: z.string().nullish(),
});
const SubstanceNamesNameOrgs = z.looseObject({
	uuid: z.string().nullish(),
	name_org: z.string().nullish(),
});
const SubstanceNames = z.looseObject({
	uuid: z.string().nullish(),
	name: z.string().nullish(),
	stdName: z.string().nullish(),
	type: z.string().nullish(),
	languages: z.string().array().nullish(),
	preferred: z.boolean().nullish(),
	references: z.string().array().nullish(),
	display_name: z.boolean().nullish(),
	domains: z.string().array().nullish(),
	name_orgs: SubstanceNamesNameOrgs.array().nullish(),
});
const SubstanceReferences = z.looseObject({
	uuid: z.string().nullish(),
	citation: z.string().nullish(),
	doc_type: z.string().nullish(),
	public_domain: z.boolean().nullish(),
	tags: z.string().array().nullish(),
	document_date: z.number().nullish(),
	url: z.string().nullish(),
});
const SubstanceStructurallyDiverse = z.looseObject({
	uuid: z.string().nullish(),
	fraction_name: z.string().nullish(),
	parent_substance: SubstanceRelationshipsRelatedSubstance.nullish(),
	part: z.string().array().nullish(),
	references: z.string().array().nullish(),
	source_material_class: z.string().nullish(),
	source_material_type: z.string().nullish(),
	organism_author: z.string().nullish(),
	organism_family: z.string().nullish(),
	organism_genus: z.string().nullish(),
	organism_species: z.string().nullish(),
	infra_specific_name: z.string().nullish(),
	infra_specific_type: z.string().nullish(),
	source_material_state: z.string().nullish(),
});
const SubstanceModificationsAgentModifications = z.looseObject({
	uuid: z.string().nullish(),
	agent_modification_process: z.string().nullish(),
	agent_modification_type: z.string().nullish(),
	agent_substance: SubstanceRelationshipsRelatedSubstance.nullish(),
	agent_modification_role: z.string().nullish(),
});
const SubstanceModificationsStructuralModificationsSites = z.looseObject({
	residue_index: z.number().nullish(),
	subunit_index: z.number().nullish(),
});
const SubstanceModificationsStructuralModificationsExtentAmount = z.looseObject(
	{
		uuid: z.string().nullish(),
		references: open.array().nullish(),
		non_numeric_value: z.string().nullish(),
	},
);
const SubstanceModificationsStructuralModifications = z.looseObject({
	uuid: z.string().nullish(),
	extent: z.string().nullish(),
	sites: SubstanceModificationsStructuralModificationsSites.array().nullish(),
	molecular_fragment: SubstanceRelationshipsRelatedSubstance.nullish(),
	structural_modification_type: z.string().nullish(),
	residue_modified: z.string().nullish(),
	location_type: z.string().nullish(),
	extent_amount:
		SubstanceModificationsStructuralModificationsExtentAmount.nullish(),
});
const SubstanceModificationsPhysicalModificationsParametersAmount =
	z.looseObject({
		uuid: z.string().nullish(),
		units: z.string().nullish(),
		low_limit: z.number().nullish(),
	});
const SubstanceModificationsPhysicalModificationsParameters = z.looseObject({
	uuid: z.string().nullish(),
	amount: SubstanceModificationsPhysicalModificationsParametersAmount.nullish(),
	parameter_name: z.string().nullish(),
});
const SubstanceModificationsPhysicalModifications = z.looseObject({
	uuid: z.string().nullish(),
	parameters:
		SubstanceModificationsPhysicalModificationsParameters.array().nullish(),
});
const SubstanceModifications = z.looseObject({
	uuid: z.string().nullish(),
	agent_modifications:
		SubstanceModificationsAgentModifications.array().nullish(),
	structural_modifications:
		SubstanceModificationsStructuralModifications.array().nullish(),
	physical_modifications:
		SubstanceModificationsPhysicalModifications.array().nullish(),
});
const SubstanceMoietiesCountAmount = z.looseObject({
	type: z.string().nullish(),
	average: z.number().nullish(),
	units: z.string().nullish(),
	uuid: z.string().nullish(),
});
const SubstanceMoieties = z.looseObject({
	uuid: z.string().nullish(),
	id: z.string().nullish(),
	molfile: z.string().nullish(),
	smiles: z.string().nullish(),
	formula: z.string().nullish(),
	atropisomerism: z.string().nullish(),
	charge: z.number().nullish(),
	count: z.number().nullish(),
	stereochemistry: z.string().nullish(),
	count_amount: SubstanceMoietiesCountAmount.nullish(),
	defined_stereo: z.number().nullish(),
	ez_centers: z.number().nullish(),
	molecular_weight: z.string().nullish(),
	optical_activity: z.string().nullish(),
	stereo_centers: z.number().nullish(),
});
const SubstanceStructure = z.looseObject({
	id: z.string().nullish(),
	molfile: z.string().nullish(),
	smiles: z.string().nullish(),
	formula: z.string().nullish(),
	atropisomerism: z.string().nullish(),
	charge: z.number().nullish(),
	count: z.number().nullish(),
	stereochemistry: z.string().nullish(),
	defined_stereo: z.number().nullish(),
	ez_centers: z.number().nullish(),
	molecular_weight: z.string().nullish(),
	optical_activity: z.string().nullish(),
	references: z.string().array().nullish(),
	stereo_centers: z.number().nullish(),
});
const SubstanceProteinGlycosylation = z.looseObject({
	uuid: z.string().nullish(),
	glycosylation_type: z.string().nullish(),
	n_glycosylation_sites:
		SubstanceModificationsStructuralModificationsSites.array().nullish(),
});
const SubstanceProteinSubunits = z.looseObject({
	uuid: z.string().nullish(),
	sequence: z.string().nullish(),
	subunit_index: z.number().nullish(),
});
const SubstanceProteinOtherLinks = z.looseObject({
	uuid: z.string().nullish(),
	sites: SubstanceModificationsStructuralModificationsSites.array().nullish(),
	linkage_type: z.string().nullish(),
});
const SubstanceProteinDisulfideLinks = z.looseObject({
	sites: SubstanceModificationsStructuralModificationsSites.array().nullish(),
});
const SubstanceProtein = z.looseObject({
	uuid: z.string().nullish(),
	glycosylation: SubstanceProteinGlycosylation.nullish(),
	subunits: SubstanceProteinSubunits.array().nullish(),
	references: z.string().array().nullish(),
	protein_sub_type: z.string().nullish(),
	sequence_type: z.string().nullish(),
	other_links: SubstanceProteinOtherLinks.array().nullish(),
	protein_type: z.string().nullish(),
	sequence_origin: z.string().nullish(),
	disulfide_links: SubstanceProteinDisulfideLinks.array().nullish(),
});
const SubstancePropertiesValue = z.looseObject({
	uuid: z.string().nullish(),
	units: z.string().nullish(),
	type: z.string().nullish(),
	non_numeric_value: z.string().nullish(),
	average: z.number().nullish(),
});
const SubstancePropertiesReferencedSubstance = z.looseObject({
	uuid: z.string().nullish(),
	refPname: z.string().nullish(),
	refuuid: z.string().nullish(),
	substanceClass: z.string().nullish(),
	linkingID: z.string().nullish(),
	name: z.string().nullish(),
	references: open.array().nullish(),
});
const SubstanceProperties = z.looseObject({
	uuid: z.string().nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	value: SubstancePropertiesValue.nullish(),
	defining: z.boolean().nullish(),
	property_type: z.string().nullish(),
	referencedSubstance: SubstancePropertiesReferencedSubstance.nullish(),
	references: z.string().array().nullish(),
});
const SubstanceNucleicAcidLinkages = z.looseObject({
	uuid: z.string().nullish(),
	linkage: z.string().nullish(),
	sites: SubstanceModificationsStructuralModificationsSites.array().nullish(),
	references: open.array().nullish(),
});
const SubstanceNucleicAcidSugars = z.looseObject({
	uuid: z.string().nullish(),
	sugar: z.string().nullish(),
	sites: SubstanceModificationsStructuralModificationsSites.array().nullish(),
});
const SubstanceNucleicAcid = z.looseObject({
	uuid: z.string().nullish(),
	linkages: SubstanceNucleicAcidLinkages.array().nullish(),
	subunits: SubstanceProteinSubunits.array().nullish(),
	sugars: SubstanceNucleicAcidSugars.array().nullish(),
	references: z.string().array().nullish(),
	nucleic_acid_type: z.string().nullish(),
	sequence_origin: z.string().nullish(),
	sequence_type: z.string().nullish(),
});
const SubstanceSpecifiedSubstance = z.looseObject({
	uuid: z.string().nullish(),
	constituents: open.array().nullish(),
	references: z.string().array().nullish(),
});
const SubstanceMixtureComponents = z.looseObject({
	uuid: z.string().nullish(),
	type: z.string().nullish(),
	substance: SubstanceRelationshipsRelatedSubstance.nullish(),
	references: open.array().nullish(),
});
const SubstanceMixture = z.looseObject({
	uuid: z.string().nullish(),
	components: SubstanceMixtureComponents.array().nullish(),
	references: z.string().array().nullish(),
});
const SubstancePolymerClassificationParentSubstance = z.looseObject({
	uuid: z.string().nullish(),
	refuuid: z.string().nullish(),
	name: z.string().nullish(),
	references: open.array().nullish(),
	unii: z.string().nullish(),
	linking_id: z.string().nullish(),
	ref_pname: z.string().nullish(),
	substance_class: z.string().nullish(),
});
const SubstancePolymerClassification = z.looseObject({
	uuid: z.string().nullish(),
	parent_substance: SubstancePolymerClassificationParentSubstance.nullish(),
	polymer_class: z.string().nullish(),
	polymer_geometry: z.string().nullish(),
	polymer_subclass: z.string().array().nullish(),
	source_type: z.string().nullish(),
});
const SubstancePolymerMonomersAmount = z.looseObject({
	uuid: z.string().nullish(),
	type: z.string().nullish(),
});
const SubstancePolymerMonomersMonomerSubstance = z.looseObject({
	uuid: z.string().nullish(),
	refuuid: z.string().nullish(),
	name: z.string().nullish(),
	linking_id: z.string().nullish(),
	ref_pname: z.string().nullish(),
	substance_class: z.string().nullish(),
	unii: z.string().nullish(),
});
const SubstancePolymerMonomers = z.looseObject({
	uuid: z.string().nullish(),
	amount: SubstancePolymerMonomersAmount.nullish(),
	type: z.string().nullish(),
	defining: z.boolean().nullish(),
	monomer_substance: SubstancePolymerMonomersMonomerSubstance.nullish(),
});
const SubstancePolymerDisplayStructure = z.looseObject({
	id: z.string().nullish(),
	molfile: z.string().nullish(),
	atropisomerism: z.string().nullish(),
	charge: z.number().nullish(),
	count: z.number().nullish(),
	stereochemistry: z.string().nullish(),
	hash: z.string().nullish(),
	defined_stereo: z.number().nullish(),
	ez_centers: z.number().nullish(),
	molecular_weight: z.number().nullish(),
	optical_activity: z.string().nullish(),
	stereo_centers: z.number().nullish(),
});
const SubstancePolymerIdealizedStructure = z.looseObject({
	id: z.string().nullish(),
	molfile: z.string().nullish(),
	atropisomerism: z.string().nullish(),
	charge: z.number().nullish(),
	count: z.number().nullish(),
	stereochemistry: z.string().nullish(),
	references: open.array().nullish(),
	hash: z.string().nullish(),
	defined_stereo: z.number().nullish(),
	ez_centers: z.number().nullish(),
	molecular_weight: z.number().nullish(),
	optical_activity: z.string().nullish(),
	stereo_centers: z.number().nullish(),
});
const SubstancePolymer = z.looseObject({
	uuid: z.string().nullish(),
	classification: SubstancePolymerClassification.nullish(),
	monomers: SubstancePolymerMonomers.array().nullish(),
	references: z.string().array().nullish(),
	display_structure: SubstancePolymerDisplayStructure.nullish(),
	idealized_structure: SubstancePolymerIdealizedStructure.nullish(),
});
const SubstanceNotes = z.looseObject({
	note: z.string().nullish(),
	references: open.array().nullish(),
	uuid: open.nullish(),
});
export const Substance = z.looseObject({
	codes: SubstanceCodes.array().nullish(),
	relationships: SubstanceRelationships.array().nullish(),
	substance_class: z.string().nullish(),
	names: SubstanceNames.array().nullish(),
	references: SubstanceReferences.array().nullish(),
	definition_type: z.string().nullish(),
	definition_level: z.string().nullish(),
	uuid: z.string().nullish(),
	version: z.string().nullish(),
	structurally_diverse: SubstanceStructurallyDiverse.nullish(),
	modifications: SubstanceModifications.nullish(),
	unii: z.string().nullish(),
	moieties: SubstanceMoieties.array().nullish(),
	structure: SubstanceStructure.nullish(),
	protein: SubstanceProtein.nullish(),
	properties: SubstanceProperties.array().nullish(),
	nucleic_acid: SubstanceNucleicAcid.nullish(),
	specifiedSubstance: SubstanceSpecifiedSubstance.nullish(),
	mixture: SubstanceMixture.nullish(),
	polymer: SubstancePolymer.nullish(),
	notes: SubstanceNotes.array().nullish(),
});
export const Unii = z.looseObject({
	substance_name: z.string().nullish(),
	unii: z.string().nullish(),
});
export const NdcMarketing = z.looseObject({
	proprietary_name: z.string().nullish(),
	application_number_or_citation: z.string().nullish(),
	product_type: z.string().nullish(),
	marketing_start_date: z.string().nullish(),
	package_ndc: z.string().nullish(),
	marketing_category: z.string().nullish(),
	package_ndc11: z.string().nullish(),
	dosage_form: z.string().nullish(),
	inactivation_date: z.string().nullish(),
	marketing_end_date: z.string().nullish(),
	reactivation_date: z.string().nullish(),
	billing_unit: z.string().nullish(),
});
export const HistoricalDocument = z.looseObject({
	num_of_pages: z.number().nullish(),
	year: z.number().nullish(),
	text: z.string().nullish(),
	doc_type: z.string().nullish(),
});
export const TobaccoDigitalAd = z.looseObject({
	view_through_rate: z.string().nullish(),
	channel_or_format: z.string().nullish(),
	attentive_vtr: z.string().nullish(),
	ad_recognition: z.string().nullish(),
	playback_seconds_standard_deviation: z.string().nullish(),
	attentive_seconds_standard_deviation: z.string().nullish(),
	ad_number: z.string().nullish(),
	brand_recognition: z.string().nullish(),
	playback_seconds: z.string().nullish(),
	attention_average: z.string().nullish(),
	attentive_seconds: z.string().nullish(),
	views: z.string().nullish(),
});
const TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs = z.looseObject({
	number: z.string().nullish(),
	mean: z.string().nullish(),
	standard_deviation: z.string().nullish(),
	effect_size: z.string().nullish(),
	upper_bound: z.string().nullish(),
	lower_bound: z.string().nullish(),
});
const TobaccoPreventionAdRiskStatusCigaretteAttitudes = z.looseObject({
	number: z.string().nullish(),
	mean: z.string().nullish(),
	standard_deviation: z.string().nullish(),
	effect_size: z.string().nullish(),
	lower_bound: z.string().nullish(),
	upper_bound: z.string().nullish(),
});
const TobaccoPreventionAdRiskStatus = z.looseObject({
	cigarette_addiction_beliefs:
		TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs.nullish(),
	cigarette_attitudes:
		TobaccoPreventionAdRiskStatusCigaretteAttitudes.nullish(),
	cigarette_health_consequences_beliefs:
		TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs.nullish(),
	cigarette_harmful_and_potentially_harmful_constituents:
		TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs.nullish(),
	vape_addiction_beliefs:
		TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs.nullish(),
	vape_attitudes: TobaccoPreventionAdRiskStatusCigaretteAttitudes.nullish(),
	vape_health_consequences_beliefs:
		TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs.nullish(),
	vape_harmful_and_potentially_harmful_constituents:
		TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs.nullish(),
	smokeless_tobacco_addiction_beliefs:
		TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs.nullish(),
	smokeless_tobacco_attitudes:
		TobaccoPreventionAdRiskStatusCigaretteAttitudes.nullish(),
	smokeless_tobacco_health_consequences_beliefs:
		TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs.nullish(),
	smokeless_tobacco_harmful_and_potentially_harmful_constituents:
		TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs.nullish(),
	tobacco_use_status: z.string().nullish(),
	ad_number: z.string().nullish(),
	study_name: z.string().nullish(),
	exposure_type: z.string().nullish(),
	product: z.string().nullish(),
	exposure_group_number: z.string().nullish(),
	control_group_number: z.string().nullish(),
});
const TobaccoPreventionAdGender = z.looseObject({
	cigarette_addiction_beliefs:
		TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs.nullish(),
	cigarette_attitudes:
		TobaccoPreventionAdRiskStatusCigaretteAttitudes.nullish(),
	cigarette_health_consequences_beliefs:
		TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs.nullish(),
	cigarette_harmful_and_potentially_harmful_constituents:
		TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs.nullish(),
	vape_addiction_beliefs:
		TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs.nullish(),
	vape_attitudes: TobaccoPreventionAdRiskStatusCigaretteAttitudes.nullish(),
	vape_health_consequences_beliefs:
		TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs.nullish(),
	vape_harmful_and_potentially_harmful_constituents:
		TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs.nullish(),
	smokeless_tobacco_addiction_beliefs:
		TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs.nullish(),
	smokeless_tobacco_attitudes:
		TobaccoPreventionAdRiskStatusCigaretteAttitudes.nullish(),
	smokeless_tobacco_health_consequences_beliefs:
		TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs.nullish(),
	smokeless_tobacco_harmful_and_potentially_harmful_constituents:
		TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs.nullish(),
	gender: z.string().nullish(),
	ad_number: z.string().nullish(),
	study_name: z.string().nullish(),
	exposure_type: z.string().nullish(),
	product: z.string().nullish(),
	exposure_group_number: z.string().nullish(),
	control_group_number: z.string().nullish(),
});
const TobaccoPreventionAdAgeGroup = z.looseObject({
	cigarette_addiction_beliefs:
		TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs.nullish(),
	cigarette_attitudes:
		TobaccoPreventionAdRiskStatusCigaretteAttitudes.nullish(),
	cigarette_health_consequences_beliefs:
		TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs.nullish(),
	cigarette_harmful_and_potentially_harmful_constituents:
		TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs.nullish(),
	vape_addiction_beliefs:
		TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs.nullish(),
	vape_attitudes: TobaccoPreventionAdRiskStatusCigaretteAttitudes.nullish(),
	vape_health_consequences_beliefs:
		TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs.nullish(),
	vape_harmful_and_potentially_harmful_constituents:
		TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs.nullish(),
	smokeless_tobacco_addiction_beliefs:
		TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs.nullish(),
	smokeless_tobacco_attitudes:
		TobaccoPreventionAdRiskStatusCigaretteAttitudes.nullish(),
	smokeless_tobacco_health_consequences_beliefs:
		TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs.nullish(),
	smokeless_tobacco_harmful_and_potentially_harmful_constituents:
		TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs.nullish(),
	age_group: z.string().nullish(),
	ad_number: z.string().nullish(),
	study_name: z.string().nullish(),
	exposure_type: z.string().nullish(),
	product: z.string().nullish(),
	exposure_group_number: z.string().nullish(),
	control_group_number: z.string().nullish(),
});
const TobaccoPreventionAdFullSample = z.looseObject({
	cigarette_addiction_beliefs:
		TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs.nullish(),
	cigarette_attitudes:
		TobaccoPreventionAdRiskStatusCigaretteAttitudes.nullish(),
	cigarette_health_consequences_beliefs:
		TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs.nullish(),
	cigarette_harmful_and_potentially_harmful_constituents:
		TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs.nullish(),
	vape_addiction_beliefs:
		TobaccoPreventionAdRiskStatusCigaretteAttitudes.nullish(),
	vape_attitudes: TobaccoPreventionAdRiskStatusCigaretteAttitudes.nullish(),
	vape_health_consequences_beliefs:
		TobaccoPreventionAdRiskStatusCigaretteAttitudes.nullish(),
	vape_harmful_and_potentially_harmful_constituents:
		TobaccoPreventionAdRiskStatusCigaretteAttitudes.nullish(),
	smokeless_tobacco_addiction_beliefs:
		TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs.nullish(),
	smokeless_tobacco_attitudes:
		TobaccoPreventionAdRiskStatusCigaretteAttitudes.nullish(),
	smokeless_tobacco_health_consequences_beliefs:
		TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs.nullish(),
	smokeless_tobacco_harmful_and_potentially_harmful_constituents:
		TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs.nullish(),
	ad_number: z.string().nullish(),
	study_name: z.string().nullish(),
	exposure_type: z.string().nullish(),
	product: z.string().nullish(),
	exposure_group_number: z.string().nullish(),
	control_group_number: z.string().nullish(),
});
const TobaccoPreventionAdRaceOrEthnicity = z.looseObject({
	cigarette_addiction_beliefs:
		TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs.nullish(),
	cigarette_attitudes:
		TobaccoPreventionAdRiskStatusCigaretteAttitudes.nullish(),
	cigarette_health_consequences_beliefs:
		TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs.nullish(),
	cigarette_harmful_and_potentially_harmful_constituents:
		TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs.nullish(),
	vape_addiction_beliefs:
		TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs.nullish(),
	vape_attitudes: TobaccoPreventionAdRiskStatusCigaretteAttitudes.nullish(),
	vape_health_consequences_beliefs:
		TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs.nullish(),
	vape_harmful_and_potentially_harmful_constituents:
		TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs.nullish(),
	smokeless_tobacco_addiction_beliefs:
		TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs.nullish(),
	smokeless_tobacco_attitudes:
		TobaccoPreventionAdRiskStatusCigaretteAttitudes.nullish(),
	smokeless_tobacco_health_consequences_beliefs:
		TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs.nullish(),
	smokeless_tobacco_harmful_and_potentially_harmful_constituents:
		TobaccoPreventionAdRiskStatusCigaretteAddictionBeliefs.nullish(),
	race: z.string().nullish(),
	ad_number: z.string().nullish(),
	study_name: z.string().nullish(),
	exposure_type: z.string().nullish(),
	product: z.string().nullish(),
	exposure_group_number: z.string().nullish(),
	control_group_number: z.string().nullish(),
});
export const TobaccoPreventionAd = z.looseObject({
	study_name: z.string().nullish(),
	risk_status: TobaccoPreventionAdRiskStatus.array().nullish(),
	gender: TobaccoPreventionAdGender.array().nullish(),
	age_group: TobaccoPreventionAdAgeGroup.array().nullish(),
	ad_number: z.string().nullish(),
	full_sample: TobaccoPreventionAdFullSample.array().nullish(),
	race_or_ethnicity: TobaccoPreventionAdRaceOrEthnicity.array().nullish(),
});
const MentholSurveySwitchingIntentVaping = z.looseObject({
	gradual: z.string().nullish(),
	full_replacement: z.string().nullish(),
	next_six_months: z.string().nullish(),
});
const MentholSurveyFutureQuitMethod = z.looseObject({
	nicotine_replacement: z.string().nullish(),
	prescription_pill: z.string().nullish(),
	group: z.string().nullish(),
	counseling: z.string().nullish(),
	switch_smokeless: z.string().nullish(),
	switch_vaping: z.string().nullish(),
	switch_pouches: z.string().nullish(),
	telephone_or_web: z.string().nullish(),
});
const MentholSurveyQuitBarrier = z.looseObject({
	stress: z.string().nullish(),
	lives_with_smoker: z.string().nullish(),
	withdrawal: z.string().nullish(),
	habits: z.string().nullish(),
});
const MentholSurveyRelativeRisk = z.looseObject({
	vape: z.string().nullish(),
	smokeless: z.string().nullish(),
	menthol: z.string().nullish(),
});
const MentholSurveyAnalyticVariablesRelativeRisk = z.looseObject({
	smokeless: z.string().nullish(),
	menthol: z.string().nullish(),
});
const MentholSurveyAnalyticVariablesQuitMethod = z.looseObject({
	evidenced_based: z.string().nullish(),
	used_vape_or_smokeless: z.string().nullish(),
});
const MentholSurveyAnalyticVariablesFutureQuitMethod = z.looseObject({
	fda_approved: z.string().nullish(),
	evidenced_based: z.string().nullish(),
	switch_lower_harm: z.string().nullish(),
});
const MentholSurveyAnalyticVariablesQuitBarrier = z.looseObject({
	weight_gain: z.string().nullish(),
	stress: z.string().nullish(),
	lives_with_smoker: z.string().nullish(),
	withdrawal: z.string().nullish(),
});
const MentholSurveyAnalyticVariablesTrustForQuitInfo = z.looseObject({
	partner: z.string().nullish(),
	family_or_friends: z.string().nullish(),
	quitters: z.string().nullish(),
	doctor: z.string().nullish(),
	scientists: z.string().nullish(),
	cig_companies: z.string().nullish(),
	vape_companies: z.string().nullish(),
	gov: z.string().nullish(),
	state: z.string().nullish(),
	religious_org: z.string().nullish(),
});
const MentholSurveyAnalyticVariables = z.looseObject({
	relative_risk: MentholSurveyAnalyticVariablesRelativeRisk.nullish(),
	quit_method: MentholSurveyAnalyticVariablesQuitMethod.nullish(),
	future_quit_method: MentholSurveyAnalyticVariablesFutureQuitMethod.nullish(),
	quit_barrier: MentholSurveyAnalyticVariablesQuitBarrier.nullish(),
	trust_for_quit_info: MentholSurveyAnalyticVariablesTrustForQuitInfo.nullish(),
	tobacco_ad_exposure: z.string().nullish(),
	sex: z.string().nullish(),
	race_or_ethnicity: z.string().nullish(),
	sexual_orientation: z.string().nullish(),
	educational_attainment: z.string().nullish(),
	subjective_income_adequacy: z.string().nullish(),
	relative_addiction_menthol: z.string().nullish(),
	nicotine_causes: z.string().nullish(),
	couse_combustibles: z.string().nullish(),
	couse_noncombust: z.string().nullish(),
	quit_attempts: z.string().nullish(),
	switch_vape: z.string().nullish(),
	switch_smokeless: z.string().nullish(),
	predicted_class_membership: z.string().nullish(),
});
const MentholSurveyTobaccoAdExposure = z.looseObject({
	retail: z.string().nullish(),
	billboards: z.string().nullish(),
	newspapers_magazines: z.string().nullish(),
	radio: z.string().nullish(),
	television: z.string().nullish(),
	events: z.string().nullish(),
	nightlife: z.string().nullish(),
	websites: z.string().nullish(),
	social_media: z.string().nullish(),
});
const MentholSurveyCurrentUse = z.looseObject({
	vape: z.string().nullish(),
	cigarillos: z.string().nullish(),
	cigars: z.string().nullish(),
	smokeless: z.string().nullish(),
	pouches: z.string().nullish(),
});
const MentholSurveyQuitMethod = z.looseObject({
	nicotine_replacement: z.string().nullish(),
	counseling: z.string().nullish(),
	other_tobacco: z.string().nullish(),
	telephone_or_web: z.string().nullish(),
});
export const MentholSurvey = z.looseObject({
	switching_intent_vaping: MentholSurveySwitchingIntentVaping.nullish(),
	future_quit_method: MentholSurveyFutureQuitMethod.nullish(),
	quit_barrier: MentholSurveyQuitBarrier.nullish(),
	age_group: z.string().nullish(),
	relative_risk: MentholSurveyRelativeRisk.nullish(),
	relative_addiction_menthol: z.string().nullish(),
	quit_ever: z.string().nullish(),
	nicotine_causes: z.string().nullish(),
	analytic_variables: MentholSurveyAnalyticVariables.nullish(),
	tobacco_ad_exposure: MentholSurveyTobaccoAdExposure.nullish(),
	quit_intention: z.string().nullish(),
	record: z.string().nullish(),
	current_use: MentholSurveyCurrentUse.nullish(),
	switching_intent_smokeless: MentholSurveySwitchingIntentVaping.nullish(),
	reason_vape: z.string().nullish(),
	quit_method: MentholSurveyQuitMethod.nullish(),
	times_quit: z.string().nullish(),
	reason_smokeless: z.string().nullish(),
});
const SmokefreeTrafficTrafficReferralGroup = z.looseObject({
	the_real_cost_campaign: z.string().nullish(),
	direct_traffic: z.string().nullish(),
	organic_traffic: z.string().nullish(),
	the_real_cost_campaign_denominator: z.string().nullish(),
	direct_traffic_denominator: z.string().nullish(),
	organic_traffic_denominator: z.string().nullish(),
});
export const SmokefreeTraffic = z.looseObject({
	variable_definition: z.string().nullish(),
	metric: z.string().nullish(),
	variable: z.string().nullish(),
	traffic_referral_group: SmokefreeTrafficTrafficReferralGroup.nullish(),
});
const CovidMirnaMirnas = z.looseObject({
	name: z.string().nullish(),
	raw_value: z.number().nullish(),
	processed_value: z.number().nullish(),
});
const CovidMirnaPlantGeneControls = z.looseObject({
	name: z.string().nullish(),
	raw_value: z.number().nullish(),
});
export const CovidMirna = z.looseObject({
	severity: z.string().nullish(),
	mirnas: CovidMirnaMirnas.array().nullish(),
	sample_id: z.string().nullish(),
	sex: z.string().nullish(),
	positive_control: z.number().nullish(),
	qc_control: z.string().nullish(),
	housekeeping_gene_controls: CovidMirnaMirnas.array().nullish(),
	plant_gene_controls: CovidMirnaPlantGeneControls.array().nullish(),
	age: z.number().nullish(),
});
const meta = z
	.looseObject({
		last_updated: z.string().nullish(),
		results: z
			.looseObject({ skip: z.number(), limit: z.number(), total: z.number() })
			.nullish(),
	})
	.nullish();
export const search_after = z.string().nullable();
const note = z.string().optional();
export const records = <T extends z.ZodType>(record: T) =>
	z.looseObject({ meta, results: record.array(), search_after, note });
export const counts = z.looseObject({
	meta,
	results: z
		.looseObject({
			term: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			time: z.string().nullish(),
			count: z.number(),
		})
		.array(),
	search_after,
	note,
});
