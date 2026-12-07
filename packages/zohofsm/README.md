# @corsair-dev/zohofsm

Zoho FSM v1 field service requests, estimates, orders, appointments, customers and notifications.

## Install

```bash
pnpm add @corsair-dev/zohofsm
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `appointments.approveRejectServiceAppointment` | `zohofsm.api.appointments.approveRejectServiceAppointment` | `destructive` | Approve/Reject a Service Appointment. |
| `appointments.create` | `zohofsm.api.appointments.create` | `write` | Create an Appointment. |
| `appointments.delete` | `zohofsm.api.appointments.delete` | `destructive` | Delete a Service Appointment. |
| `appointments.dispatchAppointment` | `zohofsm.api.appointments.dispatchAppointment` | `destructive` | Dispatch an Appointment. |
| `appointments.get` | `zohofsm.api.appointments.get` | `read` | Get a Service Appointment. |
| `appointments.list` | `zohofsm.api.appointments.list` | `read` | List Service Appointments. |
| `appointments.reschedule` | `zohofsm.api.appointments.reschedule` | `destructive` | Reschedule an Appointment. |
| `appointments.scheduleAppointment` | `zohofsm.api.appointments.scheduleAppointment` | `destructive` | Schedule an Appointment. |
| `appointments.update` | `zohofsm.api.appointments.update` | `destructive` | Edit an Appointment. |
| `assets.create` | `zohofsm.api.assets.create` | `write` | Create an Asset. |
| `assets.delete` | `zohofsm.api.assets.delete` | `destructive` | Delete an Asset. |
| `assets.get` | `zohofsm.api.assets.get` | `read` | Get an Asset. |
| `assets.list` | `zohofsm.api.assets.list` | `read` | List Assets. |
| `assets.update` | `zohofsm.api.assets.update` | `write` | Edit an Asset. |
| `companies.create` | `zohofsm.api.companies.create` | `write` | Create a Company. |
| `companies.delete` | `zohofsm.api.companies.delete` | `destructive` | Delete a Company. |
| `companies.get` | `zohofsm.api.companies.get` | `read` | Get a Company. |
| `companies.list` | `zohofsm.api.companies.list` | `read` | List Companies. |
| `companies.update` | `zohofsm.api.companies.update` | `write` | Edit a Company. |
| `contacts.create` | `zohofsm.api.contacts.create` | `write` | Create a Contact. |
| `contacts.delete` | `zohofsm.api.contacts.delete` | `destructive` | Delete a Contact. |
| `contacts.get` | `zohofsm.api.contacts.get` | `read` | Get a Contact. |
| `contacts.list` | `zohofsm.api.contacts.list` | `read` | List Contacts. |
| `contacts.update` | `zohofsm.api.contacts.update` | `write` | Edit a Contact. |
| `estimates.create` | `zohofsm.api.estimates.create` | `write` | Create an Estimate. |
| `estimates.delete` | `zohofsm.api.estimates.delete` | `destructive` | Delete an Estimate. |
| `estimates.get` | `zohofsm.api.estimates.get` | `read` | Get an Estimate. |
| `estimates.list` | `zohofsm.api.estimates.list` | `read` | List Estimates. |
| `estimates.update` | `zohofsm.api.estimates.update` | `destructive` | Edit an Estimate. |
| `invoices.create` | `zohofsm.api.invoices.create` | `write` | Create an Invoice. |
| `invoices.list` | `zohofsm.api.invoices.list` | `read` | List Invoices. |
| `invoices.sendInvoice` | `zohofsm.api.invoices.sendInvoice` | `destructive` | Send an Invoice. |
| `notifications.send` | `zohofsm.api.notifications.send` | `destructive` | Create a Notification. |
| `requests.create` | `zohofsm.api.requests.create` | `write` | Create a Request. |
| `requests.delete` | `zohofsm.api.requests.delete` | `destructive` | Delete a Request. |
| `requests.get` | `zohofsm.api.requests.get` | `read` | Get a Request. |
| `requests.list` | `zohofsm.api.requests.list` | `read` | List Requests. |
| `requests.transitions` | `zohofsm.api.requests.transitions` | `read` | List Request Transitions. |
| `requests.update` | `zohofsm.api.requests.update` | `write` | Edit a Request. |
| `services.create` | `zohofsm.api.services.create` | `write` | Create a Service/Part. |
| `services.delete` | `zohofsm.api.services.delete` | `destructive` | Delete a Service/Part. |
| `services.get` | `zohofsm.api.services.get` | `read` | Get a Service/Part. |
| `services.list` | `zohofsm.api.services.list` | `read` | List Services/Parts. |
| `services.update` | `zohofsm.api.services.update` | `write` | Edit a Service/Part. |
| `users.assignSkillUser` | `zohofsm.api.users.assignSkillUser` | `write` | Assign Skill To User. |
| `users.assignTerritoryUser` | `zohofsm.api.users.assignTerritoryUser` | `write` | Assign Territory to User. |
| `users.create` | `zohofsm.api.users.create` | `write` | Create An User. |
| `users.delete` | `zohofsm.api.users.delete` | `destructive` | Delete Skill of a User. |
| `users.fetchAvailableServiceResources` | `zohofsm.api.users.fetchAvailableServiceResources` | `read` | Fetch Available Service Resources. |
| `users.fetchAvailableTimeSlots` | `zohofsm.api.users.fetchAvailableTimeSlots` | `read` | Fetch Available Time Slots. |
| `users.fetchSkillsUser` | `zohofsm.api.users.fetchSkillsUser` | `read` | Fetch Skills of a User. |
| `users.fetchTerritoriesUser` | `zohofsm.api.users.fetchTerritoriesUser` | `read` | Fetch Territories of a User. |
| `users.fetchUserLocation` | `zohofsm.api.users.fetchUserLocation` | `read` | Fetch User Location. |
| `users.get` | `zohofsm.api.users.get` | `read` | Get an User. |
| `users.list` | `zohofsm.api.users.list` | `read` | List Users. |
| `users.update` | `zohofsm.api.users.update` | `write` | Edit an User. |
| `users.updateSkillUser` | `zohofsm.api.users.updateSkillUser` | `write` | Update Skill of a User. |
| `users.updateTerritoryUser` | `zohofsm.api.users.updateTerritoryUser` | `write` | Update Territory of a User. |
| `users.updateUserLocation` | `zohofsm.api.users.updateUserLocation` | `write` | Update User Location. |
| `workOrders.create` | `zohofsm.api.workOrders.create` | `write` | Create a Work Order. |
| `workOrders.delete` | `zohofsm.api.workOrders.delete` | `destructive` | Delete a Work Order. |
| `workOrders.get` | `zohofsm.api.workOrders.get` | `read` | Get a Work Order. |
| `workOrders.list` | `zohofsm.api.workOrders.list` | `read` | List Work Orders. |
| `workOrders.update` | `zohofsm.api.workOrders.update` | `destructive` | Edit a Work Order. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/zohofsm

## License

Apache-2.0
