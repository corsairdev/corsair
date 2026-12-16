# @corsair-dev/athenahealth

Manage athenaOne practice information, scheduling, patients, providers and FHIR event subscriptions.

## Install

```bash
pnpm add @corsair-dev/athenahealth
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `appointmentNotes.create` | `athenahealth.api.appointmentNotes.create` | `destructive` | Create appointment note. |
| `appointmentNotes.delete` | `athenahealth.api.appointmentNotes.delete` | `destructive` | Delete appointment note. |
| `appointmentNotes.list` | `athenahealth.api.appointmentNotes.list` | `read` | Get all appointment notes. |
| `appointmentNotes.update` | `athenahealth.api.appointmentNotes.update` | `destructive` | Update appointment note. |
| `appointments.book` | `athenahealth.api.appointments.book` | `destructive` | Book an open appointment slot for a patient. The practice can send a confirmation email. |
| `appointments.cancel` | `athenahealth.api.appointments.cancel` | `destructive` | Cancel a patient’s booked appointment. |
| `appointments.cancelCheckIn` | `athenahealth.api.appointments.cancelCheckIn` | `destructive` | Cancel appointment check-in process. |
| `appointments.checkIn` | `athenahealth.api.appointments.checkIn` | `destructive` | Check in this appointment. |
| `appointments.checkOut` | `athenahealth.api.appointments.checkOut` | `destructive` | Complete appointment check-out process. |
| `appointments.createSlot` | `athenahealth.api.appointments.createSlot` | `destructive` | Create a new appointment slot. |
| `appointments.deleteOpen` | `athenahealth.api.appointments.deleteOpen` | `destructive` | Delete an open appointment slot from the provider’s calendar. |
| `appointments.get` | `athenahealth.api.appointments.get` | `read` | Get appointment details. |
| `appointments.getCheckIn` | `athenahealth.api.appointments.getCheckIn` | `read` | Returns the list of conditions required before check-in. |
| `appointments.getConfirmation` | `athenahealth.api.appointments.getConfirmation` | `read` | Get appointment confirmation status. |
| `appointments.listBooked` | `athenahealth.api.appointments.listBooked` | `read` | Get list of booked appointments. |
| `appointments.listBookedByDepartment` | `athenahealth.api.appointments.listBookedByDepartment` | `read` | Get list of booked appointments for multiple departments and providers. |
| `appointments.listBookedByIds` | `athenahealth.api.appointments.listBookedByIds` | `read` | Get list of booked appointments by passing multiple appointmentids. |
| `appointments.listOpen` | `athenahealth.api.appointments.listOpen` | `read` | Get list of open appointment slots. |
| `appointments.reschedule` | `athenahealth.api.appointments.reschedule` | `destructive` | Move a patient’s appointment to a new open slot. The move can trigger practice notifications. |
| `appointments.setFrozen` | `athenahealth.api.appointments.setFrozen` | `destructive` | Freeze appointment slot. |
| `appointments.startCheckIn` | `athenahealth.api.appointments.startCheckIn` | `destructive` | Initiate appointment check-in process. |
| `appointments.updateBooked` | `athenahealth.api.appointments.updateBooked` | `destructive` | Update booked appointment. |
| `appointments.updateConfirmation` | `athenahealth.api.appointments.updateConfirmation` | `destructive` | Update appointment confirmation status. |
| `appointmentTypes.get` | `athenahealth.api.appointmentTypes.get` | `read` | Get one appointment type. |
| `appointmentTypes.list` | `athenahealth.api.appointmentTypes.list` | `read` | Get list of appointment types. |
| `appointmentTypes.listCancellationReasons` | `athenahealth.api.appointmentTypes.listCancellationReasons` | `read` | Get list of appointment cancellation reasons. |
| `appointmentTypes.listConfirmationStatuses` | `athenahealth.api.appointmentTypes.listConfirmationStatuses` | `read` | Get list of appointment confirmation statuses. |
| `appointmentTypes.listExistingPatientReasons` | `athenahealth.api.appointmentTypes.listExistingPatientReasons` | `read` | Get list of appointment reasons for existing patients. |
| `appointmentTypes.listNewPatientReasons` | `athenahealth.api.appointmentTypes.listNewPatientReasons` | `read` | Get list of appointment reasons for new patients. |
| `appointmentTypes.listReasons` | `athenahealth.api.appointmentTypes.listReasons` | `read` | Get list of appointment reasons. |
| `departments.checkInRequired` | `athenahealth.api.departments.checkInRequired` | `read` | Get list of required fields for patient check-in. |
| `departments.get` | `athenahealth.api.departments.get` | `read` | Get specific department information. |
| `departments.list` | `athenahealth.api.departments.list` | `read` | Get list of all departments. |
| `patients.get` | `athenahealth.api.patients.get` | `read` | Get specific patient record. |
| `patients.list` | `athenahealth.api.patients.list` | `read` | Get list of patients for a practice. |
| `patients.listAppointments` | `athenahealth.api.patients.listAppointments` | `read` | Get list of patient's appointments. |
| `patients.listInsurance` | `athenahealth.api.patients.listInsurance` | `read` | Get patient's insurance packages. |
| `practice.get` | `athenahealth.api.practice.get` | `read` | Get list of practice(s), athena-products enabled for the user. |
| `practice.ping` | `athenahealth.api.practice.ping` | `read` | Return an acknowledgement that request was received and that this API key has access to the given practice. |
| `providers.get` | `athenahealth.api.providers.get` | `read` | Get information of given provider. |
| `providers.getClinical` | `athenahealth.api.providers.getClinical` | `read` | Get information on given clinical provider. |
| `providers.getReferring` | `athenahealth.api.providers.getReferring` | `read` | Get information of given referring provider. |
| `providers.list` | `athenahealth.api.providers.list` | `read` | Get list of all providers. |
| `providers.listReferring` | `athenahealth.api.providers.listReferring` | `read` | Get list of referring providers. |
| `providers.listSpecialties` | `athenahealth.api.providers.listSpecialties` | `read` | Get reference list of provider-specialties. |
| `providers.listTypes` | `athenahealth.api.providers.listTypes` | `read` | Get list of provider-types. |
| `providers.searchClinical` | `athenahealth.api.providers.searchClinical` | `read` | Get list of clinical providers - matching given criteria. |
| `reference.listCustomFields` | `athenahealth.api.reference.listCustomFields` | `read` | Get practice's list of custom-fields. |
| `reference.listIndustries` | `athenahealth.api.reference.listIndustries` | `read` | Get reference list of industries and their codes. |
| `reference.listLanguages` | `athenahealth.api.reference.listLanguages` | `read` | Get reference list of languages. |
| `reference.listOccupations` | `athenahealth.api.reference.listOccupations` | `read` | Get reference list of occupations and their codes. |
| `reference.listPatientLocations` | `athenahealth.api.reference.listPatientLocations` | `read` | Get reference list of patient locations. |
| `reference.listReferralSources` | `athenahealth.api.reference.listReferralSources` | `read` | Get list of referral sources. |
| `reference.listStates` | `athenahealth.api.reference.listStates` | `read` | Get reference list of all states (enabled in athenaNet). |
| `reference.listTopInsurancePackages` | `athenahealth.api.reference.listTopInsurancePackages` | `read` | Get list of top insurance packages. |
| `subscriptions.create` | `athenahealth.api.subscriptions.create` | `destructive` | Create an authenticated, ID-only FHIR event subscription for a topic. |
| `subscriptions.delete` | `athenahealth.api.subscriptions.delete` | `destructive` | Deactivate a FHIR event subscription by ID using Athenahealth’s soft-delete endpoint. |
| `subscriptions.get` | `athenahealth.api.subscriptions.get` | `read` | Read a subscription by ID. |
| `subscriptions.list` | `athenahealth.api.subscriptions.list` | `read` | List all subscriptions. |
| `subscriptions.listTopics` | `athenahealth.api.subscriptions.listTopics` | `read` | Discover available subscription topics. |
| `subscriptions.update` | `athenahealth.api.subscriptions.update` | `destructive` | Update filters and configuration for a FHIR event subscription. To change the callback URL, delete the subscription and create a replacement. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/athenahealth

## License

Apache-2.0
