import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/%?#\s\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// PushPress describes no fields here.
const open = z.json();
// PushPress describes no fields here.
const map = z.record(z.string(), z.json());

/** A moment. Milliseconds would be a date thousands of years from now. */
const seconds = z
	.number()
	.int()
	.min(0)
	.max(99_999_999_999, 'Give seconds since 1970, not milliseconds');

const kinds = z
	.array(
		z.enum([
			'appointment.scheduled',
			'appointment.rescheduled',
			'appointment.noshowed',
			'appointment.canceled',
			'checkin.created',
			'checkin.updated',
			'checkin.failed',
			'checkin.deleted',
			'class.canceled',
			'customer.created',
			'customer.details.changed',
			'customer.status.changed',
			'customer.deleted',
			'enrollment.created',
			'enrollment.status.changed',
			'enrollment.deleted',
			'memberapp.updated',
			'reservation.created',
			'reservation.waitlisted',
			'reservation.canceled',
			'reservation.noshowed',
			'app.installed',
			'app.uninstalled',
		]),
	)
	.min(1);

/** Where a webhook sends to. Reads show its path as (hidden), which is no address to save. */
const address = z
	.url({ protocol: /^https$/ })
	.refine(
		(value) => !/(?:\(|%28)hidden(?:\)|%29)/i.test(value),
		'(hidden) stands for a part that is not shown. Give the whole address',
	);
const forApps = (kind: string) => kind.startsWith('app.');

export const pushpressEndpointInputSchemas = {
	'company.get': z.strictObject({}),
	'customers.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many on one page. 10 if left out'),
		role: z
			.enum(['admin', 'frontdesk', 'coach', 'member'])
			.optional()
			.describe('Only people with this role'),
		email: z
			.email()
			.optional()
			.describe('Only the person with this email address'),
	}),
	'customers.create': z.strictObject({
		email: z.email().describe('Email address of the lead'),
		name: z
			.strictObject({
				first: z.string().min(1),
				last: z.string(),
				nickname: z.string().nullable(),
			})
			.optional()
			.describe('first, last and nickname. null when there is no nickname'),
		phone: z.string().min(1).optional().describe('Phone number'),
		assignedToStaffId: id
			.optional()
			.describe(
				'The staff member who looks after the lead: an ID from customers.list with the role coach or admin. They get an email',
			),
		address: z
			.strictObject({
				line1: z.string(),
				line2: z.string(),
				city: z.string(),
				state: z.string(),
				zip: z.string(),
				country: z.string(),
			})
			.optional()
			.describe(
				'line1, line2, city, state, zip and country. An empty text for a part you do not have',
			),
		emergencyContact: z
			.strictObject({
				name: z.string().min(1),
				phone: z.string().min(1),
				relationship: z.string(),
			})
			.optional()
			.describe('name, phone and relationship'),
		dob: z.iso.date().optional().describe('Birthday'),
		gender: z
			.enum(['male', 'female'])
			.optional()
			.describe('Leave it out if it is neither or not known'),
		account: z
			.discriminatedUnion('type', [
				z.strictObject({ type: z.literal('primary') }),
				z.strictObject({
					type: z.literal('linked'),
					primaryCustomerId: z.string().min(1),
				}),
			])
			.optional()
			.describe(
				'type primary for an own account, which is also what comes when this is left out. type linked with primaryCustomerId for someone whose bills another person pays, such as a child',
			),
	}),
	'customers.get': z.strictObject({
		customerId: segment.describe('Customer ID, from customers.list'),
	}),
	'customers.listAttributions': z.strictObject({
		customer: z
			.string()
			.min(1)
			.optional()
			.describe('Only of this customer: an ID from customers.list'),
		attributionEvent: z
			.enum(['signup', 'client_signup'])
			.optional()
			.describe('Only records of this kind'),
	}),
	'customers.addAttribution': z.strictObject({
		customerId: id.describe('Customer ID, from customers.list'),
		event: z.enum(['signup', 'client_signup']).describe('What the person did'),
		referer: z
			.string()
			.min(1)
			.optional()
			.describe('Address of the page before'),
		utmSource: z.string().min(1).optional().describe('utm_source of the link'),
		utmMedium: z.string().min(1).optional().describe('utm_medium of the link'),
		utmCampaign: z
			.string()
			.min(1)
			.optional()
			.describe('utm_campaign of the link'),
		utmContent: z
			.string()
			.min(1)
			.optional()
			.describe('utm_content of the link'),
		utmTerm: z.string().min(1).optional().describe('utm_term of the link'),
		rawUrl: z
			.string()
			.min(1)
			.optional()
			.describe('The whole address they came in on'),
		url: z
			.string()
			.min(1)
			.optional()
			.describe('The same address without the values after the question mark'),
		fbclid: z.string().min(1).optional().describe('Click ID of Facebook'),
		gclid: z.string().min(1).optional().describe('Click ID of Google Ads'),
		msclkid: z.string().min(1).optional().describe('Click ID of Microsoft Ads'),
		dclid: z.string().min(1).optional().describe('Click ID of DoubleClick'),
		userAgent: z.string().min(1).optional().describe('Browser of the person'),
		ipAddress: z
			.string()
			.min(1)
			.optional()
			.describe('IP address of the person'),
	}),
	'customers.getAttribution': z.strictObject({
		attributionId: segment.describe('Attribution ID'),
	}),
	'classes.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many on one page. 10 if left out'),
		startsAfter: seconds
			.optional()
			.describe('Only what starts after this moment, in seconds since 1970'),
		order: z
			.enum(['ascending', 'descending'])
			.optional()
			.describe('By start time'),
		access: z
			.enum(['open', 'invite_only'])
			.optional()
			.describe('invite_only gives only those that need an invitation'),
	}),
	'classes.get': z.strictObject({
		classId: segment.describe('Class ID, from classes.list'),
		expand: z
			.array(z.enum(['location', 'reservations']))
			.min(1)
			.optional()
			.describe(
				'What to add: location, the reservations with the people in it, or both',
			),
	}),
	'classes.listTypes': z.strictObject({}),
	'classes.getType': z.strictObject({
		typeId: segment.describe('Class type ID, from classes.listTypes'),
	}),
	'events.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many on one page. 10 if left out'),
		startsAfter: seconds
			.optional()
			.describe('Only what starts after this moment, in seconds since 1970'),
		order: z
			.enum(['ascending', 'descending'])
			.optional()
			.describe('By start time'),
		access: z
			.enum(['open', 'invite_only'])
			.optional()
			.describe('invite_only gives only those that need an invitation'),
	}),
	'events.get': z.strictObject({
		eventId: segment.describe('Event ID, from events.list'),
		expand: z
			.array(z.enum(['location', 'reservations']))
			.min(1)
			.optional()
			.describe(
				'What to add: location, the reservations with the people in it, or both',
			),
	}),
	'invitations.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many on one page. 10 if left out'),
		eventId: id.describe('Event ID, from events.list'),
	}),
	'invitations.create': z.strictObject({
		eventId: id.describe('Event ID, from events.list'),
		customerIds: z
			.array(z.string().min(1))
			.min(1)
			.refine(
				(ids) => new Set(ids).size === ids.length,
				'Name each person once',
			)
			.describe('The people to invite: IDs from customers.list'),
	}),
	'invitations.get': z.strictObject({
		invitationId: segment.describe('Invitation ID, from invitations.list'),
	}),
	'invitations.delete': z.strictObject({
		invitationId: segment.describe('Invitation ID, from invitations.list'),
	}),
	'appointments.get': z.strictObject({
		appointmentId: segment.describe(
			'Appointment ID, from checkins.listAppointments or an appointment event',
		),
	}),
	'checkins.count': z.strictObject({
		include: z
			.enum(['classes', 'events', 'appointments', 'open'])
			.optional()
			.describe('Only check-ins of this kind'),
		type: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Only these kinds of classes, events or appointments, by type ID',
			),
		customer: z
			.string()
			.min(1)
			.optional()
			.describe('Only of this customer: an ID from customers.list'),
		after: seconds
			.optional()
			.describe('Only after this moment, in seconds since 1970'),
		before: seconds
			.optional()
			.describe('Only before this moment, in seconds since 1970'),
		includeHistoricalCheckins: z
			.boolean()
			.optional()
			.describe(
				'false leaves out check-ins that happened outside PushPress. They count if this is left out',
			),
	}),
	'checkins.listClasses': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many on one page. 10 if left out'),
		customer: z
			.string()
			.min(1)
			.optional()
			.describe('Only of this customer: an ID from customers.list'),
		after: seconds
			.optional()
			.describe('Only after this moment, in seconds since 1970'),
		before: seconds
			.optional()
			.describe('Only before this moment, in seconds since 1970'),
		result: z
			.enum(['success', 'failure'])
			.optional()
			.describe(
				'success gives the check-ins that worked, which is also what comes when this is left out. failure gives the refused ones',
			),
	}),
	'checkins.getClass': z.strictObject({
		checkinId: segment.describe('Check-in ID, from checkins.listClasses'),
	}),
	'checkins.listEvents': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many on one page. 10 if left out'),
		customer: z
			.string()
			.min(1)
			.optional()
			.describe('Only of this customer: an ID from customers.list'),
		after: seconds
			.optional()
			.describe('Only after this moment, in seconds since 1970'),
		before: seconds
			.optional()
			.describe('Only before this moment, in seconds since 1970'),
		result: z
			.enum(['success', 'failure'])
			.optional()
			.describe(
				'success gives the check-ins that worked, which is also what comes when this is left out. failure gives the refused ones',
			),
	}),
	'checkins.getEvent': z.strictObject({
		checkinId: segment.describe('Check-in ID, from checkins.listEvents'),
	}),
	'checkins.listAppointments': z.strictObject({
		next: z.string().min(1).optional().describe('From next of the page before'),
		customer: z
			.string()
			.min(1)
			.optional()
			.describe('Only of this customer: an ID from customers.list'),
		after: seconds
			.optional()
			.describe('Only after this moment, in seconds since 1970'),
		before: seconds
			.optional()
			.describe('Only before this moment, in seconds since 1970'),
	}),
	'checkins.getAppointment': z.strictObject({
		checkinId: segment.describe('Check-in ID, from checkins.listAppointments'),
	}),
	'checkins.listOpen': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many on one page. 10 if left out'),
		customer: z
			.string()
			.min(1)
			.optional()
			.describe('Only of this customer: an ID from customers.list'),
		after: seconds
			.optional()
			.describe('Only after this moment, in seconds since 1970'),
		before: seconds
			.optional()
			.describe('Only before this moment, in seconds since 1970'),
		result: z
			.enum(['success', 'failure'])
			.optional()
			.describe(
				'success gives the check-ins that worked, which is also what comes when this is left out. failure gives the refused ones',
			),
	}),
	'checkins.getOpen': z.strictObject({
		checkinId: segment.describe('Check-in ID, from checkins.listOpen'),
	}),
	'enrollments.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many on one page. 10 if left out'),
		customerId: id
			.optional()
			.describe('Only of this customer: an ID from customers.list'),
		status: z
			.enum([
				'active',
				'alert',
				'canceled',
				'completed',
				'paused',
				'pendactivation',
				'pendcancel',
			])
			.optional()
			.describe(
				'Only in this state. pendactivation waits to start, pendcancel is set to end',
			),
	}),
	'enrollments.get': z.strictObject({
		enrollmentId: segment.describe('Enrollment ID, from enrollments.list'),
	}),
	'plans.get': z.strictObject({
		planId: segment.describe('Plan ID, from the planId of an enrollment'),
	}),
	'reservations.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many on one page. 10 if left out'),
		calendarItemId: id.describe(
			'ID of the class or event, from classes.list or events.list',
		),
	}),
	'reservations.get': z.strictObject({
		reservationId: segment.describe('Reservation ID, from reservations.list'),
	}),
	'webhooks.list': z.strictObject({}),
	'webhooks.create': z
		.strictObject({
			url: address.describe('https address that receives the events'),
			eventTypes: kinds.describe(
				'The events to send. app.installed and app.uninstalled are for app makers: they need appId and cannot be mixed with others',
			),
			appId: id
				.optional()
				.describe('Your app ID, only for app.installed and app.uninstalled'),
		})
		.refine(
			({ eventTypes, appId }) =>
				eventTypes.every(forApps) ||
				(!eventTypes.some(forApps) && appId === undefined),
			'appId goes with app.installed and app.uninstalled only, and these cannot be mixed with other events',
		)
		.refine(
			({ eventTypes, appId }) =>
				!eventTypes.some(forApps) || appId !== undefined,
			'app.installed and app.uninstalled need appId',
		),
	'webhooks.get': z.strictObject({
		webhookId: segment.describe('Webhook ID, from webhooks.list'),
	}),
	'webhooks.update': z.strictObject({
		webhookId: segment.describe('Webhook ID, from webhooks.list'),
		eventTypes: kinds.describe(
			'Every event it should send from now on. Others stop',
		),
		url: address
			.optional()
			.describe('The new https address. The old one stays if left out'),
	}),
	'webhooks.delete': z.strictObject({
		webhookId: segment.describe('Webhook ID, from webhooks.list'),
	}),
	'webhooks.activate': z.strictObject({
		webhookId: segment.describe('Webhook ID, from webhooks.list'),
	}),
	'webhooks.deactivate': z.strictObject({
		webhookId: segment.describe('Webhook ID, from webhooks.list'),
	}),
	'webhooks.rotateSecret': z.strictObject({
		webhookId: segment.describe('Webhook ID, from webhooks.list'),
	}),
};

export const pushpressEndpointOutputSchemas = {
	'company.get': z.looseObject({
		id: id,
		name: text.nullish(),
		subdomain: text.nullish(),
		address: z
			.looseObject({
				city: text.nullish(),
				state: text.nullish(),
				postalCode: text.nullish(),
				country: z
					.looseObject({ name: text.nullish(), iso: text.nullish() })
					.nullish(),
				line1: text.nullish(),
				line2: text.nullish(),
			})
			.nullish(),
		defaultTimezone: text.nullish(),
		phone: text.nullish(),
		email: text.nullish(),
		url: text.nullish(),
	}),
	'customers.list': z.looseObject({
		data: z.looseObject({
			resultArray: z
				.array(
					z.looseObject({
						id: id.nullish(),
						companyId: id.nullish(),
						name: z
							.looseObject({
								first: text.nullish(),
								last: text.nullish(),
								nickname: text.nullish(),
							})
							.nullish(),
						gender: text.nullish(),
						dob: text.nullish(),
						address: z
							.looseObject({
								line1: text.nullish(),
								line2: text.nullish(),
								city: text.nullish(),
								country: text.nullish(),
								state: text.nullish(),
								zip: text.nullish(),
							})
							.nullish(),
						assignedToStaffId: id.nullish(),
						account: z
							.looseObject({
								type: text.nullish(),
								primaryCustomerId: id.nullish(),
							})
							.nullish(),
						profileImage: text.nullish(),
						emergencyContact: z
							.looseObject({
								name: text.nullish(),
								phone: text.nullish(),
								relationship: text.nullish(),
							})
							.nullish(),
						membershipDetails: z
							.looseObject({ initialMembershipStartDate: text.nullish() })
							.nullish(),
						email: text.nullish(),
						phone: text.nullish(),
						role: text.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'customers.create': z.looseObject({ id: id }),
	'customers.get': z.looseObject({
		id: id,
		companyId: id.nullish(),
		name: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				nickname: text.nullish(),
			})
			.nullish(),
		gender: text.nullish(),
		dob: text.nullish(),
		address: z
			.looseObject({
				line1: text.nullish(),
				line2: text.nullish(),
				city: text.nullish(),
				country: text.nullish(),
				state: text.nullish(),
				zip: text.nullish(),
			})
			.nullish(),
		assignedToStaffId: id.nullish(),
		account: z
			.looseObject({ type: text.nullish(), primaryCustomerId: id.nullish() })
			.nullish(),
		profileImage: text.nullish(),
		emergencyContact: z
			.looseObject({
				name: text.nullish(),
				phone: text.nullish(),
				relationship: text.nullish(),
			})
			.nullish(),
		membershipDetails: z
			.looseObject({ initialMembershipStartDate: text.nullish() })
			.nullish(),
		email: text.nullish(),
		phone: text.nullish(),
		role: text.nullish(),
	}),
	'customers.listAttributions': z.looseObject({
		data: z.looseObject({
			resultArray: z
				.array(
					z.looseObject({
						customerId: id.nullish(),
						companyId: id.nullish(),
						event: text.nullish(),
						referer: text.nullish(),
						utmSource: text.nullish(),
						utmMedium: text.nullish(),
						utmCampaign: text.nullish(),
						utmContent: text.nullish(),
						utmTerm: text.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'customers.addAttribution': z.looseObject({
		customerId: id,
		companyId: id.nullish(),
		event: text.nullish(),
		referer: text.nullish(),
		utmSource: text.nullish(),
		utmMedium: text.nullish(),
		utmCampaign: text.nullish(),
		utmContent: text.nullish(),
		utmTerm: text.nullish(),
	}),
	'customers.getAttribution': z.looseObject({
		customerId: id.nullish(),
		companyId: id.nullish(),
		event: text.nullish(),
		referer: text.nullish(),
		utmSource: text.nullish(),
		utmMedium: text.nullish(),
		utmCampaign: text.nullish(),
		utmContent: text.nullish(),
		utmTerm: text.nullish(),
	}),
	'classes.list': z.looseObject({
		data: z.looseObject({
			resultArray: z
				.array(
					z.looseObject({
						id: id.nullish(),
						coachUuid: text.nullish(),
						assistantCoachUuid: text.nullish(),
						company: text.nullish(),
						title: text.nullish(),
						classTypeName: text.nullish(),
						locationUuid: text.nullish(),
						location: z.looseObject({ name: text.nullish() }).nullish(),
						reservations: z
							.array(
								z.looseObject({
									id: id.nullish(),
									reservedId: id.nullish(),
									customerId: id.nullish(),
									companyId: id.nullish(),
									registrationTimestamp: count.nullish(),
									status: text.nullish(),
									checkin: z
										.looseObject({
											id: open.nullish(),
											customer: open.nullish(),
											company: open.nullish(),
											timestamp: open.nullish(),
											enrollmentId: open.nullish(),
											kind: open.nullish(),
											name: open.nullish(),
											typeId: open.nullish(),
											classId: open.nullish(),
											eventId: open.nullish(),
											appointmentId: open.nullish(),
											staffId: open.nullish(),
											result: open.nullish(),
											failureReason: open.nullish(),
											role: open.nullish(),
										})
										.nullish(),
									templateId: id.nullish(),
								}),
							)
							.nullish(),
						start: count.nullish(),
						end: count.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'classes.get': z.looseObject({
		id: id,
		coachUuid: text.nullish(),
		assistantCoachUuid: text.nullish(),
		company: text.nullish(),
		title: text.nullish(),
		classTypeName: text.nullish(),
		locationUuid: text.nullish(),
		location: z.looseObject({ name: text.nullish() }).nullish(),
		reservations: z
			.array(
				z.looseObject({
					id: id.nullish(),
					reservedId: id.nullish(),
					customerId: id.nullish(),
					companyId: id.nullish(),
					registrationTimestamp: count.nullish(),
					status: text.nullish(),
					checkin: z
						.looseObject({
							id: id.nullish(),
							customer: text.nullish(),
							company: text.nullish(),
							timestamp: count.nullish(),
							enrollmentId: id.nullish(),
							kind: text.nullish(),
							name: text.nullish(),
							typeId: id.nullish(),
							classId: id.nullish(),
							eventId: id.nullish(),
							appointmentId: id.nullish(),
							staffId: id.nullish(),
							result: text.nullish(),
							failureReason: text.nullish(),
							role: text.nullish(),
						})
						.nullish(),
					templateId: id.nullish(),
				}),
			)
			.nullish(),
		start: count.nullish(),
		end: count.nullish(),
	}),
	'classes.listTypes': z.looseObject({
		data: z.looseObject({
			resultArray: z
				.array(
					z.looseObject({
						id: id.nullish(),
						companyId: id.nullish(),
						name: text.nullish(),
						color: text.nullish(),
						description: text.nullish(),
						active: flag.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'classes.getType': z.looseObject({
		id: id,
		companyId: id.nullish(),
		name: text.nullish(),
		color: text.nullish(),
		description: text.nullish(),
		active: flag.nullish(),
	}),
	'events.list': z.looseObject({
		data: z.looseObject({
			resultArray: z
				.array(
					z.looseObject({
						id: id.nullish(),
						coachUuid: text.nullish(),
						access: text.nullish(),
						assistantCoachUuid: text.nullish(),
						company: text.nullish(),
						title: text.nullish(),
						locationUuid: text.nullish(),
						location: z.looseObject({ name: text.nullish() }).nullish(),
						reservations: z
							.array(
								z.looseObject({
									id: id.nullish(),
									reservedId: id.nullish(),
									customerId: id.nullish(),
									companyId: id.nullish(),
									registrationTimestamp: count.nullish(),
									status: text.nullish(),
									checkin: z
										.looseObject({
											id: open.nullish(),
											customer: open.nullish(),
											company: open.nullish(),
											timestamp: open.nullish(),
											enrollmentId: open.nullish(),
											kind: open.nullish(),
											name: open.nullish(),
											typeId: open.nullish(),
											classId: open.nullish(),
											eventId: open.nullish(),
											appointmentId: open.nullish(),
											staffId: open.nullish(),
											result: open.nullish(),
											failureReason: open.nullish(),
											role: open.nullish(),
										})
										.nullish(),
									templateId: id.nullish(),
								}),
							)
							.nullish(),
						start: count.nullish(),
						end: count.nullish(),
						isAllDay: flag.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'events.get': z.looseObject({
		id: id,
		coachUuid: text.nullish(),
		access: text.nullish(),
		assistantCoachUuid: text.nullish(),
		company: text.nullish(),
		title: text.nullish(),
		locationUuid: text.nullish(),
		location: z.looseObject({ name: text.nullish() }).nullish(),
		reservations: z
			.array(
				z.looseObject({
					id: id.nullish(),
					reservedId: id.nullish(),
					customerId: id.nullish(),
					companyId: id.nullish(),
					registrationTimestamp: count.nullish(),
					status: text.nullish(),
					checkin: z
						.looseObject({
							id: id.nullish(),
							customer: text.nullish(),
							company: text.nullish(),
							timestamp: count.nullish(),
							enrollmentId: id.nullish(),
							kind: text.nullish(),
							name: text.nullish(),
							typeId: id.nullish(),
							classId: id.nullish(),
							eventId: id.nullish(),
							appointmentId: id.nullish(),
							staffId: id.nullish(),
							result: text.nullish(),
							failureReason: text.nullish(),
							role: text.nullish(),
						})
						.nullish(),
					templateId: id.nullish(),
				}),
			)
			.nullish(),
		start: count.nullish(),
		end: count.nullish(),
		isAllDay: flag.nullish(),
	}),
	'invitations.list': z.looseObject({
		data: z.looseObject({
			resultArray: z
				.array(
					z.looseObject({
						id: id.nullish(),
						eventId: id.nullish(),
						customerId: id.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'invitations.create': z.array(z.looseObject({ id: text })),
	'invitations.get': z.looseObject({
		id: id,
		eventId: id.nullish(),
		customerId: id.nullish(),
	}),
	'invitations.delete': z.null(),
	'appointments.get': z.looseObject({
		id: id,
		type: z.looseObject({ name: text.nullish() }).nullish(),
		companyId: id.nullish(),
		isLateCancel: flag.nullish(),
		customerId: id.nullish(),
		startTimestamp: count.nullish(),
		staffId: id.nullish(),
	}),
	'checkins.count': z.looseObject({ count: count }),
	'checkins.listClasses': z.looseObject({
		data: z.looseObject({
			resultArray: z
				.array(
					z.looseObject({
						id: id.nullish(),
						customer: text.nullish(),
						company: text.nullish(),
						timestamp: count.nullish(),
						enrollmentId: id.nullish(),
						kind: text.nullish(),
						name: text.nullish(),
						typeId: id.nullish(),
						classId: id.nullish(),
						source: text.nullish(),
						result: text.nullish(),
						failureReason: text.nullish(),
						type: z
							.looseObject({ id: id.nullish(), name: text.nullish() })
							.nullish(),
						role: text.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'checkins.getClass': z.looseObject({
		id: id,
		customer: text.nullish(),
		company: text.nullish(),
		timestamp: count.nullish(),
		enrollmentId: id.nullish(),
		kind: text.nullish(),
		name: text.nullish(),
		typeId: id.nullish(),
		classId: id.nullish(),
		source: text.nullish(),
		result: text.nullish(),
		failureReason: text.nullish(),
		type: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		role: text.nullish(),
	}),
	'checkins.listEvents': z.looseObject({
		data: z.looseObject({
			resultArray: z
				.array(
					z.looseObject({
						id: id.nullish(),
						customer: text.nullish(),
						company: text.nullish(),
						timestamp: count.nullish(),
						enrollmentId: id.nullish(),
						kind: text.nullish(),
						name: text.nullish(),
						role: text.nullish(),
						typeId: id.nullish(),
						eventId: id.nullish(),
						type: z
							.looseObject({ id: id.nullish(), name: text.nullish() })
							.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'checkins.getEvent': z.looseObject({
		id: id,
		customer: text.nullish(),
		company: text.nullish(),
		timestamp: count.nullish(),
		enrollmentId: id.nullish(),
		kind: text.nullish(),
		name: text.nullish(),
		role: text.nullish(),
		typeId: id.nullish(),
		eventId: id.nullish(),
		type: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	}),
	'checkins.listAppointments': z.looseObject({
		data: z.looseObject({
			resultArray: z
				.array(
					z.looseObject({
						id: id.nullish(),
						customer: text.nullish(),
						company: text.nullish(),
						timestamp: count.nullish(),
						enrollmentId: id.nullish(),
						kind: text.nullish(),
						name: text.nullish(),
						appointmentId: id.nullish(),
						typeId: id.nullish(),
						staffId: id.nullish(),
					}),
				)
				.nullish(),
		}),
		next: text.nullish(),
	}),
	'checkins.getAppointment': z.looseObject({
		id: id,
		customer: text.nullish(),
		company: text.nullish(),
		timestamp: count.nullish(),
		enrollmentId: id.nullish(),
		kind: text.nullish(),
		name: text.nullish(),
		appointmentId: id.nullish(),
		typeId: id.nullish(),
		staffId: id.nullish(),
	}),
	'checkins.listOpen': z.looseObject({
		data: z.looseObject({
			resultArray: z
				.array(
					z.looseObject({
						id: id.nullish(),
						customer: text.nullish(),
						company: text.nullish(),
						timestamp: count.nullish(),
						enrollmentId: id.nullish(),
						kind: text.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'checkins.getOpen': z.looseObject({
		id: id,
		customer: text.nullish(),
		company: text.nullish(),
		timestamp: count.nullish(),
		enrollmentId: id.nullish(),
		kind: text.nullish(),
	}),
	'enrollments.list': z.looseObject({
		data: z.looseObject({
			resultArray: z
				.array(
					z.looseObject({
						id: id.nullish(),
						customerId: id.nullish(),
						companyId: id.nullish(),
						planId: id.nullish(),
						billingSchedule: z
							.looseObject({
								period: text.nullish(),
								interval: count.nullish(),
							})
							.nullish(),
						status: text.nullish(),
						startDate: text.nullish(),
						endDate: text.nullish(),
						lastCharge: text.nullish(),
						nextCharge: text.nullish(),
						paidUntil: text.nullish(),
						checkinDetails: z
							.looseObject({
								checkins: count.nullish(),
								limit: count.nullish(),
							})
							.nullish(),
						entitlements: z
							.array(
								z.looseObject({
									type: text.nullish(),
									id: id.nullish(),
									interval: text.nullish(),
									quantity: count.nullish(),
									metadata: map.nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'enrollments.get': z.looseObject({
		id: id,
		customerId: id.nullish(),
		companyId: id.nullish(),
		planId: id.nullish(),
		billingSchedule: z
			.looseObject({ period: text.nullish(), interval: count.nullish() })
			.nullish(),
		status: text.nullish(),
		startDate: text.nullish(),
		endDate: text.nullish(),
		lastCharge: text.nullish(),
		nextCharge: text.nullish(),
		paidUntil: text.nullish(),
		checkinDetails: z
			.looseObject({ checkins: count.nullish(), limit: count.nullish() })
			.nullish(),
		entitlements: z
			.array(
				z.looseObject({
					type: text.nullish(),
					id: id.nullish(),
					interval: text.nullish(),
					quantity: count.nullish(),
					metadata: map.nullish(),
				}),
			)
			.nullish(),
	}),
	'plans.get': z.looseObject({
		id: id,
		name: text.nullish(),
		companyId: id.nullish(),
		recurrenceDetails: z
			.looseObject({ type: text.nullish(), occurrences: count.nullish() })
			.nullish(),
		policies: z
			.looseObject({
				allowClassCheckins: flag.nullish(),
				allowOpenGymCheckins: flag.nullish(),
				allow24HourAccess: flag.nullish(),
			})
			.nullish(),
		category: z.looseObject({ name: text.nullish() }).nullish(),
	}),
	'reservations.list': z.looseObject({
		data: z.looseObject({
			resultArray: z
				.array(
					z.looseObject({
						id: id.nullish(),
						reservedId: id.nullish(),
						customerId: id.nullish(),
						companyId: id.nullish(),
						registrationTimestamp: count.nullish(),
						status: text.nullish(),
						checkin: z
							.looseObject({
								id: id.nullish(),
								customer: text.nullish(),
								company: text.nullish(),
								timestamp: count.nullish(),
								enrollmentId: id.nullish(),
								kind: text.nullish(),
								name: text.nullish(),
								typeId: id.nullish(),
								classId: id.nullish(),
								eventId: id.nullish(),
								appointmentId: id.nullish(),
								staffId: id.nullish(),
								result: text.nullish(),
								failureReason: text.nullish(),
								role: text.nullish(),
							})
							.nullish(),
						templateId: id.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'reservations.get': z.looseObject({
		id: id,
		reservedId: id.nullish(),
		customerId: id.nullish(),
		companyId: id.nullish(),
		registrationTimestamp: count.nullish(),
		status: text.nullish(),
		checkin: z
			.looseObject({
				id: id.nullish(),
				customer: text.nullish(),
				company: text.nullish(),
				timestamp: count.nullish(),
				enrollmentId: id.nullish(),
				kind: text.nullish(),
				name: text.nullish(),
				typeId: id.nullish(),
				classId: id.nullish(),
				eventId: id.nullish(),
				appointmentId: id.nullish(),
				staffId: id.nullish(),
				result: text.nullish(),
				failureReason: text.nullish(),
				role: text.nullish(),
			})
			.nullish(),
		templateId: id.nullish(),
	}),
	'webhooks.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: id.nullish(),
				url: text.nullish(),
				appId: id.nullish(),
				eventTypes: z.array(text).nullish(),
				active: flag.nullish(),
			}),
		),
	}),
	'webhooks.create': z.looseObject({
		id: text,
		url: text.nullish(),
		appId: text.nullish(),
		eventTypes: z.array(text).nullish(),
		active: flag.nullish(),
		signingSecret: z.string().min(1),
	}),
	'webhooks.get': z.looseObject({
		id: id,
		url: text.nullish(),
		appId: id.nullish(),
		eventTypes: z.array(text).nullish(),
		active: flag.nullish(),
	}),
	'webhooks.update': z.looseObject({
		id: text,
		url: text.nullish(),
		appId: text.nullish(),
		eventTypes: z.array(text).nullish(),
		active: flag.nullish(),
	}),
	'webhooks.delete': z.null(),
	'webhooks.activate': z.null(),
	'webhooks.deactivate': z.null(),
	'webhooks.rotateSecret': z.looseObject({
		webhookUuid: text.nullish(),
		signingSecret: z.string().min(1),
	}),
};
