// Generated from an OpenAPI document built from the OpenAPI blocks on Acuity's
// reference pages (developers.acuityscheduling.com/reference, fetched 2026-12-08); acuityscheduling-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type AcuitySchedulingJsonValue =
	| null
	| boolean
	| number
	| string
	| AcuitySchedulingJsonValue[]
	| { [key: string]: AcuitySchedulingJsonValue | undefined };

export const ACUITYSCHEDULING_OPERATION_IDS = [
	'appointmentAddons.list',
	'appointmentTypes.list',
	'appointments.cancel',
	'appointments.create',
	'appointments.get',
	'appointments.list',
	'appointments.listPayments',
	'appointments.reschedule',
	'appointments.update',
	'availability.checkTimes',
	'availability.listClasses',
	'availability.listDates',
	'availability.listTimes',
	'blocks.create',
	'blocks.delete',
	'blocks.get',
	'blocks.list',
	'calendars.list',
	'certificates.check',
	'certificates.create',
	'certificates.delete',
	'certificates.list',
	'clients.create',
	'clients.delete',
	'clients.list',
	'clients.update',
	'forms.list',
	'labels.list',
	'me.get',
	'meta.get',
	'orders.get',
	'orders.list',
	'products.list',
	'webhookSubscriptions.create',
	'webhookSubscriptions.delete',
	'webhookSubscriptions.list',
] as const;

export type AcuitySchedulingOperationId =
	(typeof ACUITYSCHEDULING_OPERATION_IDS)[number];

export type AcuitySchedulingOperationInputs = {
	'appointmentAddons.list': Record<string, never>;
	'appointmentTypes.list': {
		/** Also include deleted appointment types in the response. */
		includeDeleted?: boolean;
	};
	'appointments.cancel': {
		/** Appointment ID */
		id: number;
		/** Cancel as an admin: allowed even when the client could no longer cancel. */
		admin?: boolean;
		/** Do not send the client the cancellation email and SMS. */
		noEmail?: boolean;
		/** A message to send with cancellation notifications. */
		cancelNote?: string;
		/** Whether the appointment was a no show, settable by admins. */
		noShow?: boolean;
	};
	'appointments.create': {
		/** Book as an admin: skips availability and attribute checks and allows notes. Needs calendarID. */
		admin?: boolean;
		/** Do not send the client the confirmation email and SMS. */
		noEmail?: boolean;
		/** Required date and time for the appointment, parsed by strtotime in the business or calendar timezone. (http://php.net/manual/en/function.strtotime.php) */
		datetime: string;
		/** Appointment type id. */
		appointmentTypeID: number;
		/** Calendar ID. If not provided we'll try to find an available calendar automatically. */
		calendarID?: number;
		/** Client first name. */
		firstName: string;
		/** Client last name. */
		lastName: string;
		/** Client e-mail address. Optional for admins. */
		email?: string;
		/** Client phone number, may be required in account settings. Optional for admins. */
		phone?: string;
		/** Client timezone. */
		timezone?: string;
		/** Package or coupon certificate code. */
		certificate?: string;
		/** Intake form answers: one `{id, value}` per form field (ids from forms.list). A checkbox list takes one string with ", " between the values. */
		fields?: Array<{
			/** The form field id. */
			id: number;
			/** The answer. */
			value: string;
		}>;
		/** Settable when [booking as an admin](https://developers.acuityscheduling.com/v1.1/reference#section-booking-as-an-admin). */
		notes?: string;
		/** The add-ons to book with the appointment (ids from appointmentAddons.list). */
		addonIDs?: Array<number>;
		/** The appointment's label, as a list of one `{id}` (ids from labels.list): Acuity takes one label per appointment. */
		labels?: Array<{
			/** The label id. */
			id: number;
			name?: string;
			color?: string;
		}>;
		/** Indicates whether the client has explicitly given their permission to receive SMS messages. This parameter is only applicable to Appointments with an Appointment Type that requires Opt In and can be omitted (and will be ignored) for all other Appointments. If omitted or set to false on an… */
		smsOptIn?: boolean;
	};
	'appointments.get': {
		/** Appointment ID */
		id: number;
		/** includes previous answers given to the intake forms of that appointment */
		pastFormAnswers?: boolean;
	};
	'appointments.list': {
		/** maximum number of results */
		max?: number;
		/** only get appointments this date and after */
		minDate?: string;
		/** only get appointments this date and before */
		maxDate?: string;
		/** show only appointments on calendar with specified ID */
		calendarID?: number;
		/** show only appointments of this type */
		appointmentTypeID?: number;
		/** get canceled appointments */
		canceled?: boolean;
		/** filter appointments for client first name */
		firstName?: string;
		/** filter appointments for client last name */
		lastName?: string;
		/** filter appointments for client e-mail address */
		email?: string;
		/** Only appointments for the client with this phone number. Pass it as is (`+14155550142`): the `+` is encoded for you. */
		phone?: string;
		/** don't include intake forms in the response object (speeds up the response) */
		excludeForms?: boolean;
		/** ASC or DESC */
		direction?: 'ASC' | 'DESC';
		/** Return both scheduled and canceled appointments. */
		showall?: boolean;
	};
	'appointments.listPayments': {
		/** Appointment ID */
		id: number;
	};
	'appointments.reschedule': {
		/** Appointment ID */
		id: number;
		/** Reschedule as an admin: skips availability checks. */
		admin?: boolean;
		/** Do not send the client the rescheduling email and SMS. */
		noEmail?: boolean;
		/** Required date and time for the appointment, parsed by strtotime in the business timezone. (http://php.net/manual/en/function.strtotime.php) */
		datetime: string;
		/** Calendar ID to reschedule to. If not provided we'll leave the appointment on the same calendar. Submit `null` and we'll try to find an available calendar automatically. */
		calendarID?: number | null;
		/** Client timezone. */
		timezone?: string;
	};
	'appointments.update': {
		/** Appointment ID */
		id: number;
		/** Update as an admin: skips attribute checks and allows notes. */
		admin?: boolean;
		/** Client first name, may not be removed. */
		firstName?: string;
		/** Client last name, may not be removed. */
		lastName?: string;
		/** Client email. May not be removed for clients, optional for admins. */
		email?: string;
		/** Client phone. May not be removed for clients depending on account settings, optional for admins. */
		phone?: string;
		/** Package or coupon certificate code. May only be set by admins. Learn more about [booking as an admin](#section-updating-as-an-admin) */
		certificate?: string;
		/** Intake form answers: one `{id, value}` per form field (ids from forms.list). A checkbox list takes one string with ", " between the values. */
		fields?: Array<{
			/** The form field id. */
			id: number;
			/** The answer. */
			value: string;
		}>;
		/** May only be set by admins. Learn more about [booking as an admin](#section-updating-as-an-admin). */
		notes?: string;
		/** The appointment's label, as a list of one `{id}` (ids from labels.list): Acuity takes one label per appointment. */
		labels?: Array<{
			/** The label id. */
			id: number;
			name?: string;
			color?: string;
		}>;
		/** Indicates whether the client has explicitly given their permission to receive SMS messages. This parameter is only applicable to Appointments with an Appointment Type that requires Opt In and can be omitted (and will be ignored) for all other Appointments. If set to false on an applicable… */
		smsOptIn?: boolean;
	};
	'availability.checkTimes': {
		/** Required date and time to validate, parsed by strtotime in the business timezone. */
		datetime: string;
		/** Appointment type ID. */
		appointmentTypeID: number;
		/** Calendar ID. If not provided we'll check for any available calendar. */
		calendarID?: number;
	};
	'availability.listClasses': {
		/** Month to check available classes (must be parsable by strtotime, eg. 2016-02 http://php.net/manual/en/function.strtotime.php) */
		month?: string;
		/** Numeric id of the appointment type to check availability for. By default, check availability for all class appointment types. */
		appointmentTypeID?: number;
		/** Numeric id of the calendar to check availability for. By default, check availability for all calendars the appointment type is offered on. */
		calendarID?: number;
		/** Long timezone id for availability time converison (eg. America/New_York). */
		timezone?: string;
		/** The earliest date to return classes for. The will be over-ridden by month */
		minDate?: string;
		/** The latest date to return classes for. This will be over-ridden by month. */
		maxDate?: string;
		/** List all classes, including those that are no longer available. */
		includeUnavailable?: boolean;
		/** List all classes, including those marked as private */
		includePrivate?: boolean;
	};
	'availability.listDates': {
		/** Month to check available dates (must be parsable by strtotime, eg. 2016-02 http://php.net/manual/en/function.strtotime.php) */
		month: string;
		/** Numeric id of the appointment type to check availability for. */
		appointmentTypeID: number;
		/** Numeric id of the calendar to check availability for. By default, check availability for all calendars the appointment type is offered on. */
		calendarID?: number;
		/** Addon IDs to use when calculating availability for this appointment type. Addons must be assoicated with the appointment type. */
		addonIDs?: Array<number>;
		/** Long timezone id for availability time converison (eg. America/New_York). */
		timezone?: string;
	};
	'availability.listTimes': {
		/** Date to check available times (must be parsable by strtotime http://php.net/manual/en/function.strtotime.php) */
		date: string;
		/** Numeric id of the appointment type to check availability for. */
		appointmentTypeID: number;
		/** Numeric id of the calendar to check availability for. By default, check availability for all calendars the appointment type is offered on. */
		calendarID?: number;
		/** Addon IDs to use when calculating availability for this appointment type. Addons must be assoicated with the appointment type. */
		addonIDs?: Array<number>;
		/** Long timezone id for availability time converison (eg. America/New_York). */
		timezone?: string;
		/** Appointment IDs to ignore, allowing slots overlapping the appointment and useful for rescheduling. */
		ignoreAppointmentIDs?: Array<number>;
	};
	'blocks.create': {
		/** start date and time to block off (must be parsable by strtotime) */
		start: string;
		/** end date and time of blocked off time (must be parsable by strtotime) */
		end: string;
		/** numeric id of calendar to add this to */
		calendarID: number;
		/** text, any notes to include for the blocked off time */
		notes?: string;
	};
	'blocks.delete': {
		/** Blocked time ID. */
		id: number;
	};
	'blocks.get': {
		/** Blocked time ID. */
		id: number;
	};
	'blocks.list': {
		/** Maximum number of results. */
		max?: number;
		/** Only get blocks this date and after (YYYY-MM-DD). */
		minDate?: string;
		/** Only get blocks this date and before (YYYY-MM-DD). */
		maxDate?: string;
		/** Only get blocks on calendar with this ID. */
		calendarID?: number;
	};
	'calendars.list': Record<string, never>;
	'certificates.check': {
		/** The certificate code to check. */
		certificate: string;
		/** The appointment type ID to check. */
		appointmentTypeID: number;
		/** An optional email address to check if the certificate is valid for (eg. for coupon use). */
		email?: string;
	};
	'certificates.create': {
		/** The package to create a certificate for. */
		productID?: number;
		/** The coupon to create a certificate for. */
		couponID?: number;
		/** The certificate code if you have one picked out. We'll choose one automatically if left blank. */
		certificate?: string;
		/** The e-mail address to assign a package code to. */
		email?: string;
	};
	'certificates.delete': {
		/** The certificate id. */
		id: number;
	};
	'certificates.list': {
		/** Get certificate codes for a particular product. */
		productID?: string;
		/** Get certificate codes for a particular order. */
		orderID?: string;
		/** Get certificate codes for a particular appointment type. */
		appointmentTypeID?: string;
		/** Get valid codes for a particular email address. Combine this with appointment type to suggest certificates to a client! */
		email?: string;
	};
	'clients.create': {
		/** Client first name */
		firstName: string;
		/** Client last name */
		lastName: string;
		/** Client phone number */
		phone?: string;
		/** Client email */
		email?: string;
		/** Client notes */
		notes?: string;
	};
	'clients.delete': {
		/** Client first name */
		firstName: string;
		/** Client last name */
		lastName: string;
		/** Client phone number */
		phone?: string;
	};
	'clients.list': {
		/** Filter client list by first name, last name, phone number */
		search?: string;
	};
	'clients.update': {
		/** Client first name */
		firstName: string;
		/** Client last name */
		lastName: string;
		/** phone */
		phone?: string;
		/** Client first name */
		newFirstName?: string;
		/** Client last name */
		newLastName?: string;
		/** Client phone number */
		newPhone?: string;
		/** Client email */
		email?: string;
		/** Client notes */
		notes?: string;
	};
	'forms.list': Record<string, never>;
	'labels.list': Record<string, never>;
	'me.get': Record<string, never>;
	'meta.get': Record<string, never>;
	'orders.get': {
		/** Order ID */
		id: number;
	};
	'orders.list': {
		/** maximum number of results */
		max?: number;
	};
	'products.list': {
		/** Retrieve deleted products. */
		deleted?: boolean;
	};
	'webhookSubscriptions.create': {
		/** The event to subscribe to. */
		event:
			| 'appointment.scheduled'
			| 'appointment.rescheduled'
			| 'appointment.canceled'
			| 'appointment.changed'
			| 'order.completed';
		/** The URL to notify, on port 443 or 80. */
		target: string;
	};
	'webhookSubscriptions.delete': {
		/** The webhook id. */
		id: number;
	};
	'webhookSubscriptions.list': Record<string, never>;
};

export type AcuitySchedulingOperationOutputs = {
	'appointmentAddons.list': Array<{
		id?: number | null;
		name?: string | null;
		duration?: number | null;
		price?: string | null;
		private?: boolean | null;
	}>;
	'appointmentTypes.list': Array<{
		id?: number | null;
		active?: (boolean | string) | null;
		name?: string | null;
		description?: string | null;
		duration?: number | null;
		price?: string | null;
		category?: string | null;
		color?: string | null;
		private?: boolean | null;
		type?: string | null;
		classSize?: AcuitySchedulingJsonValue | null;
		paddingAfter?: number | null;
		paddingBefore?: number | null;
		calendarIDs?: Array<number> | null;
		accessLevel?: string | null;
		addonIDs?: Array<AcuitySchedulingJsonValue> | null;
		formIDs?: Array<AcuitySchedulingJsonValue> | null;
		image?: string | null;
		isAvailable?: boolean | null;
		schedulingUrl?: string | null;
	}>;
	'appointments.cancel': {
		id?: number | null;
		firstName?: string | null;
		lastName?: string | null;
		phone?: string | null;
		email?: string | null;
		date?: string | null;
		time?: string | null;
		endTime?: string | null;
		dateCreated?: string | null;
		datetime?: string | null;
		price?: string | null;
		paid?: string | null;
		amountPaid?: string | null;
		type?: string | null;
		appointmentTypeID?: number | null;
		classID?: AcuitySchedulingJsonValue | null;
		duration?: string | null;
		calendar?: string | null;
		calendarID?: number | null;
		location?: string | null;
		certificate?: AcuitySchedulingJsonValue | null;
		confirmationPage?: string | null;
		formsText?: string | null;
		notes?: string | null;
		timezone?: string | null;
		forms?: Array<{
			id?: number | null;
			name?: string | null;
			values?: Array<{
				value?: string | null;
				name?: string | null;
				fieldID?: number | null;
				id?: number | null;
			}> | null;
		}> | null;
		noShow?: boolean | null;
	};
	'appointments.create': {
		id?: number | null;
		firstName?: string | null;
		lastName?: string | null;
		phone?: string | null;
		email?: string | null;
		date?: string | null;
		time?: string | null;
		endTime?: string | null;
		dateCreated?: string | null;
		datetime?: string | null;
		price?: string | null;
		paid?: string | null;
		amountPaid?: string | null;
		type?: string | null;
		appointmentTypeID?: number | null;
		classID?: AcuitySchedulingJsonValue | null;
		category?: string | null;
		duration?: string | null;
		calendar?: string | null;
		calendarID?: number | null;
		location?: string | null;
		certificate?: string | null;
		confirmationPage?: string | null;
		formsText?: string | null;
		forms?: Array<AcuitySchedulingJsonValue> | null;
		notes?: string | null;
		timezone?: string | null;
		labels?: Array<{
			id?: number | null;
			name?: string | null;
			color?: string | null;
		}> | null;
	};
	'appointments.get': {
		id?: number | null;
		firstName?: string | null;
		lastName?: string | null;
		phone?: string | null;
		email?: string | null;
		date?: string | null;
		time?: string | null;
		endTime?: string | null;
		dateCreated?: string | null;
		datetime?: string | null;
		price?: string | null;
		paid?: string | null;
		amountPaid?: string | null;
		type?: string | null;
		appointmentTypeID?: number | null;
		classID?: AcuitySchedulingJsonValue | null;
		duration?: string | null;
		calendar?: string | null;
		calendarID?: number | null;
		canClientCancel?: boolean | null;
		canClientReschedule?: boolean | null;
		location?: string | null;
		certificate?: AcuitySchedulingJsonValue | null;
		confirmationPage?: string | null;
		formsText?: string | null;
		notes?: string | null;
		timezone?: string | null;
		scheduledBy?: AcuitySchedulingJsonValue | null;
		forms?: Array<{
			id?: number | null;
			name?: string | null;
			values?: Array<{
				value?: string | null;
				name?: string | null;
				fieldID?: number | null;
				id?: number | null;
			}> | null;
		}> | null;
		labels?: Array<{
			id?: number | null;
			name?: string | null;
			color?: string | null;
		}> | null;
		/** On a canceled appointment: whether it was marked a no-show. */
		noShow?: boolean | null;
	};
	'appointments.list': Array<{
		id?: number | null;
		firstName?: string | null;
		lastName?: string | null;
		phone?: string | null;
		email?: string | null;
		date?: string | null;
		time?: string | null;
		endTime?: string | null;
		dateCreated?: string | null;
		datetime?: string | null;
		price?: string | null;
		paid?: string | null;
		amountPaid?: string | null;
		type?: string | null;
		appointmentTypeID?: number | null;
		addonIDs?: Array<number> | null;
		classID?: number | null;
		duration?: string | null;
		calendar?: string | null;
		calendarID?: number | null;
		canClientCancel?: boolean | null;
		canClientReschedule?: boolean | null;
		location?: string | null;
		certificate?: AcuitySchedulingJsonValue | null;
		confirmationPage?: string | null;
		formsText?: string | null;
		notes?: string | null;
		timezone?: string | null;
		forms?: Array<{
			id?: number | null;
			name?: string | null;
			values?: Array<{
				value?: string | null;
				name?: string | null;
				fieldID?: number | null;
				id?: number | null;
			}> | null;
		}> | null;
		labels?: Array<{
			id?: number | null;
			name?: string | null;
			color?: string | null;
		}> | null;
		calendarTimezone?: string | null;
		canceled?: boolean | null;
		category?: string | null;
		confirmationPagePaymentLink?: string | null;
		datetimeCreated?: string | null;
		priceSold?: string | null;
		/** On a canceled appointment: whether it was marked a no-show. */
		noShow?: boolean | null;
	}>;
	'appointments.listPayments': Array<{
		transactionID?: string | null;
		created?: string | null;
		processor?: string | null;
		amount?: string | null;
	}>;
	'appointments.reschedule': {
		id?: number | null;
		firstName?: string | null;
		lastName?: string | null;
		phone?: string | null;
		email?: string | null;
		date?: string | null;
		time?: string | null;
		endTime?: string | null;
		dateCreated?: string | null;
		datetime?: string | null;
		price?: string | null;
		paid?: string | null;
		amountPaid?: string | null;
		type?: string | null;
		appointmentTypeID?: number | null;
		classID?: AcuitySchedulingJsonValue | null;
		duration?: string | null;
		calendar?: string | null;
		calendarID?: number | null;
		location?: string | null;
		certificate?: AcuitySchedulingJsonValue | null;
		confirmationPage?: string | null;
		formsText?: string | null;
		notes?: string | null;
		timezone?: string | null;
		forms?: Array<{
			id?: number | null;
			name?: string | null;
			values?: Array<{
				value?: string | null;
				name?: string | null;
				fieldID?: number | null;
				id?: number | null;
			}> | null;
		}> | null;
	};
	'appointments.update': {
		id?: number | null;
		firstName?: string | null;
		lastName?: string | null;
		phone?: string | null;
		email?: string | null;
		date?: string | null;
		time?: string | null;
		endTime?: string | null;
		dateCreated?: string | null;
		datetime?: string | null;
		price?: string | null;
		paid?: string | null;
		amountPaid?: string | null;
		type?: string | null;
		appointmentTypeID?: number | null;
		classID?: AcuitySchedulingJsonValue | null;
		duration?: string | null;
		calendar?: string | null;
		calendarID?: number | null;
		location?: string | null;
		certificate?: AcuitySchedulingJsonValue | null;
		confirmationPage?: string | null;
		formsText?: string | null;
		notes?: string | null;
		timezone?: string | null;
		forms?: Array<{
			id?: number | null;
			name?: string | null;
			values?: Array<{
				value?: string | null;
				name?: string | null;
				fieldID?: number | null;
				id?: number | null;
			}> | null;
		}> | null;
		labels?: Array<{
			id?: number | null;
			name?: string | null;
			color?: string | null;
		}> | null;
	};
	'availability.checkTimes': {
		datetime?: string | null;
		appointmentTypeID?: number | null;
		calendarID?: number | null;
		valid?: boolean | null;
	};
	'availability.listClasses': Array<{
		id?: number | null;
		appointmentTypeID?: number | null;
		calendarID?: number | null;
		name?: string | null;
		time?: string | null;
		calendar?: string | null;
		duration?: number | null;
		isSeries?: boolean | null;
		slots?: number | null;
		slotsAvailable?: number | null;
	}>;
	'availability.listDates': Array<{
		date?: string | null;
	}>;
	'availability.listTimes': Array<{
		time?: string | null;
	}>;
	'blocks.create': {
		id?: number | null;
		notes?: string | null;
		description?: string | null;
	};
	'blocks.delete': {
		/** AcuityScheduling accepted the call; it answered with no body. */
		success: true;
	};
	'blocks.get': {
		id?: number | null;
		notes?: string | null;
		description?: string | null;
	};
	'blocks.list': Array<{
		description?: string | null;
		until?: string | null;
		recurring?: string | null;
		notes?: string | null;
		end?: string | null;
		start?: string | null;
		calendarID?: number | null;
		id?: number | null;
	}>;
	'calendars.list': Array<{
		id?: number | null;
		name?: string | null;
		email?: string | null;
		replyTo?: string | null;
		description?: string | null;
		location?: string | null;
		timezone?: string | null;
		image?: boolean | null;
		isValid?: boolean | null;
		thumbnail?: boolean | null;
	}>;
	'certificates.check': {
		id?: number | null;
		certificate?: string | null;
		productID?: number | null;
		orderID?: AcuitySchedulingJsonValue | null;
		appointmentTypeIDs?: Array<number> | null;
		name?: string | null;
		email?: string | null;
		type?: string | null;
		remainingCounts?: {
			'1'?: number | null;
		} | null;
		remainingMinutes?: AcuitySchedulingJsonValue | null;
		expiration?: AcuitySchedulingJsonValue | null;
	};
	'certificates.create': {
		id?: number | null;
		certificate?: string | null;
		productID?: number | null;
		orderID?: AcuitySchedulingJsonValue | null;
		appointmentTypeIDs?: Array<number> | null;
		name?: string | null;
		email?: string | null;
		type?: string | null;
		remainingCounts?: {
			'1'?: number | null;
		} | null;
		remainingMinutes?: AcuitySchedulingJsonValue | null;
		expiration?: AcuitySchedulingJsonValue | null;
	};
	'certificates.delete': {
		/** AcuityScheduling accepted the call; it answered with no body. */
		success: true;
	};
	'certificates.list': Array<{
		id?: number | null;
		certificate?: string | null;
		productID?: number | null;
		orderID?: AcuitySchedulingJsonValue | null;
		appointmentTypeIDs?: Array<number> | null;
		name?: string | null;
		email?: string | null;
		type?: string | null;
		remainingCounts?: {
			'1'?: number | null;
		} | null;
		remainingMinutes?: number | null;
		expiration?: AcuitySchedulingJsonValue | null;
	}>;
	'clients.create': {
		firstName?: string | null;
		lastName?: string | null;
		phone?: string | null;
		notes?: string | null;
	};
	'clients.delete': {
		/** AcuityScheduling accepted the call; it answered with no body. */
		success: true;
	};
	'clients.list': Array<{
		email?: string | null;
		firstName?: string | null;
		lastName?: string | null;
		notes?: string | null;
		phone?: string | null;
	}>;
	'clients.update': {
		firstName?: string | null;
		lastName?: string | null;
		phone?: string | null;
		notes?: string | null;
	};
	'forms.list': Array<{
		id?: number | null;
		appointmentTypeIDs?: Array<number> | null;
		description?: string | null;
		hidden?: boolean | null;
		name?: string | null;
		fields?: Array<{
			id?: number | null;
			name?: string | null;
			options?: Array<string> | null;
			required?: boolean | null;
			type?: string | null;
		}> | null;
	}>;
	'labels.list': Array<{
		id?: number | null;
		name?: string | null;
		color?: string | null;
	}>;
	'me.get': {
		/** Authenticated user ID. */
		id?: number | null;
		/** Email address of the authenticated user. */
		email?: string | null;
		/** Business timezone (IANA). */
		timezone?: string | null;
		/** 0 = Sunday, 1 = Monday (set under Customize Appearance). */
		firstDayOfWeek?: number | null;
		/** ampm or 24h (set under Customize Appearance). */
		timeFormat?: string | null;
		/** Account currency code. */
		currency?: string | null;
		/** Public scheduling URL for this business; use as the base for client booking links. */
		schedulingPage?: string | null;
		/** Default iframe embed HTML for this account (website embeds; optional for API-only integrations). */
		embedCode?: string | null;
		/** Current plan name. */
		plan?: string | null;
		/** Business display name. */
		name?: string | null;
		/** Business description. */
		description?: string | null;
		accentColor?: string | null;
		accountLanguage?: string | null;
		accountPreferences?: string | null;
		accountType?: string | null;
		acuityScheduler?: string | null;
		adminEmail?: string | null;
		avatarUrl?: string | null;
		calendarLimit?: number | null;
		canSendSms?: boolean | null;
		cardPayments?: boolean | null;
		clientsDistinctByPhone?: boolean | null;
		contextWebsiteId?: string | null;
		conversationalBookingEnabled?: boolean | null;
		country?: string | null;
		created?: string | null;
		currencyLabel?: string | null;
		dateFormat?: string | null;
		displayName?: string | null;
		enableTipping?: boolean | null;
		expires?: string | null;
		firstName?: string | null;
		genericScheduler?: string | null;
		hasCollapseCategoriesEnabled?: boolean | null;
		hasEverPaid?: boolean | null;
		hasExpired?: boolean | null;
		hasLowerCalLimitPlan?: boolean | null;
		hasSignedSquarespaceBAA?: boolean | null;
		industry?: AcuitySchedulingJsonValue | null;
		initials?: string | null;
		isAcuityLabs?: boolean | null;
		isAddressVerified?: boolean | null;
		isBilledMonthly?: boolean | null;
		isCircleMember?: boolean | null;
		isHIPAA?: boolean | null;
		isIapBilled?: boolean | null;
		isInSqspOrg?: boolean | null;
		isIntegratedSquarespace?: boolean | null;
		isLegacyPowerhousePlus?: boolean | null;
		isLexiconEnabled?: boolean | null;
		isMigratedAccount?: boolean | null;
		isPastDue?: boolean | null;
		isPretrial?: boolean | null;
		isQA?: boolean | null;
		isSmsVerified?: boolean | null;
		isSquarespaceAttached?: boolean | null;
		isTrial?: boolean | null;
		lastName?: string | null;
		maxCalendars?: number | null;
		memberAccountId?: string | null;
		nextBillingDate?: AcuitySchedulingJsonValue | null;
		oldPlan?: string | null;
		owner?: number | null;
		ownerKey?: string | null;
		parentCalendarCount?: number | null;
		parentExpires?: string | null;
		parentHasEverPaid?: boolean | null;
		parentIsTrial?: boolean | null;
		parentOldPlan?: string | null;
		parentPlan?: string | null;
		pastDueServiceEndDate?: AcuitySchedulingJsonValue | null;
		paymentType?: AcuitySchedulingJsonValue | null;
		planCapabilities?: {
			can_change_timezone?: boolean | null;
			can_hide_powered_by?: boolean | null;
			can_receive_sms?: boolean | null;
			can_send_sms?: boolean | null;
			can_set_css?: boolean | null;
			can_sign_baa?: boolean | null;
			can_use_api?: boolean | null;
			can_use_class_waitlist?: boolean | null;
			can_use_logo?: boolean | null;
			can_use_packages?: boolean | null;
			can_use_waitlist?: boolean | null;
			is_legacy?: boolean | null;
			is_public?: boolean | null;
			priority_support?: boolean | null;
		} | null;
		schedulingSubscriptionId?: AcuitySchedulingJsonValue | null;
		secondoPreviewScheduler?: string | null;
		shouldShowLexiconFeatureGate?: boolean | null;
		showSmsFilteringBanner?: boolean | null;
		squarespaceInternalUrl?: string | null;
		verifiedPhoneNumber?: AcuitySchedulingJsonValue | null;
	};
	'meta.get': {
		/** The IPv4 and IPv6 CIDRs webhooks are sent from. */
		hooks?: Array<string> | null;
	};
	'orders.get': Array<{
		id?: number | null;
		total?: string | null;
		status?: string | null;
		time?: string | null;
		firstName?: string | null;
		lastName?: string | null;
		phone?: string | null;
		email?: string | null;
		title?: string | null;
		notes?: string | null;
	}>;
	'orders.list': Array<{
		id?: number | null;
		total?: string | null;
		status?: string | null;
		time?: string | null;
		firstName?: string | null;
		lastName?: string | null;
		phone?: string | null;
		email?: string | null;
		title?: string | null;
		notes?: string | null;
	}>;
	'products.list': Array<{
		id?: number | null;
		name?: string | null;
		description?: string | null;
		price?: string | null;
		type?: string | null;
		hidden?: boolean | null;
		expires?: AcuitySchedulingJsonValue | null;
		appointmentTypeIDs?: Array<number> | null;
		appointmentTypeCounts?: AcuitySchedulingJsonValue | null;
		minutes?: number | null;
	}>;
	'webhookSubscriptions.create': {
		id?: number | null;
		event?: string | null;
		target?: string | null;
		/** `active`, or `disabled` after five days of failed deliveries. */
		status?: string | null;
	};
	'webhookSubscriptions.delete': {
		/** AcuityScheduling accepted the call; it answered with no body. */
		success: true;
	};
	'webhookSubscriptions.list': Array<{
		id?: number | null;
		event?: string | null;
		target?: string | null;
		/** `active`, or `disabled` after five days of failed deliveries. */
		status?: string | null;
	}>;
};
