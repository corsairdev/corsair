// Generated with endpoints/operation-types.ts from Checkr's OpenAPI spec:
// one entry per operation in checkr-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { checkrSchemaEntry } from './openapi-schema';
import { createCheckrOperation as op } from './operations';

export const checkrEndpointsNested = {
	account: {
		create: op('account.create'),
		get: op('account.get'),
	},
	adverseActions: {
		cancel: op('adverseActions.cancel'),
		create: op('adverseActions.create'),
		get: op('adverseActions.get'),
		listForReport: op('adverseActions.listForReport'),
	},
	candidateStories: {
		create: op('candidateStories.create'),
		delete: op('candidateStories.delete'),
		get: op('candidateStories.get'),
	},
	candidates: {
		create: op('candidates.create'),
		createPostalAddress: op('candidates.createPostalAddress'),
		get: op('candidates.get'),
		getSsn: op('candidates.getSsn'),
		list: op('candidates.list'),
		listPostalAddresses: op('candidates.listPostalAddresses'),
		requestPiiRemoval: op('candidates.requestPiiRemoval'),
		update: op('candidates.update'),
	},
	continuousChecks: {
		cancel: op('continuousChecks.cancel'),
		create: op('continuousChecks.create'),
		get: op('continuousChecks.get'),
		list: op('continuousChecks.list'),
		update: op('continuousChecks.update'),
	},
	counties: {
		list: op('counties.list'),
	},
	documents: {
		get: op('documents.get'),
		listForCandidate: op('documents.listForCandidate'),
		upload: op('documents.upload'),
	},
	driverLicenses: {
		create: op('driverLicenses.create'),
		delete: op('driverLicenses.delete'),
		get: op('driverLicenses.get'),
		list: op('driverLicenses.list'),
		update: op('driverLicenses.update'),
	},
	employers: {
		create: op('employers.create'),
		delete: op('employers.delete'),
		get: op('employers.get'),
		list: op('employers.list'),
	},
	formsI9: {
		create: op('formsI9.create'),
		get: op('formsI9.get'),
		getPdf: op('formsI9.getPdf'),
		list: op('formsI9.list'),
	},
	geos: {
		create: op('geos.create'),
		delete: op('geos.delete'),
		get: op('geos.get'),
		list: op('geos.list'),
		update: op('geos.update'),
	},
	hierarchy: {
		addNodes: op('hierarchy.addNodes'),
		get: op('hierarchy.get'),
		getStatus: op('hierarchy.getStatus'),
		replace: op('hierarchy.replace'),
	},
	invitations: {
		cancel: op('invitations.cancel'),
		create: op('invitations.create'),
		get: op('invitations.get'),
		list: op('invitations.list'),
	},
	nodes: {
		delete: op('nodes.delete'),
		get: op('nodes.get'),
		list: op('nodes.list'),
		update: op('nodes.update'),
	},
	packages: {
		delete: op('packages.delete'),
		get: op('packages.get'),
		list: op('packages.list'),
	},
	professionalLicenses: {
		create: op('professionalLicenses.create'),
		delete: op('professionalLicenses.delete'),
		list: op('professionalLicenses.list'),
	},
	programs: {
		get: op('programs.get'),
		list: op('programs.list'),
	},
	reports: {
		addTag: op('reports.addTag'),
		applyReviewAction: op('reports.applyReviewAction'),
		complete: op('reports.complete'),
		create: op('reports.create'),
		get: op('reports.get'),
		getEta: op('reports.getEta'),
		getProgressiveStatus: op('reports.getProgressiveStatus'),
		listAddresses: op('reports.listAddresses'),
		listAdverseItems: op('reports.listAdverseItems'),
		listAssessments: op('reports.listAssessments'),
		listTags: op('reports.listTags'),
		listVerifications: op('reports.listVerifications'),
		removeTag: op('reports.removeTag'),
		replaceTags: op('reports.replaceTags'),
		update: op('reports.update'),
	},
	schools: {
		create: op('schools.create'),
		delete: op('schools.delete'),
		get: op('schools.get'),
		list: op('schools.list'),
	},
	screenings: {
		getCountyCriminalSearch: op('screenings.getCountyCriminalSearch'),
		getDrugAlcoholClearinghouseSearch: op(
			'screenings.getDrugAlcoholClearinghouseSearch',
		),
		getEducationVerification: op('screenings.getEducationVerification'),
		getEmploymentVerification: op('screenings.getEmploymentVerification'),
		getFacisSearch: op('screenings.getFacisSearch'),
		getFederalCivilSearch: op('screenings.getFederalCivilSearch'),
		getFederalCriminalSearch: op('screenings.getFederalCriminalSearch'),
		getFederalDistrictCivilSearch: op(
			'screenings.getFederalDistrictCivilSearch',
		),
		getFederalDistrictCriminalSearch: op(
			'screenings.getFederalDistrictCriminalSearch',
		),
		getFmcsaPreEmploymentScreeningProgramSearch: op(
			'screenings.getFmcsaPreEmploymentScreeningProgramSearch',
		),
		getGlobalWatchlistSearch: op('screenings.getGlobalWatchlistSearch'),
		getIdentityDataEvaluation: op('screenings.getIdentityDataEvaluation'),
		getInternationalAdverseMediaSearch: op(
			'screenings.getInternationalAdverseMediaSearch',
		),
		getInternationalCriminalSearch: op(
			'screenings.getInternationalCriminalSearch',
		),
		getInternationalEducationVerification: op(
			'screenings.getInternationalEducationVerification',
		),
		getInternationalEmploymentVerification: op(
			'screenings.getInternationalEmploymentVerification',
		),
		getInternationalGlobalWatchlistSearch: op(
			'screenings.getInternationalGlobalWatchlistSearch',
		),
		getInternationalIdentityDocumentValidation: op(
			'screenings.getInternationalIdentityDocumentValidation',
		),
		getInternationalMotorVehicleReport: op(
			'screenings.getInternationalMotorVehicleReport',
		),
		getMotorVehicleReport: op('screenings.getMotorVehicleReport'),
		getNationalCriminalSearch: op('screenings.getNationalCriminalSearch'),
		getPersonalReferenceVerification: op(
			'screenings.getPersonalReferenceVerification',
		),
		getProfessionalLicenseVerification: op(
			'screenings.getProfessionalLicenseVerification',
		),
		getProfessionalReferenceVerification: op(
			'screenings.getProfessionalReferenceVerification',
		),
		getSexOffenderSearch: op('screenings.getSexOffenderSearch'),
		getSocialMediaScreening: op('screenings.getSocialMediaScreening'),
		getSsnTrace: op('screenings.getSsnTrace'),
		getStateCriminalSearch: op('screenings.getStateCriminalSearch'),
	},
	subscriptions: {
		cancel: op('subscriptions.cancel'),
		create: op('subscriptions.create'),
		get: op('subscriptions.get'),
		list: op('subscriptions.list'),
		update: op('subscriptions.update'),
	},
	users: {
		list: op('users.list'),
	},
	verifications: {
		get: op('verifications.get'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
	},
	worksites: {
		list: op('worksites.list'),
	},
} as const;

export const checkrEndpointSchemas = {
	'account.create': checkrSchemaEntry('account.create'),
	'account.get': checkrSchemaEntry('account.get'),
	'adverseActions.cancel': checkrSchemaEntry('adverseActions.cancel'),
	'adverseActions.create': checkrSchemaEntry('adverseActions.create'),
	'adverseActions.get': checkrSchemaEntry('adverseActions.get'),
	'adverseActions.listForReport': checkrSchemaEntry(
		'adverseActions.listForReport',
	),
	'candidateStories.create': checkrSchemaEntry('candidateStories.create'),
	'candidateStories.delete': checkrSchemaEntry('candidateStories.delete'),
	'candidateStories.get': checkrSchemaEntry('candidateStories.get'),
	'candidates.create': checkrSchemaEntry('candidates.create'),
	'candidates.createPostalAddress': checkrSchemaEntry(
		'candidates.createPostalAddress',
	),
	'candidates.get': checkrSchemaEntry('candidates.get'),
	'candidates.getSsn': checkrSchemaEntry('candidates.getSsn'),
	'candidates.list': checkrSchemaEntry('candidates.list'),
	'candidates.listPostalAddresses': checkrSchemaEntry(
		'candidates.listPostalAddresses',
	),
	'candidates.requestPiiRemoval': checkrSchemaEntry(
		'candidates.requestPiiRemoval',
	),
	'candidates.update': checkrSchemaEntry('candidates.update'),
	'continuousChecks.cancel': checkrSchemaEntry('continuousChecks.cancel'),
	'continuousChecks.create': checkrSchemaEntry('continuousChecks.create'),
	'continuousChecks.get': checkrSchemaEntry('continuousChecks.get'),
	'continuousChecks.list': checkrSchemaEntry('continuousChecks.list'),
	'continuousChecks.update': checkrSchemaEntry('continuousChecks.update'),
	'counties.list': checkrSchemaEntry('counties.list'),
	'documents.get': checkrSchemaEntry('documents.get'),
	'documents.listForCandidate': checkrSchemaEntry('documents.listForCandidate'),
	'documents.upload': checkrSchemaEntry('documents.upload'),
	'driverLicenses.create': checkrSchemaEntry('driverLicenses.create'),
	'driverLicenses.delete': checkrSchemaEntry('driverLicenses.delete'),
	'driverLicenses.get': checkrSchemaEntry('driverLicenses.get'),
	'driverLicenses.list': checkrSchemaEntry('driverLicenses.list'),
	'driverLicenses.update': checkrSchemaEntry('driverLicenses.update'),
	'employers.create': checkrSchemaEntry('employers.create'),
	'employers.delete': checkrSchemaEntry('employers.delete'),
	'employers.get': checkrSchemaEntry('employers.get'),
	'employers.list': checkrSchemaEntry('employers.list'),
	'formsI9.create': checkrSchemaEntry('formsI9.create'),
	'formsI9.get': checkrSchemaEntry('formsI9.get'),
	'formsI9.getPdf': checkrSchemaEntry('formsI9.getPdf'),
	'formsI9.list': checkrSchemaEntry('formsI9.list'),
	'geos.create': checkrSchemaEntry('geos.create'),
	'geos.delete': checkrSchemaEntry('geos.delete'),
	'geos.get': checkrSchemaEntry('geos.get'),
	'geos.list': checkrSchemaEntry('geos.list'),
	'geos.update': checkrSchemaEntry('geos.update'),
	'hierarchy.addNodes': checkrSchemaEntry('hierarchy.addNodes'),
	'hierarchy.get': checkrSchemaEntry('hierarchy.get'),
	'hierarchy.getStatus': checkrSchemaEntry('hierarchy.getStatus'),
	'hierarchy.replace': checkrSchemaEntry('hierarchy.replace'),
	'invitations.cancel': checkrSchemaEntry('invitations.cancel'),
	'invitations.create': checkrSchemaEntry('invitations.create'),
	'invitations.get': checkrSchemaEntry('invitations.get'),
	'invitations.list': checkrSchemaEntry('invitations.list'),
	'nodes.delete': checkrSchemaEntry('nodes.delete'),
	'nodes.get': checkrSchemaEntry('nodes.get'),
	'nodes.list': checkrSchemaEntry('nodes.list'),
	'nodes.update': checkrSchemaEntry('nodes.update'),
	'packages.delete': checkrSchemaEntry('packages.delete'),
	'packages.get': checkrSchemaEntry('packages.get'),
	'packages.list': checkrSchemaEntry('packages.list'),
	'professionalLicenses.create': checkrSchemaEntry(
		'professionalLicenses.create',
	),
	'professionalLicenses.delete': checkrSchemaEntry(
		'professionalLicenses.delete',
	),
	'professionalLicenses.list': checkrSchemaEntry('professionalLicenses.list'),
	'programs.get': checkrSchemaEntry('programs.get'),
	'programs.list': checkrSchemaEntry('programs.list'),
	'reports.addTag': checkrSchemaEntry('reports.addTag'),
	'reports.applyReviewAction': checkrSchemaEntry('reports.applyReviewAction'),
	'reports.complete': checkrSchemaEntry('reports.complete'),
	'reports.create': checkrSchemaEntry('reports.create'),
	'reports.get': checkrSchemaEntry('reports.get'),
	'reports.getEta': checkrSchemaEntry('reports.getEta'),
	'reports.getProgressiveStatus': checkrSchemaEntry(
		'reports.getProgressiveStatus',
	),
	'reports.listAddresses': checkrSchemaEntry('reports.listAddresses'),
	'reports.listAdverseItems': checkrSchemaEntry('reports.listAdverseItems'),
	'reports.listAssessments': checkrSchemaEntry('reports.listAssessments'),
	'reports.listTags': checkrSchemaEntry('reports.listTags'),
	'reports.listVerifications': checkrSchemaEntry('reports.listVerifications'),
	'reports.removeTag': checkrSchemaEntry('reports.removeTag'),
	'reports.replaceTags': checkrSchemaEntry('reports.replaceTags'),
	'reports.update': checkrSchemaEntry('reports.update'),
	'schools.create': checkrSchemaEntry('schools.create'),
	'schools.delete': checkrSchemaEntry('schools.delete'),
	'schools.get': checkrSchemaEntry('schools.get'),
	'schools.list': checkrSchemaEntry('schools.list'),
	'screenings.getCountyCriminalSearch': checkrSchemaEntry(
		'screenings.getCountyCriminalSearch',
	),
	'screenings.getDrugAlcoholClearinghouseSearch': checkrSchemaEntry(
		'screenings.getDrugAlcoholClearinghouseSearch',
	),
	'screenings.getEducationVerification': checkrSchemaEntry(
		'screenings.getEducationVerification',
	),
	'screenings.getEmploymentVerification': checkrSchemaEntry(
		'screenings.getEmploymentVerification',
	),
	'screenings.getFacisSearch': checkrSchemaEntry('screenings.getFacisSearch'),
	'screenings.getFederalCivilSearch': checkrSchemaEntry(
		'screenings.getFederalCivilSearch',
	),
	'screenings.getFederalCriminalSearch': checkrSchemaEntry(
		'screenings.getFederalCriminalSearch',
	),
	'screenings.getFederalDistrictCivilSearch': checkrSchemaEntry(
		'screenings.getFederalDistrictCivilSearch',
	),
	'screenings.getFederalDistrictCriminalSearch': checkrSchemaEntry(
		'screenings.getFederalDistrictCriminalSearch',
	),
	'screenings.getFmcsaPreEmploymentScreeningProgramSearch': checkrSchemaEntry(
		'screenings.getFmcsaPreEmploymentScreeningProgramSearch',
	),
	'screenings.getGlobalWatchlistSearch': checkrSchemaEntry(
		'screenings.getGlobalWatchlistSearch',
	),
	'screenings.getIdentityDataEvaluation': checkrSchemaEntry(
		'screenings.getIdentityDataEvaluation',
	),
	'screenings.getInternationalAdverseMediaSearch': checkrSchemaEntry(
		'screenings.getInternationalAdverseMediaSearch',
	),
	'screenings.getInternationalCriminalSearch': checkrSchemaEntry(
		'screenings.getInternationalCriminalSearch',
	),
	'screenings.getInternationalEducationVerification': checkrSchemaEntry(
		'screenings.getInternationalEducationVerification',
	),
	'screenings.getInternationalEmploymentVerification': checkrSchemaEntry(
		'screenings.getInternationalEmploymentVerification',
	),
	'screenings.getInternationalGlobalWatchlistSearch': checkrSchemaEntry(
		'screenings.getInternationalGlobalWatchlistSearch',
	),
	'screenings.getInternationalIdentityDocumentValidation': checkrSchemaEntry(
		'screenings.getInternationalIdentityDocumentValidation',
	),
	'screenings.getInternationalMotorVehicleReport': checkrSchemaEntry(
		'screenings.getInternationalMotorVehicleReport',
	),
	'screenings.getMotorVehicleReport': checkrSchemaEntry(
		'screenings.getMotorVehicleReport',
	),
	'screenings.getNationalCriminalSearch': checkrSchemaEntry(
		'screenings.getNationalCriminalSearch',
	),
	'screenings.getPersonalReferenceVerification': checkrSchemaEntry(
		'screenings.getPersonalReferenceVerification',
	),
	'screenings.getProfessionalLicenseVerification': checkrSchemaEntry(
		'screenings.getProfessionalLicenseVerification',
	),
	'screenings.getProfessionalReferenceVerification': checkrSchemaEntry(
		'screenings.getProfessionalReferenceVerification',
	),
	'screenings.getSexOffenderSearch': checkrSchemaEntry(
		'screenings.getSexOffenderSearch',
	),
	'screenings.getSocialMediaScreening': checkrSchemaEntry(
		'screenings.getSocialMediaScreening',
	),
	'screenings.getSsnTrace': checkrSchemaEntry('screenings.getSsnTrace'),
	'screenings.getStateCriminalSearch': checkrSchemaEntry(
		'screenings.getStateCriminalSearch',
	),
	'subscriptions.cancel': checkrSchemaEntry('subscriptions.cancel'),
	'subscriptions.create': checkrSchemaEntry('subscriptions.create'),
	'subscriptions.get': checkrSchemaEntry('subscriptions.get'),
	'subscriptions.list': checkrSchemaEntry('subscriptions.list'),
	'subscriptions.update': checkrSchemaEntry('subscriptions.update'),
	'users.list': checkrSchemaEntry('users.list'),
	'verifications.get': checkrSchemaEntry('verifications.get'),
	'webhooks.create': checkrSchemaEntry('webhooks.create'),
	'webhooks.delete': checkrSchemaEntry('webhooks.delete'),
	'webhooks.get': checkrSchemaEntry('webhooks.get'),
	'webhooks.list': checkrSchemaEntry('webhooks.list'),
	'worksites.list': checkrSchemaEntry('worksites.list'),
} satisfies RequiredPluginEndpointSchemas<typeof checkrEndpointsNested>;

export const checkrEndpointMeta = {
	'account.create': {
		riskLevel: 'destructive',
		description:
			"Create a new Account. Creates a customer Account associated with your Partner Application (docs.checkr.com/partners/introduction). Only Checkr Partners are authorized to use this endpoint. The oauth_authorize parameter allows you to determine how your customer authorizes your application to connect to Checkr and order reports. * By default, this parameter is set to `false`, which requires your customers to provide explicit authorization to your application to create candidates, invitations, and reports in Checkr on your customer’s behalf. * If set to `true`, Checkr returns the authorization code in the account response. You may then use that access code in the oauth/token call to get an authorized token you can use to create reports/candidates in the customer's Checkr account. Needs approval: it creates a new Checkr account under the partner.",
	},
	'account.get': {
		riskLevel: 'read',
		description:
			'Retrieve authenticated account details. Returns Account details for the authenticated account.',
	},
	'adverseActions.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancel an existing Adverse Action. Cancels an existing Adverse Action.',
	},
	'adverseActions.create': {
		riskLevel: 'destructive',
		description:
			'Create a new Adverse Action. Creates a new Adverse Action. Note: Report must be in a `consider` status and cannot have any existing Adverse Actions that have not been canceled. Needs approval: it starts an adverse action: Checkr sends the candidate a pre-adverse action notice under the FCRA.',
	},
	'adverseActions.get': {
		riskLevel: 'read',
		description:
			'Retrieve an existing Adverse Action. Returns an existing Adverse Action with the input ID.',
	},
	'adverseActions.listForReport': {
		riskLevel: 'read',
		description:
			'List Adverse Actions for a Report. Returns a list of Adverse Actions associated with the specified Report.',
	},
	'candidateStories.create': {
		riskLevel: 'destructive',
		description:
			"Create a new Candidate Story for the input `report_id`. Needs approval: it adds the candidate's statement to the report's adjudication.",
	},
	'candidateStories.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a Candidate Story. Deletes the existing Candidate Story corresponding to the input ID.',
	},
	'candidateStories.get': {
		riskLevel: 'read',
		description:
			'Retrieve a Candidate Story. Returns the existing Candidate Story corresponding to the input ID.',
	},
	'candidates.create': {
		riskLevel: 'write',
		description:
			"Create a new Candidate. Creates a new Candidate resource. Required attributes The Candidate resource’s required attributes vary depending on its intended use. If this resource is to be used in conjunction with the Invitations API (in which the invitation apply form collects the Candidate's personal information), the only strictly required Candidate attribute is `email`. If this resource is to be used to generate any other report type, other personal information is also required.",
	},
	'candidates.createPostalAddress': {
		riskLevel: 'write',
		description:
			'Create a new Postal Address. Creates a new Postal Address for a given candidate.',
	},
	'candidates.get': {
		riskLevel: 'read',
		description:
			'Retrieve an existing Candidate. Retrieves an existing Candidate.',
	},
	'candidates.getSsn': {
		riskLevel: 'destructive',
		description:
			"Get a candidate's encrypted SSN. Returns an encrypted SSN for the input `candidate_id`. Needs approval: its answer carries the candidate's Social Security Number (encrypted).",
	},
	'candidates.list': {
		riskLevel: 'read',
		description:
			'List existing Candidates. Lists existing Candidates with the input parameters. Note: This call will not return candidates with non-US `work_locations`. Use GET /candidates/{id} (docs.checkr.com/apis/openapi/candidates/getcandidate) to retrieve candidates outside the US.',
	},
	'candidates.listPostalAddresses': {
		riskLevel: 'read',
		description:
			"Get the Candidate's Postal Addresses. Returns the Postal Address of a given candidate.",
	},
	'candidates.requestPiiRemoval': {
		riskLevel: 'destructive',
		description:
			'Request PII removal for a Candidate. Requests the removal of PII from an existing Candidate Requesting the removal of PII from a candidate who has already had PII removed will result in an error.',
	},
	'candidates.update': {
		riskLevel: 'write',
		description:
			'Update an existing Candidate. Updates an existing Candidate. Attempts to update a field that cannot be updated will return a 400 error stating "... cannot be updated”. For example, attempting to update an SSN will return 400 stating "Candidate SSN can not be updated because it has reports”. Updating `geo_ids` will replace all existing Geos. To keep existing geos, include their IDs in the update request. `geo_ids` cannot be updated if the candidate\'s work location is outside the US. Only fields with `null` values can be updated after a Report has been ordered for a Candidate with the exception of the following fields: - email - phone - previous_driver_license_number - previous_driver_license_state - copy_requested - custom_id - geo_ids Updating metadata with an empty value (null or empty object) will delete existing metadata. Individual keys may also be set and unset.',
	},
	'continuousChecks.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancel an existing Continuous Check. Cancels an existing Continuous Check.',
	},
	'continuousChecks.create': {
		riskLevel: 'destructive',
		description:
			'Create a new Continuous Check. Creates a new Continuous Check resource. Needs approval: it starts continuous monitoring of the candidate, billed by Checkr.',
	},
	'continuousChecks.get': {
		riskLevel: 'read',
		description:
			'Retrieve an existing Continuous Check. Returns an existing Continuous Check with the input ID.',
	},
	'continuousChecks.list': {
		riskLevel: 'read',
		description:
			'List existing Continuous Checks. Returns a list of existing Continuous Checks.',
	},
	'continuousChecks.update': {
		riskLevel: 'destructive',
		description:
			'Update an existing Continuous Check. Updates the node and/or work locations of an existing Continuous Check. Needs approval: it changes continuous monitoring of the candidate.',
	},
	'counties.list': {
		riskLevel: 'read',
		description:
			'Get Counties by State(s). Returns a list of all counties for the input state(s). If no state is provided with the query, returns a list of all counties in the United States.',
	},
	'documents.get': {
		riskLevel: 'destructive',
		description:
			"Retrieve a Document. Returns an existing Document with the input ID. Report Document IDs can be retrieved from the Retrieve an existing Report (docs.checkr.com/apis/openapi/reports/getreport) endpoint. Candidate Document IDs can be retrieved using the List a Candidate's Documents (docs.checkr.com/apis/openapi/documents/getcandidatedocuments) endpoint. Needs approval: its answer carries a download link, valid for 15 minutes, to a candidate document such as an SSN card or driver license.",
	},
	'documents.listForCandidate': {
		riskLevel: 'destructive',
		description:
			"List a Candidate's Documents. Returns an array of candidate-provided Documents for the input `candidate_id`. Needs approval: each document carries a download link, valid for 15 minutes, to a candidate document such as an SSN card or driver license.",
	},
	'documents.upload': {
		riskLevel: 'destructive',
		description:
			'Upload a new Candidate Document. Uploads a new Candidate Document. For a consent PDF, upload with `type` `consent`, save the `id` from the response, and pass it in `consent_document_ids` on Create a new Report (docs.checkr.com/apis/openapi/reports/createreport). Uploading the file does not attach it to the report. Needs approval: it uploads a candidate document (an ID, a consent form) Checkr uses in screening.',
	},
	'driverLicenses.create': {
		riskLevel: 'write',
		description:
			"Create a new Driver License. Creates a new Driver License for a given candidate. If a `current` driver license is created for a candidate with an existing driver license marked `current`, the existing license will be updated to reflect that it is no longer `current`. If a `candidate_driver_license` exists with the `state` and `number` passed in with the POST request, a new license will not be created. The `current` and `issued_date` values of the existing license will be updated with on the parameters passed. Note: When a new driver license is created, Checkr will attempt to apply the new license information to resolve any existing exceptions for the candidate's most recent MVR screening if the screening has not yet produced reportable results.",
	},
	'driverLicenses.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an existing Driver License. Deletes a specific driver license for a given candidate.',
	},
	'driverLicenses.get': {
		riskLevel: 'read',
		description:
			'Retrieve an existing Driver License. Returns a specific driver license for a given candidate.',
	},
	'driverLicenses.list': {
		riskLevel: 'read',
		description:
			'List existing Driver Licenses. Returns a list of existing Driver Licenses for the input Candidate ID.',
	},
	'driverLicenses.update': {
		riskLevel: 'write',
		description:
			'Update an existing Driver License. Updates an existing Driver License for a given candidate. Note: Updating an existing license to `current: true` will set any existing `current` license to `current: false`.',
	},
	'employers.create': {
		riskLevel: 'write',
		description:
			'Create a new Employer. Creates a new Employer resource. If the country is not US, the following parameters will be required in addition to those marked as required in the table below: - salary - address: - street - country - zipcode - manager: - name - title Validation for `start_date` and `end_date` is performed to ensure logical dates are provided. `end_date` must be after `start_date`, and both dates must be after 1900-01-01.',
	},
	'employers.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an existing Employer. Deletes an existing Employer with the input `id`.',
	},
	'employers.get': {
		riskLevel: 'read',
		description:
			'Retrieve an existing Employer. Returns an existing Employer with the input `candidate_id` or `employer_id`.',
	},
	'employers.list': {
		riskLevel: 'read',
		description:
			'List existing Employers. Returns a list of existing Employers for the input `candidate_id`.',
	},
	'formsI9.create': {
		riskLevel: 'destructive',
		description:
			'Create a new Form I-9. Creates a new Form I-9 resource. This resource allows the creation of a single Form I-9 in each request. Needs approval: it creates a Form I-9 and invites the candidate to complete it.',
	},
	'formsI9.get': {
		riskLevel: 'read',
		description: 'Retrieve a Form I-9. Retrieves an existing Form I-9.',
	},
	'formsI9.getPdf': {
		riskLevel: 'destructive',
		description:
			"Retrieve Form I-9 PDF file. Retrieves a link to the completed Form I-9 PDF file associated with the Form I-9 ID. This endpoint returns a pre-signed URL, valid for 15 minutes. The PDF becomes available shortly after the Form I-9 is countersigned; before that, this endpoint returns `404`. Needs approval: the link opens the completed Form I-9, with the candidate's identity details.",
	},
	'formsI9.list': {
		riskLevel: 'read',
		description:
			'List existing Forms I-9. Retrieves all Forms I-9 for the authenticated Checkr account.',
	},
	'geos.create': {
		riskLevel: 'write',
		description:
			'Creates a new Geo resource. Note: Attempting to create a new Geo with the same name/state combination will result in an 409 error.',
	},
	'geos.delete': {
		riskLevel: 'destructive',
		description: 'Delete an existing Geo. Deletes an existing Geo.',
	},
	'geos.get': {
		riskLevel: 'read',
		description:
			'Retrieve an existing Geo. Returns an existing Geo with the input ID.',
	},
	'geos.list': {
		riskLevel: 'read',
		description:
			'List existing Geos. Returns a list of existing Geos with the input `name` or `state`.',
	},
	'geos.update': {
		riskLevel: 'write',
		description:
			'Update an existing Geo. Updates an existing Geo resource with the input `city`. `city` can only be added once.',
	},
	'hierarchy.addNodes': {
		riskLevel: 'destructive',
		description:
			'Add nodes to a hierarchy. Adds new nodes to an existing Account Hierarchy. This endpoint creates the nodes synchronously. Needs approval: it adds nodes to the account hierarchy that scopes access.',
	},
	'hierarchy.get': {
		riskLevel: 'read',
		description:
			'Retrieve Hierarchy (Deprecated). Note: This endpoint is _deprecated_ and will no longer be supported. Please use the new List existing Nodes (docs.checkr.com/apis/openapi/nodes/nodeslist) endpoint instead. Retrieves the current Hierarchy for the Account. Returns the account hierarchy in its entirety, or from a specific node to its children. The returned JSON object will include the Packages assigned to each node in the dashboard. This is useful for building UIs that truncate the list of Packages displayed to a requester, or display only the nodes that are relevant to the requester. Output is arranged hierarchically, with child nodes accessible through the parent node. Customers without large hierarchy mode enabled who do not specify pagination parameters will be returned the entire hierarchy.',
	},
	'hierarchy.getStatus': {
		riskLevel: 'read',
		description:
			'Retrieve Hierarchy update status. Returns the status of the latest Hierarchy ingestion request. This call requires no input, and is provided as a means to determine the progress of an asynchronous `POST /hierarchy` request.',
	},
	'hierarchy.replace': {
		riskLevel: 'destructive',
		description:
			'Create Hierarchy. Creates a new or replaces an existing Account Hierarchy. The Hierarchy endpoint performs ingestion asynchronously. Check the status of the ingestion by calling `GET /v1/hierarchy/status`. Once ingested, use the Checkr Dashboard to assign your nodes to Packages, PAMs, and Users. Needs approval: it replaces the account hierarchy that scopes who can order and see which checks.',
	},
	'invitations.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancel an existing Invitation. Cancels an existing Invitation.',
	},
	'invitations.create': {
		riskLevel: 'destructive',
		description:
			'Create a new Invitation. Creates a new Invitation resource. Needs approval: it emails the candidate an invitation to start a background check (billed when they complete it).',
	},
	'invitations.get': {
		riskLevel: 'read',
		description:
			'Retrieve an existing Invitation. Returns an existing Invitation with the input ID.',
	},
	'invitations.list': {
		riskLevel: 'read',
		description:
			'List existing Invitations. Returns a list of existing Invitations with the input `status` or `candidate_id`. * If no parameters are passed, returns all Invitations. * If `candidate_id` or `status` is passed, returns Invitations that match the input parameter. * If both `candidate_id` and `status` are passed, return Invitations that match both parameters. Returns 400 if the (optional) `status` parameter is not `pending`, `expired`, or `completed`. Note: This call will not return invitations with non-US `work_locations`. Use GET /invitations/{id} (docs.checkr.com/apis/openapi/invitations/getinvitation) to retrieve candidates outside the US.',
	},
	'nodes.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an existing node. Deletes an existing node by custom_id. Parent nodes and nodes assigned to continuous check subscriptions or legacy subscriptions cannot be deleted.',
	},
	'nodes.get': {
		riskLevel: 'read',
		description:
			'Retrieve an existing node. Returns an existing node by custom_id. * If `include=packages` is passed, the response will include a "packages" field. This will be an array of strings representing the slugs of the account Packages that are assigned (directly or indirectly) to the given Node. This field can be used to build UIs that truncate the list of Packages displayed to a requester, or to display only the nodes that are relevant to the requester. * If `include=packages` is not passed, no package information will be included in the response.',
	},
	'nodes.list': {
		riskLevel: 'read',
		description:
			'List existing Nodes. Returns a list of existing Nodes that make up the current Account Hierarchy. * If `include=packages` is passed, each Node object in the response will include a "packages" field. This will be an array of strings representing the slugs of the account Packages that are assigned (directly or indirectly) to the given Node. This field can be used to build UIs that truncate the list of Packages displayed to a requester, or to display only the nodes that are relevant to the requester. * If `include=packages` is not passed, no package information will be included in the response. This endpoint uses pagination; please see the corresponding reference page (docs.checkr.com/apis/reference#pagination) for details.',
	},
	'nodes.update': {
		riskLevel: 'destructive',
		description:
			'Update an existing node. Updates the name and tier on an existing node by custom_id. Needs approval: it changes a hierarchy node that scopes access.',
	},
	'packages.delete': {
		riskLevel: 'destructive',
		description: 'Delete an existing Package. Deletes an existing Package.',
	},
	'packages.get': {
		riskLevel: 'read',
		description:
			'Retrieve an existing Package. Returns an existing Package with the input ID.',
	},
	'packages.list': {
		riskLevel: 'read',
		description:
			'List existing Packages. Returns a list of all existing Packages.',
	},
	'professionalLicenses.create': {
		riskLevel: 'write',
		description:
			'Create a new Professional License. Creates a new Professional License for a given candidate. A maximum of two licenses may exist for each candidate. When a report is run with Professional License Verification (docs.checkr.com/apis/openapi/professional-license-verification), all candidate licenses existing at the time of report creation will be included for verification.',
	},
	'professionalLicenses.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an existing Professional License. Deletes an existing Professional License.',
	},
	'professionalLicenses.list': {
		riskLevel: 'read',
		description:
			'List existing Professional Licenses. Returns a list of existing Professional Licenses for the given Candidate ID.',
	},
	'programs.get': {
		riskLevel: 'read',
		description:
			'Retrieve an existing Program. Returns an existing Program with the input ID.',
	},
	'programs.list': {
		riskLevel: 'read',
		description:
			'List existing Programs. Returns a list of existing Programs with the input `name`.',
	},
	'reports.addTag': {
		riskLevel: 'write',
		description:
			'This request is used to add a tag to a Report. Note: The tag value passed to POST /v1/reports/{id}/tags will match the name field in the response.',
	},
	'reports.applyReviewAction': {
		riskLevel: 'destructive',
		description:
			'Apply a review action to a Report. Applies a review action decision to a paused Report. When a Report is paused awaiting a Review Action, use this endpoint to continue or skip remaining screenings. `continue` also runs screenings that were skipped on a finished Report, when that Report can still be continued. To inspect which checkpoint is waiting, use Retrieve progressive checkpoint status. `code` and `details` are stable. The wording of `error` can change. When `continue` is sent for a finished Report, more than one of `continuation_not_supported`, `report_disputed`, `adverse_action_in_progress`, `continuation_window_expired`, and `report_completed` can apply. `code` is the first that applies, in that order. `details` matches that code, so `expired_at` is included when the code is `continuation_window_expired`. The `error` message names every reason that applies, in the same order. Needs approval: it records an adjudication decision on the report.',
	},
	'reports.complete': {
		riskLevel: 'destructive',
		description:
			'Complete an existing Report. Cancels all pending or suspended screenings and completes the report. Use this endpoint to complete reports which include pending or suspended screenings. If a report is completed with pending or suspended screenings, the following events will be triggered: - The `status` for all in-progress screenings within the report will be updated to `canceled`. - A cancellation reason and the reason’s description will be added to each canceled screening. - Checkr will issue webhooks upon report completion. - If all screenings are canceled, a `report.canceled` webhook will be issued. - If at least one screening has a result before the report is completed, Checkr will issue two webhooks: first, `report.updated`, followed by `report.complete`. Needs approval: it completes the report, ending further screening.',
	},
	'reports.create': {
		riskLevel: 'destructive',
		description:
			'Create a new Report. Creates a new Report resource. Notes: - This resource does not support the creation of reports for packages with international screenings; use the `/invitations` API (docs.checkr.com/apis/openapi/invitations) for these orders. However, International MVR-only packages are supported via the `/reports` API. If required documentation is missing for the International MVR, Checkr will raise an exception to the candidate to provide it. - Employment Verifications, Education Verifications, and Credit Checks may not be initiated using the `/reports` API. Please use the `/invitations` API (docs.checkr.com/apis/openapi/invitations) to initiate the Checkr-Hosted Apply Flow (docs.checkr.com/#section/Getting-Started/Create-an-Invitation) when ordering background checks that include any of these screening types. Needs approval: it orders a background check, which Checkr bills and runs on the candidate.',
	},
	'reports.get': {
		riskLevel: 'read',
		description:
			'Retrieve an existing Report. Returns an existing Report with the input ID.',
	},
	'reports.getEta': {
		riskLevel: 'read',
		description:
			"Retrieve a Report's ETA. Returns an existing Report ETA for the input Report ID.",
	},
	'reports.getProgressiveStatus': {
		riskLevel: 'read',
		description:
			"Retrieve progressive checkpoint status. Returns checkpoint-level progress for an Enterprise Progressive Report: nested report identity and status, whether continuation is still eligible, when eligibility expires, and an ordered list of checkpoints. Each checkpoint has a `status`, a `display_name`, the products it runs, and a `user_review` object. That object's `status`, `decision`, and `paused_at` distinguish waiting on a review action, a customer-applied decision, auto-progress, and checkpoints with no gate. A continued report's checkpoints keep the positions they had before it was continued. `remaining_products` lists the products that have not completed while the report is paused or complete. Use this endpoint when polling after a `report.paused` webhook, or alongside Apply a review action to a Report.",
	},
	'reports.listAddresses': {
		riskLevel: 'read',
		description:
			'List existing Report addresses. This request is used to retrieve addresses for a given Report.',
	},
	'reports.listAdverseItems': {
		riskLevel: 'read',
		description:
			"List existing Adverse Items. Returns a list of existing Adverse Items with the input `report_id`. Note: Report must be in a `consider` status and cannot have any existing Adverse Actions that have not been canceled. Returns 400 if the Report's status is not Consider or the Report already has an active (non-cancelled) Adverse Action.",
	},
	'reports.listAssessments': {
		riskLevel: 'read',
		description:
			'List existing Assessments. Returns Assessments for an existing Report.',
	},
	'reports.listTags': {
		riskLevel: 'read',
		description:
			'Retrieve tags for a Report. Retrieves tags for the input Report.',
	},
	'reports.listVerifications': {
		riskLevel: 'read',
		description:
			'List existing Verifications. Returns a list of existing Verifications for the input `report_id`.',
	},
	'reports.removeTag': {
		riskLevel: 'destructive',
		description: 'This request is used to delete a tag from a Report.',
	},
	'reports.replaceTags': {
		riskLevel: 'write',
		description:
			'Update tags for a Report. This request is used to define all tags for a Report.',
	},
	'reports.update': {
		riskLevel: 'destructive',
		description:
			"Update an existing Report. Updates the `package` or `adjudication` for an existing Report resource. Use this endpoint to update reports which include the candidate's Social Security Number. To update a Report which does not include an SSN, first use the update Candidate (docs.checkr.com/apis/openapi/candidates/updatecandidate) request to add the candidate’s SSN before updating the report. Either `package` or `adjudication` is required. Note: This endpoint may also be used to update international reports for candidates which do not include an SSN. Note: The Package of a Report cannot be updated if it has an Adverse Action with the status: `complete` or `dispute`. To proceed, cancel the Adverse Action or create a new Report. Needs approval: it changes the report (adjudication, ETA or package).",
	},
	'schools.create': {
		riskLevel: 'write',
		description:
			'Create a new School. Creates a new School resource. Validation for `start_date` and `end_date` is performed to ensure logical dates are provided. `end_date` must be after `start_date`, and both dates must be after 1900-01-01. If the country is not US, the following parameters are required in addition to those marked as required below: - year_awarded - phone - minor - start_date - end_date - current - address - street - city - zipcode - state - country.',
	},
	'schools.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an existing School. Deletes an existing School with the input `school_id`.',
	},
	'schools.get': {
		riskLevel: 'read',
		description:
			'Retrieve an existing School. Returns an existing School with the input `school_id`.',
	},
	'schools.list': {
		riskLevel: 'read',
		description:
			'List existing Schools. Returns a list of existing Schools for the input `candidate_id`.',
	},
	'screenings.getCountyCriminalSearch': {
		riskLevel: 'read',
		description:
			'Retrieve an existing County Criminal Search. Returns an existing County Criminal Search with the input ID.',
	},
	'screenings.getDrugAlcoholClearinghouseSearch': {
		riskLevel: 'read',
		description:
			'Retrieve an existing Drug & Alcohol Clearinghouse Search. Returns an existing Drug & Alcohol Clearinghouse Search with the input ID.',
	},
	'screenings.getEducationVerification': {
		riskLevel: 'read',
		description:
			'Retrieve an existing Education Verification. Returns an existing Education Verification with the input ID.',
	},
	'screenings.getEmploymentVerification': {
		riskLevel: 'read',
		description:
			'Retrieve an existing Employment Verification. Returns an existing Employment Verification with the input ID.',
	},
	'screenings.getFacisSearch': {
		riskLevel: 'read',
		description:
			'Retrieve an existing FACIS Search. Returns an existing FACIS Search with the input ID.',
	},
	'screenings.getFederalCivilSearch': {
		riskLevel: 'read',
		description:
			'Retrieve an existing Federal Civil Search. Returns an existing Federal Civil Search with the input ID.',
	},
	'screenings.getFederalCriminalSearch': {
		riskLevel: 'read',
		description:
			'Retrieve an existing Federal Criminal Search. Returns an existing Federal Criminal Search with the input ID.',
	},
	'screenings.getFederalDistrictCivilSearch': {
		riskLevel: 'read',
		description:
			'Retrieve an existing Federal District Civil Search. Returns an existing Federal District Civil Search with the input ID.',
	},
	'screenings.getFederalDistrictCriminalSearch': {
		riskLevel: 'read',
		description:
			'Retrieve an existing Federal District Criminal Search. Returns an existing Federal District Criminal Search with the input ID.',
	},
	'screenings.getFmcsaPreEmploymentScreeningProgramSearch': {
		riskLevel: 'read',
		description:
			'Retrieve an existing FMCSA Pre-Employment Screening Program Search. Returns an existing FMCSA Pre-Employment Screening Program Search with the input ID.',
	},
	'screenings.getGlobalWatchlistSearch': {
		riskLevel: 'read',
		description:
			'Retrieve an existing Global Watchlist Search. Returns an existing Global Watchlist Search with the input ID.',
	},
	'screenings.getIdentityDataEvaluation': {
		riskLevel: 'read',
		description:
			'Retrieve an existing identity data evaluation. Returns an existing identity data evaluation with the input ID.',
	},
	'screenings.getInternationalAdverseMediaSearch': {
		riskLevel: 'read',
		description:
			'Retrieve an existing International Adverse Media Search. Returns an existing International Adverse Media Search with the input ID.',
	},
	'screenings.getInternationalCriminalSearch': {
		riskLevel: 'read',
		description:
			'Retrieve an existing International Criminal Search. Returns an existing International Criminal Search with the input ID.',
	},
	'screenings.getInternationalEducationVerification': {
		riskLevel: 'read',
		description:
			'Retrieve an existing International Education Verificaiton. Returns an existing International Education Verificaiton with the input ID.',
	},
	'screenings.getInternationalEmploymentVerification': {
		riskLevel: 'read',
		description:
			'Retrieve an existing International Employment Verification. Returns an existing International Employment Verification with the input ID.',
	},
	'screenings.getInternationalGlobalWatchlistSearch': {
		riskLevel: 'read',
		description:
			'Retrieve an existing International Global Watchlist Search. Returns an existing International Global Watchlist Search with the input ID.',
	},
	'screenings.getInternationalIdentityDocumentValidation': {
		riskLevel: 'read',
		description:
			'Retrieve an existing International Identity Document Validation. Returns an existing International Identity Document Validation with the input ID.',
	},
	'screenings.getInternationalMotorVehicleReport': {
		riskLevel: 'read',
		description:
			'Retrieve an existing International Motor Vehicle Report. Returns an existing International Motor Vehicle Report with the input ID.',
	},
	'screenings.getMotorVehicleReport': {
		riskLevel: 'read',
		description:
			'Retrieve an existing Motor Vehicle Report. Returns an existing Motor Vehicle Report with the input ID. The response documented here is the multi-MVR format, returned when the `Accept: application/vnd.checkr.multimvr+json` header is set (recommended). Without the header the endpoint still works, but returns the legacy format where the license details are flattened onto the top-level object instead of nested under `license_reports`.',
	},
	'screenings.getNationalCriminalSearch': {
		riskLevel: 'read',
		description:
			'Retrieve an existing National Criminal Search. Returns an existing National Criminal Search with the input ID.',
	},
	'screenings.getPersonalReferenceVerification': {
		riskLevel: 'read',
		description:
			'Retrieve an existing Personal Reference Verification. Returns an existing Personal Reference Verification with the input ID.',
	},
	'screenings.getProfessionalLicenseVerification': {
		riskLevel: 'read',
		description:
			'Retrieve an existing Professional License Verification. Returns an existing Professional License Verification with the input ID.',
	},
	'screenings.getProfessionalReferenceVerification': {
		riskLevel: 'read',
		description:
			'Retrieve an existing Professional Reference Verification. Returns an existing Professional Reference Verification with the input ID.',
	},
	'screenings.getSexOffenderSearch': {
		riskLevel: 'read',
		description:
			'Retrieve an existing Sex Offender Registry Search. Returns an existing Sex Offender Registry Search with the input ID.',
	},
	'screenings.getSocialMediaScreening': {
		riskLevel: 'read',
		description:
			'Retrieve an existing Social Media Screening. Returns an existing Social Media Screening with the input ID.',
	},
	'screenings.getSsnTrace': {
		riskLevel: 'read',
		description:
			'Retrieve an existing SSN Trace. Returns an existing SSN Trace with the input ID.',
	},
	'screenings.getStateCriminalSearch': {
		riskLevel: 'read',
		description:
			'Retrieve an existing State Criminal Search. Returns an existing State Criminal Search with the input ID.',
	},
	'subscriptions.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancel an existing Subscription. Cancels an existing Subscription.',
	},
	'subscriptions.create': {
		riskLevel: 'destructive',
		description:
			'Create a new Subscription. Creates a new Subscription. Notes for International Customers: Subscriptions are generally not available for packages which include international screenings since they require specific consent forms before they are run. If your candidate is located outside the US, you may not create a Subscription for them. The exceptions are Global MVR screenings, Global MVRs are the only international screening capable of handling standalone consent collection. Needs approval: it orders recurring background checks on the candidate, billed each time.',
	},
	'subscriptions.get': {
		riskLevel: 'read',
		description:
			'Retrieve an existing Subscription. Retrieves an existing Subscription.',
	},
	'subscriptions.list': {
		riskLevel: 'read',
		description:
			'List existing Subscriptions. Lists existing Subscriptions with the input parameters.',
	},
	'subscriptions.update': {
		riskLevel: 'destructive',
		description:
			'Update a Subscription. Updates a Subscription. Specify only those parameters you wish to change. Needs approval: it changes when recurring background checks run and are billed.',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'List existing Users. Returns a list of all existing Users.',
	},
	'verifications.get': {
		riskLevel: 'read',
		description:
			'Retrieve a Verification. Returns an existing Verification with the input ID.',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description:
			'Create a new Webhook. Creates a new Webhook resource. An account can have a maximum of 2 webhooks. Any webhook URL that fails to accept with a 2XX status code at least one request over a period of 60 days will be removed automatically - e.g. webhooks failing for 100% of the requests during 60 or more days. Needs approval: it subscribes a URL to Checkr events about candidates and reports.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a Webhook. Deletes the existing Webhook corresponding to the input ID.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description:
			'Retrieve a Webhook. Returns the existing Webhook corresponding to the input ID.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description: 'List existing Webhooks. Returns a list of existing Webhooks.',
	},
	'worksites.list': {
		riskLevel: 'read',
		description:
			'List existing Worksites. Returns a list with all existing Worksites for the authenticated Checkr account. Worksites are read-only through the API: create and manage them from the Checkr Dashboard. Use the returned `id` as `worksite_id` when creating a Form I-9 (docs.checkr.com/apis/openapi/forms-i-9/createformi9).',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof checkrEndpointsNested>;
