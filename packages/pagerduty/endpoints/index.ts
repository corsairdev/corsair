import {
	get as escalationPoliciesGet,
	list as escalationPoliciesList,
} from './escalation-policies';
import {
	create as incidentNotesCreate,
	list as incidentNotesList,
} from './incident-notes';
import {
	create as incidentsCreate,
	get as incidentsGet,
	list as incidentsList,
	update as incidentsUpdate,
} from './incidents';
import { get as logEntriesGet, list as logEntriesList } from './log-entries';
import { list as onCallsList } from './on-calls';
import {
	get as schedulesGet,
	list as schedulesList,
	listUsers as schedulesListUsers,
} from './schedules';
import { get as servicesGet, list as servicesList } from './services';
import {
	get as usersGet,
	getCurrent as usersGetCurrent,
	list as usersList,
} from './users';

export const Incidents = {
	create: incidentsCreate,
	get: incidentsGet,
	list: incidentsList,
	update: incidentsUpdate,
};

export const IncidentNotes = {
	create: incidentNotesCreate,
	list: incidentNotesList,
};

export const LogEntries = {
	get: logEntriesGet,
	list: logEntriesList,
};

export const EscalationPolicies = {
	get: escalationPoliciesGet,
	list: escalationPoliciesList,
};

export const OnCalls = {
	list: onCallsList,
};

export const Schedules = {
	get: schedulesGet,
	list: schedulesList,
	listUsers: schedulesListUsers,
};

export const Services = {
	get: servicesGet,
	list: servicesList,
};

export const Users = {
	get: usersGet,
	getCurrent: usersGetCurrent,
	list: usersList,
};

export * from './types';
