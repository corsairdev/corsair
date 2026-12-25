import type { Route } from '../transport';

// https://api.atera.com/devportal
export const routes = {
	'account.get': {
		method: 'GET',
		path: '/api/v3/account',
		riskLevel: 'read',
		description:
			'Get the Atera account behind this token: company name, address and time zone.',
	},
	'agents.list': {
		method: 'GET',
		path: '/api/v3/agents',
		query: ['page', 'itemsInPage'],
		riskLevel: 'read',
		description:
			'List agents: computers and servers with the Atera agent, with their system, hardware and status.',
	},
	'agents.listForCustomer': {
		method: 'GET',
		path: '/api/v3/agents/customer/{customerId}',
		query: ['page', 'itemsInPage'],
		riskLevel: 'read',
		description: 'List the agents of a customer.',
	},
	'agents.get': {
		method: 'GET',
		path: '/api/v3/agents/{agentId}',
		riskLevel: 'read',
		description: 'Get one agent.',
	},
	'agents.delete': {
		method: 'DELETE',
		path: '/api/v3/agents/{agentId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an agent. Atera no longer watches or manages that computer.',
	},
	'agents.listForMachine': {
		method: 'GET',
		path: '/api/v3/agents/machine/{machineName}',
		query: ['page', 'itemsInPage'],
		riskLevel: 'read',
		description: 'List the agents on a computer, by its machine name.',
	},
	'agents.setRelations': {
		method: 'PUT',
		path: '/api/v3/agents/{agentId}/relations',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Move an agent to a customer, and to a folder if you give one. Another customer unlinks all contacts that are linked to the agent.',
	},
	'agents.listInstalledPatches': {
		method: 'GET',
		path: '/api/v3/agents/{deviceGuid}/installed-patches',
		riskLevel: 'read',
		description: 'List the patches installed on an agent, by its DeviceGuid.',
	},
	'agents.listAvailablePatches': {
		method: 'GET',
		path: '/api/v3/agents/{deviceGuid}/available-patches',
		riskLevel: 'read',
		description: 'List the patches an agent still lacks, by its DeviceGuid.',
	},
	'agents.listInstalledSoftware': {
		method: 'GET',
		path: '/api/v3/agents/{deviceGuid}/installed-software',
		riskLevel: 'read',
		description:
			'List the software on an agent, by its DeviceGuid. An empty list can also mean that there is no inventory.',
	},
	'alerts.list': {
		method: 'GET',
		path: '/api/v3/alerts',
		query: ['page', 'itemsInPage', 'alertStatus'],
		riskLevel: 'read',
		description: 'List alerts, or only those with a status.',
	},
	'alerts.create': {
		method: 'POST',
		path: '/api/v3/alerts',
		body: 'json',
		riskLevel: 'write',
		description:
			'Create an alert for a device. Atera sends no email about an alert that is made through the API, so tell people yourself when somebody has to act.',
	},
	'alerts.get': {
		method: 'GET',
		path: '/api/v3/alerts/{alertId}',
		empty: true,
		riskLevel: 'read',
		description: 'Get one alert.',
	},
	'alerts.resolve': {
		method: 'PUT',
		path: '/api/v3/alerts/{alertId}',
		empty: true,
		riskLevel: 'write',
		description: 'Mark an alert as resolved. It does not fix the cause.',
	},
	'alerts.delete': {
		method: 'DELETE',
		path: '/api/v3/alerts/{alertId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an alert.',
	},
	'invoices.list': {
		method: 'GET',
		path: '/api/v3/billing/invoices',
		query: ['page', 'itemsInPage', 'invoiceDateFrom', 'invoiceDateTo'],
		riskLevel: 'read',
		description: 'List invoices, or those with a date in a range.',
	},
	'invoices.get': {
		method: 'GET',
		path: '/api/v3/billing/invoice/{invoiceNumber}',
		riskLevel: 'read',
		description: 'Get one invoice by its number, with its lines.',
	},
	'contacts.list': {
		method: 'GET',
		path: '/api/v3/contacts',
		query: [
			'page',
			'itemsInPage',
			'Email',
			'Phone',
			'FromLastModifiedDate',
			'SortBy',
		],
		riskLevel: 'read',
		description:
			'List contacts, or search by part of an email or phone number. A part matches every contact that contains it, so compare the whole email yourself.',
	},
	'contacts.create': {
		method: 'POST',
		path: '/api/v3/contacts',
		body: 'json',
		riskLevel: 'write',
		description:
			'Add a contact to a customer. Look with contacts.list first, so that nobody is added twice.',
	},
	'contacts.get': {
		method: 'GET',
		path: '/api/v3/contacts/{contactId}',
		riskLevel: 'read',
		description: 'Get one contact.',
	},
	'contacts.update': {
		method: 'PUT',
		path: '/api/v3/contacts/{contactId}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change the name, job title, phone or department of a contact. Atera names first name, last name, job title and phone as the fields that can be changed, so read the contact with contacts.get afterwards when you change another one.',
	},
	'contacts.setAccess': {
		method: 'PUT',
		path: '/api/v3/contacts/{contactId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Archive a contact, ignore their messages, move them to another customer, or make them a contact person, who sees all tickets of the customer in the portal. Read the contact with contacts.get afterwards, because Atera does not list Archived and the customer among the fields that can be changed.',
	},
	'contacts.delete': {
		method: 'DELETE',
		path: '/api/v3/contacts/{contactId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a contact.',
	},
	'contracts.list': {
		method: 'GET',
		path: '/api/v3/contracts',
		query: ['page', 'itemsInPage'],
		riskLevel: 'read',
		description: 'List contracts.',
	},
	'contracts.create': {
		method: 'POST',
		path: '/api/v3/contracts',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create a contract that decides how a customer is billed. Give the block that belongs to ContractType, such as HourlyContract for Hourly, with all its values.',
	},
	'contracts.get': {
		method: 'GET',
		path: '/api/v3/contracts/{contractId}',
		riskLevel: 'read',
		description: 'Get one contract.',
	},
	'contracts.update': {
		method: 'PUT',
		path: '/api/v3/contracts/{contractId}',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description: 'Change a contract. It changes how the customer is billed.',
	},
	'contracts.listForCustomer': {
		method: 'GET',
		path: '/api/v3/contracts/customer/{customerId}',
		query: ['page', 'itemsInPage'],
		riskLevel: 'read',
		description: 'List the contracts of a customer.',
	},
	'customers.list': {
		method: 'GET',
		path: '/api/v3/customers',
		query: ['page', 'itemsInPage', 'FromLastModifiedDate', 'SortBy'],
		riskLevel: 'read',
		description: 'List customers, or those that changed since a day.',
	},
	'customers.create': {
		method: 'POST',
		path: '/api/v3/customers',
		body: 'json',
		riskLevel: 'write',
		description: 'Add a customer.',
	},
	'customers.get': {
		method: 'GET',
		path: '/api/v3/customers/{customerId}',
		riskLevel: 'read',
		description: 'Get one customer.',
	},
	'customers.update': {
		method: 'PUT',
		path: '/api/v3/customers/{customerId}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change the name, address, phone, domain or notes of a customer.',
	},
	'customers.delete': {
		method: 'DELETE',
		path: '/api/v3/customers/{customerId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a customer.',
	},
	'customers.createFolder': {
		method: 'POST',
		path: '/api/v3/customers/folders',
		body: 'json',
		riskLevel: 'write',
		description:
			'Create a folder for the devices of a customer. Without ThresholdId it takes the threshold profile of the customer.',
	},
	'customers.addAttachment': {
		method: 'POST',
		path: '/api/v3/customers/attachments',
		body: 'json',
		files: ['file'],
		whole: true,
		riskLevel: 'write',
		description: 'Attach a file to a customer.',
	},
	'customValues.get': {
		method: 'GET',
		path: '/api/v3/customvalues/{customValueId}',
		riskLevel: 'read',
		description: 'Get a custom field value by its own id.',
	},
	'customValues.getForTicket': {
		method: 'GET',
		path: '/api/v3/customvalues/ticketfield/{ticketId}/{fieldName}',
		riskLevel: 'read',
		description:
			'Get the value of one custom field of a ticket, by the name of the field.',
	},
	'customValues.setForTicket': {
		method: 'PUT',
		path: '/api/v3/customvalues/ticketfield/{ticketId}/{fieldName}',
		body: 'json',
		riskLevel: 'write',
		description:
			"Set the value of a custom field of a ticket. It replaces the value that is there. The account's automation rules can react to it and message the contact.",
	},
	'customValues.listForTicket': {
		method: 'GET',
		path: '/api/v3/customvalues/ticketfields/{ticketId}',
		riskLevel: 'read',
		description: 'List all custom field values of a ticket.',
	},
	'customValues.getForCustomer': {
		method: 'GET',
		path: '/api/v3/customvalues/customerfield/{customerId}/{fieldName}',
		riskLevel: 'read',
		description:
			'Get the value of one custom field of a customer, by the name of the field.',
	},
	'customValues.setForCustomer': {
		method: 'PUT',
		path: '/api/v3/customvalues/customerfield/{customerId}/{fieldName}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Set the value of a custom field of a customer. It replaces the value that is there.',
	},
	'customValues.listForCustomer': {
		method: 'GET',
		path: '/api/v3/customvalues/customerfields/{customerId}',
		riskLevel: 'read',
		description: 'List all custom field values of a customer.',
	},
	'customValues.getForContact': {
		method: 'GET',
		path: '/api/v3/customvalues/contactfield/{contactId}/{fieldName}',
		riskLevel: 'read',
		description:
			'Get the value of one custom field of a contact, by the name of the field.',
	},
	'customValues.setForContact': {
		method: 'PUT',
		path: '/api/v3/customvalues/contactfield/{contactId}/{fieldName}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Set the value of a custom field of a contact. It replaces the value that is there.',
	},
	'customValues.listForContact': {
		method: 'GET',
		path: '/api/v3/customvalues/contactfields/{contactId}',
		riskLevel: 'read',
		description: 'List all custom field values of a contact.',
	},
	'customValues.getForContract': {
		method: 'GET',
		path: '/api/v3/customvalues/contractfield/{contractId}/{fieldName}',
		riskLevel: 'read',
		description:
			'Get the value of one custom field of a contract, by the name of the field.',
	},
	'customValues.setForContract': {
		method: 'PUT',
		path: '/api/v3/customvalues/contractfield/{contractId}/{fieldName}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Set the value of a custom field of a contract. It replaces the value that is there.',
	},
	'customValues.listForContract': {
		method: 'GET',
		path: '/api/v3/customvalues/contractfields/{contractId}',
		riskLevel: 'read',
		description: 'List all custom field values of a contract.',
	},
	'customValues.getForSla': {
		method: 'GET',
		path: '/api/v3/customvalues/slafield/{slaId}/{fieldName}',
		riskLevel: 'read',
		description:
			'Get the value of one custom field of an SLA, by the name of the field.',
	},
	'customValues.setForSla': {
		method: 'PUT',
		path: '/api/v3/customvalues/slafield/{slaId}/{fieldName}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Set the value of a custom field of an SLA. It replaces the value that is there.',
	},
	'customValues.listForSla': {
		method: 'GET',
		path: '/api/v3/customvalues/slafields/{slaId}',
		riskLevel: 'read',
		description: 'List all custom field values of an SLA.',
	},
	'customValues.getForAgent': {
		method: 'GET',
		path: '/api/v3/customvalues/agentfield/{agentId}/{fieldName}',
		riskLevel: 'read',
		description:
			'Get the value of one custom field of an agent, by the name of the field.',
	},
	'customValues.setForAgent': {
		method: 'PUT',
		path: '/api/v3/customvalues/agentfield/{agentId}/{fieldName}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Set the value of a custom field of an agent. It replaces the value that is there.',
	},
	'customValues.listForAgent': {
		method: 'GET',
		path: '/api/v3/customvalues/agentfields/{agentId}',
		riskLevel: 'read',
		description: 'List all custom field values of an agent.',
	},
	'customValues.getForSnmpDevice': {
		method: 'GET',
		path: '/api/v3/customvalues/snmpfield/{snmpDeviceId}/{fieldName}',
		riskLevel: 'read',
		description:
			'Get the value of one custom field of an SNMP device, by the name of the field.',
	},
	'customValues.setForSnmpDevice': {
		method: 'PUT',
		path: '/api/v3/customvalues/snmpfield/{snmpDeviceId}/{fieldName}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Set the value of a custom field of an SNMP device. It replaces the value that is there.',
	},
	'customValues.listForSnmpDevice': {
		method: 'GET',
		path: '/api/v3/customvalues/snmpfields/{snmpDeviceId}',
		riskLevel: 'read',
		description: 'List all custom field values of an SNMP device.',
	},
	'customValues.getForTcpDevice': {
		method: 'GET',
		path: '/api/v3/customvalues/tcpfield/{tcpDeviceId}/{fieldName}',
		riskLevel: 'read',
		description:
			'Get the value of one custom field of a TCP device, by the name of the field.',
	},
	'customValues.setForTcpDevice': {
		method: 'PUT',
		path: '/api/v3/customvalues/tcpfield/{tcpDeviceId}/{fieldName}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Set the value of a custom field of a TCP device. It replaces the value that is there.',
	},
	'customValues.listForTcpDevice': {
		method: 'GET',
		path: '/api/v3/customvalues/tcpfields/{tcpDeviceId}',
		riskLevel: 'read',
		description: 'List all custom field values of a TCP device.',
	},
	'customValues.getForHttpDevice': {
		method: 'GET',
		path: '/api/v3/customvalues/httpfield/{httpDeviceId}/{fieldName}',
		riskLevel: 'read',
		description:
			'Get the value of one custom field of an HTTP device, by the name of the field.',
	},
	'customValues.setForHttpDevice': {
		method: 'PUT',
		path: '/api/v3/customvalues/httpfield/{httpDeviceId}/{fieldName}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Set the value of a custom field of an HTTP device. It replaces the value that is there.',
	},
	'customValues.listForHttpDevice': {
		method: 'GET',
		path: '/api/v3/customvalues/httpfields/{httpDeviceId}',
		riskLevel: 'read',
		description: 'List all custom field values of an HTTP device.',
	},
	'customValues.getForGenericDevice': {
		method: 'GET',
		path: '/api/v3/customvalues/genericfield/{genericDeviceId}/{fieldName}',
		riskLevel: 'read',
		description:
			'Get the value of one custom field of a generic device, by the name of the field.',
	},
	'customValues.setForGenericDevice': {
		method: 'PUT',
		path: '/api/v3/customvalues/genericfield/{genericDeviceId}/{fieldName}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Set the value of a custom field of a generic device. It replaces the value that is there.',
	},
	'customValues.listForGenericDevice': {
		method: 'GET',
		path: '/api/v3/customvalues/genericfields/{genericDeviceId}',
		riskLevel: 'read',
		description: 'List all custom field values of a generic device.',
	},
	'customValues.listFields': {
		method: 'GET',
		path: '/api/v3/customvalues/customfields',
		riskLevel: 'read',
		description: 'List the custom fields of the account with their options.',
	},
	'departments.list': {
		method: 'GET',
		path: '/api/v3/departments',
		query: ['page', 'itemsInPage'],
		riskLevel: 'read',
		description: 'List departments.',
	},
	'departments.create': {
		method: 'POST',
		path: '/api/v3/departments',
		body: 'json',
		riskLevel: 'write',
		description: 'Create a department.',
	},
	'departments.get': {
		method: 'GET',
		path: '/api/v3/departments/{departmentId}',
		riskLevel: 'read',
		description: 'Get one department.',
	},
	'departments.update': {
		method: 'PUT',
		path: '/api/v3/departments/{departmentId}',
		body: 'json',
		riskLevel: 'write',
		description: 'Change the name or description of a department.',
	},
	'departments.delete': {
		method: 'DELETE',
		path: '/api/v3/departments/{departmentId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a department.',
	},
	'devices.listGeneric': {
		method: 'GET',
		path: '/api/v3/devices/genericdevices',
		query: ['page', 'itemsInPage', 'customerId', 'monitoringAgentId'],
		riskLevel: 'read',
		description:
			'List every device that is watched by ping, or those of a customer or of the agent that watches them.',
	},
	'devices.getGeneric': {
		method: 'GET',
		path: '/api/v3/devices/genericdevice/{deviceId}',
		riskLevel: 'read',
		description: 'Get one device that is watched by ping.',
	},
	'devices.deleteGeneric': {
		method: 'DELETE',
		path: '/api/v3/devices/genericdevice/{deviceId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a device that is watched by ping. It is no longer watched.',
	},
	'devices.createGeneric': {
		method: 'POST',
		path: '/api/v3/devices/genericdevice',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a device to watch by ping. With Monitored true, an agent starts to check it.',
	},
	'devices.listTcp': {
		method: 'GET',
		path: '/api/v3/devices/tcpdevices',
		query: ['page', 'itemsInPage', 'customerId', 'monitoringAgentId'],
		riskLevel: 'read',
		description:
			'List every device whose TCP ports are watched, or those of a customer or of the agent that watches them.',
	},
	'devices.getTcp': {
		method: 'GET',
		path: '/api/v3/devices/tcpdevice/{deviceId}',
		riskLevel: 'read',
		description: 'Get one device whose TCP ports are watched.',
	},
	'devices.deleteTcp': {
		method: 'DELETE',
		path: '/api/v3/devices/tcpdevice/{deviceId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a device whose TCP ports are watched. It is no longer watched.',
	},
	'devices.createTcp': {
		method: 'POST',
		path: '/api/v3/devices/tcpdevice',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a device and the TCP ports to watch. With Monitored true, an agent starts to check it.',
	},
	'devices.listHttp': {
		method: 'GET',
		path: '/api/v3/devices/httpdevices',
		query: ['page', 'itemsInPage', 'customerId', 'monitoringAgentId'],
		riskLevel: 'read',
		description:
			'List every website that is watched, or those of a customer or of the agent that watches them.',
	},
	'devices.getHttp': {
		method: 'GET',
		path: '/api/v3/devices/httpdevice/{deviceId}',
		riskLevel: 'read',
		description: 'Get one website that is watched.',
	},
	'devices.deleteHttp': {
		method: 'DELETE',
		path: '/api/v3/devices/httpdevice/{deviceId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a website that is watched. It is no longer watched.',
	},
	'devices.createHttp': {
		method: 'POST',
		path: '/api/v3/devices/httpdevice',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a website to watch, with a text its page has to hold. With Monitored true, an agent starts to check it.',
	},
	'devices.listSnmp': {
		method: 'GET',
		path: '/api/v3/devices/snmpdevices',
		query: ['page', 'itemsInPage', 'customerId', 'monitoringAgentId'],
		riskLevel: 'read',
		description:
			'List every device that is watched over SNMP, or those of a customer or of the agent that watches them. Its community name is left out.',
	},
	'devices.getSnmp': {
		method: 'GET',
		path: '/api/v3/devices/snmpdevice/{deviceId}',
		riskLevel: 'read',
		description:
			'Get one device that is watched over SNMP. Its community name is left out.',
	},
	'devices.deleteSnmp': {
		method: 'DELETE',
		path: '/api/v3/devices/snmpdevice/{deviceId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a device that is watched over SNMP. It is no longer watched.',
	},
	'devices.getSnmpByGuid': {
		method: 'GET',
		path: '/api/v3/devices/snmpdevice/guid/{deviceGuid}',
		riskLevel: 'read',
		description:
			'Get one device that is watched over SNMP by its device GUID. Its community name is left out.',
	},
	'devices.createSnmp': {
		method: 'POST',
		path: '/api/v3/devices/snmpdevice/v1v2',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a device to watch over SNMP version 1 or 2. With Monitored true, an agent starts to check it.',
	},
	'devices.createSnmpV3': {
		method: 'POST',
		path: '/api/v3/devices/snmpdevice/v3',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a device to watch over SNMP version 3, with its user name and passwords. With Monitored true, an agent starts to check it.',
	},
	'knowledgeBase.list': {
		method: 'GET',
		path: '/api/v3/knowledgebases',
		query: ['page', 'itemsInPage'],
		riskLevel: 'read',
		description: 'List the articles of the knowledge base with their text.',
	},
	'products.list': {
		method: 'GET',
		path: '/api/v3/rates/products',
		query: ['page', 'itemsInPage'],
		riskLevel: 'read',
		description: 'List products with their price.',
	},
	'products.create': {
		method: 'POST',
		path: '/api/v3/rates/products',
		body: 'json',
		riskLevel: 'write',
		description: 'Add a product to the price list.',
	},
	'products.get': {
		method: 'GET',
		path: '/api/v3/rates/products/{productId}',
		riskLevel: 'read',
		description: 'Get one product.',
	},
	'products.update': {
		method: 'PUT',
		path: '/api/v3/rates/products/{productId}',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Change a product, its price or whether it is archived.',
	},
	'products.delete': {
		method: 'DELETE',
		path: '/api/v3/rates/products/{productId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a product.',
	},
	'expenses.list': {
		method: 'GET',
		path: '/api/v3/rates/expenses',
		query: ['page', 'itemsInPage'],
		riskLevel: 'read',
		description: 'List expenses that can be billed, with their price.',
	},
	'expenses.create': {
		method: 'POST',
		path: '/api/v3/rates/expenses',
		body: 'json',
		riskLevel: 'write',
		description: 'Add an expense to the price list.',
	},
	'expenses.get': {
		method: 'GET',
		path: '/api/v3/rates/expenses/{expenseId}',
		riskLevel: 'read',
		description: 'Get one expense.',
	},
	'expenses.update': {
		method: 'PUT',
		path: '/api/v3/rates/expenses/{expenseId}',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Change an expense, its price or whether it is archived.',
	},
	'expenses.delete': {
		method: 'DELETE',
		path: '/api/v3/rates/expenses/{expenseId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an expense.',
	},
	'robin.getConfiguration': {
		method: 'GET',
		path: '/api/v3/robin/configuration',
		riskLevel: 'read',
		description:
			'Get how Robin, the AI agent of Atera, is set up: channels, what it may do and what it knows.',
	},
	'tickets.list': {
		method: 'GET',
		path: '/api/v3/tickets',
		query: [
			'page',
			'itemsInPage',
			'customerId',
			'ticketStatus',
			'includeRelations',
		],
		riskLevel: 'read',
		description: 'List tickets, or filter by customer and status.',
	},
	'tickets.create': {
		method: 'POST',
		path: '/api/v3/tickets',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create a ticket for a contact. Atera has a preset rule that emails the contact about a new ticket. With EndUserEmail and a name instead of EndUserID, a new contact is made. TechnicianContactID -1 hands the ticket to Autopilot, which then answers the contact by itself.',
	},
	'tickets.listWithoutComments': {
		method: 'GET',
		path: '/api/v3/tickets/noComments',
		query: [
			'page',
			'itemsInPage',
			'customerId',
			'ticketStatus',
			'includeRelations',
		],
		riskLevel: 'read',
		description: 'List tickets that nobody has commented on.',
	},
	'tickets.listResolved': {
		method: 'GET',
		path: '/api/v3/tickets/statusmodified',
		query: ['page', 'itemsInPage', 'includeComments', 'includeRelations'],
		riskLevel: 'read',
		description: 'List resolved and closed tickets.',
	},
	'tickets.listModified': {
		method: 'GET',
		path: '/api/v3/tickets/lastmodified',
		query: [
			'page',
			'itemsInPage',
			'date',
			'includeComments',
			'includeRelations',
		],
		riskLevel: 'read',
		description:
			'List tickets that changed since a time in UTC, oldest change first. Without date it starts today.',
	},
	'tickets.get': {
		method: 'GET',
		path: '/api/v3/tickets/{ticketId}',
		query: ['includeRelations'],
		riskLevel: 'read',
		description: 'Get one ticket.',
	},
	'tickets.update': {
		method: 'PUT',
		path: '/api/v3/tickets/{ticketId}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change the title, type, priority, impact or technician of a ticket. Atera may email the contact about the change. For the status use tickets.setStatus.',
	},
	'tickets.setStatus': {
		method: 'PUT',
		path: '/api/v3/tickets/{ticketId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Set the status of a ticket, by a name from tickets.listStatuses. Atera may email the contact about it. Deleted and Merged are refused: to delete a ticket, use tickets.delete.',
	},
	'tickets.delete': {
		method: 'DELETE',
		path: '/api/v3/tickets/{ticketId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a ticket.',
	},
	'tickets.listComments': {
		method: 'GET',
		path: '/api/v3/tickets/{ticketId}/comments',
		query: ['page', 'itemsInPage'],
		riskLevel: 'read',
		description: 'List the comments of a ticket.',
	},
	'tickets.reply': {
		method: 'POST',
		path: '/api/v3/tickets/{ticketId}/comments',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Add a comment of a technician that the contact can see. The account's automation rules may message the contact.",
	},
	'tickets.addInternalNote': {
		method: 'POST',
		path: '/api/v3/tickets/{ticketId}/comments',
		body: 'json',
		empty: true,
		riskLevel: 'write',
		description:
			'Add an internal comment of a technician to a ticket. The contact does not see it.',
	},
	'tickets.addContactComment': {
		method: 'POST',
		path: '/api/v3/tickets/{ticketId}/comments',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			"Add a comment in the name of a contact. The account's automation rules may message the contact.",
	},
	'tickets.listTags': {
		method: 'GET',
		path: '/api/v3/tickets/{ticketId}/tags',
		riskLevel: 'read',
		description: 'List the tags of a ticket.',
	},
	'tickets.listAttachments': {
		method: 'GET',
		path: '/api/v3/tickets/{ticketId}/attachments',
		riskLevel: 'read',
		description: 'List the files of a ticket as links.',
	},
	'tickets.getBillableDuration': {
		method: 'GET',
		path: '/api/v3/tickets/{ticketId}/billableduration',
		riskLevel: 'read',
		description: 'Get the billable time of a ticket.',
	},
	'tickets.listBillableDurations': {
		method: 'POST',
		path: '/api/v3/tickets/billableduration',
		body: 'json',
		whole: true,
		riskLevel: 'read',
		description: 'Get the billable time of several tickets.',
	},
	'tickets.getNonBillableDuration': {
		method: 'GET',
		path: '/api/v3/tickets/{ticketId}/nonbillableduration',
		riskLevel: 'read',
		description: 'Get the time of a ticket that is not billed.',
	},
	'tickets.getWorkHours': {
		method: 'GET',
		path: '/api/v3/tickets/{ticketId}/workhours',
		riskLevel: 'read',
		description: 'Get the billable and other work hours of a ticket in total.',
	},
	'tickets.addWorkHours': {
		method: 'POST',
		path: '/api/v3/tickets/{ticketId}/workhours',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Record work on a ticket. With Billiable true it counts towards what the customer is billed, at the rate of RateID. The API cannot take it back. Atera does not say in which time zone it reads the times, so check with tickets.listWorkHours what was stored.',
	},
	'tickets.summarizeSiteDurations': {
		method: 'POST',
		path: '/api/v3/tickets/billableworkhourssiteduration',
		body: 'json',
		whole: true,
		riskLevel: 'read',
		description:
			'Add up the billable hours of several tickets, on site and off site.',
	},
	'tickets.listWorkHours': {
		method: 'GET',
		path: '/api/v3/tickets/{ticketId}/workhoursrecords',
		query: ['page', 'itemsInPage'],
		riskLevel: 'read',
		description: 'List the work hour records of a ticket.',
	},
	'tickets.addRelation': {
		method: 'POST',
		path: '/api/v3/tickets/{ticketId}/relations',
		body: 'json',
		riskLevel: 'write',
		description: 'Link a ticket to another one as parent or child.',
	},
	'tickets.removeRelation': {
		method: 'DELETE',
		path: '/api/v3/tickets/{ticketId}/relations/{relationType}',
		empty: true,
		riskLevel: 'write',
		description:
			'Take the parent or child link off a ticket. Both tickets stay.',
	},
	'tickets.listStatuses': {
		method: 'GET',
		path: '/api/v3/tickets/statuses',
		query: ['page', 'itemsInPage'],
		riskLevel: 'read',
		description:
			'List the ticket statuses of the account, also those it made itself.',
	},
	'tickets.listStatusBehaviors': {
		method: 'GET',
		path: '/api/v3/tickets/statuses/behaviors',
		riskLevel: 'read',
		description: 'List how Atera treats tickets in each kind of status.',
	},
	'workHours.list': {
		method: 'GET',
		path: '/api/v3/workhours',
		query: [
			'page',
			'itemsInPage',
			'startWorkhour',
			'endWorkhour',
			'includeRates',
		],
		riskLevel: 'read',
		description: 'List work hour records of all tickets, or those in a period.',
	},
} as const satisfies Record<string, Route>;
