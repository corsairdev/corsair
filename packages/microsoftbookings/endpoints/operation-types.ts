// Generated from MicrosoftBookings's OpenAPI spec (https://github.com/microsoftgraph/msgraph-metadata/blob/060cc9c14be4c609042c96681794009353d936a6/openapi/v1.0/openapi.yaml,
// fetched 2026-12-08); microsoftbookings-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type MicrosoftBookingsJsonValue =
	| null
	| boolean
	| number
	| string
	| MicrosoftBookingsJsonValue[]
	| { [key: string]: MicrosoftBookingsJsonValue | undefined };

export const MICROSOFTBOOKINGS_OPERATION_IDS = [
	'appointments.cancel',
	'appointments.create',
	'appointments.delete',
	'appointments.get',
	'appointments.list',
	'appointments.listCalendarView',
	'appointments.update',
	'bookingBusinesses.create',
	'bookingBusinesses.delete',
	'bookingBusinesses.get',
	'bookingBusinesses.list',
	'bookingBusinesses.publish',
	'bookingBusinesses.unpublish',
	'bookingBusinesses.update',
	'customQuestions.create',
	'customQuestions.delete',
	'customQuestions.get',
	'customQuestions.list',
	'customQuestions.update',
	'customers.create',
	'customers.delete',
	'customers.get',
	'customers.list',
	'customers.update',
	'services.create',
	'services.delete',
	'services.get',
	'services.list',
	'services.update',
	'staffMembers.create',
	'staffMembers.delete',
	'staffMembers.get',
	'staffMembers.list',
	'staffMembers.update',
] as const;

export type MicrosoftBookingsOperationId =
	(typeof MICROSOFTBOOKINGS_OPERATION_IDS)[number];

export type MicrosoftBookingsReferenceNumericInput =
	| '-INF'
	| 'INF'
	| 'NaN'
	| null;

export type MicrosoftBookingsMicrosoftGraphAnswerInputTypeInput =
	| 'text'
	| 'radioButton'
	| 'unknownFutureValue';

export type MicrosoftBookingsMicrosoftGraphBookingPageAccessControlInput =
	| 'unrestricted'
	| 'restrictedToOrganization'
	| 'unknownFutureValue';

export type MicrosoftBookingsMicrosoftGraphBookingPageSettingsInput = {
	accessControl?: MicrosoftBookingsMicrosoftGraphBookingPageAccessControlInput;
	/** Custom color for the booking page. The value should be in Hex format. For example, #123456. */
	bookingPageColorCode?: string;
	/** The time zone of the customer. For a list of possible values, see dateTimeTimeZone. */
	businessTimeZone?: string;
	/** The personal data collection and usage consent message in the booking page. */
	customerConsentMessage?: string;
	/** Determines whether the one-time password is required to create an appointment. The default value is false. */
	enforceOneTimePassword?: boolean;
	/** Indicates whether the business logo is displayed on the booking page. The default value is false. */
	isBusinessLogoDisplayEnabled?: boolean;
	/** Enables personal data collection and the usage consent toggle on the booking page. The default value is false. */
	isCustomerConsentEnabled?: boolean;
	/** Indicates whether web crawlers index this page. The defaults value is false. */
	isSearchEngineIndexabilityDisabled?: boolean;
	/** Indicates whether the time zone of the time slot is set to the time zone of the business. The default value is false. */
	isTimeSlotTimeZoneSetToBusinessTimeZone?: boolean;
	/** URL of a webpage that provides the terms and conditions of the business. If a privacy policy isn't included, the following text appears on the booking page as default: 'The policies and practices of {bookingbusinessname} apply to the use of your data.' */
	privacyPolicyWebUrl?: string;
	/** URL of a webpage that provides the terms and conditions of the business. */
	termsAndConditionsWebUrl?: string;
	'@odata.type'?: string;
};

/** Represents the type of pricing of a booking service. */
export type MicrosoftBookingsMicrosoftGraphBookingPriceTypeInput =
	| 'undefined'
	| 'fixedPrice'
	| 'startingAt'
	| 'hourly'
	| 'free'
	| 'priceVaries'
	| 'callUs'
	| 'notSet'
	| 'unknownFutureValue';

export type MicrosoftBookingsMicrosoftGraphBookingQuestionAnswerInput = {
	/** The answer given by the user in case the answerInputType is text. */
	answer?: string | null;
	/** The expected answer type. The possible values are: text, radioButton, unknownFutureValue. */
	answerInputType?: MicrosoftBookingsMicrosoftGraphAnswerInputTypeInput | null;
	/** In case the answerInputType is radioButton, this will consists of a list of possible answer values. */
	answerOptions?: Array<string | null>;
	/** Indicates whether it is mandatory to answer the custom question. */
	isRequired?: boolean | null;
	/** The question. */
	question?: string | null;
	/** The ID of the custom question. */
	questionId?: string | null;
	/** The answers selected by the user. */
	selectedOptions?: Array<string | null>;
	'@odata.type'?: string;
};

export type MicrosoftBookingsMicrosoftGraphBookingQuestionAssignmentInput = {
	/** Indicates whether it's mandatory to answer the custom question. */
	isRequired?: boolean;
	/** The ID of the custom question. */
	questionId?: string;
	'@odata.type'?: string;
};

/** This type represents when and to whom to send an e-mail reminder. */
export type MicrosoftBookingsMicrosoftGraphBookingReminderInput = {
	/** The message in the reminder. */
	message?: string;
	/** The amount of time before the start of an appointment that the reminder should be sent. It's denoted in ISO 8601 format. */
	offset?: string;
	recipients?: MicrosoftBookingsMicrosoftGraphBookingReminderRecipientsInput;
	'@odata.type'?: string;
};

export type MicrosoftBookingsMicrosoftGraphBookingReminderRecipientsInput =
	| 'allAttendees'
	| 'staff'
	| 'customer'
	| 'unknownFutureValue';

/** This type represents the set of policies that dictate how bookings can be created in a Booking Calendar. */
export type MicrosoftBookingsMicrosoftGraphBookingSchedulingPolicyInput = {
	/** True to allow customers to choose a specific person for the booking. */
	allowStaffSelection?: boolean;
	/** Custom availability of the service in a given time frame. */
	customAvailabilities?: Array<MicrosoftBookingsMicrosoftGraphBookingsAvailabilityWindowInput>;
	/** General availability of the service defined by the scheduling policy. */
	generalAvailability?: MicrosoftBookingsMicrosoftGraphBookingsAvailabilityInput | null;
	/** Indicates whether the meeting invite is sent to the customers. The default value is false. */
	isMeetingInviteToCustomersEnabled?: boolean | null;
	/** Maximum number of days in advance that a booking can be made. It follows the ISO 8601 format. */
	maximumAdvance?: string;
	/** The minimum amount of time before which bookings and cancellations must be made. It follows the ISO 8601 format. */
	minimumLeadTime?: string;
	/** True to notify the business via email when a booking is created or changed. Use the email address specified in the email property of the bookingBusiness entity for the business. */
	sendConfirmationsToOwner?: boolean;
	/** Duration of each time slot, denoted in ISO 8601 format. */
	timeSlotInterval?: string;
	'@odata.type'?: string;
};

export type MicrosoftBookingsMicrosoftGraphBookingStaffRoleInput =
	| 'guest'
	| 'administrator'
	| 'viewer'
	| 'externalGuest'
	| 'unknownFutureValue'
	| 'scheduler'
	| 'teamMember';

/** This type represents the set of working hours in a single day of the week. */
export type MicrosoftBookingsMicrosoftGraphBookingWorkHoursInput = {
	day?: MicrosoftBookingsMicrosoftGraphDayOfWeekInput;
	/** A list of start/end times during a day. */
	timeSlots?: Array<MicrosoftBookingsMicrosoftGraphBookingWorkTimeSlotInput>;
	'@odata.type'?: string;
};

export type MicrosoftBookingsMicrosoftGraphBookingWorkTimeSlotInput = {
	/** The time of the day when work stops. For example, 17:00:00.0000000. */
	endTime?: string;
	/** The time of the day when work starts. For example, 08:00:00.0000000. */
	startTime?: string;
	'@odata.type'?: string;
};

export type MicrosoftBookingsMicrosoftGraphBookingsAvailabilityInput = {
	availabilityType?: MicrosoftBookingsMicrosoftGraphBookingsServiceAvailabilityTypeInput;
	/** The hours of operation in a week. The business hours value is set to null if the availability type isn't customWeeklyHours. */
	businessHours?: Array<MicrosoftBookingsMicrosoftGraphBookingWorkHoursInput>;
	'@odata.type'?: string;
};

export type MicrosoftBookingsMicrosoftGraphBookingsAvailabilityWindowInput =
	MicrosoftBookingsMicrosoftGraphBookingsAvailabilityInput & {
		/** End date of the availability window. */
		endDate?: string | null;
		/** Start date of the availability window. */
		startDate?: string | null;
		'@odata.type'?: string;
	};

export type MicrosoftBookingsMicrosoftGraphBookingsServiceAvailabilityTypeInput =
	| 'bookWhenStaffAreFree'
	| 'notBookable'
	| 'customWeeklyHours'
	| 'unknownFutureValue';

export type MicrosoftBookingsMicrosoftGraphDayOfWeekInput =
	| 'sunday'
	| 'monday'
	| 'tuesday'
	| 'wednesday'
	| 'thursday'
	| 'friday'
	| 'saturday';

export type MicrosoftBookingsMicrosoftGraphLocationInput = {
	/** The street address of the location. */
	address?: MicrosoftBookingsMicrosoftGraphPhysicalAddressInput | null;
	/** The geographic coordinates and elevation of the location. */
	coordinates?: MicrosoftBookingsMicrosoftGraphOutlookGeoCoordinatesInput | null;
	/** The name associated with the location. */
	displayName?: string | null;
	/** Optional email address of the location. */
	locationEmailAddress?: string | null;
	/** The type of location. The possible values are: default, conferenceRoom, homeAddress, businessAddress,geoCoordinates, streetAddress, hotel, restaurant, localBusiness, postalAddress. Read-only. */
	locationType?: MicrosoftBookingsMicrosoftGraphLocationTypeInput | null;
	/** Optional URI representing the location. */
	locationUri?: string | null;
	/** For internal use only. */
	uniqueId?: string | null;
	/** For internal use only. */
	uniqueIdType?: MicrosoftBookingsMicrosoftGraphLocationUniqueIdTypeInput | null;
	'@odata.type'?: string;
};

export type MicrosoftBookingsMicrosoftGraphLocationTypeInput =
	| 'default'
	| 'conferenceRoom'
	| 'homeAddress'
	| 'businessAddress'
	| 'geoCoordinates'
	| 'streetAddress'
	| 'hotel'
	| 'restaurant'
	| 'localBusiness'
	| 'postalAddress';

export type MicrosoftBookingsMicrosoftGraphLocationUniqueIdTypeInput =
	| 'unknown'
	| 'locationStore'
	| 'directory'
	| 'private'
	| 'bing';

export type MicrosoftBookingsMicrosoftGraphOutlookGeoCoordinatesInput = {
	/** The accuracy of the latitude and longitude. As an example, the accuracy can be measured in meters, such as the latitude and longitude are accurate to within 50 meters. */
	accuracy?:
		| number
		| null
		| string
		| null
		| MicrosoftBookingsReferenceNumericInput;
	/** The altitude of the location. */
	altitude?:
		| number
		| null
		| string
		| null
		| MicrosoftBookingsReferenceNumericInput;
	/** The accuracy of the altitude. */
	altitudeAccuracy?:
		| number
		| null
		| string
		| null
		| MicrosoftBookingsReferenceNumericInput;
	/** The latitude of the location. */
	latitude?:
		| number
		| null
		| string
		| null
		| MicrosoftBookingsReferenceNumericInput;
	/** The longitude of the location. */
	longitude?:
		| number
		| null
		| string
		| null
		| MicrosoftBookingsReferenceNumericInput;
	'@odata.type'?: string;
};

export type MicrosoftBookingsMicrosoftGraphPhoneInput = {
	language?: string | null;
	/** The phone number. */
	number?: string | null;
	region?: string | null;
	/** The type of phone number. The possible values are: home, business, mobile, other, assistant, homeFax, businessFax, otherFax, pager, radio. */
	type?: MicrosoftBookingsMicrosoftGraphPhoneTypeInput | null;
	'@odata.type'?: string;
};

export type MicrosoftBookingsMicrosoftGraphPhoneTypeInput =
	| 'home'
	| 'business'
	| 'mobile'
	| 'other'
	| 'assistant'
	| 'homeFax'
	| 'businessFax'
	| 'otherFax'
	| 'pager'
	| 'radio';

export type MicrosoftBookingsMicrosoftGraphPhysicalAddressInput = {
	/** The city. */
	city?: string | null;
	/** The country or region. It's a free-format string value, for example, 'United States'. */
	countryOrRegion?: string | null;
	/** The postal code. */
	postalCode?: string | null;
	/** The state. */
	state?: string | null;
	/** The street. */
	street?: string | null;
	'@odata.type'?: string;
};

export type MicrosoftBookingsBaseCollectionPaginationCountResponse = {
	'@odata.count'?: number | null;
	'@odata.nextLink'?: string | null;
};

export type MicrosoftBookingsReferenceNumeric = string | null;

export type MicrosoftBookingsMicrosoftGraphAnswerInputType = string;

export type MicrosoftBookingsMicrosoftGraphBookingAppointment =
	MicrosoftBookingsMicrosoftGraphEntity & {
		/** Additional information that is sent to the customer when an appointment is confirmed. */
		additionalInformation?: string | null;
		/** The URL of the meeting to join anonymously. */
		anonymousJoinWebUrl?: string | null;
		/** The custom label that can be stamped on this appointment by users. */
		appointmentLabel?: string | null;
		/** The date, time, and time zone when the appointment was created. The timestamp type represents date and time information using ISO 8601 format and is always in UTC. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z. */
		createdDateTime?: string | null;
		/** The SMTP address of the bookingCustomer who books the appointment. */
		customerEmailAddress?: string | null;
		/** The customer's name. */
		customerName?: string | null;
		/** Notes from the customer associated with this appointment. You can get the value only when you read this bookingAppointment by its ID. You can set this property only when you initially create an appointment with a new customer. */
		customerNotes?: string | null;
		/** The customer's phone number. */
		customerPhone?: string | null;
		/** A collection of customer properties for an appointment. An appointment contains a list of customer information and each unit will indicate the properties of a customer who is part of that appointment. Optional. */
		customers?: Array<MicrosoftBookingsMicrosoftGraphBookingCustomerInformationBase> | null;
		/** The time zone of the customer. For a list of possible values, see dateTimeTimeZone. */
		customerTimeZone?: string | null;
		/** The length of the appointment, denoted in ISO8601 format. */
		duration?: string | null;
		endDateTime?: MicrosoftBookingsMicrosoftGraphDateTimeTimeZone | null;
		end?: MicrosoftBookingsMicrosoftGraphDateTimeTimeZone | null;
		/** The current number of customers in the appointment. */
		filledAttendeesCount?: number | null;
		/** Indicates that the customer can manage bookings created by the staff. The default value is false. */
		isCustomerAllowedToManageBooking?: boolean | null;
		/** Indicates that the appointment is held online. The default value is false. */
		isLocationOnline?: boolean | null;
		/** The URL of the online meeting for the appointment. */
		joinWebUrl?: string | null;
		/** The date, time, and time zone when the booking business was last updated. The timestamp type represents date and time information using ISO 8601 format and is always in UTC. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z. */
		lastUpdatedDateTime?: string | null;
		/** The maximum number of customers allowed in an appointment. If maximumAttendeesCount of the service is greater than 1, pass valid customer IDs while creating or updating an appointment. To create a customer, use the Create bookingCustomer operation. */
		maximumAttendeesCount?: number | null;
		/** If true indicates that the bookingCustomer for this appointment doesn't wish to receive a confirmation for this appointment. */
		optOutOfCustomerEmail?: boolean | null;
		/** The amount of time to reserve after the appointment ends, for cleaning up, as an example. The value is expressed in ISO8601 format. */
		postBuffer?: string | null;
		/** The amount of time to reserve before the appointment begins, for preparation, as an example. The value is expressed in ISO8601 format. */
		preBuffer?: string | null;
		/** The regular price for an appointment for the specified bookingService. */
		price?:
			| (number | null | string | null | MicrosoftBookingsReferenceNumeric)
			| null;
		priceType?: MicrosoftBookingsMicrosoftGraphBookingPriceType | null;
		/** The collection of customer reminders sent for this appointment. The value of this property is available only when reading this bookingAppointment by its ID. */
		reminders?: Array<MicrosoftBookingsMicrosoftGraphBookingReminder> | null;
		/** Another tracking ID for the appointment, if the appointment was created directly by the customer on the scheduling page, as opposed to by a staff member on behalf of the customer. */
		selfServiceAppointmentId?: string | null;
		/** The ID of the bookingService associated with this appointment. */
		serviceId?: string | null;
		/** The location where the service is delivered. */
		serviceLocation?: MicrosoftBookingsMicrosoftGraphLocation | null;
		/** The name of the bookingService associated with this appointment.This property is optional when creating a new appointment. If not specified, it's computed from the service associated with the appointment by the serviceId property. */
		serviceName?: string | null;
		/** Notes from a bookingStaffMember. The value of this property is available only when reading this bookingAppointment by its ID. */
		serviceNotes?: string | null;
		/** If true, indicates SMS notifications will be sent to the customers for the appointment. Default value is false. */
		smsNotificationsEnabled?: boolean | null;
		/** The ID of each bookingStaffMember who is scheduled in this appointment. */
		staffMemberIds?: Array<string | null> | null;
		startDateTime?: MicrosoftBookingsMicrosoftGraphDateTimeTimeZone | null;
		start?: MicrosoftBookingsMicrosoftGraphDateTimeTimeZone | null;
		'@odata.type'?: string | null;
		start?: MicrosoftBookingsMicrosoftGraphDateTimeTimeZone | null;
		end?: MicrosoftBookingsMicrosoftGraphDateTimeTimeZone | null;
	};

export type MicrosoftBookingsMicrosoftGraphBookingAppointmentCollectionResponse =
	MicrosoftBookingsBaseCollectionPaginationCountResponse & {
		value?: Array<MicrosoftBookingsMicrosoftGraphBookingAppointment> | null;
	};

export type MicrosoftBookingsMicrosoftGraphBookingBusiness =
	MicrosoftBookingsMicrosoftGraphEntity & {
		/** The street address of the business. The address property, together with phone and webSiteUrl, appear in the footer of a business scheduling page. The attribute type of physicalAddress is not supported in v1.0. Internally we map the addresses to the type others. */
		address?: MicrosoftBookingsMicrosoftGraphPhysicalAddress | null;
		/** Settings for the published booking page. */
		bookingPageSettings?: MicrosoftBookingsMicrosoftGraphBookingPageSettings | null;
		/** The hours of operation for the business. */
		businessHours?: Array<MicrosoftBookingsMicrosoftGraphBookingWorkHours> | null;
		/** The type of business. */
		businessType?: string | null;
		/** The date, time, and time zone when the booking business was created. The timestamp type represents date and time information using ISO 8601 format and is always in UTC. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z. */
		createdDateTime?: string | null;
		/** The code for the currency that the business operates in on Microsoft Bookings. */
		defaultCurrencyIso?: string | null;
		/** The name of the business, which interfaces with customers. This name appears at the top of the business scheduling page. */
		displayName?: string | null;
		/** The email address for the business. */
		email?: string | null;
		/** The scheduling page has been made available to external customers. Use the publish and unpublish actions to set this property. Read-only. */
		isPublished?: boolean | null;
		/** The language of the self-service booking page. */
		languageTag?: string | null;
		/** The date, time, and time zone when the booking business was last updated. The timestamp type represents date and time information using ISO 8601 format and is always in UTC. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z. */
		lastUpdatedDateTime?: string | null;
		/** The telephone number for the business. The phone property, together with address and webSiteUrl, appear in the footer of a business scheduling page. */
		phone?: string | null;
		/** The URL for the scheduling page, which is set after you publish or unpublish the page. Read-only. */
		publicUrl?: string | null;
		/** Specifies how bookings can be created for this business. */
		schedulingPolicy?: MicrosoftBookingsMicrosoftGraphBookingSchedulingPolicy | null;
		/** The URL of the business web site. The webSiteUrl property, together with address, phone, appear in the footer of a business scheduling page. */
		webSiteUrl?: string | null;
		/** All the appointments of this business. Read-only. Nullable. */
		appointments?: Array<MicrosoftBookingsMicrosoftGraphBookingAppointment> | null;
		/** The set of appointments of this business in a specified date range. Read-only. Nullable. */
		calendarView?: Array<MicrosoftBookingsMicrosoftGraphBookingAppointment> | null;
		/** All the customers of this business. Read-only. Nullable. */
		customers?: Array<MicrosoftBookingsMicrosoftGraphBookingCustomerBase> | null;
		/** All the custom questions of this business. Read-only. Nullable. */
		customQuestions?: Array<MicrosoftBookingsMicrosoftGraphBookingCustomQuestion> | null;
		/** All the services offered by this business. Read-only. Nullable. */
		services?: Array<MicrosoftBookingsMicrosoftGraphBookingService> | null;
		/** All the staff members that provide services in this business. Read-only. Nullable. */
		staffMembers?: Array<MicrosoftBookingsMicrosoftGraphBookingStaffMemberBase> | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftBookingsMicrosoftGraphBookingBusinessCollectionResponse =
	MicrosoftBookingsBaseCollectionPaginationCountResponse & {
		value?: Array<MicrosoftBookingsMicrosoftGraphBookingBusiness> | null;
	};

export type MicrosoftBookingsMicrosoftGraphBookingCustomQuestion =
	MicrosoftBookingsMicrosoftGraphEntity & {
		/** The expected answer type. The possible values are: text, radioButton, unknownFutureValue. */
		answerInputType?: MicrosoftBookingsMicrosoftGraphAnswerInputType | null;
		/** List of possible answer values. */
		answerOptions?: Array<string | null> | null;
		/** The date, time, and time zone when the custom question was created. The timestamp type represents date and time information using ISO 8601 format and is always in UTC. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z. */
		createdDateTime?: string | null;
		/** The question. */
		displayName?: string | null;
		/** The date, time, and time zone when the custom question was last updated. The timestamp type represents date and time information using ISO 8601 format and is always in UTC. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z. */
		lastUpdatedDateTime?: string | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftBookingsMicrosoftGraphBookingCustomQuestionCollectionResponse =
	MicrosoftBookingsBaseCollectionPaginationCountResponse & {
		value?: Array<MicrosoftBookingsMicrosoftGraphBookingCustomQuestion> | null;
	};

export type MicrosoftBookingsMicrosoftGraphBookingCustomer =
	MicrosoftBookingsMicrosoftGraphBookingCustomerBase & {
		/** Addresses associated with the customer. The attribute type of physicalAddress isn't supported in v1.0. Internally we map the addresses to the type others. */
		addresses?: Array<MicrosoftBookingsMicrosoftGraphPhysicalAddress> | null;
		/** The date, time, and time zone when the customer was created. The timestamp type represents date and time information using ISO 8601 format and is always in UTC. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z. */
		createdDateTime?: string | null;
		/** The name of the customer. */
		displayName?: string | null;
		/** The SMTP address of the customer. */
		emailAddress?: string | null;
		/** The date, time, and time zone when the customer was last updated. The timestamp type represents date and time information using ISO 8601 format and is always in UTC. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z. */
		lastUpdatedDateTime?: string | null;
		/** Phone numbers associated with the customer, including home, business, and mobile numbers. */
		phones?: Array<MicrosoftBookingsMicrosoftGraphPhone> | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftBookingsMicrosoftGraphBookingCustomerBase =
	MicrosoftBookingsMicrosoftGraphEntity & {
		'@odata.type'?: string | null;
	};

export type MicrosoftBookingsMicrosoftGraphBookingCustomerBaseCollectionResponse =
	MicrosoftBookingsBaseCollectionPaginationCountResponse & {
		value?: Array<MicrosoftBookingsMicrosoftGraphBookingCustomer> | null;
	};

export type MicrosoftBookingsMicrosoftGraphBookingCustomerInformationBase = {
	'@odata.type'?: string | null;
};

export type MicrosoftBookingsMicrosoftGraphBookingPageAccessControl = string;

export type MicrosoftBookingsMicrosoftGraphBookingPageSettings = {
	accessControl?: MicrosoftBookingsMicrosoftGraphBookingPageAccessControl | null;
	/** Custom color for the booking page. The value should be in Hex format. For example, #123456. */
	bookingPageColorCode?: string | null;
	/** The time zone of the customer. For a list of possible values, see dateTimeTimeZone. */
	businessTimeZone?: string | null;
	/** The personal data collection and usage consent message in the booking page. */
	customerConsentMessage?: string | null;
	/** Determines whether the one-time password is required to create an appointment. The default value is false. */
	enforceOneTimePassword?: boolean | null;
	/** Indicates whether the business logo is displayed on the booking page. The default value is false. */
	isBusinessLogoDisplayEnabled?: boolean | null;
	/** Enables personal data collection and the usage consent toggle on the booking page. The default value is false. */
	isCustomerConsentEnabled?: boolean | null;
	/** Indicates whether web crawlers index this page. The defaults value is false. */
	isSearchEngineIndexabilityDisabled?: boolean | null;
	/** Indicates whether the time zone of the time slot is set to the time zone of the business. The default value is false. */
	isTimeSlotTimeZoneSetToBusinessTimeZone?: boolean | null;
	/** URL of a webpage that provides the terms and conditions of the business. If a privacy policy isn't included, the following text appears on the booking page as default: 'The policies and practices of {bookingbusinessname} apply to the use of your data.' */
	privacyPolicyWebUrl?: string | null;
	/** URL of a webpage that provides the terms and conditions of the business. */
	termsAndConditionsWebUrl?: string | null;
	'@odata.type'?: string | null;
};

/** Represents the type of pricing of a booking service. */
export type MicrosoftBookingsMicrosoftGraphBookingPriceType = string;

export type MicrosoftBookingsMicrosoftGraphBookingQuestionAssignment = {
	/** Indicates whether it's mandatory to answer the custom question. */
	isRequired?: boolean | null;
	/** The ID of the custom question. */
	questionId?: string | null;
	'@odata.type'?: string | null;
};

/** This type represents when and to whom to send an e-mail reminder. */
export type MicrosoftBookingsMicrosoftGraphBookingReminder = {
	/** The message in the reminder. */
	message?: string | null;
	/** The amount of time before the start of an appointment that the reminder should be sent. It's denoted in ISO 8601 format. */
	offset?: string | null;
	recipients?: MicrosoftBookingsMicrosoftGraphBookingReminderRecipients | null;
	'@odata.type'?: string | null;
};

export type MicrosoftBookingsMicrosoftGraphBookingReminderRecipients = string;

/** This type represents the set of policies that dictate how bookings can be created in a Booking Calendar. */
export type MicrosoftBookingsMicrosoftGraphBookingSchedulingPolicy = {
	/** True to allow customers to choose a specific person for the booking. */
	allowStaffSelection?: boolean | null;
	/** Custom availability of the service in a given time frame. */
	customAvailabilities?: Array<MicrosoftBookingsMicrosoftGraphBookingsAvailabilityWindow> | null;
	/** General availability of the service defined by the scheduling policy. */
	generalAvailability?: MicrosoftBookingsMicrosoftGraphBookingsAvailability | null;
	/** Indicates whether the meeting invite is sent to the customers. The default value is false. */
	isMeetingInviteToCustomersEnabled?: boolean | null;
	/** Maximum number of days in advance that a booking can be made. It follows the ISO 8601 format. */
	maximumAdvance?: string | null;
	/** The minimum amount of time before which bookings and cancellations must be made. It follows the ISO 8601 format. */
	minimumLeadTime?: string | null;
	/** True to notify the business via email when a booking is created or changed. Use the email address specified in the email property of the bookingBusiness entity for the business. */
	sendConfirmationsToOwner?: boolean | null;
	/** Duration of each time slot, denoted in ISO 8601 format. */
	timeSlotInterval?: string | null;
	'@odata.type'?: string | null;
};

export type MicrosoftBookingsMicrosoftGraphBookingService =
	MicrosoftBookingsMicrosoftGraphEntity & {
		/** Additional information that is sent to the customer when an appointment is confirmed. */
		additionalInformation?: string | null;
		/** The date, time, and time zone when the service was created. The timestamp type represents date and time information using ISO 8601 format and is always in UTC. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z. */
		createdDateTime?: string | null;
		/** Contains the set of custom questions associated with a particular service. */
		customQuestions?: Array<MicrosoftBookingsMicrosoftGraphBookingQuestionAssignment> | null;
		/** The default length of the service, represented in numbers of days, hours, minutes, and seconds. For example, P11D23H59M59.999999999999S. */
		defaultDuration?: string | null;
		/** The default physical location for the service. */
		defaultLocation?: MicrosoftBookingsMicrosoftGraphLocation | null;
		/** The default monetary price for the service. */
		defaultPrice?:
			| (number | null | string | null | MicrosoftBookingsReferenceNumeric)
			| null;
		defaultPriceType?: MicrosoftBookingsMicrosoftGraphBookingPriceType | null;
		/** The default set of reminders for an appointment of this service. The value of this property is available only when reading this bookingService by its ID. */
		defaultReminders?: Array<MicrosoftBookingsMicrosoftGraphBookingReminder> | null;
		/** A text description for the service. */
		description?: string | null;
		/** A service name. */
		displayName?: string | null;
		/** Indicates if an anonymousJoinWebUrl(webrtcUrl) is generated for the appointment booked for this service. The default value is false. */
		isAnonymousJoinEnabled?: boolean | null;
		/** Indicates that the customer can manage bookings created by the staff. The default value is false. */
		isCustomerAllowedToManageBooking?: boolean | null;
		/** True indicates that this service isn't available to customers for booking. */
		isHiddenFromCustomers?: boolean | null;
		/** Indicates that the appointments for the service are held online. The default value is false. */
		isLocationOnline?: boolean | null;
		/** The language of the self-service booking page. */
		languageTag?: string | null;
		/** The date, time, and time zone when the service was last updated. The timestamp type represents date and time information using ISO 8601 format and is always in UTC. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z. */
		lastUpdatedDateTime?: string | null;
		/** The maximum number of customers allowed in a service. If maximumAttendeesCount of the service is greater than 1, pass valid customer IDs while creating or updating an appointment. To create a customer, use the Create bookingCustomer operation. */
		maximumAttendeesCount?: number | null;
		/** Additional information about this service. */
		notes?: string | null;
		/** The time to buffer after an appointment for this service ends, and before the next customer appointment can be booked. */
		postBuffer?: string | null;
		/** The time to buffer before an appointment for this service can start. */
		preBuffer?: string | null;
		/** The set of policies that determine how appointments for this type of service should be created and managed. */
		schedulingPolicy?: MicrosoftBookingsMicrosoftGraphBookingSchedulingPolicy | null;
		/** True indicates SMS notifications can be sent to the customers for the appointment of the service. Default value is false. */
		smsNotificationsEnabled?: boolean | null;
		/** Represents those staff members who provide this service. */
		staffMemberIds?: Array<string | null> | null;
		/** The URL a customer uses to access the service. */
		webUrl?: string | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftBookingsMicrosoftGraphBookingServiceCollectionResponse =
	MicrosoftBookingsBaseCollectionPaginationCountResponse & {
		value?: Array<MicrosoftBookingsMicrosoftGraphBookingService> | null;
	};

export type MicrosoftBookingsMicrosoftGraphBookingStaffMember =
	MicrosoftBookingsMicrosoftGraphBookingStaffMemberBase & {
		/** True means that if the staff member is a Microsoft 365 user, the Bookings API would verify the staff member's availability in their personal calendar in Microsoft 365, before making a booking. */
		availabilityIsAffectedByPersonalCalendar?: boolean | null;
		/** The date, time, and time zone when the staff member was created. The timestamp type represents date and time information using ISO 8601 format and is always in UTC. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z. */
		createdDateTime?: string | null;
		/** The name of the staff member, as displayed to customers. Required. */
		displayName?: string | null;
		/** The email address of the staff member. This email address can be in the same Microsoft 365 tenant as the business, or in a different email domain. This email address can be used if the sendConfirmationsToOwner property is set to true in the scheduling policy of the business. Required. */
		emailAddress?: string | null;
		/** Indicates that a staff member is notified via email when a booking assigned to them is created or changed. The default value is true. */
		isEmailNotificationEnabled?: boolean | null;
		/** The date, time, and time zone when the staff member was last updated. The timestamp type represents date and time information using ISO 8601 format and is always in UTC. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z. */
		lastUpdatedDateTime?: string | null;
		membershipStatus?: MicrosoftBookingsMicrosoftGraphBookingStaffMembershipStatus | null;
		role?: MicrosoftBookingsMicrosoftGraphBookingStaffRole | null;
		/** The time zone of the staff member. For a list of possible values, see dateTimeTimeZone. */
		timeZone?: string | null;
		/** True means the staff member's availability is as specified in the businessHours property of the business. False means the availability is determined by the staff member's workingHours property setting. */
		useBusinessHours?: boolean | null;
		/** The range of hours each day of the week that the staff member is available for booking. By default, they're initialized to be the same as the businessHours property of the business. */
		workingHours?: Array<MicrosoftBookingsMicrosoftGraphBookingWorkHours> | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftBookingsMicrosoftGraphBookingStaffMemberBase =
	MicrosoftBookingsMicrosoftGraphEntity & {
		'@odata.type'?: string | null;
	};

export type MicrosoftBookingsMicrosoftGraphBookingStaffMemberBaseCollectionResponse =
	MicrosoftBookingsBaseCollectionPaginationCountResponse & {
		value?: Array<MicrosoftBookingsMicrosoftGraphBookingStaffMember> | null;
	};

export type MicrosoftBookingsMicrosoftGraphBookingStaffMembershipStatus =
	string;

export type MicrosoftBookingsMicrosoftGraphBookingStaffRole = string;

/** This type represents the set of working hours in a single day of the week. */
export type MicrosoftBookingsMicrosoftGraphBookingWorkHours = {
	day?: MicrosoftBookingsMicrosoftGraphDayOfWeek | null;
	/** A list of start/end times during a day. */
	timeSlots?: Array<MicrosoftBookingsMicrosoftGraphBookingWorkTimeSlot> | null;
	'@odata.type'?: string | null;
};

export type MicrosoftBookingsMicrosoftGraphBookingWorkTimeSlot = {
	/** The time of the day when work stops. For example, 17:00:00.0000000. */
	endTime?: string | null;
	/** The time of the day when work starts. For example, 08:00:00.0000000. */
	startTime?: string | null;
	'@odata.type'?: string | null;
};

export type MicrosoftBookingsMicrosoftGraphBookingsAvailability = {
	availabilityType?: MicrosoftBookingsMicrosoftGraphBookingsServiceAvailabilityType | null;
	/** The hours of operation in a week. The business hours value is set to null if the availability type isn't customWeeklyHours. */
	businessHours?: Array<MicrosoftBookingsMicrosoftGraphBookingWorkHours> | null;
	'@odata.type'?: string | null;
};

export type MicrosoftBookingsMicrosoftGraphBookingsAvailabilityWindow =
	MicrosoftBookingsMicrosoftGraphBookingsAvailability & {
		/** End date of the availability window. */
		endDate?: string | null;
		/** Start date of the availability window. */
		startDate?: string | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftBookingsMicrosoftGraphBookingsServiceAvailabilityType =
	string;

export type MicrosoftBookingsMicrosoftGraphDateTimeTimeZone = {
	/** A single point of time in a combined date and time representation ({date}T{time}; for example, 2017-08-29T04:00:00.0000000). */
	dateTime?: string | null;
	/** Represents a time zone, for example, 'Pacific Standard Time'. See below for more possible values. */
	timeZone?: string | null;
	'@odata.type'?: string | null;
};

export type MicrosoftBookingsMicrosoftGraphDayOfWeek = string;

export type MicrosoftBookingsMicrosoftGraphEntity = {
	/** The unique identifier for an entity. Read-only. */
	id?: string | null;
	'@odata.type'?: string | null;
};

export type MicrosoftBookingsMicrosoftGraphLocation = {
	/** The street address of the location. */
	address?: MicrosoftBookingsMicrosoftGraphPhysicalAddress | null;
	/** The geographic coordinates and elevation of the location. */
	coordinates?: MicrosoftBookingsMicrosoftGraphOutlookGeoCoordinates | null;
	/** The name associated with the location. */
	displayName?: string | null;
	/** Optional email address of the location. */
	locationEmailAddress?: string | null;
	/** The type of location. The possible values are: default, conferenceRoom, homeAddress, businessAddress,geoCoordinates, streetAddress, hotel, restaurant, localBusiness, postalAddress. Read-only. */
	locationType?: MicrosoftBookingsMicrosoftGraphLocationType | null;
	/** Optional URI representing the location. */
	locationUri?: string | null;
	/** For internal use only. */
	uniqueId?: string | null;
	/** For internal use only. */
	uniqueIdType?: MicrosoftBookingsMicrosoftGraphLocationUniqueIdType | null;
	'@odata.type'?: string | null;
};

export type MicrosoftBookingsMicrosoftGraphLocationType = string;

export type MicrosoftBookingsMicrosoftGraphLocationUniqueIdType = string;

export type MicrosoftBookingsMicrosoftGraphOutlookGeoCoordinates = {
	/** The accuracy of the latitude and longitude. As an example, the accuracy can be measured in meters, such as the latitude and longitude are accurate to within 50 meters. */
	accuracy?:
		| (number | null | string | null | MicrosoftBookingsReferenceNumeric)
		| null;
	/** The altitude of the location. */
	altitude?:
		| (number | null | string | null | MicrosoftBookingsReferenceNumeric)
		| null;
	/** The accuracy of the altitude. */
	altitudeAccuracy?:
		| (number | null | string | null | MicrosoftBookingsReferenceNumeric)
		| null;
	/** The latitude of the location. */
	latitude?:
		| (number | null | string | null | MicrosoftBookingsReferenceNumeric)
		| null;
	/** The longitude of the location. */
	longitude?:
		| (number | null | string | null | MicrosoftBookingsReferenceNumeric)
		| null;
	'@odata.type'?: string | null;
};

export type MicrosoftBookingsMicrosoftGraphPhone = {
	language?: string | null;
	/** The phone number. */
	number?: string | null;
	region?: string | null;
	/** The type of phone number. The possible values are: home, business, mobile, other, assistant, homeFax, businessFax, otherFax, pager, radio. */
	type?: MicrosoftBookingsMicrosoftGraphPhoneType | null;
	'@odata.type'?: string | null;
};

export type MicrosoftBookingsMicrosoftGraphPhoneType = string;

export type MicrosoftBookingsMicrosoftGraphPhysicalAddress = {
	/** The city. */
	city?: string | null;
	/** The country or region. It's a free-format string value, for example, 'United States'. */
	countryOrRegion?: string | null;
	/** The postal code. */
	postalCode?: string | null;
	/** The state. */
	state?: string | null;
	/** The street. */
	street?: string | null;
	'@odata.type'?: string | null;
};

export type MicrosoftBookingsOperationInputs = {
	'appointments.cancel': {
		/** The unique identifier of bookingBusiness */
		bookingBusinessId: string;
		/** The unique identifier of bookingAppointment */
		bookingAppointmentId: string;
		cancellationMessage?: string | null;
	};
	'appointments.create': {
		'@odata.type'?: '#microsoft.graph.bookingAppointment';
		/** The unique identifier of bookingBusiness */
		bookingBusinessId: string;
		/** Additional information that is sent to the customer when an appointment is confirmed. */
		additionalInformation?: string | null;
		/** The custom label that can be stamped on this appointment by users. */
		appointmentLabel?: string | null;
		/** The SMTP address of the bookingCustomer who books the appointment. */
		customerEmailAddress?: string | null;
		/** The customer's name. */
		customerName?: string | null;
		/** Notes from the customer associated with this appointment. You can get the value only when you read this bookingAppointment by its ID. You can set this property only when you initially create an appointment with a new customer. */
		customerNotes?: string | null;
		/** The customer's phone number. */
		customerPhone?: string | null;
		/** The time zone of the customer. For a list of possible values, see dateTimeTimeZone. */
		customerTimeZone?: string | null;
		customers?: Array<{
			/** The ID of the bookingCustomer for this appointment. If no ID is specified when an appointment is created, then a new bookingCustomer object is created. Once set, you should consider the customerId immutable. */
			customerId?: string | null;
			/** The customer's name. */
			name?: string | null;
			/** The SMTP address of the bookingCustomer who is booking the appointment */
			emailAddress?: string | null;
			/** The customer's phone number. */
			phone?: string | null;
			/** Notes from the customer associated with this appointment. You can get the value only when reading this bookingAppointment by its ID. You can set this property only when initially creating an appointment with a new customer. After that point, the value is computed from the customer represented by… */
			notes?: string | null;
			/** Represents location information for the bookingCustomer who is booking the appointment. */
			location?: MicrosoftBookingsMicrosoftGraphLocationInput | null;
			/** The time zone of the customer. For a list of possible values, see dateTimeTimeZone. */
			timeZone?: string | null;
			/** It consists of the list of custom questions and answers given by the customer as part of the appointment */
			customQuestionAnswers?: Array<MicrosoftBookingsMicrosoftGraphBookingQuestionAnswerInput>;
			'@odata.type'?: '#microsoft.graph.bookingCustomerInformation';
		}>;
		/** Indicates that the customer can manage bookings created by the staff. The default value is false. */
		isCustomerAllowedToManageBooking?: boolean | null;
		/** Indicates that the appointment is held online. The default value is false. */
		isLocationOnline?: boolean;
		/** The maximum number of customers allowed in an appointment. If maximumAttendeesCount of the service is greater than 1, pass valid customer IDs while creating or updating an appointment. To create a customer, use the Create bookingCustomer operation. */
		maximumAttendeesCount?: number;
		/** If true indicates that the bookingCustomer for this appointment doesn't wish to receive a confirmation for this appointment. */
		optOutOfCustomerEmail?: boolean;
		/** The amount of time to reserve after the appointment ends, for cleaning up, as an example. The value is expressed in ISO8601 format. */
		postBuffer?: string;
		/** The amount of time to reserve before the appointment begins, for preparation, as an example. The value is expressed in ISO8601 format. */
		preBuffer?: string;
		/** The regular price for an appointment for the specified bookingService. */
		price?:
			| number
			| null
			| string
			| null
			| MicrosoftBookingsReferenceNumericInput;
		priceType?: MicrosoftBookingsMicrosoftGraphBookingPriceTypeInput;
		/** The collection of customer reminders sent for this appointment. The value of this property is available only when reading this bookingAppointment by its ID. */
		reminders?: Array<MicrosoftBookingsMicrosoftGraphBookingReminderInput>;
		/** The ID of the bookingService associated with this appointment. */
		serviceId: string | null;
		/** The location where the service is delivered. */
		serviceLocation?: MicrosoftBookingsMicrosoftGraphLocationInput | null;
		/** The name of the bookingService associated with this appointment.This property is optional when creating a new appointment. If not specified, it's computed from the service associated with the appointment by the serviceId property. */
		serviceName?: string;
		/** Notes from a bookingStaffMember. The value of this property is available only when reading this bookingAppointment by its ID. */
		serviceNotes?: string | null;
		/** If true, indicates SMS notifications will be sent to the customers for the appointment. Default value is false. */
		smsNotificationsEnabled?: boolean;
		/** The ID of each bookingStaffMember who is scheduled in this appointment. */
		staffMemberIds?: Array<string | null>;
		start: {
			'@odata.type'?: '#microsoft.graph.dateTimeTimeZone';
			dateTime: string;
			timeZone: string;
		};
		end: {
			'@odata.type'?: '#microsoft.graph.dateTimeTimeZone';
			dateTime: string;
			timeZone: string;
		};
	};
	'appointments.delete': {
		/** The unique identifier of bookingBusiness */
		bookingBusinessId: string;
		/** The unique identifier of bookingAppointment */
		bookingAppointmentId: string;
		/** ETag */
		ifMatch?: string;
	};
	'appointments.get': {
		/** The unique identifier of bookingBusiness */
		bookingBusinessId: string;
		/** The unique identifier of bookingAppointment */
		bookingAppointmentId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'appointments.list': {
		/** The unique identifier of bookingBusiness */
		bookingBusinessId: string;
		/** Include count of items */
		count?: boolean;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'appointments.listCalendarView': {
		/** The unique identifier of bookingBusiness */
		bookingBusinessId: string;
		/** The start date and time of the time range, represented in ISO 8601 format. For example, 2019-11-08T19:00:00-08:00 */
		start: string;
		/** The end date and time of the time range, represented in ISO 8601 format. For example, 2019-11-08T20:00:00-08:00 */
		end: string;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'appointments.update': {
		'@odata.type'?: '#microsoft.graph.bookingAppointment';
		/** The unique identifier of bookingBusiness */
		bookingBusinessId: string;
		/** The unique identifier of bookingAppointment */
		bookingAppointmentId: string;
		/** Additional information that is sent to the customer when an appointment is confirmed. */
		additionalInformation?: string | null;
		/** The custom label that can be stamped on this appointment by users. */
		appointmentLabel?: string | null;
		/** The SMTP address of the bookingCustomer who books the appointment. */
		customerEmailAddress?: string | null;
		/** The customer's name. */
		customerName?: string | null;
		/** Notes from the customer associated with this appointment. You can get the value only when you read this bookingAppointment by its ID. You can set this property only when you initially create an appointment with a new customer. */
		customerNotes?: string | null;
		/** The customer's phone number. */
		customerPhone?: string | null;
		/** The time zone of the customer. For a list of possible values, see dateTimeTimeZone. */
		customerTimeZone?: string | null;
		customers?: Array<{
			/** The ID of the bookingCustomer for this appointment. If no ID is specified when an appointment is created, then a new bookingCustomer object is created. Once set, you should consider the customerId immutable. */
			customerId?: string | null;
			/** The customer's name. */
			name?: string | null;
			/** The SMTP address of the bookingCustomer who is booking the appointment */
			emailAddress?: string | null;
			/** The customer's phone number. */
			phone?: string | null;
			/** Notes from the customer associated with this appointment. You can get the value only when reading this bookingAppointment by its ID. You can set this property only when initially creating an appointment with a new customer. After that point, the value is computed from the customer represented by… */
			notes?: string | null;
			/** Represents location information for the bookingCustomer who is booking the appointment. */
			location?: MicrosoftBookingsMicrosoftGraphLocationInput | null;
			/** The time zone of the customer. For a list of possible values, see dateTimeTimeZone. */
			timeZone?: string | null;
			/** It consists of the list of custom questions and answers given by the customer as part of the appointment */
			customQuestionAnswers?: Array<MicrosoftBookingsMicrosoftGraphBookingQuestionAnswerInput>;
			'@odata.type'?: '#microsoft.graph.bookingCustomerInformation';
		}>;
		/** Indicates that the customer can manage bookings created by the staff. The default value is false. */
		isCustomerAllowedToManageBooking?: boolean | null;
		/** Indicates that the appointment is held online. The default value is false. */
		isLocationOnline?: boolean;
		/** The maximum number of customers allowed in an appointment. If maximumAttendeesCount of the service is greater than 1, pass valid customer IDs while creating or updating an appointment. To create a customer, use the Create bookingCustomer operation. */
		maximumAttendeesCount?: number;
		/** If true indicates that the bookingCustomer for this appointment doesn't wish to receive a confirmation for this appointment. */
		optOutOfCustomerEmail?: boolean;
		/** The amount of time to reserve after the appointment ends, for cleaning up, as an example. The value is expressed in ISO8601 format. */
		postBuffer?: string;
		/** The amount of time to reserve before the appointment begins, for preparation, as an example. The value is expressed in ISO8601 format. */
		preBuffer?: string;
		/** The regular price for an appointment for the specified bookingService. */
		price?:
			| number
			| null
			| string
			| null
			| MicrosoftBookingsReferenceNumericInput;
		priceType?: MicrosoftBookingsMicrosoftGraphBookingPriceTypeInput;
		/** The collection of customer reminders sent for this appointment. The value of this property is available only when reading this bookingAppointment by its ID. */
		reminders?: Array<MicrosoftBookingsMicrosoftGraphBookingReminderInput>;
		/** The ID of the bookingService associated with this appointment. */
		serviceId?: string | null;
		/** The location where the service is delivered. */
		serviceLocation?: MicrosoftBookingsMicrosoftGraphLocationInput | null;
		/** The name of the bookingService associated with this appointment.This property is optional when creating a new appointment. If not specified, it's computed from the service associated with the appointment by the serviceId property. */
		serviceName?: string;
		/** Notes from a bookingStaffMember. The value of this property is available only when reading this bookingAppointment by its ID. */
		serviceNotes?: string | null;
		/** If true, indicates SMS notifications will be sent to the customers for the appointment. Default value is false. */
		smsNotificationsEnabled?: boolean;
		/** The ID of each bookingStaffMember who is scheduled in this appointment. */
		staffMemberIds?: Array<string | null>;
		start?: {
			'@odata.type'?: '#microsoft.graph.dateTimeTimeZone';
			dateTime: string;
			timeZone: string;
		};
		end?: {
			'@odata.type'?: '#microsoft.graph.dateTimeTimeZone';
			dateTime: string;
			timeZone: string;
		};
	};
	'bookingBusinesses.create': {
		/** The street address of the business. The address property, together with phone and webSiteUrl, appear in the footer of a business scheduling page. The attribute type of physicalAddress is not supported in v1.0. Internally we map the addresses to the type others. */
		address?: MicrosoftBookingsMicrosoftGraphPhysicalAddressInput | null;
		/** Settings for the published booking page. */
		bookingPageSettings?: MicrosoftBookingsMicrosoftGraphBookingPageSettingsInput | null;
		/** The hours of operation for the business. */
		businessHours?: Array<MicrosoftBookingsMicrosoftGraphBookingWorkHoursInput>;
		/** The type of business. */
		businessType?: string | null;
		/** The code for the currency that the business operates in on Microsoft Bookings. */
		defaultCurrencyIso?: string | null;
		/** The name of the business, which interfaces with customers. This name appears at the top of the business scheduling page. */
		displayName: string;
		/** The email address for the business. */
		email?: string | null;
		/** The language of the self-service booking page. */
		languageTag?: string | null;
		/** The telephone number for the business. The phone property, together with address and webSiteUrl, appear in the footer of a business scheduling page. */
		phone?: string | null;
		/** Specifies how bookings can be created for this business. */
		schedulingPolicy?: MicrosoftBookingsMicrosoftGraphBookingSchedulingPolicyInput | null;
		/** The URL of the business web site. The webSiteUrl property, together with address, phone, appear in the footer of a business scheduling page. */
		webSiteUrl?: string | null;
	};
	'bookingBusinesses.delete': {
		/** The unique identifier of bookingBusiness */
		bookingBusinessId: string;
		/** ETag */
		ifMatch?: string;
	};
	'bookingBusinesses.get': {
		/** The unique identifier of bookingBusiness */
		bookingBusinessId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'bookingBusinesses.list': {
		/** Include count of items */
		count?: boolean;
		query?: string;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'bookingBusinesses.publish': {
		/** The unique identifier of bookingBusiness */
		bookingBusinessId: string;
	};
	'bookingBusinesses.unpublish': {
		/** The unique identifier of bookingBusiness */
		bookingBusinessId: string;
	};
	'bookingBusinesses.update': {
		/** The unique identifier of bookingBusiness */
		bookingBusinessId: string;
		/** The street address of the business. The address property, together with phone and webSiteUrl, appear in the footer of a business scheduling page. The attribute type of physicalAddress is not supported in v1.0. Internally we map the addresses to the type others. */
		address?: MicrosoftBookingsMicrosoftGraphPhysicalAddressInput | null;
		/** Settings for the published booking page. */
		bookingPageSettings?: MicrosoftBookingsMicrosoftGraphBookingPageSettingsInput | null;
		/** The hours of operation for the business. */
		businessHours?: Array<MicrosoftBookingsMicrosoftGraphBookingWorkHoursInput>;
		/** The type of business. */
		businessType?: string | null;
		/** The code for the currency that the business operates in on Microsoft Bookings. */
		defaultCurrencyIso?: string | null;
		/** The language of the self-service booking page. */
		languageTag?: string | null;
		/** The telephone number for the business. The phone property, together with address and webSiteUrl, appear in the footer of a business scheduling page. */
		phone?: string | null;
		/** Specifies how bookings can be created for this business. */
		schedulingPolicy?: MicrosoftBookingsMicrosoftGraphBookingSchedulingPolicyInput | null;
		/** The URL of the business web site. The webSiteUrl property, together with address, phone, appear in the footer of a business scheduling page. */
		webSiteUrl?: string | null;
	};
	'customQuestions.create': {
		/** The unique identifier of bookingBusiness */
		bookingBusinessId: string;
		/** The expected answer type. The possible values are: text, radioButton, unknownFutureValue. */
		answerInputType?: MicrosoftBookingsMicrosoftGraphAnswerInputTypeInput | null;
		/** List of possible answer values. */
		answerOptions?: Array<string | null>;
		/** The question. */
		displayName: string;
	};
	'customQuestions.delete': {
		/** The unique identifier of bookingBusiness */
		bookingBusinessId: string;
		/** The unique identifier of bookingCustomQuestion */
		bookingCustomQuestionId: string;
		/** ETag */
		ifMatch?: string;
	};
	'customQuestions.get': {
		/** The unique identifier of bookingBusiness */
		bookingBusinessId: string;
		/** The unique identifier of bookingCustomQuestion */
		bookingCustomQuestionId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'customQuestions.list': {
		/** The unique identifier of bookingBusiness */
		bookingBusinessId: string;
		/** Include count of items */
		count?: boolean;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'customQuestions.update': {
		/** The unique identifier of bookingBusiness */
		bookingBusinessId: string;
		/** The unique identifier of bookingCustomQuestion */
		bookingCustomQuestionId: string;
		/** The expected answer type. The possible values are: text, radioButton, unknownFutureValue. */
		answerInputType?: MicrosoftBookingsMicrosoftGraphAnswerInputTypeInput | null;
		/** List of possible answer values. */
		answerOptions?: Array<string | null>;
		/** The question. */
		displayName?: string;
	};
	'customers.create': {
		/** The unique identifier of bookingBusiness */
		bookingBusinessId: string;
		'@odata.type': '#microsoft.graph.bookingCustomer';
		/** Addresses associated with the customer. The attribute type of physicalAddress isn't supported in v1.0. Internally we map the addresses to the type others. */
		addresses?: Array<MicrosoftBookingsMicrosoftGraphPhysicalAddressInput>;
		/** The name of the customer. */
		displayName: string;
		/** The SMTP address of the customer. */
		emailAddress?: string | null;
		/** Phone numbers associated with the customer, including home, business, and mobile numbers. */
		phones?: Array<MicrosoftBookingsMicrosoftGraphPhoneInput>;
	};
	'customers.delete': {
		/** The unique identifier of bookingBusiness */
		bookingBusinessId: string;
		/** The unique identifier of bookingCustomerBase */
		bookingCustomerBaseId: string;
		/** ETag */
		ifMatch?: string;
	};
	'customers.get': {
		/** The unique identifier of bookingBusiness */
		bookingBusinessId: string;
		/** The unique identifier of bookingCustomerBase */
		bookingCustomerBaseId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'customers.list': {
		/** The unique identifier of bookingBusiness */
		bookingBusinessId: string;
		/** Include count of items */
		count?: boolean;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'customers.update': {
		/** The unique identifier of bookingBusiness */
		bookingBusinessId: string;
		/** The unique identifier of bookingCustomerBase */
		bookingCustomerBaseId: string;
		'@odata.type'?: '#microsoft.graph.bookingCustomer';
		/** Addresses associated with the customer. The attribute type of physicalAddress isn't supported in v1.0. Internally we map the addresses to the type others. */
		addresses?: Array<MicrosoftBookingsMicrosoftGraphPhysicalAddressInput>;
		/** The name of the customer. */
		displayName?: string;
		/** The SMTP address of the customer. */
		emailAddress?: string | null;
		/** Phone numbers associated with the customer, including home, business, and mobile numbers. */
		phones?: Array<MicrosoftBookingsMicrosoftGraphPhoneInput>;
	};
	'services.create': {
		/** The unique identifier of bookingBusiness */
		bookingBusinessId: string;
		/** Additional information that is sent to the customer when an appointment is confirmed. */
		additionalInformation?: string | null;
		/** Contains the set of custom questions associated with a particular service. */
		customQuestions?: Array<MicrosoftBookingsMicrosoftGraphBookingQuestionAssignmentInput>;
		/** The default length of the service, represented in numbers of days, hours, minutes, and seconds. For example, P11D23H59M59.999999999999S. */
		defaultDuration?: string;
		/** The default physical location for the service. */
		defaultLocation?: MicrosoftBookingsMicrosoftGraphLocationInput | null;
		/** The default monetary price for the service. */
		defaultPrice?:
			| number
			| null
			| string
			| null
			| MicrosoftBookingsReferenceNumericInput;
		defaultPriceType?: MicrosoftBookingsMicrosoftGraphBookingPriceTypeInput;
		/** The default set of reminders for an appointment of this service. The value of this property is available only when reading this bookingService by its ID. */
		defaultReminders?: Array<MicrosoftBookingsMicrosoftGraphBookingReminderInput>;
		/** A text description for the service. */
		description?: string | null;
		/** A service name. */
		displayName: string;
		/** Indicates if an anonymousJoinWebUrl(webrtcUrl) is generated for the appointment booked for this service. The default value is false. */
		isAnonymousJoinEnabled?: boolean;
		/** Indicates that the customer can manage bookings created by the staff. The default value is false. */
		isCustomerAllowedToManageBooking?: boolean | null;
		/** True indicates that this service isn't available to customers for booking. */
		isHiddenFromCustomers?: boolean;
		/** Indicates that the appointments for the service are held online. The default value is false. */
		isLocationOnline?: boolean;
		/** The language of the self-service booking page. */
		languageTag?: string;
		/** The maximum number of customers allowed in a service. If maximumAttendeesCount of the service is greater than 1, pass valid customer IDs while creating or updating an appointment. To create a customer, use the Create bookingCustomer operation. */
		maximumAttendeesCount?: number;
		/** Additional information about this service. */
		notes?: string | null;
		/** The time to buffer after an appointment for this service ends, and before the next customer appointment can be booked. */
		postBuffer?: string;
		/** The time to buffer before an appointment for this service can start. */
		preBuffer?: string;
		/** The set of policies that determine how appointments for this type of service should be created and managed. */
		schedulingPolicy?: MicrosoftBookingsMicrosoftGraphBookingSchedulingPolicyInput | null;
		/** True indicates SMS notifications can be sent to the customers for the appointment of the service. Default value is false. */
		smsNotificationsEnabled?: boolean;
		/** Represents those staff members who provide this service. */
		staffMemberIds?: Array<string | null>;
	};
	'services.delete': {
		/** The unique identifier of bookingBusiness */
		bookingBusinessId: string;
		/** The unique identifier of bookingService */
		bookingServiceId: string;
		/** ETag */
		ifMatch?: string;
	};
	'services.get': {
		/** The unique identifier of bookingBusiness */
		bookingBusinessId: string;
		/** The unique identifier of bookingService */
		bookingServiceId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'services.list': {
		/** The unique identifier of bookingBusiness */
		bookingBusinessId: string;
		/** Include count of items */
		count?: boolean;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'services.update': {
		/** The unique identifier of bookingBusiness */
		bookingBusinessId: string;
		/** The unique identifier of bookingService */
		bookingServiceId: string;
		/** Additional information that is sent to the customer when an appointment is confirmed. */
		additionalInformation?: string | null;
		/** Contains the set of custom questions associated with a particular service. */
		customQuestions?: Array<MicrosoftBookingsMicrosoftGraphBookingQuestionAssignmentInput>;
		/** The default length of the service, represented in numbers of days, hours, minutes, and seconds. For example, P11D23H59M59.999999999999S. */
		defaultDuration?: string;
		/** The default physical location for the service. */
		defaultLocation?: MicrosoftBookingsMicrosoftGraphLocationInput | null;
		/** The default monetary price for the service. */
		defaultPrice?:
			| number
			| null
			| string
			| null
			| MicrosoftBookingsReferenceNumericInput;
		defaultPriceType?: MicrosoftBookingsMicrosoftGraphBookingPriceTypeInput;
		/** The default set of reminders for an appointment of this service. The value of this property is available only when reading this bookingService by its ID. */
		defaultReminders?: Array<MicrosoftBookingsMicrosoftGraphBookingReminderInput>;
		/** A text description for the service. */
		description?: string | null;
		/** A service name. */
		displayName?: string;
		/** Indicates if an anonymousJoinWebUrl(webrtcUrl) is generated for the appointment booked for this service. The default value is false. */
		isAnonymousJoinEnabled?: boolean;
		/** Indicates that the customer can manage bookings created by the staff. The default value is false. */
		isCustomerAllowedToManageBooking?: boolean | null;
		/** True indicates that this service isn't available to customers for booking. */
		isHiddenFromCustomers?: boolean;
		/** Indicates that the appointments for the service are held online. The default value is false. */
		isLocationOnline?: boolean;
		/** The language of the self-service booking page. */
		languageTag?: string;
		/** The maximum number of customers allowed in a service. If maximumAttendeesCount of the service is greater than 1, pass valid customer IDs while creating or updating an appointment. To create a customer, use the Create bookingCustomer operation. */
		maximumAttendeesCount?: number;
		/** Additional information about this service. */
		notes?: string | null;
		/** The time to buffer after an appointment for this service ends, and before the next customer appointment can be booked. */
		postBuffer?: string;
		/** The time to buffer before an appointment for this service can start. */
		preBuffer?: string;
		/** The set of policies that determine how appointments for this type of service should be created and managed. */
		schedulingPolicy?: MicrosoftBookingsMicrosoftGraphBookingSchedulingPolicyInput | null;
		/** True indicates SMS notifications can be sent to the customers for the appointment of the service. Default value is false. */
		smsNotificationsEnabled?: boolean;
		/** Represents those staff members who provide this service. */
		staffMemberIds?: Array<string | null>;
	};
	'staffMembers.create': {
		/** The unique identifier of bookingBusiness */
		bookingBusinessId: string;
		'@odata.type': '#microsoft.graph.bookingStaffMember';
		/** True means that if the staff member is a Microsoft 365 user, the Bookings API would verify the staff member's availability in their personal calendar in Microsoft 365, before making a booking. */
		availabilityIsAffectedByPersonalCalendar?: boolean;
		/** The name of the staff member, as displayed to customers. Required. */
		displayName: string;
		/** The email address of the staff member. This email address can be in the same Microsoft 365 tenant as the business, or in a different email domain. This email address can be used if the sendConfirmationsToOwner property is set to true in the scheduling policy of the business. Required. */
		emailAddress: string | null;
		/** Indicates that a staff member is notified via email when a booking assigned to them is created or changed. The default value is true. */
		isEmailNotificationEnabled?: boolean;
		role: MicrosoftBookingsMicrosoftGraphBookingStaffRoleInput;
		/** The time zone of the staff member. For a list of possible values, see dateTimeTimeZone. */
		timeZone?: string | null;
		/** True means the staff member's availability is as specified in the businessHours property of the business. False means the availability is determined by the staff member's workingHours property setting. */
		useBusinessHours?: boolean;
		/** The range of hours each day of the week that the staff member is available for booking. By default, they're initialized to be the same as the businessHours property of the business. */
		workingHours?: Array<MicrosoftBookingsMicrosoftGraphBookingWorkHoursInput>;
	};
	'staffMembers.delete': {
		/** The unique identifier of bookingBusiness */
		bookingBusinessId: string;
		/** The unique identifier of bookingStaffMemberBase */
		bookingStaffMemberBaseId: string;
		/** ETag */
		ifMatch?: string;
	};
	'staffMembers.get': {
		/** The unique identifier of bookingBusiness */
		bookingBusinessId: string;
		/** The unique identifier of bookingStaffMemberBase */
		bookingStaffMemberBaseId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'staffMembers.list': {
		/** The unique identifier of bookingBusiness */
		bookingBusinessId: string;
		/** Include count of items */
		count?: boolean;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'staffMembers.update': {
		/** The unique identifier of bookingBusiness */
		bookingBusinessId: string;
		/** The unique identifier of bookingStaffMemberBase */
		bookingStaffMemberBaseId: string;
		'@odata.type'?: '#microsoft.graph.bookingStaffMember';
		/** True means that if the staff member is a Microsoft 365 user, the Bookings API would verify the staff member's availability in their personal calendar in Microsoft 365, before making a booking. */
		availabilityIsAffectedByPersonalCalendar?: boolean;
		/** The name of the staff member, as displayed to customers. Required. */
		displayName?: string;
		/** The email address of the staff member. This email address can be in the same Microsoft 365 tenant as the business, or in a different email domain. This email address can be used if the sendConfirmationsToOwner property is set to true in the scheduling policy of the business. Required. */
		emailAddress?: string | null;
		/** Indicates that a staff member is notified via email when a booking assigned to them is created or changed. The default value is true. */
		isEmailNotificationEnabled?: boolean;
		role?: MicrosoftBookingsMicrosoftGraphBookingStaffRoleInput;
		/** The time zone of the staff member. For a list of possible values, see dateTimeTimeZone. */
		timeZone?: string | null;
		/** True means the staff member's availability is as specified in the businessHours property of the business. False means the availability is determined by the staff member's workingHours property setting. */
		useBusinessHours?: boolean;
		/** The range of hours each day of the week that the staff member is available for booking. By default, they're initialized to be the same as the businessHours property of the business. */
		workingHours?: Array<MicrosoftBookingsMicrosoftGraphBookingWorkHoursInput>;
	};
};

export type MicrosoftBookingsOperationOutputs = {
	'appointments.cancel': {
		/** MicrosoftBookings accepted the call; it answered with no body. */
		success: true;
	};
	'appointments.create': MicrosoftBookingsMicrosoftGraphBookingAppointment;
	'appointments.delete': {
		/** MicrosoftBookings accepted the call; it answered with no body. */
		success: true;
	};
	'appointments.get': MicrosoftBookingsMicrosoftGraphBookingAppointment;
	'appointments.list': MicrosoftBookingsMicrosoftGraphBookingAppointmentCollectionResponse;
	'appointments.listCalendarView': MicrosoftBookingsMicrosoftGraphBookingAppointmentCollectionResponse;
	'appointments.update': {
		/** MicrosoftBookings accepted the call; it answered with no body. */
		success: true;
	};
	'bookingBusinesses.create': MicrosoftBookingsMicrosoftGraphBookingBusiness;
	'bookingBusinesses.delete': {
		/** MicrosoftBookings accepted the call; it answered with no body. */
		success: true;
	};
	'bookingBusinesses.get': MicrosoftBookingsMicrosoftGraphBookingBusiness;
	'bookingBusinesses.list': MicrosoftBookingsMicrosoftGraphBookingBusinessCollectionResponse;
	'bookingBusinesses.publish': {
		/** MicrosoftBookings accepted the call; it answered with no body. */
		success: true;
	};
	'bookingBusinesses.unpublish': {
		/** MicrosoftBookings accepted the call; it answered with no body. */
		success: true;
	};
	'bookingBusinesses.update': {
		/** MicrosoftBookings accepted the call; it answered with no body. */
		success: true;
	};
	'customQuestions.create': MicrosoftBookingsMicrosoftGraphBookingCustomQuestion;
	'customQuestions.delete': {
		/** MicrosoftBookings accepted the call; it answered with no body. */
		success: true;
	};
	'customQuestions.get': MicrosoftBookingsMicrosoftGraphBookingCustomQuestion;
	'customQuestions.list': MicrosoftBookingsMicrosoftGraphBookingCustomQuestionCollectionResponse;
	'customQuestions.update': MicrosoftBookingsMicrosoftGraphBookingCustomQuestion;
	'customers.create': MicrosoftBookingsMicrosoftGraphBookingCustomer;
	'customers.delete': {
		/** MicrosoftBookings accepted the call; it answered with no body. */
		success: true;
	};
	'customers.get': MicrosoftBookingsMicrosoftGraphBookingCustomer;
	'customers.list': MicrosoftBookingsMicrosoftGraphBookingCustomerBaseCollectionResponse;
	'customers.update': MicrosoftBookingsMicrosoftGraphBookingCustomer;
	'services.create': MicrosoftBookingsMicrosoftGraphBookingService;
	'services.delete': {
		/** MicrosoftBookings accepted the call; it answered with no body. */
		success: true;
	};
	'services.get': MicrosoftBookingsMicrosoftGraphBookingService;
	'services.list': MicrosoftBookingsMicrosoftGraphBookingServiceCollectionResponse;
	'services.update': {
		/** MicrosoftBookings accepted the call; it answered with no body. */
		success: true;
	};
	'staffMembers.create': MicrosoftBookingsMicrosoftGraphBookingStaffMember;
	'staffMembers.delete': {
		/** MicrosoftBookings accepted the call; it answered with no body. */
		success: true;
	};
	'staffMembers.get': MicrosoftBookingsMicrosoftGraphBookingStaffMember;
	'staffMembers.list': MicrosoftBookingsMicrosoftGraphBookingStaffMemberBaseCollectionResponse;
	'staffMembers.update': {
		/** MicrosoftBookings accepted the call; it answered with no body. */
		success: true;
	};
};
