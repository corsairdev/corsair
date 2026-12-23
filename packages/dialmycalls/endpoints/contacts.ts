import {
	createDialMyCallsEndpoint,
	encodePathId,
	paginationHeader,
} from './shared';
import {
	DialMyCallsEndpointInputSchemas as inputs,
	DialMyCallsEndpointOutputSchemas as outputs,
} from './types';

export const add = createDialMyCallsEndpoint(
	'dialmycalls.contacts.add',
	inputs.addContact,
	outputs.addContact,
	(input) => ({
		method: 'POST',
		path: '/contact',
		body: input,
	}),
);
export const get = createDialMyCallsEndpoint(
	'dialmycalls.contacts.get',
	inputs.getContact,
	outputs.getContact,
	(input) => ({
		method: 'GET',
		path: `/contact/${encodePathId(input.contactId)}`,
	}),
);
export const update = createDialMyCallsEndpoint(
	'dialmycalls.contacts.update',
	inputs.updateContact,
	outputs.updateContact,
	(input) => {
		const { contactId, ...body } = input;
		return { method: 'PUT', path: `/contact/${encodePathId(contactId)}`, body };
	},
);
export const remove = createDialMyCallsEndpoint(
	'dialmycalls.contacts.delete',
	inputs.deleteContact,
	outputs.deleteContact,
	(input) => ({
		method: 'DELETE',
		path: `/contact/${encodePathId(input.contactId)}`,
	}),
);
export const list = createDialMyCallsEndpoint(
	'dialmycalls.contacts.list',
	inputs.listContacts,
	outputs.listContacts,
	(input) => ({
		method: 'GET',
		path: '/contacts',
		headers: paginationHeader(input.range),
	}),
);
export const listInGroup = createDialMyCallsEndpoint(
	'dialmycalls.contacts.listInGroup',
	inputs.listContactsInGroup,
	outputs.listContactsInGroup,
	(input) => ({
		method: 'GET',
		path: `/contacts/${encodePathId(input.groupId)}`,
		headers: paginationHeader(input.range),
	}),
);

export const Contacts = { add, get, update, delete: remove, list, listInGroup };
