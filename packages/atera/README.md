# @corsair-dev/atera

Run IT support with Atera: tickets, comments and work hours, monitored agents and devices, alerts, customers, contacts, contracts, products, invoices and custom fields.

## Install

```bash
pnpm add @corsair-dev/atera
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `atera.api.account.get` | `read` | Get the Atera account behind this token: company name, address and time zone. |
| `agents.delete` | `atera.api.agents.delete` | `destructive` | Delete an agent. Atera no longer watches or manages that computer. |
| `agents.get` | `atera.api.agents.get` | `read` | Get one agent. |
| `agents.list` | `atera.api.agents.list` | `read` | List agents: computers and servers with the Atera agent, with their system, hardware and status. |
| `agents.listAvailablePatches` | `atera.api.agents.listAvailablePatches` | `read` | List the patches an agent still lacks, by its DeviceGuid. |
| `agents.listForCustomer` | `atera.api.agents.listForCustomer` | `read` | List the agents of a customer. |
| `agents.listForMachine` | `atera.api.agents.listForMachine` | `read` | List the agents on a computer, by its machine name. |
| `agents.listInstalledPatches` | `atera.api.agents.listInstalledPatches` | `read` | List the patches installed on an agent, by its DeviceGuid. |
| `agents.listInstalledSoftware` | `atera.api.agents.listInstalledSoftware` | `read` | List the software on an agent, by its DeviceGuid. An empty list can also mean that there is no inventory. |
| `agents.setRelations` | `atera.api.agents.setRelations` | `destructive` | Move an agent to a customer, and to a folder if you give one. Another customer unlinks all contacts that are linked to the agent. |
| `alerts.create` | `atera.api.alerts.create` | `write` | Create an alert for a device. Atera sends no email about an alert that is made through the API, so tell people yourself when somebody has to act. |
| `alerts.delete` | `atera.api.alerts.delete` | `destructive` | Delete an alert. |
| `alerts.get` | `atera.api.alerts.get` | `read` | Get one alert. |
| `alerts.list` | `atera.api.alerts.list` | `read` | List alerts, or only those with a status. |
| `alerts.resolve` | `atera.api.alerts.resolve` | `write` | Mark an alert as resolved. It does not fix the cause. |
| `contacts.create` | `atera.api.contacts.create` | `write` | Add a contact to a customer. Look with contacts.list first, so that nobody is added twice. |
| `contacts.delete` | `atera.api.contacts.delete` | `destructive` | Delete a contact. |
| `contacts.get` | `atera.api.contacts.get` | `read` | Get one contact. |
| `contacts.list` | `atera.api.contacts.list` | `read` | List contacts, or search by part of an email or phone number. A part matches every contact that contains it, so compare the whole email yourself. |
| `contacts.setAccess` | `atera.api.contacts.setAccess` | `destructive` | Archive a contact, ignore their messages, move them to another customer, or make them a contact person, who sees all tickets of the customer in the portal. Read the contact with contacts.get afterwards, because Atera does not list Archived and the customer among the fields that can be changed. |
| `contacts.update` | `atera.api.contacts.update` | `write` | Change the name, job title, phone or department of a contact. Atera names first name, last name, job title and phone as the fields that can be changed, so read the contact with contacts.get afterwards when you change another one. |
| `contracts.create` | `atera.api.contracts.create` | `destructive` | Create a contract that decides how a customer is billed. Give the block that belongs to ContractType, such as HourlyContract for Hourly, with all its values. |
| `contracts.get` | `atera.api.contracts.get` | `read` | Get one contract. |
| `contracts.list` | `atera.api.contracts.list` | `read` | List contracts. |
| `contracts.listForCustomer` | `atera.api.contracts.listForCustomer` | `read` | List the contracts of a customer. |
| `contracts.update` | `atera.api.contracts.update` | `destructive` | Change a contract. It changes how the customer is billed. |
| `customers.addAttachment` | `atera.api.customers.addAttachment` | `write` | Attach a file to a customer. |
| `customers.create` | `atera.api.customers.create` | `write` | Add a customer. |
| `customers.createFolder` | `atera.api.customers.createFolder` | `write` | Create a folder for the devices of a customer. Without ThresholdId it takes the threshold profile of the customer. |
| `customers.delete` | `atera.api.customers.delete` | `destructive` | Delete a customer. |
| `customers.get` | `atera.api.customers.get` | `read` | Get one customer. |
| `customers.list` | `atera.api.customers.list` | `read` | List customers, or those that changed since a day. |
| `customers.update` | `atera.api.customers.update` | `write` | Change the name, address, phone, domain or notes of a customer. |
| `customValues.get` | `atera.api.customValues.get` | `read` | Get a custom field value by its own id. |
| `customValues.getForAgent` | `atera.api.customValues.getForAgent` | `read` | Get the value of one custom field of an agent, by the name of the field. |
| `customValues.getForContact` | `atera.api.customValues.getForContact` | `read` | Get the value of one custom field of a contact, by the name of the field. |
| `customValues.getForContract` | `atera.api.customValues.getForContract` | `read` | Get the value of one custom field of a contract, by the name of the field. |
| `customValues.getForCustomer` | `atera.api.customValues.getForCustomer` | `read` | Get the value of one custom field of a customer, by the name of the field. |
| `customValues.getForGenericDevice` | `atera.api.customValues.getForGenericDevice` | `read` | Get the value of one custom field of a generic device, by the name of the field. |
| `customValues.getForHttpDevice` | `atera.api.customValues.getForHttpDevice` | `read` | Get the value of one custom field of an HTTP device, by the name of the field. |
| `customValues.getForSla` | `atera.api.customValues.getForSla` | `read` | Get the value of one custom field of an SLA, by the name of the field. |
| `customValues.getForSnmpDevice` | `atera.api.customValues.getForSnmpDevice` | `read` | Get the value of one custom field of an SNMP device, by the name of the field. |
| `customValues.getForTcpDevice` | `atera.api.customValues.getForTcpDevice` | `read` | Get the value of one custom field of a TCP device, by the name of the field. |
| `customValues.getForTicket` | `atera.api.customValues.getForTicket` | `read` | Get the value of one custom field of a ticket, by the name of the field. |
| `customValues.listFields` | `atera.api.customValues.listFields` | `read` | List the custom fields of the account with their options. |
| `customValues.listForAgent` | `atera.api.customValues.listForAgent` | `read` | List all custom field values of an agent. |
| `customValues.listForContact` | `atera.api.customValues.listForContact` | `read` | List all custom field values of a contact. |
| `customValues.listForContract` | `atera.api.customValues.listForContract` | `read` | List all custom field values of a contract. |
| `customValues.listForCustomer` | `atera.api.customValues.listForCustomer` | `read` | List all custom field values of a customer. |
| `customValues.listForGenericDevice` | `atera.api.customValues.listForGenericDevice` | `read` | List all custom field values of a generic device. |
| `customValues.listForHttpDevice` | `atera.api.customValues.listForHttpDevice` | `read` | List all custom field values of an HTTP device. |
| `customValues.listForSla` | `atera.api.customValues.listForSla` | `read` | List all custom field values of an SLA. |
| `customValues.listForSnmpDevice` | `atera.api.customValues.listForSnmpDevice` | `read` | List all custom field values of an SNMP device. |
| `customValues.listForTcpDevice` | `atera.api.customValues.listForTcpDevice` | `read` | List all custom field values of a TCP device. |
| `customValues.listForTicket` | `atera.api.customValues.listForTicket` | `read` | List all custom field values of a ticket. |
| `customValues.setForAgent` | `atera.api.customValues.setForAgent` | `write` | Set the value of a custom field of an agent. It replaces the value that is there. |
| `customValues.setForContact` | `atera.api.customValues.setForContact` | `write` | Set the value of a custom field of a contact. It replaces the value that is there. |
| `customValues.setForContract` | `atera.api.customValues.setForContract` | `write` | Set the value of a custom field of a contract. It replaces the value that is there. |
| `customValues.setForCustomer` | `atera.api.customValues.setForCustomer` | `write` | Set the value of a custom field of a customer. It replaces the value that is there. |
| `customValues.setForGenericDevice` | `atera.api.customValues.setForGenericDevice` | `write` | Set the value of a custom field of a generic device. It replaces the value that is there. |
| `customValues.setForHttpDevice` | `atera.api.customValues.setForHttpDevice` | `write` | Set the value of a custom field of an HTTP device. It replaces the value that is there. |
| `customValues.setForSla` | `atera.api.customValues.setForSla` | `write` | Set the value of a custom field of an SLA. It replaces the value that is there. |
| `customValues.setForSnmpDevice` | `atera.api.customValues.setForSnmpDevice` | `write` | Set the value of a custom field of an SNMP device. It replaces the value that is there. |
| `customValues.setForTcpDevice` | `atera.api.customValues.setForTcpDevice` | `write` | Set the value of a custom field of a TCP device. It replaces the value that is there. |
| `customValues.setForTicket` | `atera.api.customValues.setForTicket` | `write` | Set the value of a custom field of a ticket. It replaces the value that is there. The account's automation rules can react to it and message the contact. |
| `departments.create` | `atera.api.departments.create` | `write` | Create a department. |
| `departments.delete` | `atera.api.departments.delete` | `destructive` | Delete a department. |
| `departments.get` | `atera.api.departments.get` | `read` | Get one department. |
| `departments.list` | `atera.api.departments.list` | `read` | List departments. |
| `departments.update` | `atera.api.departments.update` | `write` | Change the name or description of a department. |
| `devices.createGeneric` | `atera.api.devices.createGeneric` | `destructive` | Add a device to watch by ping. With Monitored true, an agent starts to check it. |
| `devices.createHttp` | `atera.api.devices.createHttp` | `destructive` | Add a website to watch, with a text its page has to hold. With Monitored true, an agent starts to check it. |
| `devices.createSnmp` | `atera.api.devices.createSnmp` | `destructive` | Add a device to watch over SNMP version 1 or 2. With Monitored true, an agent starts to check it. |
| `devices.createSnmpV3` | `atera.api.devices.createSnmpV3` | `destructive` | Add a device to watch over SNMP version 3, with its user name and passwords. With Monitored true, an agent starts to check it. |
| `devices.createTcp` | `atera.api.devices.createTcp` | `destructive` | Add a device and the TCP ports to watch. With Monitored true, an agent starts to check it. |
| `devices.deleteGeneric` | `atera.api.devices.deleteGeneric` | `destructive` | Delete a device that is watched by ping. It is no longer watched. |
| `devices.deleteHttp` | `atera.api.devices.deleteHttp` | `destructive` | Delete a website that is watched. It is no longer watched. |
| `devices.deleteSnmp` | `atera.api.devices.deleteSnmp` | `destructive` | Delete a device that is watched over SNMP. It is no longer watched. |
| `devices.deleteTcp` | `atera.api.devices.deleteTcp` | `destructive` | Delete a device whose TCP ports are watched. It is no longer watched. |
| `devices.getGeneric` | `atera.api.devices.getGeneric` | `read` | Get one device that is watched by ping. |
| `devices.getHttp` | `atera.api.devices.getHttp` | `read` | Get one website that is watched. |
| `devices.getSnmp` | `atera.api.devices.getSnmp` | `read` | Get one device that is watched over SNMP. Its community name is left out. |
| `devices.getSnmpByGuid` | `atera.api.devices.getSnmpByGuid` | `read` | Get one device that is watched over SNMP by its device GUID. Its community name is left out. |
| `devices.getTcp` | `atera.api.devices.getTcp` | `read` | Get one device whose TCP ports are watched. |
| `devices.listGeneric` | `atera.api.devices.listGeneric` | `read` | List every device that is watched by ping, or those of a customer or of the agent that watches them. |
| `devices.listHttp` | `atera.api.devices.listHttp` | `read` | List every website that is watched, or those of a customer or of the agent that watches them. |
| `devices.listSnmp` | `atera.api.devices.listSnmp` | `read` | List every device that is watched over SNMP, or those of a customer or of the agent that watches them. Its community name is left out. |
| `devices.listTcp` | `atera.api.devices.listTcp` | `read` | List every device whose TCP ports are watched, or those of a customer or of the agent that watches them. |
| `expenses.create` | `atera.api.expenses.create` | `write` | Add an expense to the price list. |
| `expenses.delete` | `atera.api.expenses.delete` | `destructive` | Delete an expense. |
| `expenses.get` | `atera.api.expenses.get` | `read` | Get one expense. |
| `expenses.list` | `atera.api.expenses.list` | `read` | List expenses that can be billed, with their price. |
| `expenses.update` | `atera.api.expenses.update` | `destructive` | Change an expense, its price or whether it is archived. |
| `invoices.get` | `atera.api.invoices.get` | `read` | Get one invoice by its number, with its lines. |
| `invoices.list` | `atera.api.invoices.list` | `read` | List invoices, or those with a date in a range. |
| `knowledgeBase.list` | `atera.api.knowledgeBase.list` | `read` | List the articles of the knowledge base with their text. |
| `products.create` | `atera.api.products.create` | `write` | Add a product to the price list. |
| `products.delete` | `atera.api.products.delete` | `destructive` | Delete a product. |
| `products.get` | `atera.api.products.get` | `read` | Get one product. |
| `products.list` | `atera.api.products.list` | `read` | List products with their price. |
| `products.update` | `atera.api.products.update` | `destructive` | Change a product, its price or whether it is archived. |
| `robin.getConfiguration` | `atera.api.robin.getConfiguration` | `read` | Get how Robin, the AI agent of Atera, is set up: channels, what it may do and what it knows. |
| `tickets.addContactComment` | `atera.api.tickets.addContactComment` | `destructive` | Add a comment in the name of a contact. The account's automation rules may message the contact. |
| `tickets.addInternalNote` | `atera.api.tickets.addInternalNote` | `write` | Add an internal comment of a technician to a ticket. The contact does not see it. |
| `tickets.addRelation` | `atera.api.tickets.addRelation` | `write` | Link a ticket to another one as parent or child. |
| `tickets.addWorkHours` | `atera.api.tickets.addWorkHours` | `destructive` | Record work on a ticket. With Billiable true it counts towards what the customer is billed, at the rate of RateID. The API cannot take it back. Atera does not say in which time zone it reads the times, so check with tickets.listWorkHours what was stored. |
| `tickets.create` | `atera.api.tickets.create` | `destructive` | Create a ticket for a contact. Atera has a preset rule that emails the contact about a new ticket. With EndUserEmail and a name instead of EndUserID, a new contact is made. TechnicianContactID -1 hands the ticket to Autopilot, which then answers the contact by itself. |
| `tickets.delete` | `atera.api.tickets.delete` | `destructive` | Delete a ticket. |
| `tickets.get` | `atera.api.tickets.get` | `read` | Get one ticket. |
| `tickets.getBillableDuration` | `atera.api.tickets.getBillableDuration` | `read` | Get the billable time of a ticket. |
| `tickets.getNonBillableDuration` | `atera.api.tickets.getNonBillableDuration` | `read` | Get the time of a ticket that is not billed. |
| `tickets.getWorkHours` | `atera.api.tickets.getWorkHours` | `read` | Get the billable and other work hours of a ticket in total. |
| `tickets.list` | `atera.api.tickets.list` | `read` | List tickets, or filter by customer and status. |
| `tickets.listAttachments` | `atera.api.tickets.listAttachments` | `read` | List the files of a ticket as links. |
| `tickets.listBillableDurations` | `atera.api.tickets.listBillableDurations` | `read` | Get the billable time of several tickets. |
| `tickets.listComments` | `atera.api.tickets.listComments` | `read` | List the comments of a ticket. |
| `tickets.listModified` | `atera.api.tickets.listModified` | `read` | List tickets that changed since a time in UTC, oldest change first. Without date it starts today. |
| `tickets.listResolved` | `atera.api.tickets.listResolved` | `read` | List resolved and closed tickets. |
| `tickets.listStatusBehaviors` | `atera.api.tickets.listStatusBehaviors` | `read` | List how Atera treats tickets in each kind of status. |
| `tickets.listStatuses` | `atera.api.tickets.listStatuses` | `read` | List the ticket statuses of the account, also those it made itself. |
| `tickets.listTags` | `atera.api.tickets.listTags` | `read` | List the tags of a ticket. |
| `tickets.listWithoutComments` | `atera.api.tickets.listWithoutComments` | `read` | List tickets that nobody has commented on. |
| `tickets.listWorkHours` | `atera.api.tickets.listWorkHours` | `read` | List the work hour records of a ticket. |
| `tickets.removeRelation` | `atera.api.tickets.removeRelation` | `write` | Take the parent or child link off a ticket. Both tickets stay. |
| `tickets.reply` | `atera.api.tickets.reply` | `destructive` | Add a comment of a technician that the contact can see. The account's automation rules may message the contact. |
| `tickets.setStatus` | `atera.api.tickets.setStatus` | `destructive` | Set the status of a ticket, by a name from tickets.listStatuses. Atera may email the contact about it. Deleted and Merged are refused: to delete a ticket, use tickets.delete. |
| `tickets.summarizeSiteDurations` | `atera.api.tickets.summarizeSiteDurations` | `read` | Add up the billable hours of several tickets, on site and off site. |
| `tickets.update` | `atera.api.tickets.update` | `write` | Change the title, type, priority, impact or technician of a ticket. Atera may email the contact about the change. For the status use tickets.setStatus. |
| `workHours.list` | `atera.api.workHours.list` | `read` | List work hour records of all tickets, or those in a period. |

## Auth

In Atera, open Admin > Data management > API as an admin and choose New token. Give it the permissions you need for each domain, allow all IP addresses or those of your server, and copy the token, which is shown only once.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/atera

## License

Apache-2.0
