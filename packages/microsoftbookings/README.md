# @corsair-dev/microsoftbookings

Connect Microsoft Bookings to Corsair with 34 operations.

## Install

```bash
pnpm add @corsair-dev/microsoftbookings
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `appointments.cancel` | `microsoftbookings.api.appointments.cancel` | `destructive` | Invoke action cancel. |
| `appointments.create` | `microsoftbookings.api.appointments.create` | `destructive` | Create bookingAppointment. |
| `appointments.delete` | `microsoftbookings.api.appointments.delete` | `destructive` | Delete bookingAppointment. |
| `appointments.get` | `microsoftbookings.api.appointments.get` | `read` | Get bookingAppointment. |
| `appointments.list` | `microsoftbookings.api.appointments.list` | `read` | List appointments in Microsoft Bookings using the documented API. |
| `appointments.listCalendarView` | `microsoftbookings.api.appointments.listCalendarView` | `read` | List business calendarView. |
| `appointments.update` | `microsoftbookings.api.appointments.update` | `destructive` | Update bookingAppointment. |
| `bookingBusinesses.create` | `microsoftbookings.api.bookingBusinesses.create` | `write` | Create bookingBusiness. |
| `bookingBusinesses.delete` | `microsoftbookings.api.bookingBusinesses.delete` | `destructive` | Delete bookingBusiness. |
| `bookingBusinesses.get` | `microsoftbookings.api.bookingBusinesses.get` | `read` | Get bookingBusiness in Microsoft Bookings using the documented API. |
| `bookingBusinesses.list` | `microsoftbookings.api.bookingBusinesses.list` | `read` | List bookingBusinesses. |
| `bookingBusinesses.publish` | `microsoftbookings.api.bookingBusinesses.publish` | `destructive` | Invoke action publish. |
| `bookingBusinesses.unpublish` | `microsoftbookings.api.bookingBusinesses.unpublish` | `write` | Invoke action unpublish. |
| `bookingBusinesses.update` | `microsoftbookings.api.bookingBusinesses.update` | `write` | Update bookingbusiness. |
| `customers.create` | `microsoftbookings.api.customers.create` | `write` | Create bookingCustomer. |
| `customers.delete` | `microsoftbookings.api.customers.delete` | `destructive` | Delete bookingCustomer. |
| `customers.get` | `microsoftbookings.api.customers.get` | `read` | Get bookingCustomer in Microsoft Bookings using the documented API. |
| `customers.list` | `microsoftbookings.api.customers.list` | `read` | List customers in Microsoft Bookings using the documented API. |
| `customers.update` | `microsoftbookings.api.customers.update` | `write` | Update bookingCustomer. |
| `customQuestions.create` | `microsoftbookings.api.customQuestions.create` | `write` | Create bookingCustomQuestion. |
| `customQuestions.delete` | `microsoftbookings.api.customQuestions.delete` | `destructive` | Delete bookingCustomQuestion. |
| `customQuestions.get` | `microsoftbookings.api.customQuestions.get` | `read` | Get bookingCustomQuestion. |
| `customQuestions.list` | `microsoftbookings.api.customQuestions.list` | `read` | List customQuestions. |
| `customQuestions.update` | `microsoftbookings.api.customQuestions.update` | `write` | Update bookingCustomQuestion. |
| `services.create` | `microsoftbookings.api.services.create` | `write` | Create bookingService. |
| `services.delete` | `microsoftbookings.api.services.delete` | `destructive` | Delete bookingService. |
| `services.get` | `microsoftbookings.api.services.get` | `read` | Get bookingService in Microsoft Bookings using the documented API. |
| `services.list` | `microsoftbookings.api.services.list` | `read` | List services in Microsoft Bookings using the documented API. |
| `services.update` | `microsoftbookings.api.services.update` | `write` | Update bookingservice. |
| `staffMembers.create` | `microsoftbookings.api.staffMembers.create` | `destructive` | Create bookingStaffMember. |
| `staffMembers.delete` | `microsoftbookings.api.staffMembers.delete` | `destructive` | Delete bookingStaffMember. |
| `staffMembers.get` | `microsoftbookings.api.staffMembers.get` | `read` | Get bookingStaffMember. |
| `staffMembers.list` | `microsoftbookings.api.staffMembers.list` | `read` | List staffMembers in Microsoft Bookings using the documented API. |
| `staffMembers.update` | `microsoftbookings.api.staffMembers.update` | `write` | Update bookingstaffmember. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/microsoftbookings

## License

Apache-2.0
