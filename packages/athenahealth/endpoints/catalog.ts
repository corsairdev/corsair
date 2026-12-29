// Generated with endpoints/operation-types.ts from Athenahealth's OpenAPI spec:
// one entry per operation in athenahealth-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { athenahealthSchemaEntry } from './openapi-schema';
import { createAthenahealthOperation as op } from './operations';

export const athenahealthEndpointsNested = {
	appointmentNotes: {
		create: op('appointmentNotes.create'),
		delete: op('appointmentNotes.delete'),
		list: op('appointmentNotes.list'),
		update: op('appointmentNotes.update'),
	},
	appointmentTypes: {
		get: op('appointmentTypes.get'),
		list: op('appointmentTypes.list'),
		listCancellationReasons: op('appointmentTypes.listCancellationReasons'),
		listConfirmationStatuses: op('appointmentTypes.listConfirmationStatuses'),
		listExistingPatientReasons: op(
			'appointmentTypes.listExistingPatientReasons',
		),
		listNewPatientReasons: op('appointmentTypes.listNewPatientReasons'),
		listReasons: op('appointmentTypes.listReasons'),
	},
	appointments: {
		book: op('appointments.book'),
		cancel: op('appointments.cancel'),
		cancelCheckIn: op('appointments.cancelCheckIn'),
		checkIn: op('appointments.checkIn'),
		checkOut: op('appointments.checkOut'),
		createSlot: op('appointments.createSlot'),
		deleteOpen: op('appointments.deleteOpen'),
		get: op('appointments.get'),
		getCheckIn: op('appointments.getCheckIn'),
		getConfirmation: op('appointments.getConfirmation'),
		listBooked: op('appointments.listBooked'),
		listBookedByDepartment: op('appointments.listBookedByDepartment'),
		listBookedByIds: op('appointments.listBookedByIds'),
		listOpen: op('appointments.listOpen'),
		reschedule: op('appointments.reschedule'),
		setFrozen: op('appointments.setFrozen'),
		startCheckIn: op('appointments.startCheckIn'),
		updateBooked: op('appointments.updateBooked'),
		updateConfirmation: op('appointments.updateConfirmation'),
	},
	departments: {
		checkInRequired: op('departments.checkInRequired'),
		get: op('departments.get'),
		list: op('departments.list'),
	},
	patients: {
		get: op('patients.get'),
		list: op('patients.list'),
		listAppointments: op('patients.listAppointments'),
		listInsurance: op('patients.listInsurance'),
	},
	practice: {
		get: op('practice.get'),
		ping: op('practice.ping'),
	},
	providers: {
		get: op('providers.get'),
		getClinical: op('providers.getClinical'),
		getReferring: op('providers.getReferring'),
		list: op('providers.list'),
		listReferring: op('providers.listReferring'),
		listSpecialties: op('providers.listSpecialties'),
		listTypes: op('providers.listTypes'),
		searchClinical: op('providers.searchClinical'),
	},
	reference: {
		listCustomFields: op('reference.listCustomFields'),
		listIndustries: op('reference.listIndustries'),
		listLanguages: op('reference.listLanguages'),
		listOccupations: op('reference.listOccupations'),
		listPatientLocations: op('reference.listPatientLocations'),
		listReferralSources: op('reference.listReferralSources'),
		listStates: op('reference.listStates'),
		listTopInsurancePackages: op('reference.listTopInsurancePackages'),
	},
	subscriptions: {
		create: op('subscriptions.create'),
		delete: op('subscriptions.delete'),
		get: op('subscriptions.get'),
		list: op('subscriptions.list'),
		listTopics: op('subscriptions.listTopics'),
		update: op('subscriptions.update'),
	},
} as const;

export const athenahealthEndpointSchemas = {
	'appointmentNotes.create': athenahealthSchemaEntry('appointmentNotes.create'),
	'appointmentNotes.delete': athenahealthSchemaEntry('appointmentNotes.delete'),
	'appointmentNotes.list': athenahealthSchemaEntry('appointmentNotes.list'),
	'appointmentNotes.update': athenahealthSchemaEntry('appointmentNotes.update'),
	'appointmentTypes.get': athenahealthSchemaEntry('appointmentTypes.get'),
	'appointmentTypes.list': athenahealthSchemaEntry('appointmentTypes.list'),
	'appointmentTypes.listCancellationReasons': athenahealthSchemaEntry(
		'appointmentTypes.listCancellationReasons',
	),
	'appointmentTypes.listConfirmationStatuses': athenahealthSchemaEntry(
		'appointmentTypes.listConfirmationStatuses',
	),
	'appointmentTypes.listExistingPatientReasons': athenahealthSchemaEntry(
		'appointmentTypes.listExistingPatientReasons',
	),
	'appointmentTypes.listNewPatientReasons': athenahealthSchemaEntry(
		'appointmentTypes.listNewPatientReasons',
	),
	'appointmentTypes.listReasons': athenahealthSchemaEntry(
		'appointmentTypes.listReasons',
	),
	'appointments.book': athenahealthSchemaEntry('appointments.book'),
	'appointments.cancel': athenahealthSchemaEntry('appointments.cancel'),
	'appointments.cancelCheckIn': athenahealthSchemaEntry(
		'appointments.cancelCheckIn',
	),
	'appointments.checkIn': athenahealthSchemaEntry('appointments.checkIn'),
	'appointments.checkOut': athenahealthSchemaEntry('appointments.checkOut'),
	'appointments.createSlot': athenahealthSchemaEntry('appointments.createSlot'),
	'appointments.deleteOpen': athenahealthSchemaEntry('appointments.deleteOpen'),
	'appointments.get': athenahealthSchemaEntry('appointments.get'),
	'appointments.getCheckIn': athenahealthSchemaEntry('appointments.getCheckIn'),
	'appointments.getConfirmation': athenahealthSchemaEntry(
		'appointments.getConfirmation',
	),
	'appointments.listBooked': athenahealthSchemaEntry('appointments.listBooked'),
	'appointments.listBookedByDepartment': athenahealthSchemaEntry(
		'appointments.listBookedByDepartment',
	),
	'appointments.listBookedByIds': athenahealthSchemaEntry(
		'appointments.listBookedByIds',
	),
	'appointments.listOpen': athenahealthSchemaEntry('appointments.listOpen'),
	'appointments.reschedule': athenahealthSchemaEntry('appointments.reschedule'),
	'appointments.setFrozen': athenahealthSchemaEntry('appointments.setFrozen'),
	'appointments.startCheckIn': athenahealthSchemaEntry(
		'appointments.startCheckIn',
	),
	'appointments.updateBooked': athenahealthSchemaEntry(
		'appointments.updateBooked',
	),
	'appointments.updateConfirmation': athenahealthSchemaEntry(
		'appointments.updateConfirmation',
	),
	'departments.checkInRequired': athenahealthSchemaEntry(
		'departments.checkInRequired',
	),
	'departments.get': athenahealthSchemaEntry('departments.get'),
	'departments.list': athenahealthSchemaEntry('departments.list'),
	'patients.get': athenahealthSchemaEntry('patients.get'),
	'patients.list': athenahealthSchemaEntry('patients.list'),
	'patients.listAppointments': athenahealthSchemaEntry(
		'patients.listAppointments',
	),
	'patients.listInsurance': athenahealthSchemaEntry('patients.listInsurance'),
	'practice.get': athenahealthSchemaEntry('practice.get'),
	'practice.ping': athenahealthSchemaEntry('practice.ping'),
	'providers.get': athenahealthSchemaEntry('providers.get'),
	'providers.getClinical': athenahealthSchemaEntry('providers.getClinical'),
	'providers.getReferring': athenahealthSchemaEntry('providers.getReferring'),
	'providers.list': athenahealthSchemaEntry('providers.list'),
	'providers.listReferring': athenahealthSchemaEntry('providers.listReferring'),
	'providers.listSpecialties': athenahealthSchemaEntry(
		'providers.listSpecialties',
	),
	'providers.listTypes': athenahealthSchemaEntry('providers.listTypes'),
	'providers.searchClinical': athenahealthSchemaEntry(
		'providers.searchClinical',
	),
	'reference.listCustomFields': athenahealthSchemaEntry(
		'reference.listCustomFields',
	),
	'reference.listIndustries': athenahealthSchemaEntry(
		'reference.listIndustries',
	),
	'reference.listLanguages': athenahealthSchemaEntry('reference.listLanguages'),
	'reference.listOccupations': athenahealthSchemaEntry(
		'reference.listOccupations',
	),
	'reference.listPatientLocations': athenahealthSchemaEntry(
		'reference.listPatientLocations',
	),
	'reference.listReferralSources': athenahealthSchemaEntry(
		'reference.listReferralSources',
	),
	'reference.listStates': athenahealthSchemaEntry('reference.listStates'),
	'reference.listTopInsurancePackages': athenahealthSchemaEntry(
		'reference.listTopInsurancePackages',
	),
	'subscriptions.create': athenahealthSchemaEntry('subscriptions.create'),
	'subscriptions.delete': athenahealthSchemaEntry('subscriptions.delete'),
	'subscriptions.get': athenahealthSchemaEntry('subscriptions.get'),
	'subscriptions.list': athenahealthSchemaEntry('subscriptions.list'),
	'subscriptions.listTopics': athenahealthSchemaEntry(
		'subscriptions.listTopics',
	),
	'subscriptions.update': athenahealthSchemaEntry('subscriptions.update'),
} satisfies RequiredPluginEndpointSchemas<typeof athenahealthEndpointsNested>;

export const athenahealthEndpointMeta = {
	'appointmentNotes.create': {
		riskLevel: 'destructive',
		description: 'Create appointment note.',
	},
	'appointmentNotes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete appointment note.',
	},
	'appointmentNotes.list': {
		riskLevel: 'read',
		description: 'Get all appointment notes.',
	},
	'appointmentNotes.update': {
		riskLevel: 'destructive',
		description: 'Update appointment note.',
	},
	'appointmentTypes.get': {
		riskLevel: 'read',
		description: 'Get one appointment type.',
	},
	'appointmentTypes.list': {
		riskLevel: 'read',
		description: 'Get list of appointment types.',
	},
	'appointmentTypes.listCancellationReasons': {
		riskLevel: 'read',
		description: 'Get list of appointment cancellation reasons.',
	},
	'appointmentTypes.listConfirmationStatuses': {
		riskLevel: 'read',
		description: 'Get list of appointment confirmation statuses.',
	},
	'appointmentTypes.listExistingPatientReasons': {
		riskLevel: 'read',
		description: 'Get list of appointment reasons for existing patients.',
	},
	'appointmentTypes.listNewPatientReasons': {
		riskLevel: 'read',
		description: 'Get list of appointment reasons for new patients.',
	},
	'appointmentTypes.listReasons': {
		riskLevel: 'read',
		description: 'Get list of appointment reasons.',
	},
	'appointments.book': {
		riskLevel: 'destructive',
		description:
			'Book an open appointment slot for a patient. The practice can send a confirmation email.',
	},
	'appointments.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel a patient’s booked appointment.',
	},
	'appointments.cancelCheckIn': {
		riskLevel: 'destructive',
		description: 'Cancel appointment check-in process.',
	},
	'appointments.checkIn': {
		riskLevel: 'destructive',
		description: 'Check in this appointment.',
	},
	'appointments.checkOut': {
		riskLevel: 'destructive',
		description: 'Complete appointment check-out process.',
	},
	'appointments.createSlot': {
		riskLevel: 'destructive',
		description: 'Create a new appointment slot.',
	},
	'appointments.deleteOpen': {
		riskLevel: 'destructive',
		description:
			'Delete an open appointment slot from the provider’s calendar.',
	},
	'appointments.get': {
		riskLevel: 'read',
		description: 'Get appointment details.',
	},
	'appointments.getCheckIn': {
		riskLevel: 'read',
		description: 'Returns the list of conditions required before check-in.',
	},
	'appointments.getConfirmation': {
		riskLevel: 'read',
		description: 'Get appointment confirmation status.',
	},
	'appointments.listBooked': {
		riskLevel: 'read',
		description: 'Get list of booked appointments.',
	},
	'appointments.listBookedByDepartment': {
		riskLevel: 'read',
		description:
			'Get list of booked appointments for multiple departments and providers.',
	},
	'appointments.listBookedByIds': {
		riskLevel: 'read',
		description:
			'Get list of booked appointments by passing multiple appointmentids.',
	},
	'appointments.listOpen': {
		riskLevel: 'read',
		description: 'Get list of open appointment slots.',
	},
	'appointments.reschedule': {
		riskLevel: 'destructive',
		description:
			'Move a patient’s appointment to a new open slot. The move can trigger practice notifications.',
	},
	'appointments.setFrozen': {
		riskLevel: 'destructive',
		description: 'Freeze appointment slot.',
	},
	'appointments.startCheckIn': {
		riskLevel: 'destructive',
		description: 'Initiate appointment check-in process.',
	},
	'appointments.updateBooked': {
		riskLevel: 'destructive',
		description: 'Update booked appointment.',
	},
	'appointments.updateConfirmation': {
		riskLevel: 'destructive',
		description: 'Update appointment confirmation status.',
	},
	'departments.checkInRequired': {
		riskLevel: 'read',
		description: 'Get list of required fields for patient check-in.',
	},
	'departments.get': {
		riskLevel: 'read',
		description: 'Get specific department information.',
	},
	'departments.list': {
		riskLevel: 'read',
		description: 'Get list of all departments.',
	},
	'patients.get': {
		riskLevel: 'read',
		description: 'Get specific patient record.',
	},
	'patients.list': {
		riskLevel: 'read',
		description: 'Get list of patients for a practice.',
	},
	'patients.listAppointments': {
		riskLevel: 'read',
		description: "Get list of patient's appointments.",
	},
	'patients.listInsurance': {
		riskLevel: 'read',
		description: "Get patient's insurance packages.",
	},
	'practice.get': {
		riskLevel: 'read',
		description:
			'Get list of practice(s), athena-products enabled for the user.',
	},
	'practice.ping': {
		riskLevel: 'read',
		description:
			'Return an acknowledgement that request was received and that this API key has access to the given practice.',
	},
	'providers.get': {
		riskLevel: 'read',
		description: 'Get information of given provider.',
	},
	'providers.getClinical': {
		riskLevel: 'read',
		description: 'Get information on given clinical provider.',
	},
	'providers.getReferring': {
		riskLevel: 'read',
		description: 'Get information of given referring provider.',
	},
	'providers.list': {
		riskLevel: 'read',
		description: 'Get list of all providers.',
	},
	'providers.listReferring': {
		riskLevel: 'read',
		description: 'Get list of referring providers.',
	},
	'providers.listSpecialties': {
		riskLevel: 'read',
		description: 'Get reference list of provider-specialties.',
	},
	'providers.listTypes': {
		riskLevel: 'read',
		description: 'Get list of provider-types.',
	},
	'providers.searchClinical': {
		riskLevel: 'read',
		description: 'Get list of clinical providers - matching given criteria.',
	},
	'reference.listCustomFields': {
		riskLevel: 'read',
		description: "Get practice's list of custom-fields.",
	},
	'reference.listIndustries': {
		riskLevel: 'read',
		description: 'Get reference list of industries and their codes.',
	},
	'reference.listLanguages': {
		riskLevel: 'read',
		description: 'Get reference list of languages.',
	},
	'reference.listOccupations': {
		riskLevel: 'read',
		description: 'Get reference list of occupations and their codes.',
	},
	'reference.listPatientLocations': {
		riskLevel: 'read',
		description: 'Get reference list of patient locations.',
	},
	'reference.listReferralSources': {
		riskLevel: 'read',
		description: 'Get list of referral sources.',
	},
	'reference.listStates': {
		riskLevel: 'read',
		description: 'Get reference list of all states (enabled in athenaNet).',
	},
	'reference.listTopInsurancePackages': {
		riskLevel: 'read',
		description: 'Get list of top insurance packages.',
	},
	'subscriptions.create': {
		riskLevel: 'destructive',
		description:
			'Create an authenticated, ID-only FHIR event subscription for a topic.',
	},
	'subscriptions.delete': {
		riskLevel: 'destructive',
		description:
			'Deactivate a FHIR event subscription by ID using Athenahealth’s soft-delete endpoint.',
	},
	'subscriptions.get': {
		riskLevel: 'read',
		description: 'Read a subscription by ID.',
	},
	'subscriptions.list': {
		riskLevel: 'read',
		description: 'List all subscriptions.',
	},
	'subscriptions.listTopics': {
		riskLevel: 'read',
		description: 'Discover available subscription topics.',
	},
	'subscriptions.update': {
		riskLevel: 'destructive',
		description:
			'Update filters and configuration for a FHIR event subscription. To change the callback URL, delete the subscription and create a replacement.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof athenahealthEndpointsNested
>;
