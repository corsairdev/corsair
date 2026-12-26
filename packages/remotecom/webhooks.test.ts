import { createHash, createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { remotecom } from './index';
import { webhookContract, webhookSchemas } from './webhooks';

// The key, body, time and signature in Remote's guide "Verifying Webhooks".
const secret = 'wkyzvs764ifdrpct2naqhksmq4';
const rawBody =
	'{"company_id":"9e88cdac-4e57-46ca-a5a8-580150935cd8","completed_task":{"action":"identity_verification","completed_at":"2023-02-16T07:52:26Z","description":"To help us keep you and our platform safe.","name":"Verify your identity","required":true,"status":"completed"},"employment_id":"b6e66f7c-9026-4afc-9f43-37bb31a8e509","event_type":"employment.onboarding_task.completed"}';
const time = '1677816097219';
const signature =
	'e3f4092f158983aea32ab25f6fecc59f64b26d45fadbed6409893f3a882abef7';
beforeEach(() => jest.spyOn(Date, 'now').mockReturnValue(Number(time)));
const headersFor = (body: string, value?: string, at = time) => ({
	'X-Remote-Timestamp': at,
	'X-Remote-Signature':
		value ??
		createHmac('sha256', secret)
			.update(body + ':' + at)
			.digest('hex'),
});
const request = (body = rawBody, value = signature, at = time) => ({
	url: 'https://example.org/hook',
	query: {},
	rawBody: body,
	headers: headersFor(body, value, at),
});

it("accepts the delivery in Remote's guide and refuses anything else", () => {
	expect(webhookContract.verify(request(), secret)).toBe(true);
	expect(webhookContract.eventName(request())).toBe('onboarding.taskCompleted');
	expect(webhookContract.verify(request(rawBody + ' '), secret)).toBe(false);
	expect(
		webhookContract.verify(
			request(rawBody, signature, '1677816097220'),
			secret,
		),
	).toBe(false);
	expect(webhookContract.verify(request(), 'other')).toBe(false);
	expect(webhookContract.verify(request(), '')).toBe(false);
	for (const bad of ['', 'abc', signature.slice(2)])
		expect(webhookContract.verify(request(rawBody, bad), secret)).toBe(false);
	jest.spyOn(Date, 'now').mockReturnValue(Number(time) + 300_001);
	expect(webhookContract.verify(request(), secret)).toBe(false);
});

// The examples in Remote's API document.
const cases: [string, string, Record<string, unknown>][] = [
	[
		'timeOff',
		'requested',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			event_type: 'timeoff.requested',
			timeoff_id: '0073fcb5-b669-4e4a-b963-2a47744e75a1',
		},
	],
	[
		'timeOff',
		'approved',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			event_type: 'timeoff.approved',
			timeoff_id: '0073fcb5-b669-4e4a-b963-2a47744e75a1',
		},
	],
	[
		'timeOff',
		'declined',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			event_type: 'timeoff.declined',
			timeoff_id: '0073fcb5-b669-4e4a-b963-2a47744e75a1',
		},
	],
	[
		'timeOff',
		'canceled',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			event_type: 'timeoff.canceled',
			timeoff_id: '0073fcb5-b669-4e4a-b963-2a47744e75a1',
		},
	],
	[
		'timeOff',
		'cancellationRequested',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			event_type: 'timeoff.cancellation_requested',
			timeoff_id: '0073fcb5-b669-4e4a-b963-2a47744e75a1',
		},
	],
	[
		'timeOff',
		'updated',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			event_type: 'timeoff.updated',
			timeoff_id: '0073fcb5-b669-4e4a-b963-2a47744e75a1',
		},
	],
	[
		'timeOff',
		'dateChanged',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			event_type: 'timeoff.date_changed',
			timeoff_id: '0073fcb5-b669-4e4a-b963-2a47744e75a1',
		},
	],
	[
		'timeOff',
		'started',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			event_type: 'timeoff.started',
			timeoff_id: '0073fcb5-b669-4e4a-b963-2a47744e75a1',
		},
	],
	[
		'timeOff',
		'taken',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			event_type: 'timeoff.taken',
			timeoff_id: '0073fcb5-b669-4e4a-b963-2a47744e75a1',
		},
	],
	[
		'expenses',
		'submitted',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			event_type: 'expense.submitted',
			expense_id: '129d02bc-dd6a-11ed-ac99-cb057df06a33',
		},
	],
	[
		'expenses',
		'approved',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			event_type: 'expense.approved',
			expense_id: '129d02bc-dd6a-11ed-ac99-cb057df06a33',
		},
	],
	[
		'expenses',
		'declined',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			event_type: 'expense.declined',
			expense_id: '129d02bc-dd6a-11ed-ac99-cb057df06a33',
		},
	],
	[
		'expenses',
		'reimbursed',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			event_type: 'expense.reimbursed',
			expense_id: '129d02bc-dd6a-11ed-ac99-cb057df06a33',
		},
	],
	[
		'expenses',
		'updated',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			event_type: 'expense.updated',
			expense_id: '129d02bc-dd6a-11ed-ac99-cb057df06a33',
		},
	],
	[
		'expenses',
		'deleted',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			event_type: 'expense.deleted',
			expense_id: '129d02bc-dd6a-11ed-ac99-cb057df06a33',
		},
	],
	[
		'timesheets',
		'submitted',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			event_type: 'timesheet.submitted',
			timesheet_id: '0073fcb5-b669-4e4a-b963-2a47744e75a1',
		},
	],
	[
		'payslips',
		'released',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '45b34922-2590-43a0-ac05-ad23834adb8f',
			event_type: 'payslip.released',
			payslip_id: '86e56288-ca62-11ed-9702-a703c40b6c0d',
		},
	],
	[
		'incentives',
		'created',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			event_type: 'incentive.created',
			incentive_id: '129d02bc-dd6a-11ed-ac99-cb057df06a33',
		},
	],
	[
		'incentives',
		'updated',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			event_type: 'incentive.updated',
			incentive_id: '129d02bc-dd6a-11ed-ac99-cb057df06a33',
		},
	],
	[
		'incentives',
		'deleted',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			event_type: 'incentive.deleted',
			incentive_id: '129d02bc-dd6a-11ed-ac99-cb057df06a33',
		},
	],
	[
		'incentives',
		'processingStarted',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			event_type: 'incentive.processing_started',
			incentive_id: '129d02bc-dd6a-11ed-ac99-cb057df06a33',
		},
	],
	[
		'incentives',
		'paid',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2610f814-b08e-4c8e-8c4d-ddbcc4692d99',
			event_type: 'incentive.paid',
			incentive_id: '0078fcb5-b669-4e4a-b963-2a47744e75a1',
		},
	],
	[
		'contractorInvoices',
		'issued',
		{
			company_id: '123-example',
			contractor_invoice_id: '123-example',
			employment_id: '123-example',
			event_type: 'contractor_invoice.issued',
		},
	],
	[
		'contractorInvoices',
		'employerPaid',
		{
			company_id: '123-example',
			contractor_invoice_id: '123-example',
			employment_id: '123-example',
			event_type: 'contractor_invoice.employer_paid',
		},
	],
	[
		'contractorInvoices',
		'paymentInitiated',
		{
			company_id: '123-example',
			contractor_invoice_id: '123-example',
			employment_id: '123-example',
			event_type: 'contractor_invoice.payment_initiated',
		},
	],
	[
		'contractorInvoices',
		'paidOut',
		{
			company_id: '123-example',
			contractor_invoice_id: '123-example',
			employment_id: '123-example',
			event_type: 'contractor_invoice.paid_out',
		},
	],
	[
		'contractorInvoices',
		'payOutFailed',
		{
			company_id: '123-example',
			contractor_invoice_id: '123-example',
			employment_id: '123-example',
			event_type: 'contractor_invoice.pay_out_failed',
		},
	],
	[
		'contractorInvoices',
		'fundsReturned',
		{
			company_id: '123-example',
			contractor_invoice_id: '123-example',
			employment_id: '123-example',
			event_type: 'contractor_invoice.funds_returned',
		},
	],
	[
		'billing',
		'issued',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			event_type: 'billing_document.issued',
		},
	],
	[
		'offboardings',
		'submitted',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			event_type: 'offboarding.submitted',
			offboarding_id: 'ba310525-9282-40c9-8977-14d844bf891a',
			offboarding_request_id: '0073fcb5-b669-4e4a-b963-2a47744e75a1',
		},
	],
	[
		'offboardings',
		'reviewStarted',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			event_type: 'offboarding.review_started',
			offboarding_id: 'ba310525-9282-40c9-8977-14d844bf891a',
			offboarding_request_id: '0073fcb5-b669-4e4a-b963-2a47744e75a1',
		},
	],
	[
		'offboardings',
		'submittedToPayroll',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			event_type: 'offboarding.submitted_to_payroll',
			offboarding_id: 'ba310525-9282-40c9-8977-14d844bf891a',
			offboarding_request_id: '0073fcb5-b669-4e4a-b963-2a47744e75a1',
		},
	],
	[
		'offboardings',
		'completed',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			event_type: 'offboarding.completed',
			offboarding_id: 'ba310525-9282-40c9-8977-14d844bf891a',
			offboarding_request_id: '0073fcb5-b669-4e4a-b963-2a47744e75a1',
		},
	],
	[
		'offboardings',
		'deleted',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			event_type: 'offboarding.deleted',
			offboarding_id: '1e74fdc2-7420-4eef-ab0a-b794cbbef4e1',
			offboarding_request_id: 'ba310525-9282-40c9-8977-14d844bf891a',
		},
	],
	[
		'contractAmendments',
		'submitted',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			employment_request_id: '129d02bc-dd6a-11ed-ac99-cb057df06a33',
			event_type: 'contract_amendment.submitted',
		},
	],
	[
		'contractAmendments',
		'reviewStarted',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			employment_request_id: '129d02bc-dd6a-11ed-ac99-cb057df06a33',
			event_type: 'contract_amendment.review_started',
		},
	],
	[
		'contractAmendments',
		'done',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			employment_request_id: '129d02bc-dd6a-11ed-ac99-cb057df06a33',
			event_type: 'contract_amendment.done',
		},
	],
	[
		'contractAmendments',
		'canceled',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			employment_request_id: '129d02bc-dd6a-11ed-ac99-cb057df06a33',
			event_type: 'contract_amendment.canceled',
		},
	],
	[
		'contractAmendments',
		'deleted',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			employment_request_id: '129d02bc-dd6a-11ed-ac99-cb057df06a33',
			event_type: 'contract_amendment.deleted',
		},
	],
	[
		'contracts',
		'activeContractUpdated',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			contract_id: 'ba310525-9282-40c9-8977-14d844bf891a',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			event_type: 'employment_contract.active_contract_updated',
		},
	],
	[
		'onboarding',
		'started',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			event_type: 'employment.onboarding.started',
		},
	],
	[
		'onboarding',
		'completed',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			event_type: 'employment.onboarding.completed',
		},
	],
	[
		'onboarding',
		'cancelled',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: 'f8e9d2c7-3a1b-4f5c-9e6d-8b7a2c1d0e3f',
			event_type: 'employment.onboarding.cancelled',
		},
	],
	[
		'onboarding',
		'taskCompleted',
		{
			company_id: '97c7ce7e-ca67-11ed-bce5-3bb70cbb9f9e',
			completed_task: {
				action: 'administrative_details',
				completed_at: '2023-03-23T03:21:23Z',
				description: 'description for administrative details',
				name: 'Administrative details',
				required: true,
				status: 'completed',
			},
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			event_type: 'employment.onboarding_task.completed',
		},
	],
	[
		'employments',
		'statusUpdated',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			event_type: 'employment.status.updated',
		},
	],
	[
		'employments',
		'detailsUpdated',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			event_type: 'employment.details.updated',
		},
	],
	[
		'employments',
		'startDateChanged',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			event_type: 'employment.start_date.changed',
		},
	],
	[
		'employments',
		'workEmailUpdated',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			event_type: 'employment.work_email.updated',
		},
	],
	[
		'employments',
		'userStatusInvited',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			event_type: 'employment.user_status.invited',
		},
	],
	[
		'employments',
		'userStatusActivated',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			event_type: 'employment.user_status.activated',
		},
	],
	[
		'employments',
		'userStatusDeactivated',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			event_type: 'employment.user_status.deactivated',
		},
	],
	[
		'employments',
		'employmentAgreementAvailable',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			event_type: 'employment.employment_agreement.available',
			file_id: '0073fcb5-b669-4e4a-b963-2a47744e75a1',
		},
	],
	[
		'employments',
		'probationPeriodEndingReminderSent',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			event_type: 'employment.probation.period_ending_reminder_sent',
			probation_period_end_date: '2030-02-01',
		},
	],
	[
		'customFields',
		'valueUpdated',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			custom_field_id: '0073fcb5-b669-4e4a-b963-2a47744e75a1',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			event_type: 'custom_field.value_updated',
		},
	],
	[
		'travelLetters',
		'requested',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			event_type: 'travel_letter.requested',
			travel_letter_id: '0073fcb5-b669-4e4a-b963-2a47744e75a1',
		},
	],
	[
		'workAuthorizations',
		'requested',
		{
			company_id: 'd2091b1e-b1a4-437a-91ea-2809ffbb6d59',
			employment_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
			event_type: 'work_authorization.requested',
			work_authorization_id: '0073fcb5-b669-4e4a-b963-2a47744e75a1',
		},
	],
	[
		'managers',
		'created',
		{
			company_id: '0073fcb5-b669-4e4a-b963-2a47744e75a1',
			event_type: 'company.manager_created',
			user_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
		},
	],
	[
		'managers',
		'deleted',
		{
			company_id: '0073fcb5-b669-4e4a-b963-2a47744e75a1',
			event_type: 'company.manager_deleted',
			user_id: '2614f814-b08e-4c8e-8c4d-ddbcc4692d99',
		},
	],
];
it('covers every event it lists', () => {
	expect(cases.map(([g, a]) => g + '.' + a).sort()).toEqual(
		Object.keys(webhookSchemas).sort(),
	);
});
it.each(cases)('gives %s.%s the IDs', async (group, action, sample) => {
	const before = jest.fn(async (ctx, args) => ({ ctx, args, continue: true }));
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			remotecom({
				webhookSecret: secret,
				webhookHooks: { [group]: { [action]: { before, after } } },
			}),
		],
	});
	const body = JSON.stringify(sample);
	const name = (group + '.' + action) as keyof typeof webhookSchemas;
	const { response } = await processWebhook(app, headersFor(body), body);
	expect(response).toMatchObject({ success: true });
	const { data } = after.mock.calls[0][1];
	expect(data).toMatchObject({
		event: sample.event_type,
		companyId: sample.company_id,
	});
	if (sample.employment_id)
		expect(data.employmentId).toBe(sample.employment_id);
	const { payload } = before.mock.calls[0]![1];
	expect(webhookSchemas[name].payload.parse(payload)).toEqual(sample);
	// A forged delivery reaches neither hook.
	await processWebhook(app, headersFor(body + ' '), body);
	expect(before).toHaveBeenCalledTimes(1);
	expect(after).toHaveBeenCalledTimes(1);
});
it('ignores events it does not know', () => {
	expect(
		webhookContract.eventName(
			request('{"event_type":"sso_configuration.enabled"}'),
		),
	).toBeNull();
	expect(webhookContract.eventName(request('not json'))).toBeNull();
});

describe('setting itself up', () => {
	const target = 'https://hub.example.org/in/1';
	const mark =
		'@' + createHash('sha256').update(target).digest('hex').slice(0, 16);
	const all = cases.map(([, , sample]) => String(sample.event_type));
	const row = (id: string, url = target, subscribed_events = all) => ({
		id,
		url,
		signing_key: 'key-' + id,
		subscribe_to_all_events: false,
		subscribed_events,
	});
	const ctx = { key: 'ra_live_mock' };
	const ask = { target, secret: 'unused', resource: '' };
	const vendor = (rows: ReturnType<typeof row>[]) => {
		const seen: string[] = [];
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
			const { pathname } = new URL(String(url));
			if (init?.method !== 'GET') seen.push(init?.method + ' ' + pathname);
			if (pathname === '/v1/identity/current')
				return Response.json(
					{ data: { company: { id: 'c1', name: 'Acme' } } },
					{ status: 201 },
				);
			if (init?.method === 'DELETE') {
				const at = rows.findIndex((r) => pathname.endsWith('/' + r.id));
				if (at < 0)
					return Response.json({ message: 'Not found' }, { status: 404 });
				rows.splice(at, 1);
				return Response.json({ data: { status: 'ok' } });
			}
			if (init?.method === 'GET') {
				expect(pathname).toBe('/v1/companies/c1/webhook-callbacks');
				return Response.json({ data: rows });
			}
			const sent = JSON.parse(String(init?.body));
			expect(sent.url).toBe(target);
			expect([...sent.subscribed_events].sort()).toEqual([...all].sort());
			rows.push(row('new'));
			return Response.json({ data: { webhook_callback: rows.at(-1) } });
		});
		return seen;
	};

	it('makes one webhook and gives back the key Remote made', async () => {
		const seen = vendor([row('1', 'https://other.example.org')]);
		expect(await webhookContract.subscribe(ctx, ask)).toEqual({
			vendorId: 'new' + mark,
			secret: 'key-new',
		});
		expect(seen).toEqual(['POST /v1/webhook-callbacks']);
	});
	it('keeps one that works and removes a second one', async () => {
		const seen = vendor([row('1'), row('2')]);
		expect(await webhookContract.subscribe(ctx, ask)).toEqual({
			vendorId: '1' + mark,
			secret: 'key-1',
		});
		expect(seen).toEqual(['DELETE /v1/webhook-callbacks/2']);
	});
	it('replaces one that misses events, the new one first', async () => {
		const seen = vendor([row('1', target, ['timeoff.requested'])]);
		await webhookContract.subscribe(ctx, ask);
		expect(seen).toEqual([
			'POST /v1/webhook-callbacks',
			'DELETE /v1/webhook-callbacks/1',
		]);
	});
	it('removes only what is on its address, also when it is gone already', async () => {
		const seen = vendor([row('1'), row('2', 'https://other.example.org')]);
		const mine = { vendorId: '1' + mark, resource: '' };
		await webhookContract.unsubscribe(ctx, mine);
		await webhookContract.unsubscribe(ctx, mine);
		expect(seen).toEqual(['DELETE /v1/webhook-callbacks/1']);
	});
});
