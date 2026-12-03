// Generated from the Cal.com API v2 snapshot. Run the Cal generator to update.
import type { FileInput } from 'corsair/http';

type In_AddFieldOperationInput = {
	type: 'add';
	field: In_NewRoutingFormFieldInput;
	position?: number;
};
type In_AddRouteOperationInput = {
	type: 'add';
	route: In_DraftRouteInput;
	position?: number;
};
type In_BaseBookingLimitsCount_2024_06_14 = {
	day?: number;
	week?: number;
	month?: number;
	year?: number;
};
type In_BaseBookingLimitsDuration_2024_06_14 = {
	day?: number;
	week?: number;
	month?: number;
	year?: number;
	disabled?: boolean;
};
type In_BaseConfirmationPolicy_2024_06_14 = {
	type: 'always' | 'time';
	noticeThreshold?: In_NoticeThreshold_2024_06_14;
	blockUnconfirmedBookingsInBooker: boolean;
	disabled?: boolean;
};
type In_BookEventTypeSequenceAttendeeInput = {
	name: string;
	email: string;
	timeZone: string;
	language?:
		| 'ar'
		| 'ca'
		| 'de'
		| 'es'
		| 'eu'
		| 'he'
		| 'id'
		| 'ja'
		| 'lv'
		| 'pl'
		| 'ro'
		| 'sr'
		| 'th'
		| 'vi'
		| 'az'
		| 'cs'
		| 'el'
		| 'es-419'
		| 'fi'
		| 'hr'
		| 'it'
		| 'km'
		| 'nl'
		| 'pt'
		| 'ru'
		| 'sv'
		| 'tr'
		| 'zh-CN'
		| 'bg'
		| 'da'
		| 'en'
		| 'et'
		| 'fr'
		| 'hu'
		| 'iw'
		| 'ko'
		| 'no'
		| 'pt-BR'
		| 'sk'
		| 'sl'
		| 'ta'
		| 'uk'
		| 'zh-TW'
		| 'bn';
	phoneNumber?: string;
};
type In_BookerActiveBookingsLimit_2024_06_14 = {
	maximumActiveBookings?: number;
	offerReschedule?: boolean;
	disabled?: boolean;
};
type In_BookerLayouts_2024_06_14 = {
	defaultLayout: 'month' | 'week' | 'column';
	enabledLayouts: Array<'month' | 'week' | 'column'>;
};
type In_BookingFieldShowWhenInput_2026_06_12 = {
	fieldSlug: string;
	anyOf: Array<string>;
};
type In_BookingInputAddressLocation_2024_08_13 = {
	type: 'address';
};
type In_BookingInputAttendeeAddressLocation_2024_08_13 = {
	type: 'attendeeAddress';
	address: string;
};
type In_BookingInputAttendeeDefinedLocation_2024_08_13 = {
	type: 'attendeeDefined';
	location: string;
};
type In_BookingInputAttendeePhoneLocation_2024_08_13 = {
	type: 'attendeePhone';
	phone: string;
};
type In_BookingInputIntegrationLocation_2024_08_13 = {
	type: 'integration';
	integration:
		| 'cal-video'
		| 'google-meet'
		| 'zoom'
		| 'whereby-video'
		| 'whatsapp-video'
		| 'webex-video'
		| 'telegram-video'
		| 'tandem'
		| 'sylaps-video'
		| 'skype-video'
		| 'sirius-video'
		| 'signal-video'
		| 'shimmer-video'
		| 'salesroom-video'
		| 'roam-video'
		| 'riverside-video'
		| 'ping-video'
		| 'office365-video'
		| 'mirotalk-video'
		| 'jitsi'
		| 'jelly-video'
		| 'jelly-conferencing'
		| 'huddle'
		| 'facetime-video'
		| 'element-call-video'
		| 'eightxeight-video'
		| 'discord-video'
		| 'demodesk-video'
		| 'campfire-video';
};
type In_BookingInputLinkLocation_2024_08_13 = {
	type: 'link';
};
type In_BookingInputOrganizersDefaultAppLocation_2024_08_13 = {
	type: 'organizersDefaultApp';
};
type In_BookingInputPhoneLocation_2024_08_13 = {
	type: 'phone';
};
type In_BookingLimitsPatchInput = {
	perDay?: number | null;
	perWeek?: number | null;
	perMonth?: number | null;
	perYear?: number | null;
};
type In_BusinessDaysWindow_2024_06_14 = {
	type: 'businessDays';
	value: number;
	rolling?: boolean;
	disabled?: boolean;
};
type In_CalVideoSettings = {
	disableRecordingForOrganizer?: boolean;
	disableRecordingForGuests?: boolean;
	redirectUrlOnExit?: string | null;
	enableAutomaticRecordingForOrganizer?: boolean;
	enableAutomaticTranscription?: boolean;
	disableTranscriptionForGuests?: boolean;
	disableTranscriptionForOrganizer?: boolean;
	hideTranscriptionForGuests?: boolean;
	hideTranscriptionForOrganizer?: boolean;
	sendTranscriptionEmails?: boolean;
	disableAttendeeRecordingDownloadEmail?: boolean;
	transcriptionLanguage?:
		| (
				| 'multi'
				| 'ar'
				| 'bg'
				| 'ca'
				| 'zh-HK'
				| 'hr'
				| 'cs'
				| 'da'
				| 'nl'
				| 'nl-BE'
				| 'fi'
				| 'fr'
				| 'fr-CA'
				| 'de'
				| 'de-CH'
				| 'el'
				| 'he'
				| 'hi'
				| 'hu'
				| 'id'
				| 'it'
				| 'ja'
				| 'ko'
				| 'lv'
				| 'lt'
				| 'ms'
				| 'no'
				| 'pl'
				| 'pt'
				| 'pt-BR'
				| 'ro'
				| 'ru'
				| 'sr'
				| 'sk'
				| 'sl'
				| 'es'
				| 'es-419'
				| 'sv'
				| 'th'
				| 'tr'
				| 'uk'
				| 'vi'
		  )
		| null;
};
type In_CalendarDaysWindow_2024_06_14 = {
	type: 'calendarDays';
	value: number;
	rolling?: boolean;
	disabled?: boolean;
};
type In_CalendarEventResponseStatus =
	| 'accepted'
	| 'pending'
	| 'declined'
	| 'needsAction';
type In_CalendarEventStatus = 'accepted' | 'pending' | 'declined' | 'cancelled';
type In_CalendarInviteTemplateInputDto = {
	mode: 'inherit' | 'standard' | 'custom';
	template?: string;
};
type In_CalendarInviteTemplateInput_2024_06_14 = {
	mode: 'inherit' | 'standard' | 'custom';
	template?: string;
};
type In_CalendarInvitesInput_2024_06_14 = {
	host?: In_CalendarInviteTemplateInput_2024_06_14;
	guest?: In_CalendarInviteTemplateInput_2024_06_14;
};
type In_CreateBookingAttendee = {
	name: string;
	timeZone: string;
	phoneNumber?: string;
	language?:
		| 'ar'
		| 'ca'
		| 'de'
		| 'es'
		| 'eu'
		| 'he'
		| 'id'
		| 'ja'
		| 'lv'
		| 'pl'
		| 'ro'
		| 'sr'
		| 'th'
		| 'vi'
		| 'az'
		| 'cs'
		| 'el'
		| 'es-419'
		| 'fi'
		| 'hr'
		| 'it'
		| 'km'
		| 'nl'
		| 'pt'
		| 'ru'
		| 'sv'
		| 'tr'
		| 'zh-CN'
		| 'bg'
		| 'da'
		| 'en'
		| 'et'
		| 'fr'
		| 'hu'
		| 'iw'
		| 'ko'
		| 'no'
		| 'pt-BR'
		| 'sk'
		| 'sl'
		| 'ta'
		| 'uk'
		| 'zh-TW'
		| 'bn';
	email?: string;
};
type In_CreateFilterWorkflowStepDto_2026_09_22 = {
	action: 'filter';
	gatedPathId?: string;
	matches?: 'all' | 'any' | 'none' | 'not_all';
	conditions?: Array<In_WorkflowPathConditionInputDto_2026_09_22>;
	pathId?: string;
};
type In_CreateOrganizationAttributeOptionInput = {
	value: string;
	slug: string;
};
type In_CreatePathsWorkflowStepDto_2026_09_22 = {
	action: 'paths';
	paths?: Array<In_WorkflowPathInputDto_2026_09_22>;
	pathId?: string;
};
type In_CrmAppSettingsInput_2026_06_12 = {
	enabled?: boolean;
	ignoreGuests?: boolean;
	skipContactCreation?: boolean;
};
type In_CrmSettingsInput_2026_06_12 = {
	hubspot?: In_CrmAppSettingsInput_2026_06_12;
	salesforce?: In_CrmAppSettingsInput_2026_06_12;
};
type In_CustomAddressFieldInput_2026_06_12 = {
	field: string;
	slug: string;
	label: string;
	required?: boolean;
	hidden?: boolean;
	placeholder?: string;
	disableOnPrefill?: boolean;
	showWhen?: In_BookingFieldShowWhenInput_2026_06_12 | null;
	type: 'address';
};
type In_CustomCheckboxFieldInput_2026_06_12 = {
	field: string;
	slug: string;
	label: string;
	required?: boolean;
	hidden?: boolean;
	placeholder?: string;
	disableOnPrefill?: boolean;
	showWhen?: In_BookingFieldShowWhenInput_2026_06_12 | null;
	type: 'checkbox';
};
type In_CustomCheckboxGroupFieldInput_2026_06_12 = {
	field: string;
	slug: string;
	label: string;
	required?: boolean;
	hidden?: boolean;
	placeholder?: string;
	disableOnPrefill?: boolean;
	showWhen?: In_BookingFieldShowWhenInput_2026_06_12 | null;
	options: Array<string>;
	type: 'checkboxGroup';
};
type In_CustomEmailFieldInput_2026_06_12 = {
	field: string;
	slug: string;
	label: string;
	required?: boolean;
	hidden?: boolean;
	placeholder?: string;
	disableOnPrefill?: boolean;
	showWhen?: In_BookingFieldShowWhenInput_2026_06_12 | null;
	type: 'email';
	excludeEmails?: Array<string>;
	requireEmails?: Array<string>;
};
type In_CustomLongTextFieldInput_2026_06_12 = {
	field: string;
	slug: string;
	label: string;
	required?: boolean;
	hidden?: boolean;
	placeholder?: string;
	disableOnPrefill?: boolean;
	showWhen?: In_BookingFieldShowWhenInput_2026_06_12 | null;
	type: 'longText';
	minLength?: number;
	maxLength?: number;
};
type In_CustomMultiEmailFieldInput_2026_06_12 = {
	field: string;
	slug: string;
	label: string;
	required?: boolean;
	hidden?: boolean;
	placeholder?: string;
	disableOnPrefill?: boolean;
	showWhen?: In_BookingFieldShowWhenInput_2026_06_12 | null;
	type: 'multiEmail';
};
type In_CustomMultiSelectFieldInput_2026_06_12 = {
	field: string;
	slug: string;
	label: string;
	required?: boolean;
	hidden?: boolean;
	placeholder?: string;
	disableOnPrefill?: boolean;
	showWhen?: In_BookingFieldShowWhenInput_2026_06_12 | null;
	options: Array<string>;
	type: 'multiSelect';
};
type In_CustomNumberFieldInput_2026_06_12 = {
	field: string;
	slug: string;
	label: string;
	required?: boolean;
	hidden?: boolean;
	placeholder?: string;
	disableOnPrefill?: boolean;
	showWhen?: In_BookingFieldShowWhenInput_2026_06_12 | null;
	type: 'number';
};
type In_CustomPageMessageActionInput = {
	type: 'customPageMessage';
	message: string;
};
type In_CustomPhoneFieldInput_2026_06_12 = {
	field: string;
	slug: string;
	label: string;
	required?: boolean;
	hidden?: boolean;
	placeholder?: string;
	disableOnPrefill?: boolean;
	showWhen?: In_BookingFieldShowWhenInput_2026_06_12 | null;
	type: 'phone';
};
type In_CustomRadioGroupFieldInput_2026_06_12 = {
	field: string;
	slug: string;
	label: string;
	required?: boolean;
	hidden?: boolean;
	placeholder?: string;
	disableOnPrefill?: boolean;
	showWhen?: In_BookingFieldShowWhenInput_2026_06_12 | null;
	options: Array<string>;
	type: 'radioGroup';
};
type In_CustomSelectFieldInput_2026_06_12 = {
	field: string;
	slug: string;
	label: string;
	required?: boolean;
	hidden?: boolean;
	placeholder?: string;
	disableOnPrefill?: boolean;
	showWhen?: In_BookingFieldShowWhenInput_2026_06_12 | null;
	options: Array<string>;
	type: 'select';
};
type In_CustomShortTextFieldInput_2026_06_12 = {
	field: string;
	slug: string;
	label: string;
	required?: boolean;
	hidden?: boolean;
	placeholder?: string;
	disableOnPrefill?: boolean;
	showWhen?: In_BookingFieldShowWhenInput_2026_06_12 | null;
	type: 'shortText';
};
type In_CustomUrlFieldInput_2026_06_12 = {
	field: string;
	slug: string;
	label: string;
	required?: boolean;
	hidden?: boolean;
	placeholder?: string;
	disableOnPrefill?: boolean;
	showWhen?: In_BookingFieldShowWhenInput_2026_06_12 | null;
	type: 'url';
};
type In_DestinationCalendar_2024_06_14 = {
	integration: string;
	externalId: string;
};
type In_DisableCancelling_2024_06_14 = {
	disabled?: boolean;
};
type In_DisableRescheduling_2024_06_14 = {
	disabled?: boolean;
	minutesBefore?: number;
};
type In_Disabled_2024_06_14 = {
	disabled: boolean;
};
type In_DraftConditionInput = {
	field: string;
	operator:
		| 'equals'
		| 'not_equals'
		| 'contains'
		| 'not_contains'
		| 'starts_with'
		| 'ends_with'
		| 'is_empty'
		| 'is_not_empty'
		| 'greater_than'
		| 'less_than'
		| 'greater_or_equal'
		| 'less_or_equal'
		| 'between'
		| 'all_in'
		| 'not_all_in';
	value?: string | number | Array<string | number>;
};
type In_DraftMemberFilterConditionInput = {
	attribute: string;
	operator:
		| 'equals'
		| 'not_equals'
		| 'contains'
		| 'not_contains'
		| 'starts_with'
		| 'ends_with'
		| 'is_empty'
		| 'is_not_empty'
		| 'greater_than'
		| 'less_than'
		| 'greater_or_equal'
		| 'less_or_equal'
		| 'between'
		| 'all_in'
		| 'not_all_in';
	value?: string | number | Array<string | number>;
};
type In_DraftMemberFilterInput = {
	match?: 'all' | 'any';
	conditions: Array<In_DraftMemberFilterConditionInput>;
};
type In_DraftRouteInput = {
	name?: string;
	match?: 'all' | 'any';
	conditions: Array<In_DraftConditionInput>;
	action:
		| In_EventTypeRedirectActionInput
		| In_CustomPageMessageActionInput
		| In_ExternalRedirectUrlActionInput;
	memberFilter?: In_DraftMemberFilterInput;
	fallbackMemberFilter?: In_DraftMemberFilterInput;
};
type In_EmailSettings_2024_06_14 = {
	disableEmailsToAttendees?: boolean;
	disableEmailsToHosts?: boolean;
	disableProposalEmailsToHosts?: boolean;
};
type In_EventAddressLocationInput = {
	label?: string;
	price?: number;
	currency?:
		| 'usd'
		| 'eur'
		| 'gbp'
		| 'cad'
		| 'aud'
		| 'chf'
		| 'nzd'
		| 'jpy'
		| 'brl'
		| 'mxn'
		| 'inr'
		| 'sgd'
		| 'hkd'
		| 'dkk'
		| 'nok'
		| 'sek'
		| 'pln'
		| 'czk'
		| 'huf'
		| 'ron'
		| 'bgn'
		| 'krw'
		| 'thb'
		| 'php'
		| 'myr'
		| 'idr'
		| 'try'
		| 'zar'
		| 'aed'
		| 'cop';
	capacity?: number;
	type: 'address';
	address: string;
};
type In_EventBackgroundInput = {
	effect:
		| 'aurora'
		| 'tide'
		| 'satin'
		| 'resonance'
		| 'veil'
		| 'facet'
		| 'lumen'
		| 'contour'
		| 'recess'
		| 'halftone'
		| 'strata';
	colors: Array<string>;
};
type In_EventHostInput = {
	userId: number;
};
type In_EventIntegrationLocationInput = {
	label?: string;
	price?: number;
	currency?:
		| 'usd'
		| 'eur'
		| 'gbp'
		| 'cad'
		| 'aud'
		| 'chf'
		| 'nzd'
		| 'jpy'
		| 'brl'
		| 'mxn'
		| 'inr'
		| 'sgd'
		| 'hkd'
		| 'dkk'
		| 'nok'
		| 'sek'
		| 'pln'
		| 'czk'
		| 'huf'
		| 'ron'
		| 'bgn'
		| 'krw'
		| 'thb'
		| 'php'
		| 'myr'
		| 'idr'
		| 'try'
		| 'zar'
		| 'aed'
		| 'cop';
	capacity?: number;
	type: 'integration';
	integration:
		| 'cal-video'
		| 'google-meet'
		| 'zoom'
		| 'whereby-video'
		| 'whatsapp-video'
		| 'webex-video'
		| 'telegram-video'
		| 'tandem'
		| 'sylaps-video'
		| 'skype-video'
		| 'sirius-video'
		| 'signal-video'
		| 'shimmer-video'
		| 'salesroom-video'
		| 'roam-video'
		| 'riverside-video'
		| 'ping-video'
		| 'office365-video'
		| 'mirotalk-video'
		| 'jitsi'
		| 'jelly-video'
		| 'jelly-conferencing'
		| 'huddle'
		| 'facetime-video'
		| 'element-call-video'
		| 'eightxeight-video'
		| 'discord-video'
		| 'demodesk-video'
		| 'campfire-video';
	credentialId?: number;
};
type In_EventLineupInput = {
	title?: string | null;
	people: Array<In_EventLineupPersonInput>;
};
type In_EventLineupPersonInput = {
	name: string;
	role?: string | null;
	avatarUrl?: string | null;
	links?: Array<In_EventLineupPersonLinkInput>;
	media?: Array<In_EventLineupPersonMediaInput>;
};
type In_EventLineupPersonLinkInput = {
	url: string;
};
type In_EventLineupPersonMediaInput = {
	url: string;
	label?: string | null;
};
type In_EventLinkLocationInput = {
	label?: string;
	price?: number;
	currency?:
		| 'usd'
		| 'eur'
		| 'gbp'
		| 'cad'
		| 'aud'
		| 'chf'
		| 'nzd'
		| 'jpy'
		| 'brl'
		| 'mxn'
		| 'inr'
		| 'sgd'
		| 'hkd'
		| 'dkk'
		| 'nok'
		| 'sek'
		| 'pln'
		| 'czk'
		| 'huf'
		| 'ron'
		| 'bgn'
		| 'krw'
		| 'thb'
		| 'php'
		| 'myr'
		| 'idr'
		| 'try'
		| 'zar'
		| 'aed'
		| 'cop';
	capacity?: number;
	type: 'link';
	link: string;
};
type In_EventLiveStreamInput = {
	url: string;
};
type In_EventOrganizersDefaultAppLocationInput = {
	label?: string;
	price?: number;
	currency?:
		| 'usd'
		| 'eur'
		| 'gbp'
		| 'cad'
		| 'aud'
		| 'chf'
		| 'nzd'
		| 'jpy'
		| 'brl'
		| 'mxn'
		| 'inr'
		| 'sgd'
		| 'hkd'
		| 'dkk'
		| 'nok'
		| 'sek'
		| 'pln'
		| 'czk'
		| 'huf'
		| 'ron'
		| 'bgn'
		| 'krw'
		| 'thb'
		| 'php'
		| 'myr'
		| 'idr'
		| 'try'
		| 'zar'
		| 'aed'
		| 'cop';
	capacity?: number;
	type: 'organizersDefaultApp';
};
type In_EventRepeatInput = {
	frequency: 'daily' | 'weekly' | 'monthly';
	count: number;
};
type In_EventScheduleItemInput = {
	startTime?: string | null;
	endTime?: string | null;
	timeLabel?: string | null;
	content: string;
	people?: Array<In_EventSchedulePersonInput>;
};
type In_EventSchedulePersonInput = {
	name: string;
	role?: string | null;
	avatarUrl?: string | null;
	links?: Array<In_EventSchedulePersonLinkInput>;
};
type In_EventSchedulePersonLinkInput = {
	url: string;
};
type In_EventSessionTimesInput = {
	startTime: string;
	endTime: string;
};
type In_EventTypeColor_2024_06_14 = {
	lightThemeHex: string;
	darkThemeHex: string;
};
type In_EventTypeRedirectActionInput = {
	type: 'eventTypeRedirectUrl';
	eventTypeSlug: string;
};
type In_EventTypeSequenceSegmentInput = {
	eventTypeId: number;
};
type In_ExternalRedirectUrlActionInput = {
	type: 'externalRedirectUrl';
	url: string;
};
type In_GoogleServiceAccountKeyInput = {
	private_key: string;
	client_email: string;
	client_id: string;
};
type In_Guest = {
	email: string;
	name?: string;
	timeZone?: string;
	phoneNumber?: string;
	language?:
		| 'ar'
		| 'ca'
		| 'de'
		| 'es'
		| 'eu'
		| 'he'
		| 'id'
		| 'ja'
		| 'lv'
		| 'pl'
		| 'ro'
		| 'sr'
		| 'th'
		| 'vi'
		| 'az'
		| 'cs'
		| 'el'
		| 'es-419'
		| 'fi'
		| 'hr'
		| 'it'
		| 'km'
		| 'nl'
		| 'pt'
		| 'ru'
		| 'sv'
		| 'tr'
		| 'zh-CN'
		| 'bg'
		| 'da'
		| 'en'
		| 'et'
		| 'fr'
		| 'hu'
		| 'iw'
		| 'ko'
		| 'no'
		| 'pt-BR'
		| 'sk'
		| 'sl'
		| 'ta'
		| 'uk'
		| 'zh-TW'
		| 'bn';
};
type In_Host = {
	userId: number;
	mandatory?: boolean;
	priority?: 'lowest' | 'low' | 'medium' | 'high' | 'highest';
	weight?: number;
	scheduleId?: number | null;
};
type In_HtmlWorkflowMessageDto = {
	subject: string;
	html: string;
};
type In_HtmlWorkflowMessageDto_2026_09_22 = {
	subject: string;
	html: string;
};
type In_InputAddressLocation_2024_06_14 = {
	type: 'address';
	address: string;
	public: boolean;
};
type In_InputAttendeeAddressLocation_2024_06_14 = {
	type: 'attendeeAddress';
};
type In_InputAttendeeDefinedLocation_2024_06_14 = {
	type: 'attendeeDefined';
};
type In_InputAttendeePhoneLocation_2024_06_14 = {
	type: 'attendeePhone';
};
type In_InputIntegrationLocation_2024_06_14 = {
	type: 'integration';
	integration:
		| 'cal-video'
		| 'google-meet'
		| 'zoom'
		| 'whereby-video'
		| 'whatsapp-video'
		| 'webex-video'
		| 'telegram-video'
		| 'tandem'
		| 'sylaps-video'
		| 'skype-video'
		| 'sirius-video'
		| 'signal-video'
		| 'shimmer-video'
		| 'salesroom-video'
		| 'roam-video'
		| 'riverside-video'
		| 'ping-video'
		| 'office365-video'
		| 'mirotalk-video'
		| 'jitsi'
		| 'jelly-video'
		| 'jelly-conferencing'
		| 'huddle'
		| 'facetime-video'
		| 'element-call-video'
		| 'eightxeight-video'
		| 'discord-video'
		| 'demodesk-video'
		| 'campfire-video';
};
type In_InputLinkLocation_2024_06_14 = {
	type: 'link';
	link: string;
	public: boolean;
};
type In_InputOrganizersDefaultApp_2024_06_14 = {
	type: 'organizersDefaultApp';
};
type In_InputPhoneLocation_2024_06_14 = {
	type: 'phone';
	phone: string;
	public: boolean;
};
type In_MarkAbsentAttendee = {
	email: string;
	absent: boolean;
};
type In_MicrosoftServiceAccountKeyInput = {
	private_key: string;
	tenant_id: string;
	client_id: string;
};
type In_MoveRouteOperationInput = {
	type: 'move';
	routeId: string;
	position: number;
};
type In_NewRoutingFormFieldInput = {
	label: string;
	type:
		| 'text'
		| 'number'
		| 'textarea'
		| 'select'
		| 'multiselect'
		| 'phone'
		| 'email';
	required?: boolean;
	hidden?: boolean;
	identifier?: string;
	options?: Array<string>;
};
type In_NoticeThreshold_2024_06_14 = {
	unit: 'minutes' | 'hours';
	count: number;
};
type In_OnAfterCalVideoGuestsNoShowTriggerDto = {
	offset: In_WorkflowTriggerOffsetDto;
	type: 'afterGuestsCalVideoNoShow';
};
type In_OnAfterCalVideoHostsNoShowTriggerDto = {
	offset: In_WorkflowTriggerOffsetDto;
	type: 'afterHostsCalVideoNoShow';
};
type In_OnAfterEventTriggerDto = {
	offset: In_WorkflowTriggerOffsetDto;
	type: 'afterEvent';
};
type In_OnBeforeEventTriggerDto = {
	offset: In_WorkflowTriggerOffsetDto;
	type: 'beforeEvent';
};
type In_OnCancelTriggerDto = {
	type: 'eventCancelled';
};
type In_OnCreationTriggerDto = {
	type: 'newEvent';
};
type In_OnFormSubmittedNoEventTriggerDto = {
	offset: In_WorkflowTriggerOffsetDto;
	type: 'formSubmittedNoEvent';
};
type In_OnFormSubmittedTriggerDto = {
	type: 'formSubmitted';
};
type In_OnNoShowUpdateTriggerDto = {
	type: 'bookingNoShowUpdated';
};
type In_OnPaidTriggerDto = {
	type: 'bookingPaid';
};
type In_OnPaymentInitiatedTriggerDto = {
	type: 'bookingPaymentInitiated';
};
type In_OnRejectedTriggerDto = {
	type: 'bookingRejected';
};
type In_OnRequestedTriggerDto = {
	type: 'bookingRequested';
};
type In_OnRescheduleTriggerDto = {
	type: 'rescheduleEvent';
};
type In_OrganizationCalendarInviteTemplateInputDto = {
	mode: 'inherit' | 'custom';
	template?: string;
};
type In_PartialOmitCustomAddressFieldInput_2026_06_12Field = {
	slug?: string;
	label?: string;
	required?: boolean;
	hidden?: boolean;
	placeholder?: string;
	disableOnPrefill?: boolean;
	showWhen?: In_BookingFieldShowWhenInput_2026_06_12 | null;
	type?: 'address';
};
type In_PartialOmitCustomCheckboxFieldInput_2026_06_12Field = {
	slug?: string;
	label?: string;
	required?: boolean;
	hidden?: boolean;
	placeholder?: string;
	disableOnPrefill?: boolean;
	showWhen?: In_BookingFieldShowWhenInput_2026_06_12 | null;
	type?: 'checkbox';
};
type In_PartialOmitCustomCheckboxGroupFieldInput_2026_06_12Field = {
	slug?: string;
	label?: string;
	required?: boolean;
	hidden?: boolean;
	placeholder?: string;
	disableOnPrefill?: boolean;
	showWhen?: In_BookingFieldShowWhenInput_2026_06_12 | null;
	options?: Array<string>;
	type?: 'checkboxGroup';
};
type In_PartialOmitCustomEmailFieldInput_2026_06_12Field = {
	slug?: string;
	label?: string;
	required?: boolean;
	hidden?: boolean;
	placeholder?: string;
	disableOnPrefill?: boolean;
	showWhen?: In_BookingFieldShowWhenInput_2026_06_12 | null;
	type?: 'email';
	excludeEmails?: Array<string>;
	requireEmails?: Array<string>;
};
type In_PartialOmitCustomLongTextFieldInput_2026_06_12Field = {
	slug?: string;
	label?: string;
	required?: boolean;
	hidden?: boolean;
	placeholder?: string;
	disableOnPrefill?: boolean;
	showWhen?: In_BookingFieldShowWhenInput_2026_06_12 | null;
	type?: 'longText';
	minLength?: number;
	maxLength?: number;
};
type In_PartialOmitCustomMultiEmailFieldInput_2026_06_12Field = {
	slug?: string;
	label?: string;
	required?: boolean;
	hidden?: boolean;
	placeholder?: string;
	disableOnPrefill?: boolean;
	showWhen?: In_BookingFieldShowWhenInput_2026_06_12 | null;
	type?: 'multiEmail';
};
type In_PartialOmitCustomMultiSelectFieldInput_2026_06_12Field = {
	slug?: string;
	label?: string;
	required?: boolean;
	hidden?: boolean;
	placeholder?: string;
	disableOnPrefill?: boolean;
	showWhen?: In_BookingFieldShowWhenInput_2026_06_12 | null;
	options?: Array<string>;
	type?: 'multiSelect';
};
type In_PartialOmitCustomNumberFieldInput_2026_06_12Field = {
	slug?: string;
	label?: string;
	required?: boolean;
	hidden?: boolean;
	placeholder?: string;
	disableOnPrefill?: boolean;
	showWhen?: In_BookingFieldShowWhenInput_2026_06_12 | null;
	type?: 'number';
};
type In_PartialOmitCustomPhoneFieldInput_2026_06_12Field = {
	slug?: string;
	label?: string;
	required?: boolean;
	hidden?: boolean;
	placeholder?: string;
	disableOnPrefill?: boolean;
	showWhen?: In_BookingFieldShowWhenInput_2026_06_12 | null;
	type?: 'phone';
};
type In_PartialOmitCustomRadioGroupFieldInput_2026_06_12Field = {
	slug?: string;
	label?: string;
	required?: boolean;
	hidden?: boolean;
	placeholder?: string;
	disableOnPrefill?: boolean;
	showWhen?: In_BookingFieldShowWhenInput_2026_06_12 | null;
	options?: Array<string>;
	type?: 'radioGroup';
};
type In_PartialOmitCustomSelectFieldInput_2026_06_12Field = {
	slug?: string;
	label?: string;
	required?: boolean;
	hidden?: boolean;
	placeholder?: string;
	disableOnPrefill?: boolean;
	showWhen?: In_BookingFieldShowWhenInput_2026_06_12 | null;
	options?: Array<string>;
	type?: 'select';
};
type In_PartialOmitCustomShortTextFieldInput_2026_06_12Field = {
	slug?: string;
	label?: string;
	required?: boolean;
	hidden?: boolean;
	placeholder?: string;
	disableOnPrefill?: boolean;
	showWhen?: In_BookingFieldShowWhenInput_2026_06_12 | null;
	type?: 'shortText';
};
type In_PartialOmitCustomUrlFieldInput_2026_06_12Field = {
	slug?: string;
	label?: string;
	required?: boolean;
	hidden?: boolean;
	placeholder?: string;
	disableOnPrefill?: boolean;
	showWhen?: In_BookingFieldShowWhenInput_2026_06_12 | null;
	type?: 'url';
};
type In_PartialOmitSystemAttendeePhoneFieldInput_2026_06_12Field = {
	slug?: string;
	required?: boolean;
	hidden?: boolean;
	label?: string;
	placeholder?: string;
	disableOnPrefill?: boolean;
};
type In_PartialOmitSystemEmailFieldInput_2026_06_12Field = {
	slug?: string;
	label?: string;
	required?: boolean;
	hidden?: boolean;
	placeholder?: string;
	disableOnPrefill?: boolean;
	excludeEmails?: Array<string>;
	requireEmails?: Array<string>;
};
type In_PartialOmitSystemFullNameFieldInput_2026_06_12Field = {
	slug?: string;
	variant?: string;
	label?: string;
	placeholder?: string;
	disableOnPrefill?: boolean;
};
type In_PartialOmitSystemGuestsFieldInput_2026_06_12Field = {
	slug?: string;
	required?: boolean;
	hidden?: boolean;
	label?: string;
	placeholder?: string;
	disableOnPrefill?: boolean;
};
type In_PartialOmitSystemLocationFieldInput_2026_06_12Field = {
	slug?: string;
	label?: string;
};
type In_PartialOmitSystemNotesFieldInput_2026_06_12Field = {
	slug?: string;
	required?: boolean;
	hidden?: boolean;
	label?: string;
	placeholder?: string;
	disableOnPrefill?: boolean;
};
type In_PartialOmitSystemRescheduleReasonFieldInput_2026_06_12Field = {
	slug?: string;
	required?: boolean;
	hidden?: boolean;
	label?: string;
	placeholder?: string;
	disableOnPrefill?: boolean;
};
type In_PartialOmitSystemSplitNameFieldInput_2026_06_12Field = {
	slug?: string;
	variant?: string;
	firstNameLabel?: string;
	firstNamePlaceholder?: string;
	lastNameLabel?: string;
	lastNamePlaceholder?: string;
	lastNameRequired?: boolean;
	disableOnPrefill?: boolean;
};
type In_PartialOmitSystemTitleFieldInput_2026_06_12Field = {
	slug?: string;
	required?: boolean;
	hidden?: boolean;
	label?: string;
	placeholder?: string;
	disableOnPrefill?: boolean;
};
type In_PrivateNoteMode = 'duplicate_event' | 'separate_events';
type In_RangeWindow_2024_06_14 = {
	type: 'range';
	value: Array<string>;
	disabled?: boolean;
};
type In_Recurrence_2024_06_14 = {
	interval: number;
	occurrences: number;
	frequency: 'yearly' | 'monthly' | 'weekly';
	disabled?: boolean;
};
type In_RemoveFieldOperationInput = {
	type: 'remove';
	fieldId: string;
};
type In_RemoveRouteOperationInput = {
	type: 'remove';
	routeId: string;
};
type In_ReplaceRouteOperationInput = {
	type: 'replace';
	routeId: string;
	route: In_DraftRouteInput;
};
type In_RouteExampleInput = {
	answers: Record<string, string | number | Array<string | number>>;
	expectedRoute: string | null;
};
type In_Routing = {
	queuedResponseId?: string | null;
	responseId?: number | null;
	teamMemberIds: Array<number>;
	teamMemberEmail?: string;
	skipContactOwner?: boolean;
	crmAppSlug?: string;
	crmOwnerRecordType?: string;
	crmRecordOwnerFallbackTeamMemberIds?: Array<number>;
	crmRecordOwnerFallbackMode?: 'relationship' | 'attributeRules';
};
type In_RoutingFormFieldOptionInput = {
	id?: string | null;
	label: string;
};
type In_RoutingFormFieldUpdateInput = {
	label?: string;
	identifier?: string;
	required?: boolean;
	hidden?: boolean;
	options?: Array<In_RoutingFormFieldOptionInput>;
};
type In_ScheduleAvailabilityInput_2024_06_11 = {
	days: Array<
		| 'Monday'
		| 'Tuesday'
		| 'Wednesday'
		| 'Thursday'
		| 'Friday'
		| 'Saturday'
		| 'Sunday'
	>;
	startTime: string;
	endTime: string;
};
type In_ScheduleOverrideInput_2024_06_11 = {
	date: string;
	startTime: string;
	endTime: string;
};
type In_Seats_2024_06_14 = {
	seatsPerTimeSlot: number;
	showAttendeeInfo: boolean;
	showAvailabilityCount: boolean;
	disabled?: boolean;
};
type In_SetFallbackOperationInput = {
	type: 'setFallback';
	action:
		| In_EventTypeRedirectActionInput
		| In_CustomPageMessageActionInput
		| In_ExternalRedirectUrlActionInput;
};
type In_SystemAiAgentPhoneFieldInput_2026_06_12 = {
	field: string;
	slug?: string;
	required?: boolean;
	hidden?: boolean;
	label?: string;
	placeholder?: string;
	disableOnPrefill?: boolean;
};
type In_SystemAttendeePhoneFieldInput_2026_06_12 = {
	field: string;
	slug?: string;
	required?: boolean;
	hidden?: boolean;
	label?: string;
	placeholder?: string;
	disableOnPrefill?: boolean;
};
type In_SystemEmailFieldInput_2026_06_12 = {
	field: string;
	slug?: string;
	label?: string;
	required?: boolean;
	hidden?: boolean;
	placeholder?: string;
	disableOnPrefill?: boolean;
	excludeEmails?: Array<string>;
	requireEmails?: Array<string>;
};
type In_SystemFullNameFieldInput_2026_06_12 = {
	field: string;
	slug?: string;
	variant: string;
	label?: string;
	placeholder?: string;
	disableOnPrefill?: boolean;
};
type In_SystemGuestsFieldInput_2026_06_12 = {
	field: string;
	slug?: string;
	required?: boolean;
	hidden?: boolean;
	label?: string;
	placeholder?: string;
	disableOnPrefill?: boolean;
};
type In_SystemLocationFieldInput_2026_06_12 = {
	field: string;
	slug?: string;
	label?: string;
};
type In_SystemNotesFieldInput_2026_06_12 = {
	field: string;
	slug?: string;
	required?: boolean;
	hidden?: boolean;
	label?: string;
	placeholder?: string;
	disableOnPrefill?: boolean;
};
type In_SystemRescheduleReasonFieldInput_2026_06_12 = {
	field: string;
	slug?: string;
	required?: boolean;
	hidden?: boolean;
	label?: string;
	placeholder?: string;
	disableOnPrefill?: boolean;
};
type In_SystemSmsReminderFieldInput_2026_06_12 = {
	field: string;
	slug?: string;
	required?: boolean;
	hidden?: boolean;
	label?: string;
	placeholder?: string;
	disableOnPrefill?: boolean;
};
type In_SystemSplitNameFieldInput_2026_06_12 = {
	field: string;
	slug?: string;
	variant: string;
	firstNameLabel?: string;
	firstNamePlaceholder?: string;
	lastNameLabel?: string;
	lastNamePlaceholder?: string;
	lastNameRequired?: boolean;
	disableOnPrefill?: boolean;
};
type In_SystemTitleFieldInput_2026_06_12 = {
	field: string;
	slug?: string;
	required?: boolean;
	hidden?: boolean;
	label?: string;
	placeholder?: string;
	disableOnPrefill?: boolean;
};
type In_TextWorkflowMessageDto = {
	subject: string;
	text: string;
};
type In_TextWorkflowMessageDto_2026_09_22 = {
	subject: string;
	text: string;
};
type In_UpdateBookingInputAttendeeAddressLocation_2024_08_13 = {
	type: 'attendeeAddress';
	address: string;
};
type In_UpdateBookingInputAttendeeDefinedLocation_2024_08_13 = {
	type: 'attendeeDefined';
	location: string;
};
type In_UpdateBookingInputAttendeePhoneLocation_2024_08_13 = {
	type: 'attendeePhone';
	phone: string;
};
type In_UpdateBookingInputIntegrationLocation_2024_08_13 = {
	type: 'integration';
	integration:
		| 'cal-video'
		| 'google-meet'
		| 'zoom'
		| 'whereby-video'
		| 'whatsapp-video'
		| 'webex-video'
		| 'telegram-video'
		| 'tandem'
		| 'sylaps-video'
		| 'skype-video'
		| 'sirius-video'
		| 'signal-video'
		| 'shimmer-video'
		| 'salesroom-video'
		| 'roam-video'
		| 'riverside-video'
		| 'ping-video'
		| 'office365-video'
		| 'mirotalk-video'
		| 'jitsi'
		| 'jelly-video'
		| 'jelly-conferencing'
		| 'huddle'
		| 'facetime-video'
		| 'element-call-video'
		| 'eightxeight-video'
		| 'discord-video'
		| 'demodesk-video'
		| 'campfire-video';
};
type In_UpdateBookingInputLinkLocation_2024_08_13 = {
	type: 'link';
	link: string;
};
type In_UpdateBookingInputPhoneLocation_2024_08_13 = {
	type: 'phone';
	phone: string;
};
type In_UpdateCalendarEventAttendee = {
	email?: string;
	name?: string;
	responseStatus?: In_CalendarEventResponseStatus | null;
	self?: boolean | null;
	optional?: boolean | null;
	host?: boolean | null;
};
type In_UpdateDelayWorkflowStepDto = {
	action: 'delay';
	id: number;
};
type In_UpdateDelayWorkflowStepDto_2026_09_22 = {
	action: 'delay';
	id: number;
};
type In_UpdateEmailAddressWorkflowStepDto = {
	action:
		| 'email_host'
		| 'email_attendee'
		| 'email_address'
		| 'sms_attendee'
		| 'sms_number'
		| 'whatsapp_attendee'
		| 'whatsapp_number'
		| 'cal_ai_phone_call';
	stepNumber: number;
	recipient: 'const' | 'attendee' | 'email' | 'phone_number';
	template:
		| 'reminder'
		| 'custom'
		| 'rescheduled'
		| 'completed'
		| 'rating'
		| 'cancelled'
		| 'REMINDER'
		| 'CUSTOM'
		| 'RESCHEDULED'
		| 'COMPLETED'
		| 'RATING'
		| 'CANCELLED';
	sender: string;
	autoTranslateEnabled?: boolean;
	sourceLocale?:
		| 'ar'
		| 'ca'
		| 'de'
		| 'es'
		| 'eu'
		| 'he'
		| 'id'
		| 'ja'
		| 'lv'
		| 'pl'
		| 'ro'
		| 'sr'
		| 'th'
		| 'vi'
		| 'az'
		| 'cs'
		| 'el'
		| 'es-419'
		| 'fi'
		| 'hr'
		| 'it'
		| 'km'
		| 'nl'
		| 'pt'
		| 'ru'
		| 'sv'
		| 'tr'
		| 'zh-CN'
		| 'bg'
		| 'da'
		| 'en'
		| 'et'
		| 'fr'
		| 'hu'
		| 'iw'
		| 'ko'
		| 'no'
		| 'pt-BR'
		| 'sk'
		| 'sl'
		| 'ta'
		| 'uk'
		| 'zh-TW'
		| 'bn';
	verifiedEmailId: number;
	includeCalendarEvent: boolean;
	message: In_HtmlWorkflowMessageDto;
	id?: number;
};
type In_UpdateEmailAddressWorkflowStepDto_2026_09_22 = {
	action:
		| 'email_host'
		| 'email_attendee'
		| 'email_address'
		| 'sms_attendee'
		| 'sms_number'
		| 'whatsapp_attendee'
		| 'whatsapp_number'
		| 'cal_ai_phone_call';
	stepNumber: number;
	recipient: 'const' | 'attendee' | 'email' | 'phone_number';
	template:
		| 'reminder'
		| 'custom'
		| 'rescheduled'
		| 'completed'
		| 'rating'
		| 'cancelled'
		| 'REMINDER'
		| 'CUSTOM'
		| 'RESCHEDULED'
		| 'COMPLETED'
		| 'RATING'
		| 'CANCELLED';
	sender: string;
	autoTranslateEnabled?: boolean;
	sourceLocale?:
		| 'ar'
		| 'ca'
		| 'de'
		| 'es'
		| 'eu'
		| 'he'
		| 'id'
		| 'ja'
		| 'lv'
		| 'pl'
		| 'ro'
		| 'sr'
		| 'th'
		| 'vi'
		| 'az'
		| 'cs'
		| 'el'
		| 'es-419'
		| 'fi'
		| 'hr'
		| 'it'
		| 'km'
		| 'nl'
		| 'pt'
		| 'ru'
		| 'sv'
		| 'tr'
		| 'zh-CN'
		| 'bg'
		| 'da'
		| 'en'
		| 'et'
		| 'fr'
		| 'hu'
		| 'iw'
		| 'ko'
		| 'no'
		| 'pt-BR'
		| 'sk'
		| 'sl'
		| 'ta'
		| 'uk'
		| 'zh-TW'
		| 'bn';
	pathId?: string;
	verifiedEmailId: number;
	includeCalendarEvent: boolean;
	message: In_HtmlWorkflowMessageDto_2026_09_22;
	id?: number;
};
type In_UpdateEmailAttendeeWorkflowStepDto = {
	action:
		| 'email_host'
		| 'email_attendee'
		| 'email_address'
		| 'sms_attendee'
		| 'sms_number'
		| 'whatsapp_attendee'
		| 'whatsapp_number'
		| 'cal_ai_phone_call';
	stepNumber: number;
	recipient: 'const' | 'attendee' | 'email' | 'phone_number';
	template:
		| 'reminder'
		| 'custom'
		| 'rescheduled'
		| 'completed'
		| 'rating'
		| 'cancelled'
		| 'REMINDER'
		| 'CUSTOM'
		| 'RESCHEDULED'
		| 'COMPLETED'
		| 'RATING'
		| 'CANCELLED';
	sender: string;
	autoTranslateEnabled?: boolean;
	sourceLocale?:
		| 'ar'
		| 'ca'
		| 'de'
		| 'es'
		| 'eu'
		| 'he'
		| 'id'
		| 'ja'
		| 'lv'
		| 'pl'
		| 'ro'
		| 'sr'
		| 'th'
		| 'vi'
		| 'az'
		| 'cs'
		| 'el'
		| 'es-419'
		| 'fi'
		| 'hr'
		| 'it'
		| 'km'
		| 'nl'
		| 'pt'
		| 'ru'
		| 'sv'
		| 'tr'
		| 'zh-CN'
		| 'bg'
		| 'da'
		| 'en'
		| 'et'
		| 'fr'
		| 'hu'
		| 'iw'
		| 'ko'
		| 'no'
		| 'pt-BR'
		| 'sk'
		| 'sl'
		| 'ta'
		| 'uk'
		| 'zh-TW'
		| 'bn';
	includeCalendarEvent: boolean;
	skipNoShowAttendees?: boolean;
	message: In_HtmlWorkflowMessageDto;
	id?: number;
};
type In_UpdateEmailAttendeeWorkflowStepDto_2026_09_22 = {
	action:
		| 'email_host'
		| 'email_attendee'
		| 'email_address'
		| 'sms_attendee'
		| 'sms_number'
		| 'whatsapp_attendee'
		| 'whatsapp_number'
		| 'cal_ai_phone_call';
	stepNumber: number;
	recipient: 'const' | 'attendee' | 'email' | 'phone_number';
	template:
		| 'reminder'
		| 'custom'
		| 'rescheduled'
		| 'completed'
		| 'rating'
		| 'cancelled'
		| 'REMINDER'
		| 'CUSTOM'
		| 'RESCHEDULED'
		| 'COMPLETED'
		| 'RATING'
		| 'CANCELLED';
	sender: string;
	autoTranslateEnabled?: boolean;
	sourceLocale?:
		| 'ar'
		| 'ca'
		| 'de'
		| 'es'
		| 'eu'
		| 'he'
		| 'id'
		| 'ja'
		| 'lv'
		| 'pl'
		| 'ro'
		| 'sr'
		| 'th'
		| 'vi'
		| 'az'
		| 'cs'
		| 'el'
		| 'es-419'
		| 'fi'
		| 'hr'
		| 'it'
		| 'km'
		| 'nl'
		| 'pt'
		| 'ru'
		| 'sv'
		| 'tr'
		| 'zh-CN'
		| 'bg'
		| 'da'
		| 'en'
		| 'et'
		| 'fr'
		| 'hu'
		| 'iw'
		| 'ko'
		| 'no'
		| 'pt-BR'
		| 'sk'
		| 'sl'
		| 'ta'
		| 'uk'
		| 'zh-TW'
		| 'bn';
	pathId?: string;
	includeCalendarEvent: boolean;
	skipNoShowAttendees?: boolean;
	message: In_HtmlWorkflowMessageDto_2026_09_22;
	id?: number;
};
type In_UpdateEmailHostWorkflowStepDto_2026_09_22 = {
	action:
		| 'email_host'
		| 'email_attendee'
		| 'email_address'
		| 'sms_attendee'
		| 'sms_number'
		| 'whatsapp_attendee'
		| 'whatsapp_number'
		| 'cal_ai_phone_call';
	stepNumber: number;
	recipient: 'const' | 'attendee' | 'email' | 'phone_number';
	template:
		| 'reminder'
		| 'custom'
		| 'rescheduled'
		| 'completed'
		| 'rating'
		| 'cancelled'
		| 'REMINDER'
		| 'CUSTOM'
		| 'RESCHEDULED'
		| 'COMPLETED'
		| 'RATING'
		| 'CANCELLED';
	sender: string;
	autoTranslateEnabled?: boolean;
	sourceLocale?:
		| 'ar'
		| 'ca'
		| 'de'
		| 'es'
		| 'eu'
		| 'he'
		| 'id'
		| 'ja'
		| 'lv'
		| 'pl'
		| 'ro'
		| 'sr'
		| 'th'
		| 'vi'
		| 'az'
		| 'cs'
		| 'el'
		| 'es-419'
		| 'fi'
		| 'hr'
		| 'it'
		| 'km'
		| 'nl'
		| 'pt'
		| 'ru'
		| 'sv'
		| 'tr'
		| 'zh-CN'
		| 'bg'
		| 'da'
		| 'en'
		| 'et'
		| 'fr'
		| 'hu'
		| 'iw'
		| 'ko'
		| 'no'
		| 'pt-BR'
		| 'sk'
		| 'sl'
		| 'ta'
		| 'uk'
		| 'zh-TW'
		| 'bn';
	pathId?: string;
	includeCalendarEvent: boolean;
	message: In_HtmlWorkflowMessageDto_2026_09_22;
	id?: number;
};
type In_UpdateFieldOperationInput = {
	type: 'update';
	fieldId: string;
	field: In_RoutingFormFieldUpdateInput;
};
type In_UpdateFilterWorkflowStepDto = {
	action: 'filter';
	id: number;
};
type In_UpdateFilterWorkflowStepDto_2026_09_22 = {
	action: 'filter';
	id?: number;
	gatedPathId?: string;
	matches?: 'all' | 'any' | 'none' | 'not_all';
	conditions?: Array<In_WorkflowPathConditionInputDto_2026_09_22>;
	pathId?: string;
};
type In_UpdateInputAddressLocation_2024_08_13 = {
	type: 'address';
	address: string;
};
type In_UpdateLeadEnrichmentWorkflowStepDto = {
	action: 'lead_enrichment';
	id: number;
};
type In_UpdateLeadEnrichmentWorkflowStepDto_2026_09_22 = {
	action: 'lead_enrichment';
	id: number;
};
type In_UpdatePathsWorkflowStepDto = {
	action: 'paths';
	id: number;
};
type In_UpdatePathsWorkflowStepDto_2026_09_22 = {
	action: 'paths';
	id?: number;
	paths?: Array<In_WorkflowPathInputDto_2026_09_22>;
	pathId?: string;
};
type In_UpdatePhoneAttendeeWorkflowStepDto = {
	action:
		| 'email_host'
		| 'email_attendee'
		| 'email_address'
		| 'sms_attendee'
		| 'sms_number'
		| 'whatsapp_attendee'
		| 'whatsapp_number'
		| 'cal_ai_phone_call';
	stepNumber: number;
	recipient: 'const' | 'attendee' | 'email' | 'phone_number';
	template:
		| 'reminder'
		| 'custom'
		| 'rescheduled'
		| 'completed'
		| 'rating'
		| 'cancelled'
		| 'REMINDER'
		| 'CUSTOM'
		| 'RESCHEDULED'
		| 'COMPLETED'
		| 'RATING'
		| 'CANCELLED';
	sender: string;
	autoTranslateEnabled?: boolean;
	sourceLocale?:
		| 'ar'
		| 'ca'
		| 'de'
		| 'es'
		| 'eu'
		| 'he'
		| 'id'
		| 'ja'
		| 'lv'
		| 'pl'
		| 'ro'
		| 'sr'
		| 'th'
		| 'vi'
		| 'az'
		| 'cs'
		| 'el'
		| 'es-419'
		| 'fi'
		| 'hr'
		| 'it'
		| 'km'
		| 'nl'
		| 'pt'
		| 'ru'
		| 'sv'
		| 'tr'
		| 'zh-CN'
		| 'bg'
		| 'da'
		| 'en'
		| 'et'
		| 'fr'
		| 'hu'
		| 'iw'
		| 'ko'
		| 'no'
		| 'pt-BR'
		| 'sk'
		| 'sl'
		| 'ta'
		| 'uk'
		| 'zh-TW'
		| 'bn';
	message: In_TextWorkflowMessageDto;
	phoneRequired?: boolean;
	id?: number;
};
type In_UpdatePhoneAttendeeWorkflowStepDto_2026_09_22 = {
	action:
		| 'email_host'
		| 'email_attendee'
		| 'email_address'
		| 'sms_attendee'
		| 'sms_number'
		| 'whatsapp_attendee'
		| 'whatsapp_number'
		| 'cal_ai_phone_call';
	stepNumber: number;
	recipient: 'const' | 'attendee' | 'email' | 'phone_number';
	template:
		| 'reminder'
		| 'custom'
		| 'rescheduled'
		| 'completed'
		| 'rating'
		| 'cancelled'
		| 'REMINDER'
		| 'CUSTOM'
		| 'RESCHEDULED'
		| 'COMPLETED'
		| 'RATING'
		| 'CANCELLED';
	sender: string;
	autoTranslateEnabled?: boolean;
	sourceLocale?:
		| 'ar'
		| 'ca'
		| 'de'
		| 'es'
		| 'eu'
		| 'he'
		| 'id'
		| 'ja'
		| 'lv'
		| 'pl'
		| 'ro'
		| 'sr'
		| 'th'
		| 'vi'
		| 'az'
		| 'cs'
		| 'el'
		| 'es-419'
		| 'fi'
		| 'hr'
		| 'it'
		| 'km'
		| 'nl'
		| 'pt'
		| 'ru'
		| 'sv'
		| 'tr'
		| 'zh-CN'
		| 'bg'
		| 'da'
		| 'en'
		| 'et'
		| 'fr'
		| 'hu'
		| 'iw'
		| 'ko'
		| 'no'
		| 'pt-BR'
		| 'sk'
		| 'sl'
		| 'ta'
		| 'uk'
		| 'zh-TW'
		| 'bn';
	pathId?: string;
	message: In_TextWorkflowMessageDto_2026_09_22;
	phoneRequired?: boolean;
	id?: number;
};
type In_UpdatePhoneNumberWorkflowStepDto = {
	action:
		| 'email_host'
		| 'email_attendee'
		| 'email_address'
		| 'sms_attendee'
		| 'sms_number'
		| 'whatsapp_attendee'
		| 'whatsapp_number'
		| 'cal_ai_phone_call';
	stepNumber: number;
	recipient: 'const' | 'attendee' | 'email' | 'phone_number';
	template:
		| 'reminder'
		| 'custom'
		| 'rescheduled'
		| 'completed'
		| 'rating'
		| 'cancelled'
		| 'REMINDER'
		| 'CUSTOM'
		| 'RESCHEDULED'
		| 'COMPLETED'
		| 'RATING'
		| 'CANCELLED';
	sender: string;
	autoTranslateEnabled?: boolean;
	sourceLocale?:
		| 'ar'
		| 'ca'
		| 'de'
		| 'es'
		| 'eu'
		| 'he'
		| 'id'
		| 'ja'
		| 'lv'
		| 'pl'
		| 'ro'
		| 'sr'
		| 'th'
		| 'vi'
		| 'az'
		| 'cs'
		| 'el'
		| 'es-419'
		| 'fi'
		| 'hr'
		| 'it'
		| 'km'
		| 'nl'
		| 'pt'
		| 'ru'
		| 'sv'
		| 'tr'
		| 'zh-CN'
		| 'bg'
		| 'da'
		| 'en'
		| 'et'
		| 'fr'
		| 'hu'
		| 'iw'
		| 'ko'
		| 'no'
		| 'pt-BR'
		| 'sk'
		| 'sl'
		| 'ta'
		| 'uk'
		| 'zh-TW'
		| 'bn';
	verifiedPhoneId: number;
	message: In_TextWorkflowMessageDto;
	id?: number;
};
type In_UpdatePhoneNumberWorkflowStepDto_2026_09_22 = {
	action:
		| 'email_host'
		| 'email_attendee'
		| 'email_address'
		| 'sms_attendee'
		| 'sms_number'
		| 'whatsapp_attendee'
		| 'whatsapp_number'
		| 'cal_ai_phone_call';
	stepNumber: number;
	recipient: 'const' | 'attendee' | 'email' | 'phone_number';
	template:
		| 'reminder'
		| 'custom'
		| 'rescheduled'
		| 'completed'
		| 'rating'
		| 'cancelled'
		| 'REMINDER'
		| 'CUSTOM'
		| 'RESCHEDULED'
		| 'COMPLETED'
		| 'RATING'
		| 'CANCELLED';
	sender: string;
	autoTranslateEnabled?: boolean;
	sourceLocale?:
		| 'ar'
		| 'ca'
		| 'de'
		| 'es'
		| 'eu'
		| 'he'
		| 'id'
		| 'ja'
		| 'lv'
		| 'pl'
		| 'ro'
		| 'sr'
		| 'th'
		| 'vi'
		| 'az'
		| 'cs'
		| 'el'
		| 'es-419'
		| 'fi'
		| 'hr'
		| 'it'
		| 'km'
		| 'nl'
		| 'pt'
		| 'ru'
		| 'sv'
		| 'tr'
		| 'zh-CN'
		| 'bg'
		| 'da'
		| 'en'
		| 'et'
		| 'fr'
		| 'hu'
		| 'iw'
		| 'ko'
		| 'no'
		| 'pt-BR'
		| 'sk'
		| 'sl'
		| 'ta'
		| 'uk'
		| 'zh-TW'
		| 'bn';
	pathId?: string;
	verifiedPhoneId: number;
	message: In_TextWorkflowMessageDto_2026_09_22;
	id?: number;
};
type In_UpdatePhoneWhatsAppNumberWorkflowStepDto_2026_09_22 = {
	action:
		| 'email_host'
		| 'email_attendee'
		| 'email_address'
		| 'sms_attendee'
		| 'sms_number'
		| 'whatsapp_attendee'
		| 'whatsapp_number'
		| 'cal_ai_phone_call';
	stepNumber: number;
	recipient: 'const' | 'attendee' | 'email' | 'phone_number';
	template:
		| 'reminder'
		| 'custom'
		| 'rescheduled'
		| 'completed'
		| 'rating'
		| 'cancelled'
		| 'REMINDER'
		| 'CUSTOM'
		| 'RESCHEDULED'
		| 'COMPLETED'
		| 'RATING'
		| 'CANCELLED';
	sender: string;
	autoTranslateEnabled?: boolean;
	sourceLocale?:
		| 'ar'
		| 'ca'
		| 'de'
		| 'es'
		| 'eu'
		| 'he'
		| 'id'
		| 'ja'
		| 'lv'
		| 'pl'
		| 'ro'
		| 'sr'
		| 'th'
		| 'vi'
		| 'az'
		| 'cs'
		| 'el'
		| 'es-419'
		| 'fi'
		| 'hr'
		| 'it'
		| 'km'
		| 'nl'
		| 'pt'
		| 'ru'
		| 'sv'
		| 'tr'
		| 'zh-CN'
		| 'bg'
		| 'da'
		| 'en'
		| 'et'
		| 'fr'
		| 'hu'
		| 'iw'
		| 'ko'
		| 'no'
		| 'pt-BR'
		| 'sk'
		| 'sl'
		| 'ta'
		| 'uk'
		| 'zh-TW'
		| 'bn';
	pathId?: string;
	verifiedPhoneId: number;
	message: In_TextWorkflowMessageDto_2026_09_22;
	id?: number;
};
type In_UpdateWebhookWorkflowStepDto_2026_09_22 = {
	action: 'webhook';
	stepNumber: number;
	id?: number;
	url?: string;
	secret?: string | null;
	pathId?: string;
};
type In_UpdateWhatsAppAttendeePhoneWorkflowStepDto_2026_09_22 = {
	action:
		| 'email_host'
		| 'email_attendee'
		| 'email_address'
		| 'sms_attendee'
		| 'sms_number'
		| 'whatsapp_attendee'
		| 'whatsapp_number'
		| 'cal_ai_phone_call';
	stepNumber: number;
	recipient: 'const' | 'attendee' | 'email' | 'phone_number';
	template:
		| 'reminder'
		| 'custom'
		| 'rescheduled'
		| 'completed'
		| 'rating'
		| 'cancelled'
		| 'REMINDER'
		| 'CUSTOM'
		| 'RESCHEDULED'
		| 'COMPLETED'
		| 'RATING'
		| 'CANCELLED';
	sender: string;
	autoTranslateEnabled?: boolean;
	sourceLocale?:
		| 'ar'
		| 'ca'
		| 'de'
		| 'es'
		| 'eu'
		| 'he'
		| 'id'
		| 'ja'
		| 'lv'
		| 'pl'
		| 'ro'
		| 'sr'
		| 'th'
		| 'vi'
		| 'az'
		| 'cs'
		| 'el'
		| 'es-419'
		| 'fi'
		| 'hr'
		| 'it'
		| 'km'
		| 'nl'
		| 'pt'
		| 'ru'
		| 'sv'
		| 'tr'
		| 'zh-CN'
		| 'bg'
		| 'da'
		| 'en'
		| 'et'
		| 'fr'
		| 'hu'
		| 'iw'
		| 'ko'
		| 'no'
		| 'pt-BR'
		| 'sk'
		| 'sl'
		| 'ta'
		| 'uk'
		| 'zh-TW'
		| 'bn';
	pathId?: string;
	message: In_TextWorkflowMessageDto_2026_09_22;
	phoneRequired?: boolean;
	id?: number;
};
type In_WebhookCustomHeaderInput = {
	name: string;
	value?: string;
};
type In_WorkflowActivationDto_2026_09_22 = {
	isActiveOnAllEventTypes: boolean;
	activeOnEventTypeIds?: Array<number>;
};
type In_WorkflowEmailAddressStepDto = {
	action:
		| 'email_host'
		| 'email_attendee'
		| 'email_address'
		| 'sms_attendee'
		| 'sms_number'
		| 'whatsapp_attendee'
		| 'whatsapp_number'
		| 'cal_ai_phone_call';
	stepNumber: number;
	recipient: 'const' | 'attendee' | 'email' | 'phone_number';
	template:
		| 'reminder'
		| 'custom'
		| 'rescheduled'
		| 'completed'
		| 'rating'
		| 'cancelled'
		| 'REMINDER'
		| 'CUSTOM'
		| 'RESCHEDULED'
		| 'COMPLETED'
		| 'RATING'
		| 'CANCELLED';
	sender: string;
	autoTranslateEnabled?: boolean;
	sourceLocale?:
		| 'ar'
		| 'ca'
		| 'de'
		| 'es'
		| 'eu'
		| 'he'
		| 'id'
		| 'ja'
		| 'lv'
		| 'pl'
		| 'ro'
		| 'sr'
		| 'th'
		| 'vi'
		| 'az'
		| 'cs'
		| 'el'
		| 'es-419'
		| 'fi'
		| 'hr'
		| 'it'
		| 'km'
		| 'nl'
		| 'pt'
		| 'ru'
		| 'sv'
		| 'tr'
		| 'zh-CN'
		| 'bg'
		| 'da'
		| 'en'
		| 'et'
		| 'fr'
		| 'hu'
		| 'iw'
		| 'ko'
		| 'no'
		| 'pt-BR'
		| 'sk'
		| 'sl'
		| 'ta'
		| 'uk'
		| 'zh-TW'
		| 'bn';
	verifiedEmailId: number;
	includeCalendarEvent: boolean;
	message: In_HtmlWorkflowMessageDto;
};
type In_WorkflowEmailAddressStepDto_2026_09_22 = {
	action:
		| 'email_host'
		| 'email_attendee'
		| 'email_address'
		| 'sms_attendee'
		| 'sms_number'
		| 'whatsapp_attendee'
		| 'whatsapp_number'
		| 'cal_ai_phone_call';
	stepNumber: number;
	recipient: 'const' | 'attendee' | 'email' | 'phone_number';
	template:
		| 'reminder'
		| 'custom'
		| 'rescheduled'
		| 'completed'
		| 'rating'
		| 'cancelled'
		| 'REMINDER'
		| 'CUSTOM'
		| 'RESCHEDULED'
		| 'COMPLETED'
		| 'RATING'
		| 'CANCELLED';
	sender: string;
	autoTranslateEnabled?: boolean;
	sourceLocale?:
		| 'ar'
		| 'ca'
		| 'de'
		| 'es'
		| 'eu'
		| 'he'
		| 'id'
		| 'ja'
		| 'lv'
		| 'pl'
		| 'ro'
		| 'sr'
		| 'th'
		| 'vi'
		| 'az'
		| 'cs'
		| 'el'
		| 'es-419'
		| 'fi'
		| 'hr'
		| 'it'
		| 'km'
		| 'nl'
		| 'pt'
		| 'ru'
		| 'sv'
		| 'tr'
		| 'zh-CN'
		| 'bg'
		| 'da'
		| 'en'
		| 'et'
		| 'fr'
		| 'hu'
		| 'iw'
		| 'ko'
		| 'no'
		| 'pt-BR'
		| 'sk'
		| 'sl'
		| 'ta'
		| 'uk'
		| 'zh-TW'
		| 'bn';
	pathId?: string;
	verifiedEmailId: number;
	includeCalendarEvent: boolean;
	message: In_HtmlWorkflowMessageDto_2026_09_22;
};
type In_WorkflowEmailAttendeeStepDto = {
	action:
		| 'email_host'
		| 'email_attendee'
		| 'email_address'
		| 'sms_attendee'
		| 'sms_number'
		| 'whatsapp_attendee'
		| 'whatsapp_number'
		| 'cal_ai_phone_call';
	stepNumber: number;
	recipient: 'const' | 'attendee' | 'email' | 'phone_number';
	template:
		| 'reminder'
		| 'custom'
		| 'rescheduled'
		| 'completed'
		| 'rating'
		| 'cancelled'
		| 'REMINDER'
		| 'CUSTOM'
		| 'RESCHEDULED'
		| 'COMPLETED'
		| 'RATING'
		| 'CANCELLED';
	sender: string;
	autoTranslateEnabled?: boolean;
	sourceLocale?:
		| 'ar'
		| 'ca'
		| 'de'
		| 'es'
		| 'eu'
		| 'he'
		| 'id'
		| 'ja'
		| 'lv'
		| 'pl'
		| 'ro'
		| 'sr'
		| 'th'
		| 'vi'
		| 'az'
		| 'cs'
		| 'el'
		| 'es-419'
		| 'fi'
		| 'hr'
		| 'it'
		| 'km'
		| 'nl'
		| 'pt'
		| 'ru'
		| 'sv'
		| 'tr'
		| 'zh-CN'
		| 'bg'
		| 'da'
		| 'en'
		| 'et'
		| 'fr'
		| 'hu'
		| 'iw'
		| 'ko'
		| 'no'
		| 'pt-BR'
		| 'sk'
		| 'sl'
		| 'ta'
		| 'uk'
		| 'zh-TW'
		| 'bn';
	includeCalendarEvent: boolean;
	skipNoShowAttendees?: boolean;
	message: In_HtmlWorkflowMessageDto;
};
type In_WorkflowEmailAttendeeStepDto_2026_09_22 = {
	action:
		| 'email_host'
		| 'email_attendee'
		| 'email_address'
		| 'sms_attendee'
		| 'sms_number'
		| 'whatsapp_attendee'
		| 'whatsapp_number'
		| 'cal_ai_phone_call';
	stepNumber: number;
	recipient: 'const' | 'attendee' | 'email' | 'phone_number';
	template:
		| 'reminder'
		| 'custom'
		| 'rescheduled'
		| 'completed'
		| 'rating'
		| 'cancelled'
		| 'REMINDER'
		| 'CUSTOM'
		| 'RESCHEDULED'
		| 'COMPLETED'
		| 'RATING'
		| 'CANCELLED';
	sender: string;
	autoTranslateEnabled?: boolean;
	sourceLocale?:
		| 'ar'
		| 'ca'
		| 'de'
		| 'es'
		| 'eu'
		| 'he'
		| 'id'
		| 'ja'
		| 'lv'
		| 'pl'
		| 'ro'
		| 'sr'
		| 'th'
		| 'vi'
		| 'az'
		| 'cs'
		| 'el'
		| 'es-419'
		| 'fi'
		| 'hr'
		| 'it'
		| 'km'
		| 'nl'
		| 'pt'
		| 'ru'
		| 'sv'
		| 'tr'
		| 'zh-CN'
		| 'bg'
		| 'da'
		| 'en'
		| 'et'
		| 'fr'
		| 'hu'
		| 'iw'
		| 'ko'
		| 'no'
		| 'pt-BR'
		| 'sk'
		| 'sl'
		| 'ta'
		| 'uk'
		| 'zh-TW'
		| 'bn';
	pathId?: string;
	includeCalendarEvent: boolean;
	skipNoShowAttendees?: boolean;
	message: In_HtmlWorkflowMessageDto_2026_09_22;
};
type In_WorkflowEmailHostStepDto_2026_09_22 = {
	action:
		| 'email_host'
		| 'email_attendee'
		| 'email_address'
		| 'sms_attendee'
		| 'sms_number'
		| 'whatsapp_attendee'
		| 'whatsapp_number'
		| 'cal_ai_phone_call';
	stepNumber: number;
	recipient: 'const' | 'attendee' | 'email' | 'phone_number';
	template:
		| 'reminder'
		| 'custom'
		| 'rescheduled'
		| 'completed'
		| 'rating'
		| 'cancelled'
		| 'REMINDER'
		| 'CUSTOM'
		| 'RESCHEDULED'
		| 'COMPLETED'
		| 'RATING'
		| 'CANCELLED';
	sender: string;
	autoTranslateEnabled?: boolean;
	sourceLocale?:
		| 'ar'
		| 'ca'
		| 'de'
		| 'es'
		| 'eu'
		| 'he'
		| 'id'
		| 'ja'
		| 'lv'
		| 'pl'
		| 'ro'
		| 'sr'
		| 'th'
		| 'vi'
		| 'az'
		| 'cs'
		| 'el'
		| 'es-419'
		| 'fi'
		| 'hr'
		| 'it'
		| 'km'
		| 'nl'
		| 'pt'
		| 'ru'
		| 'sv'
		| 'tr'
		| 'zh-CN'
		| 'bg'
		| 'da'
		| 'en'
		| 'et'
		| 'fr'
		| 'hu'
		| 'iw'
		| 'ko'
		| 'no'
		| 'pt-BR'
		| 'sk'
		| 'sl'
		| 'ta'
		| 'uk'
		| 'zh-TW'
		| 'bn';
	pathId?: string;
	includeCalendarEvent: boolean;
	message: In_HtmlWorkflowMessageDto_2026_09_22;
};
type In_WorkflowFormActivationDto = {
	isActiveOnAllRoutingForms: boolean;
	activeOnRoutingFormIds?: Array<string>;
};
type In_WorkflowPathConditionInputDto_2026_09_22 = {
	id?: string;
	field: string;
	operator:
		| 'between'
		| 'equal'
		| 'greater'
		| 'greater_or_equal'
		| 'is_empty'
		| 'is_not_empty'
		| 'less'
		| 'less_or_equal'
		| 'like'
		| 'multiselect_equals'
		| 'multiselect_not_equals'
		| 'not_between'
		| 'not_equal'
		| 'not_like'
		| 'select_any_in'
		| 'select_equals'
		| 'select_not_any_in'
		| 'select_not_equals'
		| 'starts_with';
	values?: Array<string>;
};
type In_WorkflowPathInputDto_2026_09_22 = {
	id?: string;
	name: string;
	matches?: 'all' | 'any' | 'none' | 'not_all';
	conditions?: Array<In_WorkflowPathConditionInputDto_2026_09_22>;
};
type In_WorkflowPhoneAttendeeStepDto = {
	action:
		| 'email_host'
		| 'email_attendee'
		| 'email_address'
		| 'sms_attendee'
		| 'sms_number'
		| 'whatsapp_attendee'
		| 'whatsapp_number'
		| 'cal_ai_phone_call';
	stepNumber: number;
	recipient: 'const' | 'attendee' | 'email' | 'phone_number';
	template:
		| 'reminder'
		| 'custom'
		| 'rescheduled'
		| 'completed'
		| 'rating'
		| 'cancelled'
		| 'REMINDER'
		| 'CUSTOM'
		| 'RESCHEDULED'
		| 'COMPLETED'
		| 'RATING'
		| 'CANCELLED';
	sender: string;
	autoTranslateEnabled?: boolean;
	sourceLocale?:
		| 'ar'
		| 'ca'
		| 'de'
		| 'es'
		| 'eu'
		| 'he'
		| 'id'
		| 'ja'
		| 'lv'
		| 'pl'
		| 'ro'
		| 'sr'
		| 'th'
		| 'vi'
		| 'az'
		| 'cs'
		| 'el'
		| 'es-419'
		| 'fi'
		| 'hr'
		| 'it'
		| 'km'
		| 'nl'
		| 'pt'
		| 'ru'
		| 'sv'
		| 'tr'
		| 'zh-CN'
		| 'bg'
		| 'da'
		| 'en'
		| 'et'
		| 'fr'
		| 'hu'
		| 'iw'
		| 'ko'
		| 'no'
		| 'pt-BR'
		| 'sk'
		| 'sl'
		| 'ta'
		| 'uk'
		| 'zh-TW'
		| 'bn';
	message: In_TextWorkflowMessageDto;
	phoneRequired?: boolean;
};
type In_WorkflowPhoneAttendeeStepDto_2026_09_22 = {
	action:
		| 'email_host'
		| 'email_attendee'
		| 'email_address'
		| 'sms_attendee'
		| 'sms_number'
		| 'whatsapp_attendee'
		| 'whatsapp_number'
		| 'cal_ai_phone_call';
	stepNumber: number;
	recipient: 'const' | 'attendee' | 'email' | 'phone_number';
	template:
		| 'reminder'
		| 'custom'
		| 'rescheduled'
		| 'completed'
		| 'rating'
		| 'cancelled'
		| 'REMINDER'
		| 'CUSTOM'
		| 'RESCHEDULED'
		| 'COMPLETED'
		| 'RATING'
		| 'CANCELLED';
	sender: string;
	autoTranslateEnabled?: boolean;
	sourceLocale?:
		| 'ar'
		| 'ca'
		| 'de'
		| 'es'
		| 'eu'
		| 'he'
		| 'id'
		| 'ja'
		| 'lv'
		| 'pl'
		| 'ro'
		| 'sr'
		| 'th'
		| 'vi'
		| 'az'
		| 'cs'
		| 'el'
		| 'es-419'
		| 'fi'
		| 'hr'
		| 'it'
		| 'km'
		| 'nl'
		| 'pt'
		| 'ru'
		| 'sv'
		| 'tr'
		| 'zh-CN'
		| 'bg'
		| 'da'
		| 'en'
		| 'et'
		| 'fr'
		| 'hu'
		| 'iw'
		| 'ko'
		| 'no'
		| 'pt-BR'
		| 'sk'
		| 'sl'
		| 'ta'
		| 'uk'
		| 'zh-TW'
		| 'bn';
	pathId?: string;
	message: In_TextWorkflowMessageDto_2026_09_22;
	phoneRequired?: boolean;
};
type In_WorkflowPhoneNumberStepDto = {
	action:
		| 'email_host'
		| 'email_attendee'
		| 'email_address'
		| 'sms_attendee'
		| 'sms_number'
		| 'whatsapp_attendee'
		| 'whatsapp_number'
		| 'cal_ai_phone_call';
	stepNumber: number;
	recipient: 'const' | 'attendee' | 'email' | 'phone_number';
	template:
		| 'reminder'
		| 'custom'
		| 'rescheduled'
		| 'completed'
		| 'rating'
		| 'cancelled'
		| 'REMINDER'
		| 'CUSTOM'
		| 'RESCHEDULED'
		| 'COMPLETED'
		| 'RATING'
		| 'CANCELLED';
	sender: string;
	autoTranslateEnabled?: boolean;
	sourceLocale?:
		| 'ar'
		| 'ca'
		| 'de'
		| 'es'
		| 'eu'
		| 'he'
		| 'id'
		| 'ja'
		| 'lv'
		| 'pl'
		| 'ro'
		| 'sr'
		| 'th'
		| 'vi'
		| 'az'
		| 'cs'
		| 'el'
		| 'es-419'
		| 'fi'
		| 'hr'
		| 'it'
		| 'km'
		| 'nl'
		| 'pt'
		| 'ru'
		| 'sv'
		| 'tr'
		| 'zh-CN'
		| 'bg'
		| 'da'
		| 'en'
		| 'et'
		| 'fr'
		| 'hu'
		| 'iw'
		| 'ko'
		| 'no'
		| 'pt-BR'
		| 'sk'
		| 'sl'
		| 'ta'
		| 'uk'
		| 'zh-TW'
		| 'bn';
	verifiedPhoneId: number;
	message: In_TextWorkflowMessageDto;
};
type In_WorkflowPhoneNumberStepDto_2026_09_22 = {
	action:
		| 'email_host'
		| 'email_attendee'
		| 'email_address'
		| 'sms_attendee'
		| 'sms_number'
		| 'whatsapp_attendee'
		| 'whatsapp_number'
		| 'cal_ai_phone_call';
	stepNumber: number;
	recipient: 'const' | 'attendee' | 'email' | 'phone_number';
	template:
		| 'reminder'
		| 'custom'
		| 'rescheduled'
		| 'completed'
		| 'rating'
		| 'cancelled'
		| 'REMINDER'
		| 'CUSTOM'
		| 'RESCHEDULED'
		| 'COMPLETED'
		| 'RATING'
		| 'CANCELLED';
	sender: string;
	autoTranslateEnabled?: boolean;
	sourceLocale?:
		| 'ar'
		| 'ca'
		| 'de'
		| 'es'
		| 'eu'
		| 'he'
		| 'id'
		| 'ja'
		| 'lv'
		| 'pl'
		| 'ro'
		| 'sr'
		| 'th'
		| 'vi'
		| 'az'
		| 'cs'
		| 'el'
		| 'es-419'
		| 'fi'
		| 'hr'
		| 'it'
		| 'km'
		| 'nl'
		| 'pt'
		| 'ru'
		| 'sv'
		| 'tr'
		| 'zh-CN'
		| 'bg'
		| 'da'
		| 'en'
		| 'et'
		| 'fr'
		| 'hu'
		| 'iw'
		| 'ko'
		| 'no'
		| 'pt-BR'
		| 'sk'
		| 'sl'
		| 'ta'
		| 'uk'
		| 'zh-TW'
		| 'bn';
	pathId?: string;
	verifiedPhoneId: number;
	message: In_TextWorkflowMessageDto_2026_09_22;
};
type In_WorkflowPhoneWhatsAppAttendeeStepDto_2026_09_22 = {
	action:
		| 'email_host'
		| 'email_attendee'
		| 'email_address'
		| 'sms_attendee'
		| 'sms_number'
		| 'whatsapp_attendee'
		| 'whatsapp_number'
		| 'cal_ai_phone_call';
	stepNumber: number;
	recipient: 'const' | 'attendee' | 'email' | 'phone_number';
	template:
		| 'reminder'
		| 'custom'
		| 'rescheduled'
		| 'completed'
		| 'rating'
		| 'cancelled'
		| 'REMINDER'
		| 'CUSTOM'
		| 'RESCHEDULED'
		| 'COMPLETED'
		| 'RATING'
		| 'CANCELLED';
	sender: string;
	autoTranslateEnabled?: boolean;
	sourceLocale?:
		| 'ar'
		| 'ca'
		| 'de'
		| 'es'
		| 'eu'
		| 'he'
		| 'id'
		| 'ja'
		| 'lv'
		| 'pl'
		| 'ro'
		| 'sr'
		| 'th'
		| 'vi'
		| 'az'
		| 'cs'
		| 'el'
		| 'es-419'
		| 'fi'
		| 'hr'
		| 'it'
		| 'km'
		| 'nl'
		| 'pt'
		| 'ru'
		| 'sv'
		| 'tr'
		| 'zh-CN'
		| 'bg'
		| 'da'
		| 'en'
		| 'et'
		| 'fr'
		| 'hu'
		| 'iw'
		| 'ko'
		| 'no'
		| 'pt-BR'
		| 'sk'
		| 'sl'
		| 'ta'
		| 'uk'
		| 'zh-TW'
		| 'bn';
	pathId?: string;
	message: In_TextWorkflowMessageDto_2026_09_22;
	phoneRequired?: boolean;
};
type In_WorkflowPhoneWhatsAppNumberStepDto_2026_09_22 = {
	action:
		| 'email_host'
		| 'email_attendee'
		| 'email_address'
		| 'sms_attendee'
		| 'sms_number'
		| 'whatsapp_attendee'
		| 'whatsapp_number'
		| 'cal_ai_phone_call';
	stepNumber: number;
	recipient: 'const' | 'attendee' | 'email' | 'phone_number';
	template:
		| 'reminder'
		| 'custom'
		| 'rescheduled'
		| 'completed'
		| 'rating'
		| 'cancelled'
		| 'REMINDER'
		| 'CUSTOM'
		| 'RESCHEDULED'
		| 'COMPLETED'
		| 'RATING'
		| 'CANCELLED';
	sender: string;
	autoTranslateEnabled?: boolean;
	sourceLocale?:
		| 'ar'
		| 'ca'
		| 'de'
		| 'es'
		| 'eu'
		| 'he'
		| 'id'
		| 'ja'
		| 'lv'
		| 'pl'
		| 'ro'
		| 'sr'
		| 'th'
		| 'vi'
		| 'az'
		| 'cs'
		| 'el'
		| 'es-419'
		| 'fi'
		| 'hr'
		| 'it'
		| 'km'
		| 'nl'
		| 'pt'
		| 'ru'
		| 'sv'
		| 'tr'
		| 'zh-CN'
		| 'bg'
		| 'da'
		| 'en'
		| 'et'
		| 'fr'
		| 'hu'
		| 'iw'
		| 'ko'
		| 'no'
		| 'pt-BR'
		| 'sk'
		| 'sl'
		| 'ta'
		| 'uk'
		| 'zh-TW'
		| 'bn';
	pathId?: string;
	verifiedPhoneId: number;
	message: In_TextWorkflowMessageDto_2026_09_22;
};
type In_WorkflowTriggerOffsetDto = {
	value: number;
	unit: 'hour' | 'minute' | 'day';
};
type In_WorkflowWebhookStepDto_2026_09_22 = {
	action: 'webhook';
	stepNumber: number;
	url: string;
	secret?: string;
	pathId?: string;
};
type Out_AddAttendeeOutput_2024_08_13 = {
	status?: 'success' | 'error' | null;
	data?: Out_BookingAttendeeOutput_2024_08_13 | null;
} & Record<string, unknown>;
type Out_AddGuestsOutput_2024_08_13 = {
	status?: 'success' | 'error' | null;
	data?:
		| Out_BookingOutput_2024_08_13
		| Out_RecurringBookingOutput_2024_08_13
		| Array<Out_RecurringBookingOutput_2024_08_13 | null>
		| Out_GetSeatedBookingOutput_2024_08_13
		| Out_GetRecurringSeatedBookingOutput_2024_08_13
		| Array<Out_GetRecurringSeatedBookingOutput_2024_08_13 | null>
		| null;
} & Record<string, unknown>;
type Out_AgentChannelsOutputDto = {
	slack?: boolean | null;
	telegram?: boolean | null;
	imessage?: boolean | null;
} & Record<string, unknown>;
type Out_AgentChannelsResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_AgentChannelsOutputDto | null;
} & Record<string, unknown>;
type Out_AllowlistMetadataOutput = {
	schemaVersion?: string | null;
} & Record<string, unknown>;
type Out_AllowlistServiceData = {
	metadata?: Out_AllowlistMetadataOutput | null;
	service?: Out_NamedAllowlistServiceOutput | null;
} & Record<string, unknown>;
type Out_AllowlistServiceOutput = {
	direction?: 'ingress-to-cal' | 'egress-from-cal' | null;
	ipv4?: Array<string | null> | null;
} & Record<string, unknown>;
type Out_AllowlistServicesData = {
	metadata?: Out_AllowlistMetadataOutput | null;
	services?: Record<string, Out_AllowlistServiceOutput> | null;
} & Record<string, unknown>;
type Out_AppPushSubscriptionOutputDto = {
	id?: number | null;
	userId?: number | null;
	type?: string | null;
	platform?: string | null;
	identifier?: string | null;
	deviceId?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
} & Record<string, unknown>;
type Out_AppPushSubscriptionResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_AppPushSubscriptionOutputDto | null;
} & Record<string, unknown>;
type Out_ApproveAllOutcomeOutputDto = {
	kind?: 'completed' | 'started' | null;
	approvedCount?: number | null;
	notSeatedCount?: number | null;
	operationId?: string | null;
	total?: number | null;
} & Record<string, unknown>;
type Out_ApproveAllOutcomeOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_ApproveAllOutcomeOutputDto | null;
} & Record<string, unknown>;
type Out_AssignOptionUserOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_AssignOptionUserOutputData | null;
} & Record<string, unknown>;
type Out_AssignOptionUserOutputData = {
	id?: string | null;
	memberId?: number | null;
	attributeOptionId?: string | null;
	weight?: number | null;
} & Record<string, unknown>;
type Out_AssignedOptionOutput = {
	id?: string | null;
	attributeId?: string | null;
	value?: string | null;
	slug?: string | null;
	assignedUserIds?: Array<number | null> | null;
} & Record<string, unknown>;
type Out_Attribute = {
	id?: string | null;
	teamId?: number | null;
	type?:
		| 'TEXT'
		| 'NUMBER'
		| 'DATE'
		| 'SINGLE_SELECT'
		| 'MULTI_SELECT'
		| 'USER_RELATIONSHIP'
		| null;
	name?: string | null;
	slug?: string | null;
	enabled?: boolean | null;
	usersCanEditRelation?: boolean | null;
} & Record<string, unknown>;
type Out_AttributeAssignmentHistoryActorOutput = {
	type?: string | null;
	displayName?: string | null;
	displayEmail?: string | null;
	displayAvatar?: string | null;
} & Record<string, unknown>;
type Out_AttributeAssignmentHistoryAttributeOutput = {
	id?: string | null;
	slug?: string | null;
	name?: string | null;
	type?: string | null;
} & Record<string, unknown>;
type Out_AttributeAssignmentHistoryChangeOutput = {
	type?: string | null;
	attribute?: Out_AttributeAssignmentHistoryAttributeOutput | null;
	previous?: Out_AttributeAssignmentHistoryValueOutput | null;
	current?: Out_AttributeAssignmentHistoryValueOutput | null;
} & Record<string, unknown>;
type Out_AttributeAssignmentHistoryDataOutput = {
	userId?: number | null;
	membershipId?: number | null;
	auditLogs?: Array<Out_AttributeAssignmentHistoryLogOutput | null> | null;
	nextCursor?: string | null;
	hasMore?: boolean | null;
} & Record<string, unknown>;
type Out_AttributeAssignmentHistoryLogOutput = {
	id?: string | null;
	timestamp?: string | null;
	source?: string | null;
	actor?: Out_AttributeAssignmentHistoryActorOutput | null;
	sourceContext?: Record<string, unknown> | null;
	changes?: Array<Out_AttributeAssignmentHistoryChangeOutput | null> | null;
	hasError?: boolean | null;
} & Record<string, unknown>;
type Out_AttributeAssignmentHistoryValueOutput = {
	optionId?: string | null;
	optionSlug?: string | null;
	value?: string | null;
	weight?: number | null;
} & Record<string, unknown>;
type Out_BaseBookingLimitsCount_2024_06_14 = {
	day?: number | null;
	week?: number | null;
	month?: number | null;
	year?: number | null;
} & Record<string, unknown>;
type Out_BaseBookingLimitsDuration_2024_06_14 = {
	day?: number | null;
	week?: number | null;
	month?: number | null;
	year?: number | null;
	disabled?: boolean | null;
} & Record<string, unknown>;
type Out_BaseConfirmationPolicy_2024_06_14 = {
	type?: 'always' | 'time' | null;
	noticeThreshold?: Out_NoticeThreshold_2024_06_14 | null;
	blockUnconfirmedBookingsInBooker?: boolean | null;
	disabled?: boolean | null;
} & Record<string, unknown>;
type Out_BindingBookingLimitOutput = {
	layer?: 'eventType' | 'user' | null;
	limitKey?: 'perDay' | 'perWeek' | 'perMonth' | 'perYear' | null;
	remaining?: number | null;
} & Record<string, unknown>;
type Out_BlockOrgBookingData = {
	success?: boolean | null;
	message?: string | null;
	bookingUid?: string | null;
	cancelledCount?: number | null;
	blockedValue?: string | null;
} & Record<string, unknown>;
type Out_BlockOrgBookingOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_BlockOrgBookingData | null;
} & Record<string, unknown>;
type Out_BookerActiveBookingsLimitOutput_2024_06_14 = {
	maximumActiveBookings?: number | null;
	offerReschedule?: boolean | null;
} & Record<string, unknown>;
type Out_BookerLayouts_2024_06_14 = {
	defaultLayout?: 'month' | 'week' | 'column' | null;
	enabledLayouts?: Array<'month' | 'week' | 'column' | null> | null;
} & Record<string, unknown>;
type Out_BookingAttendee = {
	name?: string | null;
	email?: string | null;
	displayEmail?: string | null;
	timeZone?: string | null;
	language?:
		| 'ar'
		| 'ca'
		| 'de'
		| 'es'
		| 'eu'
		| 'he'
		| 'id'
		| 'ja'
		| 'lv'
		| 'pl'
		| 'ro'
		| 'sr'
		| 'th'
		| 'vi'
		| 'az'
		| 'cs'
		| 'el'
		| 'es-419'
		| 'fi'
		| 'hr'
		| 'it'
		| 'km'
		| 'nl'
		| 'pt'
		| 'ru'
		| 'sv'
		| 'tr'
		| 'zh-CN'
		| 'bg'
		| 'da'
		| 'en'
		| 'et'
		| 'fr'
		| 'hu'
		| 'iw'
		| 'ko'
		| 'no'
		| 'pt-BR'
		| 'sk'
		| 'sl'
		| 'ta'
		| 'uk'
		| 'zh-TW'
		| 'bn'
		| null;
	absent?: boolean | null;
	phoneNumber?: string | null;
} & Record<string, unknown>;
type Out_BookingAttendeeOutput_2024_08_13 = {
	name?: string | null;
	email?: string | null;
	displayEmail?: string | null;
	timeZone?: string | null;
	language?:
		| 'ar'
		| 'ca'
		| 'de'
		| 'es'
		| 'eu'
		| 'he'
		| 'id'
		| 'ja'
		| 'lv'
		| 'pl'
		| 'ro'
		| 'sr'
		| 'th'
		| 'vi'
		| 'az'
		| 'cs'
		| 'el'
		| 'es-419'
		| 'fi'
		| 'hr'
		| 'it'
		| 'km'
		| 'nl'
		| 'pt'
		| 'ru'
		| 'sv'
		| 'tr'
		| 'zh-CN'
		| 'bg'
		| 'da'
		| 'en'
		| 'et'
		| 'fr'
		| 'hu'
		| 'iw'
		| 'ko'
		| 'no'
		| 'pt-BR'
		| 'sk'
		| 'sl'
		| 'ta'
		| 'uk'
		| 'zh-TW'
		| 'bn'
		| null;
	absent?: boolean | null;
	phoneNumber?: string | null;
	id?: number | null;
	bookingId?: number | null;
} & Record<string, unknown>;
type Out_BookingAttendeeWithId_2024_08_13 = {
	name?: string | null;
	email?: string | null;
	displayEmail?: string | null;
	timeZone?: string | null;
	language?:
		| 'ar'
		| 'ca'
		| 'de'
		| 'es'
		| 'eu'
		| 'he'
		| 'id'
		| 'ja'
		| 'lv'
		| 'pl'
		| 'ro'
		| 'sr'
		| 'th'
		| 'vi'
		| 'az'
		| 'cs'
		| 'el'
		| 'es-419'
		| 'fi'
		| 'hr'
		| 'it'
		| 'km'
		| 'nl'
		| 'pt'
		| 'ru'
		| 'sv'
		| 'tr'
		| 'zh-CN'
		| 'bg'
		| 'da'
		| 'en'
		| 'et'
		| 'fr'
		| 'hu'
		| 'iw'
		| 'ko'
		| 'no'
		| 'pt-BR'
		| 'sk'
		| 'sl'
		| 'ta'
		| 'uk'
		| 'zh-TW'
		| 'bn'
		| null;
	absent?: boolean | null;
	phoneNumber?: string | null;
	id?: number | null;
} & Record<string, unknown>;
type Out_BookingFieldShowWhenOutput_2026_06_12 = {
	fieldSlug?: string | null;
	anyOf?: Array<string | null> | null;
} & Record<string, unknown>;
type Out_BookingFieldsOutputData_2026_06_12 = {
	bookingFields?: Array<
		| (
				| Out_SystemFullNameFieldOutput_2026_06_12
				| Out_SystemSplitNameFieldOutput_2026_06_12
		  )
		| Out_SystemEmailFieldOutput_2026_06_12
		| Out_SystemLocationFieldOutput_2026_06_12
		| Out_SystemTitleFieldOutput_2026_06_12
		| Out_SystemNotesFieldOutput_2026_06_12
		| Out_SystemGuestsFieldOutput_2026_06_12
		| Out_SystemRescheduleReasonFieldOutput_2026_06_12
		| Out_SystemAttendeePhoneFieldOutput_2026_06_12
		| Out_SystemSmsReminderFieldOutput_2026_06_12
		| Out_SystemAiAgentPhoneFieldOutput_2026_06_12
		| (
				| Out_CustomEmailFieldOutput_2026_06_12
				| Out_CustomPhoneFieldOutput_2026_06_12
				| Out_CustomAddressFieldOutput_2026_06_12
				| Out_CustomShortTextFieldOutput_2026_06_12
				| Out_CustomNumberFieldOutput_2026_06_12
				| Out_CustomLongTextFieldOutput_2026_06_12
				| Out_CustomSelectFieldOutput_2026_06_12
				| Out_CustomMultiSelectFieldOutput_2026_06_12
				| Out_CustomMultiEmailFieldOutput_2026_06_12
				| Out_CustomCheckboxGroupFieldOutput_2026_06_12
				| Out_CustomRadioGroupFieldOutput_2026_06_12
				| Out_CustomCheckboxFieldOutput_2026_06_12
				| Out_CustomUrlFieldOutput_2026_06_12
		  )
		| Out_UnknownBookingFieldOutput_2026_06_12
		| null
	> | null;
} & Record<string, unknown>;
type Out_BookingFieldsOutput_2026_06_12 = {
	status?: 'success' | 'error' | null;
	data?: Out_BookingFieldsOutputData_2026_06_12 | null;
} & Record<string, unknown>;
type Out_BookingHost = {
	id?: number | null;
	uuid?: string | null;
	name?: string | null;
	email?: string | null;
	displayEmail?: string | null;
	username?: string | null;
	timeZone?: string | null;
} & Record<string, unknown>;
type Out_BookingInsightsAverageDurationDto = {
	Date?: string | null;
	formattedDateFull?: string | null;
	isToday?: boolean | null;
	Average?: number | null;
} & Record<string, unknown>;
type Out_BookingInsightsEventTrendDto = {
	formattedDateFull?: string | null;
	isToday?: boolean | null;
	Month?: string | null;
	Created?: number | null;
	Completed?: number | null;
	Rescheduled?: number | null;
	Cancelled?: number | null;
	'No-Show (Host)'?: number | null;
	'No-Show (Guest)'?: number | null;
} & Record<string, unknown>;
type Out_BookingInsightsKpiStatsDataOutput = {
	empty?: boolean | null;
	created?: Out_BookingInsightsMetricOutput | null;
	scheduled?: Out_BookingInsightsMetricOutput | null;
	completed?: Out_BookingInsightsMetricOutput | null;
	rescheduled?: Out_BookingInsightsMetricOutput | null;
	cancelled?: Out_BookingInsightsMetricOutput | null;
	no_show?: Out_BookingInsightsMetricOutput | null;
	no_show_guest?: Out_BookingInsightsMetricOutput | null;
	rating?: Out_BookingInsightsMetricOutput | null;
	csat?: Out_BookingInsightsMetricOutput | null;
	previousRange?: Out_BookingInsightsPreviousRangeOutput | null;
} & Record<string, unknown>;
type Out_BookingInsightsMemberStatDto = {
	userId?: number | null;
	user?: Out_BookingInsightsMemberUserDto | null;
	emailMd5?: string | null;
	count?: number | null;
} & Record<string, unknown>;
type Out_BookingInsightsMemberStatsDataOutput = {
	mostBookings?: Array<Out_BookingInsightsMemberStatDto | null> | null;
	leastBookings?: Array<Out_BookingInsightsMemberStatDto | null> | null;
	mostCancelled?: Array<Out_BookingInsightsMemberStatDto | null> | null;
	mostCompleted?: Array<Out_BookingInsightsMemberStatDto | null> | null;
	leastCompleted?: Array<Out_BookingInsightsMemberStatDto | null> | null;
	mostNoShow?: Array<Out_BookingInsightsMemberStatDto | null> | null;
	highestRatings?: Array<Out_BookingInsightsMemberStatDto | null> | null;
	lowestRatings?: Array<Out_BookingInsightsMemberStatDto | null> | null;
} & Record<string, unknown>;
type Out_BookingInsightsMemberUserDto = {
	id?: number | null;
	username?: string | null;
	name?: string | null;
	email?: string | null;
	avatarUrl?: string | null;
} & Record<string, unknown>;
type Out_BookingInsightsMetricOutput = {
	count?: number | null;
	deltaPrevious?: number | null;
} & Record<string, unknown>;
type Out_BookingInsightsPreviousRangeOutput = {
	startDate?: string | null;
	endDate?: string | null;
} & Record<string, unknown>;
type Out_BookingLimitPeriodUsageOutput = {
	limit?: number | null;
	used?: number | null;
	remaining?: number | null;
	periodStart?: string | null;
	periodEnd?: string | null;
} & Record<string, unknown>;
type Out_BookingLimitPeriodsUsageOutput = {
	perDay?: Out_BookingLimitPeriodUsageOutput | null;
	perWeek?: Out_BookingLimitPeriodUsageOutput | null;
	perMonth?: Out_BookingLimitPeriodUsageOutput | null;
	perYear?: Out_BookingLimitPeriodUsageOutput | null;
} & Record<string, unknown>;
type Out_BookingLimitPoolCandidateOutput = {
	id?: string | null;
	title?: string | null;
	poolId?: string | null;
} & Record<string, unknown>;
type Out_BookingLimitPoolEventTypeOutput = {
	id?: string | null;
	title?: string | null;
} & Record<string, unknown>;
type Out_BookingLimitPoolHostOutput = {
	userId?: string | null;
	hostLimit?: Out_BookingLimitsOutput | null;
	effectiveLimit?: Out_BookingLimitsOutput | null;
} & Record<string, unknown>;
type Out_BookingLimitPoolHostResponseOutput = {
	status?: 'success' | null;
	data?: Out_BookingLimitPoolHostOutput | null;
} & Record<string, unknown>;
type Out_BookingLimitPoolHostsData = {
	hosts?: Array<Out_BookingLimitPoolHostOutput | null> | null;
	nextCursor?: string | null;
} & Record<string, unknown>;
type Out_BookingLimitPoolHostsOutput = {
	status?: 'success' | null;
	data?: Out_BookingLimitPoolHostsData | null;
} & Record<string, unknown>;
type Out_BookingLimitPoolOutput = {
	perDay?: number | null;
	perWeek?: number | null;
	perMonth?: number | null;
	perYear?: number | null;
	id?: string | null;
	teamId?: number | null;
	name?: string | null;
	mode?: 'SHARED' | 'PER_EVENT' | null;
	archived?: boolean | null;
	eventTypes?: Array<Out_BookingLimitPoolEventTypeOutput | null> | null;
} & Record<string, unknown>;
type Out_BookingLimitPoolResponseOutput = {
	status?: 'success' | null;
	data?: Out_BookingLimitPoolOutput | null;
} & Record<string, unknown>;
type Out_BookingLimitPoolsData = {
	pools?: Array<Out_BookingLimitPoolOutput | null> | null;
	eventTypes?: Array<Out_BookingLimitPoolCandidateOutput | null> | null;
} & Record<string, unknown>;
type Out_BookingLimitPoolsOutput = {
	status?: 'success' | null;
	data?: Out_BookingLimitPoolsData | null;
} & Record<string, unknown>;
type Out_BookingLimitsOutput = {
	perDay?: number | null;
	perWeek?: number | null;
	perMonth?: number | null;
	perYear?: number | null;
} & Record<string, unknown>;
type Out_BookingLimitsUsageDataOutput = {
	date?: string | null;
	eventType?: Out_EventTypeBookingLimitsUsageOutput | null;
	users?: Array<Out_UserBookingLimitsUsageOutput | null> | null;
	total?: number | null;
} & Record<string, unknown>;
type Out_BookingOutput_2024_08_13 = {
	id?: number | null;
	uid?: string | null;
	title?: string | null;
	description?: string | null;
	hosts?: Array<Out_BookingHost | null> | null;
	status?:
		| 'cancelled'
		| 'accepted'
		| 'rejected'
		| 'pending'
		| 'awaiting_host'
		| null;
	cancellationReason?: string | null;
	cancelledByEmail?: string | null;
	reschedulingReason?: string | null;
	rescheduledByEmail?: string | null;
	rescheduledFromUid?: string | null;
	rescheduledToUid?: string | null;
	start?: string | null;
	end?: string | null;
	duration?: number | null;
	eventTypeId?: number | null;
	eventType?: Out_EventType | null;
	eventUuid?: string | null;
	meetingUrl?: string | null;
	location?: string | null;
	absentHost?: boolean | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	metadata?: Record<string, string> | null;
	rating?: number | null;
	icsUid?: string | null;
	attendees?: Array<Out_BookingAttendee | null> | null;
	guests?: Array<string | null> | null;
	bookingFieldsResponses?: Record<string, unknown> | null;
} & Record<string, unknown>;
type Out_BookingReference = {
	type?: string | null;
	eventUid?: string | null;
	destinationCalendarId?: string | null;
	id?: number | null;
} & Record<string, unknown>;
type Out_BookingReferencesOutput_2024_08_13 = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_BookingReference | null> | null;
} & Record<string, unknown>;
type Out_BusinessDaysWindow_2024_06_14 = {
	type?: 'businessDays' | null;
	value?: number | null;
	rolling?: boolean | null;
	disabled?: boolean | null;
} & Record<string, unknown>;
type Out_BusyTimesOutput = {
	start?: string | null;
	end?: string | null;
	source?: string | null;
} & Record<string, unknown>;
type Out_CalMeetingParticipant = {
	userId?: string | null;
	userName?: string | null;
	joinTime?: number | null;
	duration?: number | null;
} & Record<string, unknown>;
type Out_CalMeetingSession = {
	id?: string | null;
	room?: string | null;
	startTime?: number | null;
	duration?: number | null;
	ongoing?: boolean | null;
	maxParticipants?: number | null;
	participants?: Array<Out_CalMeetingParticipant | null> | null;
} & Record<string, unknown>;
type Out_CalUserContactOutput = {
	type?: 'calUser' | null;
	id?: string | null;
	name?: string | null;
	email?: string | null;
	tags?: Array<Out_ContactTagOutput | null> | null;
	username?: string | null;
	bookingUrl?: string | null;
	groupBooking?: 'eligible' | 'outsideOrganization' | 'unavailable' | null;
} & Record<string, unknown>;
type Out_CalVideoSettings = {
	disableRecordingForOrganizer?: boolean | null;
	disableRecordingForGuests?: boolean | null;
	redirectUrlOnExit?: string | null;
	enableAutomaticRecordingForOrganizer?: boolean | null;
	enableAutomaticTranscription?: boolean | null;
	disableTranscriptionForGuests?: boolean | null;
	disableTranscriptionForOrganizer?: boolean | null;
	hideTranscriptionForGuests?: boolean | null;
	hideTranscriptionForOrganizer?: boolean | null;
	sendTranscriptionEmails?: boolean | null;
	disableAttendeeRecordingDownloadEmail?: boolean | null;
	transcriptionLanguage?:
		| (
				| 'multi'
				| 'ar'
				| 'bg'
				| 'ca'
				| 'zh-HK'
				| 'hr'
				| 'cs'
				| 'da'
				| 'nl'
				| 'nl-BE'
				| 'fi'
				| 'fr'
				| 'fr-CA'
				| 'de'
				| 'de-CH'
				| 'el'
				| 'he'
				| 'hi'
				| 'hu'
				| 'id'
				| 'it'
				| 'ja'
				| 'ko'
				| 'lv'
				| 'lt'
				| 'ms'
				| 'no'
				| 'pl'
				| 'pt'
				| 'pt-BR'
				| 'ro'
				| 'ru'
				| 'sr'
				| 'sk'
				| 'sl'
				| 'es'
				| 'es-419'
				| 'sv'
				| 'th'
				| 'tr'
				| 'uk'
				| 'vi'
		  )
		| null;
} & Record<string, unknown>;
type Out_Calendar = {
	externalId?: string | null;
	integration?: string | null;
	name?: string | null;
	primary?: boolean | null;
	readOnly?: boolean | null;
	email?: string | null;
	isSelected?: boolean | null;
	credentialId?: number | null;
	delegationCredentialId?: string | null;
} & Record<string, unknown>;
type Out_CalendarDaysWindow_2024_06_14 = {
	type?: 'calendarDays' | null;
	value?: number | null;
	rolling?: boolean | null;
	disabled?: boolean | null;
} & Record<string, unknown>;
type Out_CalendarEventAttendee = {
	email?: string | null;
	name?: string | null;
	responseStatus?: Out_CalendarEventResponseStatus | null;
	self?: boolean | null;
	optional?: boolean | null;
	host?: boolean | null;
} & Record<string, unknown>;
type Out_CalendarEventHost = {
	email?: string | null;
	name?: string | null;
	responseStatus?: Out_CalendarEventResponseStatus | null;
} & Record<string, unknown>;
type Out_CalendarEventMoreLocation = {
	type?: 'more' | null;
	url?: string | null;
	label?: string | null;
} & Record<string, unknown>;
type Out_CalendarEventPhoneLocation = {
	type?: 'phone' | null;
	url?: string | null;
	label?: string | null;
	pin?: string | null;
	password?: string | null;
	accessCode?: string | null;
	regionCode?: string | null;
} & Record<string, unknown>;
type Out_CalendarEventResponseStatus =
	| 'accepted'
	| 'pending'
	| 'declined'
	| 'needsAction';
type Out_CalendarEventSipLocation = {
	type?: 'sip' | null;
	url?: string | null;
	label?: string | null;
	pin?: string | null;
	password?: string | null;
} & Record<string, unknown>;
type Out_CalendarEventStatus =
	| 'accepted'
	| 'pending'
	| 'declined'
	| 'cancelled';
type Out_CalendarEventVideoLocation = {
	type?: 'video' | null;
	url?: string | null;
	label?: string | null;
	password?: string | null;
	meetingCode?: string | null;
	accessCode?: string | null;
} & Record<string, unknown>;
type Out_CalendarLink = {
	label?: string | null;
	link?: string | null;
} & Record<string, unknown>;
type Out_CalendarLinksOutput_2024_08_13 = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_CalendarLink | null> | null;
} & Record<string, unknown>;
type Out_CalendarSource = 'google' | 'office365' | 'apple';
type Out_CallDiscoverBusinessClosedOutput = {
	nextCallAt?: string | null;
	timeZone?: string | null;
	hoursAssumed?: boolean | null;
} & Record<string, unknown>;
type Out_CallDiscoverBusinessData = {
	placed?: boolean | null;
	callId?: string | null;
	callUrl?: string | null;
	reason?: string | null;
	signInRequired?: true | null;
	paymentRequired?: true | null;
	planUrl?: string | null;
	businessClosed?: Out_CallDiscoverBusinessClosedOutput | null;
} & Record<string, unknown>;
type Out_CallDiscoverBusinessOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_CallDiscoverBusinessData | null;
} & Record<string, unknown>;
type Out_CancelBookingOutput_2024_08_13 = {
	status?: 'success' | 'error' | null;
	data?:
		| Out_BookingOutput_2024_08_13
		| Out_RecurringBookingOutput_2024_08_13
		| Array<Out_RecurringBookingOutput_2024_08_13 | null>
		| Out_GetSeatedBookingOutput_2024_08_13
		| Out_GetRecurringSeatedBookingOutput_2024_08_13
		| Array<Out_GetRecurringSeatedBookingOutput_2024_08_13 | null>
		| null;
} & Record<string, unknown>;
type Out_CancelMessageOutputDto = {
	id?: string | null;
	status?: 'CANCELLED' | null;
} & Record<string, unknown>;
type Out_CancelMessageOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_CancelMessageOutputDto | null;
} & Record<string, unknown>;
type Out_ChatPushLinkIntentOutputDto = {
	token?: string | null;
	expiresAt?: string | null;
} & Record<string, unknown>;
type Out_ChatPushLinkIntentResponseDto = {
	status?: 'success' | null;
	data?: Out_ChatPushLinkIntentOutputDto | null;
} & Record<string, unknown>;
type Out_CheckInOutcomeOutputDto = {
	kind?: 'checked_in' | 'already_checked_in' | 'not_confirmed' | null;
	registration?: Out_RegistrationOutputDto | null;
	checkedInAt?: string | null;
	status?:
		| 'PENDING_APPROVAL'
		| 'WAITLISTED'
		| 'PENDING_PAYMENT'
		| 'PENDING_CONFIRMATION'
		| 'OFFER_EXPIRED'
		| 'CONFIRMED'
		| 'DECLINED'
		| 'CANCELLED'
		| 'RESERVED'
		| null;
} & Record<string, unknown>;
type Out_CheckInOutcomeOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_CheckInOutcomeOutputDto | null;
} & Record<string, unknown>;
type Out_CoHostOutputDto = {
	id?: string | null;
	email?: string | null;
	status?: 'PENDING' | 'ACCEPTED' | 'DECLINED' | null;
	name?: string | null;
	avatarUrl?: string | null;
} & Record<string, unknown>;
type Out_CoHostsActionOutputResponseDto = {
	status?: 'success' | 'error' | null;
} & Record<string, unknown>;
type Out_CoHostsOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_CoHostOutputDto | null> | null;
} & Record<string, unknown>;
type Out_ConferencingAppOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_ConferencingAppsOutputDto | null;
} & Record<string, unknown>;
type Out_ConferencingAppsOutputDto = {
	id?: number | null;
	type?: string | null;
	userId?: number | null;
	invalid?: boolean | null;
} & Record<string, unknown>;
type Out_ConferencingAppsOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_ConferencingAppsOutputDto | null> | null;
} & Record<string, unknown>;
type Out_ConferencingAppsWithDefaultOutputDto = {
	id?: number | null;
	type?: string | null;
	userId?: number | null;
	invalid?: boolean | null;
	appSlug?: string | null;
	isDefault?: boolean | null;
} & Record<string, unknown>;
type Out_ConferencingAppsWithDefaultOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_ConferencingAppsWithDefaultOutputDto | null> | null;
} & Record<string, unknown>;
type Out_ConfirmBookingSeatsData_2024_08_13 = {
	confirmedSeatUids?: Array<string | null> | null;
} & Record<string, unknown>;
type Out_ConfirmBookingSeatsOutput_2024_08_13 = {
	status?: 'success' | 'error' | null;
	data?: Out_ConfirmBookingSeatsData_2024_08_13 | null;
} & Record<string, unknown>;
type Out_ConnectedCalendar = {
	integration?: Out_Integration | null;
	credentialId?: number | null;
	delegationCredentialId?: string | null;
	primary?: Out_Primary | null;
	calendars?: Array<Out_Calendar | null> | null;
} & Record<string, unknown>;
type Out_ConnectedCalendarsData = {
	connectedCalendars?: Array<Out_ConnectedCalendar | null> | null;
	destinationCalendar?: Out_DestinationCalendar | null;
} & Record<string, unknown>;
type Out_ConnectedCalendarsOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_ConnectedCalendarsData | null;
} & Record<string, unknown>;
type Out_ContactHistoryMeetingOutput = {
	bookingUid?: string | null;
	title?: string | null;
	startTime?: string | null;
	endTime?: string | null;
	state?: 'upcoming' | 'met' | 'cancelled' | 'noShow' | null;
} & Record<string, unknown>;
type Out_ContactHistoryOutput = {
	contactId?: string | null;
	summary?: Out_ContactHistorySummaryOutput | null;
	meetings?: Array<Out_ContactHistoryMeetingOutput | null> | null;
} & Record<string, unknown>;
type Out_ContactHistorySummaryOutput = {
	meetingCount?: number | null;
	lastMetAt?: string | null;
	usualGapDays?: number | null;
	coveredSince?: string | null;
} & Record<string, unknown>;
type Out_ContactNoteOutput = {
	note?: string | null;
} & Record<string, unknown>;
type Out_ContactSuggestionOutput = {
	email?: string | null;
	name?: string | null;
	meetingCount?: number | null;
	lastMetAt?: string | null;
	fromDiscover?: boolean | null;
} & Record<string, unknown>;
type Out_ContactTagChangeOutput = {
	contactId?: string | null;
	tagId?: string | null;
} & Record<string, unknown>;
type Out_ContactTagChangeOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_ContactTagChangeOutput | null;
} & Record<string, unknown>;
type Out_ContactTagOutput = {
	id?: string | null;
	name?: string | null;
} & Record<string, unknown>;
type Out_ContactTagWithCountOutput = {
	id?: string | null;
	name?: string | null;
	contactCount?: number | null;
} & Record<string, unknown>;
type Out_ContactsCursorPaginationMetaDto = {
	nextCursor?: string | null;
	hasMore?: boolean | null;
} & Record<string, unknown>;
type Out_CreateAttributeOptionOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_OptionOutput | null;
} & Record<string, unknown>;
type Out_CreateBookingOutput_2024_08_13 = {
	status?: 'success' | 'error' | null;
	data?:
		| Out_BookingOutput_2024_08_13
		| Out_InstantBookingOutput_2024_08_13
		| Array<Out_RecurringBookingOutput_2024_08_13 | null>
		| Out_CreateSeatedBookingOutput_2024_08_13
		| Array<Out_CreateRecurringSeatedBookingOutput_2024_08_13 | null>
		| null;
} & Record<string, unknown>;
type Out_CreateContactOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_CreatedContactOutput | null;
} & Record<string, unknown>;
type Out_CreateContactTagOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_ContactTagOutput | null;
} & Record<string, unknown>;
type Out_CreateDelegationCredentialOutput = {
	status?: 'success' | 'error' | null;
	data?:
		| Out_GoogleDelegationCredentialOutput
		| Out_MicrosoftDelegationCredentialOutput
		| null;
} & Record<string, unknown>;
type Out_CreateDiscoverBookingJobData = {
	created?: boolean | null;
	jobId?: string | null;
	jobUrl?: string | null;
	reason?: string | null;
	signInRequired?: true | null;
	paymentRequired?: true | null;
	planUrl?: string | null;
} & Record<string, unknown>;
type Out_CreateDiscoverBookingJobOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_CreateDiscoverBookingJobData | null;
} & Record<string, unknown>;
type Out_CreateEventTypeOutput_2026_06_12 = {
	status?: 'success' | 'error' | null;
	data?: Out_EventTypeOutput_2026_06_12 | null;
} & Record<string, unknown>;
type Out_CreateIcsFeedOutput = {
	id?: number | null;
	type?: string | null;
	userId?: number | null;
	teamId?: number | null;
	appId?: string | null;
	invalid?: boolean | null;
} & Record<string, unknown>;
type Out_CreateIcsFeedOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_CreateIcsFeedOutput | null;
} & Record<string, unknown>;
type Out_CreateInviteOutputDto = {
	status?: 'success' | 'error' | null;
	data?: Out_InviteDataDto | null;
} & Record<string, unknown>;
type Out_CreateOrgMembershipOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_OrganizationMembershipOutput | null;
} & Record<string, unknown>;
type Out_CreateOrgRoleOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_OrgRoleOutput | null;
} & Record<string, unknown>;
type Out_CreateOrganizationAttributesOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_Attribute | null;
} & Record<string, unknown>;
type Out_CreateOrganizationUserData = {
	id?: number | null;
	uuid?: string | null;
	username?: string | null;
	name?: string | null;
	email?: string | null;
	emailVerified?: string | null;
	bio?: string | null;
	avatarUrl?: string | null;
	timeZone?: string | null;
	weekStart?: string | null;
	appTheme?: string | null;
	theme?: string | null;
	defaultScheduleId?: number | null;
	locale?: string | null;
	timeFormat?: number | null;
	hideBranding?: boolean | null;
	brandColor?: string | null;
	darkBrandColor?: string | null;
	allowDynamicBooking?: boolean | null;
	createdDate?: string | null;
	verified?: boolean | null;
	invitedTo?: number | null;
	metadata?: Record<string, unknown> | null;
	profile?: Out_ProfileOutput | null;
	membership?: Out_OrganizationUserMembershipOutput | null;
} & Record<string, unknown>;
type Out_CreateOrganizationUserOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_CreateOrganizationUserData | null;
} & Record<string, unknown>;
type Out_CreatePhoneCallOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_Data | null;
} & Record<string, unknown>;
type Out_CreatePrivateLinkOutput = {
	status?: string | null;
	data?:
		| Out_TimeBasedPrivateLinkOutput
		| Out_UsageBasedPrivateLinkOutput
		| null;
} & Record<string, unknown>;
type Out_CreateRecurringSeatedBookingOutput_2024_08_13 = {
	id?: number | null;
	uid?: string | null;
	title?: string | null;
	description?: string | null;
	hosts?: Array<Out_BookingHost | null> | null;
	status?:
		| 'cancelled'
		| 'accepted'
		| 'rejected'
		| 'pending'
		| 'awaiting_host'
		| null;
	cancellationReason?: string | null;
	cancelledByEmail?: string | null;
	reschedulingReason?: string | null;
	rescheduledByEmail?: string | null;
	rescheduledFromUid?: string | null;
	rescheduledToUid?: string | null;
	start?: string | null;
	end?: string | null;
	duration?: number | null;
	eventTypeId?: number | null;
	eventType?: Out_EventType | null;
	eventUuid?: string | null;
	meetingUrl?: string | null;
	location?: string | null;
	absentHost?: boolean | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	metadata?: Record<string, string> | null;
	rating?: number | null;
	icsUid?: string | null;
	seatUid?: string | null;
	attendees?: Array<Out_SeatedAttendee | null> | null;
	recurringBookingUid?: string | null;
} & Record<string, unknown>;
type Out_CreateRoutingFormResponseOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_CreateRoutingFormResponseOutputData | null;
} & Record<string, unknown>;
type Out_CreateRoutingFormResponseOutputData = {
	eventTypeId?: number | null;
	routing?: Out_Routing | null;
	routingCustomMessage?: string | null;
	routingExternalRedirectUrl?: string | null;
	slots?: Out_SlotsOutput_2024_09_04 | Out_RangeSlotsOutput_2024_09_04 | null;
} & Record<string, unknown>;
type Out_CreateScheduleOutput_2024_06_11 = {
	status?: 'success' | 'error' | null;
	data?: Out_ScheduleOutput_2024_06_11 | null;
} & Record<string, unknown>;
type Out_CreateSeatedBookingOutput_2024_08_13 = {
	id?: number | null;
	uid?: string | null;
	title?: string | null;
	description?: string | null;
	hosts?: Array<Out_BookingHost | null> | null;
	status?:
		| 'cancelled'
		| 'accepted'
		| 'rejected'
		| 'pending'
		| 'awaiting_host'
		| null;
	cancellationReason?: string | null;
	cancelledByEmail?: string | null;
	reschedulingReason?: string | null;
	rescheduledByEmail?: string | null;
	rescheduledFromUid?: string | null;
	rescheduledToUid?: string | null;
	start?: string | null;
	end?: string | null;
	duration?: number | null;
	eventTypeId?: number | null;
	eventType?: Out_EventType | null;
	eventUuid?: string | null;
	meetingUrl?: string | null;
	location?: string | null;
	absentHost?: boolean | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	metadata?: Record<string, string> | null;
	rating?: number | null;
	icsUid?: string | null;
	seatUid?: string | null;
	attendees?: Array<Out_SeatedAttendee | null> | null;
} & Record<string, unknown>;
type Out_CreateTeamEventTypeOutput_2026_06_12 = {
	status?: 'success' | 'error' | null;
	data?:
		| Out_TeamEventTypeOutput_2026_06_12
		| Array<Out_TeamEventTypeOutput_2026_06_12 | null>
		| null;
} & Record<string, unknown>;
type Out_CreateTeamMembershipOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_TeamMembershipOutput | null;
} & Record<string, unknown>;
type Out_CreateTeamRoleOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_TeamRoleOutput | null;
} & Record<string, unknown>;
type Out_CreatedContactOutput = {
	email?: string | null;
} & Record<string, unknown>;
type Out_CrmAppSettingsOutput_2026_06_12 = {
	enabled?: boolean | null;
	ignoreGuests?: boolean | null;
	skipContactCreation?: boolean | null;
} & Record<string, unknown>;
type Out_CrmSettingsOutput_2026_06_12 = {
	hubspot?: Out_CrmAppSettingsOutput_2026_06_12 | null;
	salesforce?: Out_CrmAppSettingsOutput_2026_06_12 | null;
} & Record<string, unknown>;
type Out_CrmSyncErrorOutput_2024_06_14 = {
	id?: string | null;
	credentialId?: number | null;
	eventTypeId?: number | null;
	appSlug?: string | null;
	timestamp?: string | null;
	errorCode?: string | null;
	errorMessage?: string | null;
	rawMessage?: string | null;
	droppedFields?: Array<string | null> | null;
	eventCreated?: boolean | null;
	bookingUid?: string | null;
	dismissedAt?: string | null;
} & Record<string, unknown>;
type Out_CrmSyncErrorsPaginationOutput_2024_06_14 = {
	nextCursor?: string | null;
	hasMore?: boolean | null;
} & Record<string, unknown>;
type Out_CursorPaginationMeta_2026_05_01 = {
	nextCursor?: string | null;
	hasMore?: boolean | null;
} & Record<string, unknown>;
type Out_CustomAddressFieldOutput_2026_06_12 = {
	field?: string | null;
	slug?: string | null;
	label?: string | null;
	required?: boolean | null;
	hidden?: boolean | null;
	placeholder?: string | null;
	disableOnPrefill?: boolean | null;
	showWhen?: Out_BookingFieldShowWhenOutput_2026_06_12 | null;
	type?: 'address' | null;
} & Record<string, unknown>;
type Out_CustomCheckboxFieldOutput_2026_06_12 = {
	field?: string | null;
	slug?: string | null;
	label?: string | null;
	required?: boolean | null;
	hidden?: boolean | null;
	placeholder?: string | null;
	disableOnPrefill?: boolean | null;
	showWhen?: Out_BookingFieldShowWhenOutput_2026_06_12 | null;
	type?: 'checkbox' | null;
} & Record<string, unknown>;
type Out_CustomCheckboxGroupFieldOutput_2026_06_12 = {
	field?: string | null;
	slug?: string | null;
	label?: string | null;
	required?: boolean | null;
	hidden?: boolean | null;
	placeholder?: string | null;
	disableOnPrefill?: boolean | null;
	showWhen?: Out_BookingFieldShowWhenOutput_2026_06_12 | null;
	options?: Array<string | null> | null;
	type?: 'checkboxGroup' | null;
} & Record<string, unknown>;
type Out_CustomEmailFieldOutput_2026_06_12 = {
	field?: string | null;
	slug?: string | null;
	label?: string | null;
	required?: boolean | null;
	hidden?: boolean | null;
	placeholder?: string | null;
	disableOnPrefill?: boolean | null;
	showWhen?: Out_BookingFieldShowWhenOutput_2026_06_12 | null;
	type?: 'email' | null;
	excludeEmails?: Array<string | null> | null;
	requireEmails?: Array<string | null> | null;
} & Record<string, unknown>;
type Out_CustomLongTextFieldOutput_2026_06_12 = {
	field?: string | null;
	slug?: string | null;
	label?: string | null;
	required?: boolean | null;
	hidden?: boolean | null;
	placeholder?: string | null;
	disableOnPrefill?: boolean | null;
	showWhen?: Out_BookingFieldShowWhenOutput_2026_06_12 | null;
	type?: 'longText' | null;
	minLength?: number | null;
	maxLength?: number | null;
} & Record<string, unknown>;
type Out_CustomMultiEmailFieldOutput_2026_06_12 = {
	field?: string | null;
	slug?: string | null;
	label?: string | null;
	required?: boolean | null;
	hidden?: boolean | null;
	placeholder?: string | null;
	disableOnPrefill?: boolean | null;
	showWhen?: Out_BookingFieldShowWhenOutput_2026_06_12 | null;
	type?: 'multiEmail' | null;
} & Record<string, unknown>;
type Out_CustomMultiSelectFieldOutput_2026_06_12 = {
	field?: string | null;
	slug?: string | null;
	label?: string | null;
	required?: boolean | null;
	hidden?: boolean | null;
	placeholder?: string | null;
	disableOnPrefill?: boolean | null;
	showWhen?: Out_BookingFieldShowWhenOutput_2026_06_12 | null;
	options?: Array<string | null> | null;
	type?: 'multiSelect' | null;
} & Record<string, unknown>;
type Out_CustomNumberFieldOutput_2026_06_12 = {
	field?: string | null;
	slug?: string | null;
	label?: string | null;
	required?: boolean | null;
	hidden?: boolean | null;
	placeholder?: string | null;
	disableOnPrefill?: boolean | null;
	showWhen?: Out_BookingFieldShowWhenOutput_2026_06_12 | null;
	type?: 'number' | null;
} & Record<string, unknown>;
type Out_CustomPhoneFieldOutput_2026_06_12 = {
	field?: string | null;
	slug?: string | null;
	label?: string | null;
	required?: boolean | null;
	hidden?: boolean | null;
	placeholder?: string | null;
	disableOnPrefill?: boolean | null;
	showWhen?: Out_BookingFieldShowWhenOutput_2026_06_12 | null;
	type?: 'phone' | null;
} & Record<string, unknown>;
type Out_CustomRadioGroupFieldOutput_2026_06_12 = {
	field?: string | null;
	slug?: string | null;
	label?: string | null;
	required?: boolean | null;
	hidden?: boolean | null;
	placeholder?: string | null;
	disableOnPrefill?: boolean | null;
	showWhen?: Out_BookingFieldShowWhenOutput_2026_06_12 | null;
	options?: Array<string | null> | null;
	type?: 'radioGroup' | null;
} & Record<string, unknown>;
type Out_CustomSelectFieldOutput_2026_06_12 = {
	field?: string | null;
	slug?: string | null;
	label?: string | null;
	required?: boolean | null;
	hidden?: boolean | null;
	placeholder?: string | null;
	disableOnPrefill?: boolean | null;
	showWhen?: Out_BookingFieldShowWhenOutput_2026_06_12 | null;
	options?: Array<string | null> | null;
	type?: 'select' | null;
} & Record<string, unknown>;
type Out_CustomShortTextFieldOutput_2026_06_12 = {
	field?: string | null;
	slug?: string | null;
	label?: string | null;
	required?: boolean | null;
	hidden?: boolean | null;
	placeholder?: string | null;
	disableOnPrefill?: boolean | null;
	showWhen?: Out_BookingFieldShowWhenOutput_2026_06_12 | null;
	type?: 'shortText' | null;
} & Record<string, unknown>;
type Out_CustomUrlFieldOutput_2026_06_12 = {
	field?: string | null;
	slug?: string | null;
	label?: string | null;
	required?: boolean | null;
	hidden?: boolean | null;
	placeholder?: string | null;
	disableOnPrefill?: boolean | null;
	showWhen?: Out_BookingFieldShowWhenOutput_2026_06_12 | null;
	type?: 'url' | null;
} & Record<string, unknown>;
type Out_Data = {
	callId?: string | null;
	agentId?: string | null;
} & Record<string, unknown>;
type Out_DateAttribute = {
	id?: string | null;
	name?: string | null;
	type?: 'date' | null;
	option?: string | null;
	optionId?: string | null;
} & Record<string, unknown>;
type Out_DeclineBookingSeatsData_2024_08_13 = {
	declinedSeatUids?: Array<string | null> | null;
} & Record<string, unknown>;
type Out_DeclineBookingSeatsOutput_2024_08_13 = {
	status?: 'success' | 'error' | null;
	data?: Out_DeclineBookingSeatsData_2024_08_13 | null;
} & Record<string, unknown>;
type Out_DefaultConferencingAppsOutputDto = {
	appSlug?: string | null;
	appLink?: string | null;
} & Record<string, unknown>;
type Out_DelayWorkflowStepOutputDto = {
	id?: number | null;
	stepNumber?: number | null;
	action?: 'delay' | null;
	delay?: Out_WorkflowDelayDurationOutputDto | null;
	pathId?: string | null;
} & Record<string, unknown>;
type Out_DelegationCredentialVerificationOutput = {
	verified?: boolean | null;
	errorCode?: string | null;
	errorMessage?: string | null;
	impersonatedEmailMatchesDomain?: boolean | null;
} & Record<string, unknown>;
type Out_DelegationCredentialWithClientIdOutput = {
	id?: string | null;
	enabled?: boolean | null;
	domain?: string | null;
	organizationId?: number | null;
	workspacePlatform?: Out_WorkspacePlatformDto | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	serviceAccountClientId?: string | null;
} & Record<string, unknown>;
type Out_DeleteAttributeOptionOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_OptionOutput | null;
} & Record<string, unknown>;
type Out_DeleteData_2024_06_14 = {
	id?: number | null;
	lengthInMinutes?: number | null;
	title?: string | null;
	slug?: string | null;
} & Record<string, unknown>;
type Out_DeleteDelegationCredentialOutput = {
	status?: 'success' | 'error' | null;
	data?:
		| Out_GoogleDelegationCredentialOutput
		| Out_MicrosoftDelegationCredentialOutput
		| null;
} & Record<string, unknown>;
type Out_DeleteEventCoverImageOutputDto = {
	coverImageUrl?: string | null;
} & Record<string, unknown>;
type Out_DeleteEventCoverImageOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_DeleteEventCoverImageOutputDto | null;
} & Record<string, unknown>;
type Out_DeleteEventOutputDto = {
	uuid?: string | null;
} & Record<string, unknown>;
type Out_DeleteEventOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_DeleteEventOutputDto | null;
} & Record<string, unknown>;
type Out_DeleteEventTypeOutput_2024_06_14 = {
	status?: 'success' | 'error' | null;
	data?: Out_DeleteData_2024_06_14 | null;
} & Record<string, unknown>;
type Out_DeleteLinkData = {
	lengthInMinutes?: number | null;
	title?: string | null;
	uuid?: string | null;
	slug?: string | null;
} & Record<string, unknown>;
type Out_DeleteLinkOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_DeleteLinkData | null;
} & Record<string, unknown>;
type Out_DeleteManyWebhooksOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: string | null;
} & Record<string, unknown>;
type Out_DeleteOrgMembership = {
	status?: 'success' | 'error' | null;
	data?: Out_OrganizationMembershipOutput | null;
} & Record<string, unknown>;
type Out_DeleteOrgRoleOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_OrgRoleOutput | null;
} & Record<string, unknown>;
type Out_DeleteOrganizationAttributesOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_Attribute | null;
} & Record<string, unknown>;
type Out_DeletePrivateLinkOutput = {
	status?: string | null;
	data?:
		| ({
				linkId?: string | null;
				message?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_DeleteScheduleOutput_2024_06_11 = {
	status?: 'success' | 'error' | null;
} & Record<string, unknown>;
type Out_DeleteTeamEventTypeOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_DeletedTeamEventTypeData | null;
} & Record<string, unknown>;
type Out_DeleteTeamMembershipOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_TeamMembershipOutput | null;
} & Record<string, unknown>;
type Out_DeleteTeamRoleOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_TeamRoleOutput | null;
} & Record<string, unknown>;
type Out_DeletedCalendarCredentialsOutputDto = {
	id?: number | null;
	type?: string | null;
	userId?: number | null;
	teamId?: number | null;
	appId?: string | null;
	invalid?: boolean | null;
} & Record<string, unknown>;
type Out_DeletedCalendarCredentialsOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_DeletedCalendarCredentialsOutputDto | null;
} & Record<string, unknown>;
type Out_DeletedTeamEventTypeData = {
	id?: number | null;
	title?: string | null;
} & Record<string, unknown>;
type Out_DestinationCalendar = {
	id?: number | null;
	integration?: string | null;
	externalId?: string | null;
	primaryEmail?: string | null;
	userId?: number | null;
	eventTypeId?: number | null;
	credentialId?: number | null;
	delegationCredentialId?: string | null;
	name?: string | null;
	primary?: boolean | null;
	readOnly?: boolean | null;
	email?: string | null;
	integrationTitle?: string | null;
} & Record<string, unknown>;
type Out_DestinationCalendar_2024_06_14 = {
	integration?: string | null;
	externalId?: string | null;
} & Record<string, unknown>;
type Out_DestinationCalendarsOutputDto = {
	userId?: number | null;
	integration?: string | null;
	externalId?: string | null;
	credentialId?: number | null;
} & Record<string, unknown>;
type Out_DestinationCalendarsOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_DestinationCalendarsOutputDto | null;
} & Record<string, unknown>;
type Out_DiffFieldValue_2024_06_14 = {
	type?: 'diff' | null;
	previous?: string | null;
	next?: string | null;
} & Record<string, unknown>;
type Out_DisableCancellingOutput_2024_06_14 = {
	disabled?: boolean | null;
} & Record<string, unknown>;
type Out_DisableReschedulingOutput_2024_06_14 = {
	disabled?: boolean | null;
	minutesBefore?: number | null;
} & Record<string, unknown>;
type Out_Disabled_2024_06_14 = {
	disabled?: boolean | null;
} & Record<string, unknown>;
type Out_DisconnectConferencingAppOutputResponseDto = {
	status?: 'success' | 'error' | null;
} & Record<string, unknown>;
type Out_DiscoverFavoriteOutput = {
	listingId?: number | null;
	service?: string | null;
	provider?: string | null;
	priceInCents?: number | null;
	currency?: string | null;
	price?: string | null;
	newClientDiscountPercent?: number | null;
	rating?: number | null;
	reviewCount?: number | null;
	verified?: boolean | null;
	durationMinutes?: number | null;
	online?: boolean | null;
	city?: string | null;
	neighborhood?: string | null;
	timeZone?: string | null;
	category?: string | null;
	subcategory?: string | null;
	headline?: string | null;
	bookingUrl?: string | null;
} & Record<string, unknown>;
type Out_DiscoverListingOutput = {
	listingId?: number | null;
	service?: string | null;
	provider?: string | null;
	priceInCents?: number | null;
	currency?: string | null;
	price?: string | null;
	newClientDiscountPercent?: number | null;
	rating?: number | null;
	reviewCount?: number | null;
	verified?: boolean | null;
	durationMinutes?: number | null;
	online?: boolean | null;
	city?: string | null;
	neighborhood?: string | null;
	timeZone?: string | null;
	nextAvailableChecked?: boolean | null;
	nextAvailableSlot?: string | null;
} & Record<string, unknown>;
type Out_DiscoverListingSearchResultOutput = {
	listingId?: number | null;
	title?: string | null;
	description?: string | null;
	provider?: string | null;
	avatarUrl?: string | null;
	category?:
		| 'MEDICAL'
		| 'BARBERS'
		| 'COACHING'
		| 'CONSULTING'
		| 'LESSONS'
		| 'PETS'
		| 'SPORTS'
		| 'DANCE'
		| 'SOCIAL'
		| 'ONLINE_SERVICES'
		| 'SAAS'
		| 'HOME_SERVICES'
		| 'OTHER'
		| null;
	subcategory?: string | null;
	city?: string | null;
	neighborhood?: string | null;
	timeZone?: string | null;
	latitude?: number | null;
	longitude?: number | null;
	distanceMiles?: number | null;
	durationMinutes?: number | null;
	priceInCents?: number | null;
	currency?: string | null;
	price?: string | null;
	rating?: number | null;
	reviewCount?: number | null;
	openNow?: boolean | null;
	verified?: boolean | null;
	newClientDiscountPercent?: number | null;
	path?: string | null;
	pageUrl?: string | null;
	bookingUrl?: string | null;
	nextAvailableSlot?: string | null;
	nextAvailableSlotLocal?: string | null;
	nextAvailableSlotTimeZone?: string | null;
} & Record<string, unknown>;
type Out_DiscoverSearchBroadenedFromOutput = {
	subcategory?: string | null;
	query?: string | null;
} & Record<string, unknown>;
type Out_DiscoverWebBusinessOutput = {
	name?: string | null;
	url?: string | null;
	description?: string | null;
	appointmentEmails?: Array<string | null> | null;
	appointmentPhones?: Array<string | null> | null;
} & Record<string, unknown>;
type Out_DismissContactSuggestionOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_DismissedContactSuggestionOutput | null;
} & Record<string, unknown>;
type Out_DismissedContactSuggestionOutput = {
	email?: string | null;
} & Record<string, unknown>;
type Out_DuplicateTeamEventTypeDataOutput = {
	eventType?: Out_TeamEventTypeOutput_2026_06_12 | null;
	droppedHostUserIds?: Array<number | null> | null;
	droppedWorkflowIds?: Array<number | null> | null;
	destinationCalendarDropped?: boolean | null;
} & Record<string, unknown>;
type Out_DuplicateTeamEventTypeOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_DuplicateTeamEventTypeDataOutput | null;
} & Record<string, unknown>;
type Out_EditTeamRoutingFormFieldChangeOutput = {
	type?: 'add' | 'update' | 'remove' | null;
	fieldId?: string | null;
	description?: string | null;
} & Record<string, unknown>;
type Out_EditTeamRoutingFormFieldsDataOutput = {
	formId?: string | null;
	dryRun?: boolean | null;
	changes?: Array<Out_EditTeamRoutingFormFieldChangeOutput | null> | null;
	warnings?: Array<string | null> | null;
	before?: Array<Out_TeamRoutingFormQuestionOutput | null> | null;
	after?: Array<Out_TeamRoutingFormQuestionOutput | null> | null;
	updatedAt?: string | null;
} & Record<string, unknown>;
type Out_EditTeamRoutingFormFieldsOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_EditTeamRoutingFormFieldsDataOutput | null;
} & Record<string, unknown>;
type Out_EditTeamRoutingFormRouteChangeOutput = {
	type?:
		| 'add'
		| 'replace'
		| 'remove'
		| 'move'
		| 'setFallback'
		| 'addMissingFallback'
		| null;
	routeId?: string | null;
	description?: string | null;
} & Record<string, unknown>;
type Out_EditTeamRoutingFormRoutesDataOutput = {
	formId?: string | null;
	dryRun?: boolean | null;
	changes?: Array<Out_EditTeamRoutingFormRouteChangeOutput | null> | null;
	warnings?: Array<string | null> | null;
	before?: Array<Out_EditTeamRoutingFormRoutesRouteOutput | null> | null;
	after?: Array<Out_EditTeamRoutingFormRoutesRouteOutput | null> | null;
	updatedAt?: string | null;
} & Record<string, unknown>;
type Out_EditTeamRoutingFormRoutesOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_EditTeamRoutingFormRoutesDataOutput | null;
} & Record<string, unknown>;
type Out_EditTeamRoutingFormRoutesRouteOutput = {
	id?: string | null;
	name?: string | null;
	kind?: 'route' | 'router' | 'fallback' | null;
	action?: Out_TeamRoutingFormRouteActionOutput | null;
	conditions?: string | null;
	advancedRouting?: Array<string | null> | null;
} & Record<string, unknown>;
type Out_EmailSettings_2024_06_14 = {
	disableEmailsToAttendees?: boolean | null;
	disableEmailsToHosts?: boolean | null;
	disableProposalEmailsToHosts?: boolean | null;
} & Record<string, unknown>;
type Out_EventAddressLocationOutput = {
	id?: string | null;
	label?: string | null;
	price?: number | null;
	currency?: string | null;
	capacity?: number | null;
	type?: 'address' | null;
	address?: string | null;
} & Record<string, unknown>;
type Out_EventBackgroundOutput = {
	effect?:
		| 'aurora'
		| 'tide'
		| 'satin'
		| 'resonance'
		| 'veil'
		| 'facet'
		| 'lumen'
		| 'contour'
		| 'recess'
		| 'halftone'
		| 'strata'
		| null;
	colors?: Array<string | null> | null;
} & Record<string, unknown>;
type Out_EventBookingOutputDto = {
	type?: 'event' | null;
	registrationId?: string | null;
	name?: string | null;
	email?: string | null;
	phoneNumber?: string | null;
	status?:
		| 'PENDING_APPROVAL'
		| 'WAITLISTED'
		| 'PENDING_PAYMENT'
		| 'PENDING_CONFIRMATION'
		| 'OFFER_EXPIRED'
		| 'CONFIRMED'
		| 'DECLINED'
		| 'CANCELLED'
		| 'RESERVED'
		| null;
	rsvpResponse?: 'YES' | 'NO' | 'MAYBE' | null;
	responses?: Record<string, unknown> | null;
	locationId?: string | null;
	createdAt?: string | null;
	checkedInAt?: string | null;
	checkedInByUserId?: number | null;
	avatarUrl?: string | null;
	payment?: Out_EventBookingPaymentOutputDto | null;
	noShow?: boolean | null;
	decidedAt?: string | null;
} & Record<string, unknown>;
type Out_EventBookingPaymentOutputDto = {
	success?: boolean | null;
	refunded?: boolean | null;
	amount?: number | null;
	currency?: string | null;
} & Record<string, unknown>;
type Out_EventBookingsOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_EventBookingOutputDto | null> | null;
	pagination?: Out_EventsCursorPaginationMetaDto | null;
} & Record<string, unknown>;
type Out_EventCoordinatesOutput = {
	latitude?: number | null;
	longitude?: number | null;
} & Record<string, unknown>;
type Out_EventCoordinatesOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_EventCoordinatesOutput | null;
} & Record<string, unknown>;
type Out_EventCoverImageOutputDto = {
	coverImageUrl?: string | null;
	coverImageWidth?: number | null;
	coverImageHeight?: number | null;
} & Record<string, unknown>;
type Out_EventCoverImageOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_EventCoverImageOutputDto | null;
} & Record<string, unknown>;
type Out_EventHostOutput = {
	userId?: number | null;
	name?: string | null;
	username?: string | null;
	avatarUrl?: string | null;
} & Record<string, unknown>;
type Out_EventIntegrationLocationOutput = {
	id?: string | null;
	label?: string | null;
	price?: number | null;
	currency?: string | null;
	capacity?: number | null;
	type?: 'integration' | null;
	integration?: string | null;
	credentialId?: number | null;
} & Record<string, unknown>;
type Out_EventLineupOutput = {
	title?: string | null;
	people?: Array<Out_EventLineupPersonOutput | null> | null;
} & Record<string, unknown>;
type Out_EventLineupPersonLinkOutput = {
	url?: string | null;
} & Record<string, unknown>;
type Out_EventLineupPersonMediaOutput = {
	url?: string | null;
	label?: string | null;
} & Record<string, unknown>;
type Out_EventLineupPersonOutput = {
	name?: string | null;
	role?: string | null;
	avatarUrl?: string | null;
	links?: Array<Out_EventLineupPersonLinkOutput | null> | null;
	media?: Array<Out_EventLineupPersonMediaOutput | null> | null;
} & Record<string, unknown>;
type Out_EventLinkLocationOutput = {
	id?: string | null;
	label?: string | null;
	price?: number | null;
	currency?: string | null;
	capacity?: number | null;
	type?: 'link' | null;
	link?: string | null;
} & Record<string, unknown>;
type Out_EventLiveStreamOutput = {
	url?: string | null;
} & Record<string, unknown>;
type Out_EventLocationOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?:
		| Out_EventAddressLocationOutput
		| Out_EventLinkLocationOutput
		| Out_EventIntegrationLocationOutput
		| Out_EventOrganizersDefaultAppLocationOutput
		| null;
} & Record<string, unknown>;
type Out_EventLocationsOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Array<
		| Out_EventAddressLocationOutput
		| Out_EventLinkLocationOutput
		| Out_EventIntegrationLocationOutput
		| Out_EventOrganizersDefaultAppLocationOutput
		| Out_EventUnknownLocationOutput
		| null
	> | null;
} & Record<string, unknown>;
type Out_EventOrganizersDefaultAppLocationOutput = {
	id?: string | null;
	label?: string | null;
	price?: number | null;
	currency?: string | null;
	capacity?: number | null;
	type?: 'organizersDefaultApp' | null;
} & Record<string, unknown>;
type Out_EventOutputDto = {
	uuid?: string | null;
	slug?: string | null;
	title?: string | null;
	description?: string | null;
	startTime?: string | null;
	endTime?: string | null;
	checkInOpensAt?: string | null;
	checkInClosesAt?: string | null;
	timeZone?: string | null;
	visibility?: 'PUBLIC' | 'UNLISTED' | null;
	category?: 'meetup' | 'conference' | 'music' | 'sports' | null;
	hidden?: boolean | null;
	publishedAt?: string | null;
	cancelledAt?: string | null;
	status?: 'draft' | 'published' | 'cancelled' | null;
	kind?: 'single' | 'series' | null;
	sessionSummary?: Out_EventSessionSummaryOutput | null;
	askToConfirmHoursBefore?: 12 | 24 | 48 | 72 | 96 | null;
	locations?: Array<
		| Out_EventAddressLocationOutput
		| Out_EventLinkLocationOutput
		| Out_EventIntegrationLocationOutput
		| Out_EventOrganizersDefaultAppLocationOutput
		| Out_EventUnknownLocationOutput
		| null
	> | null;
	coverImageUrl?: string | null;
	requiresApproval?: boolean | null;
	paymentTimeoutMinutes?: number | null;
	registrationOpensAt?: string | null;
	registrationClosesAt?: string | null;
	waitlistEnabled?: boolean | null;
	showOrganizerEmail?: boolean | null;
	guestList?: 'hidden' | 'names' | 'count' | null;
	showPresentedBy?: boolean | null;
	confirmedCount?: number | null;
	liveStreams?: Array<Out_EventLiveStreamOutput | null> | null;
	theme?: ('light' | 'dark') | null;
	poster?: Out_EventPosterOutput | null;
	lineup?: Out_EventLineupOutput | null;
	schedule?: Array<Out_EventScheduleItemOutput | null> | null;
	background?: Out_EventBackgroundOutput | null;
	registrationFields?: Array<
		| (
				| Out_SystemFullNameFieldOutput_2026_06_12
				| Out_SystemSplitNameFieldOutput_2026_06_12
		  )
		| Out_SystemEmailFieldOutput_2026_06_12
		| Out_SystemLocationFieldOutput_2026_06_12
		| Out_SystemTitleFieldOutput_2026_06_12
		| Out_SystemNotesFieldOutput_2026_06_12
		| Out_SystemGuestsFieldOutput_2026_06_12
		| Out_SystemRescheduleReasonFieldOutput_2026_06_12
		| Out_SystemAttendeePhoneFieldOutput_2026_06_12
		| Out_SystemSmsReminderFieldOutput_2026_06_12
		| Out_SystemAiAgentPhoneFieldOutput_2026_06_12
		| (
				| Out_CustomEmailFieldOutput_2026_06_12
				| Out_CustomPhoneFieldOutput_2026_06_12
				| Out_CustomAddressFieldOutput_2026_06_12
				| Out_CustomShortTextFieldOutput_2026_06_12
				| Out_CustomNumberFieldOutput_2026_06_12
				| Out_CustomLongTextFieldOutput_2026_06_12
				| Out_CustomSelectFieldOutput_2026_06_12
				| Out_CustomMultiSelectFieldOutput_2026_06_12
				| Out_CustomMultiEmailFieldOutput_2026_06_12
				| Out_CustomCheckboxGroupFieldOutput_2026_06_12
				| Out_CustomRadioGroupFieldOutput_2026_06_12
				| Out_CustomCheckboxFieldOutput_2026_06_12
				| Out_CustomUrlFieldOutput_2026_06_12
		  )
		| Out_UnknownBookingFieldOutput_2026_06_12
		| null
	> | null;
	hosts?: Array<Out_EventHostOutput | null> | null;
	capacity?: number | null;
	price?: number | null;
	currency?: string | null;
	paymentsEnabled?: boolean | null;
	cancellationReason?: string | null;
	userId?: number | null;
	teamId?: number | null;
} & Record<string, unknown>;
type Out_EventOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_EventOutputDto | null;
} & Record<string, unknown>;
type Out_EventPersonAvatarOutputDto = {
	avatarUrl?: string | null;
} & Record<string, unknown>;
type Out_EventPersonAvatarOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_EventPersonAvatarOutputDto | null;
} & Record<string, unknown>;
type Out_EventPosterOutput = {
	layout?: 'date' | 'bauhaus' | 'rings' | 'waves' | 'halftone' | 'split' | null;
	palette?: Out_EventPosterPaletteOutput | null;
	headline?: string | null;
	seed?: number | null;
} & Record<string, unknown>;
type Out_EventPosterPaletteOutput = {
	background?: string | null;
	foreground?: string | null;
	accent?: string | null;
} & Record<string, unknown>;
type Out_EventScheduleItemOutput = {
	startTime?: string | null;
	endTime?: string | null;
	timeLabel?: string | null;
	content?: string | null;
	people?: Array<Out_EventSchedulePersonOutput | null> | null;
} & Record<string, unknown>;
type Out_EventSchedulePersonLinkOutput = {
	url?: string | null;
} & Record<string, unknown>;
type Out_EventSchedulePersonOutput = {
	name?: string | null;
	role?: string | null;
	avatarUrl?: string | null;
	links?: Array<Out_EventSchedulePersonLinkOutput | null> | null;
} & Record<string, unknown>;
type Out_EventSessionSummaryOutput = {
	sessionCount?: number | null;
	nextSession?: Out_EventSessionTimesOutput | null;
	lastSessionEndTime?: string | null;
} & Record<string, unknown>;
type Out_EventSessionTimesOutput = {
	startTime?: string | null;
	endTime?: string | null;
} & Record<string, unknown>;
type Out_EventType = {
	id?: number | null;
	slug?: string | null;
} & Record<string, unknown>;
type Out_EventTypeBookingLimitsUsageOutput = {
	perDay?: Out_BookingLimitPeriodUsageOutput | null;
	perWeek?: Out_BookingLimitPeriodUsageOutput | null;
	perMonth?: Out_BookingLimitPeriodUsageOutput | null;
	perYear?: Out_BookingLimitPeriodUsageOutput | null;
	eventTypeId?: number | null;
	timeZone?: string | null;
} & Record<string, unknown>;
type Out_EventTypeCalendarInviteTemplateOutput = {
	mode?: 'inherit' | 'standard' | 'custom' | null;
	template?: string | null;
	organizationTemplate?: string | null;
} & Record<string, unknown>;
type Out_EventTypeCalendarInvitesDataOutput = {
	host?: Out_EventTypeCalendarInviteTemplateOutput | null;
	guest?: Out_EventTypeCalendarInviteTemplateOutput | null;
	readOnly?: boolean | null;
	hasOrganization?: boolean | null;
} & Record<string, unknown>;
type Out_EventTypeCalendarInvitesOutput = {
	status?: 'success' | null;
	data?: Out_EventTypeCalendarInvitesDataOutput | null;
} & Record<string, unknown>;
type Out_EventTypeColor_2024_06_14 = {
	lightThemeHex?: string | null;
	darkThemeHex?: string | null;
} & Record<string, unknown>;
type Out_EventTypeHistoryActor_2024_06_14 = {
	type?: 'USER' | 'GUEST' | 'ATTENDEE' | 'SYSTEM' | 'APP' | null;
	displayName?: string | null;
	displayEmail?: string | null;
	displayAvatar?: string | null;
} & Record<string, unknown>;
type Out_EventTypeHistoryAuditLog_2024_06_14 = {
	id?: string | null;
	action?:
		| 'EVENT_TYPE_MODIFIED'
		| 'EVENT_TYPE_CREATED'
		| 'EVENT_TYPE_DELETED'
		| null;
	type?: string | null;
	timestamp?: string | null;
	source?: string | null;
	actor?: Out_EventTypeHistoryActor_2024_06_14 | null;
	impersonatedBy?: Out_EventTypeHistoryImpersonatedBy_2024_06_14 | null;
	actionDisplayTitle?: string | null;
	displayFields?: Array<Out_EventTypeHistoryDisplayField_2024_06_14 | null> | null;
	displayJson?: Record<string, unknown> | null;
	hasError?: boolean | null;
} & Record<string, unknown>;
type Out_EventTypeHistoryData_2024_06_14 = {
	eventTypeId?: number | null;
	auditLogs?: Array<Out_EventTypeHistoryAuditLog_2024_06_14 | null> | null;
} & Record<string, unknown>;
type Out_EventTypeHistoryDisplayField_2024_06_14 = {
	label?: string | null;
	fieldValue?:
		| Out_RawValueFieldValue_2024_06_14
		| Out_RawValuesFieldValue_2024_06_14
		| Out_ValueChangeFieldValue_2024_06_14
		| Out_DiffFieldValue_2024_06_14
		| null;
} & Record<string, unknown>;
type Out_EventTypeHistoryImpersonatedBy_2024_06_14 = {
	displayName?: string | null;
	displayEmail?: string | null;
	displayAvatar?: string | null;
} & Record<string, unknown>;
type Out_EventTypeHistoryPagination_2024_06_14 = {
	nextCursor?: string | null;
	hasMore?: boolean | null;
} & Record<string, unknown>;
type Out_EventTypeOutput_2026_06_12 = {
	id?: number | null;
	lengthInMinutes?: number | null;
	lengthInMinutesOptions?: Array<number | null> | null;
	title?: string | null;
	slug?: string | null;
	description?: string | null;
	locations?: Array<
		| Out_OutputAddressLocation_2024_06_14
		| Out_OutputLinkLocation_2024_06_14
		| Out_OutputIntegrationLocation_2024_06_14
		| Out_OutputPhoneLocation_2024_06_14
		| Out_OutputOrganizersDefaultAppLocation_2024_06_14
		| Out_OutputUnknownLocation_2024_06_14
		| null
	> | null;
	disableGuests?: boolean | null;
	slotInterval?: number | null;
	minimumBookingNotice?: number | null;
	beforeEventBuffer?: number | null;
	afterEventBuffer?: number | null;
	recurrence?: Out_Recurrence_2024_06_14 | null;
	metadata?: Record<string, unknown> | null;
	price?: number | null;
	currency?: string | null;
	lockTimeZoneToggleOnBookingPage?: boolean | null;
	seatsPerTimeSlot?: number | null;
	forwardParamsSuccessRedirect?: boolean | null;
	successRedirectUrl?: string | null;
	isInstantEvent?: boolean | null;
	seatsShowAvailabilityCount?: boolean | null;
	scheduleId?: number | null;
	bookingLimitsCount?:
		| Out_BaseBookingLimitsCount_2024_06_14
		| Out_Disabled_2024_06_14
		| null;
	bookerActiveBookingsLimit?: Out_BookerActiveBookingsLimitOutput_2024_06_14 | null;
	onlyShowFirstAvailableSlot?: boolean | null;
	bookingLimitsDuration?:
		| Out_BaseBookingLimitsDuration_2024_06_14
		| Out_Disabled_2024_06_14
		| null;
	bookingWindow?:
		| Out_BusinessDaysWindow_2024_06_14
		| Out_CalendarDaysWindow_2024_06_14
		| Out_RangeWindow_2024_06_14
		| null;
	bookerLayouts?: Out_BookerLayouts_2024_06_14 | null;
	confirmationPolicy?:
		| Out_BaseConfirmationPolicy_2024_06_14
		| Out_Disabled_2024_06_14
		| null;
	bookingProposalCount?: number | null;
	requiresBookerEmailVerification?: boolean | null;
	skipAttendeeEmailDeliverabilityCheck?: boolean | null;
	emailSettings?: Out_EmailSettings_2024_06_14 | null;
	hideCalendarNotes?: boolean | null;
	color?: Out_EventTypeColor_2024_06_14 | null;
	seats?: Out_Seats_2024_06_14 | null;
	offsetStart?: number | null;
	customName?: string | null;
	destinationCalendar?: Out_DestinationCalendar_2024_06_14 | null;
	useDestinationCalendarEmail?: boolean | null;
	hideCalendarEventDetails?: boolean | null;
	hideOrganizerEmail?: boolean | null;
	calVideoSettings?: Out_CalVideoSettings | null;
	hidden?: boolean | null;
	bookingRequiresAuthentication?: boolean | null;
	disableCancelling?: Out_DisableCancellingOutput_2024_06_14 | null;
	disableRescheduling?: Out_DisableReschedulingOutput_2024_06_14 | null;
	interfaceLanguage?: string | null;
	weekStart?: string | null;
	allowReschedulingPastBookings?: boolean | null;
	allowReschedulingCancelledBookings?: boolean | null;
	showOptimizedSlots?: boolean | null;
	useIsolatedAvailability?: boolean | null;
	privateNoteEnabled?: boolean | null;
	privateNoteMode?: Out_PrivateNoteMode | null;
	privateNoteTemplate?: string | null;
	ownerId?: number | null;
	users?: Array<Out_User_2024_06_14 | null> | null;
	bookingUrl?: string | null;
	bookingFields?: Array<
		| (
				| Out_SystemFullNameFieldOutput_2026_06_12
				| Out_SystemSplitNameFieldOutput_2026_06_12
		  )
		| Out_SystemEmailFieldOutput_2026_06_12
		| Out_SystemLocationFieldOutput_2026_06_12
		| Out_SystemTitleFieldOutput_2026_06_12
		| Out_SystemNotesFieldOutput_2026_06_12
		| Out_SystemGuestsFieldOutput_2026_06_12
		| Out_SystemRescheduleReasonFieldOutput_2026_06_12
		| Out_SystemAttendeePhoneFieldOutput_2026_06_12
		| Out_SystemSmsReminderFieldOutput_2026_06_12
		| Out_SystemAiAgentPhoneFieldOutput_2026_06_12
		| (
				| Out_CustomEmailFieldOutput_2026_06_12
				| Out_CustomPhoneFieldOutput_2026_06_12
				| Out_CustomAddressFieldOutput_2026_06_12
				| Out_CustomShortTextFieldOutput_2026_06_12
				| Out_CustomNumberFieldOutput_2026_06_12
				| Out_CustomLongTextFieldOutput_2026_06_12
				| Out_CustomSelectFieldOutput_2026_06_12
				| Out_CustomMultiSelectFieldOutput_2026_06_12
				| Out_CustomMultiEmailFieldOutput_2026_06_12
				| Out_CustomCheckboxGroupFieldOutput_2026_06_12
				| Out_CustomRadioGroupFieldOutput_2026_06_12
				| Out_CustomCheckboxFieldOutput_2026_06_12
				| Out_CustomUrlFieldOutput_2026_06_12
		  )
		| Out_UnknownBookingFieldOutput_2026_06_12
		| null
	> | null;
	crm?: Out_CrmSettingsOutput_2026_06_12 | null;
} & Record<string, unknown>;
type Out_EventTypeSequenceHostOutput = {
	name?: string | null;
	avatarUrl?: string | null;
} & Record<string, unknown>;
type Out_EventTypeSequenceOutput = {
	uid?: string | null;
	teamId?: number | null;
	title?: string | null;
	slug?: string | null;
	bookingUrl?: string | null;
	description?: string | null;
	status?: 'valid' | 'invalid' | null;
	totalLengthMinutes?: number | null;
	segments?: Array<Out_EventTypeSequenceSegmentOutput | null> | null;
	bookingFields?: Array<
		| (
				| Out_SystemFullNameFieldOutput_2026_06_12
				| Out_SystemSplitNameFieldOutput_2026_06_12
		  )
		| Out_SystemEmailFieldOutput_2026_06_12
		| Out_SystemLocationFieldOutput_2026_06_12
		| Out_SystemTitleFieldOutput_2026_06_12
		| Out_SystemNotesFieldOutput_2026_06_12
		| Out_SystemGuestsFieldOutput_2026_06_12
		| Out_SystemRescheduleReasonFieldOutput_2026_06_12
		| Out_SystemAttendeePhoneFieldOutput_2026_06_12
		| Out_SystemSmsReminderFieldOutput_2026_06_12
		| Out_SystemAiAgentPhoneFieldOutput_2026_06_12
		| (
				| Out_CustomEmailFieldOutput_2026_06_12
				| Out_CustomPhoneFieldOutput_2026_06_12
				| Out_CustomAddressFieldOutput_2026_06_12
				| Out_CustomShortTextFieldOutput_2026_06_12
				| Out_CustomNumberFieldOutput_2026_06_12
				| Out_CustomLongTextFieldOutput_2026_06_12
				| Out_CustomSelectFieldOutput_2026_06_12
				| Out_CustomMultiSelectFieldOutput_2026_06_12
				| Out_CustomMultiEmailFieldOutput_2026_06_12
				| Out_CustomCheckboxGroupFieldOutput_2026_06_12
				| Out_CustomRadioGroupFieldOutput_2026_06_12
				| Out_CustomCheckboxFieldOutput_2026_06_12
				| Out_CustomUrlFieldOutput_2026_06_12
		  )
		| Out_UnknownBookingFieldOutput_2026_06_12
		| null
	> | null;
	createdAt?: string | null;
	updatedAt?: string | null;
} & Record<string, unknown>;
type Out_EventTypeSequenceResponseOutput = {
	status?: 'success' | null;
	data?: Out_EventTypeSequenceOutput | null;
} & Record<string, unknown>;
type Out_EventTypeSequenceSegmentOutput = {
	position?: number | null;
	eventTypeId?: number | null;
	title?: string | null;
	lengthMinutes?: number | null;
	schedulingType?: ('collective' | 'roundRobin' | 'managed') | null;
	fixedHosts?: Array<Out_EventTypeSequenceHostOutput | null> | null;
	invalidReason?:
		| (
				| 'not_found'
				| 'managed_parent'
				| 'unsupported_scheduling_type'
				| 'seated'
				| 'recurring'
				| 'paid'
				| 'multiple_host_groups'
				| 'no_hosts'
				| 'location_needs_booker_input'
				| 'fixed_host_in_several_segments'
				| 'question_conflict'
				| 'block_too_long'
		  )
		| null;
} & Record<string, unknown>;
type Out_EventTypeSequencesData = {
	sequences?: Array<Out_EventTypeSequenceOutput | null> | null;
	nextCursor?: string | null;
} & Record<string, unknown>;
type Out_EventTypeSequencesOutput = {
	status?: 'success' | null;
	data?: Out_EventTypeSequencesData | null;
} & Record<string, unknown>;
type Out_EventTypeTeam = {
	id?: number | null;
	slug?: string | null;
	bannerUrl?: string | null;
	name?: string | null;
	logoUrl?: string | null;
	weekStart?: string | null;
	brandColor?: string | null;
	darkBrandColor?: string | null;
	theme?: string | null;
} & Record<string, unknown>;
type Out_EventTypeWebhookOutputDto = {
	payloadTemplate?: string | null;
	triggers?: Array<
		| 'BOOKING_CREATED'
		| 'BOOKING_PAYMENT_INITIATED'
		| 'BOOKING_PAID'
		| 'BOOKING_RESCHEDULED'
		| 'BOOKING_REQUESTED'
		| 'BOOKING_CANCELLED'
		| 'BOOKING_REJECTED'
		| 'BOOKING_SEAT_REJECTED'
		| 'BOOKING_NO_SHOW_UPDATED'
		| 'BOOKING_LOCATION_UPDATED'
		| 'BOOKING_TITLE_UPDATED'
		| 'BOOKING_REASSIGNED'
		| 'BOOKING_SEAT_ACCEPTED'
		| 'FORM_SUBMITTED'
		| 'MEETING_ENDED'
		| 'MEETING_STARTED'
		| 'RECORDING_READY'
		| 'INSTANT_MEETING'
		| 'INSTANT_MEETING_ACCEPTED'
		| 'RECORDING_TRANSCRIPTION_GENERATED'
		| 'OOO_CREATED'
		| 'AFTER_HOSTS_CAL_VIDEO_NO_SHOW'
		| 'AFTER_GUESTS_CAL_VIDEO_NO_SHOW'
		| 'FORM_SUBMITTED_NO_EVENT'
		| 'ROUTING_FORM_FALLBACK_HIT'
		| 'DELEGATION_CREDENTIAL_ERROR'
		| 'WRONG_ASSIGNMENT_REPORT'
		| 'DELEGATION_CREDENTIAL_SECRET_ROTATION_FAILED'
		| 'DELEGATION_CREDENTIAL_ROTATION_REQUIRED'
		| 'DELEGATION_CREDENTIAL_SECRET_ROTATED'
		| 'CALENDAR_ENTRY_REJECTED'
		| 'CAL_EVENT_REGISTRATION_REQUESTED'
		| 'CAL_EVENT_REGISTRATION_CONFIRMED'
		| 'CAL_EVENT_REGISTRATION_WAITLISTED'
		| 'CAL_EVENT_REGISTRATION_DECLINED'
		| 'CAL_EVENT_REGISTRATION_CANCELLED'
		| 'SEQUENCE_BOOKING_CREATED'
		| null
	> | null;
	customHeaders?: Array<Out_WebhookCustomHeaderOutputDto | null> | null;
	time?: number | null;
	timeUnit?: 'DAY' | 'HOUR' | 'MINUTE' | null;
	version?: '2021-10-20' | '2026-07-27' | null;
	eventTypeId?: number | null;
	id?: string | number | null;
	subscriberUrl?: string | null;
	active?: boolean | null;
	secret?: string | null;
} & Record<string, unknown>;
type Out_EventTypeWebhookOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_EventTypeWebhookOutputDto | null;
} & Record<string, unknown>;
type Out_EventTypeWebhooksOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_EventTypeWebhookOutputDto | null> | null;
} & Record<string, unknown>;
type Out_EventTypeWorkflowActivationOutputDto = {
	isActiveOnAllEventTypes?: boolean | null;
	activeOnEventTypeIds?: Array<number | null> | null;
} & Record<string, unknown>;
type Out_EventTypeWorkflowOutput_2026_09_22 = {
	id?: number | null;
	name?: string | null;
	userId?: number | null;
	teamId?: number | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	type?: 'event-type' | null;
	activation?: Out_EventTypeWorkflowActivationOutputDto | null;
	trigger?: Out_EventTypeWorkflowTriggerOutputDto | null;
	steps?: Array<
		| Out_EventTypeWorkflowStepOutputDto
		| Out_PathsWorkflowStepOutputDto_2026_09_22
		| Out_FilterWorkflowStepOutputDto_2026_09_22
		| Out_DelayWorkflowStepOutputDto
		| Out_LeadEnrichmentWorkflowStepOutputDto
		| Out_WebhookWorkflowStepOutputDto_2026_09_22
		| null
	> | null;
} & Record<string, unknown>;
type Out_EventTypeWorkflowStepOutputDto = {
	id?: number | null;
	stepNumber?: number | null;
	recipient?: 'const' | 'attendee' | 'email' | 'phone_number' | null;
	email?: string | null;
	phone?: string | null;
	phoneRequired?: boolean | null;
	template?:
		| 'reminder'
		| 'custom'
		| 'rescheduled'
		| 'completed'
		| 'rating'
		| 'cancelled'
		| null;
	includeCalendarEvent?: boolean | null;
	skipNoShowAttendees?: boolean | null;
	sender?: string | null;
	message?: Out_WorkflowMessageOutputDto | null;
	autoTranslateEnabled?: boolean | null;
	sourceLocale?:
		| (
				| 'ar'
				| 'ca'
				| 'de'
				| 'es'
				| 'eu'
				| 'he'
				| 'id'
				| 'ja'
				| 'lv'
				| 'pl'
				| 'ro'
				| 'sr'
				| 'th'
				| 'vi'
				| 'az'
				| 'cs'
				| 'el'
				| 'es-419'
				| 'fi'
				| 'hr'
				| 'it'
				| 'km'
				| 'nl'
				| 'pt'
				| 'ru'
				| 'sv'
				| 'tr'
				| 'zh-CN'
				| 'bg'
				| 'da'
				| 'en'
				| 'et'
				| 'fr'
				| 'hu'
				| 'iw'
				| 'ko'
				| 'no'
				| 'pt-BR'
				| 'sk'
				| 'sl'
				| 'ta'
				| 'uk'
				| 'zh-TW'
				| 'bn'
		  )
		| null;
	pathId?: string | null;
	action?:
		| 'email_host'
		| 'email_attendee'
		| 'email_address'
		| 'sms_attendee'
		| 'sms_number'
		| 'whatsapp_attendee'
		| 'whatsapp_number'
		| 'cal_ai_phone_call'
		| null;
} & Record<string, unknown>;
type Out_EventTypeWorkflowTriggerOutputDto = {
	type?:
		| 'beforeEvent'
		| 'eventCancelled'
		| 'newEvent'
		| 'afterEvent'
		| 'rescheduleEvent'
		| 'afterHostsCalVideoNoShow'
		| 'afterGuestsCalVideoNoShow'
		| 'bookingRejected'
		| 'bookingRequested'
		| 'bookingPaymentInitiated'
		| 'bookingPaid'
		| 'bookingNoShowUpdated'
		| null;
	offset?: Out_WorkflowTriggerOffsetOutputDto | null;
} & Record<string, unknown>;
type Out_EventUnknownLocationOutput = {
	id?: string | null;
	label?: string | null;
	price?: number | null;
	currency?: string | null;
	capacity?: number | null;
	type?: 'unknown' | null;
	location?: string | null;
} & Record<string, unknown>;
type Out_EventsCursorOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_EventOutputDto | null> | null;
	pagination?: Out_EventsCursorPaginationMetaDto | null;
} & Record<string, unknown>;
type Out_EventsCursorPaginationMetaDto = {
	nextCursor?: string | null;
	hasMore?: boolean | null;
} & Record<string, unknown>;
type Out_FieldMappingAppliedOutput = {
	id?: string | null;
	runId?: string | null;
	fieldMappingId?: string | null;
	attributeId?: string | null;
	attributeSlug?: string | null;
	attributeName?: string | null;
	sourceField?: string | null;
	previousValue?: string | null;
	newValue?: string | null;
	outcome?: string | null;
	createdAt?: string | null;
} & Record<string, unknown>;
type Out_FilterWorkflowStepOutputDto = {
	id?: number | null;
	stepNumber?: number | null;
	action?: 'filter' | null;
	gatedPathId?: string | null;
	matches?: 'all' | 'any' | 'none' | null;
	conditions?: Array<Out_WorkflowPathConditionOutputDto | null> | null;
	pathId?: string | null;
} & Record<string, unknown>;
type Out_FilterWorkflowStepOutputDto_2026_09_22 = {
	id?: number | null;
	stepNumber?: number | null;
	action?: 'filter' | null;
	gatedPathId?: string | null;
	conditions?: Array<Out_WorkflowPathConditionOutputDto | null> | null;
	pathId?: string | null;
	matches?: 'all' | 'any' | 'none' | 'not_all' | null;
} & Record<string, unknown>;
type Out_GetAllAttributeAssignedOptionOutput = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_AssignedOptionOutput | null> | null;
} & Record<string, unknown>;
type Out_GetAllAttributeOptionOutput = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_OptionOutput | null> | null;
} & Record<string, unknown>;
type Out_GetAllOrgMemberships = {
	status?: 'success' | 'error' | null;
	data?: Out_OrganizationMembershipOutput | null;
} & Record<string, unknown>;
type Out_GetAllOrgRolesOutput = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_OrgRoleOutput | null> | null;
} & Record<string, unknown>;
type Out_GetAllTeamRolesOutput = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_TeamRoleOutput | null> | null;
} & Record<string, unknown>;
type Out_GetAllowlistOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_AllowlistServiceData | null;
} & Record<string, unknown>;
type Out_GetAllowlistsOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_AllowlistServicesData | null;
} & Record<string, unknown>;
type Out_GetAttributeAssignmentHistoryOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_AttributeAssignmentHistoryDataOutput | null;
} & Record<string, unknown>;
type Out_GetAttributeSyncHistoryOutput = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_IntegrationSyncRunWithChildrenOutput | null> | null;
	meta?: Out_PaginationMeta | null;
} & Record<string, unknown>;
type Out_GetBookingAttendeeOutput_2024_08_13 = {
	status?: 'success' | 'error' | null;
	data?: Out_BookingAttendeeWithId_2024_08_13 | null;
} & Record<string, unknown>;
type Out_GetBookingAttendeesOutput_2024_08_13 = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_BookingAttendeeWithId_2024_08_13 | null> | null;
} & Record<string, unknown>;
type Out_GetBookingAverageDurationOutput = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_BookingInsightsAverageDurationDto | null> | null;
} & Record<string, unknown>;
type Out_GetBookingEventTrendsOutput = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_BookingInsightsEventTrendDto | null> | null;
} & Record<string, unknown>;
type Out_GetBookingKpiStatsOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_BookingInsightsKpiStatsDataOutput | null;
} & Record<string, unknown>;
type Out_GetBookingLimitsOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_BookingLimitsOutput | null;
} & Record<string, unknown>;
type Out_GetBookingLimitsUsageOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_BookingLimitsUsageDataOutput | null;
} & Record<string, unknown>;
type Out_GetBookingMemberStatsOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_BookingInsightsMemberStatsDataOutput | null;
} & Record<string, unknown>;
type Out_GetBookingOutput_2024_08_13 = {
	status?: 'success' | 'error' | null;
	data?:
		| Out_BookingOutput_2024_08_13
		| Out_RecurringBookingOutput_2024_08_13
		| Array<Out_RecurringBookingOutput_2024_08_13 | null>
		| Out_GetSeatedBookingOutput_2024_08_13
		| Out_GetRecurringSeatedBookingOutput_2024_08_13
		| Array<Out_GetRecurringSeatedBookingOutput_2024_08_13 | null>
		| null;
} & Record<string, unknown>;
type Out_GetBookingRecordingsOutput = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_RecordingItem | null> | null;
} & Record<string, unknown>;
type Out_GetBookingRoutingTraceOutput_2024_08_13 = {
	status?: 'success' | 'error' | null;
	data?: Out_RoutingTraceDataOutput_2024_08_13 | null;
} & Record<string, unknown>;
type Out_GetBookingTranscriptsOutput = {
	status?: 'success' | 'error' | null;
	data?: Array<string | null> | null;
} & Record<string, unknown>;
type Out_GetBookingVideoSessionsOutput = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_CalMeetingSession | null> | null;
} & Record<string, unknown>;
type Out_GetBookingsOutput_2024_08_13 = {
	status?: 'success' | 'error' | null;
	data?: Array<
		| Out_BookingOutput_2024_08_13
		| Out_RecurringBookingOutput_2024_08_13
		| Out_GetSeatedBookingOutput_2024_08_13
		| Out_GetRecurringSeatedBookingOutput_2024_08_13
		| null
	> | null;
	pagination?: Out_PaginationMetaDto | null;
} & Record<string, unknown>;
type Out_GetBookingsOutput_2026_05_01 = {
	status?: 'success' | 'error' | null;
	data?: Array<
		| Out_BookingOutput_2024_08_13
		| Out_RecurringBookingOutput_2024_08_13
		| Out_GetSeatedBookingOutput_2024_08_13
		| Out_GetRecurringSeatedBookingOutput_2024_08_13
		| null
	> | null;
	pagination?: Out_CursorPaginationMeta_2026_05_01 | null;
} & Record<string, unknown>;
type Out_GetBusyTimesOutput = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_BusyTimesOutput | null> | null;
} & Record<string, unknown>;
type Out_GetConferencingAppsOauthUrlResponseDto = {
	status?: 'success' | 'error' | null;
} & Record<string, unknown>;
type Out_GetContactHistoryOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_ContactHistoryOutput | null;
	pagination?: Out_ContactsCursorPaginationMetaDto | null;
} & Record<string, unknown>;
type Out_GetContactNoteOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_ContactNoteOutput | null;
} & Record<string, unknown>;
type Out_GetCrmSyncErrorsOutput_2024_06_14 = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_CrmSyncErrorOutput_2024_06_14 | null> | null;
	pagination?: Out_CrmSyncErrorsPaginationOutput_2024_06_14 | null;
} & Record<string, unknown>;
type Out_GetDefaultConferencingAppOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_DefaultConferencingAppsOutputDto | null;
} & Record<string, unknown>;
type Out_GetDefaultScheduleOutput_2024_06_11 = {
	status?: 'success' | 'error' | null;
	data?: Out_ScheduleOutput_2024_06_11 | null;
} & Record<string, unknown>;
type Out_GetDelegationCredentialOutput = {
	status?: 'success' | 'error' | null;
	data?:
		| Out_GoogleDelegationCredentialWithClientIdOutput
		| Out_MicrosoftDelegationCredentialWithClientIdOutput
		| Out_DelegationCredentialWithClientIdOutput
		| null;
} & Record<string, unknown>;
type Out_GetDelegationCredentialsOutput = {
	status?: 'success' | 'error' | null;
	data?: Array<
		| Out_GoogleDelegationCredentialWithClientIdOutput
		| Out_MicrosoftDelegationCredentialWithClientIdOutput
		| Out_DelegationCredentialWithClientIdOutput
		| null
	> | null;
} & Record<string, unknown>;
type Out_GetDiscoverListingsData = {
	listings?: Array<Out_DiscoverListingOutput | null> | null;
	notFoundListingIds?: Array<number | null> | null;
} & Record<string, unknown>;
type Out_GetDiscoverListingsOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_GetDiscoverListingsData | null;
} & Record<string, unknown>;
type Out_GetEventTypeHistoryOutput_2024_06_14 = {
	status?: 'success' | 'error' | null;
	data?: Out_EventTypeHistoryData_2024_06_14 | null;
	pagination?: Out_EventTypeHistoryPagination_2024_06_14 | null;
} & Record<string, unknown>;
type Out_GetEventTypeOutput_2026_06_12 = {
	status?: 'success' | 'error' | null;
	data?:
		| Out_EventTypeOutput_2026_06_12
		| Out_TeamEventTypeOutput_2026_06_12
		| null;
} & Record<string, unknown>;
type Out_GetEventTypeWorkflowOutput_2026_09_22 = {
	status?: 'success' | 'error' | null;
	data?: Out_EventTypeWorkflowOutput_2026_09_22 | null;
} & Record<string, unknown>;
type Out_GetEventTypeWorkflowsOutput_2026_09_22 = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_EventTypeWorkflowOutput_2026_09_22 | null> | null;
} & Record<string, unknown>;
type Out_GetEventTypesOutput_2026_06_12 = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_EventTypeOutput_2026_06_12 | null> | null;
} & Record<string, unknown>;
type Out_GetInsightsRoutingFailedBookingsByFieldOutput = {
	status?: 'success' | 'error' | null;
	data?: Record<string, unknown> | null;
} & Record<string, unknown>;
type Out_GetInsightsRoutingFormFieldOptionsOutput = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_InsightsRoutingFormFieldOutput | null> | null;
} & Record<string, unknown>;
type Out_GetInsightsRoutingFormHeadersOutput = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_InsightsRoutingFormFieldOutput | null> | null;
} & Record<string, unknown>;
type Out_GetInsightsRoutingFormResponsesOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_InsightsRoutingFormResponsesDataOutput | null;
} & Record<string, unknown>;
type Out_GetInsightsRoutingFormsByStatusOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_InsightsRoutingFormsByStatusDataOutput | null;
} & Record<string, unknown>;
type Out_GetInsightsRoutingRoutedToPerPeriodOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_InsightsRoutingRoutedToPerPeriodDataOutput | null;
} & Record<string, unknown>;
type Out_GetLinkOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_LinkOutput | Out_TeamLinkOutput | null;
} & Record<string, unknown>;
type Out_GetMeOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_MeOutput | null;
} & Record<string, unknown>;
type Out_GetOptionUserOutput = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_GetOptionUserOutputData | null> | null;
} & Record<string, unknown>;
type Out_GetOptionUserOutputData = {
	id?: string | null;
	attributeId?: string | null;
	value?: string | null;
	slug?: string | null;
} & Record<string, unknown>;
type Out_GetOrgMembership = {
	status?: 'success' | 'error' | null;
	data?: Out_OrganizationMembershipOutput | null;
} & Record<string, unknown>;
type Out_GetOrgRoleOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_OrgRoleOutput | null;
} & Record<string, unknown>;
type Out_GetOrgRolePermissionsOutput = {
	status?: 'success' | null;
	data?: Array<string | null> | null;
} & Record<string, unknown>;
type Out_GetOrgUsersWithProfileOutput = {
	id?: number | null;
	uuid?: string | null;
	username?: string | null;
	name?: string | null;
	email?: string | null;
	emailVerified?: string | null;
	bio?: string | null;
	avatarUrl?: string | null;
	timeZone?: string | null;
	weekStart?: string | null;
	appTheme?: string | null;
	theme?: string | null;
	defaultScheduleId?: number | null;
	locale?: string | null;
	timeFormat?: number | null;
	hideBranding?: boolean | null;
	brandColor?: string | null;
	darkBrandColor?: string | null;
	allowDynamicBooking?: boolean | null;
	createdDate?: string | null;
	verified?: boolean | null;
	invitedTo?: number | null;
	metadata?: Record<string, unknown> | null;
	profile?: Out_ProfileOutput | null;
} & Record<string, unknown>;
type Out_GetOrganizationAttributesOutput = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_Attribute | null> | null;
} & Record<string, unknown>;
type Out_GetOrganizationUserOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_GetOrgUsersWithProfileOutput | null;
} & Record<string, unknown>;
type Out_GetOrganizationUsersResponseDTO = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_GetOrgUsersWithProfileOutput | null> | null;
} & Record<string, unknown>;
type Out_GetPrivateLinksOutput = {
	status?: string | null;
	data?: Array<
		Out_TimeBasedPrivateLinkOutput | Out_UsageBasedPrivateLinkOutput | null
	> | null;
} & Record<string, unknown>;
type Out_GetRecurringSeatedBookingOutput_2024_08_13 = {
	id?: number | null;
	uid?: string | null;
	title?: string | null;
	description?: string | null;
	hosts?: Array<Out_BookingHost | null> | null;
	status?:
		| 'cancelled'
		| 'accepted'
		| 'rejected'
		| 'pending'
		| 'awaiting_host'
		| null;
	cancellationReason?: string | null;
	cancelledByEmail?: string | null;
	reschedulingReason?: string | null;
	rescheduledByEmail?: string | null;
	rescheduledFromUid?: string | null;
	rescheduledToUid?: string | null;
	start?: string | null;
	end?: string | null;
	duration?: number | null;
	eventTypeId?: number | null;
	eventType?: Out_EventType | null;
	eventUuid?: string | null;
	meetingUrl?: string | null;
	location?: string | null;
	absentHost?: boolean | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	metadata?: Record<string, string> | null;
	rating?: number | null;
	icsUid?: string | null;
	attendees?: Array<Out_SeatedAttendee | null> | null;
	recurringBookingUid?: string | null;
} & Record<string, unknown>;
type Out_GetReservedSlotOutput_2024_09_04 = {
	status?: 'success' | 'error' | null;
	data?: Out_ReserveSlotOutput_2024_09_04 | null;
} & Record<string, unknown>;
type Out_GetRoutingFormResponsesOutput = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_RoutingFormResponseOutput | null> | null;
} & Record<string, unknown>;
type Out_GetRoutingFormWorkflowOutput = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_RoutingFormWorkflowOutput | null> | null;
} & Record<string, unknown>;
type Out_GetRoutingFormWorkflowsOutput = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_RoutingFormWorkflowOutput | null> | null;
} & Record<string, unknown>;
type Out_GetRoutingFormsOutput = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_RoutingFormOutput | null> | null;
} & Record<string, unknown>;
type Out_GetScheduleOutput_2024_06_11 = {
	status?: 'success' | 'error' | null;
	data?: Out_ScheduleOutput_2024_06_11 | null;
} & Record<string, unknown>;
type Out_GetSchedulesOutput_2024_06_11 = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_ScheduleOutput_2024_06_11 | null> | null;
} & Record<string, unknown>;
type Out_GetSchedulingConfigOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_SchedulingConfigData | null;
} & Record<string, unknown>;
type Out_GetSeatedBookingOutput_2024_08_13 = {
	id?: number | null;
	uid?: string | null;
	title?: string | null;
	description?: string | null;
	hosts?: Array<Out_BookingHost | null> | null;
	status?:
		| 'cancelled'
		| 'accepted'
		| 'rejected'
		| 'pending'
		| 'awaiting_host'
		| null;
	cancellationReason?: string | null;
	cancelledByEmail?: string | null;
	reschedulingReason?: string | null;
	rescheduledByEmail?: string | null;
	rescheduledFromUid?: string | null;
	rescheduledToUid?: string | null;
	start?: string | null;
	end?: string | null;
	duration?: number | null;
	eventTypeId?: number | null;
	eventType?: Out_EventType | null;
	eventUuid?: string | null;
	meetingUrl?: string | null;
	location?: string | null;
	absentHost?: boolean | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	metadata?: Record<string, string> | null;
	rating?: number | null;
	icsUid?: string | null;
	attendees?: Array<Out_SeatedAttendee | null> | null;
} & Record<string, unknown>;
type Out_GetSequenceSlotsResponseOutput = {
	status?: 'success' | null;
	data?: Record<string, Array<Out_Slot_2024_09_04 | null>> | null;
} & Record<string, unknown>;
type Out_GetSingleAttributeOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_Attribute | null;
} & Record<string, unknown>;
type Out_GetTeamEventTypeOutput_2026_06_12 = {
	status?: 'success' | 'error' | null;
	data?: Out_TeamEventTypeOutput_2026_06_12 | null;
} & Record<string, unknown>;
type Out_GetTeamEventTypesOutput_2026_06_12 = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_TeamEventTypeOutput_2026_06_12 | null> | null;
} & Record<string, unknown>;
type Out_GetTeamMembershipOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_TeamMembershipOutput | null;
} & Record<string, unknown>;
type Out_GetTeamMembershipsOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_TeamMembershipOutput | null;
} & Record<string, unknown>;
type Out_GetTeamOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_TeamOutputDto | null;
} & Record<string, unknown>;
type Out_GetTeamRoleOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_TeamRoleOutput | null;
} & Record<string, unknown>;
type Out_GetTeamRolePermissionsOutput = {
	status?: 'success' | null;
	data?: Array<string | null> | null;
} & Record<string, unknown>;
type Out_GetTeamRoutingFormHistoryOutput = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_TeamRoutingFormHistoryEntryOutput | null> | null;
	pagination?: Out_TeamRoutingFormHistoryPaginationOutput | null;
} & Record<string, unknown>;
type Out_GetTeamRoutingFormOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_TeamRoutingFormOutput | null;
} & Record<string, unknown>;
type Out_GetTeamsOutput = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_TeamOutputDto | null> | null;
} & Record<string, unknown>;
type Out_GetTimezonesOutput = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_TimezoneOutput | null> | null;
} & Record<string, unknown>;
type Out_GetUnifiedCalendarEventOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_UnifiedCalendarEventOutput | null;
} & Record<string, unknown>;
type Out_GoogleDelegationCredentialOutput = {
	id?: string | null;
	enabled?: boolean | null;
	domain?: string | null;
	organizationId?: number | null;
	workspacePlatform?: Out_WorkspacePlatformDto | null;
	createdAt?: string | null;
	updatedAt?: string | null;
} & Record<string, unknown>;
type Out_GoogleDelegationCredentialWithClientIdOutput = {
	id?: string | null;
	enabled?: boolean | null;
	domain?: string | null;
	organizationId?: number | null;
	workspacePlatform?: Out_WorkspacePlatformDto | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	serviceAccountClientId?: string | null;
} & Record<string, unknown>;
type Out_HostCandidateOutputDto = {
	userId?: number | null;
	name?: string | null;
	username?: string | null;
	email?: string | null;
	avatarUrl?: string | null;
} & Record<string, unknown>;
type Out_HostCandidatesOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_HostCandidateOutputDto | null> | null;
	pagination?: Out_EventsCursorPaginationMetaDto | null;
} & Record<string, unknown>;
type Out_InsightsRoutingBookingAttendeeOutput = {
	name?: string | null;
	timeZone?: string | null;
	email?: string | null;
	phoneNumber?: string | null;
} & Record<string, unknown>;
type Out_InsightsRoutingFormFieldOptionOutput = {
	id?: string | null;
	label?: string | null;
} & Record<string, unknown>;
type Out_InsightsRoutingFormFieldOutput = {
	id?: string | null;
	label?: string | null;
	type?: string | null;
	options?: Array<Out_InsightsRoutingFormFieldOptionOutput | null> | null;
} & Record<string, unknown>;
type Out_InsightsRoutingFormResponseOutput = {
	id?: number | null;
	uuid?: string | null;
	formId?: string | null;
	formName?: string | null;
	formTeamId?: number | null;
	formUserId?: number | null;
	bookingUid?: string | null;
	bookingId?: number | null;
	bookingStatus?: string | null;
	bookingStatusOrder?: number | null;
	bookingCreatedAt?: string | null;
	bookingUserId?: number | null;
	bookingUserName?: string | null;
	bookingUserEmail?: string | null;
	bookingUserAvatarUrl?: string | null;
	bookingAssignmentReason?: string | null;
	bookingStartTime?: string | null;
	bookingEndTime?: string | null;
	eventTypeId?: number | null;
	eventTypeParentId?: number | null;
	eventTypeSchedulingType?: string | null;
	createdAt?: string | null;
	utm_source?: string | null;
	utm_medium?: string | null;
	utm_campaign?: string | null;
	utm_term?: string | null;
	utm_content?: string | null;
	bookingAttendees?: Array<Out_InsightsRoutingBookingAttendeeOutput | null> | null;
	fields?: Array<Out_InsightsRoutingResponseFieldOutput | null> | null;
} & Record<string, unknown>;
type Out_InsightsRoutingFormResponsesDataOutput = {
	total?: number | null;
	data?: Array<Out_InsightsRoutingFormResponseOutput | null> | null;
} & Record<string, unknown>;
type Out_InsightsRoutingFormsByStatusDataOutput = {
	total?: number | null;
	totalWithoutBooking?: number | null;
	totalWithBooking?: number | null;
} & Record<string, unknown>;
type Out_InsightsRoutingResponseFieldOutput = {
	fieldId?: string | null;
	valueString?: string | null;
	valueNumber?: number | null;
	valueStringArray?: Array<string | null> | null;
} & Record<string, unknown>;
type Out_InsightsRoutingRoutedToPerPeriodDataOutput = {
	users?: Out_InsightsRoutingRoutedToUsersOutput | null;
	periodStats?: Out_InsightsRoutingRoutedToPeriodStatsOutput | null;
} & Record<string, unknown>;
type Out_InsightsRoutingRoutedToPeriodStatOutput = {
	userId?: number | null;
	period_start?: string | null;
	total?: number | null;
} & Record<string, unknown>;
type Out_InsightsRoutingRoutedToPeriodStatsOutput = {
	data?: Array<Out_InsightsRoutingRoutedToPeriodStatOutput | null> | null;
} & Record<string, unknown>;
type Out_InsightsRoutingRoutedToUserOutput = {
	id?: number | null;
	name?: string | null;
	email?: Record<string, unknown> | null;
	avatarUrl?: Record<string, unknown> | null;
	performance?: string | null;
	totalBookings?: number | null;
} & Record<string, unknown>;
type Out_InsightsRoutingRoutedToUsersOutput = {
	data?: Array<Out_InsightsRoutingRoutedToUserOutput | null> | null;
} & Record<string, unknown>;
type Out_InstantBookingOutput_2024_08_13 = {
	id?: number | null;
	uid?: string | null;
	title?: string | null;
	description?: string | null;
	hosts?: Array<Out_BookingHost | null> | null;
	status?:
		| 'cancelled'
		| 'accepted'
		| 'rejected'
		| 'pending'
		| 'awaiting_host'
		| null;
	cancellationReason?: string | null;
	cancelledByEmail?: string | null;
	reschedulingReason?: string | null;
	rescheduledByEmail?: string | null;
	rescheduledFromUid?: string | null;
	rescheduledToUid?: string | null;
	start?: string | null;
	end?: string | null;
	duration?: number | null;
	eventTypeId?: number | null;
	eventType?: Out_EventType | null;
	eventUuid?: string | null;
	meetingUrl?: string | null;
	location?: string | null;
	absentHost?: boolean | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	metadata?: Record<string, string> | null;
	rating?: number | null;
	icsUid?: string | null;
	attendees?: Array<Out_BookingAttendee | null> | null;
	guests?: Array<string | null> | null;
	bookingFieldsResponses?: Record<string, unknown> | null;
	instantMeetingExpiresAt?: string | null;
	instantMeetingExpiresInSeconds?: number | null;
} & Record<string, unknown>;
type Out_Integration = {
	appData?: Record<string, unknown> | null;
	dirName?: string | null;
	__template?: string | null;
	name?: string | null;
	description?: string | null;
	installed?: boolean | null;
	type?: string | null;
	title?: string | null;
	variant?: string | null;
	category?: string | null;
	categories?: Array<string | null> | null;
	logo?: string | null;
	publisher?: string | null;
	slug?: string | null;
	url?: string | null;
	email?: string | null;
	locationOption?: Out_LocationOption | null;
} & Record<string, unknown>;
type Out_IntegrationSyncRunWithChildrenOutput = {
	id?: string | null;
	provider?: string | null;
	credentialId?: number | null;
	organizationId?: number | null;
	userId?: number | null;
	userName?: string | null;
	externalUserId?: string | null;
	status?:
		| 'APPLIED'
		| 'SKIPPED_BY_RULE'
		| 'NO_RULES_MATCHED'
		| 'FAILED'
		| 'INVALID_SIGNATURE'
		| 'RATE_LIMITED'
		| null;
	signatureVerified?: boolean | null;
	errorMessage?: string | null;
	createdAt?: string | null;
	ruleEvaluations?: Array<Out_RuleEvaluationOutput | null> | null;
	appliedFieldMappings?: Array<Out_FieldMappingAppliedOutput | null> | null;
	teamMembershipChanges?: Array<Out_TeamMembershipChangeOutput | null> | null;
} & Record<string, unknown>;
type Out_InviteCoHostOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_InvitedCoHostOutputDto | null;
} & Record<string, unknown>;
type Out_InviteDataDto = {
	token?: string | null;
	inviteLink?: string | null;
} & Record<string, unknown>;
type Out_InviteGuestsOutputDto = {
	invitedCount?: number | null;
	skippedAlreadyInvited?: number | null;
	skippedAlreadyRegistered?: number | null;
	skippedOnCooldown?: number | null;
	skippedInvalid?: number | null;
	failedCount?: number | null;
	outcomes?: Array<Out_InviteOutcomeOutputDto | null> | null;
} & Record<string, unknown>;
type Out_InviteGuestsOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_InviteGuestsOutputDto | null;
} & Record<string, unknown>;
type Out_InviteOutcomeOutputDto = {
	email?: string | null;
	reason?:
		| 'invited'
		| 'already-invited'
		| 'already-registered'
		| 'cooldown'
		| 'invalid-format'
		| 'undeliverable'
		| 'duplicate'
		| 'failed'
		| null;
} & Record<string, unknown>;
type Out_InvitedCoHostOutputDto = {
	id?: string | null;
	email?: string | null;
	status?: 'PENDING' | 'ACCEPTED' | 'DECLINED' | null;
} & Record<string, unknown>;
type Out_LeadEnrichmentWorkflowStepOutputDto = {
	id?: number | null;
	stepNumber?: number | null;
	action?: 'lead_enrichment' | null;
	pathId?: string | null;
} & Record<string, unknown>;
type Out_LinkOutput = {
	lengthInMinutes?: number | null;
	lengthInMinutesOptions?: Array<number | null> | null;
	title?: string | null;
	slug?: string | null;
	description?: string | null;
	locations?: Array<
		| Out_OutputAddressLocation_2024_06_14
		| Out_OutputLinkLocation_2024_06_14
		| Out_OutputIntegrationLocation_2024_06_14
		| Out_OutputPhoneLocation_2024_06_14
		| Out_OutputOrganizersDefaultAppLocation_2024_06_14
		| Out_OutputUnknownLocation_2024_06_14
		| null
	> | null;
	disableGuests?: boolean | null;
	slotInterval?: number | null;
	minimumBookingNotice?: number | null;
	beforeEventBuffer?: number | null;
	afterEventBuffer?: number | null;
	recurrence?: Out_Recurrence_2024_06_14 | null;
	metadata?: Record<string, unknown> | null;
	price?: number | null;
	currency?: string | null;
	lockTimeZoneToggleOnBookingPage?: boolean | null;
	seatsPerTimeSlot?: number | null;
	forwardParamsSuccessRedirect?: boolean | null;
	successRedirectUrl?: string | null;
	isInstantEvent?: boolean | null;
	seatsShowAvailabilityCount?: boolean | null;
	scheduleId?: number | null;
	bookingLimitsCount?:
		| Out_BaseBookingLimitsCount_2024_06_14
		| Out_Disabled_2024_06_14
		| null;
	bookerActiveBookingsLimit?: Out_BookerActiveBookingsLimitOutput_2024_06_14 | null;
	onlyShowFirstAvailableSlot?: boolean | null;
	bookingLimitsDuration?:
		| Out_BaseBookingLimitsDuration_2024_06_14
		| Out_Disabled_2024_06_14
		| null;
	bookingWindow?:
		| Out_BusinessDaysWindow_2024_06_14
		| Out_CalendarDaysWindow_2024_06_14
		| Out_RangeWindow_2024_06_14
		| null;
	bookerLayouts?: Out_BookerLayouts_2024_06_14 | null;
	confirmationPolicy?:
		| Out_BaseConfirmationPolicy_2024_06_14
		| Out_Disabled_2024_06_14
		| null;
	bookingProposalCount?: number | null;
	requiresBookerEmailVerification?: boolean | null;
	skipAttendeeEmailDeliverabilityCheck?: boolean | null;
	emailSettings?: Out_EmailSettings_2024_06_14 | null;
	hideCalendarNotes?: boolean | null;
	color?: Out_EventTypeColor_2024_06_14 | null;
	seats?: Out_Seats_2024_06_14 | null;
	offsetStart?: number | null;
	customName?: string | null;
	destinationCalendar?: Out_DestinationCalendar_2024_06_14 | null;
	useDestinationCalendarEmail?: boolean | null;
	hideCalendarEventDetails?: boolean | null;
	hideOrganizerEmail?: boolean | null;
	calVideoSettings?: Out_CalVideoSettings | null;
	hidden?: boolean | null;
	bookingRequiresAuthentication?: boolean | null;
	disableCancelling?: Out_DisableCancellingOutput_2024_06_14 | null;
	disableRescheduling?: Out_DisableReschedulingOutput_2024_06_14 | null;
	interfaceLanguage?: string | null;
	weekStart?: string | null;
	allowReschedulingPastBookings?: boolean | null;
	allowReschedulingCancelledBookings?: boolean | null;
	showOptimizedSlots?: boolean | null;
	useIsolatedAvailability?: boolean | null;
	privateNoteEnabled?: boolean | null;
	privateNoteMode?: Out_PrivateNoteMode | null;
	privateNoteTemplate?: string | null;
	ownerId?: number | null;
	users?: Array<Out_User_2024_06_14 | null> | null;
	bookingUrl?: string | null;
	bookingFields?: Array<
		| (
				| Out_SystemFullNameFieldOutput_2026_06_12
				| Out_SystemSplitNameFieldOutput_2026_06_12
		  )
		| Out_SystemEmailFieldOutput_2026_06_12
		| Out_SystemLocationFieldOutput_2026_06_12
		| Out_SystemTitleFieldOutput_2026_06_12
		| Out_SystemNotesFieldOutput_2026_06_12
		| Out_SystemGuestsFieldOutput_2026_06_12
		| Out_SystemRescheduleReasonFieldOutput_2026_06_12
		| Out_SystemAttendeePhoneFieldOutput_2026_06_12
		| Out_SystemSmsReminderFieldOutput_2026_06_12
		| Out_SystemAiAgentPhoneFieldOutput_2026_06_12
		| (
				| Out_CustomEmailFieldOutput_2026_06_12
				| Out_CustomPhoneFieldOutput_2026_06_12
				| Out_CustomAddressFieldOutput_2026_06_12
				| Out_CustomShortTextFieldOutput_2026_06_12
				| Out_CustomNumberFieldOutput_2026_06_12
				| Out_CustomLongTextFieldOutput_2026_06_12
				| Out_CustomSelectFieldOutput_2026_06_12
				| Out_CustomMultiSelectFieldOutput_2026_06_12
				| Out_CustomMultiEmailFieldOutput_2026_06_12
				| Out_CustomCheckboxGroupFieldOutput_2026_06_12
				| Out_CustomRadioGroupFieldOutput_2026_06_12
				| Out_CustomCheckboxFieldOutput_2026_06_12
				| Out_CustomUrlFieldOutput_2026_06_12
		  )
		| Out_UnknownBookingFieldOutput_2026_06_12
		| null
	> | null;
	crm?: Out_CrmSettingsOutput_2026_06_12 | null;
	uuid?: string | null;
	parentLinkUid?: string | null;
} & Record<string, unknown>;
type Out_ListContactSuggestionsOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_ContactSuggestionOutput | null> | null;
	pagination?: Out_ContactsCursorPaginationMetaDto | null;
} & Record<string, unknown>;
type Out_ListContactTagsOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_ContactTagWithCountOutput | null> | null;
	pagination?: Out_ContactsCursorPaginationMetaDto | null;
} & Record<string, unknown>;
type Out_ListContactsOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Array<
		Out_CalUserContactOutput | Out_NonCalUserContactOutput | null
	> | null;
	pagination?: Out_ContactsCursorPaginationMetaDto | null;
} & Record<string, unknown>;
type Out_ListDiscoverFavoritesData = {
	favorites?: Array<Out_DiscoverFavoriteOutput | null> | null;
} & Record<string, unknown>;
type Out_ListDiscoverFavoritesOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_ListDiscoverFavoritesData | null;
} & Record<string, unknown>;
type Out_LocationOption = {
	label?: string | null;
	value?: string | null;
	icon?: string | null;
	disabled?: boolean | null;
} & Record<string, unknown>;
type Out_MarkAbsentBookingOutput_2024_08_13 = {
	status?: 'success' | 'error' | null;
	data?:
		| Out_BookingOutput_2024_08_13
		| Out_RecurringBookingOutput_2024_08_13
		| null;
} & Record<string, unknown>;
type Out_MeOrgOutput = {
	isPlatform?: boolean | null;
	id?: number | null;
} & Record<string, unknown>;
type Out_MeOutput = {
	id?: number | null;
	uuid?: string | null;
	username?: string | null;
	email?: string | null;
	name?: string | null;
	avatarUrl?: string | null;
	bio?: string | null;
	timeFormat?: number | null;
	defaultScheduleId?: number | null;
	weekStart?: string | null;
	timeZone?: string | null;
	locale?: string | null;
	organizationId?: number | null;
	organization?: Out_MeOrgOutput | null;
} & Record<string, unknown>;
type Out_MembershipUserOutputDto = {
	uuid?: string | null;
	avatarUrl?: string | null;
	username?: string | null;
	name?: string | null;
	email?: string | null;
	bio?: string | null;
	metadata?: Record<string, unknown> | null;
} & Record<string, unknown>;
type Out_MessageCountsOutputDto = {
	sentCount?: number | null;
	failedCount?: number | null;
	textedCount?: number | null;
	textFailedCount?: number | null;
	skippedPhoneCount?: number | null;
	skippedUnsubscribedCount?: number | null;
} & Record<string, unknown>;
type Out_MessageOutputDto = {
	id?: string | null;
	segment?: 'GOING' | 'MAYBE' | 'PENDING' | null;
	createdAt?: string | null;
	sender?: Out_MessageSenderOutputDto | null;
	status?:
		| 'SCHEDULED'
		| 'SENDING'
		| 'SENT'
		| 'PARTIALLY_SENT'
		| 'NOT_SENT'
		| 'NOT_SENT_EVENT_UNSENDABLE'
		| 'CANCELLED'
		| null;
	scheduledAt?: string | null;
	counts?: Out_MessageCountsOutputDto | null;
} & Record<string, unknown>;
type Out_MessageSenderOutputDto = {
	id?: number | null;
	name?: string | null;
} & Record<string, unknown>;
type Out_MessagesOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_MessageOutputDto | null> | null;
	pagination?: Out_EventsCursorPaginationMetaDto | null;
} & Record<string, unknown>;
type Out_MicrosoftDelegationCredentialOutput = {
	id?: string | null;
	enabled?: boolean | null;
	domain?: string | null;
	organizationId?: number | null;
	workspacePlatform?: Out_WorkspacePlatformDto | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	optOutAutoSecretRotation?: boolean | null;
	secretRotationBlocked?: boolean | null;
	secret?: Out_SecretDto | null;
	pendingSecret?: Out_PendingSecretDto | null;
	secretRotationErrorCode?: string | null;
} & Record<string, unknown>;
type Out_MicrosoftDelegationCredentialWithClientIdOutput = {
	id?: string | null;
	enabled?: boolean | null;
	domain?: string | null;
	organizationId?: number | null;
	workspacePlatform?: Out_WorkspacePlatformDto | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	optOutAutoSecretRotation?: boolean | null;
	secretRotationBlocked?: boolean | null;
	secret?: Out_SecretDto | null;
	pendingSecret?: Out_PendingSecretDto | null;
	secretRotationErrorCode?: string | null;
	serviceAccountClientId?: string | null;
} & Record<string, unknown>;
type Out_MultiSelectAttribute = {
	id?: string | null;
	name?: string | null;
	type?: string | null;
	options?: Array<Out_MultiSelectAttributeOption | null> | null;
} & Record<string, unknown>;
type Out_MultiSelectAttributeOption = {
	optionId?: string | null;
	option?: string | null;
} & Record<string, unknown>;
type Out_NamedAllowlistServiceOutput = {
	direction?: 'ingress-to-cal' | 'egress-from-cal' | null;
	ipv4?: Array<string | null> | null;
	name?: string | null;
} & Record<string, unknown>;
type Out_NonCalUserContactOutput = {
	type?: 'nonCalUser' | null;
	id?: string | null;
	name?: string | null;
	email?: string | null;
	tags?: Array<Out_ContactTagOutput | null> | null;
} & Record<string, unknown>;
type Out_NoticeThreshold_2024_06_14 = {
	unit?: 'minutes' | 'hours' | null;
	count?: number | null;
} & Record<string, unknown>;
type Out_NumberAttribute = {
	id?: string | null;
	name?: string | null;
	type?: string | null;
	option?: number | null;
	optionId?: string | null;
} & Record<string, unknown>;
type Out_OnboardingData = {
	username?: string | null;
	completedOnboarding?: boolean | null;
} & Record<string, unknown>;
type Out_OnboardingOutput = {
	status?: 'success' | null;
	data?: Out_OnboardingData | null;
} & Record<string, unknown>;
type Out_OptionOutput = {
	id?: string | null;
	attributeId?: string | null;
	value?: string | null;
	slug?: string | null;
} & Record<string, unknown>;
type Out_OrgMeTeamsOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_OrgTeamOutputDto | null> | null;
} & Record<string, unknown>;
type Out_OrgRoleOutput = {
	id?: string | null;
	name?: string | null;
	color?: string | null;
	description?: string | null;
	organizationId?: number | null;
	type?: 'SYSTEM' | 'CUSTOM' | null;
	permissions?: Array<
		| '*.*'
		| 'role.create'
		| 'role.read'
		| 'role.readTeamRoles'
		| 'role.readOrgRoles'
		| 'role.update'
		| 'role.delete'
		| 'eventType.create'
		| 'eventType.read'
		| 'eventType.readTeamEventTypes'
		| 'eventType.readOrgEventTypes'
		| 'eventType.update'
		| 'eventType.delete'
		| 'calEvent.create'
		| 'calEvent.read'
		| 'calEvent.update'
		| 'calEvent.delete'
		| 'team.create'
		| 'team.read'
		| 'team.readOrgTeams'
		| 'team.readTeamSettings'
		| 'team.readConferencing'
		| 'team.readVerifiedResources'
		| 'team.readMemberships'
		| 'team.update'
		| 'team.delete'
		| 'team.invite'
		| 'team.remove'
		| 'team.listMembers'
		| 'team.listMembersPrivate'
		| 'team.changeMemberRole'
		| 'team.impersonate'
		| 'organization.create'
		| 'organization.read'
		| 'organization.readMemberships'
		| 'organization.readManagedOrganizations'
		| 'organization.readDelegationCredentials'
		| 'organization.listMembers'
		| 'organization.listMembersPrivate'
		| 'organization.readMemberAuditLogs'
		| 'organization.invite'
		| 'organization.remove'
		| 'organization.manageBilling'
		| 'organization.changeMemberRole'
		| 'organization.impersonate'
		| 'organization.passwordReset'
		| 'organization.editUsers'
		| 'organization.update'
		| 'organization.delete'
		| 'booking.read'
		| 'booking.readOrgBookings'
		| 'booking.readRecordings'
		| 'booking.update'
		| 'booking.updateOrgBookings'
		| 'booking.reassignOrgPastBookings'
		| 'booking.readOrgAuditLogs'
		| 'insights.read'
		| 'insights.readBookings'
		| 'insights.readRouting'
		| 'insights.readOutOfOffice'
		| 'insights.readRouterPosition'
		| 'insights.readRoutingAvailability'
		| 'insights.readCallHistory'
		| 'insights.readWrongRouting'
		| 'insights.receiveMonthlyDigest'
		| 'workflow.create'
		| 'workflow.read'
		| 'workflow.readTeamWorkflows'
		| 'workflow.update'
		| 'workflow.delete'
		| 'organization.attributes.read'
		| 'organization.attributes.update'
		| 'organization.attributes.delete'
		| 'organization.attributes.create'
		| 'organization.attributes.readSyncHistory'
		| 'organization.attributes.editUsers'
		| 'organization.attributes.readAuditLogs'
		| 'routingForm.create'
		| 'routingForm.read'
		| 'routingForm.readTeamRoutingForms'
		| 'routingForm.readOrgRoutingForms'
		| 'routingForm.update'
		| 'routingForm.delete'
		| 'routingForm.readOrgAuditLogs'
		| 'routingForm.readResponsePii'
		| 'webhook.create'
		| 'webhook.read'
		| 'webhook.readOrgWebhooks'
		| 'webhook.update'
		| 'webhook.delete'
		| 'availability.readTeamAvailability'
		| 'availability.readOrgAvailability'
		| 'availability.updateTeamAvailability'
		| 'availability.updateOrgAvailability'
		| 'availability.readOrgAuditLogs'
		| 'ooo.readOrgOoo'
		| 'watchlist.create'
		| 'watchlist.read'
		| 'watchlist.update'
		| 'watchlist.delete'
		| 'featureOptIn.read'
		| 'featureOptIn.update'
		| 'organization.customDomain.create'
		| 'organization.customDomain.read'
		| 'organization.customDomain.update'
		| 'organization.customDomain.delete'
		| 'app.read'
		| 'discover.read'
		| 'tag.create'
		| 'tag.update'
		| 'tag.delete'
		| 'savedView.create'
		| 'savedView.update'
		| 'savedView.delete'
		| null
	> | null;
	createdAt?: string | null;
	updatedAt?: string | null;
} & Record<string, unknown>;
type Out_OrgTeamMembershipOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_TeamMembershipOutput | null;
} & Record<string, unknown>;
type Out_OrgTeamMembershipsOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_TeamMembershipOutput | null> | null;
} & Record<string, unknown>;
type Out_OrgTeamOutputDto = {
	id?: number | null;
	parentId?: number | null;
	name?: string | null;
	slug?: string | null;
	logoUrl?: string | null;
	calVideoLogo?: string | null;
	appLogo?: string | null;
	appIconLogo?: string | null;
	bio?: string | null;
	hideBranding?: boolean | null;
	isOrganization?: boolean | null;
	isPrivate?: boolean | null;
	hideBookATeamMember?: boolean | null;
	metadata?: Record<string, unknown> | null;
	theme?: string | null;
	brandColor?: string | null;
	darkBrandColor?: string | null;
	bannerUrl?: string | null;
	timeFormat?: number | null;
	timeZone?: string | null;
	weekStart?: string | null;
} & Record<string, unknown>;
type Out_OrgTeamOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_OrgTeamOutputDto | null;
} & Record<string, unknown>;
type Out_OrgTeamsOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_OrgTeamOutputDto | null> | null;
} & Record<string, unknown>;
type Out_OrganizationCalendarInviteTemplateOutput = {
	mode?: 'inherit' | 'custom' | null;
	template?: string | null;
} & Record<string, unknown>;
type Out_OrganizationCalendarInvitesDataOutput = {
	host?: Out_OrganizationCalendarInviteTemplateOutput | null;
	guest?: Out_OrganizationCalendarInviteTemplateOutput | null;
} & Record<string, unknown>;
type Out_OrganizationCalendarInvitesOutput = {
	status?: 'success' | null;
	data?: Out_OrganizationCalendarInvitesDataOutput | null;
} & Record<string, unknown>;
type Out_OrganizationMembershipOutput = {
	id?: number | null;
	userId?: number | null;
	teamId?: number | null;
	accepted?: boolean | null;
	role?: 'MEMBER' | 'OWNER' | 'ADMIN' | null;
	disableImpersonation?: boolean | null;
	user?: Out_MembershipUserOutputDto | null;
	attributes?: Array<
		| Out_TextAttribute
		| Out_DateAttribute
		| Out_NumberAttribute
		| Out_SingleSelectAttribute
		| Out_MultiSelectAttribute
		| null
	> | null;
} & Record<string, unknown>;
type Out_OrganizationSecondaryDomainOutput = {
	id?: number | null;
	domain?: string | null;
	usernameSuffix?: string | null;
	verified?: boolean | null;
	verifiedAt?: string | null;
	createdAt?: string | null;
	verificationRecord?: Out_SecondaryDomainVerificationRecordOutput | null;
} & Record<string, unknown>;
type Out_OrganizationSecondaryDomainResponseOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_OrganizationSecondaryDomainOutput | null;
} & Record<string, unknown>;
type Out_OrganizationSecondaryDomainsResponseOutput = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_OrganizationSecondaryDomainOutput | null> | null;
} & Record<string, unknown>;
type Out_OrganizationUserMembershipOutput = {
	id?: number | null;
	accepted?: boolean | null;
} & Record<string, unknown>;
type Out_OutputAddressLocation_2024_06_14 = {
	type?: string | null;
	address?: string | null;
	public?: boolean | null;
} & Record<string, unknown>;
type Out_OutputIntegrationLocation_2024_06_14 = {
	type?: string | null;
	integration?:
		| 'cal-video'
		| 'google-meet'
		| 'zoom'
		| 'whereby-video'
		| 'whatsapp-video'
		| 'webex-video'
		| 'telegram-video'
		| 'tandem'
		| 'sylaps-video'
		| 'skype-video'
		| 'sirius-video'
		| 'signal-video'
		| 'shimmer-video'
		| 'salesroom-video'
		| 'roam-video'
		| 'riverside-video'
		| 'ping-video'
		| 'office365-video'
		| 'mirotalk-video'
		| 'jitsi'
		| 'jelly-video'
		| 'jelly-conferencing'
		| 'huddle'
		| 'facetime-video'
		| 'element-call-video'
		| 'eightxeight-video'
		| 'discord-video'
		| 'demodesk-video'
		| 'campfire-video'
		| null;
	link?: string | null;
	credentialId?: number | null;
} & Record<string, unknown>;
type Out_OutputLinkLocation_2024_06_14 = {
	type?: string | null;
	link?: string | null;
	public?: boolean | null;
} & Record<string, unknown>;
type Out_OutputOrganizersDefaultAppLocation_2024_06_14 = {
	type?: string | null;
} & Record<string, unknown>;
type Out_OutputPhoneLocation_2024_06_14 = {
	type?: string | null;
	phone?: string | null;
	public?: boolean | null;
} & Record<string, unknown>;
type Out_OutputUnknownLocation_2024_06_14 = {
	type?: string | null;
	location?: string | null;
} & Record<string, unknown>;
type Out_PaginationMeta = {
	hasMore?: boolean | null;
	nextCursor?: string | null;
} & Record<string, unknown>;
type Out_PaginationMetaDto = {
	totalItems?: number | null;
	remainingItems?: number | null;
	returnedItems?: number | null;
	itemsPerPage?: number | null;
	currentPage?: number | null;
	totalPages?: number | null;
	hasNextPage?: boolean | null;
	hasPreviousPage?: boolean | null;
} & Record<string, unknown>;
type Out_PathsWorkflowStepOutputDto = {
	id?: number | null;
	stepNumber?: number | null;
	action?: 'paths' | null;
	paths?: Array<Out_WorkflowStepPathOutputDto | null> | null;
	pathId?: string | null;
} & Record<string, unknown>;
type Out_PathsWorkflowStepOutputDto_2026_09_22 = {
	id?: number | null;
	stepNumber?: number | null;
	action?: 'paths' | null;
	pathId?: string | null;
	paths?: Array<Out_WorkflowStepPathOutputDto_2026_09_22 | null> | null;
} & Record<string, unknown>;
type Out_PendingSecretDto = {
	createdAt?: string | null;
	expiresAt?: string | null;
} & Record<string, unknown>;
type Out_Primary = {
	externalId?: string | null;
	integration?: string | null;
	name?: string | null;
	primary?: boolean | null;
	readOnly?: boolean | null;
	email?: string | null;
	isSelected?: boolean | null;
	credentialId?: number | null;
	delegationCredentialId?: string | null;
} & Record<string, unknown>;
type Out_PrivateNoteMode = 'duplicate_event' | 'separate_events';
type Out_ProfileOutput = {
	id?: number | null;
	organizationId?: number | null;
	userId?: number | null;
	username?: string | null;
} & Record<string, unknown>;
type Out_PublicEventTypeSequenceOutput = {
	uid?: string | null;
	title?: string | null;
	description?: string | null;
	totalLengthMinutes?: number | null;
	segments?: Array<Out_PublicEventTypeSequenceSegmentOutput | null> | null;
	bookingFields?: Array<
		| (
				| Out_SystemFullNameFieldOutput_2026_06_12
				| Out_SystemSplitNameFieldOutput_2026_06_12
		  )
		| Out_SystemEmailFieldOutput_2026_06_12
		| Out_SystemLocationFieldOutput_2026_06_12
		| Out_SystemTitleFieldOutput_2026_06_12
		| Out_SystemNotesFieldOutput_2026_06_12
		| Out_SystemGuestsFieldOutput_2026_06_12
		| Out_SystemRescheduleReasonFieldOutput_2026_06_12
		| Out_SystemAttendeePhoneFieldOutput_2026_06_12
		| Out_SystemSmsReminderFieldOutput_2026_06_12
		| Out_SystemAiAgentPhoneFieldOutput_2026_06_12
		| (
				| Out_CustomEmailFieldOutput_2026_06_12
				| Out_CustomPhoneFieldOutput_2026_06_12
				| Out_CustomAddressFieldOutput_2026_06_12
				| Out_CustomShortTextFieldOutput_2026_06_12
				| Out_CustomNumberFieldOutput_2026_06_12
				| Out_CustomLongTextFieldOutput_2026_06_12
				| Out_CustomSelectFieldOutput_2026_06_12
				| Out_CustomMultiSelectFieldOutput_2026_06_12
				| Out_CustomMultiEmailFieldOutput_2026_06_12
				| Out_CustomCheckboxGroupFieldOutput_2026_06_12
				| Out_CustomRadioGroupFieldOutput_2026_06_12
				| Out_CustomCheckboxFieldOutput_2026_06_12
				| Out_CustomUrlFieldOutput_2026_06_12
		  )
		| Out_UnknownBookingFieldOutput_2026_06_12
		| null
	> | null;
} & Record<string, unknown>;
type Out_PublicEventTypeSequenceResponseOutput = {
	status?: 'success' | null;
	data?: Out_PublicEventTypeSequenceOutput | null;
} & Record<string, unknown>;
type Out_PublicEventTypeSequenceSegmentOutput = {
	position?: number | null;
	title?: string | null;
	lengthMinutes?: number | null;
	schedulingType?: 'collective' | 'roundRobin' | null;
	fixedHosts?: Array<Out_EventTypeSequenceHostOutput | null> | null;
} & Record<string, unknown>;
type Out_RangeSlotsOutput_2024_09_04 = Record<string, unknown>;
type Out_RangeWindow_2024_06_14 = {
	type?: 'range' | null;
	value?: Array<string | null> | null;
	disabled?: boolean | null;
} & Record<string, unknown>;
type Out_RawValueFieldValue_2024_06_14 = {
	type?: 'rawValue' | null;
	value?: string | null;
} & Record<string, unknown>;
type Out_RawValuesFieldValue_2024_06_14 = {
	type?: 'rawValues' | null;
	values?: Array<string | null> | null;
} & Record<string, unknown>;
type Out_ReassignBookingOutput_2024_08_13 = {
	status?: 'success' | 'error' | null;
	data?: Out_ReassignedBookingOutput_2026_02_25 | null;
} & Record<string, unknown>;
type Out_ReassignBookingOutput_2026_02_25 = {
	status?: 'success' | 'error' | null;
	data?: Out_ReassignedBookingOutput_2026_02_25 | null;
} & Record<string, unknown>;
type Out_ReassignedBookingOutput_2026_02_25 = {
	bookingUid?: string | null;
	reassignedTo?: Out_ReassignedToOutput_2026_02_25 | null;
} & Record<string, unknown>;
type Out_ReassignedToOutput_2026_02_25 = {
	id?: number | null;
	uuid?: string | null;
	name?: string | null;
	email?: string | null;
	displayEmail?: string | null;
} & Record<string, unknown>;
type Out_RecordDiscoverServiceRequestData = {
	recorded?: boolean | null;
	service?: string | null;
	notify?: 'account_email' | null;
	matchedProviders?:
		| 'nearby_and_online'
		| 'nearby'
		| 'online_only'
		| 'none'
		| null;
} & Record<string, unknown>;
type Out_RecordDiscoverServiceRequestOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_RecordDiscoverServiceRequestData | null;
} & Record<string, unknown>;
type Out_RecordingItem = {
	id?: string | null;
	roomName?: string | null;
	startTs?: number | null;
	status?: string | null;
	maxParticipants?: number | null;
	duration?: number | null;
	shareToken?: string | null;
	downloadLink?: string | null;
	error?: string | null;
} & Record<string, unknown>;
type Out_Recurrence_2024_06_14 = {
	interval?: number | null;
	occurrences?: number | null;
	frequency?: 'yearly' | 'monthly' | 'weekly' | null;
	disabled?: boolean | null;
} & Record<string, unknown>;
type Out_RecurringBookingOutput_2024_08_13 = {
	id?: number | null;
	uid?: string | null;
	title?: string | null;
	description?: string | null;
	hosts?: Array<Out_BookingHost | null> | null;
	status?:
		| 'cancelled'
		| 'accepted'
		| 'rejected'
		| 'pending'
		| 'awaiting_host'
		| null;
	cancellationReason?: string | null;
	cancelledByEmail?: string | null;
	reschedulingReason?: string | null;
	rescheduledByEmail?: string | null;
	rescheduledFromUid?: string | null;
	rescheduledToUid?: string | null;
	start?: string | null;
	end?: string | null;
	duration?: number | null;
	eventTypeId?: number | null;
	eventType?: Out_EventType | null;
	eventUuid?: string | null;
	meetingUrl?: string | null;
	location?: string | null;
	absentHost?: boolean | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	metadata?: Record<string, string> | null;
	rating?: number | null;
	icsUid?: string | null;
	attendees?: Array<Out_BookingAttendee | null> | null;
	guests?: Array<string | null> | null;
	bookingFieldsResponses?: Record<string, unknown> | null;
	recurringBookingUid?: string | null;
} & Record<string, unknown>;
type Out_RegistrationCountsOutputDto = {
	pendingApproval?: number | null;
	waitlisted?: number | null;
	pendingPayment?: number | null;
	offerExpired?: number | null;
	declined?: number | null;
	cancelled?: number | null;
	confirmed?: number | null;
	going?: number | null;
	checkedIn?: number | null;
	rsvpResponses?: Out_RegistrationRsvpCountsOutputDto | null;
	byLocation?: Array<Out_RegistrationLocationCountOutputDto | null> | null;
} & Record<string, unknown>;
type Out_RegistrationCountsOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_RegistrationCountsOutputDto | null;
} & Record<string, unknown>;
type Out_RegistrationDecisionOutcomeOutputDto = {
	kind?:
		| 'confirmed'
		| 'payment_pending'
		| 'declined'
		| 'waitlisted'
		| 'event_full_offer_waitlist'
		| null;
	registration?: Out_RegistrationOutputDto | null;
} & Record<string, unknown>;
type Out_RegistrationDecisionOutcomeOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_RegistrationDecisionOutcomeOutputDto | null;
} & Record<string, unknown>;
type Out_RegistrationLocationCountOutputDto = {
	locationId?: string | null;
	count?: number | null;
} & Record<string, unknown>;
type Out_RegistrationOutputDto = {
	id?: string | null;
	name?: string | null;
	email?: string | null;
	phoneNumber?: string | null;
	status?:
		| 'PENDING_APPROVAL'
		| 'WAITLISTED'
		| 'PENDING_PAYMENT'
		| 'PENDING_CONFIRMATION'
		| 'OFFER_EXPIRED'
		| 'CONFIRMED'
		| 'DECLINED'
		| 'CANCELLED'
		| 'RESERVED'
		| null;
	rsvpResponse?: 'YES' | 'NO' | 'MAYBE' | null;
	responses?: Record<string, unknown> | null;
	locationId?: string | null;
	createdAt?: string | null;
	checkedInAt?: string | null;
	checkedInByUserId?: number | null;
} & Record<string, unknown>;
type Out_RegistrationRsvpCountsOutputDto = {
	yes?: number | null;
	no?: number | null;
	maybe?: number | null;
} & Record<string, unknown>;
type Out_RemoveAppPushSubscriptionResponseDto = {
	status?: 'success' | 'error' | null;
	message?: string | null;
} & Record<string, unknown>;
type Out_RemoveContactOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_RemovedContactOutput | null;
} & Record<string, unknown>;
type Out_RemoveImessageSubscriptionResponseDto = {
	status?: 'success' | 'error' | null;
	message?: string | null;
} & Record<string, unknown>;
type Out_RemoveSlackSubscriptionResponseDto = {
	status?: 'success' | 'error' | null;
	message?: string | null;
} & Record<string, unknown>;
type Out_RemoveTelegramSubscriptionResponseDto = {
	status?: 'success' | 'error' | null;
	message?: string | null;
} & Record<string, unknown>;
type Out_RemovedContactOutput = {
	id?: string | null;
} & Record<string, unknown>;
type Out_ReportFeedbackOutput = {
	saved?: boolean | null;
} & Record<string, unknown>;
type Out_ReportOrgBookingData = {
	success?: boolean | null;
	message?: string | null;
	bookingUid?: string | null;
	reportedCount?: number | null;
	cancelledCount?: number | null;
} & Record<string, unknown>;
type Out_ReportOrgBookingOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_ReportOrgBookingData | null;
} & Record<string, unknown>;
type Out_RequestEmailVerificationOutput = {
	status?: 'success' | 'error' | null;
} & Record<string, unknown>;
type Out_RequestPhoneVerificationOutput = {
	status?: 'success' | 'error' | null;
} & Record<string, unknown>;
type Out_RequestRescheduleOutput_2024_08_13 = {
	status?: 'success' | 'error' | null;
} & Record<string, unknown>;
type Out_RescheduleBookingOutput_2024_08_13 = {
	status?: 'success' | 'error' | null;
	data?:
		| Out_BookingOutput_2024_08_13
		| Out_RecurringBookingOutput_2024_08_13
		| Out_CreateSeatedBookingOutput_2024_08_13
		| Out_CreateRecurringSeatedBookingOutput_2024_08_13
		| null;
} & Record<string, unknown>;
type Out_ReserveSlotOutputResponse_2024_09_04 = {
	status?: 'success' | 'error' | null;
	data?: Out_ReserveSlotOutput_2024_09_04 | null;
} & Record<string, unknown>;
type Out_ReserveSlotOutput_2024_09_04 = {
	eventTypeId?: number | null;
	slotStart?: string | null;
	slotEnd?: string | null;
	slotDuration?: number | null;
	reservationUid?: string | null;
	reservationDuration?: number | null;
	reservationUntil?: string | null;
} & Record<string, unknown>;
type Out_ResetDelegationCredentialRotationOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_MicrosoftDelegationCredentialOutput | null;
} & Record<string, unknown>;
type Out_ResponseSlotsOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_ResponseSlotsOutputData | null;
} & Record<string, unknown>;
type Out_ResponseSlotsOutputData = {
	eventTypeId?: number | null;
	slots?: Out_SlotsOutput_2024_09_04 | Out_RangeSlotsOutput_2024_09_04 | null;
} & Record<string, unknown>;
type Out_Routing = {
	queuedResponseId?: string | null;
	responseId?: number | null;
	teamMemberIds?: Array<number | null> | null;
	teamMemberEmail?: string | null;
	skipContactOwner?: boolean | null;
	crmAppSlug?: string | null;
	crmOwnerRecordType?: string | null;
	crmRecordOwnerFallbackTeamMemberIds?: Array<number | null> | null;
	crmRecordOwnerFallbackMode?: 'relationship' | 'attributeRules' | null;
} & Record<string, unknown>;
type Out_RoutingFormOutput = {
	name?: string | null;
	description?: string | null;
	position?: number | null;
	routes?: Record<string, unknown> | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	fields?: Record<string, unknown> | null;
	userId?: number | null;
	teamId?: number | null;
	disabled?: boolean | null;
	settings?: Record<string, unknown> | null;
	id?: string | null;
} & Record<string, unknown>;
type Out_RoutingFormResponseOutput = {
	id?: number | null;
	formId?: string | null;
	formFillerId?: string | null;
	routedToBookingUid?: string | null;
	response?: Record<string, unknown> | null;
	createdAt?: string | null;
} & Record<string, unknown>;
type Out_RoutingFormWorkflowActivationOutputDto = {
	isActiveOnAllRoutingForms?: boolean | null;
	activeOnRoutingFormIds?: Array<string | null> | null;
} & Record<string, unknown>;
type Out_RoutingFormWorkflowOutput = {
	id?: number | null;
	name?: string | null;
	userId?: number | null;
	teamId?: number | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	type?: 'routing-form' | null;
	activation?: Out_RoutingFormWorkflowActivationOutputDto | null;
	trigger?: Out_RoutingFormWorkflowTriggerOutputDto | null;
	steps?: Array<
		| Out_RoutingFormWorkflowStepOutputDto
		| Out_PathsWorkflowStepOutputDto
		| Out_FilterWorkflowStepOutputDto
		| Out_DelayWorkflowStepOutputDto
		| Out_LeadEnrichmentWorkflowStepOutputDto
		| null
	> | null;
} & Record<string, unknown>;
type Out_RoutingFormWorkflowStepOutputDto = {
	id?: number | null;
	stepNumber?: number | null;
	recipient?: 'const' | 'attendee' | 'email' | 'phone_number' | null;
	email?: string | null;
	phone?: string | null;
	phoneRequired?: boolean | null;
	template?:
		| 'reminder'
		| 'custom'
		| 'rescheduled'
		| 'completed'
		| 'rating'
		| 'cancelled'
		| null;
	includeCalendarEvent?: boolean | null;
	skipNoShowAttendees?: boolean | null;
	sender?: string | null;
	message?: Out_WorkflowMessageOutputDto | null;
	autoTranslateEnabled?: boolean | null;
	sourceLocale?:
		| (
				| 'ar'
				| 'ca'
				| 'de'
				| 'es'
				| 'eu'
				| 'he'
				| 'id'
				| 'ja'
				| 'lv'
				| 'pl'
				| 'ro'
				| 'sr'
				| 'th'
				| 'vi'
				| 'az'
				| 'cs'
				| 'el'
				| 'es-419'
				| 'fi'
				| 'hr'
				| 'it'
				| 'km'
				| 'nl'
				| 'pt'
				| 'ru'
				| 'sv'
				| 'tr'
				| 'zh-CN'
				| 'bg'
				| 'da'
				| 'en'
				| 'et'
				| 'fr'
				| 'hu'
				| 'iw'
				| 'ko'
				| 'no'
				| 'pt-BR'
				| 'sk'
				| 'sl'
				| 'ta'
				| 'uk'
				| 'zh-TW'
				| 'bn'
		  )
		| null;
	pathId?: string | null;
	action?:
		| 'email_attendee'
		| 'email_address'
		| 'sms_attendee'
		| 'sms_number'
		| null;
} & Record<string, unknown>;
type Out_RoutingFormWorkflowTriggerOutputDto = {
	type?: 'formSubmitted' | 'formSubmittedNoEvent' | null;
	offset?: Out_WorkflowTriggerOffsetOutputDto | null;
} & Record<string, unknown>;
type Out_RoutingTraceDataOutput_2024_08_13 = {
	steps?: Array<Out_RoutingTraceStepOutput_2024_08_13 | null> | null;
	groups?: Array<Out_RoutingTraceGroupOutput_2024_08_13 | null> | null;
	formSubmission?: Out_RoutingTraceFormSubmissionOutput_2024_08_13 | null;
} & Record<string, unknown>;
type Out_RoutingTraceFormOutput_2024_08_13 = {
	name?: string | null;
	description?: string | null;
} & Record<string, unknown>;
type Out_RoutingTraceFormResponseOutput_2024_08_13 = {
	fieldId?: string | null;
	label?: string | null;
	displayValue?: string | null;
} & Record<string, unknown>;
type Out_RoutingTraceFormSubmissionOutput_2024_08_13 = {
	form?: Out_RoutingTraceFormOutput_2024_08_13 | null;
	responses?: Array<Out_RoutingTraceFormResponseOutput_2024_08_13 | null> | null;
} & Record<string, unknown>;
type Out_RoutingTraceGroupOutput_2024_08_13 = {
	round?: string | null;
	domain?: string | null;
	steps?: Array<Out_RoutingTraceStepOutput_2024_08_13 | null> | null;
} & Record<string, unknown>;
type Out_RoutingTraceStepOutput_2024_08_13 = {
	message?: string | null;
	round?: string | null;
	domain?: string | null;
	step?: string | null;
	timestamp?: number | null;
	data?: Record<string, unknown> | null;
} & Record<string, unknown>;
type Out_RuleEvaluationOutput = {
	id?: string | null;
	runId?: string | null;
	ruleId?: string | null;
	evaluationOrder?: number | null;
	attributeKey?: string | null;
	operator?: string | null;
	expectedValue?: string | null;
	expectedValueType?: string | null;
	actualValue?: string | null;
	actualValueType?: string | null;
	passed?: boolean | null;
	createdAt?: string | null;
} & Record<string, unknown>;
type Out_ScheduleAvailabilityInput_2024_06_11 = {
	days?: Array<
		| 'Monday'
		| 'Tuesday'
		| 'Wednesday'
		| 'Thursday'
		| 'Friday'
		| 'Saturday'
		| 'Sunday'
		| null
	> | null;
	startTime?: string | null;
	endTime?: string | null;
} & Record<string, unknown>;
type Out_ScheduleOutput_2024_06_11 = {
	id?: number | null;
	ownerId?: number | null;
	name?: string | null;
	timeZone?: string | null;
	availability?: Array<Out_ScheduleAvailabilityInput_2024_06_11 | null> | null;
	isDefault?: boolean | null;
	overrides?: Array<Out_ScheduleOverrideInput_2024_06_11 | null> | null;
} & Record<string, unknown>;
type Out_ScheduleOverrideInput_2024_06_11 = {
	date?: string | null;
	startTime?: string | null;
	endTime?: string | null;
} & Record<string, unknown>;
type Out_SchedulingConfigData = {
	eventTypeId?: number | null;
	schedulingType?: 'roundRobin' | 'collective' | 'managed' | null;
	hosts?: Array<Out_SchedulingHost | null> | null;
	assignAllTeamMembers?: boolean | null;
	hostGroups?: Array<Out_SchedulingHostGroup | null> | null;
	rescheduleWithSameRoundRobinHost?: boolean | null;
	allowRRHostChoiceOnReschedule?: boolean | null;
	isRRWeightsEnabled?: boolean | null;
	maxLeadThreshold?: number | null;
	includeNoShowInRRCalculation?: boolean | null;
	crmRecordOwnerFallbackWindowHours?: number | null;
	crmRecordOwnerFallbackWindowSkipWeekends?: boolean | null;
} & Record<string, unknown>;
type Out_SchedulingHost = {
	userId?: number | null;
	name?: string | null;
	username?: string | null;
	mandatory?: boolean | null;
	priority?: ('lowest' | 'low' | 'medium' | 'high' | 'highest') | null;
	weight?: number | null;
	avatarUrl?: string | null;
	groupId?: string | null;
} & Record<string, unknown>;
type Out_SchedulingHostGroup = {
	id?: string | null;
	name?: string | null;
} & Record<string, unknown>;
type Out_SearchDiscoverListingsData = {
	areaNeeded?: boolean | null;
	areaNotFound?: boolean | null;
	totalMatches?: number | null;
	results?: Array<Out_DiscoverListingSearchResultOutput | null> | null;
	searchedArea?: string | null;
	areaSource?: 'named' | 'saved' | null;
	ignoredFilters?: Array<string | null> | null;
	widenedFrom?: string | null;
	broadenedFrom?: Out_DiscoverSearchBroadenedFromOutput | null;
	webBusinesses?: Array<Out_DiscoverWebBusinessOutput | null> | null;
} & Record<string, unknown>;
type Out_SearchDiscoverListingsOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_SearchDiscoverListingsData | null;
} & Record<string, unknown>;
type Out_SeatedAttendee = {
	name?: string | null;
	email?: string | null;
	displayEmail?: string | null;
	timeZone?: string | null;
	language?:
		| 'ar'
		| 'ca'
		| 'de'
		| 'es'
		| 'eu'
		| 'he'
		| 'id'
		| 'ja'
		| 'lv'
		| 'pl'
		| 'ro'
		| 'sr'
		| 'th'
		| 'vi'
		| 'az'
		| 'cs'
		| 'el'
		| 'es-419'
		| 'fi'
		| 'hr'
		| 'it'
		| 'km'
		| 'nl'
		| 'pt'
		| 'ru'
		| 'sv'
		| 'tr'
		| 'zh-CN'
		| 'bg'
		| 'da'
		| 'en'
		| 'et'
		| 'fr'
		| 'hu'
		| 'iw'
		| 'ko'
		| 'no'
		| 'pt-BR'
		| 'sk'
		| 'sl'
		| 'ta'
		| 'uk'
		| 'zh-TW'
		| 'bn'
		| null;
	absent?: boolean | null;
	phoneNumber?: string | null;
	seatUid?: string | null;
	createdAt?: string | null;
	bookingFieldsResponses?: Record<string, unknown> | null;
	metadata?: Record<string, string> | null;
	status?: 'cancelled' | null;
	confirmationStatus?: 'pending' | 'accepted' | 'rejected' | null;
} & Record<string, unknown>;
type Out_Seats_2024_06_14 = {
	seatsPerTimeSlot?: number | null;
	showAttendeeInfo?: boolean | null;
	showAvailabilityCount?: boolean | null;
	disabled?: boolean | null;
} & Record<string, unknown>;
type Out_SecondaryDomainVerificationRecordOutput = {
	type?: 'TXT' | null;
	name?: string | null;
	value?: string | null;
} & Record<string, unknown>;
type Out_SecretDto = {
	expiresAt?: string | null;
} & Record<string, unknown>;
type Out_SelectedCalendarOutputDto = {
	userId?: number | null;
	integration?: string | null;
	externalId?: string | null;
	credentialId?: number | null;
} & Record<string, unknown>;
type Out_SelectedCalendarOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_SelectedCalendarOutputDto | null;
} & Record<string, unknown>;
type Out_SendMessageOutputDto = {
	id?: string | null;
	status?: 'QUEUED' | 'FAILED_TO_QUEUE' | null;
	scheduledAt?: string | null;
	recipientCount?: number | null;
	textRecipientCount?: number | null;
	skippedPhoneCount?: number | null;
} & Record<string, unknown>;
type Out_SendMessageOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_SendMessageOutputDto | null;
} & Record<string, unknown>;
type Out_SendVerificationEmailData = {
	sent?: boolean | null;
} & Record<string, unknown>;
type Out_SendVerificationEmailOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_SendVerificationEmailData | null;
} & Record<string, unknown>;
type Out_SequenceBookingHostOutput = {
	name?: string | null;
} & Record<string, unknown>;
type Out_SequenceBookingOutput = {
	uid?: string | null;
	start?: string | null;
	end?: string | null;
	segments?: Array<Out_SequenceBookingSegmentOutput | null> | null;
} & Record<string, unknown>;
type Out_SequenceBookingResponseOutput = {
	status?: 'success' | null;
	data?: Out_SequenceBookingOutput | null;
} & Record<string, unknown>;
type Out_SequenceBookingSegmentOutput = {
	position?: number | null;
	bookingUid?: string | null;
	title?: string | null;
	status?:
		| 'accepted'
		| 'pending'
		| 'cancelled'
		| 'rejected'
		| 'awaiting_host'
		| null;
	start?: string | null;
	end?: string | null;
	hosts?: Array<Out_SequenceBookingHostOutput | null> | null;
} & Record<string, unknown>;
type Out_SetDefaultConferencingAppOutputResponseDto = {
	status?: 'success' | 'error' | null;
} & Record<string, unknown>;
type Out_SingleSelectAttribute = {
	id?: string | null;
	name?: string | null;
	type?: string | null;
	option?: string | null;
	optionId?: string | null;
} & Record<string, unknown>;
type Out_Slot_2024_09_04 = {
	start?: string | null;
} & Record<string, unknown>;
type Out_SlotsOutput_2024_09_04 = Record<string, unknown>;
type Out_StripConnectOutputDto = {
	authUrl?: string | null;
} & Record<string, unknown>;
type Out_StripConnectOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_StripConnectOutputDto | null;
} & Record<string, unknown>;
type Out_StripCredentialsCheckOutputResponseDto = {
	status?: 'success' | 'error' | null;
} & Record<string, unknown>;
type Out_SystemAiAgentPhoneFieldOutput_2026_06_12 = {
	required?: boolean | null;
	hidden?: boolean | null;
	label?: string | null;
	placeholder?: string | null;
	disableOnPrefill?: boolean | null;
	field?: string | null;
	slug?: string | null;
} & Record<string, unknown>;
type Out_SystemAttendeePhoneFieldOutput_2026_06_12 = {
	required?: boolean | null;
	hidden?: boolean | null;
	label?: string | null;
	placeholder?: string | null;
	disableOnPrefill?: boolean | null;
	field?: string | null;
	slug?: string | null;
} & Record<string, unknown>;
type Out_SystemEmailFieldOutput_2026_06_12 = {
	required?: boolean | null;
	hidden?: boolean | null;
	label?: string | null;
	placeholder?: string | null;
	disableOnPrefill?: boolean | null;
	field?: string | null;
	slug?: string | null;
	excludeEmails?: Array<string | null> | null;
	requireEmails?: Array<string | null> | null;
} & Record<string, unknown>;
type Out_SystemFullNameFieldOutput_2026_06_12 = {
	field?: string | null;
	slug?: string | null;
	variant?: 'fullName' | null;
	label?: string | null;
	placeholder?: string | null;
	disableOnPrefill?: boolean | null;
} & Record<string, unknown>;
type Out_SystemGuestsFieldOutput_2026_06_12 = {
	required?: boolean | null;
	hidden?: boolean | null;
	label?: string | null;
	placeholder?: string | null;
	disableOnPrefill?: boolean | null;
	field?: string | null;
	slug?: string | null;
} & Record<string, unknown>;
type Out_SystemLocationFieldOutput_2026_06_12 = {
	field?: string | null;
	slug?: string | null;
	label?: string | null;
} & Record<string, unknown>;
type Out_SystemNotesFieldOutput_2026_06_12 = {
	required?: boolean | null;
	hidden?: boolean | null;
	label?: string | null;
	placeholder?: string | null;
	disableOnPrefill?: boolean | null;
	field?: string | null;
	slug?: string | null;
} & Record<string, unknown>;
type Out_SystemRescheduleReasonFieldOutput_2026_06_12 = {
	required?: boolean | null;
	hidden?: boolean | null;
	label?: string | null;
	placeholder?: string | null;
	disableOnPrefill?: boolean | null;
	field?: string | null;
	slug?: string | null;
} & Record<string, unknown>;
type Out_SystemSmsReminderFieldOutput_2026_06_12 = {
	required?: boolean | null;
	hidden?: boolean | null;
	label?: string | null;
	placeholder?: string | null;
	disableOnPrefill?: boolean | null;
	field?: string | null;
	slug?: string | null;
} & Record<string, unknown>;
type Out_SystemSplitNameFieldOutput_2026_06_12 = {
	field?: string | null;
	slug?: string | null;
	variant?: 'splitName' | null;
	firstNameLabel?: string | null;
	firstNamePlaceholder?: string | null;
	lastNameLabel?: string | null;
	lastNamePlaceholder?: string | null;
	lastNameRequired?: boolean | null;
	disableOnPrefill?: boolean | null;
} & Record<string, unknown>;
type Out_SystemTitleFieldOutput_2026_06_12 = {
	required?: boolean | null;
	hidden?: boolean | null;
	label?: string | null;
	placeholder?: string | null;
	disableOnPrefill?: boolean | null;
	field?: string | null;
	slug?: string | null;
} & Record<string, unknown>;
type Out_TeamEventTypeOutput_2026_06_12 = {
	id?: number | null;
	lengthInMinutes?: number | null;
	lengthInMinutesOptions?: Array<number | null> | null;
	title?: string | null;
	slug?: string | null;
	description?: string | null;
	locations?: Array<
		| Out_OutputAddressLocation_2024_06_14
		| Out_OutputLinkLocation_2024_06_14
		| Out_OutputIntegrationLocation_2024_06_14
		| Out_OutputPhoneLocation_2024_06_14
		| Out_OutputOrganizersDefaultAppLocation_2024_06_14
		| Out_OutputUnknownLocation_2024_06_14
		| null
	> | null;
	disableGuests?: boolean | null;
	slotInterval?: number | null;
	minimumBookingNotice?: number | null;
	beforeEventBuffer?: number | null;
	afterEventBuffer?: number | null;
	recurrence?: Out_Recurrence_2024_06_14 | null;
	metadata?: Record<string, unknown> | null;
	price?: number | null;
	currency?: string | null;
	lockTimeZoneToggleOnBookingPage?: boolean | null;
	seatsPerTimeSlot?: number | null;
	forwardParamsSuccessRedirect?: boolean | null;
	successRedirectUrl?: string | null;
	isInstantEvent?: boolean | null;
	seatsShowAvailabilityCount?: boolean | null;
	scheduleId?: number | null;
	bookingLimitsCount?:
		| Out_BaseBookingLimitsCount_2024_06_14
		| Out_Disabled_2024_06_14
		| null;
	bookerActiveBookingsLimit?: Out_BookerActiveBookingsLimitOutput_2024_06_14 | null;
	onlyShowFirstAvailableSlot?: boolean | null;
	bookingLimitsDuration?:
		| Out_BaseBookingLimitsDuration_2024_06_14
		| Out_Disabled_2024_06_14
		| null;
	bookingWindow?:
		| Out_BusinessDaysWindow_2024_06_14
		| Out_CalendarDaysWindow_2024_06_14
		| Out_RangeWindow_2024_06_14
		| null;
	bookerLayouts?: Out_BookerLayouts_2024_06_14 | null;
	confirmationPolicy?:
		| Out_BaseConfirmationPolicy_2024_06_14
		| Out_Disabled_2024_06_14
		| null;
	bookingProposalCount?: number | null;
	requiresBookerEmailVerification?: boolean | null;
	skipAttendeeEmailDeliverabilityCheck?: boolean | null;
	emailSettings?: Out_EmailSettings_2024_06_14 | null;
	hideCalendarNotes?: boolean | null;
	color?: Out_EventTypeColor_2024_06_14 | null;
	seats?: Out_Seats_2024_06_14 | null;
	offsetStart?: number | null;
	customName?: string | null;
	destinationCalendar?: Out_DestinationCalendar_2024_06_14 | null;
	useDestinationCalendarEmail?: boolean | null;
	hideCalendarEventDetails?: boolean | null;
	hideOrganizerEmail?: boolean | null;
	calVideoSettings?: Out_CalVideoSettings | null;
	hidden?: boolean | null;
	bookingRequiresAuthentication?: boolean | null;
	disableCancelling?: Out_DisableCancellingOutput_2024_06_14 | null;
	disableRescheduling?: Out_DisableReschedulingOutput_2024_06_14 | null;
	interfaceLanguage?: string | null;
	weekStart?: string | null;
	allowReschedulingPastBookings?: boolean | null;
	allowReschedulingCancelledBookings?: boolean | null;
	showOptimizedSlots?: boolean | null;
	useIsolatedAvailability?: boolean | null;
	privateNoteEnabled?: boolean | null;
	privateNoteMode?: Out_PrivateNoteMode | null;
	privateNoteTemplate?: string | null;
	teamId?: number | null;
	bookingUrl?: string | null;
	ownerId?: number | null;
	parentEventTypeId?: number | null;
	hosts?: Array<Out_TeamEventTypeResponseHost | null> | null;
	assignAllTeamMembers?: boolean | null;
	schedulingType?: ('roundRobin' | 'collective' | 'managed') | null;
	team?: Out_EventTypeTeam | null;
	rescheduleWithSameRoundRobinHost?: boolean | null;
	allowRRHostChoiceOnReschedule?: boolean | null;
	isRRWeightsEnabled?: boolean | null;
	bookingFields?: Array<
		| (
				| Out_SystemFullNameFieldOutput_2026_06_12
				| Out_SystemSplitNameFieldOutput_2026_06_12
		  )
		| Out_SystemEmailFieldOutput_2026_06_12
		| Out_SystemLocationFieldOutput_2026_06_12
		| Out_SystemTitleFieldOutput_2026_06_12
		| Out_SystemNotesFieldOutput_2026_06_12
		| Out_SystemGuestsFieldOutput_2026_06_12
		| Out_SystemRescheduleReasonFieldOutput_2026_06_12
		| Out_SystemAttendeePhoneFieldOutput_2026_06_12
		| Out_SystemSmsReminderFieldOutput_2026_06_12
		| Out_SystemAiAgentPhoneFieldOutput_2026_06_12
		| (
				| Out_CustomEmailFieldOutput_2026_06_12
				| Out_CustomPhoneFieldOutput_2026_06_12
				| Out_CustomAddressFieldOutput_2026_06_12
				| Out_CustomShortTextFieldOutput_2026_06_12
				| Out_CustomNumberFieldOutput_2026_06_12
				| Out_CustomLongTextFieldOutput_2026_06_12
				| Out_CustomSelectFieldOutput_2026_06_12
				| Out_CustomMultiSelectFieldOutput_2026_06_12
				| Out_CustomMultiEmailFieldOutput_2026_06_12
				| Out_CustomCheckboxGroupFieldOutput_2026_06_12
				| Out_CustomRadioGroupFieldOutput_2026_06_12
				| Out_CustomCheckboxFieldOutput_2026_06_12
				| Out_CustomUrlFieldOutput_2026_06_12
		  )
		| Out_UnknownBookingFieldOutput_2026_06_12
		| null
	> | null;
	crm?: Out_CrmSettingsOutput_2026_06_12 | null;
} & Record<string, unknown>;
type Out_TeamEventTypeResponseHost = {
	userId?: number | null;
	mandatory?: boolean | null;
	priority?: 'lowest' | 'low' | 'medium' | 'high' | 'highest' | null;
	weight?: number | null;
	scheduleId?: number | null;
	userUuid?: string | null;
	name?: string | null;
	username?: string | null;
	avatarUrl?: string | null;
} & Record<string, unknown>;
type Out_TeamLinkOutput = {
	lengthInMinutes?: number | null;
	lengthInMinutesOptions?: Array<number | null> | null;
	title?: string | null;
	slug?: string | null;
	description?: string | null;
	locations?: Array<
		| Out_OutputAddressLocation_2024_06_14
		| Out_OutputLinkLocation_2024_06_14
		| Out_OutputIntegrationLocation_2024_06_14
		| Out_OutputPhoneLocation_2024_06_14
		| Out_OutputOrganizersDefaultAppLocation_2024_06_14
		| Out_OutputUnknownLocation_2024_06_14
		| null
	> | null;
	disableGuests?: boolean | null;
	slotInterval?: number | null;
	minimumBookingNotice?: number | null;
	beforeEventBuffer?: number | null;
	afterEventBuffer?: number | null;
	recurrence?: Out_Recurrence_2024_06_14 | null;
	metadata?: Record<string, unknown> | null;
	price?: number | null;
	currency?: string | null;
	lockTimeZoneToggleOnBookingPage?: boolean | null;
	seatsPerTimeSlot?: number | null;
	forwardParamsSuccessRedirect?: boolean | null;
	successRedirectUrl?: string | null;
	isInstantEvent?: boolean | null;
	seatsShowAvailabilityCount?: boolean | null;
	scheduleId?: number | null;
	bookingLimitsCount?:
		| Out_BaseBookingLimitsCount_2024_06_14
		| Out_Disabled_2024_06_14
		| null;
	bookerActiveBookingsLimit?: Out_BookerActiveBookingsLimitOutput_2024_06_14 | null;
	onlyShowFirstAvailableSlot?: boolean | null;
	bookingLimitsDuration?:
		| Out_BaseBookingLimitsDuration_2024_06_14
		| Out_Disabled_2024_06_14
		| null;
	bookingWindow?:
		| Out_BusinessDaysWindow_2024_06_14
		| Out_CalendarDaysWindow_2024_06_14
		| Out_RangeWindow_2024_06_14
		| null;
	bookerLayouts?: Out_BookerLayouts_2024_06_14 | null;
	confirmationPolicy?:
		| Out_BaseConfirmationPolicy_2024_06_14
		| Out_Disabled_2024_06_14
		| null;
	bookingProposalCount?: number | null;
	requiresBookerEmailVerification?: boolean | null;
	skipAttendeeEmailDeliverabilityCheck?: boolean | null;
	emailSettings?: Out_EmailSettings_2024_06_14 | null;
	hideCalendarNotes?: boolean | null;
	color?: Out_EventTypeColor_2024_06_14 | null;
	seats?: Out_Seats_2024_06_14 | null;
	offsetStart?: number | null;
	customName?: string | null;
	destinationCalendar?: Out_DestinationCalendar_2024_06_14 | null;
	useDestinationCalendarEmail?: boolean | null;
	hideCalendarEventDetails?: boolean | null;
	hideOrganizerEmail?: boolean | null;
	calVideoSettings?: Out_CalVideoSettings | null;
	hidden?: boolean | null;
	bookingRequiresAuthentication?: boolean | null;
	disableCancelling?: Out_DisableCancellingOutput_2024_06_14 | null;
	disableRescheduling?: Out_DisableReschedulingOutput_2024_06_14 | null;
	interfaceLanguage?: string | null;
	weekStart?: string | null;
	allowReschedulingPastBookings?: boolean | null;
	allowReschedulingCancelledBookings?: boolean | null;
	showOptimizedSlots?: boolean | null;
	useIsolatedAvailability?: boolean | null;
	privateNoteEnabled?: boolean | null;
	privateNoteMode?: Out_PrivateNoteMode | null;
	privateNoteTemplate?: string | null;
	teamId?: number | null;
	bookingUrl?: string | null;
	ownerId?: number | null;
	hosts?: Array<Out_TeamEventTypeResponseHost | null> | null;
	assignAllTeamMembers?: boolean | null;
	schedulingType?: ('roundRobin' | 'collective' | 'managed') | null;
	team?: Out_EventTypeTeam | null;
	rescheduleWithSameRoundRobinHost?: boolean | null;
	allowRRHostChoiceOnReschedule?: boolean | null;
	isRRWeightsEnabled?: boolean | null;
	bookingFields?: Array<
		| (
				| Out_SystemFullNameFieldOutput_2026_06_12
				| Out_SystemSplitNameFieldOutput_2026_06_12
		  )
		| Out_SystemEmailFieldOutput_2026_06_12
		| Out_SystemLocationFieldOutput_2026_06_12
		| Out_SystemTitleFieldOutput_2026_06_12
		| Out_SystemNotesFieldOutput_2026_06_12
		| Out_SystemGuestsFieldOutput_2026_06_12
		| Out_SystemRescheduleReasonFieldOutput_2026_06_12
		| Out_SystemAttendeePhoneFieldOutput_2026_06_12
		| Out_SystemSmsReminderFieldOutput_2026_06_12
		| Out_SystemAiAgentPhoneFieldOutput_2026_06_12
		| (
				| Out_CustomEmailFieldOutput_2026_06_12
				| Out_CustomPhoneFieldOutput_2026_06_12
				| Out_CustomAddressFieldOutput_2026_06_12
				| Out_CustomShortTextFieldOutput_2026_06_12
				| Out_CustomNumberFieldOutput_2026_06_12
				| Out_CustomLongTextFieldOutput_2026_06_12
				| Out_CustomSelectFieldOutput_2026_06_12
				| Out_CustomMultiSelectFieldOutput_2026_06_12
				| Out_CustomMultiEmailFieldOutput_2026_06_12
				| Out_CustomCheckboxGroupFieldOutput_2026_06_12
				| Out_CustomRadioGroupFieldOutput_2026_06_12
				| Out_CustomCheckboxFieldOutput_2026_06_12
				| Out_CustomUrlFieldOutput_2026_06_12
		  )
		| Out_UnknownBookingFieldOutput_2026_06_12
		| null
	> | null;
	crm?: Out_CrmSettingsOutput_2026_06_12 | null;
	uuid?: string | null;
	parentLinkUid?: string | null;
} & Record<string, unknown>;
type Out_TeamMembershipChangeOutput = {
	id?: string | null;
	runId?: string | null;
	teamId?: number | null;
	teamName?: string | null;
	teamSlug?: string | null;
	outcome?: string | null;
	createdAt?: string | null;
} & Record<string, unknown>;
type Out_TeamMembershipOutput = {
	id?: number | null;
	userId?: number | null;
	teamId?: number | null;
	accepted?: boolean | null;
	role?: 'MEMBER' | 'OWNER' | 'ADMIN' | null;
	disableImpersonation?: boolean | null;
	user?: Out_MembershipUserOutputDto | null;
} & Record<string, unknown>;
type Out_TeamOutputDto = {
	id?: number | null;
	parentId?: number | null;
	name?: string | null;
	slug?: string | null;
	logoUrl?: string | null;
	calVideoLogo?: string | null;
	appLogo?: string | null;
	appIconLogo?: string | null;
	bio?: string | null;
	hideBranding?: boolean | null;
	isOrganization?: boolean | null;
	isPrivate?: boolean | null;
	hideBookATeamMember?: boolean | null;
	metadata?: Record<string, unknown> | null;
	theme?: string | null;
	brandColor?: string | null;
	darkBrandColor?: string | null;
	bannerUrl?: string | null;
	timeFormat?: number | null;
	timeZone?: string | null;
	weekStart?: string | null;
} & Record<string, unknown>;
type Out_TeamRoleOutput = {
	id?: string | null;
	name?: string | null;
	color?: string | null;
	description?: string | null;
	teamId?: number | null;
	type?: 'SYSTEM' | 'CUSTOM' | null;
	permissions?: Array<
		| 'role.create'
		| 'role.read'
		| 'role.readTeamRoles'
		| 'role.update'
		| 'role.delete'
		| 'eventType.create'
		| 'eventType.read'
		| 'eventType.readTeamEventTypes'
		| 'eventType.update'
		| 'eventType.delete'
		| 'calEvent.create'
		| 'calEvent.read'
		| 'calEvent.update'
		| 'calEvent.delete'
		| 'team.read'
		| 'team.readTeamSettings'
		| 'team.readConferencing'
		| 'team.readVerifiedResources'
		| 'team.readMemberships'
		| 'team.update'
		| 'team.delete'
		| 'team.invite'
		| 'team.remove'
		| 'team.listMembers'
		| 'team.listMembersPrivate'
		| 'team.changeMemberRole'
		| 'team.impersonate'
		| 'booking.read'
		| 'booking.readTeamBookings'
		| 'booking.readTeamMemberBookings'
		| 'booking.readRecordings'
		| 'booking.update'
		| 'booking.updateTeamBookings'
		| 'booking.reassignTeamPastBookings'
		| 'booking.readTeamAuditLogs'
		| 'insights.read'
		| 'insights.readBookings'
		| 'insights.readRouting'
		| 'insights.readOutOfOffice'
		| 'insights.readRouterPosition'
		| 'insights.readRoutingAvailability'
		| 'insights.readCallHistory'
		| 'insights.readWrongRouting'
		| 'insights.receiveMonthlyDigest'
		| 'workflow.create'
		| 'workflow.read'
		| 'workflow.readTeamWorkflows'
		| 'workflow.update'
		| 'workflow.delete'
		| 'routingForm.create'
		| 'routingForm.read'
		| 'routingForm.readTeamRoutingForms'
		| 'routingForm.update'
		| 'routingForm.delete'
		| 'routingForm.readTeamAuditLogs'
		| 'routingForm.readResponsePii'
		| 'webhook.create'
		| 'webhook.read'
		| 'webhook.update'
		| 'webhook.delete'
		| 'availability.readTeamAvailability'
		| 'availability.updateTeamAvailability'
		| 'featureOptIn.read'
		| 'featureOptIn.update'
		| 'app.read'
		| 'discover.read'
		| 'tag.create'
		| 'tag.update'
		| 'tag.delete'
		| 'savedView.create'
		| 'savedView.update'
		| 'savedView.delete'
		| null
	> | null;
	createdAt?: string | null;
	updatedAt?: string | null;
} & Record<string, unknown>;
type Out_TeamRoutingFormHistoryActorOutput = {
	name?: string | null;
} & Record<string, unknown>;
type Out_TeamRoutingFormHistoryEntryOutput = {
	id?: string | null;
	timestamp?: string | null;
	actor?: Out_TeamRoutingFormHistoryActorOutput | null;
	changes?: Array<Record<string, unknown> | null> | null;
} & Record<string, unknown>;
type Out_TeamRoutingFormHistoryPaginationOutput = {
	nextCursor?: string | null;
	hasMore?: boolean | null;
} & Record<string, unknown>;
type Out_TeamRoutingFormOutput = {
	id?: string | null;
	name?: string | null;
	description?: string | null;
	disabled?: boolean | null;
	teamId?: number | null;
	updatedAt?: string | null;
	questions?: Array<Out_TeamRoutingFormQuestionOutput | null> | null;
	routes?: Array<Out_TeamRoutingFormRouteOutput | null> | null;
	summary?: Array<string | null> | null;
} & Record<string, unknown>;
type Out_TeamRoutingFormQuestionOptionOutput = {
	id?: string | null;
	label?: string | null;
} & Record<string, unknown>;
type Out_TeamRoutingFormQuestionOutput = {
	id?: string | null;
	label?: string | null;
	identifier?: string | null;
	type?: string | null;
	required?: boolean | null;
	hidden?: boolean | null;
	options?: Array<Out_TeamRoutingFormQuestionOptionOutput | null> | null;
} & Record<string, unknown>;
type Out_TeamRoutingFormRouteActionOutput = {
	type?:
		| 'customPageMessage'
		| 'externalRedirectUrl'
		| 'eventTypeRedirectUrl'
		| null;
	value?: string | null;
	eventTypeId?: number | null;
} & Record<string, unknown>;
type Out_TeamRoutingFormRouteOutput = {
	id?: string | null;
	name?: string | null;
	kind?: 'route' | 'router' | 'fallback' | null;
	action?: Out_TeamRoutingFormRouteActionOutput | null;
	conditions?: string | null;
} & Record<string, unknown>;
type Out_TeamVerifiedEmailOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_TeamVerifiedEmailOutputData | null;
} & Record<string, unknown>;
type Out_TeamVerifiedEmailOutputData = {
	id?: number | null;
	email?: string | null;
	teamId?: number | null;
	userId?: number | null;
} & Record<string, unknown>;
type Out_TeamVerifiedEmailsOutput = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_TeamVerifiedEmailOutputData | null> | null;
} & Record<string, unknown>;
type Out_TeamVerifiedPhoneOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_TeamVerifiedPhoneOutputData | null;
} & Record<string, unknown>;
type Out_TeamVerifiedPhoneOutputData = {
	id?: number | null;
	phoneNumber?: string | null;
	userId?: number | null;
	teamId?: number | null;
} & Record<string, unknown>;
type Out_TeamVerifiedPhonesOutput = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_TeamVerifiedPhoneOutputData | null> | null;
} & Record<string, unknown>;
type Out_TeamWebhookOutputDto = {
	payloadTemplate?: string | null;
	triggers?: Array<
		| 'BOOKING_CREATED'
		| 'BOOKING_PAYMENT_INITIATED'
		| 'BOOKING_PAID'
		| 'BOOKING_RESCHEDULED'
		| 'BOOKING_REQUESTED'
		| 'BOOKING_CANCELLED'
		| 'BOOKING_REJECTED'
		| 'BOOKING_SEAT_REJECTED'
		| 'BOOKING_NO_SHOW_UPDATED'
		| 'BOOKING_LOCATION_UPDATED'
		| 'BOOKING_TITLE_UPDATED'
		| 'BOOKING_REASSIGNED'
		| 'BOOKING_SEAT_ACCEPTED'
		| 'FORM_SUBMITTED'
		| 'MEETING_ENDED'
		| 'MEETING_STARTED'
		| 'RECORDING_READY'
		| 'INSTANT_MEETING'
		| 'INSTANT_MEETING_ACCEPTED'
		| 'RECORDING_TRANSCRIPTION_GENERATED'
		| 'OOO_CREATED'
		| 'AFTER_HOSTS_CAL_VIDEO_NO_SHOW'
		| 'AFTER_GUESTS_CAL_VIDEO_NO_SHOW'
		| 'FORM_SUBMITTED_NO_EVENT'
		| 'ROUTING_FORM_FALLBACK_HIT'
		| 'DELEGATION_CREDENTIAL_ERROR'
		| 'WRONG_ASSIGNMENT_REPORT'
		| 'DELEGATION_CREDENTIAL_SECRET_ROTATION_FAILED'
		| 'DELEGATION_CREDENTIAL_ROTATION_REQUIRED'
		| 'DELEGATION_CREDENTIAL_SECRET_ROTATED'
		| 'CALENDAR_ENTRY_REJECTED'
		| 'CAL_EVENT_REGISTRATION_REQUESTED'
		| 'CAL_EVENT_REGISTRATION_CONFIRMED'
		| 'CAL_EVENT_REGISTRATION_WAITLISTED'
		| 'CAL_EVENT_REGISTRATION_DECLINED'
		| 'CAL_EVENT_REGISTRATION_CANCELLED'
		| 'SEQUENCE_BOOKING_CREATED'
		| null
	> | null;
	customHeaders?: Array<Out_WebhookCustomHeaderOutputDto | null> | null;
	time?: number | null;
	timeUnit?: 'DAY' | 'HOUR' | 'MINUTE' | null;
	version?: '2021-10-20' | '2026-07-27' | null;
	teamId?: number | null;
	id?: string | number | null;
	subscriberUrl?: string | null;
	active?: boolean | null;
	secret?: string | null;
} & Record<string, unknown>;
type Out_TeamWebhookOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_TeamWebhookOutputDto | null;
} & Record<string, unknown>;
type Out_TeamWebhooksOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_TeamWebhookOutputDto | null> | null;
} & Record<string, unknown>;
type Out_TextAttribute = {
	id?: string | null;
	name?: string | null;
	type?: string | null;
	option?: string | null;
	optionId?: string | null;
} & Record<string, unknown>;
type Out_TimeBasedPrivateLinkOutput = {
	linkId?: string | null;
	eventTypeId?: number | null;
	isExpired?: boolean | null;
	bookingUrl?: string | null;
	expiresAt?: string | null;
} & Record<string, unknown>;
type Out_TimezoneOutput = {
	city?: string | null;
	timezone?: string | null;
	country?: string | null;
	region?: string | null;
	pop?: number | null;
} & Record<string, unknown>;
type Out_UnassignOptionUserOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_AssignOptionUserOutputData | null;
} & Record<string, unknown>;
type Out_UndoCheckInOutcomeOutputDto = {
	kind?: 'undone' | 'not_checked_in' | null;
	registration?: Out_RegistrationOutputDto | null;
} & Record<string, unknown>;
type Out_UndoCheckInOutcomeOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_UndoCheckInOutcomeOutputDto | null;
} & Record<string, unknown>;
type Out_UnifiedCalendarEventOutput = {
	start?:
		| ({
				time?: string | null;
				timeZone?: string | null;
		  } & Record<string, unknown>)
		| null;
	end?:
		| ({
				time?: string | null;
				timeZone?: string | null;
		  } & Record<string, unknown>)
		| null;
	id?: string | null;
	title?: string | null;
	description?: string | null;
	locations?: Array<
		| Out_CalendarEventVideoLocation
		| Out_CalendarEventPhoneLocation
		| Out_CalendarEventSipLocation
		| Out_CalendarEventMoreLocation
		| null
	> | null;
	attendees?: Array<Out_CalendarEventAttendee | null> | null;
	status?: Out_CalendarEventStatus | null;
	hosts?: Array<Out_CalendarEventHost | null> | null;
	calendarEventOwner?: Out_calendarEventOwner | null;
	source?: Out_CalendarSource | null;
} & Record<string, unknown>;
type Out_UnknownBookingFieldOutput_2026_06_12 = {
	field?: 'unknown' | null;
	slug?: 'unknown' | null;
	bookingField?: string | null;
} & Record<string, unknown>;
type Out_UpdateAttributeOptionOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_OptionOutput | null;
} & Record<string, unknown>;
type Out_UpdateBookingLimitsOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_BookingLimitsOutput | null;
} & Record<string, unknown>;
type Out_UpdateBookingLocationOutput_2024_08_13 = {
	status?: 'success' | 'error' | null;
	data?:
		| Out_BookingOutput_2024_08_13
		| Out_RecurringBookingOutput_2024_08_13
		| Array<Out_RecurringBookingOutput_2024_08_13 | null>
		| Out_GetSeatedBookingOutput_2024_08_13
		| Out_GetRecurringSeatedBookingOutput_2024_08_13
		| Array<Out_GetRecurringSeatedBookingOutput_2024_08_13 | null>
		| null;
} & Record<string, unknown>;
type Out_UpdateContactOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_UpdatedContactOutput | null;
} & Record<string, unknown>;
type Out_UpdateDelegationCredentialOutput = {
	status?: 'success' | 'error' | null;
	data?:
		| Out_GoogleDelegationCredentialOutput
		| Out_MicrosoftDelegationCredentialOutput
		| null;
} & Record<string, unknown>;
type Out_UpdateEventCoordinatesOutputResponseDto = {
	status?: 'success' | 'error' | null;
} & Record<string, unknown>;
type Out_UpdateEventTypeOutput_2026_06_12 = {
	status?: 'success' | 'error' | null;
	data?: Out_EventTypeOutput_2026_06_12 | null;
} & Record<string, unknown>;
type Out_UpdateMeOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_MeOutput | null;
} & Record<string, unknown>;
type Out_UpdateOptionUserOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_AssignOptionUserOutputData | null;
} & Record<string, unknown>;
type Out_UpdateOrgMembership = {
	status?: 'success' | 'error' | null;
	data?: Out_OrganizationMembershipOutput | null;
} & Record<string, unknown>;
type Out_UpdateOrgRoleOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_OrgRoleOutput | null;
} & Record<string, unknown>;
type Out_UpdateOrganizationAttributesOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_Attribute | null;
} & Record<string, unknown>;
type Out_UpdatePrivateLinkOutput = {
	status?: string | null;
	data?:
		| Out_TimeBasedPrivateLinkOutput
		| Out_UsageBasedPrivateLinkOutput
		| null;
} & Record<string, unknown>;
type Out_UpdateRoutingFormResponseOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_RoutingFormResponseOutput | null;
} & Record<string, unknown>;
type Out_UpdateScheduleOutput_2024_06_11 = {
	status?: 'success' | 'error' | null;
	data?: Out_ScheduleOutput_2024_06_11 | null;
} & Record<string, unknown>;
type Out_UpdateTeamEventTypeOutput_2026_06_12 = {
	status?: 'success' | 'error' | null;
	data?:
		| Out_TeamEventTypeOutput_2026_06_12
		| Array<Out_TeamEventTypeOutput_2026_06_12 | null>
		| null;
} & Record<string, unknown>;
type Out_UpdateTeamMembershipOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_TeamMembershipOutput | null;
} & Record<string, unknown>;
type Out_UpdateTeamOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_TeamOutputDto | null;
} & Record<string, unknown>;
type Out_UpdateTeamRoleOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_TeamRoleOutput | null;
} & Record<string, unknown>;
type Out_UpdatedContactOutput = {
	id?: string | null;
	name?: string | null;
} & Record<string, unknown>;
type Out_UsageBasedPrivateLinkOutput = {
	linkId?: string | null;
	eventTypeId?: number | null;
	isExpired?: boolean | null;
	bookingUrl?: string | null;
	maxUsageCount?: number | null;
	usageCount?: number | null;
} & Record<string, unknown>;
type Out_UserBookingLimitsUsageOutput = {
	userUuid?: string | null;
	timeZone?: string | null;
	user?: Out_BookingLimitPeriodsUsageOutput | null;
	binding?: Out_BindingBookingLimitOutput | null;
} & Record<string, unknown>;
type Out_UserOooOutputDto = {
	userId?: number | null;
	toUserId?: number | null;
	id?: number | null;
	uuid?: string | null;
	start?: string | null;
	end?: string | null;
	notes?: string | null;
	reason?:
		| 'unspecified'
		| 'vacation'
		| 'travel'
		| 'sick'
		| 'public_holiday'
		| null;
} & Record<string, unknown>;
type Out_UserOooOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_UserOooOutputDto | null;
} & Record<string, unknown>;
type Out_UserOoosOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_UserOooOutputDto | null> | null;
} & Record<string, unknown>;
type Out_UserVerifiedEmailOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_UserVerifiedEmailOutputData | null;
} & Record<string, unknown>;
type Out_UserVerifiedEmailOutputData = {
	id?: number | null;
	email?: string | null;
	userId?: number | null;
} & Record<string, unknown>;
type Out_UserVerifiedEmailsOutput = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_UserVerifiedEmailOutputData | null> | null;
} & Record<string, unknown>;
type Out_UserVerifiedPhoneOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_UserVerifiedPhoneOutputData | null;
} & Record<string, unknown>;
type Out_UserVerifiedPhoneOutputData = {
	id?: number | null;
	phoneNumber?: string | null;
	userId?: number | null;
} & Record<string, unknown>;
type Out_UserVerifiedPhonesOutput = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_UserVerifiedPhoneOutputData | null> | null;
} & Record<string, unknown>;
type Out_UserWebhookOutputDto = {
	payloadTemplate?: string | null;
	triggers?: Array<
		| 'BOOKING_CREATED'
		| 'BOOKING_PAYMENT_INITIATED'
		| 'BOOKING_PAID'
		| 'BOOKING_RESCHEDULED'
		| 'BOOKING_REQUESTED'
		| 'BOOKING_CANCELLED'
		| 'BOOKING_REJECTED'
		| 'BOOKING_SEAT_REJECTED'
		| 'BOOKING_NO_SHOW_UPDATED'
		| 'BOOKING_LOCATION_UPDATED'
		| 'BOOKING_TITLE_UPDATED'
		| 'BOOKING_REASSIGNED'
		| 'BOOKING_SEAT_ACCEPTED'
		| 'FORM_SUBMITTED'
		| 'MEETING_ENDED'
		| 'MEETING_STARTED'
		| 'RECORDING_READY'
		| 'INSTANT_MEETING'
		| 'INSTANT_MEETING_ACCEPTED'
		| 'RECORDING_TRANSCRIPTION_GENERATED'
		| 'OOO_CREATED'
		| 'AFTER_HOSTS_CAL_VIDEO_NO_SHOW'
		| 'AFTER_GUESTS_CAL_VIDEO_NO_SHOW'
		| 'FORM_SUBMITTED_NO_EVENT'
		| 'ROUTING_FORM_FALLBACK_HIT'
		| 'DELEGATION_CREDENTIAL_ERROR'
		| 'WRONG_ASSIGNMENT_REPORT'
		| 'DELEGATION_CREDENTIAL_SECRET_ROTATION_FAILED'
		| 'DELEGATION_CREDENTIAL_ROTATION_REQUIRED'
		| 'DELEGATION_CREDENTIAL_SECRET_ROTATED'
		| 'CALENDAR_ENTRY_REJECTED'
		| 'CAL_EVENT_REGISTRATION_REQUESTED'
		| 'CAL_EVENT_REGISTRATION_CONFIRMED'
		| 'CAL_EVENT_REGISTRATION_WAITLISTED'
		| 'CAL_EVENT_REGISTRATION_DECLINED'
		| 'CAL_EVENT_REGISTRATION_CANCELLED'
		| 'SEQUENCE_BOOKING_CREATED'
		| null
	> | null;
	customHeaders?: Array<Out_WebhookCustomHeaderOutputDto | null> | null;
	time?: number | null;
	timeUnit?: 'DAY' | 'HOUR' | 'MINUTE' | null;
	version?: '2021-10-20' | '2026-07-27' | null;
	userId?: number | null;
	id?: string | number | null;
	subscriberUrl?: string | null;
	active?: boolean | null;
	secret?: string | null;
} & Record<string, unknown>;
type Out_UserWebhookOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Out_UserWebhookOutputDto | null;
} & Record<string, unknown>;
type Out_UserWebhooksOutputResponseDto = {
	status?: 'success' | 'error' | null;
	data?: Array<Out_UserWebhookOutputDto | null> | null;
} & Record<string, unknown>;
type Out_User_2024_06_14 = {
	id?: number | null;
	uuid?: string | null;
	name?: string | null;
	username?: string | null;
	avatarUrl?: string | null;
	weekStart?: string | null;
	brandColor?: string | null;
	darkBrandColor?: string | null;
	metadata?: Record<string, unknown> | null;
} & Record<string, unknown>;
type Out_ValueChangeFieldValue_2024_06_14 = {
	type?: 'valueChange' | null;
	previous?: string | null;
	next?: string | null;
} & Record<string, unknown>;
type Out_VerifyDelegationCredentialOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_DelegationCredentialVerificationOutput | null;
} & Record<string, unknown>;
type Out_VerifyEmailCodeData = {
	verified?: boolean | null;
} & Record<string, unknown>;
type Out_VerifyEmailCodeOutput = {
	status?: 'success' | 'error' | null;
	data?: Out_VerifyEmailCodeData | null;
} & Record<string, unknown>;
type Out_WebhookCustomHeaderOutputDto = {
	name?: string | null;
	value?: string | null;
} & Record<string, unknown>;
type Out_WebhookWorkflowStepOutputDto_2026_09_22 = {
	id?: number | null;
	stepNumber?: number | null;
	action?: 'webhook' | null;
	url?: string | null;
	hasSecret?: boolean | null;
	pathId?: string | null;
} & Record<string, unknown>;
type Out_WorkflowConditionFieldOptionOutputDto = {
	value?: string | null;
	label?: string | null;
} & Record<string, unknown>;
type Out_WorkflowConditionFieldOutputDto = {
	id?: string | null;
	label?: string | null;
	type?: string | null;
	operators?: Array<Out_WorkflowConditionOperatorOutputDto | null> | null;
	options?: Array<Out_WorkflowConditionFieldOptionOutputDto | null> | null;
	missingFrom?: Array<string | null> | null;
	hasTypeConflict?: boolean | null;
} & Record<string, unknown>;
type Out_WorkflowConditionFieldsDataOutputDto = {
	truncated?: boolean | null;
	fields?: Array<Out_WorkflowConditionFieldOutputDto | null> | null;
	activeOn?: Array<string | null> | null;
	isActiveOnAll?: boolean | null;
} & Record<string, unknown>;
type Out_WorkflowConditionFieldsOutput = {
	status?: 'success' | null;
	data?: Out_WorkflowConditionFieldsDataOutputDto | null;
} & Record<string, unknown>;
type Out_WorkflowConditionOperatorOutputDto = {
	id?: string | null;
	label?: string | null;
} & Record<string, unknown>;
type Out_WorkflowDelayDurationOutputDto = {
	value?: number | null;
	unit?: 'hour' | 'minute' | 'day' | null;
} & Record<string, unknown>;
type Out_WorkflowMessageOutputDto = {
	subject?: string | null;
	html?: string | null;
	text?: string | null;
} & Record<string, unknown>;
type Out_WorkflowPathConditionOutputDto = {
	id?: string | null;
	field?: string | null;
	operator?:
		| 'between'
		| 'equal'
		| 'greater'
		| 'greater_or_equal'
		| 'is_empty'
		| 'is_not_empty'
		| 'less'
		| 'less_or_equal'
		| 'like'
		| 'multiselect_equals'
		| 'multiselect_not_equals'
		| 'not_between'
		| 'not_equal'
		| 'not_like'
		| 'select_any_in'
		| 'select_equals'
		| 'select_not_any_in'
		| 'select_not_equals'
		| 'starts_with'
		| null;
	values?: Array<string | null> | null;
} & Record<string, unknown>;
type Out_WorkflowStepPathOutputDto = {
	id?: string | null;
	name?: string | null;
	position?: number | null;
	matches?: 'all' | 'any' | 'none' | null;
	conditions?: Array<Out_WorkflowPathConditionOutputDto | null> | null;
} & Record<string, unknown>;
type Out_WorkflowStepPathOutputDto_2026_09_22 = {
	id?: string | null;
	name?: string | null;
	position?: number | null;
	conditions?: Array<Out_WorkflowPathConditionOutputDto | null> | null;
	matches?: 'all' | 'any' | 'none' | 'not_all' | null;
} & Record<string, unknown>;
type Out_WorkflowTriggerOffsetOutputDto = {
	value?: number | null;
	unit?: 'hour' | 'minute' | 'day' | null;
} & Record<string, unknown>;
type Out_WorkspacePlatformDto = {
	name?: string | null;
	slug?: string | null;
} & Record<string, unknown>;
type Out_calendarEventOwner = {
	email?: string | null;
	name?: string | null;
} & Record<string, unknown>;
export type CalOperationInputs = {
	'allowlists.get': {
		service: string;
	};
	'allowlists.list': Record<string, unknown>;
	'bookingAttendees.add': {
		bookingUid: string;
		name: string;
		timeZone: string;
		phoneNumber?: string;
		language?:
			| 'ar'
			| 'ca'
			| 'de'
			| 'es'
			| 'eu'
			| 'he'
			| 'id'
			| 'ja'
			| 'lv'
			| 'pl'
			| 'ro'
			| 'sr'
			| 'th'
			| 'vi'
			| 'az'
			| 'cs'
			| 'el'
			| 'es-419'
			| 'fi'
			| 'hr'
			| 'it'
			| 'km'
			| 'nl'
			| 'pt'
			| 'ru'
			| 'sv'
			| 'tr'
			| 'zh-CN'
			| 'bg'
			| 'da'
			| 'en'
			| 'et'
			| 'fr'
			| 'hu'
			| 'iw'
			| 'ko'
			| 'no'
			| 'pt-BR'
			| 'sk'
			| 'sl'
			| 'ta'
			| 'uk'
			| 'zh-TW'
			| 'bn';
		email: string;
	};
	'bookingAttendees.get': {
		bookingUid: string;
		attendeeId: number;
	};
	'bookingAttendees.list': {
		bookingUid: string;
	};
	'bookingEmailVerification.checkRequired': {
		email: string;
		userSessionEmail?: string;
	};
	'bookingEmailVerification.sendCode': {
		email: string;
		username?: string;
		language?: string;
		isVerifyingEmail?: boolean;
		eventTypeId?: number;
	};
	'bookingEmailVerification.verifyCode': {
		email: string;
		code: string;
	};
	'bookings.addGuests': {
		bookingUid: string;
		guests?: Array<In_Guest>;
		contactIds?: Array<string>;
		contactTagIds?: Array<string>;
	};
	'bookings.cancel': {
		uid: string;
		cancellationReason?: string;
		cancelSubsequentBookings?: boolean;
		seatUid?: string;
		allRemainingBookings?: boolean;
	};
	'bookings.confirm': {
		uid: string;
	};
	'bookings.confirmSeats': {
		bookingUid: string;
		seatUids: Array<string>;
	};
	'bookings.create': {
		start?: string | string;
		attendee: In_CreateBookingAttendee;
		bookingFieldsResponses?: Record<string, unknown>;
		leadEnrichmentOptOut?: boolean;
		eventTypeId?: number;
		eventTypeSlug?: string;
		username?: string;
		teamSlug?: string;
		organizationSlug?: string;
		usernames?: Array<string>;
		hostUsernames?: Array<string>;
		guests?: Array<string>;
		meetingUrl?: string;
		location?:
			| In_BookingInputAddressLocation_2024_08_13
			| In_BookingInputAttendeeAddressLocation_2024_08_13
			| In_BookingInputAttendeeDefinedLocation_2024_08_13
			| In_BookingInputAttendeePhoneLocation_2024_08_13
			| In_BookingInputIntegrationLocation_2024_08_13
			| In_BookingInputLinkLocation_2024_08_13
			| In_BookingInputPhoneLocation_2024_08_13
			| In_BookingInputOrganizersDefaultAppLocation_2024_08_13;
		metadata?: Record<string, string>;
		lengthInMinutes?: number;
		routing?: In_Routing;
		emailVerificationCode?: string;
		allowConflicts?: boolean;
		allowBookingOutOfBounds?: boolean;
		skipBookingLimits?: boolean;
		instant?: boolean;
		instantMeetingExpiresInSeconds?: number;
		recurrenceCount?: number;
	};
	'bookings.decline': {
		uid: string;
		reason?: string;
	};
	'bookings.declineSeats': {
		bookingUid: string;
		seatUids: Array<string>;
		reason?: string;
	};
	'bookings.get': {
		uid: string;
	};
	'bookings.getBySeat': {
		seatUid: string;
	};
	'bookings.getCalendarLinks': {
		bookingUid: string;
	};
	'bookings.getRoutingTrace': {
		bookingUid: string;
	};
	'bookings.list': {
		status?: 'upcoming' | 'recurring' | 'past' | 'cancelled' | 'unconfirmed';
		attendeeEmail?: string;
		attendeeName?: string;
		bookingUid?: string;
		eventTypeIds?: string;
		eventTypeId?: number | string;
		teamsIds?: string;
		teamId?: number | string;
		afterStart?: string;
		beforeEnd?: string;
		afterCreatedAt?: string;
		beforeCreatedAt?: string;
		afterUpdatedAt?: string;
		beforeUpdatedAt?: string;
		sortStart?: 'asc' | 'desc';
		sortEnd?: 'asc' | 'desc';
		sortCreated?: 'asc' | 'desc';
		sortUpdatedAt?: 'asc' | 'desc';
		cursor?: string;
		limit?: number;
		take?: number;
		skip?: number;
	};
	'bookings.listConferencingSessions': {
		bookingUid: string;
	};
	'bookings.listRecordings': {
		bookingUid: string;
	};
	'bookings.listReferences': {
		bookingUid: string;
		type?:
			| 'google_calendar'
			| 'office365_calendar'
			| 'daily_video'
			| 'google_video'
			| 'office365_video'
			| 'zoom_video';
	};
	'bookings.listTranscripts': {
		bookingUid: string;
	};
	'bookings.markAbsent': {
		bookingUid: string;
		host?: boolean;
		attendees?: Array<In_MarkAbsentAttendee>;
	};
	'bookings.reassign': {
		bookingUid: string;
		userUuid?: string;
		reason?: string;
	};
	'bookings.reassignToHost': {
		bookingUid: string;
		userId: number;
		reason?: string;
	};
	'bookings.requestReschedule': {
		bookingUid: string;
		rescheduleReason?: string;
	};
	'bookings.reschedule': {
		uid: string;
		start: string;
		lengthInMinutes?: number;
		rescheduledBy?: string;
		reschedulingReason?: string;
		emailVerificationCode?: string;
		rescheduleWithSameHost?: boolean;
		allowConflicts?: boolean;
		allowBookingOutOfBounds?: boolean;
		skipBookingLimits?: boolean;
		seatUid?: string;
	};
	'bookings.updateLocation': {
		bookingUid: string;
		location?:
			| In_UpdateInputAddressLocation_2024_08_13
			| In_UpdateBookingInputAttendeeAddressLocation_2024_08_13
			| In_UpdateBookingInputAttendeeDefinedLocation_2024_08_13
			| In_UpdateBookingInputAttendeePhoneLocation_2024_08_13
			| In_UpdateBookingInputIntegrationLocation_2024_08_13
			| In_UpdateBookingInputLinkLocation_2024_08_13
			| In_UpdateBookingInputPhoneLocation_2024_08_13;
		notifyHosts?: boolean;
	};
	'calendarEvents.get': {
		calendar: 'google';
		eventUid: string;
	};
	'calendarEvents.update': {
		calendar: 'google';
		eventUid: string;
		start?: {
			time?: string;
			timeZone?: string;
		};
		end?: {
			time?: string;
			timeZone?: string;
		};
		title?: string;
		description?: string | null;
		attendees?: Array<In_UpdateCalendarEventAttendee> | null;
		status?: In_CalendarEventStatus | null;
	};
	'calendars.checkConnection': {
		calendar: 'apple' | 'google' | 'office365';
	};
	'calendars.checkIcsFeed': Record<string, unknown>;
	'calendars.disconnect': {
		calendar: 'apple' | 'google' | 'office365';
		id: number;
	};
	'calendars.getConnectUrl': {
		calendar: 'office365' | 'google';
		isDryRun: boolean;
		redir?: string;
	};
	'calendars.list': Record<string, unknown>;
	'calendars.listBusyTimes': {
		loggedInUsersTz?: string;
		timeZone?: string;
		dateFrom: string;
		dateTo: string;
		calendar: Array<string>;
	};
	'calendars.saveCredentials': {
		calendar: 'apple';
		username: string;
		password: string;
	};
	'calendars.saveIcsFeed': {
		urls: Array<string>;
		readOnly?: boolean;
	};
	'conferencing.connect': {
		app: 'google-meet';
	};
	'conferencing.disconnect': {
		app: 'google-meet' | 'zoom' | 'msteams';
	};
	'conferencing.getAuthUrl': {
		app: 'zoom' | 'msteams';
		returnTo: string;
		onErrorReturnTo: string;
	};
	'conferencing.getDefault': Record<string, unknown>;
	'conferencing.list': Record<string, unknown>;
	'conferencing.setDefault': {
		app: 'google-meet' | 'zoom' | 'msteams' | 'daily-video';
	};
	'contacts.addTag': {
		id: string;
		tagId: string;
	};
	'contacts.create': {
		email: string;
		name?: string;
	};
	'contacts.createTag': {
		name: string;
		color?: string;
	};
	'contacts.delete': {
		id: string;
	};
	'contacts.dismissSuggestion': {
		email: string;
	};
	'contacts.getNote': {
		id: string;
	};
	'contacts.list': {
		search?: string;
		contactIds?: Array<string>;
		tagIds?: Array<string>;
		limit?: number;
		cursor?: string;
	};
	'contacts.listMeetings': {
		id: string;
		status: 'upcoming' | 'past';
		cursor?: string;
	};
	'contacts.listSuggestions': {
		limit?: number;
		cursor?: string;
	};
	'contacts.listTags': {
		limit?: number;
		cursor?: string;
	};
	'contacts.removeTag': {
		id: string;
		tagId: string;
	};
	'contacts.update': {
		id: string;
		name?: string;
		note?: string | null;
	};
	'credits.charge': {
		credits: number;
		creditFor: 'SMS' | 'CAL_AI_PHONE_CALL' | 'AI_AGENT';
		externalRef?: string;
	};
	'credits.getAvailable': Record<string, unknown>;
	'destinationCalendars.update': {
		integration: 'apple_calendar' | 'google_calendar' | 'office365_calendar';
		externalId: string;
		delegationCredentialId?: string;
	};
	'discover.bookBusiness': {
		businessUrl: string;
		service: string;
		area: string;
		daysFromToday: number;
		partOfDay: 'morning' | 'afternoon' | 'evening' | 'any';
		budgetDollars?: number;
		idempotencyKey: string;
	};
	'discover.callBusiness': {
		businessUrl: string;
		service: string;
		timing?: string;
		staff?: string;
		notes?: string;
		daysFromToday?: number;
		callerName?: string;
	};
	'discover.getListings': {
		ids: Array<number>;
		includeNextAvailable?: boolean;
	};
	'discover.listFavorites': Record<string, unknown>;
	'discover.requestService': {
		service: string;
		category:
			| 'medical'
			| 'barbers'
			| 'coaching'
			| 'consulting'
			| 'lessons'
			| 'pets'
			| 'sports'
			| 'dance'
			| 'social'
			| 'online-services'
			| 'saas'
			| 'home-services'
			| 'other';
		subcategory?: string;
		searchedArea?: string;
	};
	'discover.search': {
		category?:
			| 'medical'
			| 'barbers'
			| 'coaching'
			| 'consulting'
			| 'lessons'
			| 'pets'
			| 'sports'
			| 'dance'
			| 'social'
			| 'online-services'
			| 'saas'
			| 'home-services'
			| 'other';
		subcategory?:
			| 'dentistry'
			| 'therapy'
			| 'physiotherapy'
			| 'nutrition'
			| 'somatic-and-breathwork'
			| 'doula'
			| 'general-care'
			| 'haircuts'
			| 'beard-and-shave'
			| 'coloring'
			| 'kids-cuts'
			| 'nails'
			| 'waxing'
			| 'lashes'
			| 'skin-and-spa'
			| 'massage'
			| 'tattoo'
			| 'life'
			| 'career'
			| 'executive'
			| 'mindset'
			| 'spiritual'
			| 'business'
			| 'tech-and-ai'
			| 'finance-and-tax'
			| 'legal'
			| 'real-estate'
			| 'marketing'
			| 'hr'
			| 'academic'
			| 'language'
			| 'music-and-voice'
			| 'arts'
			| 'chess'
			| 'veterinary'
			| 'grooming'
			| 'training'
			| 'sitting'
			| 'fitness'
			| 'yoga'
			| 'tennis'
			| 'swimming'
			| 'skiing'
			| 'salsa'
			| 'ballet'
			| 'hip-hop'
			| 'ballroom'
			| 'clubs'
			| 'workshops'
			| 'networking'
			| 'tours'
			| 'photoshoots-and-studios'
			| 'pop-ups-and-showrooms'
			| 'design'
			| 'development'
			| 'writing'
			| 'virtual-assistance'
			| 'legal-advice'
			| 'product-demos'
			| 'onboarding'
			| 'customer-support'
			| 'sales'
			| 'cleaning'
			| 'repairs'
			| 'heating-and-cooling'
			| 'inspections'
			| 'auto';
		query?: string;
		neighborhood?: string;
		onlineOnly?: boolean;
		localQuery?: string;
		area?: string;
		maximumPrice?: number;
		maximumDurationMinutes?: number;
		availableWithin?: 'today' | 'tomorrow' | 'this_week';
	};
	'eventTypePrivateLinks.create': {
		eventTypeId: number;
		expiresAt?: string;
		maxUsageCount?: number;
	};
	'eventTypePrivateLinks.delete': {
		eventTypeId: number;
		linkId: string;
	};
	'eventTypePrivateLinks.list': {
		eventTypeId: number;
	};
	'eventTypePrivateLinks.update': {
		eventTypeId: number;
		linkId: string;
		expiresAt?: string;
		maxUsageCount?: number;
	};
	'eventTypeSequences.book': {
		uid: string;
		idempotencyKey?: string;
		start: string;
		attendee: In_BookEventTypeSequenceAttendeeInput;
		bookingFieldsResponses?: Record<string, unknown>;
		emailVerificationCode?: string;
	};
	'eventTypeSequences.get': {
		uid: string;
	};
	'eventTypeSequences.listSlots': {
		uid: string;
		start: string;
		end: string;
		timeZone?: string;
	};
	'eventTypeWebhooks.create': {
		eventTypeId: number;
		payloadTemplate?: string;
		active: boolean;
		subscriberUrl: string;
		triggers: Array<
			| 'BOOKING_CREATED'
			| 'BOOKING_PAYMENT_INITIATED'
			| 'BOOKING_PAID'
			| 'BOOKING_RESCHEDULED'
			| 'BOOKING_REQUESTED'
			| 'BOOKING_CANCELLED'
			| 'BOOKING_REJECTED'
			| 'BOOKING_SEAT_REJECTED'
			| 'BOOKING_NO_SHOW_UPDATED'
			| 'BOOKING_LOCATION_UPDATED'
			| 'BOOKING_TITLE_UPDATED'
			| 'BOOKING_REASSIGNED'
			| 'BOOKING_SEAT_ACCEPTED'
			| 'FORM_SUBMITTED'
			| 'MEETING_ENDED'
			| 'MEETING_STARTED'
			| 'RECORDING_READY'
			| 'INSTANT_MEETING'
			| 'INSTANT_MEETING_ACCEPTED'
			| 'RECORDING_TRANSCRIPTION_GENERATED'
			| 'OOO_CREATED'
			| 'AFTER_HOSTS_CAL_VIDEO_NO_SHOW'
			| 'AFTER_GUESTS_CAL_VIDEO_NO_SHOW'
			| 'FORM_SUBMITTED_NO_EVENT'
			| 'ROUTING_FORM_FALLBACK_HIT'
			| 'DELEGATION_CREDENTIAL_ERROR'
			| 'WRONG_ASSIGNMENT_REPORT'
			| 'DELEGATION_CREDENTIAL_SECRET_ROTATION_FAILED'
			| 'DELEGATION_CREDENTIAL_ROTATION_REQUIRED'
			| 'DELEGATION_CREDENTIAL_SECRET_ROTATED'
			| 'CALENDAR_ENTRY_REJECTED'
			| 'CAL_EVENT_REGISTRATION_REQUESTED'
			| 'CAL_EVENT_REGISTRATION_CONFIRMED'
			| 'CAL_EVENT_REGISTRATION_WAITLISTED'
			| 'CAL_EVENT_REGISTRATION_DECLINED'
			| 'CAL_EVENT_REGISTRATION_CANCELLED'
			| 'SEQUENCE_BOOKING_CREATED'
		>;
		secret?: string;
		customHeaders?: Array<In_WebhookCustomHeaderInput>;
		version?: '2021-10-20' | '2026-07-27';
		time?: number;
		timeUnit?: 'DAY' | 'HOUR' | 'MINUTE';
	};
	'eventTypeWebhooks.delete': {
		webhookId: number | string;
		eventTypeId: number;
	};
	'eventTypeWebhooks.deleteAll': {
		eventTypeId: number;
	};
	'eventTypeWebhooks.get': {
		webhookId: number | string;
		eventTypeId: number;
	};
	'eventTypeWebhooks.list': {
		eventTypeId: number;
		take?: number;
		skip?: number;
	};
	'eventTypeWebhooks.update': {
		webhookId: number | string;
		eventTypeId: number;
		payloadTemplate?: string;
		active?: boolean;
		subscriberUrl?: string;
		triggers?: Array<
			| 'BOOKING_CREATED'
			| 'BOOKING_PAYMENT_INITIATED'
			| 'BOOKING_PAID'
			| 'BOOKING_RESCHEDULED'
			| 'BOOKING_REQUESTED'
			| 'BOOKING_CANCELLED'
			| 'BOOKING_REJECTED'
			| 'BOOKING_SEAT_REJECTED'
			| 'BOOKING_NO_SHOW_UPDATED'
			| 'BOOKING_LOCATION_UPDATED'
			| 'BOOKING_TITLE_UPDATED'
			| 'BOOKING_REASSIGNED'
			| 'BOOKING_SEAT_ACCEPTED'
			| 'FORM_SUBMITTED'
			| 'MEETING_ENDED'
			| 'MEETING_STARTED'
			| 'RECORDING_READY'
			| 'INSTANT_MEETING'
			| 'INSTANT_MEETING_ACCEPTED'
			| 'RECORDING_TRANSCRIPTION_GENERATED'
			| 'OOO_CREATED'
			| 'AFTER_HOSTS_CAL_VIDEO_NO_SHOW'
			| 'AFTER_GUESTS_CAL_VIDEO_NO_SHOW'
			| 'FORM_SUBMITTED_NO_EVENT'
			| 'ROUTING_FORM_FALLBACK_HIT'
			| 'DELEGATION_CREDENTIAL_ERROR'
			| 'WRONG_ASSIGNMENT_REPORT'
			| 'DELEGATION_CREDENTIAL_SECRET_ROTATION_FAILED'
			| 'DELEGATION_CREDENTIAL_ROTATION_REQUIRED'
			| 'DELEGATION_CREDENTIAL_SECRET_ROTATED'
			| 'CALENDAR_ENTRY_REJECTED'
			| 'CAL_EVENT_REGISTRATION_REQUESTED'
			| 'CAL_EVENT_REGISTRATION_CONFIRMED'
			| 'CAL_EVENT_REGISTRATION_WAITLISTED'
			| 'CAL_EVENT_REGISTRATION_DECLINED'
			| 'CAL_EVENT_REGISTRATION_CANCELLED'
			| 'SEQUENCE_BOOKING_CREATED'
		>;
		secret?: string;
		customHeaders?: Array<In_WebhookCustomHeaderInput>;
		version?: '2021-10-20' | '2026-07-27';
		time?: number;
		timeUnit?: 'DAY' | 'HOUR' | 'MINUTE';
	};
	'eventTypes.create': {
		calendarInvites?: In_CalendarInvitesInput_2024_06_14;
		lengthInMinutes: number;
		lengthInMinutesOptions?: Array<number>;
		title: string;
		slug: string;
		description?: string;
		slotInterval?: number;
		minimumBookingNotice?: number;
		beforeEventBuffer?: number;
		afterEventBuffer?: number;
		scheduleId?: number;
		bookingLimitsCount?:
			| In_BaseBookingLimitsCount_2024_06_14
			| In_Disabled_2024_06_14;
		bookerActiveBookingsLimit?:
			| In_BookerActiveBookingsLimit_2024_06_14
			| In_Disabled_2024_06_14;
		onlyShowFirstAvailableSlot?: boolean;
		bookingLimitsDuration?:
			| In_BaseBookingLimitsDuration_2024_06_14
			| In_Disabled_2024_06_14;
		bookingWindow?:
			| In_BusinessDaysWindow_2024_06_14
			| In_CalendarDaysWindow_2024_06_14
			| In_RangeWindow_2024_06_14
			| In_Disabled_2024_06_14;
		offsetStart?: number;
		bookerLayouts?: In_BookerLayouts_2024_06_14;
		confirmationPolicy?:
			| In_BaseConfirmationPolicy_2024_06_14
			| In_Disabled_2024_06_14;
		recurrence?: In_Recurrence_2024_06_14 | In_Disabled_2024_06_14;
		requiresBookerEmailVerification?: boolean;
		skipAttendeeEmailDeliverabilityCheck?: boolean;
		emailSettings?: In_EmailSettings_2024_06_14;
		hideCalendarNotes?: boolean;
		lockTimeZoneToggleOnBookingPage?: boolean;
		color?: In_EventTypeColor_2024_06_14;
		seats?: In_Seats_2024_06_14 | In_Disabled_2024_06_14;
		customName?: string;
		destinationCalendar?: In_DestinationCalendar_2024_06_14;
		useDestinationCalendarEmail?: boolean;
		hideCalendarEventDetails?: boolean;
		successRedirectUrl?: string;
		hideOrganizerEmail?: boolean;
		calVideoSettings?: In_CalVideoSettings;
		hidden?: boolean;
		bookingRequiresAuthentication?: boolean;
		disableCancelling?: In_DisableCancelling_2024_06_14;
		disableRescheduling?: In_DisableRescheduling_2024_06_14;
		interfaceLanguage?:
			| ''
			| 'en'
			| 'ar'
			| 'az'
			| 'bg'
			| 'bn'
			| 'ca'
			| 'cs'
			| 'da'
			| 'de'
			| 'el'
			| 'es'
			| 'es-419'
			| 'eu'
			| 'et'
			| 'fi'
			| 'fr'
			| 'he'
			| 'hu'
			| 'it'
			| 'ja'
			| 'km'
			| 'ko'
			| 'nl'
			| 'no'
			| 'pl'
			| 'pt-BR'
			| 'pt'
			| 'ro'
			| 'ru'
			| 'sk-SK'
			| 'sl'
			| 'sr'
			| 'sv'
			| 'tr'
			| 'uk'
			| 'vi'
			| 'zh-CN'
			| 'zh-TW';
		weekStart?:
			| (
					| 'Sunday'
					| 'Monday'
					| 'Tuesday'
					| 'Wednesday'
					| 'Thursday'
					| 'Friday'
					| 'Saturday'
			  )
			| null;
		allowReschedulingPastBookings?: boolean;
		allowReschedulingCancelledBookings?: boolean;
		showOptimizedSlots?: boolean;
		useIsolatedAvailability?: boolean;
		privateNoteEnabled?: boolean;
		privateNoteMode?: In_PrivateNoteMode;
		privateNoteTemplate?: string;
		locations?: Array<
			| In_InputAddressLocation_2024_06_14
			| In_InputLinkLocation_2024_06_14
			| In_InputIntegrationLocation_2024_06_14
			| In_InputPhoneLocation_2024_06_14
			| In_InputAttendeeAddressLocation_2024_06_14
			| In_InputAttendeePhoneLocation_2024_06_14
			| In_InputAttendeeDefinedLocation_2024_06_14
		>;
		bookingFields?: Array<
			| In_SystemFullNameFieldInput_2026_06_12
			| In_SystemSplitNameFieldInput_2026_06_12
			| In_SystemEmailFieldInput_2026_06_12
			| In_SystemLocationFieldInput_2026_06_12
			| In_SystemTitleFieldInput_2026_06_12
			| In_SystemNotesFieldInput_2026_06_12
			| In_SystemGuestsFieldInput_2026_06_12
			| In_SystemRescheduleReasonFieldInput_2026_06_12
			| In_SystemAttendeePhoneFieldInput_2026_06_12
			| In_SystemSmsReminderFieldInput_2026_06_12
			| In_SystemAiAgentPhoneFieldInput_2026_06_12
			| In_CustomEmailFieldInput_2026_06_12
			| In_CustomPhoneFieldInput_2026_06_12
			| In_CustomAddressFieldInput_2026_06_12
			| In_CustomShortTextFieldInput_2026_06_12
			| In_CustomNumberFieldInput_2026_06_12
			| In_CustomLongTextFieldInput_2026_06_12
			| In_CustomSelectFieldInput_2026_06_12
			| In_CustomMultiSelectFieldInput_2026_06_12
			| In_CustomMultiEmailFieldInput_2026_06_12
			| In_CustomCheckboxGroupFieldInput_2026_06_12
			| In_CustomCheckboxFieldInput_2026_06_12
			| In_CustomRadioGroupFieldInput_2026_06_12
			| In_CustomUrlFieldInput_2026_06_12
		>;
		crm?: In_CrmSettingsInput_2026_06_12;
	};
	'eventTypes.createBookingField': {
		eventTypeId: number;
		bookingFields: Array<
			| In_SystemFullNameFieldInput_2026_06_12
			| In_SystemSplitNameFieldInput_2026_06_12
			| In_SystemEmailFieldInput_2026_06_12
			| In_SystemLocationFieldInput_2026_06_12
			| In_SystemTitleFieldInput_2026_06_12
			| In_SystemNotesFieldInput_2026_06_12
			| In_SystemGuestsFieldInput_2026_06_12
			| In_SystemRescheduleReasonFieldInput_2026_06_12
			| In_SystemAttendeePhoneFieldInput_2026_06_12
			| In_SystemSmsReminderFieldInput_2026_06_12
			| In_SystemAiAgentPhoneFieldInput_2026_06_12
			| In_CustomEmailFieldInput_2026_06_12
			| In_CustomPhoneFieldInput_2026_06_12
			| In_CustomAddressFieldInput_2026_06_12
			| In_CustomShortTextFieldInput_2026_06_12
			| In_CustomNumberFieldInput_2026_06_12
			| In_CustomLongTextFieldInput_2026_06_12
			| In_CustomSelectFieldInput_2026_06_12
			| In_CustomMultiSelectFieldInput_2026_06_12
			| In_CustomMultiEmailFieldInput_2026_06_12
			| In_CustomCheckboxGroupFieldInput_2026_06_12
			| In_CustomCheckboxFieldInput_2026_06_12
			| In_CustomRadioGroupFieldInput_2026_06_12
			| In_CustomUrlFieldInput_2026_06_12
		>;
	};
	'eventTypes.delete': {
		eventTypeId: number;
	};
	'eventTypes.deleteBookingField': {
		eventTypeId: number;
		slug: string;
	};
	'eventTypes.get': {
		eventTypeId: number | string;
	};
	'eventTypes.getCalendarInvites': {
		eventTypeId: number;
	};
	'eventTypes.getCrmSyncErrors': {
		eventTypeId: number;
		appSlug: string;
		includeDismissed?: boolean;
		cursor?: string;
		limit?: number;
	};
	'eventTypes.getHistory': {
		eventTypeId: number;
		limit?: number;
		cursor?: string;
	};
	'eventTypes.getSchedulingConfig': {
		eventTypeId: number;
	};
	'eventTypes.list': {
		username?: string;
		eventSlug?: string;
		usernames?: string;
		orgSlug?: string;
		orgId?: number;
		sortCreatedAt?: 'asc' | 'desc';
	};
	'eventTypes.listBookingFields': {
		eventTypeId: number;
	};
	'eventTypes.replaceBookingFields': {
		eventTypeId: number;
		bookingFields: Array<
			| In_SystemFullNameFieldInput_2026_06_12
			| In_SystemSplitNameFieldInput_2026_06_12
			| In_SystemEmailFieldInput_2026_06_12
			| In_SystemLocationFieldInput_2026_06_12
			| In_SystemTitleFieldInput_2026_06_12
			| In_SystemNotesFieldInput_2026_06_12
			| In_SystemGuestsFieldInput_2026_06_12
			| In_SystemRescheduleReasonFieldInput_2026_06_12
			| In_SystemAttendeePhoneFieldInput_2026_06_12
			| In_SystemSmsReminderFieldInput_2026_06_12
			| In_SystemAiAgentPhoneFieldInput_2026_06_12
			| In_CustomEmailFieldInput_2026_06_12
			| In_CustomPhoneFieldInput_2026_06_12
			| In_CustomAddressFieldInput_2026_06_12
			| In_CustomShortTextFieldInput_2026_06_12
			| In_CustomNumberFieldInput_2026_06_12
			| In_CustomLongTextFieldInput_2026_06_12
			| In_CustomSelectFieldInput_2026_06_12
			| In_CustomMultiSelectFieldInput_2026_06_12
			| In_CustomMultiEmailFieldInput_2026_06_12
			| In_CustomCheckboxGroupFieldInput_2026_06_12
			| In_CustomCheckboxFieldInput_2026_06_12
			| In_CustomRadioGroupFieldInput_2026_06_12
			| In_CustomUrlFieldInput_2026_06_12
		>;
	};
	'eventTypes.update': {
		eventTypeId: number;
		calendarInvites?: In_CalendarInvitesInput_2024_06_14;
		lengthInMinutes?: number;
		lengthInMinutesOptions?: Array<number>;
		title?: string;
		slug?: string;
		description?: string;
		slotInterval?: number;
		minimumBookingNotice?: number;
		beforeEventBuffer?: number;
		afterEventBuffer?: number;
		scheduleId?: number;
		bookingLimitsCount?:
			| In_BaseBookingLimitsCount_2024_06_14
			| In_Disabled_2024_06_14;
		bookerActiveBookingsLimit?:
			| In_BookerActiveBookingsLimit_2024_06_14
			| In_Disabled_2024_06_14;
		onlyShowFirstAvailableSlot?: boolean;
		bookingLimitsDuration?:
			| In_BaseBookingLimitsDuration_2024_06_14
			| In_Disabled_2024_06_14;
		bookingWindow?:
			| In_BusinessDaysWindow_2024_06_14
			| In_CalendarDaysWindow_2024_06_14
			| In_RangeWindow_2024_06_14
			| In_Disabled_2024_06_14;
		offsetStart?: number;
		bookerLayouts?: In_BookerLayouts_2024_06_14;
		confirmationPolicy?:
			| In_BaseConfirmationPolicy_2024_06_14
			| In_Disabled_2024_06_14;
		bookingProposalCount?: number | null;
		recurrence?: In_Recurrence_2024_06_14 | In_Disabled_2024_06_14;
		requiresBookerEmailVerification?: boolean;
		skipAttendeeEmailDeliverabilityCheck?: boolean;
		emailSettings?: In_EmailSettings_2024_06_14;
		hideCalendarNotes?: boolean;
		lockTimeZoneToggleOnBookingPage?: boolean;
		color?: In_EventTypeColor_2024_06_14;
		seats?: In_Seats_2024_06_14 | In_Disabled_2024_06_14;
		customName?: string;
		destinationCalendar?: In_DestinationCalendar_2024_06_14;
		useDestinationCalendarEmail?: boolean;
		hideCalendarEventDetails?: boolean;
		successRedirectUrl?: string;
		hideOrganizerEmail?: boolean;
		calVideoSettings?: In_CalVideoSettings;
		hidden?: boolean;
		bookingRequiresAuthentication?: boolean;
		disableCancelling?: In_DisableCancelling_2024_06_14;
		disableRescheduling?: In_DisableRescheduling_2024_06_14;
		interfaceLanguage?:
			| ''
			| 'en'
			| 'ar'
			| 'az'
			| 'bg'
			| 'bn'
			| 'ca'
			| 'cs'
			| 'da'
			| 'de'
			| 'el'
			| 'es'
			| 'es-419'
			| 'eu'
			| 'et'
			| 'fi'
			| 'fr'
			| 'he'
			| 'hu'
			| 'it'
			| 'ja'
			| 'km'
			| 'ko'
			| 'nl'
			| 'no'
			| 'pl'
			| 'pt-BR'
			| 'pt'
			| 'ro'
			| 'ru'
			| 'sk-SK'
			| 'sl'
			| 'sr'
			| 'sv'
			| 'tr'
			| 'uk'
			| 'vi'
			| 'zh-CN'
			| 'zh-TW';
		weekStart?:
			| (
					| 'Sunday'
					| 'Monday'
					| 'Tuesday'
					| 'Wednesday'
					| 'Thursday'
					| 'Friday'
					| 'Saturday'
			  )
			| null;
		allowReschedulingPastBookings?: boolean;
		allowReschedulingCancelledBookings?: boolean;
		showOptimizedSlots?: boolean;
		useIsolatedAvailability?: boolean;
		privateNoteEnabled?: boolean;
		privateNoteMode?: In_PrivateNoteMode;
		privateNoteTemplate?: string;
		allowAffectingUpcomingBookings?: boolean;
		locations?: Array<
			| In_InputAddressLocation_2024_06_14
			| In_InputLinkLocation_2024_06_14
			| In_InputIntegrationLocation_2024_06_14
			| In_InputPhoneLocation_2024_06_14
			| In_InputAttendeeAddressLocation_2024_06_14
			| In_InputAttendeePhoneLocation_2024_06_14
			| In_InputAttendeeDefinedLocation_2024_06_14
		>;
		bookingFields?: Array<
			| In_SystemFullNameFieldInput_2026_06_12
			| In_SystemSplitNameFieldInput_2026_06_12
			| In_SystemEmailFieldInput_2026_06_12
			| In_SystemLocationFieldInput_2026_06_12
			| In_SystemTitleFieldInput_2026_06_12
			| In_SystemNotesFieldInput_2026_06_12
			| In_SystemGuestsFieldInput_2026_06_12
			| In_SystemRescheduleReasonFieldInput_2026_06_12
			| In_SystemAttendeePhoneFieldInput_2026_06_12
			| In_SystemSmsReminderFieldInput_2026_06_12
			| In_SystemAiAgentPhoneFieldInput_2026_06_12
			| In_CustomEmailFieldInput_2026_06_12
			| In_CustomPhoneFieldInput_2026_06_12
			| In_CustomAddressFieldInput_2026_06_12
			| In_CustomShortTextFieldInput_2026_06_12
			| In_CustomNumberFieldInput_2026_06_12
			| In_CustomLongTextFieldInput_2026_06_12
			| In_CustomSelectFieldInput_2026_06_12
			| In_CustomMultiSelectFieldInput_2026_06_12
			| In_CustomMultiEmailFieldInput_2026_06_12
			| In_CustomCheckboxGroupFieldInput_2026_06_12
			| In_CustomCheckboxFieldInput_2026_06_12
			| In_CustomRadioGroupFieldInput_2026_06_12
			| In_CustomUrlFieldInput_2026_06_12
		>;
		crm?: In_CrmSettingsInput_2026_06_12;
	};
	'eventTypes.updateBookingFields': {
		eventTypeId: number;
		bookingFields: Array<
			{
				slug: string;
			} & (
				| In_PartialOmitSystemFullNameFieldInput_2026_06_12Field
				| In_PartialOmitSystemSplitNameFieldInput_2026_06_12Field
				| In_PartialOmitSystemEmailFieldInput_2026_06_12Field
				| In_PartialOmitSystemLocationFieldInput_2026_06_12Field
				| In_PartialOmitSystemTitleFieldInput_2026_06_12Field
				| In_PartialOmitSystemNotesFieldInput_2026_06_12Field
				| In_PartialOmitSystemGuestsFieldInput_2026_06_12Field
				| In_PartialOmitSystemRescheduleReasonFieldInput_2026_06_12Field
				| In_PartialOmitSystemAttendeePhoneFieldInput_2026_06_12Field
				| In_PartialOmitCustomEmailFieldInput_2026_06_12Field
				| In_PartialOmitCustomPhoneFieldInput_2026_06_12Field
				| In_PartialOmitCustomAddressFieldInput_2026_06_12Field
				| In_PartialOmitCustomShortTextFieldInput_2026_06_12Field
				| In_PartialOmitCustomNumberFieldInput_2026_06_12Field
				| In_PartialOmitCustomLongTextFieldInput_2026_06_12Field
				| In_PartialOmitCustomSelectFieldInput_2026_06_12Field
				| In_PartialOmitCustomMultiSelectFieldInput_2026_06_12Field
				| In_PartialOmitCustomMultiEmailFieldInput_2026_06_12Field
				| In_PartialOmitCustomCheckboxGroupFieldInput_2026_06_12Field
				| In_PartialOmitCustomCheckboxFieldInput_2026_06_12Field
				| In_PartialOmitCustomRadioGroupFieldInput_2026_06_12Field
				| In_PartialOmitCustomUrlFieldInput_2026_06_12Field
			)
		>;
	};
	'eventTypes.updateCalendarInvites': {
		eventTypeId: number;
		host?: In_CalendarInviteTemplateInputDto;
		guest?: In_CalendarInviteTemplateInputDto;
	};
	'events.approveAllRegistrations': {
		uuid: string;
		search?: string;
		locationId?: string;
		retry?: boolean;
	};
	'events.approveRegistration': {
		registrationId: string;
		uuid: string;
	};
	'events.cancel': {
		uuid: string;
		reason?: string;
	};
	'events.cancelMessage': {
		messageId: string;
		uuid: string;
	};
	'events.checkIn': {
		registrationId: string;
		uuid: string;
	};
	'events.checkInByToken': {
		uuid: string;
		checkInToken: string;
	};
	'events.countRegistrations': {
		uuid: string;
	};
	'events.create': {
		title: string;
		kind?: 'single' | 'series';
		repeat?: In_EventRepeatInput;
		additionalSessions?: Array<In_EventSessionTimesInput>;
		askToConfirmHoursBefore?: 12 | 24 | 48 | 72 | 96;
		startTime: string;
		endTime: string;
		timeZone: string;
		slug?: string;
		description?: string | null;
		visibility?: 'PUBLIC' | 'UNLISTED';
		capacity?: number | null;
		waitlistEnabled?: boolean;
		paymentTimeoutMinutes?: number | null;
		registrationOpensAt?: string | null;
		registrationClosesAt?: string | null;
		requiresApproval?: boolean;
		showOrganizerEmail?: boolean;
		guestList?: 'hidden' | 'names' | 'count';
		showPresentedBy?: boolean;
		theme?: ('light' | 'dark') | null;
		background?: In_EventBackgroundInput | null;
		lineup?: In_EventLineupInput | null;
		schedule?: Array<In_EventScheduleItemInput>;
		registrationFields?: Array<
			| In_SystemFullNameFieldInput_2026_06_12
			| In_SystemSplitNameFieldInput_2026_06_12
			| In_SystemEmailFieldInput_2026_06_12
			| In_SystemLocationFieldInput_2026_06_12
			| In_SystemTitleFieldInput_2026_06_12
			| In_SystemNotesFieldInput_2026_06_12
			| In_SystemGuestsFieldInput_2026_06_12
			| In_SystemRescheduleReasonFieldInput_2026_06_12
			| In_SystemAttendeePhoneFieldInput_2026_06_12
			| In_SystemSmsReminderFieldInput_2026_06_12
			| In_SystemAiAgentPhoneFieldInput_2026_06_12
			| In_CustomEmailFieldInput_2026_06_12
			| In_CustomPhoneFieldInput_2026_06_12
			| In_CustomAddressFieldInput_2026_06_12
			| In_CustomShortTextFieldInput_2026_06_12
			| In_CustomNumberFieldInput_2026_06_12
			| In_CustomLongTextFieldInput_2026_06_12
			| In_CustomSelectFieldInput_2026_06_12
			| In_CustomMultiSelectFieldInput_2026_06_12
			| In_CustomMultiEmailFieldInput_2026_06_12
			| In_CustomCheckboxGroupFieldInput_2026_06_12
			| In_CustomCheckboxFieldInput_2026_06_12
			| In_CustomRadioGroupFieldInput_2026_06_12
			| In_CustomUrlFieldInput_2026_06_12
		>;
		hosts?: Array<In_EventHostInput>;
		liveStreams?: Array<In_EventLiveStreamInput>;
		category?: 'meetup' | 'conference' | 'music' | 'sports';
		price?: number | null;
		currency?:
			| (
					| 'usd'
					| 'eur'
					| 'gbp'
					| 'cad'
					| 'aud'
					| 'chf'
					| 'nzd'
					| 'jpy'
					| 'brl'
					| 'mxn'
					| 'inr'
					| 'sgd'
					| 'hkd'
					| 'dkk'
					| 'nok'
					| 'sek'
					| 'pln'
					| 'czk'
					| 'huf'
					| 'ron'
					| 'bgn'
					| 'krw'
					| 'thb'
					| 'php'
					| 'myr'
					| 'idr'
					| 'try'
					| 'zar'
					| 'aed'
					| 'cop'
			  )
			| null;
		locations?: Array<
			| In_EventAddressLocationInput
			| In_EventLinkLocationInput
			| In_EventIntegrationLocationInput
			| In_EventOrganizersDefaultAppLocationInput
		>;
	};
	'events.createLocation': {
		uuid: string;
		label?: string;
		price?: number;
		currency?:
			| 'usd'
			| 'eur'
			| 'gbp'
			| 'cad'
			| 'aud'
			| 'chf'
			| 'nzd'
			| 'jpy'
			| 'brl'
			| 'mxn'
			| 'inr'
			| 'sgd'
			| 'hkd'
			| 'dkk'
			| 'nok'
			| 'sek'
			| 'pln'
			| 'czk'
			| 'huf'
			| 'ron'
			| 'bgn'
			| 'krw'
			| 'thb'
			| 'php'
			| 'myr'
			| 'idr'
			| 'try'
			| 'zar'
			| 'aed'
			| 'cop';
		capacity?: number;
		type: 'address' | 'link' | 'integration' | 'organizersDefaultApp';
		address?: string;
		link?: string;
		integration?:
			| 'cal-video'
			| 'google-meet'
			| 'zoom'
			| 'whereby-video'
			| 'whatsapp-video'
			| 'webex-video'
			| 'telegram-video'
			| 'tandem'
			| 'sylaps-video'
			| 'skype-video'
			| 'sirius-video'
			| 'signal-video'
			| 'shimmer-video'
			| 'salesroom-video'
			| 'roam-video'
			| 'riverside-video'
			| 'ping-video'
			| 'office365-video'
			| 'mirotalk-video'
			| 'jitsi'
			| 'jelly-video'
			| 'jelly-conferencing'
			| 'huddle'
			| 'facetime-video'
			| 'element-call-video'
			| 'eightxeight-video'
			| 'discord-video'
			| 'demodesk-video'
			| 'campfire-video';
		credentialId?: number;
	};
	'events.declineRegistration': {
		registrationId: string;
		uuid: string;
	};
	'events.delete': {
		uuid: string;
	};
	'events.deleteCoverImage': {
		uuid: string;
	};
	'events.deleteLocation': {
		locationId: string;
		uuid: string;
	};
	'events.get': {
		uuid: string;
	};
	'events.getCoordinates': {
		uuid: string;
	};
	'events.invite': {
		uuid: string;
		emails?: Array<string>;
		contactIds?: Array<string>;
		contactTagIds?: Array<string>;
		pastEventUuids?: Array<string>;
		hostNote?: string;
	};
	'events.inviteCoHost': {
		uuid: string;
		email: string;
	};
	'events.list': {
		cursor?: string;
		limit?: number;
		slug?: string;
		status?: 'draft' | 'upcoming' | 'past';
	};
	'events.listCoHosts': {
		uuid: string;
	};
	'events.listHostCandidates': {
		cursor?: string;
		limit?: number;
		search?: string;
		uuid: string;
	};
	'events.listLocations': {
		uuid: string;
	};
	'events.listMessages': {
		cursor?: string;
		uuid: string;
	};
	'events.listRegistrations': {
		cursor?: string;
		limit?: number;
		status?: Array<
			| 'PENDING_APPROVAL'
			| 'WAITLISTED'
			| 'PENDING_PAYMENT'
			| 'PENDING_CONFIRMATION'
			| 'OFFER_EXPIRED'
			| 'CONFIRMED'
			| 'DECLINED'
			| 'CANCELLED'
			| 'RESERVED'
		>;
		rsvpResponse?: 'YES' | 'NO' | 'MAYBE';
		search?: string;
		locationId?: string;
		uuid: string;
	};
	'events.publish': {
		uuid: string;
	};
	'events.removeCoHost': {
		coHostId: string;
		uuid: string;
	};
	'events.reorderCoHosts': {
		uuid: string;
		coHostIds: Array<string>;
	};
	'events.sendMessage': {
		uuid: string;
		segment: 'GOING' | 'MAYBE' | 'PENDING';
		subject: string;
		body: string;
		scheduledAt?: string;
		locationId?: string;
		checkedIn?: boolean;
		contactTagId?: string;
	};
	'events.undoCheckIn': {
		registrationId: string;
		uuid: string;
	};
	'events.update': {
		uuid: string;
		title?: string;
		endTime?: string;
		timeZone?: string;
		description?: string | null;
		paymentTimeoutMinutes?: number | null;
		registrationOpensAt?: string | null;
		registrationClosesAt?: string | null;
		theme?: ('light' | 'dark') | null;
		background?: In_EventBackgroundInput | null;
		lineup?: In_EventLineupInput | null;
		schedule?: Array<In_EventScheduleItemInput>;
		registrationFields?: Array<
			| In_SystemFullNameFieldInput_2026_06_12
			| In_SystemSplitNameFieldInput_2026_06_12
			| In_SystemEmailFieldInput_2026_06_12
			| In_SystemLocationFieldInput_2026_06_12
			| In_SystemTitleFieldInput_2026_06_12
			| In_SystemNotesFieldInput_2026_06_12
			| In_SystemGuestsFieldInput_2026_06_12
			| In_SystemRescheduleReasonFieldInput_2026_06_12
			| In_SystemAttendeePhoneFieldInput_2026_06_12
			| In_SystemSmsReminderFieldInput_2026_06_12
			| In_SystemAiAgentPhoneFieldInput_2026_06_12
			| In_CustomEmailFieldInput_2026_06_12
			| In_CustomPhoneFieldInput_2026_06_12
			| In_CustomAddressFieldInput_2026_06_12
			| In_CustomShortTextFieldInput_2026_06_12
			| In_CustomNumberFieldInput_2026_06_12
			| In_CustomLongTextFieldInput_2026_06_12
			| In_CustomSelectFieldInput_2026_06_12
			| In_CustomMultiSelectFieldInput_2026_06_12
			| In_CustomMultiEmailFieldInput_2026_06_12
			| In_CustomCheckboxGroupFieldInput_2026_06_12
			| In_CustomCheckboxFieldInput_2026_06_12
			| In_CustomRadioGroupFieldInput_2026_06_12
			| In_CustomUrlFieldInput_2026_06_12
		>;
		hosts?: Array<In_EventHostInput>;
		liveStreams?: Array<In_EventLiveStreamInput>;
		price?: number | null;
		currency?:
			| (
					| 'usd'
					| 'eur'
					| 'gbp'
					| 'cad'
					| 'aud'
					| 'chf'
					| 'nzd'
					| 'jpy'
					| 'brl'
					| 'mxn'
					| 'inr'
					| 'sgd'
					| 'hkd'
					| 'dkk'
					| 'nok'
					| 'sek'
					| 'pln'
					| 'czk'
					| 'huf'
					| 'ron'
					| 'bgn'
					| 'krw'
					| 'thb'
					| 'php'
					| 'myr'
					| 'idr'
					| 'try'
					| 'zar'
					| 'aed'
					| 'cop'
			  )
			| null;
		startTime?: string;
		slug?: string;
		visibility?: 'PUBLIC' | 'UNLISTED';
		capacity?: number | null;
		waitlistEnabled?: boolean;
		requiresApproval?: boolean;
		showOrganizerEmail?: boolean;
		guestList?: 'hidden' | 'names' | 'count';
		showPresentedBy?: boolean;
		category?: 'meetup' | 'conference' | 'music' | 'sports';
		askToConfirmHoursBefore?: (12 | 24 | 48 | 72 | 96) | null;
	};
	'events.updateCoordinates': {
		uuid: string;
		latitude: number;
		longitude: number;
	};
	'events.updateLocation': {
		locationId: string;
		uuid: string;
		label?: string | null;
		price?: number | null;
		currency?:
			| 'usd'
			| 'eur'
			| 'gbp'
			| 'cad'
			| 'aud'
			| 'chf'
			| 'nzd'
			| 'jpy'
			| 'brl'
			| 'mxn'
			| 'inr'
			| 'sgd'
			| 'hkd'
			| 'dkk'
			| 'nok'
			| 'sek'
			| 'pln'
			| 'czk'
			| 'huf'
			| 'ron'
			| 'bgn'
			| 'krw'
			| 'thb'
			| 'php'
			| 'myr'
			| 'idr'
			| 'try'
			| 'zar'
			| 'aed'
			| 'cop';
		capacity?: number | null;
		type: 'address' | 'link' | 'integration' | 'organizersDefaultApp';
		address?: string;
		link?: string;
		integration?:
			| 'cal-video'
			| 'google-meet'
			| 'zoom'
			| 'whereby-video'
			| 'whatsapp-video'
			| 'webex-video'
			| 'telegram-video'
			| 'tandem'
			| 'sylaps-video'
			| 'skype-video'
			| 'sirius-video'
			| 'signal-video'
			| 'shimmer-video'
			| 'salesroom-video'
			| 'roam-video'
			| 'riverside-video'
			| 'ping-video'
			| 'office365-video'
			| 'mirotalk-video'
			| 'jitsi'
			| 'jelly-video'
			| 'jelly-conferencing'
			| 'huddle'
			| 'facetime-video'
			| 'element-call-video'
			| 'eightxeight-video'
			| 'discord-video'
			| 'demodesk-video'
			| 'campfire-video';
		credentialId?: number;
	};
	'events.uploadCoverImage': {
		uuid: string;
		file: FileInput;
	};
	'events.uploadPersonAvatar': {
		uuid: string;
		file: FileInput;
	};
	'feedback.report': {
		reasons: Array<
			| 'wrong_date_or_time'
			| 'wrong_person_or_event'
			| 'missing_or_incomplete_information'
			| 'looked_in_wrong_place'
			| 'did_not_do_what_i_asked'
			| 'lost_context'
			| 'slow_or_buggy'
			| 'other'
		>;
		details?: string;
		toolName?: string;
	};
	'insights.getAverageBookingDuration': {
		scope: 'user' | 'team' | 'org';
		selectedTeamId?: number;
		timeZone: string;
		columnFilters?: Array<{
			id?: string;
			value?: {
				type?: 'ss' | 'ms' | 't' | 'n' | 'dr';
				data?: Record<string, unknown>;
			};
		}>;
	};
	'insights.getBookingKpis': {
		scope: 'user' | 'team' | 'org';
		selectedTeamId?: number;
		timeZone: string;
		columnFilters?: Array<{
			id?: string;
			value?: {
				type?: 'ss' | 'ms' | 't' | 'n' | 'dr';
				data?: Record<string, unknown>;
			};
		}>;
	};
	'insights.getBookingLimitUsage': {
		scope: 'user' | 'team' | 'org';
		selectedTeamId?: number;
		date?: string;
		eventTypeId?: number | string;
		userUuids?: Array<string>;
		offset: number;
		limit: number;
	};
	'insights.getBookingTrends': {
		scope: 'user' | 'team' | 'org';
		selectedTeamId?: number;
		timeZone: string;
		columnFilters?: Array<{
			id?: string;
			value?: {
				type?: 'ss' | 'ms' | 't' | 'n' | 'dr';
				data?: Record<string, unknown>;
			};
		}>;
	};
	'insights.getRoutingTrends': {
		scope: 'user' | 'team' | 'org';
		selectedTeamId?: number;
		startDate: string;
		endDate: string;
		columnFilters?: Array<{
			id?: string;
			value?: {
				type?: 'ss' | 'ms' | 't' | 'n' | 'dr';
				data?: Record<string, unknown>;
			};
		}>;
		period: 'perDay' | 'perWeek' | 'perMonth';
		limit: number;
		searchQuery?: string;
	};
	'insights.listBookingMembers': {
		scope: 'user' | 'team' | 'org';
		selectedTeamId?: number;
		timeZone: string;
		columnFilters?: Array<{
			id?: string;
			value?: {
				type?: 'ss' | 'ms' | 't' | 'n' | 'dr';
				data?: Record<string, unknown>;
			};
		}>;
	};
	'insights.listFailedBookingsByField': {
		scope: 'user' | 'team' | 'org';
		selectedTeamId?: number;
		startDate: string;
		endDate: string;
		columnFilters?: Array<{
			id?: string;
			value?: {
				type?: 'ss' | 'ms' | 't' | 'n' | 'dr';
				data?: Record<string, unknown>;
			};
		}>;
	};
	'insights.listFormFieldOptions': {
		scope: 'user' | 'team' | 'org';
		selectedTeamId?: number;
		routingFormId?: string;
	};
	'insights.listFormResponseHeaders': {
		scope: 'user' | 'team' | 'org';
		selectedTeamId?: number;
		routingFormId?: string;
	};
	'insights.listFormResponses': {
		scope: 'user' | 'team' | 'org';
		selectedTeamId?: number;
		startDate: string;
		endDate: string;
		columnFilters?: Array<{
			id?: string;
			value?: {
				type?: 'ss' | 'ms' | 't' | 'n' | 'dr';
				data?: Record<string, unknown>;
			};
		}>;
		sorting?: Array<unknown>;
		offset: number;
		limit: number;
	};
	'insights.listFormsByStatus': {
		scope: 'user' | 'team' | 'org';
		selectedTeamId?: number;
		startDate: string;
		endDate: string;
		columnFilters?: Array<{
			id?: string;
			value?: {
				type?: 'ss' | 'ms' | 't' | 'n' | 'dr';
				data?: Record<string, unknown>;
			};
		}>;
	};
	'links.delete': {
		linkUid: string;
	};
	'links.get': {
		linkUid: string;
	};
	'me.clearBookingLimits': Record<string, unknown>;
	'me.get': Record<string, unknown>;
	'me.getBookingLimits': Record<string, unknown>;
	'me.getOnboarding': Record<string, unknown>;
	'me.update': {
		email?: string;
		name?: string;
		timeFormat?: 12 | 24;
		defaultScheduleId?: number;
		weekStart?:
			| 'Monday'
			| 'Tuesday'
			| 'Wednesday'
			| 'Thursday'
			| 'Friday'
			| 'Saturday'
			| 'Sunday';
		timeZone?: string;
		locale?:
			| 'ar'
			| 'ca'
			| 'de'
			| 'es'
			| 'eu'
			| 'he'
			| 'id'
			| 'ja'
			| 'lv'
			| 'pl'
			| 'ro'
			| 'sr'
			| 'th'
			| 'vi'
			| 'az'
			| 'cs'
			| 'el'
			| 'es-419'
			| 'fi'
			| 'hr'
			| 'it'
			| 'km'
			| 'nl'
			| 'pt'
			| 'ru'
			| 'sv'
			| 'tr'
			| 'zh-CN'
			| 'bg'
			| 'da'
			| 'en'
			| 'et'
			| 'fr'
			| 'hu'
			| 'iw'
			| 'ko'
			| 'no'
			| 'pt-BR'
			| 'sk'
			| 'sl'
			| 'ta'
			| 'uk'
			| 'zh-TW'
			| 'bn';
		avatarUrl?: string;
		bio?: string;
		metadata?: Record<string, unknown>;
	};
	'me.updateBookingLimits': {
		perDay?: number | null;
		perWeek?: number | null;
		perMonth?: number | null;
		perYear?: number | null;
	};
	'me.updateOnboarding': {
		username?: string;
		completedOnboarding?: true;
	};
	'notifications.disconnectIMessage': {
		identifier: string;
		subscriptionId?: number;
		subscriptionVersion?: string;
	};
	'notifications.disconnectSlack': {
		identifier: string;
		teamId: string;
		subscriptionId?: number;
		subscriptionVersion?: string;
	};
	'notifications.disconnectTelegram': {
		identifier: string;
		subscriptionId?: number;
		subscriptionVersion?: string;
	};
	'notifications.getIMessageConnectLink': Record<string, unknown>;
	'notifications.getSlackConnectLink': Record<string, unknown>;
	'notifications.getTelegramConnectLink': Record<string, unknown>;
	'notifications.listAgentChannels': Record<string, unknown>;
	'notifications.subscribeAppPush': {
		token: string;
		platform: 'IOS' | 'ANDROID';
		deviceId: string;
	};
	'notifications.unsubscribeAppPush': {
		token: string;
	};
	'notifications.updateAgentChannel': {
		channel: 'slack' | 'telegram' | 'imessage';
		enabled: boolean;
	};
	'orgAttributeOptions.assign': {
		orgId: number;
		userId: number;
		value?: string;
		attributeOptionId?: string;
		attributeId: string;
		weight?: number;
	};
	'orgAttributeOptions.create': {
		orgId: number;
		attributeId: string;
		value: string;
		slug: string;
	};
	'orgAttributeOptions.delete': {
		orgId: number;
		attributeId: string;
		optionId: string;
	};
	'orgAttributeOptions.list': {
		orgId: number;
		attributeId: string;
	};
	'orgAttributeOptions.listAssigned': {
		orgId: number;
		attributeId: string;
		skip?: number;
		take?: number;
		assignedOptionIds?: Array<string>;
		teamIds?: Array<number>;
	};
	'orgAttributeOptions.listAssignedBySlug': {
		orgId: number;
		attributeSlug: string;
		skip?: number;
		take?: number;
		assignedOptionIds?: Array<string>;
		teamIds?: Array<number>;
	};
	'orgAttributeOptions.listAssignmentHistory': {
		orgId: number;
		userId: number;
		limit?: number;
		cursor?: string;
	};
	'orgAttributeOptions.listForUser': {
		orgId: number;
		userId: number;
	};
	'orgAttributeOptions.unassign': {
		orgId: number;
		userId: number;
		attributeOptionId: string;
	};
	'orgAttributeOptions.update': {
		orgId: number;
		attributeId: string;
		optionId: string;
		value?: string;
		slug?: string;
	};
	'orgAttributeOptions.updateAssignment': {
		orgId: number;
		userId: number;
		attributeOptionId: string;
		weight?: number;
	};
	'orgAttributeSyncHistory.list': {
		orgId: number;
		limit?: number;
		cursor?: string;
	};
	'orgAttributeSyncHistory.listForUser': {
		orgId: number;
		userId: number;
		limit?: number;
		cursor?: string;
	};
	'orgAttributes.create': {
		orgId: number;
		name: string;
		slug: string;
		type:
			| 'TEXT'
			| 'NUMBER'
			| 'DATE'
			| 'SINGLE_SELECT'
			| 'MULTI_SELECT'
			| 'USER_RELATIONSHIP';
		options: Array<In_CreateOrganizationAttributeOptionInput>;
		enabled?: boolean;
	};
	'orgAttributes.delete': {
		orgId: number;
		attributeId: string;
	};
	'orgAttributes.get': {
		orgId: number;
		attributeId: string;
	};
	'orgAttributes.list': {
		orgId: number;
		take?: number;
		skip?: number;
	};
	'orgAttributes.update': {
		orgId: number;
		attributeId: string;
		name?: string;
		slug?: string;
		type?:
			| 'TEXT'
			| 'NUMBER'
			| 'DATE'
			| 'SINGLE_SELECT'
			| 'MULTI_SELECT'
			| 'USER_RELATIONSHIP';
		enabled?: boolean;
	};
	'orgBookings.block': {
		orgId: number;
		bookingUid: string;
		blockType: 'EMAIL' | 'DOMAIN';
	};
	'orgBookings.list': {
		status?: 'upcoming' | 'recurring' | 'past' | 'cancelled' | 'unconfirmed';
		attendeeEmail?: string;
		attendeeName?: string;
		bookingUid?: string;
		eventTypeIds?: string;
		eventTypeId?: number | string;
		teamsIds?: string;
		teamId?: number | string;
		afterStart?: string;
		beforeEnd?: string;
		afterCreatedAt?: string;
		beforeCreatedAt?: string;
		afterUpdatedAt?: string;
		beforeUpdatedAt?: string;
		sortStart?: 'asc' | 'desc';
		sortEnd?: 'asc' | 'desc';
		sortCreated?: 'asc' | 'desc';
		sortUpdatedAt?: 'asc' | 'desc';
		cursor?: string;
		limit?: number;
		userIds?: string;
		orgId: number;
	};
	'orgBookings.report': {
		orgId: number;
		bookingUid: string;
		reason: 'SPAM' | 'UNWANTED' | 'DONT_KNOW_PERSON' | 'OTHER';
		description?: string;
		reportType: 'EMAIL' | 'DOMAIN';
	};
	'orgCalendarInvites.get': {
		orgId: number;
	};
	'orgCalendarInvites.update': {
		orgId: number;
		host?: In_OrganizationCalendarInviteTemplateInputDto;
		guest?: In_OrganizationCalendarInviteTemplateInputDto;
	};
	'orgConferencing.disconnect': {
		orgId: number;
		app: 'zoom' | 'msteams';
	};
	'orgConferencing.getAuthUrl': {
		orgId: number;
		app: 'zoom' | 'msteams';
		returnTo: string;
		onErrorReturnTo: string;
	};
	'orgConferencing.list': {
		orgId: number;
	};
	'orgDelegationCredentials.create': {
		orgId: number;
		domain: string;
		workspacePlatformSlug: 'google' | 'office365';
		serviceAccountKey:
			| In_GoogleServiceAccountKeyInput
			| In_MicrosoftServiceAccountKeyInput;
		optOutAutoSecretRotation?: boolean;
	};
	'orgDelegationCredentials.delete': {
		orgId: number;
		credentialId: number | string;
	};
	'orgDelegationCredentials.get': {
		orgId: number;
		credentialId: number | string;
	};
	'orgDelegationCredentials.list': {
		orgId: number;
		take?: number;
		skip?: number;
		domain?: string;
	};
	'orgDelegationCredentials.resetRotation': {
		orgId: number;
		credentialId: number | string;
	};
	'orgDelegationCredentials.update': {
		orgId: number;
		credentialId: number | string;
		enabled?: boolean;
		serviceAccountKey?: Array<
			In_GoogleServiceAccountKeyInput | In_MicrosoftServiceAccountKeyInput
		>;
		optOutAutoSecretRotation?: boolean;
	};
	'orgDelegationCredentials.verify': {
		orgId: number;
		credentialId: number | string;
	};
	'orgMemberships.create': {
		orgId: number;
		userId?: number;
		accepted?: boolean;
		role: ('MEMBER' | 'OWNER' | 'ADMIN') | ('MEMBER' | 'OWNER' | 'ADMIN');
		disableImpersonation?: boolean;
		email?: string;
	};
	'orgMemberships.delete': {
		orgId: number;
		membershipId: number;
	};
	'orgMemberships.get': {
		orgId: number;
		membershipId: number;
	};
	'orgMemberships.list': {
		orgId: number;
		take?: number;
		skip?: number;
		userIds?: Array<number>;
	};
	'orgMemberships.update': {
		orgId: number;
		membershipId: number;
		accepted?: boolean;
		role?: 'MEMBER' | 'OWNER' | 'ADMIN';
		disableImpersonation?: boolean;
	};
	'orgRolePermissions.add': {
		orgId: number;
		roleId: string;
		permissions: Array<
			| '*.*'
			| 'role.create'
			| 'role.read'
			| 'role.readTeamRoles'
			| 'role.readOrgRoles'
			| 'role.update'
			| 'role.delete'
			| 'eventType.create'
			| 'eventType.read'
			| 'eventType.readTeamEventTypes'
			| 'eventType.readOrgEventTypes'
			| 'eventType.update'
			| 'eventType.delete'
			| 'calEvent.create'
			| 'calEvent.read'
			| 'calEvent.update'
			| 'calEvent.delete'
			| 'team.create'
			| 'team.read'
			| 'team.readOrgTeams'
			| 'team.readTeamSettings'
			| 'team.readConferencing'
			| 'team.readVerifiedResources'
			| 'team.readMemberships'
			| 'team.update'
			| 'team.delete'
			| 'team.invite'
			| 'team.remove'
			| 'team.listMembers'
			| 'team.listMembersPrivate'
			| 'team.changeMemberRole'
			| 'team.impersonate'
			| 'organization.create'
			| 'organization.read'
			| 'organization.readMemberships'
			| 'organization.readManagedOrganizations'
			| 'organization.readDelegationCredentials'
			| 'organization.listMembers'
			| 'organization.listMembersPrivate'
			| 'organization.readMemberAuditLogs'
			| 'organization.invite'
			| 'organization.remove'
			| 'organization.manageBilling'
			| 'organization.changeMemberRole'
			| 'organization.impersonate'
			| 'organization.passwordReset'
			| 'organization.editUsers'
			| 'organization.update'
			| 'organization.delete'
			| 'booking.read'
			| 'booking.readOrgBookings'
			| 'booking.readRecordings'
			| 'booking.update'
			| 'booking.updateOrgBookings'
			| 'booking.reassignOrgPastBookings'
			| 'booking.readOrgAuditLogs'
			| 'insights.read'
			| 'insights.readBookings'
			| 'insights.readRouting'
			| 'insights.readOutOfOffice'
			| 'insights.readRouterPosition'
			| 'insights.readRoutingAvailability'
			| 'insights.readCallHistory'
			| 'insights.readWrongRouting'
			| 'insights.receiveMonthlyDigest'
			| 'workflow.create'
			| 'workflow.read'
			| 'workflow.readTeamWorkflows'
			| 'workflow.update'
			| 'workflow.delete'
			| 'organization.attributes.read'
			| 'organization.attributes.update'
			| 'organization.attributes.delete'
			| 'organization.attributes.create'
			| 'organization.attributes.readSyncHistory'
			| 'organization.attributes.editUsers'
			| 'organization.attributes.readAuditLogs'
			| 'routingForm.create'
			| 'routingForm.read'
			| 'routingForm.readTeamRoutingForms'
			| 'routingForm.readOrgRoutingForms'
			| 'routingForm.update'
			| 'routingForm.delete'
			| 'routingForm.readOrgAuditLogs'
			| 'routingForm.readResponsePii'
			| 'webhook.create'
			| 'webhook.read'
			| 'webhook.readOrgWebhooks'
			| 'webhook.update'
			| 'webhook.delete'
			| 'availability.readTeamAvailability'
			| 'availability.readOrgAvailability'
			| 'availability.updateTeamAvailability'
			| 'availability.updateOrgAvailability'
			| 'availability.readOrgAuditLogs'
			| 'ooo.readOrgOoo'
			| 'watchlist.create'
			| 'watchlist.read'
			| 'watchlist.update'
			| 'watchlist.delete'
			| 'featureOptIn.read'
			| 'featureOptIn.update'
			| 'organization.customDomain.create'
			| 'organization.customDomain.read'
			| 'organization.customDomain.update'
			| 'organization.customDomain.delete'
			| 'app.read'
			| 'discover.read'
			| 'tag.create'
			| 'tag.update'
			| 'tag.delete'
			| 'savedView.create'
			| 'savedView.update'
			| 'savedView.delete'
		>;
	};
	'orgRolePermissions.list': {
		orgId: number;
		roleId: string;
	};
	'orgRolePermissions.remove': {
		orgId: number;
		roleId: string;
		permission: string;
	};
	'orgRolePermissions.removeMany': {
		orgId: number;
		roleId: string;
		permissions?: Array<
			| '*.*'
			| 'role.create'
			| 'role.read'
			| 'role.readTeamRoles'
			| 'role.readOrgRoles'
			| 'role.update'
			| 'role.delete'
			| 'eventType.create'
			| 'eventType.read'
			| 'eventType.readTeamEventTypes'
			| 'eventType.readOrgEventTypes'
			| 'eventType.update'
			| 'eventType.delete'
			| 'calEvent.create'
			| 'calEvent.read'
			| 'calEvent.update'
			| 'calEvent.delete'
			| 'team.create'
			| 'team.read'
			| 'team.readOrgTeams'
			| 'team.readTeamSettings'
			| 'team.readConferencing'
			| 'team.readVerifiedResources'
			| 'team.readMemberships'
			| 'team.update'
			| 'team.delete'
			| 'team.invite'
			| 'team.remove'
			| 'team.listMembers'
			| 'team.listMembersPrivate'
			| 'team.changeMemberRole'
			| 'team.impersonate'
			| 'organization.create'
			| 'organization.read'
			| 'organization.readMemberships'
			| 'organization.readManagedOrganizations'
			| 'organization.readDelegationCredentials'
			| 'organization.listMembers'
			| 'organization.listMembersPrivate'
			| 'organization.readMemberAuditLogs'
			| 'organization.invite'
			| 'organization.remove'
			| 'organization.manageBilling'
			| 'organization.changeMemberRole'
			| 'organization.impersonate'
			| 'organization.passwordReset'
			| 'organization.editUsers'
			| 'organization.update'
			| 'organization.delete'
			| 'booking.read'
			| 'booking.readOrgBookings'
			| 'booking.readRecordings'
			| 'booking.update'
			| 'booking.updateOrgBookings'
			| 'booking.reassignOrgPastBookings'
			| 'booking.readOrgAuditLogs'
			| 'insights.read'
			| 'insights.readBookings'
			| 'insights.readRouting'
			| 'insights.readOutOfOffice'
			| 'insights.readRouterPosition'
			| 'insights.readRoutingAvailability'
			| 'insights.readCallHistory'
			| 'insights.readWrongRouting'
			| 'insights.receiveMonthlyDigest'
			| 'workflow.create'
			| 'workflow.read'
			| 'workflow.readTeamWorkflows'
			| 'workflow.update'
			| 'workflow.delete'
			| 'organization.attributes.read'
			| 'organization.attributes.update'
			| 'organization.attributes.delete'
			| 'organization.attributes.create'
			| 'organization.attributes.readSyncHistory'
			| 'organization.attributes.editUsers'
			| 'organization.attributes.readAuditLogs'
			| 'routingForm.create'
			| 'routingForm.read'
			| 'routingForm.readTeamRoutingForms'
			| 'routingForm.readOrgRoutingForms'
			| 'routingForm.update'
			| 'routingForm.delete'
			| 'routingForm.readOrgAuditLogs'
			| 'routingForm.readResponsePii'
			| 'webhook.create'
			| 'webhook.read'
			| 'webhook.readOrgWebhooks'
			| 'webhook.update'
			| 'webhook.delete'
			| 'availability.readTeamAvailability'
			| 'availability.readOrgAvailability'
			| 'availability.updateTeamAvailability'
			| 'availability.updateOrgAvailability'
			| 'availability.readOrgAuditLogs'
			| 'ooo.readOrgOoo'
			| 'watchlist.create'
			| 'watchlist.read'
			| 'watchlist.update'
			| 'watchlist.delete'
			| 'featureOptIn.read'
			| 'featureOptIn.update'
			| 'organization.customDomain.create'
			| 'organization.customDomain.read'
			| 'organization.customDomain.update'
			| 'organization.customDomain.delete'
			| 'app.read'
			| 'discover.read'
			| 'tag.create'
			| 'tag.update'
			| 'tag.delete'
			| 'savedView.create'
			| 'savedView.update'
			| 'savedView.delete'
		>;
	};
	'orgRolePermissions.replace': {
		orgId: number;
		roleId: string;
		permissions: Array<
			| '*.*'
			| 'role.create'
			| 'role.read'
			| 'role.readTeamRoles'
			| 'role.readOrgRoles'
			| 'role.update'
			| 'role.delete'
			| 'eventType.create'
			| 'eventType.read'
			| 'eventType.readTeamEventTypes'
			| 'eventType.readOrgEventTypes'
			| 'eventType.update'
			| 'eventType.delete'
			| 'calEvent.create'
			| 'calEvent.read'
			| 'calEvent.update'
			| 'calEvent.delete'
			| 'team.create'
			| 'team.read'
			| 'team.readOrgTeams'
			| 'team.readTeamSettings'
			| 'team.readConferencing'
			| 'team.readVerifiedResources'
			| 'team.readMemberships'
			| 'team.update'
			| 'team.delete'
			| 'team.invite'
			| 'team.remove'
			| 'team.listMembers'
			| 'team.listMembersPrivate'
			| 'team.changeMemberRole'
			| 'team.impersonate'
			| 'organization.create'
			| 'organization.read'
			| 'organization.readMemberships'
			| 'organization.readManagedOrganizations'
			| 'organization.readDelegationCredentials'
			| 'organization.listMembers'
			| 'organization.listMembersPrivate'
			| 'organization.readMemberAuditLogs'
			| 'organization.invite'
			| 'organization.remove'
			| 'organization.manageBilling'
			| 'organization.changeMemberRole'
			| 'organization.impersonate'
			| 'organization.passwordReset'
			| 'organization.editUsers'
			| 'organization.update'
			| 'organization.delete'
			| 'booking.read'
			| 'booking.readOrgBookings'
			| 'booking.readRecordings'
			| 'booking.update'
			| 'booking.updateOrgBookings'
			| 'booking.reassignOrgPastBookings'
			| 'booking.readOrgAuditLogs'
			| 'insights.read'
			| 'insights.readBookings'
			| 'insights.readRouting'
			| 'insights.readOutOfOffice'
			| 'insights.readRouterPosition'
			| 'insights.readRoutingAvailability'
			| 'insights.readCallHistory'
			| 'insights.readWrongRouting'
			| 'insights.receiveMonthlyDigest'
			| 'workflow.create'
			| 'workflow.read'
			| 'workflow.readTeamWorkflows'
			| 'workflow.update'
			| 'workflow.delete'
			| 'organization.attributes.read'
			| 'organization.attributes.update'
			| 'organization.attributes.delete'
			| 'organization.attributes.create'
			| 'organization.attributes.readSyncHistory'
			| 'organization.attributes.editUsers'
			| 'organization.attributes.readAuditLogs'
			| 'routingForm.create'
			| 'routingForm.read'
			| 'routingForm.readTeamRoutingForms'
			| 'routingForm.readOrgRoutingForms'
			| 'routingForm.update'
			| 'routingForm.delete'
			| 'routingForm.readOrgAuditLogs'
			| 'routingForm.readResponsePii'
			| 'webhook.create'
			| 'webhook.read'
			| 'webhook.readOrgWebhooks'
			| 'webhook.update'
			| 'webhook.delete'
			| 'availability.readTeamAvailability'
			| 'availability.readOrgAvailability'
			| 'availability.updateTeamAvailability'
			| 'availability.updateOrgAvailability'
			| 'availability.readOrgAuditLogs'
			| 'ooo.readOrgOoo'
			| 'watchlist.create'
			| 'watchlist.read'
			| 'watchlist.update'
			| 'watchlist.delete'
			| 'featureOptIn.read'
			| 'featureOptIn.update'
			| 'organization.customDomain.create'
			| 'organization.customDomain.read'
			| 'organization.customDomain.update'
			| 'organization.customDomain.delete'
			| 'app.read'
			| 'discover.read'
			| 'tag.create'
			| 'tag.update'
			| 'tag.delete'
			| 'savedView.create'
			| 'savedView.update'
			| 'savedView.delete'
		>;
	};
	'orgRoles.create': {
		orgId: number;
		color?: string;
		description?: string;
		permissions?: Array<
			| '*.*'
			| 'role.create'
			| 'role.read'
			| 'role.readTeamRoles'
			| 'role.readOrgRoles'
			| 'role.update'
			| 'role.delete'
			| 'eventType.create'
			| 'eventType.read'
			| 'eventType.readTeamEventTypes'
			| 'eventType.readOrgEventTypes'
			| 'eventType.update'
			| 'eventType.delete'
			| 'calEvent.create'
			| 'calEvent.read'
			| 'calEvent.update'
			| 'calEvent.delete'
			| 'team.create'
			| 'team.read'
			| 'team.readOrgTeams'
			| 'team.readTeamSettings'
			| 'team.readConferencing'
			| 'team.readVerifiedResources'
			| 'team.readMemberships'
			| 'team.update'
			| 'team.delete'
			| 'team.invite'
			| 'team.remove'
			| 'team.listMembers'
			| 'team.listMembersPrivate'
			| 'team.changeMemberRole'
			| 'team.impersonate'
			| 'organization.create'
			| 'organization.read'
			| 'organization.readMemberships'
			| 'organization.readManagedOrganizations'
			| 'organization.readDelegationCredentials'
			| 'organization.listMembers'
			| 'organization.listMembersPrivate'
			| 'organization.readMemberAuditLogs'
			| 'organization.invite'
			| 'organization.remove'
			| 'organization.manageBilling'
			| 'organization.changeMemberRole'
			| 'organization.impersonate'
			| 'organization.passwordReset'
			| 'organization.editUsers'
			| 'organization.update'
			| 'organization.delete'
			| 'booking.read'
			| 'booking.readOrgBookings'
			| 'booking.readRecordings'
			| 'booking.update'
			| 'booking.updateOrgBookings'
			| 'booking.reassignOrgPastBookings'
			| 'booking.readOrgAuditLogs'
			| 'insights.read'
			| 'insights.readBookings'
			| 'insights.readRouting'
			| 'insights.readOutOfOffice'
			| 'insights.readRouterPosition'
			| 'insights.readRoutingAvailability'
			| 'insights.readCallHistory'
			| 'insights.readWrongRouting'
			| 'insights.receiveMonthlyDigest'
			| 'workflow.create'
			| 'workflow.read'
			| 'workflow.readTeamWorkflows'
			| 'workflow.update'
			| 'workflow.delete'
			| 'organization.attributes.read'
			| 'organization.attributes.update'
			| 'organization.attributes.delete'
			| 'organization.attributes.create'
			| 'organization.attributes.readSyncHistory'
			| 'organization.attributes.editUsers'
			| 'organization.attributes.readAuditLogs'
			| 'routingForm.create'
			| 'routingForm.read'
			| 'routingForm.readTeamRoutingForms'
			| 'routingForm.readOrgRoutingForms'
			| 'routingForm.update'
			| 'routingForm.delete'
			| 'routingForm.readOrgAuditLogs'
			| 'routingForm.readResponsePii'
			| 'webhook.create'
			| 'webhook.read'
			| 'webhook.readOrgWebhooks'
			| 'webhook.update'
			| 'webhook.delete'
			| 'availability.readTeamAvailability'
			| 'availability.readOrgAvailability'
			| 'availability.updateTeamAvailability'
			| 'availability.updateOrgAvailability'
			| 'availability.readOrgAuditLogs'
			| 'ooo.readOrgOoo'
			| 'watchlist.create'
			| 'watchlist.read'
			| 'watchlist.update'
			| 'watchlist.delete'
			| 'featureOptIn.read'
			| 'featureOptIn.update'
			| 'organization.customDomain.create'
			| 'organization.customDomain.read'
			| 'organization.customDomain.update'
			| 'organization.customDomain.delete'
			| 'app.read'
			| 'discover.read'
			| 'tag.create'
			| 'tag.update'
			| 'tag.delete'
			| 'savedView.create'
			| 'savedView.update'
			| 'savedView.delete'
		>;
		name: string;
	};
	'orgRoles.delete': {
		orgId: number;
		roleId: string;
	};
	'orgRoles.get': {
		orgId: number;
		roleId: string;
	};
	'orgRoles.list': {
		orgId: number;
		take?: number;
		skip?: number;
	};
	'orgRoles.update': {
		orgId: number;
		roleId: string;
		color?: string;
		description?: string;
		permissions?: Array<
			| '*.*'
			| 'role.create'
			| 'role.read'
			| 'role.readTeamRoles'
			| 'role.readOrgRoles'
			| 'role.update'
			| 'role.delete'
			| 'eventType.create'
			| 'eventType.read'
			| 'eventType.readTeamEventTypes'
			| 'eventType.readOrgEventTypes'
			| 'eventType.update'
			| 'eventType.delete'
			| 'calEvent.create'
			| 'calEvent.read'
			| 'calEvent.update'
			| 'calEvent.delete'
			| 'team.create'
			| 'team.read'
			| 'team.readOrgTeams'
			| 'team.readTeamSettings'
			| 'team.readConferencing'
			| 'team.readVerifiedResources'
			| 'team.readMemberships'
			| 'team.update'
			| 'team.delete'
			| 'team.invite'
			| 'team.remove'
			| 'team.listMembers'
			| 'team.listMembersPrivate'
			| 'team.changeMemberRole'
			| 'team.impersonate'
			| 'organization.create'
			| 'organization.read'
			| 'organization.readMemberships'
			| 'organization.readManagedOrganizations'
			| 'organization.readDelegationCredentials'
			| 'organization.listMembers'
			| 'organization.listMembersPrivate'
			| 'organization.readMemberAuditLogs'
			| 'organization.invite'
			| 'organization.remove'
			| 'organization.manageBilling'
			| 'organization.changeMemberRole'
			| 'organization.impersonate'
			| 'organization.passwordReset'
			| 'organization.editUsers'
			| 'organization.update'
			| 'organization.delete'
			| 'booking.read'
			| 'booking.readOrgBookings'
			| 'booking.readRecordings'
			| 'booking.update'
			| 'booking.updateOrgBookings'
			| 'booking.reassignOrgPastBookings'
			| 'booking.readOrgAuditLogs'
			| 'insights.read'
			| 'insights.readBookings'
			| 'insights.readRouting'
			| 'insights.readOutOfOffice'
			| 'insights.readRouterPosition'
			| 'insights.readRoutingAvailability'
			| 'insights.readCallHistory'
			| 'insights.readWrongRouting'
			| 'insights.receiveMonthlyDigest'
			| 'workflow.create'
			| 'workflow.read'
			| 'workflow.readTeamWorkflows'
			| 'workflow.update'
			| 'workflow.delete'
			| 'organization.attributes.read'
			| 'organization.attributes.update'
			| 'organization.attributes.delete'
			| 'organization.attributes.create'
			| 'organization.attributes.readSyncHistory'
			| 'organization.attributes.editUsers'
			| 'organization.attributes.readAuditLogs'
			| 'routingForm.create'
			| 'routingForm.read'
			| 'routingForm.readTeamRoutingForms'
			| 'routingForm.readOrgRoutingForms'
			| 'routingForm.update'
			| 'routingForm.delete'
			| 'routingForm.readOrgAuditLogs'
			| 'routingForm.readResponsePii'
			| 'webhook.create'
			| 'webhook.read'
			| 'webhook.readOrgWebhooks'
			| 'webhook.update'
			| 'webhook.delete'
			| 'availability.readTeamAvailability'
			| 'availability.readOrgAvailability'
			| 'availability.updateTeamAvailability'
			| 'availability.updateOrgAvailability'
			| 'availability.readOrgAuditLogs'
			| 'ooo.readOrgOoo'
			| 'watchlist.create'
			| 'watchlist.read'
			| 'watchlist.update'
			| 'watchlist.delete'
			| 'featureOptIn.read'
			| 'featureOptIn.update'
			| 'organization.customDomain.create'
			| 'organization.customDomain.read'
			| 'organization.customDomain.update'
			| 'organization.customDomain.delete'
			| 'app.read'
			| 'discover.read'
			| 'tag.create'
			| 'tag.update'
			| 'tag.delete'
			| 'savedView.create'
			| 'savedView.update'
			| 'savedView.delete'
		>;
		name?: string;
	};
	'orgRoutingFormResponses.createAndListSlots': {
		orgId: number;
		routingFormId: string;
		start: string;
		end: string;
		timeZone?: string;
		duration?: number;
		format?: 'range' | 'time';
		bookingUidToReschedule?: string;
		rescheduleWithSameHost?: boolean;
		queueResponse?: boolean;
	};
	'orgRoutingFormResponses.list': {
		orgId: number;
		routingFormId: string;
		skip?: number;
		take?: number;
		sortCreatedAt?: 'asc' | 'desc';
		sortUpdatedAt?: 'asc' | 'desc';
		afterCreatedAt?: string;
		beforeCreatedAt?: string;
		afterUpdatedAt?: string;
		beforeUpdatedAt?: string;
		routedToBookingUid?: string;
	};
	'orgRoutingFormResponses.update': {
		orgId: number;
		routingFormId: string;
		responseId: number;
		response?: Record<string, unknown>;
	};
	'orgRoutingForms.list': {
		orgId: number;
		skip?: number;
		take?: number;
		sortCreatedAt?: 'asc' | 'desc';
		sortUpdatedAt?: 'asc' | 'desc';
		afterCreatedAt?: string;
		beforeCreatedAt?: string;
		afterUpdatedAt?: string;
		beforeUpdatedAt?: string;
		routedToBookingUid?: string;
		teamIds?: Array<number>;
	};
	'orgSchedules.list': {
		orgId: number;
		take?: number;
		skip?: number;
	};
	'orgSecondaryDomains.create': {
		orgId: number;
		domain: string;
		usernameSuffix?: string;
	};
	'orgSecondaryDomains.delete': {
		orgId: number;
		domainId: number;
	};
	'orgSecondaryDomains.get': {
		orgId: number;
		domainId: number;
	};
	'orgSecondaryDomains.list': {
		orgId: number;
	};
	'orgSecondaryDomains.verify': {
		orgId: number;
		domainId: number;
	};
	'orgTeamBookings.list': {
		status?: Array<
			'upcoming' | 'recurring' | 'past' | 'cancelled' | 'unconfirmed'
		>;
		attendeeEmail?: string;
		attendeeName?: string;
		bookingUid?: string;
		eventTypeIds?: string;
		eventTypeId?: number | string;
		afterStart?: string;
		beforeEnd?: string;
		afterCreatedAt?: string;
		beforeCreatedAt?: string;
		afterUpdatedAt?: string;
		beforeUpdatedAt?: string;
		sortStart?: 'asc' | 'desc';
		sortEnd?: 'asc' | 'desc';
		sortCreated?: 'asc' | 'desc';
		sortUpdatedAt?: 'asc' | 'desc';
		take?: number;
		skip?: number;
		orgId: number;
		teamId: string | number;
	};
	'orgTeamBookings.listReferences': {
		bookingUid: string;
		type?:
			| 'google_calendar'
			| 'office365_calendar'
			| 'daily_video'
			| 'google_video'
			| 'office365_video'
			| 'zoom_video';
		teamId: string | number;
		orgId: number;
	};
	'orgTeamConferencing.connect': {
		orgId: number;
		app: 'google-meet';
		teamId: string | number;
	};
	'orgTeamConferencing.disconnect': {
		app: 'google-meet' | 'zoom' | 'msteams';
		teamId: string | number;
		orgId: number;
	};
	'orgTeamConferencing.getAuthUrl': {
		orgId: number;
		app: 'zoom' | 'msteams';
		returnTo: string;
		onErrorReturnTo: string;
		teamId: string | number;
	};
	'orgTeamConferencing.getDefault': {
		teamId: string | number;
		orgId: number;
	};
	'orgTeamConferencing.list': {
		teamId: string | number;
		orgId: number;
	};
	'orgTeamConferencing.setDefault': {
		app: 'google-meet' | 'zoom' | 'msteams' | 'daily-video';
		teamId: string | number;
		orgId: number;
	};
	'orgTeamEventTypePrivateLinks.create': {
		eventTypeId: number;
		teamId: string | number;
		orgId: number;
		expiresAt?: string;
		maxUsageCount?: number;
	};
	'orgTeamEventTypePrivateLinks.delete': {
		eventTypeId: number;
		linkId: string;
		teamId: string | number;
		orgId: number;
	};
	'orgTeamEventTypePrivateLinks.list': {
		eventTypeId: number;
		teamId: string | number;
		orgId: number;
	};
	'orgTeamEventTypePrivateLinks.update': {
		eventTypeId: number;
		linkId: string;
		teamId: string | number;
		orgId: number;
	};
	'orgTeamEventTypeSequences.create': {
		teamId: string | number;
		orgId: number;
		title: string;
		slug: string;
		description?: string;
		segments: Array<In_EventTypeSequenceSegmentInput>;
	};
	'orgTeamEventTypeSequences.delete': {
		uid: string;
		teamId: string | number;
		orgId: number;
	};
	'orgTeamEventTypeSequences.get': {
		uid: string;
		teamId: string | number;
		orgId: number;
	};
	'orgTeamEventTypeSequences.list': {
		cursor?: string;
		take?: number;
		teamId: string | number;
		orgId: number;
	};
	'orgTeamEventTypeSequences.update': {
		uid: string;
		teamId: string | number;
		orgId: number;
		title?: string;
		slug?: string;
		description?: string | null;
		segments?: Array<In_EventTypeSequenceSegmentInput>;
	};
	'orgTeamEventTypes.create': {
		orgId: number;
		teamId: string | number;
		calendarInvites?: In_CalendarInvitesInput_2024_06_14;
		lengthInMinutes: number;
		lengthInMinutesOptions?: Array<number>;
		title: string;
		slug: string;
		description?: string;
		slotInterval?: number;
		minimumBookingNotice?: number;
		beforeEventBuffer?: number;
		afterEventBuffer?: number;
		scheduleId?: number;
		bookingLimitsCount?:
			| In_BaseBookingLimitsCount_2024_06_14
			| In_Disabled_2024_06_14;
		bookerActiveBookingsLimit?:
			| In_BookerActiveBookingsLimit_2024_06_14
			| In_Disabled_2024_06_14;
		onlyShowFirstAvailableSlot?: boolean;
		bookingLimitsDuration?:
			| In_BaseBookingLimitsDuration_2024_06_14
			| In_Disabled_2024_06_14;
		bookingWindow?:
			| In_BusinessDaysWindow_2024_06_14
			| In_CalendarDaysWindow_2024_06_14
			| In_RangeWindow_2024_06_14
			| In_Disabled_2024_06_14;
		offsetStart?: number;
		bookerLayouts?: In_BookerLayouts_2024_06_14;
		confirmationPolicy?:
			| In_BaseConfirmationPolicy_2024_06_14
			| In_Disabled_2024_06_14;
		recurrence?: In_Recurrence_2024_06_14 | In_Disabled_2024_06_14;
		requiresBookerEmailVerification?: boolean;
		skipAttendeeEmailDeliverabilityCheck?: boolean;
		emailSettings?: In_EmailSettings_2024_06_14;
		hideCalendarNotes?: boolean;
		lockTimeZoneToggleOnBookingPage?: boolean;
		color?: In_EventTypeColor_2024_06_14;
		seats?: In_Seats_2024_06_14 | In_Disabled_2024_06_14;
		customName?: string;
		destinationCalendar?: In_DestinationCalendar_2024_06_14;
		useDestinationCalendarEmail?: boolean;
		hideCalendarEventDetails?: boolean;
		successRedirectUrl?: string;
		hideOrganizerEmail?: boolean;
		calVideoSettings?: In_CalVideoSettings;
		hidden?: boolean;
		bookingRequiresAuthentication?: boolean;
		disableCancelling?: In_DisableCancelling_2024_06_14;
		disableRescheduling?: In_DisableRescheduling_2024_06_14;
		interfaceLanguage?:
			| ''
			| 'en'
			| 'ar'
			| 'az'
			| 'bg'
			| 'bn'
			| 'ca'
			| 'cs'
			| 'da'
			| 'de'
			| 'el'
			| 'es'
			| 'es-419'
			| 'eu'
			| 'et'
			| 'fi'
			| 'fr'
			| 'he'
			| 'hu'
			| 'it'
			| 'ja'
			| 'km'
			| 'ko'
			| 'nl'
			| 'no'
			| 'pl'
			| 'pt-BR'
			| 'pt'
			| 'ro'
			| 'ru'
			| 'sk-SK'
			| 'sl'
			| 'sr'
			| 'sv'
			| 'tr'
			| 'uk'
			| 'vi'
			| 'zh-CN'
			| 'zh-TW';
		weekStart?:
			| (
					| 'Sunday'
					| 'Monday'
					| 'Tuesday'
					| 'Wednesday'
					| 'Thursday'
					| 'Friday'
					| 'Saturday'
			  )
			| null;
		allowReschedulingPastBookings?: boolean;
		allowReschedulingCancelledBookings?: boolean;
		showOptimizedSlots?: boolean;
		useIsolatedAvailability?: boolean;
		privateNoteEnabled?: boolean;
		privateNoteMode?: In_PrivateNoteMode;
		privateNoteTemplate?: string;
		schedulingType: 'collective' | 'roundRobin' | 'managed';
		hosts?: Array<In_Host>;
		assignAllTeamMembers?: boolean;
		locations?: Array<
			| In_InputAddressLocation_2024_06_14
			| In_InputLinkLocation_2024_06_14
			| In_InputIntegrationLocation_2024_06_14
			| In_InputPhoneLocation_2024_06_14
			| In_InputAttendeeAddressLocation_2024_06_14
			| In_InputAttendeePhoneLocation_2024_06_14
			| In_InputAttendeeDefinedLocation_2024_06_14
			| In_InputOrganizersDefaultApp_2024_06_14
		>;
		rescheduleWithSameRoundRobinHost?: boolean;
		allowRRHostChoiceOnReschedule?: boolean;
		isRRWeightsEnabled?: boolean;
		bookingFields?: Array<
			| In_SystemFullNameFieldInput_2026_06_12
			| In_SystemSplitNameFieldInput_2026_06_12
			| In_SystemEmailFieldInput_2026_06_12
			| In_SystemLocationFieldInput_2026_06_12
			| In_SystemTitleFieldInput_2026_06_12
			| In_SystemNotesFieldInput_2026_06_12
			| In_SystemGuestsFieldInput_2026_06_12
			| In_SystemRescheduleReasonFieldInput_2026_06_12
			| In_SystemAttendeePhoneFieldInput_2026_06_12
			| In_SystemSmsReminderFieldInput_2026_06_12
			| In_SystemAiAgentPhoneFieldInput_2026_06_12
			| In_CustomEmailFieldInput_2026_06_12
			| In_CustomPhoneFieldInput_2026_06_12
			| In_CustomAddressFieldInput_2026_06_12
			| In_CustomShortTextFieldInput_2026_06_12
			| In_CustomNumberFieldInput_2026_06_12
			| In_CustomLongTextFieldInput_2026_06_12
			| In_CustomSelectFieldInput_2026_06_12
			| In_CustomMultiSelectFieldInput_2026_06_12
			| In_CustomMultiEmailFieldInput_2026_06_12
			| In_CustomCheckboxGroupFieldInput_2026_06_12
			| In_CustomCheckboxFieldInput_2026_06_12
			| In_CustomRadioGroupFieldInput_2026_06_12
			| In_CustomUrlFieldInput_2026_06_12
		>;
		crm?: In_CrmSettingsInput_2026_06_12;
	};
	'orgTeamEventTypes.createBookingField': {
		eventTypeId: number | string;
		teamId: string | number;
		orgId: number;
		bookingFields: Array<
			| In_SystemFullNameFieldInput_2026_06_12
			| In_SystemSplitNameFieldInput_2026_06_12
			| In_SystemEmailFieldInput_2026_06_12
			| In_SystemLocationFieldInput_2026_06_12
			| In_SystemTitleFieldInput_2026_06_12
			| In_SystemNotesFieldInput_2026_06_12
			| In_SystemGuestsFieldInput_2026_06_12
			| In_SystemRescheduleReasonFieldInput_2026_06_12
			| In_SystemAttendeePhoneFieldInput_2026_06_12
			| In_SystemSmsReminderFieldInput_2026_06_12
			| In_SystemAiAgentPhoneFieldInput_2026_06_12
			| In_CustomEmailFieldInput_2026_06_12
			| In_CustomPhoneFieldInput_2026_06_12
			| In_CustomAddressFieldInput_2026_06_12
			| In_CustomShortTextFieldInput_2026_06_12
			| In_CustomNumberFieldInput_2026_06_12
			| In_CustomLongTextFieldInput_2026_06_12
			| In_CustomSelectFieldInput_2026_06_12
			| In_CustomMultiSelectFieldInput_2026_06_12
			| In_CustomMultiEmailFieldInput_2026_06_12
			| In_CustomCheckboxGroupFieldInput_2026_06_12
			| In_CustomCheckboxFieldInput_2026_06_12
			| In_CustomRadioGroupFieldInput_2026_06_12
			| In_CustomUrlFieldInput_2026_06_12
		>;
	};
	'orgTeamEventTypes.createPhoneCall': {
		orgId: number;
		eventTypeId: number | string;
		teamId: string | number;
		yourPhoneNumber: string;
		numberToCall: string;
		calApiKey: string;
		enabled: boolean;
		templateType: 'CHECK_IN_APPOINTMENT' | 'CUSTOM_TEMPLATE';
		schedulerName?: string;
		guestName?: string;
		guestEmail?: string;
		guestCompany?: string;
		beginMessage?: string;
		generalPrompt?: string;
	};
	'orgTeamEventTypes.delete': {
		eventTypeId: number | string;
		teamId: string | number;
		orgId: number;
	};
	'orgTeamEventTypes.deleteBookingField': {
		slug: string;
		eventTypeId: number | string;
		teamId: string | number;
		orgId: number;
	};
	'orgTeamEventTypes.duplicate': {
		eventTypeId: number | string;
		teamId: string | number;
		orgId: number;
		targetTeamId: number;
		title: string;
		slug: string;
		description?: string;
		lengthInMinutes?: number;
	};
	'orgTeamEventTypes.get': {
		eventTypeId: number | string;
		teamId: string | number;
		orgId: number;
	};
	'orgTeamEventTypes.getCalendarInvites': {
		eventTypeId: number | string;
		teamId: string | number;
		orgId: number;
	};
	'orgTeamEventTypes.list': {
		eventSlug?: string;
		hostsLimit?: number;
		sortCreatedAt?: 'asc' | 'desc';
		teamId: string | number;
		orgId: number;
	};
	'orgTeamEventTypes.listAll': {
		orgId: number;
		take?: number;
		skip?: number;
		sortCreatedAt?: 'asc' | 'desc';
	};
	'orgTeamEventTypes.listBookingFields': {
		eventTypeId: number | string;
		teamId: string | number;
		orgId: number;
	};
	'orgTeamEventTypes.replaceBookingFields': {
		eventTypeId: number | string;
		teamId: string | number;
		orgId: number;
		bookingFields: Array<
			| In_SystemFullNameFieldInput_2026_06_12
			| In_SystemSplitNameFieldInput_2026_06_12
			| In_SystemEmailFieldInput_2026_06_12
			| In_SystemLocationFieldInput_2026_06_12
			| In_SystemTitleFieldInput_2026_06_12
			| In_SystemNotesFieldInput_2026_06_12
			| In_SystemGuestsFieldInput_2026_06_12
			| In_SystemRescheduleReasonFieldInput_2026_06_12
			| In_SystemAttendeePhoneFieldInput_2026_06_12
			| In_SystemSmsReminderFieldInput_2026_06_12
			| In_SystemAiAgentPhoneFieldInput_2026_06_12
			| In_CustomEmailFieldInput_2026_06_12
			| In_CustomPhoneFieldInput_2026_06_12
			| In_CustomAddressFieldInput_2026_06_12
			| In_CustomShortTextFieldInput_2026_06_12
			| In_CustomNumberFieldInput_2026_06_12
			| In_CustomLongTextFieldInput_2026_06_12
			| In_CustomSelectFieldInput_2026_06_12
			| In_CustomMultiSelectFieldInput_2026_06_12
			| In_CustomMultiEmailFieldInput_2026_06_12
			| In_CustomCheckboxGroupFieldInput_2026_06_12
			| In_CustomCheckboxFieldInput_2026_06_12
			| In_CustomRadioGroupFieldInput_2026_06_12
			| In_CustomUrlFieldInput_2026_06_12
		>;
	};
	'orgTeamEventTypes.update': {
		eventTypeId: number | string;
		teamId: string | number;
		orgId: number;
		calendarInvites?: In_CalendarInvitesInput_2024_06_14;
		lengthInMinutes?: number;
		lengthInMinutesOptions?: Array<number>;
		title?: string;
		slug?: string;
		description?: string;
		slotInterval?: number;
		minimumBookingNotice?: number;
		beforeEventBuffer?: number;
		afterEventBuffer?: number;
		scheduleId?: number;
		bookingLimitsCount?:
			| In_BaseBookingLimitsCount_2024_06_14
			| In_Disabled_2024_06_14;
		bookerActiveBookingsLimit?:
			| In_BookerActiveBookingsLimit_2024_06_14
			| In_Disabled_2024_06_14;
		onlyShowFirstAvailableSlot?: boolean;
		bookingLimitsDuration?:
			| In_BaseBookingLimitsDuration_2024_06_14
			| In_Disabled_2024_06_14;
		bookingWindow?:
			| In_BusinessDaysWindow_2024_06_14
			| In_CalendarDaysWindow_2024_06_14
			| In_RangeWindow_2024_06_14
			| In_Disabled_2024_06_14;
		offsetStart?: number;
		bookerLayouts?: In_BookerLayouts_2024_06_14;
		confirmationPolicy?:
			| In_BaseConfirmationPolicy_2024_06_14
			| In_Disabled_2024_06_14;
		bookingProposalCount?: number | null;
		recurrence?: In_Recurrence_2024_06_14 | In_Disabled_2024_06_14;
		requiresBookerEmailVerification?: boolean;
		skipAttendeeEmailDeliverabilityCheck?: boolean;
		emailSettings?: In_EmailSettings_2024_06_14;
		hideCalendarNotes?: boolean;
		lockTimeZoneToggleOnBookingPage?: boolean;
		color?: In_EventTypeColor_2024_06_14;
		seats?: In_Seats_2024_06_14 | In_Disabled_2024_06_14;
		customName?: string;
		destinationCalendar?: In_DestinationCalendar_2024_06_14;
		useDestinationCalendarEmail?: boolean;
		hideCalendarEventDetails?: boolean;
		successRedirectUrl?: string;
		hideOrganizerEmail?: boolean;
		calVideoSettings?: In_CalVideoSettings;
		hidden?: boolean;
		bookingRequiresAuthentication?: boolean;
		disableCancelling?: In_DisableCancelling_2024_06_14;
		disableRescheduling?: In_DisableRescheduling_2024_06_14;
		interfaceLanguage?:
			| ''
			| 'en'
			| 'ar'
			| 'az'
			| 'bg'
			| 'bn'
			| 'ca'
			| 'cs'
			| 'da'
			| 'de'
			| 'el'
			| 'es'
			| 'es-419'
			| 'eu'
			| 'et'
			| 'fi'
			| 'fr'
			| 'he'
			| 'hu'
			| 'it'
			| 'ja'
			| 'km'
			| 'ko'
			| 'nl'
			| 'no'
			| 'pl'
			| 'pt-BR'
			| 'pt'
			| 'ro'
			| 'ru'
			| 'sk-SK'
			| 'sl'
			| 'sr'
			| 'sv'
			| 'tr'
			| 'uk'
			| 'vi'
			| 'zh-CN'
			| 'zh-TW';
		weekStart?:
			| (
					| 'Sunday'
					| 'Monday'
					| 'Tuesday'
					| 'Wednesday'
					| 'Thursday'
					| 'Friday'
					| 'Saturday'
			  )
			| null;
		allowReschedulingPastBookings?: boolean;
		allowReschedulingCancelledBookings?: boolean;
		showOptimizedSlots?: boolean;
		useIsolatedAvailability?: boolean;
		privateNoteEnabled?: boolean;
		privateNoteMode?: In_PrivateNoteMode;
		privateNoteTemplate?: string;
		allowAffectingUpcomingBookings?: boolean;
		schedulingType?: 'collective' | 'roundRobin';
		hosts?: Array<In_Host>;
		assignAllTeamMembers?: boolean;
		locations?: Array<
			| In_InputAddressLocation_2024_06_14
			| In_InputLinkLocation_2024_06_14
			| In_InputIntegrationLocation_2024_06_14
			| In_InputPhoneLocation_2024_06_14
			| In_InputAttendeeAddressLocation_2024_06_14
			| In_InputAttendeePhoneLocation_2024_06_14
			| In_InputAttendeeDefinedLocation_2024_06_14
			| In_InputOrganizersDefaultApp_2024_06_14
		>;
		rescheduleWithSameRoundRobinHost?: boolean;
		allowRRHostChoiceOnReschedule?: boolean;
		isRRWeightsEnabled?: boolean;
		bookingFields?: Array<
			| In_SystemFullNameFieldInput_2026_06_12
			| In_SystemSplitNameFieldInput_2026_06_12
			| In_SystemEmailFieldInput_2026_06_12
			| In_SystemLocationFieldInput_2026_06_12
			| In_SystemTitleFieldInput_2026_06_12
			| In_SystemNotesFieldInput_2026_06_12
			| In_SystemGuestsFieldInput_2026_06_12
			| In_SystemRescheduleReasonFieldInput_2026_06_12
			| In_SystemAttendeePhoneFieldInput_2026_06_12
			| In_SystemSmsReminderFieldInput_2026_06_12
			| In_SystemAiAgentPhoneFieldInput_2026_06_12
			| In_CustomEmailFieldInput_2026_06_12
			| In_CustomPhoneFieldInput_2026_06_12
			| In_CustomAddressFieldInput_2026_06_12
			| In_CustomShortTextFieldInput_2026_06_12
			| In_CustomNumberFieldInput_2026_06_12
			| In_CustomLongTextFieldInput_2026_06_12
			| In_CustomSelectFieldInput_2026_06_12
			| In_CustomMultiSelectFieldInput_2026_06_12
			| In_CustomMultiEmailFieldInput_2026_06_12
			| In_CustomCheckboxGroupFieldInput_2026_06_12
			| In_CustomCheckboxFieldInput_2026_06_12
			| In_CustomRadioGroupFieldInput_2026_06_12
			| In_CustomUrlFieldInput_2026_06_12
		>;
		crm?: In_CrmSettingsInput_2026_06_12;
	};
	'orgTeamEventTypes.updateBookingFields': {
		eventTypeId: number | string;
		teamId: string | number;
		orgId: number;
		bookingFields: Array<
			{
				slug: string;
			} & (
				| In_PartialOmitSystemFullNameFieldInput_2026_06_12Field
				| In_PartialOmitSystemSplitNameFieldInput_2026_06_12Field
				| In_PartialOmitSystemEmailFieldInput_2026_06_12Field
				| In_PartialOmitSystemLocationFieldInput_2026_06_12Field
				| In_PartialOmitSystemTitleFieldInput_2026_06_12Field
				| In_PartialOmitSystemNotesFieldInput_2026_06_12Field
				| In_PartialOmitSystemGuestsFieldInput_2026_06_12Field
				| In_PartialOmitSystemRescheduleReasonFieldInput_2026_06_12Field
				| In_PartialOmitSystemAttendeePhoneFieldInput_2026_06_12Field
				| In_PartialOmitCustomEmailFieldInput_2026_06_12Field
				| In_PartialOmitCustomPhoneFieldInput_2026_06_12Field
				| In_PartialOmitCustomAddressFieldInput_2026_06_12Field
				| In_PartialOmitCustomShortTextFieldInput_2026_06_12Field
				| In_PartialOmitCustomNumberFieldInput_2026_06_12Field
				| In_PartialOmitCustomLongTextFieldInput_2026_06_12Field
				| In_PartialOmitCustomSelectFieldInput_2026_06_12Field
				| In_PartialOmitCustomMultiSelectFieldInput_2026_06_12Field
				| In_PartialOmitCustomMultiEmailFieldInput_2026_06_12Field
				| In_PartialOmitCustomCheckboxGroupFieldInput_2026_06_12Field
				| In_PartialOmitCustomCheckboxFieldInput_2026_06_12Field
				| In_PartialOmitCustomRadioGroupFieldInput_2026_06_12Field
				| In_PartialOmitCustomUrlFieldInput_2026_06_12Field
			)
		>;
	};
	'orgTeamEventTypes.updateCalendarInvites': {
		eventTypeId: number | string;
		teamId: string | number;
		orgId: number;
		host?: In_CalendarInviteTemplateInputDto;
		guest?: In_CalendarInviteTemplateInputDto;
	};
	'orgTeamMemberships.create': {
		orgId: number;
		teamId: string | number;
		userId: number;
		accepted?: boolean;
		role: 'MEMBER' | 'OWNER' | 'ADMIN';
		disableImpersonation?: boolean;
	};
	'orgTeamMemberships.delete': {
		orgId: number;
		membershipId: number;
		teamId: string | number;
	};
	'orgTeamMemberships.get': {
		orgId: number;
		membershipId: number;
		teamId: string | number;
	};
	'orgTeamMemberships.list': {
		orgId: number;
		take?: number;
		skip?: number;
		teamId: string | number;
	};
	'orgTeamMemberships.update': {
		orgId: number;
		membershipId: number;
		teamId: string | number;
		accepted?: boolean;
		role?: 'MEMBER' | 'OWNER' | 'ADMIN';
		disableImpersonation?: boolean;
	};
	'orgTeamRolePermissions.add': {
		orgId: number;
		roleId: string;
		teamId: string | number;
		permissions: Array<
			| 'role.create'
			| 'role.read'
			| 'role.readTeamRoles'
			| 'role.update'
			| 'role.delete'
			| 'eventType.create'
			| 'eventType.read'
			| 'eventType.readTeamEventTypes'
			| 'eventType.update'
			| 'eventType.delete'
			| 'calEvent.create'
			| 'calEvent.read'
			| 'calEvent.update'
			| 'calEvent.delete'
			| 'team.read'
			| 'team.readTeamSettings'
			| 'team.readConferencing'
			| 'team.readVerifiedResources'
			| 'team.readMemberships'
			| 'team.update'
			| 'team.delete'
			| 'team.invite'
			| 'team.remove'
			| 'team.listMembers'
			| 'team.listMembersPrivate'
			| 'team.changeMemberRole'
			| 'team.impersonate'
			| 'booking.read'
			| 'booking.readTeamBookings'
			| 'booking.readTeamMemberBookings'
			| 'booking.readRecordings'
			| 'booking.update'
			| 'booking.updateTeamBookings'
			| 'booking.reassignTeamPastBookings'
			| 'booking.readTeamAuditLogs'
			| 'insights.read'
			| 'insights.readBookings'
			| 'insights.readRouting'
			| 'insights.readOutOfOffice'
			| 'insights.readRouterPosition'
			| 'insights.readRoutingAvailability'
			| 'insights.readCallHistory'
			| 'insights.readWrongRouting'
			| 'insights.receiveMonthlyDigest'
			| 'workflow.create'
			| 'workflow.read'
			| 'workflow.readTeamWorkflows'
			| 'workflow.update'
			| 'workflow.delete'
			| 'routingForm.create'
			| 'routingForm.read'
			| 'routingForm.readTeamRoutingForms'
			| 'routingForm.update'
			| 'routingForm.delete'
			| 'routingForm.readTeamAuditLogs'
			| 'routingForm.readResponsePii'
			| 'webhook.create'
			| 'webhook.read'
			| 'webhook.update'
			| 'webhook.delete'
			| 'availability.readTeamAvailability'
			| 'availability.updateTeamAvailability'
			| 'featureOptIn.read'
			| 'featureOptIn.update'
			| 'app.read'
			| 'discover.read'
			| 'tag.create'
			| 'tag.update'
			| 'tag.delete'
			| 'savedView.create'
			| 'savedView.update'
			| 'savedView.delete'
		>;
	};
	'orgTeamRolePermissions.list': {
		orgId: number;
		roleId: string;
		teamId: string | number;
	};
	'orgTeamRolePermissions.remove': {
		orgId: number;
		roleId: string;
		teamId: string | number;
		permission: string;
	};
	'orgTeamRolePermissions.removeMany': {
		orgId: number;
		roleId: string;
		permissions?: Array<
			| 'role.create'
			| 'role.read'
			| 'role.readTeamRoles'
			| 'role.update'
			| 'role.delete'
			| 'eventType.create'
			| 'eventType.read'
			| 'eventType.readTeamEventTypes'
			| 'eventType.update'
			| 'eventType.delete'
			| 'calEvent.create'
			| 'calEvent.read'
			| 'calEvent.update'
			| 'calEvent.delete'
			| 'team.read'
			| 'team.readTeamSettings'
			| 'team.readConferencing'
			| 'team.readVerifiedResources'
			| 'team.readMemberships'
			| 'team.update'
			| 'team.delete'
			| 'team.invite'
			| 'team.remove'
			| 'team.listMembers'
			| 'team.listMembersPrivate'
			| 'team.changeMemberRole'
			| 'team.impersonate'
			| 'booking.read'
			| 'booking.readTeamBookings'
			| 'booking.readTeamMemberBookings'
			| 'booking.readRecordings'
			| 'booking.update'
			| 'booking.updateTeamBookings'
			| 'booking.reassignTeamPastBookings'
			| 'booking.readTeamAuditLogs'
			| 'insights.read'
			| 'insights.readBookings'
			| 'insights.readRouting'
			| 'insights.readOutOfOffice'
			| 'insights.readRouterPosition'
			| 'insights.readRoutingAvailability'
			| 'insights.readCallHistory'
			| 'insights.readWrongRouting'
			| 'insights.receiveMonthlyDigest'
			| 'workflow.create'
			| 'workflow.read'
			| 'workflow.readTeamWorkflows'
			| 'workflow.update'
			| 'workflow.delete'
			| 'routingForm.create'
			| 'routingForm.read'
			| 'routingForm.readTeamRoutingForms'
			| 'routingForm.update'
			| 'routingForm.delete'
			| 'routingForm.readTeamAuditLogs'
			| 'routingForm.readResponsePii'
			| 'webhook.create'
			| 'webhook.read'
			| 'webhook.update'
			| 'webhook.delete'
			| 'availability.readTeamAvailability'
			| 'availability.updateTeamAvailability'
			| 'featureOptIn.read'
			| 'featureOptIn.update'
			| 'app.read'
			| 'discover.read'
			| 'tag.create'
			| 'tag.update'
			| 'tag.delete'
			| 'savedView.create'
			| 'savedView.update'
			| 'savedView.delete'
		>;
		teamId: string | number;
	};
	'orgTeamRolePermissions.replace': {
		orgId: number;
		roleId: string;
		teamId: string | number;
		permissions: Array<
			| 'role.create'
			| 'role.read'
			| 'role.readTeamRoles'
			| 'role.update'
			| 'role.delete'
			| 'eventType.create'
			| 'eventType.read'
			| 'eventType.readTeamEventTypes'
			| 'eventType.update'
			| 'eventType.delete'
			| 'calEvent.create'
			| 'calEvent.read'
			| 'calEvent.update'
			| 'calEvent.delete'
			| 'team.read'
			| 'team.readTeamSettings'
			| 'team.readConferencing'
			| 'team.readVerifiedResources'
			| 'team.readMemberships'
			| 'team.update'
			| 'team.delete'
			| 'team.invite'
			| 'team.remove'
			| 'team.listMembers'
			| 'team.listMembersPrivate'
			| 'team.changeMemberRole'
			| 'team.impersonate'
			| 'booking.read'
			| 'booking.readTeamBookings'
			| 'booking.readTeamMemberBookings'
			| 'booking.readRecordings'
			| 'booking.update'
			| 'booking.updateTeamBookings'
			| 'booking.reassignTeamPastBookings'
			| 'booking.readTeamAuditLogs'
			| 'insights.read'
			| 'insights.readBookings'
			| 'insights.readRouting'
			| 'insights.readOutOfOffice'
			| 'insights.readRouterPosition'
			| 'insights.readRoutingAvailability'
			| 'insights.readCallHistory'
			| 'insights.readWrongRouting'
			| 'insights.receiveMonthlyDigest'
			| 'workflow.create'
			| 'workflow.read'
			| 'workflow.readTeamWorkflows'
			| 'workflow.update'
			| 'workflow.delete'
			| 'routingForm.create'
			| 'routingForm.read'
			| 'routingForm.readTeamRoutingForms'
			| 'routingForm.update'
			| 'routingForm.delete'
			| 'routingForm.readTeamAuditLogs'
			| 'routingForm.readResponsePii'
			| 'webhook.create'
			| 'webhook.read'
			| 'webhook.update'
			| 'webhook.delete'
			| 'availability.readTeamAvailability'
			| 'availability.updateTeamAvailability'
			| 'featureOptIn.read'
			| 'featureOptIn.update'
			| 'app.read'
			| 'discover.read'
			| 'tag.create'
			| 'tag.update'
			| 'tag.delete'
			| 'savedView.create'
			| 'savedView.update'
			| 'savedView.delete'
		>;
	};
	'orgTeamRoles.create': {
		orgId: number;
		teamId: string | number;
		color?: string;
		description?: string;
		permissions?: Array<
			| 'role.create'
			| 'role.read'
			| 'role.readTeamRoles'
			| 'role.update'
			| 'role.delete'
			| 'eventType.create'
			| 'eventType.read'
			| 'eventType.readTeamEventTypes'
			| 'eventType.update'
			| 'eventType.delete'
			| 'calEvent.create'
			| 'calEvent.read'
			| 'calEvent.update'
			| 'calEvent.delete'
			| 'team.read'
			| 'team.readTeamSettings'
			| 'team.readConferencing'
			| 'team.readVerifiedResources'
			| 'team.readMemberships'
			| 'team.update'
			| 'team.delete'
			| 'team.invite'
			| 'team.remove'
			| 'team.listMembers'
			| 'team.listMembersPrivate'
			| 'team.changeMemberRole'
			| 'team.impersonate'
			| 'booking.read'
			| 'booking.readTeamBookings'
			| 'booking.readTeamMemberBookings'
			| 'booking.readRecordings'
			| 'booking.update'
			| 'booking.updateTeamBookings'
			| 'booking.reassignTeamPastBookings'
			| 'booking.readTeamAuditLogs'
			| 'insights.read'
			| 'insights.readBookings'
			| 'insights.readRouting'
			| 'insights.readOutOfOffice'
			| 'insights.readRouterPosition'
			| 'insights.readRoutingAvailability'
			| 'insights.readCallHistory'
			| 'insights.readWrongRouting'
			| 'insights.receiveMonthlyDigest'
			| 'workflow.create'
			| 'workflow.read'
			| 'workflow.readTeamWorkflows'
			| 'workflow.update'
			| 'workflow.delete'
			| 'routingForm.create'
			| 'routingForm.read'
			| 'routingForm.readTeamRoutingForms'
			| 'routingForm.update'
			| 'routingForm.delete'
			| 'routingForm.readTeamAuditLogs'
			| 'routingForm.readResponsePii'
			| 'webhook.create'
			| 'webhook.read'
			| 'webhook.update'
			| 'webhook.delete'
			| 'availability.readTeamAvailability'
			| 'availability.updateTeamAvailability'
			| 'featureOptIn.read'
			| 'featureOptIn.update'
			| 'app.read'
			| 'discover.read'
			| 'tag.create'
			| 'tag.update'
			| 'tag.delete'
			| 'savedView.create'
			| 'savedView.update'
			| 'savedView.delete'
		>;
		name: string;
	};
	'orgTeamRoles.delete': {
		orgId: number;
		roleId: string;
		teamId: string | number;
	};
	'orgTeamRoles.get': {
		orgId: number;
		roleId: string;
		teamId: string | number;
	};
	'orgTeamRoles.list': {
		orgId: number;
		take?: number;
		skip?: number;
		teamId: string | number;
	};
	'orgTeamRoles.update': {
		orgId: number;
		roleId: string;
		teamId: string | number;
		color?: string;
		description?: string;
		permissions?: Array<
			| 'role.create'
			| 'role.read'
			| 'role.readTeamRoles'
			| 'role.update'
			| 'role.delete'
			| 'eventType.create'
			| 'eventType.read'
			| 'eventType.readTeamEventTypes'
			| 'eventType.update'
			| 'eventType.delete'
			| 'calEvent.create'
			| 'calEvent.read'
			| 'calEvent.update'
			| 'calEvent.delete'
			| 'team.read'
			| 'team.readTeamSettings'
			| 'team.readConferencing'
			| 'team.readVerifiedResources'
			| 'team.readMemberships'
			| 'team.update'
			| 'team.delete'
			| 'team.invite'
			| 'team.remove'
			| 'team.listMembers'
			| 'team.listMembersPrivate'
			| 'team.changeMemberRole'
			| 'team.impersonate'
			| 'booking.read'
			| 'booking.readTeamBookings'
			| 'booking.readTeamMemberBookings'
			| 'booking.readRecordings'
			| 'booking.update'
			| 'booking.updateTeamBookings'
			| 'booking.reassignTeamPastBookings'
			| 'booking.readTeamAuditLogs'
			| 'insights.read'
			| 'insights.readBookings'
			| 'insights.readRouting'
			| 'insights.readOutOfOffice'
			| 'insights.readRouterPosition'
			| 'insights.readRoutingAvailability'
			| 'insights.readCallHistory'
			| 'insights.readWrongRouting'
			| 'insights.receiveMonthlyDigest'
			| 'workflow.create'
			| 'workflow.read'
			| 'workflow.readTeamWorkflows'
			| 'workflow.update'
			| 'workflow.delete'
			| 'routingForm.create'
			| 'routingForm.read'
			| 'routingForm.readTeamRoutingForms'
			| 'routingForm.update'
			| 'routingForm.delete'
			| 'routingForm.readTeamAuditLogs'
			| 'routingForm.readResponsePii'
			| 'webhook.create'
			| 'webhook.read'
			| 'webhook.update'
			| 'webhook.delete'
			| 'availability.readTeamAvailability'
			| 'availability.updateTeamAvailability'
			| 'featureOptIn.read'
			| 'featureOptIn.update'
			| 'app.read'
			| 'discover.read'
			| 'tag.create'
			| 'tag.update'
			| 'tag.delete'
			| 'savedView.create'
			| 'savedView.update'
			| 'savedView.delete'
		>;
		name?: string;
	};
	'orgTeamRoutingFormResponses.createAndListSlots': {
		orgId: number;
		routingFormId: string;
		start: string;
		end: string;
		timeZone?: string;
		duration?: number;
		format?: 'range' | 'time';
		bookingUidToReschedule?: string;
		rescheduleWithSameHost?: boolean;
		queueResponse?: boolean;
		teamId: string | number;
	};
	'orgTeamRoutingFormResponses.list': {
		routingFormId: string;
		orgId: number;
		skip?: number;
		take?: number;
		sortCreatedAt?: 'asc' | 'desc';
		sortUpdatedAt?: 'asc' | 'desc';
		afterCreatedAt?: string;
		beforeCreatedAt?: string;
		afterUpdatedAt?: string;
		beforeUpdatedAt?: string;
		routedToBookingUid?: string;
		teamId: string | number;
	};
	'orgTeamRoutingFormResponses.update': {
		routingFormId: string;
		responseId: number;
		teamId: string | number;
		orgId: number;
		response?: Record<string, unknown>;
	};
	'orgTeamRoutingForms.create': {
		orgId: number;
		teamId: string | number;
		name: string;
		description?: string;
	};
	'orgTeamRoutingForms.get': {
		orgId: number;
		routingFormId: string;
		teamId: string | number;
	};
	'orgTeamRoutingForms.getHistory': {
		orgId: number;
		routingFormId: string;
		limit?: number;
		cursor?: string;
		teamId: string | number;
	};
	'orgTeamRoutingForms.list': {
		orgId: number;
		skip?: number;
		take?: number;
		sortCreatedAt?: 'asc' | 'desc';
		sortUpdatedAt?: 'asc' | 'desc';
		afterCreatedAt?: string;
		beforeCreatedAt?: string;
		afterUpdatedAt?: string;
		beforeUpdatedAt?: string;
		routedToBookingUid?: string;
		disabled?: boolean;
		name?: string;
		teamId: string | number;
	};
	'orgTeamRoutingForms.updateFields': {
		orgId: number;
		routingFormId: string;
		teamId: string | number;
		operations: Array<
			| In_AddFieldOperationInput
			| In_UpdateFieldOperationInput
			| In_RemoveFieldOperationInput
		>;
		dryRun?: boolean;
		expectedUpdatedAt?: string;
	};
	'orgTeamRoutingForms.updateRoutes': {
		orgId: number;
		routingFormId: string;
		teamId: string | number;
		operations: Array<
			| In_AddRouteOperationInput
			| In_ReplaceRouteOperationInput
			| In_RemoveRouteOperationInput
			| In_MoveRouteOperationInput
			| In_SetFallbackOperationInput
		>;
		examples?: Array<In_RouteExampleInput>;
		dryRun?: boolean;
		expectedUpdatedAt?: string;
	};
	'orgTeamSchedules.list': {
		orgId: number;
		take?: number;
		skip?: number;
		eventTypeId?: number;
		teamId: string | number;
	};
	'orgTeamStripe.checkConnection': {
		teamId: string | number;
		orgId: number;
	};
	'orgTeamStripe.getConnectUrl': {
		orgId: number;
		returnTo: string;
		onErrorReturnTo: string;
		teamId: string | number;
	};
	'orgTeamUserSchedules.list': {
		orgId: number;
		userId: number;
		eventTypeId?: number;
		teamId: string | number;
	};
	'orgTeamVerifiedResources.getEmail': {
		id: number;
		teamId: string | number;
		orgId: number;
	};
	'orgTeamVerifiedResources.getPhone': {
		id: number;
		teamId: string | number;
		orgId: number;
	};
	'orgTeamVerifiedResources.listEmails': {
		take?: number;
		skip?: number;
		teamId: string | number;
		orgId: number;
	};
	'orgTeamVerifiedResources.listPhones': {
		take?: number;
		skip?: number;
		teamId: string | number;
		orgId: number;
	};
	'orgTeamVerifiedResources.requestEmailCode': {
		teamId: string | number;
		orgId: number;
		email: string;
	};
	'orgTeamVerifiedResources.requestPhoneCode': {
		teamId: string | number;
		orgId: number;
		phone: string;
	};
	'orgTeamVerifiedResources.verifyEmail': {
		teamId: string | number;
		orgId: number;
		email: string;
		code: string;
	};
	'orgTeamVerifiedResources.verifyPhone': {
		teamId: string | number;
		orgId: number;
		phone: string;
		code: string;
	};
	'orgTeamWorkflows.create': {
		teamId: string | number;
		orgId: number;
		name: string;
		activation: In_WorkflowActivationDto_2026_09_22;
		trigger:
			| In_OnBeforeEventTriggerDto
			| In_OnAfterEventTriggerDto
			| In_OnCancelTriggerDto
			| In_OnCreationTriggerDto
			| In_OnRescheduleTriggerDto
			| In_OnAfterCalVideoGuestsNoShowTriggerDto
			| In_OnAfterCalVideoHostsNoShowTriggerDto
			| In_OnRejectedTriggerDto
			| In_OnRequestedTriggerDto
			| In_OnPaidTriggerDto
			| In_OnPaymentInitiatedTriggerDto
			| In_OnNoShowUpdateTriggerDto;
		steps: Array<
			| In_CreatePathsWorkflowStepDto_2026_09_22
			| In_CreateFilterWorkflowStepDto_2026_09_22
			| In_WorkflowEmailAddressStepDto_2026_09_22
			| In_WorkflowEmailAttendeeStepDto_2026_09_22
			| In_WorkflowEmailHostStepDto_2026_09_22
			| In_WorkflowPhoneWhatsAppAttendeeStepDto_2026_09_22
			| In_WorkflowPhoneWhatsAppNumberStepDto_2026_09_22
			| In_WorkflowPhoneNumberStepDto_2026_09_22
			| In_WorkflowPhoneAttendeeStepDto_2026_09_22
			| In_WorkflowWebhookStepDto_2026_09_22
		>;
	};
	'orgTeamWorkflows.createForRoutingForms': {
		teamId: string | number;
		orgId: number;
		name: string;
		activation: In_WorkflowFormActivationDto;
		trigger: In_OnFormSubmittedTriggerDto | In_OnFormSubmittedNoEventTriggerDto;
		steps: Array<
			| In_WorkflowEmailAddressStepDto
			| In_WorkflowEmailAttendeeStepDto
			| In_WorkflowPhoneAttendeeStepDto
			| In_WorkflowPhoneNumberStepDto
		>;
	};
	'orgTeamWorkflows.delete': {
		workflowId: number;
		teamId: string | number;
		orgId: number;
	};
	'orgTeamWorkflows.deleteForRoutingForms': {
		workflowId: number;
		teamId: string | number;
		orgId: number;
	};
	'orgTeamWorkflows.get': {
		workflowId: number;
		teamId: string | number;
		orgId: number;
	};
	'orgTeamWorkflows.getConditionFields': {
		workflowId: number;
		teamId: string | number;
		orgId: number;
	};
	'orgTeamWorkflows.getForRoutingForms': {
		workflowId: number;
		teamId: string | number;
		orgId: number;
	};
	'orgTeamWorkflows.list': {
		orgId: number;
		take?: number;
		skip?: number;
		teamId: string | number;
	};
	'orgTeamWorkflows.listForRoutingForms': {
		orgId: number;
		take?: number;
		skip?: number;
		teamId: string | number;
	};
	'orgTeamWorkflows.update': {
		workflowId: number;
		teamId: string | number;
		orgId: number;
		name?: string;
		activation?: In_WorkflowActivationDto_2026_09_22;
		trigger?:
			| In_OnBeforeEventTriggerDto
			| In_OnAfterEventTriggerDto
			| In_OnCancelTriggerDto
			| In_OnCreationTriggerDto
			| In_OnRescheduleTriggerDto
			| In_OnAfterCalVideoGuestsNoShowTriggerDto
			| In_OnAfterCalVideoHostsNoShowTriggerDto
			| In_OnRejectedTriggerDto
			| In_OnRequestedTriggerDto
			| In_OnPaidTriggerDto
			| In_OnPaymentInitiatedTriggerDto
			| In_OnNoShowUpdateTriggerDto;
		steps?: Array<
			| In_UpdateEmailAddressWorkflowStepDto_2026_09_22
			| In_UpdateEmailAttendeeWorkflowStepDto_2026_09_22
			| In_UpdateEmailHostWorkflowStepDto_2026_09_22
			| In_UpdatePhoneAttendeeWorkflowStepDto_2026_09_22
			| In_UpdatePhoneWhatsAppNumberWorkflowStepDto_2026_09_22
			| In_UpdateWhatsAppAttendeePhoneWorkflowStepDto_2026_09_22
			| In_UpdatePhoneNumberWorkflowStepDto_2026_09_22
			| In_UpdatePathsWorkflowStepDto_2026_09_22
			| In_UpdateFilterWorkflowStepDto_2026_09_22
			| In_UpdateDelayWorkflowStepDto_2026_09_22
			| In_UpdateLeadEnrichmentWorkflowStepDto_2026_09_22
			| In_UpdateWebhookWorkflowStepDto_2026_09_22
		>;
	};
	'orgTeamWorkflows.updateForRoutingForms': {
		workflowId: number;
		teamId: string | number;
		orgId: number;
		name?: string;
		trigger?:
			| In_OnFormSubmittedTriggerDto
			| In_OnFormSubmittedNoEventTriggerDto;
		steps?: Array<
			| In_UpdateEmailAddressWorkflowStepDto
			| In_UpdateEmailAttendeeWorkflowStepDto
			| In_UpdatePhoneAttendeeWorkflowStepDto
			| In_UpdatePhoneNumberWorkflowStepDto
			| In_UpdatePathsWorkflowStepDto
			| In_UpdateFilterWorkflowStepDto
			| In_UpdateDelayWorkflowStepDto
			| In_UpdateLeadEnrichmentWorkflowStepDto
		>;
		activation?: In_WorkflowFormActivationDto;
	};
	'orgTeams.create': {
		orgId: number;
		name: string;
		slug?: string;
		logoUrl?: string;
		calVideoLogo?: string;
		appLogo?: string;
		appIconLogo?: string;
		bio?: string;
		hideBranding?: boolean;
		isPrivate?: boolean;
		hideBookATeamMember?: boolean;
		metadata?: Record<string, unknown>;
		theme?: string;
		brandColor?: string;
		darkBrandColor?: string;
		bannerUrl?: string;
		timeFormat?: number;
		timeZone?: string;
		weekStart?: string;
		autoAcceptCreator?: boolean;
		addCreatorAsOwner?: boolean;
	};
	'orgTeams.createInviteLink': {
		orgId: number;
		teamId: string | number;
	};
	'orgTeams.delete': {
		orgId: number;
		teamId: string | number;
	};
	'orgTeams.get': {
		teamId: string | number;
		orgId: number;
	};
	'orgTeams.list': {
		orgId: number;
		take?: number;
		skip?: number;
	};
	'orgTeams.listMine': {
		orgId: number;
		take?: number;
		skip?: number;
	};
	'orgTeams.update': {
		orgId: number;
		teamId: string | number;
		name?: string;
		slug?: string;
		logoUrl?: string;
		calVideoLogo?: string;
		appLogo?: string;
		appIconLogo?: string;
		bio?: string;
		hideBranding?: boolean;
		isPrivate?: boolean;
		hideBookATeamMember?: boolean;
		metadata?: Record<string, unknown> | null;
		theme?: string;
		brandColor?: string;
		darkBrandColor?: string;
		bannerUrl?: string;
		timeFormat?: number;
		timeZone?: string;
		weekStart?: string;
		bookingLimits?: string;
		includeManagedEventsInLimits?: boolean;
	};
	'orgUserBookings.list': {
		orgId: number;
		userId: number;
		status?: Array<
			'upcoming' | 'recurring' | 'past' | 'cancelled' | 'unconfirmed'
		>;
		attendeeEmail?: string;
		attendeeName?: string;
		bookingUid?: string;
		eventTypeIds?: string;
		eventTypeId?: number | string;
		teamsIds?: string;
		teamId?: number | string;
		afterStart?: string;
		beforeEnd?: string;
		afterCreatedAt?: string;
		beforeCreatedAt?: string;
		afterUpdatedAt?: string;
		beforeUpdatedAt?: string;
		sortStart?: 'asc' | 'desc';
		sortEnd?: 'asc' | 'desc';
		sortCreated?: 'asc' | 'desc';
		sortUpdatedAt?: 'asc' | 'desc';
		take?: number;
		skip?: number;
	};
	'orgUserConferencing.list': {
		userId: number;
		orgId: number;
	};
	'orgUserConferencing.setDefault': {
		userId: number;
		orgId: number;
		appSlug: 'google-meet' | 'zoom' | 'msteams' | 'daily-video';
	};
	'orgUserOutOfOffice.create': {
		orgId: number;
		userId: number;
		start: string;
		end: string;
		notes?: string;
		toUserId?: number;
		reason?: 'unspecified' | 'vacation' | 'travel' | 'sick' | 'public_holiday';
	};
	'orgUserOutOfOffice.delete': {
		oooId: number;
		userId: number;
		orgId: number;
	};
	'orgUserOutOfOffice.list': {
		userId: number;
		take?: number;
		skip?: number;
		sortStart?: 'asc' | 'desc';
		sortEnd?: 'asc' | 'desc';
		orgId: number;
	};
	'orgUserOutOfOffice.listAll': {
		orgId: number;
		take?: number;
		skip?: number;
		sortStart?: 'asc' | 'desc';
		sortEnd?: 'asc' | 'desc';
		email?: string;
	};
	'orgUserOutOfOffice.update': {
		orgId: number;
		userId: number;
		oooId: number;
		start?: string;
		end?: string;
		notes?: string;
		toUserId?: number;
		reason?: 'unspecified' | 'vacation' | 'travel' | 'sick' | 'public_holiday';
	};
	'orgUserSchedules.create': {
		userId: number;
		orgId: number;
		name: string;
		timeZone: string;
		availability?: Array<In_ScheduleAvailabilityInput_2024_06_11>;
		isDefault: boolean;
		overrides?: Array<In_ScheduleOverrideInput_2024_06_11>;
	};
	'orgUserSchedules.delete': {
		userId: number;
		scheduleId: number;
		orgId: number;
	};
	'orgUserSchedules.get': {
		userId: number;
		scheduleId: number;
		orgId: number;
	};
	'orgUserSchedules.list': {
		userId: number;
		orgId: number;
	};
	'orgUserSchedules.update': {
		userId: number;
		scheduleId: number;
		orgId: number;
		name?: string;
		timeZone?: string;
		availability?: Array<In_ScheduleAvailabilityInput_2024_06_11>;
		isDefault?: boolean;
		overrides?: Array<In_ScheduleOverrideInput_2024_06_11>;
	};
	'orgUsers.create': {
		orgId: number;
		email: string;
		username?: string;
		name?: string;
		weekday?: string;
		brandColor?: string;
		bio?: string;
		metadata?: Record<string, unknown>;
		darkBrandColor?: string;
		hideBranding?: boolean;
		timeZone?: string;
		theme?: string | null;
		appTheme?: string | null;
		timeFormat?: number;
		defaultScheduleId?: number;
		locale?: string | null;
		avatarUrl?: string;
		organizationRole?: 'MEMBER' | 'ADMIN' | 'OWNER';
		autoAccept?: boolean;
		skipNotificationEmail?: boolean;
	};
	'orgUsers.delete': {
		orgId: number;
		userId: number;
	};
	'orgUsers.list': {
		orgId: number;
		take?: number;
		skip?: number;
		emails?: Array<string>;
		assignedOptionIds?: Array<string>;
		attributeQueryOperator?: 'OR' | 'AND' | 'NONE';
		teamIds?: Array<number>;
	};
	'orgUsers.update': {
		orgId: number;
		userId: number;
		email?: string;
		username?: string;
		name?: string;
		weekday?: string;
		brandColor?: string;
		bio?: string;
		metadata?: Record<string, unknown>;
		darkBrandColor?: string;
		hideBranding?: boolean;
		timeZone?: string;
		theme?: string | null;
		appTheme?: string | null;
		timeFormat?: number;
		defaultScheduleId?: number;
		locale?: string | null;
		avatarUrl?: string;
	};
	'orgWebhooks.create': {
		orgId: number;
		payloadTemplate?: string;
		active: boolean;
		subscriberUrl: string;
		triggers: Array<
			| 'BOOKING_CREATED'
			| 'BOOKING_PAYMENT_INITIATED'
			| 'BOOKING_PAID'
			| 'BOOKING_RESCHEDULED'
			| 'BOOKING_REQUESTED'
			| 'BOOKING_CANCELLED'
			| 'BOOKING_REJECTED'
			| 'BOOKING_SEAT_REJECTED'
			| 'BOOKING_NO_SHOW_UPDATED'
			| 'BOOKING_LOCATION_UPDATED'
			| 'BOOKING_TITLE_UPDATED'
			| 'BOOKING_REASSIGNED'
			| 'BOOKING_SEAT_ACCEPTED'
			| 'FORM_SUBMITTED'
			| 'MEETING_ENDED'
			| 'MEETING_STARTED'
			| 'RECORDING_READY'
			| 'INSTANT_MEETING'
			| 'INSTANT_MEETING_ACCEPTED'
			| 'RECORDING_TRANSCRIPTION_GENERATED'
			| 'OOO_CREATED'
			| 'AFTER_HOSTS_CAL_VIDEO_NO_SHOW'
			| 'AFTER_GUESTS_CAL_VIDEO_NO_SHOW'
			| 'FORM_SUBMITTED_NO_EVENT'
			| 'ROUTING_FORM_FALLBACK_HIT'
			| 'DELEGATION_CREDENTIAL_ERROR'
			| 'WRONG_ASSIGNMENT_REPORT'
			| 'DELEGATION_CREDENTIAL_SECRET_ROTATION_FAILED'
			| 'DELEGATION_CREDENTIAL_ROTATION_REQUIRED'
			| 'DELEGATION_CREDENTIAL_SECRET_ROTATED'
			| 'CALENDAR_ENTRY_REJECTED'
			| 'CAL_EVENT_REGISTRATION_REQUESTED'
			| 'CAL_EVENT_REGISTRATION_CONFIRMED'
			| 'CAL_EVENT_REGISTRATION_WAITLISTED'
			| 'CAL_EVENT_REGISTRATION_DECLINED'
			| 'CAL_EVENT_REGISTRATION_CANCELLED'
			| 'SEQUENCE_BOOKING_CREATED'
		>;
		secret?: string;
		customHeaders?: Array<In_WebhookCustomHeaderInput>;
		version?: '2021-10-20' | '2026-07-27';
		time?: number;
		timeUnit?: 'DAY' | 'HOUR' | 'MINUTE';
	};
	'orgWebhooks.delete': {
		webhookId: number | string;
		orgId: number;
	};
	'orgWebhooks.get': {
		webhookId: number | string;
		orgId: number;
	};
	'orgWebhooks.list': {
		orgId: number;
		take?: number;
		skip?: number;
	};
	'orgWebhooks.update': {
		webhookId: number | string;
		orgId: number;
		payloadTemplate?: string;
		active?: boolean;
		subscriberUrl?: string;
		triggers?: Array<
			| 'BOOKING_CREATED'
			| 'BOOKING_PAYMENT_INITIATED'
			| 'BOOKING_PAID'
			| 'BOOKING_RESCHEDULED'
			| 'BOOKING_REQUESTED'
			| 'BOOKING_CANCELLED'
			| 'BOOKING_REJECTED'
			| 'BOOKING_SEAT_REJECTED'
			| 'BOOKING_NO_SHOW_UPDATED'
			| 'BOOKING_LOCATION_UPDATED'
			| 'BOOKING_TITLE_UPDATED'
			| 'BOOKING_REASSIGNED'
			| 'BOOKING_SEAT_ACCEPTED'
			| 'FORM_SUBMITTED'
			| 'MEETING_ENDED'
			| 'MEETING_STARTED'
			| 'RECORDING_READY'
			| 'INSTANT_MEETING'
			| 'INSTANT_MEETING_ACCEPTED'
			| 'RECORDING_TRANSCRIPTION_GENERATED'
			| 'OOO_CREATED'
			| 'AFTER_HOSTS_CAL_VIDEO_NO_SHOW'
			| 'AFTER_GUESTS_CAL_VIDEO_NO_SHOW'
			| 'FORM_SUBMITTED_NO_EVENT'
			| 'ROUTING_FORM_FALLBACK_HIT'
			| 'DELEGATION_CREDENTIAL_ERROR'
			| 'WRONG_ASSIGNMENT_REPORT'
			| 'DELEGATION_CREDENTIAL_SECRET_ROTATION_FAILED'
			| 'DELEGATION_CREDENTIAL_ROTATION_REQUIRED'
			| 'DELEGATION_CREDENTIAL_SECRET_ROTATED'
			| 'CALENDAR_ENTRY_REJECTED'
			| 'CAL_EVENT_REGISTRATION_REQUESTED'
			| 'CAL_EVENT_REGISTRATION_CONFIRMED'
			| 'CAL_EVENT_REGISTRATION_WAITLISTED'
			| 'CAL_EVENT_REGISTRATION_DECLINED'
			| 'CAL_EVENT_REGISTRATION_CANCELLED'
			| 'SEQUENCE_BOOKING_CREATED'
		>;
		secret?: string;
		customHeaders?: Array<In_WebhookCustomHeaderInput>;
		version?: '2021-10-20' | '2026-07-27';
		time?: number;
		timeUnit?: 'DAY' | 'HOUR' | 'MINUTE';
	};
	'outOfOffice.create': {
		start: string;
		end: string;
		notes?: string;
		toUserId?: number;
		reason?: 'unspecified' | 'vacation' | 'travel' | 'sick' | 'public_holiday';
	};
	'outOfOffice.delete': {
		oooId: number;
	};
	'outOfOffice.list': {
		take?: number;
		skip?: number;
		sortStart?: 'asc' | 'desc';
		sortEnd?: 'asc' | 'desc';
	};
	'outOfOffice.update': {
		oooId: number;
		start?: string;
		end?: string;
		notes?: string;
		toUserId?: number;
		reason?: 'unspecified' | 'vacation' | 'travel' | 'sick' | 'public_holiday';
	};
	'routingForms.calculateSlots': {
		start: string;
		end: string;
		timeZone?: string;
		duration?: number;
		format?: 'range' | 'time';
		bookingUidToReschedule?: string;
		rescheduleWithSameHost?: boolean;
		routingFormId: string;
		body: Record<string, string>;
	};
	'schedules.create': {
		name: string;
		timeZone: string;
		availability?: Array<In_ScheduleAvailabilityInput_2024_06_11>;
		isDefault: boolean;
		overrides?: Array<In_ScheduleOverrideInput_2024_06_11>;
	};
	'schedules.delete': {
		scheduleId: number;
	};
	'schedules.get': {
		scheduleId: number;
	};
	'schedules.getDefault': Record<string, unknown>;
	'schedules.list': Record<string, unknown>;
	'schedules.update': {
		scheduleId: number | string;
		name?: string;
		timeZone?: string;
		availability?: Array<In_ScheduleAvailabilityInput_2024_06_11>;
		isDefault?: boolean;
		overrides?: Array<In_ScheduleOverrideInput_2024_06_11>;
	};
	'selectedCalendars.create': {
		integration: string;
		externalId: string;
		credentialId: number;
		delegationCredentialId?: string;
	};
	'selectedCalendars.delete': {
		integration: string;
		externalId: string;
		credentialId: number | string;
		delegationCredentialId?: string;
	};
	'slots.deleteReservation': {
		uid: string;
	};
	'slots.getReservation': {
		uid: string;
	};
	'slots.list': {
		hostUsernames?: string | Array<string>;
		bookingUidToReschedule?: string;
		start: string;
		end: string;
		organizationSlug?: string;
		teamSlug?: string;
		username?: string;
		eventTypeSlug?: string;
		eventTypeId?: number;
		usernames?: string;
		format?: string;
		duration?: number;
		timeZone?: string;
	};
	'slots.reserve': {
		eventTypeId: number;
		slotStart: string;
		slotDuration?: number;
		reservationDuration?: number;
	};
	'slots.updateReservation': {
		uid: string;
		eventTypeId: number;
		slotStart: string;
		slotDuration?: number;
		reservationDuration?: number;
	};
	'stripe.checkConnection': Record<string, unknown>;
	'stripe.getConnectUrl': Record<string, unknown>;
	'teamBookingLimitPools.create': {
		teamId: string | number;
		perDay?: number | null;
		perWeek?: number | null;
		perMonth?: number | null;
		perYear?: number | null;
		name: string;
		mode: 'SHARED' | 'PER_EVENT';
		eventTypeIds: Array<string | number>;
	};
	'teamBookingLimitPools.delete': {
		teamId: string | number;
		poolId: string;
	};
	'teamBookingLimitPools.list': {
		teamId: string | number;
	};
	'teamBookingLimitPools.listHosts': {
		cursor?: string;
		take?: number;
		teamId: string | number;
		poolId: string;
	};
	'teamBookingLimitPools.removeHost': {
		teamId: string | number;
		userId: number | string;
		poolId: string;
	};
	'teamBookingLimitPools.replaceHost': {
		teamId: string | number;
		userId: number | string;
		poolId: string;
		hostLimit: In_BookingLimitsPatchInput;
	};
	'teamBookingLimitPools.update': {
		teamId: string | number;
		poolId: string;
		perDay?: number | null;
		perWeek?: number | null;
		perMonth?: number | null;
		perYear?: number | null;
		name?: string;
		mode?: 'SHARED' | 'PER_EVENT';
		eventTypeIds?: Array<string | number>;
	};
	'teamBookingLimitPools.updateHost': {
		teamId: string | number;
		userId: number | string;
		poolId: string;
		hostLimit: In_BookingLimitsPatchInput;
	};
	'teamBookings.list': {
		status?: Array<
			'upcoming' | 'recurring' | 'past' | 'cancelled' | 'unconfirmed'
		>;
		attendeeEmail?: string;
		attendeeName?: string;
		bookingUid?: string;
		eventTypeIds?: string;
		eventTypeId?: number | string;
		afterStart?: string;
		beforeEnd?: string;
		afterCreatedAt?: string;
		beforeCreatedAt?: string;
		afterUpdatedAt?: string;
		beforeUpdatedAt?: string;
		sortStart?: 'asc' | 'desc';
		sortEnd?: 'asc' | 'desc';
		sortCreated?: 'asc' | 'desc';
		sortUpdatedAt?: 'asc' | 'desc';
		take?: number;
		skip?: number;
		teamId: string | number;
	};
	'teamEventTypeWebhooks.create': {
		eventTypeId: number;
		teamId: string | number;
		payloadTemplate?: string;
		active: boolean;
		subscriberUrl: string;
		triggers: Array<
			| 'BOOKING_CREATED'
			| 'BOOKING_PAYMENT_INITIATED'
			| 'BOOKING_PAID'
			| 'BOOKING_RESCHEDULED'
			| 'BOOKING_REQUESTED'
			| 'BOOKING_CANCELLED'
			| 'BOOKING_REJECTED'
			| 'BOOKING_SEAT_REJECTED'
			| 'BOOKING_NO_SHOW_UPDATED'
			| 'BOOKING_LOCATION_UPDATED'
			| 'BOOKING_TITLE_UPDATED'
			| 'BOOKING_REASSIGNED'
			| 'BOOKING_SEAT_ACCEPTED'
			| 'FORM_SUBMITTED'
			| 'MEETING_ENDED'
			| 'MEETING_STARTED'
			| 'RECORDING_READY'
			| 'INSTANT_MEETING'
			| 'INSTANT_MEETING_ACCEPTED'
			| 'RECORDING_TRANSCRIPTION_GENERATED'
			| 'OOO_CREATED'
			| 'AFTER_HOSTS_CAL_VIDEO_NO_SHOW'
			| 'AFTER_GUESTS_CAL_VIDEO_NO_SHOW'
			| 'FORM_SUBMITTED_NO_EVENT'
			| 'ROUTING_FORM_FALLBACK_HIT'
			| 'DELEGATION_CREDENTIAL_ERROR'
			| 'WRONG_ASSIGNMENT_REPORT'
			| 'DELEGATION_CREDENTIAL_SECRET_ROTATION_FAILED'
			| 'DELEGATION_CREDENTIAL_ROTATION_REQUIRED'
			| 'DELEGATION_CREDENTIAL_SECRET_ROTATED'
			| 'CALENDAR_ENTRY_REJECTED'
			| 'CAL_EVENT_REGISTRATION_REQUESTED'
			| 'CAL_EVENT_REGISTRATION_CONFIRMED'
			| 'CAL_EVENT_REGISTRATION_WAITLISTED'
			| 'CAL_EVENT_REGISTRATION_DECLINED'
			| 'CAL_EVENT_REGISTRATION_CANCELLED'
			| 'SEQUENCE_BOOKING_CREATED'
		>;
		secret?: string;
		customHeaders?: Array<In_WebhookCustomHeaderInput>;
		version?: '2021-10-20' | '2026-07-27';
		time?: number;
		timeUnit?: 'DAY' | 'HOUR' | 'MINUTE';
	};
	'teamEventTypeWebhooks.delete': {
		webhookId: number | string;
		eventTypeId: number;
		teamId: string | number;
	};
	'teamEventTypeWebhooks.deleteAll': {
		eventTypeId: number;
		teamId: string | number;
	};
	'teamEventTypeWebhooks.get': {
		webhookId: number | string;
		eventTypeId: number;
		teamId: string | number;
	};
	'teamEventTypeWebhooks.list': {
		eventTypeId: number;
		take?: number;
		skip?: number;
		teamId: string | number;
	};
	'teamEventTypeWebhooks.update': {
		webhookId: number | string;
		eventTypeId: number;
		teamId: string | number;
		payloadTemplate?: string;
		active?: boolean;
		subscriberUrl?: string;
		triggers?: Array<
			| 'BOOKING_CREATED'
			| 'BOOKING_PAYMENT_INITIATED'
			| 'BOOKING_PAID'
			| 'BOOKING_RESCHEDULED'
			| 'BOOKING_REQUESTED'
			| 'BOOKING_CANCELLED'
			| 'BOOKING_REJECTED'
			| 'BOOKING_SEAT_REJECTED'
			| 'BOOKING_NO_SHOW_UPDATED'
			| 'BOOKING_LOCATION_UPDATED'
			| 'BOOKING_TITLE_UPDATED'
			| 'BOOKING_REASSIGNED'
			| 'BOOKING_SEAT_ACCEPTED'
			| 'FORM_SUBMITTED'
			| 'MEETING_ENDED'
			| 'MEETING_STARTED'
			| 'RECORDING_READY'
			| 'INSTANT_MEETING'
			| 'INSTANT_MEETING_ACCEPTED'
			| 'RECORDING_TRANSCRIPTION_GENERATED'
			| 'OOO_CREATED'
			| 'AFTER_HOSTS_CAL_VIDEO_NO_SHOW'
			| 'AFTER_GUESTS_CAL_VIDEO_NO_SHOW'
			| 'FORM_SUBMITTED_NO_EVENT'
			| 'ROUTING_FORM_FALLBACK_HIT'
			| 'DELEGATION_CREDENTIAL_ERROR'
			| 'WRONG_ASSIGNMENT_REPORT'
			| 'DELEGATION_CREDENTIAL_SECRET_ROTATION_FAILED'
			| 'DELEGATION_CREDENTIAL_ROTATION_REQUIRED'
			| 'DELEGATION_CREDENTIAL_SECRET_ROTATED'
			| 'CALENDAR_ENTRY_REJECTED'
			| 'CAL_EVENT_REGISTRATION_REQUESTED'
			| 'CAL_EVENT_REGISTRATION_CONFIRMED'
			| 'CAL_EVENT_REGISTRATION_WAITLISTED'
			| 'CAL_EVENT_REGISTRATION_DECLINED'
			| 'CAL_EVENT_REGISTRATION_CANCELLED'
			| 'SEQUENCE_BOOKING_CREATED'
		>;
		secret?: string;
		customHeaders?: Array<In_WebhookCustomHeaderInput>;
		version?: '2021-10-20' | '2026-07-27';
		time?: number;
		timeUnit?: 'DAY' | 'HOUR' | 'MINUTE';
	};
	'teamEventTypes.create': {
		teamId: string | number;
		calendarInvites?: In_CalendarInvitesInput_2024_06_14;
		lengthInMinutes: number;
		lengthInMinutesOptions?: Array<number>;
		title: string;
		slug: string;
		description?: string;
		slotInterval?: number;
		minimumBookingNotice?: number;
		beforeEventBuffer?: number;
		afterEventBuffer?: number;
		scheduleId?: number;
		bookingLimitsCount?:
			| In_BaseBookingLimitsCount_2024_06_14
			| In_Disabled_2024_06_14;
		bookerActiveBookingsLimit?:
			| In_BookerActiveBookingsLimit_2024_06_14
			| In_Disabled_2024_06_14;
		onlyShowFirstAvailableSlot?: boolean;
		bookingLimitsDuration?:
			| In_BaseBookingLimitsDuration_2024_06_14
			| In_Disabled_2024_06_14;
		bookingWindow?:
			| In_BusinessDaysWindow_2024_06_14
			| In_CalendarDaysWindow_2024_06_14
			| In_RangeWindow_2024_06_14
			| In_Disabled_2024_06_14;
		offsetStart?: number;
		bookerLayouts?: In_BookerLayouts_2024_06_14;
		confirmationPolicy?:
			| In_BaseConfirmationPolicy_2024_06_14
			| In_Disabled_2024_06_14;
		recurrence?: In_Recurrence_2024_06_14 | In_Disabled_2024_06_14;
		requiresBookerEmailVerification?: boolean;
		skipAttendeeEmailDeliverabilityCheck?: boolean;
		emailSettings?: In_EmailSettings_2024_06_14;
		hideCalendarNotes?: boolean;
		lockTimeZoneToggleOnBookingPage?: boolean;
		color?: In_EventTypeColor_2024_06_14;
		seats?: In_Seats_2024_06_14 | In_Disabled_2024_06_14;
		customName?: string;
		destinationCalendar?: In_DestinationCalendar_2024_06_14;
		useDestinationCalendarEmail?: boolean;
		hideCalendarEventDetails?: boolean;
		successRedirectUrl?: string;
		hideOrganizerEmail?: boolean;
		calVideoSettings?: In_CalVideoSettings;
		hidden?: boolean;
		bookingRequiresAuthentication?: boolean;
		disableCancelling?: In_DisableCancelling_2024_06_14;
		disableRescheduling?: In_DisableRescheduling_2024_06_14;
		interfaceLanguage?:
			| ''
			| 'en'
			| 'ar'
			| 'az'
			| 'bg'
			| 'bn'
			| 'ca'
			| 'cs'
			| 'da'
			| 'de'
			| 'el'
			| 'es'
			| 'es-419'
			| 'eu'
			| 'et'
			| 'fi'
			| 'fr'
			| 'he'
			| 'hu'
			| 'it'
			| 'ja'
			| 'km'
			| 'ko'
			| 'nl'
			| 'no'
			| 'pl'
			| 'pt-BR'
			| 'pt'
			| 'ro'
			| 'ru'
			| 'sk-SK'
			| 'sl'
			| 'sr'
			| 'sv'
			| 'tr'
			| 'uk'
			| 'vi'
			| 'zh-CN'
			| 'zh-TW';
		weekStart?:
			| (
					| 'Sunday'
					| 'Monday'
					| 'Tuesday'
					| 'Wednesday'
					| 'Thursday'
					| 'Friday'
					| 'Saturday'
			  )
			| null;
		allowReschedulingPastBookings?: boolean;
		allowReschedulingCancelledBookings?: boolean;
		showOptimizedSlots?: boolean;
		useIsolatedAvailability?: boolean;
		privateNoteEnabled?: boolean;
		privateNoteMode?: In_PrivateNoteMode;
		privateNoteTemplate?: string;
		schedulingType: 'collective' | 'roundRobin' | 'managed';
		hosts?: Array<In_Host>;
		assignAllTeamMembers?: boolean;
		locations?: Array<
			| In_InputAddressLocation_2024_06_14
			| In_InputLinkLocation_2024_06_14
			| In_InputIntegrationLocation_2024_06_14
			| In_InputPhoneLocation_2024_06_14
			| In_InputAttendeeAddressLocation_2024_06_14
			| In_InputAttendeePhoneLocation_2024_06_14
			| In_InputAttendeeDefinedLocation_2024_06_14
			| In_InputOrganizersDefaultApp_2024_06_14
		>;
		rescheduleWithSameRoundRobinHost?: boolean;
		allowRRHostChoiceOnReschedule?: boolean;
		isRRWeightsEnabled?: boolean;
		bookingFields?: Array<
			| In_SystemFullNameFieldInput_2026_06_12
			| In_SystemSplitNameFieldInput_2026_06_12
			| In_SystemEmailFieldInput_2026_06_12
			| In_SystemLocationFieldInput_2026_06_12
			| In_SystemTitleFieldInput_2026_06_12
			| In_SystemNotesFieldInput_2026_06_12
			| In_SystemGuestsFieldInput_2026_06_12
			| In_SystemRescheduleReasonFieldInput_2026_06_12
			| In_SystemAttendeePhoneFieldInput_2026_06_12
			| In_SystemSmsReminderFieldInput_2026_06_12
			| In_SystemAiAgentPhoneFieldInput_2026_06_12
			| In_CustomEmailFieldInput_2026_06_12
			| In_CustomPhoneFieldInput_2026_06_12
			| In_CustomAddressFieldInput_2026_06_12
			| In_CustomShortTextFieldInput_2026_06_12
			| In_CustomNumberFieldInput_2026_06_12
			| In_CustomLongTextFieldInput_2026_06_12
			| In_CustomSelectFieldInput_2026_06_12
			| In_CustomMultiSelectFieldInput_2026_06_12
			| In_CustomMultiEmailFieldInput_2026_06_12
			| In_CustomCheckboxGroupFieldInput_2026_06_12
			| In_CustomCheckboxFieldInput_2026_06_12
			| In_CustomRadioGroupFieldInput_2026_06_12
			| In_CustomUrlFieldInput_2026_06_12
		>;
		crm?: In_CrmSettingsInput_2026_06_12;
	};
	'teamEventTypes.createBookingField': {
		eventTypeId: number | string;
		teamId: string | number;
		bookingFields: Array<
			| In_SystemFullNameFieldInput_2026_06_12
			| In_SystemSplitNameFieldInput_2026_06_12
			| In_SystemEmailFieldInput_2026_06_12
			| In_SystemLocationFieldInput_2026_06_12
			| In_SystemTitleFieldInput_2026_06_12
			| In_SystemNotesFieldInput_2026_06_12
			| In_SystemGuestsFieldInput_2026_06_12
			| In_SystemRescheduleReasonFieldInput_2026_06_12
			| In_SystemAttendeePhoneFieldInput_2026_06_12
			| In_SystemSmsReminderFieldInput_2026_06_12
			| In_SystemAiAgentPhoneFieldInput_2026_06_12
			| In_CustomEmailFieldInput_2026_06_12
			| In_CustomPhoneFieldInput_2026_06_12
			| In_CustomAddressFieldInput_2026_06_12
			| In_CustomShortTextFieldInput_2026_06_12
			| In_CustomNumberFieldInput_2026_06_12
			| In_CustomLongTextFieldInput_2026_06_12
			| In_CustomSelectFieldInput_2026_06_12
			| In_CustomMultiSelectFieldInput_2026_06_12
			| In_CustomMultiEmailFieldInput_2026_06_12
			| In_CustomCheckboxGroupFieldInput_2026_06_12
			| In_CustomCheckboxFieldInput_2026_06_12
			| In_CustomRadioGroupFieldInput_2026_06_12
			| In_CustomUrlFieldInput_2026_06_12
		>;
	};
	'teamEventTypes.createPhoneCall': {
		eventTypeId: number | string;
		teamId: string | number;
		yourPhoneNumber: string;
		numberToCall: string;
		calApiKey: string;
		enabled: boolean;
		templateType: 'CHECK_IN_APPOINTMENT' | 'CUSTOM_TEMPLATE';
		schedulerName?: string;
		guestName?: string;
		guestEmail?: string;
		guestCompany?: string;
		beginMessage?: string;
		generalPrompt?: string;
	};
	'teamEventTypes.delete': {
		eventTypeId: number | string;
		teamId: string | number;
	};
	'teamEventTypes.deleteBookingField': {
		slug: string;
		eventTypeId: number | string;
		teamId: string | number;
	};
	'teamEventTypes.get': {
		eventTypeId: number | string;
		teamId: string | number;
	};
	'teamEventTypes.getCalendarInvites': {
		eventTypeId: number | string;
		teamId: string | number;
	};
	'teamEventTypes.list': {
		eventSlug?: string;
		hostsLimit?: number;
		sortCreatedAt?: 'asc' | 'desc';
		teamId: string | number;
	};
	'teamEventTypes.listBookingFields': {
		eventTypeId: number | string;
		teamId: string | number;
	};
	'teamEventTypes.replaceBookingFields': {
		eventTypeId: number | string;
		teamId: string | number;
		bookingFields: Array<
			| In_SystemFullNameFieldInput_2026_06_12
			| In_SystemSplitNameFieldInput_2026_06_12
			| In_SystemEmailFieldInput_2026_06_12
			| In_SystemLocationFieldInput_2026_06_12
			| In_SystemTitleFieldInput_2026_06_12
			| In_SystemNotesFieldInput_2026_06_12
			| In_SystemGuestsFieldInput_2026_06_12
			| In_SystemRescheduleReasonFieldInput_2026_06_12
			| In_SystemAttendeePhoneFieldInput_2026_06_12
			| In_SystemSmsReminderFieldInput_2026_06_12
			| In_SystemAiAgentPhoneFieldInput_2026_06_12
			| In_CustomEmailFieldInput_2026_06_12
			| In_CustomPhoneFieldInput_2026_06_12
			| In_CustomAddressFieldInput_2026_06_12
			| In_CustomShortTextFieldInput_2026_06_12
			| In_CustomNumberFieldInput_2026_06_12
			| In_CustomLongTextFieldInput_2026_06_12
			| In_CustomSelectFieldInput_2026_06_12
			| In_CustomMultiSelectFieldInput_2026_06_12
			| In_CustomMultiEmailFieldInput_2026_06_12
			| In_CustomCheckboxGroupFieldInput_2026_06_12
			| In_CustomCheckboxFieldInput_2026_06_12
			| In_CustomRadioGroupFieldInput_2026_06_12
			| In_CustomUrlFieldInput_2026_06_12
		>;
	};
	'teamEventTypes.update': {
		eventTypeId: number | string;
		teamId: string | number;
		calendarInvites?: In_CalendarInvitesInput_2024_06_14;
		lengthInMinutes?: number;
		lengthInMinutesOptions?: Array<number>;
		title?: string;
		slug?: string;
		description?: string;
		slotInterval?: number;
		minimumBookingNotice?: number;
		beforeEventBuffer?: number;
		afterEventBuffer?: number;
		scheduleId?: number;
		bookingLimitsCount?:
			| In_BaseBookingLimitsCount_2024_06_14
			| In_Disabled_2024_06_14;
		bookerActiveBookingsLimit?:
			| In_BookerActiveBookingsLimit_2024_06_14
			| In_Disabled_2024_06_14;
		onlyShowFirstAvailableSlot?: boolean;
		bookingLimitsDuration?:
			| In_BaseBookingLimitsDuration_2024_06_14
			| In_Disabled_2024_06_14;
		bookingWindow?:
			| In_BusinessDaysWindow_2024_06_14
			| In_CalendarDaysWindow_2024_06_14
			| In_RangeWindow_2024_06_14
			| In_Disabled_2024_06_14;
		offsetStart?: number;
		bookerLayouts?: In_BookerLayouts_2024_06_14;
		confirmationPolicy?:
			| In_BaseConfirmationPolicy_2024_06_14
			| In_Disabled_2024_06_14;
		bookingProposalCount?: number | null;
		recurrence?: In_Recurrence_2024_06_14 | In_Disabled_2024_06_14;
		requiresBookerEmailVerification?: boolean;
		skipAttendeeEmailDeliverabilityCheck?: boolean;
		emailSettings?: In_EmailSettings_2024_06_14;
		hideCalendarNotes?: boolean;
		lockTimeZoneToggleOnBookingPage?: boolean;
		color?: In_EventTypeColor_2024_06_14;
		seats?: In_Seats_2024_06_14 | In_Disabled_2024_06_14;
		customName?: string;
		destinationCalendar?: In_DestinationCalendar_2024_06_14;
		useDestinationCalendarEmail?: boolean;
		hideCalendarEventDetails?: boolean;
		successRedirectUrl?: string;
		hideOrganizerEmail?: boolean;
		calVideoSettings?: In_CalVideoSettings;
		hidden?: boolean;
		bookingRequiresAuthentication?: boolean;
		disableCancelling?: In_DisableCancelling_2024_06_14;
		disableRescheduling?: In_DisableRescheduling_2024_06_14;
		interfaceLanguage?:
			| ''
			| 'en'
			| 'ar'
			| 'az'
			| 'bg'
			| 'bn'
			| 'ca'
			| 'cs'
			| 'da'
			| 'de'
			| 'el'
			| 'es'
			| 'es-419'
			| 'eu'
			| 'et'
			| 'fi'
			| 'fr'
			| 'he'
			| 'hu'
			| 'it'
			| 'ja'
			| 'km'
			| 'ko'
			| 'nl'
			| 'no'
			| 'pl'
			| 'pt-BR'
			| 'pt'
			| 'ro'
			| 'ru'
			| 'sk-SK'
			| 'sl'
			| 'sr'
			| 'sv'
			| 'tr'
			| 'uk'
			| 'vi'
			| 'zh-CN'
			| 'zh-TW';
		weekStart?:
			| (
					| 'Sunday'
					| 'Monday'
					| 'Tuesday'
					| 'Wednesday'
					| 'Thursday'
					| 'Friday'
					| 'Saturday'
			  )
			| null;
		allowReschedulingPastBookings?: boolean;
		allowReschedulingCancelledBookings?: boolean;
		showOptimizedSlots?: boolean;
		useIsolatedAvailability?: boolean;
		privateNoteEnabled?: boolean;
		privateNoteMode?: In_PrivateNoteMode;
		privateNoteTemplate?: string;
		allowAffectingUpcomingBookings?: boolean;
		schedulingType?: 'collective' | 'roundRobin';
		hosts?: Array<In_Host>;
		assignAllTeamMembers?: boolean;
		locations?: Array<
			| In_InputAddressLocation_2024_06_14
			| In_InputLinkLocation_2024_06_14
			| In_InputIntegrationLocation_2024_06_14
			| In_InputPhoneLocation_2024_06_14
			| In_InputAttendeeAddressLocation_2024_06_14
			| In_InputAttendeePhoneLocation_2024_06_14
			| In_InputAttendeeDefinedLocation_2024_06_14
			| In_InputOrganizersDefaultApp_2024_06_14
		>;
		rescheduleWithSameRoundRobinHost?: boolean;
		allowRRHostChoiceOnReschedule?: boolean;
		isRRWeightsEnabled?: boolean;
		bookingFields?: Array<
			| In_SystemFullNameFieldInput_2026_06_12
			| In_SystemSplitNameFieldInput_2026_06_12
			| In_SystemEmailFieldInput_2026_06_12
			| In_SystemLocationFieldInput_2026_06_12
			| In_SystemTitleFieldInput_2026_06_12
			| In_SystemNotesFieldInput_2026_06_12
			| In_SystemGuestsFieldInput_2026_06_12
			| In_SystemRescheduleReasonFieldInput_2026_06_12
			| In_SystemAttendeePhoneFieldInput_2026_06_12
			| In_SystemSmsReminderFieldInput_2026_06_12
			| In_SystemAiAgentPhoneFieldInput_2026_06_12
			| In_CustomEmailFieldInput_2026_06_12
			| In_CustomPhoneFieldInput_2026_06_12
			| In_CustomAddressFieldInput_2026_06_12
			| In_CustomShortTextFieldInput_2026_06_12
			| In_CustomNumberFieldInput_2026_06_12
			| In_CustomLongTextFieldInput_2026_06_12
			| In_CustomSelectFieldInput_2026_06_12
			| In_CustomMultiSelectFieldInput_2026_06_12
			| In_CustomMultiEmailFieldInput_2026_06_12
			| In_CustomCheckboxGroupFieldInput_2026_06_12
			| In_CustomCheckboxFieldInput_2026_06_12
			| In_CustomRadioGroupFieldInput_2026_06_12
			| In_CustomUrlFieldInput_2026_06_12
		>;
		crm?: In_CrmSettingsInput_2026_06_12;
	};
	'teamEventTypes.updateBookingFields': {
		eventTypeId: number | string;
		teamId: string | number;
		bookingFields: Array<
			{
				slug: string;
			} & (
				| In_PartialOmitSystemFullNameFieldInput_2026_06_12Field
				| In_PartialOmitSystemSplitNameFieldInput_2026_06_12Field
				| In_PartialOmitSystemEmailFieldInput_2026_06_12Field
				| In_PartialOmitSystemLocationFieldInput_2026_06_12Field
				| In_PartialOmitSystemTitleFieldInput_2026_06_12Field
				| In_PartialOmitSystemNotesFieldInput_2026_06_12Field
				| In_PartialOmitSystemGuestsFieldInput_2026_06_12Field
				| In_PartialOmitSystemRescheduleReasonFieldInput_2026_06_12Field
				| In_PartialOmitSystemAttendeePhoneFieldInput_2026_06_12Field
				| In_PartialOmitCustomEmailFieldInput_2026_06_12Field
				| In_PartialOmitCustomPhoneFieldInput_2026_06_12Field
				| In_PartialOmitCustomAddressFieldInput_2026_06_12Field
				| In_PartialOmitCustomShortTextFieldInput_2026_06_12Field
				| In_PartialOmitCustomNumberFieldInput_2026_06_12Field
				| In_PartialOmitCustomLongTextFieldInput_2026_06_12Field
				| In_PartialOmitCustomSelectFieldInput_2026_06_12Field
				| In_PartialOmitCustomMultiSelectFieldInput_2026_06_12Field
				| In_PartialOmitCustomMultiEmailFieldInput_2026_06_12Field
				| In_PartialOmitCustomCheckboxGroupFieldInput_2026_06_12Field
				| In_PartialOmitCustomCheckboxFieldInput_2026_06_12Field
				| In_PartialOmitCustomRadioGroupFieldInput_2026_06_12Field
				| In_PartialOmitCustomUrlFieldInput_2026_06_12Field
			)
		>;
	};
	'teamEventTypes.updateCalendarInvites': {
		eventTypeId: number | string;
		teamId: string | number;
		host?: In_CalendarInviteTemplateInputDto;
		guest?: In_CalendarInviteTemplateInputDto;
	};
	'teamEvents.create': {
		teamId: string | number;
		title: string;
		kind?: 'single' | 'series';
		repeat?: In_EventRepeatInput;
		additionalSessions?: Array<In_EventSessionTimesInput>;
		askToConfirmHoursBefore?: 12 | 24 | 48 | 72 | 96;
		startTime: string;
		endTime: string;
		timeZone: string;
		slug?: string;
		description?: string | null;
		visibility?: 'PUBLIC' | 'UNLISTED';
		capacity?: number | null;
		waitlistEnabled?: boolean;
		paymentTimeoutMinutes?: number | null;
		registrationOpensAt?: string | null;
		registrationClosesAt?: string | null;
		requiresApproval?: boolean;
		showOrganizerEmail?: boolean;
		guestList?: 'hidden' | 'names' | 'count';
		showPresentedBy?: boolean;
		theme?: ('light' | 'dark') | null;
		background?: In_EventBackgroundInput | null;
		lineup?: In_EventLineupInput | null;
		schedule?: Array<In_EventScheduleItemInput>;
		registrationFields?: Array<
			| In_SystemFullNameFieldInput_2026_06_12
			| In_SystemSplitNameFieldInput_2026_06_12
			| In_SystemEmailFieldInput_2026_06_12
			| In_SystemLocationFieldInput_2026_06_12
			| In_SystemTitleFieldInput_2026_06_12
			| In_SystemNotesFieldInput_2026_06_12
			| In_SystemGuestsFieldInput_2026_06_12
			| In_SystemRescheduleReasonFieldInput_2026_06_12
			| In_SystemAttendeePhoneFieldInput_2026_06_12
			| In_SystemSmsReminderFieldInput_2026_06_12
			| In_SystemAiAgentPhoneFieldInput_2026_06_12
			| In_CustomEmailFieldInput_2026_06_12
			| In_CustomPhoneFieldInput_2026_06_12
			| In_CustomAddressFieldInput_2026_06_12
			| In_CustomShortTextFieldInput_2026_06_12
			| In_CustomNumberFieldInput_2026_06_12
			| In_CustomLongTextFieldInput_2026_06_12
			| In_CustomSelectFieldInput_2026_06_12
			| In_CustomMultiSelectFieldInput_2026_06_12
			| In_CustomMultiEmailFieldInput_2026_06_12
			| In_CustomCheckboxGroupFieldInput_2026_06_12
			| In_CustomCheckboxFieldInput_2026_06_12
			| In_CustomRadioGroupFieldInput_2026_06_12
			| In_CustomUrlFieldInput_2026_06_12
		>;
		hosts?: Array<In_EventHostInput>;
		liveStreams?: Array<In_EventLiveStreamInput>;
		category?: 'meetup' | 'conference' | 'music' | 'sports';
		price?: number | null;
		currency?:
			| (
					| 'usd'
					| 'eur'
					| 'gbp'
					| 'cad'
					| 'aud'
					| 'chf'
					| 'nzd'
					| 'jpy'
					| 'brl'
					| 'mxn'
					| 'inr'
					| 'sgd'
					| 'hkd'
					| 'dkk'
					| 'nok'
					| 'sek'
					| 'pln'
					| 'czk'
					| 'huf'
					| 'ron'
					| 'bgn'
					| 'krw'
					| 'thb'
					| 'php'
					| 'myr'
					| 'idr'
					| 'try'
					| 'zar'
					| 'aed'
					| 'cop'
			  )
			| null;
		locations?: Array<
			| In_EventAddressLocationInput
			| In_EventLinkLocationInput
			| In_EventIntegrationLocationInput
			| In_EventOrganizersDefaultAppLocationInput
		>;
	};
	'teamEvents.list': {
		cursor?: string;
		limit?: number;
		slug?: string;
		status?: 'draft' | 'upcoming' | 'past';
		teamId: string | number;
	};
	'teamMemberships.create': {
		teamId: string | number;
		userId: number;
		accepted?: boolean;
		role?: 'MEMBER' | 'OWNER' | 'ADMIN';
		disableImpersonation?: boolean;
	};
	'teamMemberships.delete': {
		membershipId: number;
		teamId: string | number;
	};
	'teamMemberships.get': {
		membershipId: number;
		teamId: string | number;
	};
	'teamMemberships.list': {
		take?: number;
		skip?: number;
		emails?: Array<string>;
		teamId: string | number;
	};
	'teamMemberships.update': {
		membershipId: number;
		teamId: string | number;
		accepted?: boolean;
		role?: 'MEMBER' | 'OWNER' | 'ADMIN';
		disableImpersonation?: boolean;
	};
	'teamRoutingFormResponses.createAndListSlots': {
		routingFormId: string;
		start: string;
		end: string;
		timeZone?: string;
		duration?: number;
		format?: 'range' | 'time';
		bookingUidToReschedule?: string;
		rescheduleWithSameHost?: boolean;
		queueResponse?: boolean;
		teamId: string | number;
	};
	'teamSchedules.list': {
		take?: number;
		skip?: number;
		teamId: string | number;
	};
	'teamUserOutOfOffice.create': {
		userId: number;
		teamId: string | number;
		start: string;
		end: string;
		notes?: string;
		toUserId?: number;
		reason?: 'unspecified' | 'vacation' | 'travel' | 'sick' | 'public_holiday';
	};
	'teamUserOutOfOffice.delete': {
		oooId: number;
		teamId: string | number;
		userId: number;
	};
	'teamUserOutOfOffice.list': {
		userId: number;
		take?: number;
		skip?: number;
		sortStart?: 'asc' | 'desc';
		sortEnd?: 'asc' | 'desc';
		teamId: string | number;
	};
	'teamUserOutOfOffice.update': {
		userId: number;
		oooId: number;
		teamId: string | number;
		start?: string;
		end?: string;
		notes?: string;
		toUserId?: number;
		reason?: 'unspecified' | 'vacation' | 'travel' | 'sick' | 'public_holiday';
	};
	'teamVerifiedResources.getEmail': {
		id: number;
		teamId: string | number;
	};
	'teamVerifiedResources.getPhone': {
		id: number;
		teamId: string | number;
	};
	'teamVerifiedResources.listEmails': {
		take?: number;
		skip?: number;
		teamId: string | number;
	};
	'teamVerifiedResources.listPhones': {
		take?: number;
		skip?: number;
		teamId: string | number;
	};
	'teamVerifiedResources.requestEmailCode': {
		teamId: string | number;
		email: string;
	};
	'teamVerifiedResources.requestPhoneCode': {
		teamId: string | number;
		phone: string;
	};
	'teamVerifiedResources.verifyEmail': {
		teamId: string | number;
		email: string;
		code: string;
	};
	'teamVerifiedResources.verifyPhone': {
		teamId: string | number;
		phone: string;
		code: string;
	};
	'teams.createInviteLink': {
		teamId: string | number;
	};
	'teams.delete': {
		teamId: string | number;
	};
	'teams.get': {
		teamId: string | number;
	};
	'teams.list': Record<string, unknown>;
	'teams.update': {
		teamId: string | number;
		name?: string;
		slug?: string;
		logoUrl?: string;
		calVideoLogo?: string;
		appLogo?: string;
		appIconLogo?: string;
		bio?: string;
		hideBranding?: boolean;
		isPrivate?: boolean;
		hideBookATeamMember?: boolean;
		metadata?: Record<string, unknown> | null;
		theme?: string;
		brandColor?: string;
		darkBrandColor?: string;
		bannerUrl?: string;
		timeFormat?: number;
		timeZone?: string;
		weekStart?: string;
		bookingLimits?: string;
		includeManagedEventsInLimits?: boolean;
	};
	'timezones.list': {
		search?: string;
		limit?: number;
	};
	'verifiedResources.getEmail': {
		id: number;
	};
	'verifiedResources.getPhone': {
		id: number;
	};
	'verifiedResources.listEmails': {
		take?: number;
		skip?: number;
	};
	'verifiedResources.listPhones': {
		take?: number;
		skip?: number;
	};
	'verifiedResources.requestEmailCode': {
		email: string;
	};
	'verifiedResources.requestPhoneCode': {
		phone: string;
	};
	'verifiedResources.verifyEmail': {
		email: string;
		code: string;
	};
	'verifiedResources.verifyPhone': {
		phone: string;
		code: string;
	};
	'webhooks.create': {
		payloadTemplate?: string;
		active: boolean;
		subscriberUrl: string;
		triggers: Array<
			| 'BOOKING_CREATED'
			| 'BOOKING_PAYMENT_INITIATED'
			| 'BOOKING_PAID'
			| 'BOOKING_RESCHEDULED'
			| 'BOOKING_REQUESTED'
			| 'BOOKING_CANCELLED'
			| 'BOOKING_REJECTED'
			| 'BOOKING_SEAT_REJECTED'
			| 'BOOKING_NO_SHOW_UPDATED'
			| 'BOOKING_LOCATION_UPDATED'
			| 'BOOKING_TITLE_UPDATED'
			| 'BOOKING_REASSIGNED'
			| 'BOOKING_SEAT_ACCEPTED'
			| 'FORM_SUBMITTED'
			| 'MEETING_ENDED'
			| 'MEETING_STARTED'
			| 'RECORDING_READY'
			| 'INSTANT_MEETING'
			| 'INSTANT_MEETING_ACCEPTED'
			| 'RECORDING_TRANSCRIPTION_GENERATED'
			| 'OOO_CREATED'
			| 'AFTER_HOSTS_CAL_VIDEO_NO_SHOW'
			| 'AFTER_GUESTS_CAL_VIDEO_NO_SHOW'
			| 'FORM_SUBMITTED_NO_EVENT'
			| 'ROUTING_FORM_FALLBACK_HIT'
			| 'DELEGATION_CREDENTIAL_ERROR'
			| 'WRONG_ASSIGNMENT_REPORT'
			| 'DELEGATION_CREDENTIAL_SECRET_ROTATION_FAILED'
			| 'DELEGATION_CREDENTIAL_ROTATION_REQUIRED'
			| 'DELEGATION_CREDENTIAL_SECRET_ROTATED'
			| 'CALENDAR_ENTRY_REJECTED'
			| 'CAL_EVENT_REGISTRATION_REQUESTED'
			| 'CAL_EVENT_REGISTRATION_CONFIRMED'
			| 'CAL_EVENT_REGISTRATION_WAITLISTED'
			| 'CAL_EVENT_REGISTRATION_DECLINED'
			| 'CAL_EVENT_REGISTRATION_CANCELLED'
			| 'SEQUENCE_BOOKING_CREATED'
		>;
		secret?: string;
		customHeaders?: Array<In_WebhookCustomHeaderInput>;
		version?: '2021-10-20' | '2026-07-27';
		time?: number;
		timeUnit?: 'DAY' | 'HOUR' | 'MINUTE';
	};
	'webhooks.delete': {
		webhookId: number | string;
	};
	'webhooks.get': {
		webhookId: number | string;
	};
	'webhooks.list': {
		take?: number;
		skip?: number;
	};
	'webhooks.update': {
		webhookId: number | string;
		payloadTemplate?: string;
		active?: boolean;
		subscriberUrl?: string;
		triggers?: Array<
			| 'BOOKING_CREATED'
			| 'BOOKING_PAYMENT_INITIATED'
			| 'BOOKING_PAID'
			| 'BOOKING_RESCHEDULED'
			| 'BOOKING_REQUESTED'
			| 'BOOKING_CANCELLED'
			| 'BOOKING_REJECTED'
			| 'BOOKING_SEAT_REJECTED'
			| 'BOOKING_NO_SHOW_UPDATED'
			| 'BOOKING_LOCATION_UPDATED'
			| 'BOOKING_TITLE_UPDATED'
			| 'BOOKING_REASSIGNED'
			| 'BOOKING_SEAT_ACCEPTED'
			| 'FORM_SUBMITTED'
			| 'MEETING_ENDED'
			| 'MEETING_STARTED'
			| 'RECORDING_READY'
			| 'INSTANT_MEETING'
			| 'INSTANT_MEETING_ACCEPTED'
			| 'RECORDING_TRANSCRIPTION_GENERATED'
			| 'OOO_CREATED'
			| 'AFTER_HOSTS_CAL_VIDEO_NO_SHOW'
			| 'AFTER_GUESTS_CAL_VIDEO_NO_SHOW'
			| 'FORM_SUBMITTED_NO_EVENT'
			| 'ROUTING_FORM_FALLBACK_HIT'
			| 'DELEGATION_CREDENTIAL_ERROR'
			| 'WRONG_ASSIGNMENT_REPORT'
			| 'DELEGATION_CREDENTIAL_SECRET_ROTATION_FAILED'
			| 'DELEGATION_CREDENTIAL_ROTATION_REQUIRED'
			| 'DELEGATION_CREDENTIAL_SECRET_ROTATED'
			| 'CALENDAR_ENTRY_REJECTED'
			| 'CAL_EVENT_REGISTRATION_REQUESTED'
			| 'CAL_EVENT_REGISTRATION_CONFIRMED'
			| 'CAL_EVENT_REGISTRATION_WAITLISTED'
			| 'CAL_EVENT_REGISTRATION_DECLINED'
			| 'CAL_EVENT_REGISTRATION_CANCELLED'
			| 'SEQUENCE_BOOKING_CREATED'
		>;
		secret?: string;
		customHeaders?: Array<In_WebhookCustomHeaderInput>;
		version?: '2021-10-20' | '2026-07-27';
		time?: number;
		timeUnit?: 'DAY' | 'HOUR' | 'MINUTE';
	};
	'workflows.create': {
		name: string;
		activation: In_WorkflowActivationDto_2026_09_22;
		trigger:
			| In_OnBeforeEventTriggerDto
			| In_OnAfterEventTriggerDto
			| In_OnCancelTriggerDto
			| In_OnCreationTriggerDto
			| In_OnRescheduleTriggerDto
			| In_OnAfterCalVideoGuestsNoShowTriggerDto
			| In_OnAfterCalVideoHostsNoShowTriggerDto
			| In_OnRejectedTriggerDto
			| In_OnRequestedTriggerDto
			| In_OnPaidTriggerDto
			| In_OnPaymentInitiatedTriggerDto
			| In_OnNoShowUpdateTriggerDto;
		steps: Array<
			| In_CreatePathsWorkflowStepDto_2026_09_22
			| In_CreateFilterWorkflowStepDto_2026_09_22
			| In_WorkflowEmailAddressStepDto_2026_09_22
			| In_WorkflowEmailAttendeeStepDto_2026_09_22
			| In_WorkflowEmailHostStepDto_2026_09_22
			| In_WorkflowPhoneWhatsAppAttendeeStepDto_2026_09_22
			| In_WorkflowPhoneWhatsAppNumberStepDto_2026_09_22
			| In_WorkflowPhoneNumberStepDto_2026_09_22
			| In_WorkflowPhoneAttendeeStepDto_2026_09_22
			| In_WorkflowWebhookStepDto_2026_09_22
		>;
	};
	'workflows.delete': {
		workflowId: number;
	};
	'workflows.get': {
		workflowId: number;
	};
	'workflows.getConditionFields': {
		workflowId: number;
	};
	'workflows.list': {
		take?: number;
		skip?: number;
	};
	'workflows.update': {
		workflowId: number;
		name?: string;
		activation?: In_WorkflowActivationDto_2026_09_22;
		trigger?:
			| In_OnBeforeEventTriggerDto
			| In_OnAfterEventTriggerDto
			| In_OnCancelTriggerDto
			| In_OnCreationTriggerDto
			| In_OnRescheduleTriggerDto
			| In_OnAfterCalVideoGuestsNoShowTriggerDto
			| In_OnAfterCalVideoHostsNoShowTriggerDto
			| In_OnRejectedTriggerDto
			| In_OnRequestedTriggerDto
			| In_OnPaidTriggerDto
			| In_OnPaymentInitiatedTriggerDto
			| In_OnNoShowUpdateTriggerDto;
		steps?: Array<
			| In_UpdateEmailAddressWorkflowStepDto_2026_09_22
			| In_UpdateEmailAttendeeWorkflowStepDto_2026_09_22
			| In_UpdateEmailHostWorkflowStepDto_2026_09_22
			| In_UpdatePhoneAttendeeWorkflowStepDto_2026_09_22
			| In_UpdatePhoneWhatsAppNumberWorkflowStepDto_2026_09_22
			| In_UpdateWhatsAppAttendeePhoneWorkflowStepDto_2026_09_22
			| In_UpdatePhoneNumberWorkflowStepDto_2026_09_22
			| In_UpdatePathsWorkflowStepDto_2026_09_22
			| In_UpdateFilterWorkflowStepDto_2026_09_22
			| In_UpdateDelayWorkflowStepDto_2026_09_22
			| In_UpdateLeadEnrichmentWorkflowStepDto_2026_09_22
			| In_UpdateWebhookWorkflowStepDto_2026_09_22
		>;
	};
};
export type CalOperationOutputs = {
	'allowlists.get': Out_GetAllowlistOutput;
	'allowlists.list': Out_GetAllowlistsOutput;
	'bookingAttendees.add': Out_AddAttendeeOutput_2024_08_13;
	'bookingAttendees.get': Out_GetBookingAttendeeOutput_2024_08_13;
	'bookingAttendees.list': Out_GetBookingAttendeesOutput_2024_08_13;
	'bookingEmailVerification.checkRequired': Record<string, unknown>;
	'bookingEmailVerification.sendCode': Out_SendVerificationEmailOutput;
	'bookingEmailVerification.verifyCode': Out_VerifyEmailCodeOutput;
	'bookings.addGuests': Out_AddGuestsOutput_2024_08_13;
	'bookings.cancel': Out_CancelBookingOutput_2024_08_13;
	'bookings.confirm': Out_GetBookingOutput_2024_08_13;
	'bookings.confirmSeats': Out_ConfirmBookingSeatsOutput_2024_08_13;
	'bookings.create': Out_CreateBookingOutput_2024_08_13;
	'bookings.decline': Out_GetBookingOutput_2024_08_13;
	'bookings.declineSeats': Out_DeclineBookingSeatsOutput_2024_08_13;
	'bookings.get': Out_GetBookingOutput_2024_08_13;
	'bookings.getBySeat': Out_GetBookingOutput_2024_08_13;
	'bookings.getCalendarLinks': Out_CalendarLinksOutput_2024_08_13;
	'bookings.getRoutingTrace': Out_GetBookingRoutingTraceOutput_2024_08_13;
	'bookings.list': {
		status?: 'success' | 'error' | null;
		data?: Array<
			| Out_BookingOutput_2024_08_13
			| Out_RecurringBookingOutput_2024_08_13
			| Out_GetSeatedBookingOutput_2024_08_13
			| Out_GetRecurringSeatedBookingOutput_2024_08_13
			| null
		> | null;
		pagination?:
			| ({
					nextCursor?: string | null;
					hasMore?: boolean | null;
					totalItems?: number | null;
					remainingItems?: number | null;
					returnedItems?: number | null;
					itemsPerPage?: number | null;
					currentPage?: number | null;
					totalPages?: number | null;
					hasNextPage?: boolean | null;
					hasPreviousPage?: boolean | null;
			  } & Record<string, unknown>)
			| null;
	} & Record<string, unknown>;
	'bookings.listConferencingSessions': Out_GetBookingVideoSessionsOutput;
	'bookings.listRecordings': Out_GetBookingRecordingsOutput;
	'bookings.listReferences': Out_BookingReferencesOutput_2024_08_13;
	'bookings.listTranscripts': Out_GetBookingTranscriptsOutput;
	'bookings.markAbsent': Out_MarkAbsentBookingOutput_2024_08_13;
	'bookings.reassign': Out_ReassignBookingOutput_2026_02_25;
	'bookings.reassignToHost': Out_ReassignBookingOutput_2024_08_13;
	'bookings.requestReschedule': Out_RequestRescheduleOutput_2024_08_13;
	'bookings.reschedule': Out_RescheduleBookingOutput_2024_08_13;
	'bookings.updateLocation': Out_UpdateBookingLocationOutput_2024_08_13;
	'calendarEvents.get': Out_GetUnifiedCalendarEventOutput;
	'calendarEvents.update': Out_GetUnifiedCalendarEventOutput;
	'calendars.checkConnection': Record<string, unknown>;
	'calendars.checkIcsFeed': Record<string, unknown>;
	'calendars.disconnect': Out_DeletedCalendarCredentialsOutputResponseDto;
	'calendars.getConnectUrl': Record<string, unknown>;
	'calendars.list': Out_ConnectedCalendarsOutput;
	'calendars.listBusyTimes': Out_GetBusyTimesOutput;
	'calendars.saveCredentials': Record<string, unknown> | null | undefined;
	'calendars.saveIcsFeed': Out_CreateIcsFeedOutputResponseDto;
	'conferencing.connect': Out_ConferencingAppOutputResponseDto;
	'conferencing.disconnect': Out_DisconnectConferencingAppOutputResponseDto;
	'conferencing.getAuthUrl': Out_GetConferencingAppsOauthUrlResponseDto;
	'conferencing.getDefault': Out_GetDefaultConferencingAppOutputResponseDto;
	'conferencing.list': Out_ConferencingAppsOutputResponseDto;
	'conferencing.setDefault': Out_SetDefaultConferencingAppOutputResponseDto;
	'contacts.addTag': Out_ContactTagChangeOutputResponseDto;
	'contacts.create': Out_CreateContactOutputResponseDto;
	'contacts.createTag': Out_CreateContactTagOutputResponseDto;
	'contacts.delete': Out_RemoveContactOutputResponseDto;
	'contacts.dismissSuggestion': Out_DismissContactSuggestionOutputResponseDto;
	'contacts.getNote': Out_GetContactNoteOutputResponseDto;
	'contacts.list': Out_ListContactsOutputResponseDto;
	'contacts.listMeetings': Out_GetContactHistoryOutputResponseDto;
	'contacts.listSuggestions': Out_ListContactSuggestionsOutputResponseDto;
	'contacts.listTags': Out_ListContactTagsOutputResponseDto;
	'contacts.removeTag': Out_ContactTagChangeOutputResponseDto;
	'contacts.update': Out_UpdateContactOutputResponseDto;
	'credits.charge': {
		status?: 'success' | 'error' | null;
		data?:
			| ({
					charged?: boolean | null;
					duplicate?: boolean | null;
			  } & Record<string, unknown>)
			| null;
	} & Record<string, unknown>;
	'credits.getAvailable': {
		status?: 'success' | 'error' | null;
		data?:
			| ({
					hasCredits?: boolean | null;
					balance?:
						| ({
								monthlyRemaining?: number | null;
								additional?: number | null;
						  } & Record<string, unknown>)
						| null;
			  } & Record<string, unknown>)
			| null;
	} & Record<string, unknown>;
	'destinationCalendars.update': Out_DestinationCalendarsOutputResponseDto;
	'discover.bookBusiness': Out_CreateDiscoverBookingJobOutputResponseDto;
	'discover.callBusiness': Out_CallDiscoverBusinessOutputResponseDto;
	'discover.getListings': Out_GetDiscoverListingsOutputResponseDto;
	'discover.listFavorites': Out_ListDiscoverFavoritesOutputResponseDto;
	'discover.requestService': Out_RecordDiscoverServiceRequestOutputResponseDto;
	'discover.search': Out_SearchDiscoverListingsOutputResponseDto;
	'eventTypePrivateLinks.create': Out_CreatePrivateLinkOutput;
	'eventTypePrivateLinks.delete': Out_DeletePrivateLinkOutput;
	'eventTypePrivateLinks.list': Out_GetPrivateLinksOutput;
	'eventTypePrivateLinks.update': Out_UpdatePrivateLinkOutput;
	'eventTypeSequences.book': Out_SequenceBookingResponseOutput;
	'eventTypeSequences.get': Out_PublicEventTypeSequenceResponseOutput;
	'eventTypeSequences.listSlots': Out_GetSequenceSlotsResponseOutput;
	'eventTypeWebhooks.create': Out_EventTypeWebhookOutputResponseDto;
	'eventTypeWebhooks.delete': Out_EventTypeWebhookOutputResponseDto;
	'eventTypeWebhooks.deleteAll': Out_DeleteManyWebhooksOutputResponseDto;
	'eventTypeWebhooks.get': Out_EventTypeWebhookOutputResponseDto;
	'eventTypeWebhooks.list': Out_EventTypeWebhooksOutputResponseDto;
	'eventTypeWebhooks.update': Out_EventTypeWebhookOutputResponseDto;
	'eventTypes.create': Out_CreateEventTypeOutput_2026_06_12;
	'eventTypes.createBookingField': Out_BookingFieldsOutput_2026_06_12;
	'eventTypes.delete': Out_DeleteEventTypeOutput_2024_06_14;
	'eventTypes.deleteBookingField': Out_BookingFieldsOutput_2026_06_12;
	'eventTypes.get': Out_GetEventTypeOutput_2026_06_12;
	'eventTypes.getCalendarInvites': Out_EventTypeCalendarInvitesOutput;
	'eventTypes.getCrmSyncErrors': Out_GetCrmSyncErrorsOutput_2024_06_14;
	'eventTypes.getHistory': Out_GetEventTypeHistoryOutput_2024_06_14;
	'eventTypes.getSchedulingConfig': Out_GetSchedulingConfigOutput;
	'eventTypes.list': Out_GetEventTypesOutput_2026_06_12;
	'eventTypes.listBookingFields': Out_BookingFieldsOutput_2026_06_12;
	'eventTypes.replaceBookingFields': Out_BookingFieldsOutput_2026_06_12;
	'eventTypes.update': Out_UpdateEventTypeOutput_2026_06_12;
	'eventTypes.updateBookingFields': Out_BookingFieldsOutput_2026_06_12;
	'eventTypes.updateCalendarInvites': Out_EventTypeCalendarInvitesOutput;
	'events.approveAllRegistrations': Out_ApproveAllOutcomeOutputResponseDto;
	'events.approveRegistration': Out_RegistrationDecisionOutcomeOutputResponseDto;
	'events.cancel': Out_EventOutputResponseDto;
	'events.cancelMessage': Out_CancelMessageOutputResponseDto;
	'events.checkIn': Out_CheckInOutcomeOutputResponseDto;
	'events.checkInByToken': Out_CheckInOutcomeOutputResponseDto;
	'events.countRegistrations': Out_RegistrationCountsOutputResponseDto;
	'events.create': Out_EventOutputResponseDto;
	'events.createLocation': Out_EventLocationOutputResponseDto;
	'events.declineRegistration': Out_RegistrationDecisionOutcomeOutputResponseDto;
	'events.delete': Out_DeleteEventOutputResponseDto;
	'events.deleteCoverImage': Out_DeleteEventCoverImageOutputResponseDto;
	'events.deleteLocation': Out_EventLocationsOutputResponseDto;
	'events.get': Out_EventOutputResponseDto;
	'events.getCoordinates': Out_EventCoordinatesOutputResponseDto;
	'events.invite': Out_InviteGuestsOutputResponseDto;
	'events.inviteCoHost': Out_InviteCoHostOutputResponseDto;
	'events.list': Out_EventsCursorOutputResponseDto;
	'events.listCoHosts': Out_CoHostsOutputResponseDto;
	'events.listHostCandidates': Out_HostCandidatesOutputResponseDto;
	'events.listLocations': Out_EventLocationsOutputResponseDto;
	'events.listMessages': Out_MessagesOutputResponseDto;
	'events.listRegistrations': Out_EventBookingsOutputResponseDto;
	'events.publish': Out_EventOutputResponseDto;
	'events.removeCoHost': Out_CoHostsActionOutputResponseDto;
	'events.reorderCoHosts': Out_CoHostsActionOutputResponseDto;
	'events.sendMessage': Out_SendMessageOutputResponseDto;
	'events.undoCheckIn': Out_UndoCheckInOutcomeOutputResponseDto;
	'events.update': Out_EventOutputResponseDto;
	'events.updateCoordinates': Out_UpdateEventCoordinatesOutputResponseDto;
	'events.updateLocation': Out_EventLocationOutputResponseDto;
	'events.uploadCoverImage': Out_EventCoverImageOutputResponseDto;
	'events.uploadPersonAvatar': Out_EventPersonAvatarOutputResponseDto;
	'feedback.report': Out_ReportFeedbackOutput;
	'insights.getAverageBookingDuration': Out_GetBookingAverageDurationOutput;
	'insights.getBookingKpis': Out_GetBookingKpiStatsOutput;
	'insights.getBookingLimitUsage': Out_GetBookingLimitsUsageOutput;
	'insights.getBookingTrends': Out_GetBookingEventTrendsOutput;
	'insights.getRoutingTrends': Out_GetInsightsRoutingRoutedToPerPeriodOutput;
	'insights.listBookingMembers': Out_GetBookingMemberStatsOutput;
	'insights.listFailedBookingsByField': Out_GetInsightsRoutingFailedBookingsByFieldOutput;
	'insights.listFormFieldOptions': Out_GetInsightsRoutingFormFieldOptionsOutput;
	'insights.listFormResponseHeaders': Out_GetInsightsRoutingFormHeadersOutput;
	'insights.listFormResponses': Out_GetInsightsRoutingFormResponsesOutput;
	'insights.listFormsByStatus': Out_GetInsightsRoutingFormsByStatusOutput;
	'links.delete': Out_DeleteLinkOutput;
	'links.get': Out_GetLinkOutput;
	'me.clearBookingLimits': Record<string, unknown> | null | undefined;
	'me.get': Out_GetMeOutput;
	'me.getBookingLimits': Out_GetBookingLimitsOutput;
	'me.getOnboarding': Out_OnboardingOutput;
	'me.update': Out_UpdateMeOutput;
	'me.updateBookingLimits': Out_UpdateBookingLimitsOutput;
	'me.updateOnboarding': Out_OnboardingOutput;
	'notifications.disconnectIMessage': Out_RemoveImessageSubscriptionResponseDto;
	'notifications.disconnectSlack': Out_RemoveSlackSubscriptionResponseDto;
	'notifications.disconnectTelegram': Out_RemoveTelegramSubscriptionResponseDto;
	'notifications.getIMessageConnectLink': Out_ChatPushLinkIntentResponseDto;
	'notifications.getSlackConnectLink': Out_ChatPushLinkIntentResponseDto;
	'notifications.getTelegramConnectLink': Out_ChatPushLinkIntentResponseDto;
	'notifications.listAgentChannels': Out_AgentChannelsResponseDto;
	'notifications.subscribeAppPush': Out_AppPushSubscriptionResponseDto;
	'notifications.unsubscribeAppPush': Out_RemoveAppPushSubscriptionResponseDto;
	'notifications.updateAgentChannel': Out_AgentChannelsResponseDto;
	'orgAttributeOptions.assign': Out_AssignOptionUserOutput;
	'orgAttributeOptions.create': Out_CreateAttributeOptionOutput;
	'orgAttributeOptions.delete': Out_DeleteAttributeOptionOutput;
	'orgAttributeOptions.list': Out_GetAllAttributeOptionOutput;
	'orgAttributeOptions.listAssigned': Out_GetAllAttributeAssignedOptionOutput;
	'orgAttributeOptions.listAssignedBySlug': Out_GetAllAttributeAssignedOptionOutput;
	'orgAttributeOptions.listAssignmentHistory': Out_GetAttributeAssignmentHistoryOutput;
	'orgAttributeOptions.listForUser': Out_GetOptionUserOutput;
	'orgAttributeOptions.unassign': Out_UnassignOptionUserOutput;
	'orgAttributeOptions.update': Out_UpdateAttributeOptionOutput;
	'orgAttributeOptions.updateAssignment': Out_UpdateOptionUserOutput;
	'orgAttributeSyncHistory.list': Out_GetAttributeSyncHistoryOutput;
	'orgAttributeSyncHistory.listForUser': Out_GetAttributeSyncHistoryOutput;
	'orgAttributes.create': Out_CreateOrganizationAttributesOutput;
	'orgAttributes.delete': Out_DeleteOrganizationAttributesOutput;
	'orgAttributes.get': Out_GetSingleAttributeOutput;
	'orgAttributes.list': Out_GetOrganizationAttributesOutput;
	'orgAttributes.update': Out_UpdateOrganizationAttributesOutput;
	'orgBookings.block': Out_BlockOrgBookingOutput;
	'orgBookings.list': Out_GetBookingsOutput_2026_05_01;
	'orgBookings.report': Out_ReportOrgBookingOutput;
	'orgCalendarInvites.get': Out_OrganizationCalendarInvitesOutput;
	'orgCalendarInvites.update': Out_OrganizationCalendarInvitesOutput;
	'orgConferencing.disconnect': Out_DisconnectConferencingAppOutputResponseDto;
	'orgConferencing.getAuthUrl': Out_GetConferencingAppsOauthUrlResponseDto;
	'orgConferencing.list': Out_ConferencingAppsOutputResponseDto;
	'orgDelegationCredentials.create': Out_CreateDelegationCredentialOutput;
	'orgDelegationCredentials.delete': Out_DeleteDelegationCredentialOutput;
	'orgDelegationCredentials.get': Out_GetDelegationCredentialOutput;
	'orgDelegationCredentials.list': Out_GetDelegationCredentialsOutput;
	'orgDelegationCredentials.resetRotation': Out_ResetDelegationCredentialRotationOutput;
	'orgDelegationCredentials.update': Out_UpdateDelegationCredentialOutput;
	'orgDelegationCredentials.verify': Out_VerifyDelegationCredentialOutput;
	'orgMemberships.create': Out_CreateOrgMembershipOutput;
	'orgMemberships.delete': Out_DeleteOrgMembership;
	'orgMemberships.get': Out_GetOrgMembership;
	'orgMemberships.list': Out_GetAllOrgMemberships;
	'orgMemberships.update': Out_UpdateOrgMembership;
	'orgRolePermissions.add': Out_GetOrgRolePermissionsOutput;
	'orgRolePermissions.list': Out_GetOrgRolePermissionsOutput;
	'orgRolePermissions.remove': Record<string, unknown> | null | undefined;
	'orgRolePermissions.removeMany': Record<string, unknown> | null | undefined;
	'orgRolePermissions.replace': Out_GetOrgRolePermissionsOutput;
	'orgRoles.create': Out_CreateOrgRoleOutput;
	'orgRoles.delete': Out_DeleteOrgRoleOutput;
	'orgRoles.get': Out_GetOrgRoleOutput;
	'orgRoles.list': Out_GetAllOrgRolesOutput;
	'orgRoles.update': Out_UpdateOrgRoleOutput;
	'orgRoutingFormResponses.createAndListSlots': Out_CreateRoutingFormResponseOutput;
	'orgRoutingFormResponses.list': Out_GetRoutingFormResponsesOutput;
	'orgRoutingFormResponses.update': Out_UpdateRoutingFormResponseOutput;
	'orgRoutingForms.list': Out_GetRoutingFormsOutput;
	'orgSchedules.list': Out_GetSchedulesOutput_2024_06_11;
	'orgSecondaryDomains.create': Out_OrganizationSecondaryDomainResponseOutput;
	'orgSecondaryDomains.delete': Out_OrganizationSecondaryDomainResponseOutput;
	'orgSecondaryDomains.get': Out_OrganizationSecondaryDomainResponseOutput;
	'orgSecondaryDomains.list': Out_OrganizationSecondaryDomainsResponseOutput;
	'orgSecondaryDomains.verify': Out_OrganizationSecondaryDomainResponseOutput;
	'orgTeamBookings.list': Out_GetBookingsOutput_2024_08_13;
	'orgTeamBookings.listReferences': Out_BookingReferencesOutput_2024_08_13;
	'orgTeamConferencing.connect': Out_ConferencingAppOutputResponseDto;
	'orgTeamConferencing.disconnect': Out_DisconnectConferencingAppOutputResponseDto;
	'orgTeamConferencing.getAuthUrl': Out_GetConferencingAppsOauthUrlResponseDto;
	'orgTeamConferencing.getDefault': Out_GetDefaultConferencingAppOutputResponseDto;
	'orgTeamConferencing.list': Out_ConferencingAppsOutputResponseDto;
	'orgTeamConferencing.setDefault': Out_SetDefaultConferencingAppOutputResponseDto;
	'orgTeamEventTypePrivateLinks.create': Out_CreatePrivateLinkOutput;
	'orgTeamEventTypePrivateLinks.delete': Out_DeletePrivateLinkOutput;
	'orgTeamEventTypePrivateLinks.list': Out_GetPrivateLinksOutput;
	'orgTeamEventTypePrivateLinks.update': Out_UpdatePrivateLinkOutput;
	'orgTeamEventTypeSequences.create': Out_EventTypeSequenceResponseOutput;
	'orgTeamEventTypeSequences.delete':
		| Record<string, unknown>
		| null
		| undefined;
	'orgTeamEventTypeSequences.get': Out_EventTypeSequenceResponseOutput;
	'orgTeamEventTypeSequences.list': Out_EventTypeSequencesOutput;
	'orgTeamEventTypeSequences.update': Out_EventTypeSequenceResponseOutput;
	'orgTeamEventTypes.create': Out_CreateTeamEventTypeOutput_2026_06_12;
	'orgTeamEventTypes.createBookingField': Out_BookingFieldsOutput_2026_06_12;
	'orgTeamEventTypes.createPhoneCall': Out_CreatePhoneCallOutput;
	'orgTeamEventTypes.delete': Out_DeleteTeamEventTypeOutput;
	'orgTeamEventTypes.deleteBookingField': Out_BookingFieldsOutput_2026_06_12;
	'orgTeamEventTypes.duplicate': Out_DuplicateTeamEventTypeOutput;
	'orgTeamEventTypes.get': Out_GetTeamEventTypeOutput_2026_06_12;
	'orgTeamEventTypes.getCalendarInvites': Out_EventTypeCalendarInvitesOutput;
	'orgTeamEventTypes.list': Out_GetTeamEventTypesOutput_2026_06_12;
	'orgTeamEventTypes.listAll': Out_GetTeamEventTypesOutput_2026_06_12;
	'orgTeamEventTypes.listBookingFields': Out_BookingFieldsOutput_2026_06_12;
	'orgTeamEventTypes.replaceBookingFields': Out_BookingFieldsOutput_2026_06_12;
	'orgTeamEventTypes.update': Out_UpdateTeamEventTypeOutput_2026_06_12;
	'orgTeamEventTypes.updateBookingFields': Out_BookingFieldsOutput_2026_06_12;
	'orgTeamEventTypes.updateCalendarInvites': Out_EventTypeCalendarInvitesOutput;
	'orgTeamMemberships.create': Out_OrgTeamMembershipOutputResponseDto;
	'orgTeamMemberships.delete': Out_OrgTeamMembershipOutputResponseDto;
	'orgTeamMemberships.get': Out_OrgTeamMembershipOutputResponseDto;
	'orgTeamMemberships.list': Out_OrgTeamMembershipsOutputResponseDto;
	'orgTeamMemberships.update': Out_OrgTeamMembershipOutputResponseDto;
	'orgTeamRolePermissions.add': Out_GetTeamRolePermissionsOutput;
	'orgTeamRolePermissions.list': Out_GetTeamRolePermissionsOutput;
	'orgTeamRolePermissions.remove': Record<string, unknown> | null | undefined;
	'orgTeamRolePermissions.removeMany':
		| Record<string, unknown>
		| null
		| undefined;
	'orgTeamRolePermissions.replace': Out_GetTeamRolePermissionsOutput;
	'orgTeamRoles.create': Out_CreateTeamRoleOutput;
	'orgTeamRoles.delete': Out_DeleteTeamRoleOutput;
	'orgTeamRoles.get': Out_GetTeamRoleOutput;
	'orgTeamRoles.list': Out_GetAllTeamRolesOutput;
	'orgTeamRoles.update': Out_UpdateTeamRoleOutput;
	'orgTeamRoutingFormResponses.createAndListSlots': Out_CreateRoutingFormResponseOutput;
	'orgTeamRoutingFormResponses.list': Out_GetRoutingFormResponsesOutput;
	'orgTeamRoutingFormResponses.update': Out_UpdateRoutingFormResponseOutput;
	'orgTeamRoutingForms.create': Out_GetTeamRoutingFormOutput;
	'orgTeamRoutingForms.get': Out_GetTeamRoutingFormOutput;
	'orgTeamRoutingForms.getHistory': Out_GetTeamRoutingFormHistoryOutput;
	'orgTeamRoutingForms.list': Out_GetRoutingFormsOutput;
	'orgTeamRoutingForms.updateFields': Out_EditTeamRoutingFormFieldsOutput;
	'orgTeamRoutingForms.updateRoutes': Out_EditTeamRoutingFormRoutesOutput;
	'orgTeamSchedules.list': Out_GetSchedulesOutput_2024_06_11;
	'orgTeamStripe.checkConnection': Out_StripCredentialsCheckOutputResponseDto;
	'orgTeamStripe.getConnectUrl': Out_StripConnectOutputResponseDto;
	'orgTeamUserSchedules.list': Out_GetSchedulesOutput_2024_06_11;
	'orgTeamVerifiedResources.getEmail': Out_TeamVerifiedEmailOutput;
	'orgTeamVerifiedResources.getPhone': Out_TeamVerifiedPhoneOutput;
	'orgTeamVerifiedResources.listEmails': Out_TeamVerifiedEmailsOutput;
	'orgTeamVerifiedResources.listPhones': Out_TeamVerifiedPhonesOutput;
	'orgTeamVerifiedResources.requestEmailCode': Out_RequestEmailVerificationOutput;
	'orgTeamVerifiedResources.requestPhoneCode': Out_RequestPhoneVerificationOutput;
	'orgTeamVerifiedResources.verifyEmail': Out_TeamVerifiedEmailOutput;
	'orgTeamVerifiedResources.verifyPhone': Out_TeamVerifiedPhoneOutput;
	'orgTeamWorkflows.create': Out_GetEventTypeWorkflowOutput_2026_09_22;
	'orgTeamWorkflows.createForRoutingForms': Out_GetRoutingFormWorkflowOutput;
	'orgTeamWorkflows.delete': Record<string, unknown> | null | undefined;
	'orgTeamWorkflows.deleteForRoutingForms':
		| Record<string, unknown>
		| null
		| undefined;
	'orgTeamWorkflows.get': Out_GetEventTypeWorkflowOutput_2026_09_22;
	'orgTeamWorkflows.getConditionFields': Out_WorkflowConditionFieldsOutput;
	'orgTeamWorkflows.getForRoutingForms': Out_GetRoutingFormWorkflowOutput;
	'orgTeamWorkflows.list': Out_GetEventTypeWorkflowsOutput_2026_09_22;
	'orgTeamWorkflows.listForRoutingForms': Out_GetRoutingFormWorkflowsOutput;
	'orgTeamWorkflows.update': Out_GetEventTypeWorkflowOutput_2026_09_22;
	'orgTeamWorkflows.updateForRoutingForms': Out_GetRoutingFormWorkflowOutput;
	'orgTeams.create': Out_OrgTeamOutputResponseDto;
	'orgTeams.createInviteLink': Out_CreateInviteOutputDto;
	'orgTeams.delete': Out_OrgTeamOutputResponseDto;
	'orgTeams.get': Out_OrgTeamOutputResponseDto;
	'orgTeams.list': Out_OrgTeamsOutputResponseDto;
	'orgTeams.listMine': Out_OrgMeTeamsOutputResponseDto;
	'orgTeams.update': Out_OrgTeamOutputResponseDto;
	'orgUserBookings.list': {
		status?: 'success' | 'error' | null;
		data?: Array<Out_BookingOutput_2024_08_13 | null> | null;
	} & Record<string, unknown>;
	'orgUserConferencing.list': Out_ConferencingAppsWithDefaultOutputResponseDto;
	'orgUserConferencing.setDefault': Out_SetDefaultConferencingAppOutputResponseDto;
	'orgUserOutOfOffice.create': Out_UserOooOutputResponseDto;
	'orgUserOutOfOffice.delete': Out_UserOooOutputResponseDto;
	'orgUserOutOfOffice.list': Out_UserOoosOutputResponseDto;
	'orgUserOutOfOffice.listAll': Out_UserOoosOutputResponseDto;
	'orgUserOutOfOffice.update': Out_UserOooOutputResponseDto;
	'orgUserSchedules.create': Out_CreateScheduleOutput_2024_06_11;
	'orgUserSchedules.delete': Out_DeleteScheduleOutput_2024_06_11;
	'orgUserSchedules.get': Out_GetScheduleOutput_2024_06_11;
	'orgUserSchedules.list': Out_GetSchedulesOutput_2024_06_11;
	'orgUserSchedules.update': Out_UpdateScheduleOutput_2024_06_11;
	'orgUsers.create': Out_CreateOrganizationUserOutput;
	'orgUsers.delete': Out_GetOrganizationUserOutput;
	'orgUsers.list': Out_GetOrganizationUsersResponseDTO;
	'orgUsers.update': Out_GetOrganizationUserOutput;
	'orgWebhooks.create': Out_TeamWebhookOutputResponseDto;
	'orgWebhooks.delete': Out_TeamWebhookOutputResponseDto;
	'orgWebhooks.get': Out_TeamWebhookOutputResponseDto;
	'orgWebhooks.list': Out_TeamWebhooksOutputResponseDto;
	'orgWebhooks.update': Out_TeamWebhookOutputResponseDto;
	'outOfOffice.create': Out_UserOooOutputResponseDto;
	'outOfOffice.delete': Out_UserOooOutputResponseDto;
	'outOfOffice.list': Out_UserOoosOutputResponseDto;
	'outOfOffice.update': Out_UserOooOutputResponseDto;
	'routingForms.calculateSlots': Out_ResponseSlotsOutput;
	'schedules.create': Out_CreateScheduleOutput_2024_06_11;
	'schedules.delete': Out_DeleteScheduleOutput_2024_06_11;
	'schedules.get': Out_GetScheduleOutput_2024_06_11;
	'schedules.getDefault': Out_GetDefaultScheduleOutput_2024_06_11;
	'schedules.list': Out_GetSchedulesOutput_2024_06_11;
	'schedules.update': Out_UpdateScheduleOutput_2024_06_11;
	'selectedCalendars.create': Out_SelectedCalendarOutputResponseDto;
	'selectedCalendars.delete': Out_SelectedCalendarOutputResponseDto;
	'slots.deleteReservation': Record<string, unknown>;
	'slots.getReservation': Out_GetReservedSlotOutput_2024_09_04;
	'slots.list': {
		status?: 'success' | 'error' | null;
		data?: Record<
			string,
			Array<
				| ({
						start?: string | null;
						end?: string | null;
						attendeesCount?: number | null;
						bookingUid?: string | null;
				  } & Record<string, unknown>)
				| null
			>
		> | null;
	} & Record<string, unknown>;
	'slots.reserve': Out_ReserveSlotOutputResponse_2024_09_04;
	'slots.updateReservation': Out_ReserveSlotOutputResponse_2024_09_04;
	'stripe.checkConnection': Out_StripCredentialsCheckOutputResponseDto;
	'stripe.getConnectUrl': Out_StripConnectOutputResponseDto;
	'teamBookingLimitPools.create': Out_BookingLimitPoolResponseOutput;
	'teamBookingLimitPools.delete': Record<string, unknown> | null | undefined;
	'teamBookingLimitPools.list': Out_BookingLimitPoolsOutput;
	'teamBookingLimitPools.listHosts': Out_BookingLimitPoolHostsOutput;
	'teamBookingLimitPools.removeHost':
		| Record<string, unknown>
		| null
		| undefined;
	'teamBookingLimitPools.replaceHost': Out_BookingLimitPoolHostResponseOutput;
	'teamBookingLimitPools.update': Out_BookingLimitPoolResponseOutput;
	'teamBookingLimitPools.updateHost': Out_BookingLimitPoolHostResponseOutput;
	'teamBookings.list': Out_GetBookingsOutput_2024_08_13;
	'teamEventTypeWebhooks.create': Out_EventTypeWebhookOutputResponseDto;
	'teamEventTypeWebhooks.delete': Out_EventTypeWebhookOutputResponseDto;
	'teamEventTypeWebhooks.deleteAll': Out_DeleteManyWebhooksOutputResponseDto;
	'teamEventTypeWebhooks.get': Out_EventTypeWebhookOutputResponseDto;
	'teamEventTypeWebhooks.list': Out_EventTypeWebhooksOutputResponseDto;
	'teamEventTypeWebhooks.update': Out_EventTypeWebhookOutputResponseDto;
	'teamEventTypes.create': Out_CreateTeamEventTypeOutput_2026_06_12;
	'teamEventTypes.createBookingField': Out_BookingFieldsOutput_2026_06_12;
	'teamEventTypes.createPhoneCall': Out_CreatePhoneCallOutput;
	'teamEventTypes.delete': Out_DeleteTeamEventTypeOutput;
	'teamEventTypes.deleteBookingField': Out_BookingFieldsOutput_2026_06_12;
	'teamEventTypes.get': Out_GetTeamEventTypeOutput_2026_06_12;
	'teamEventTypes.getCalendarInvites': Out_EventTypeCalendarInvitesOutput;
	'teamEventTypes.list': Out_GetTeamEventTypesOutput_2026_06_12;
	'teamEventTypes.listBookingFields': Out_BookingFieldsOutput_2026_06_12;
	'teamEventTypes.replaceBookingFields': Out_BookingFieldsOutput_2026_06_12;
	'teamEventTypes.update': Out_UpdateTeamEventTypeOutput_2026_06_12;
	'teamEventTypes.updateBookingFields': Out_BookingFieldsOutput_2026_06_12;
	'teamEventTypes.updateCalendarInvites': Out_EventTypeCalendarInvitesOutput;
	'teamEvents.create': Out_EventOutputResponseDto;
	'teamEvents.list': Out_EventsCursorOutputResponseDto;
	'teamMemberships.create': Out_CreateTeamMembershipOutput;
	'teamMemberships.delete': Out_DeleteTeamMembershipOutput;
	'teamMemberships.get': Out_GetTeamMembershipOutput;
	'teamMemberships.list': Out_GetTeamMembershipsOutput;
	'teamMemberships.update': Out_UpdateTeamMembershipOutput;
	'teamRoutingFormResponses.createAndListSlots': Out_CreateRoutingFormResponseOutput;
	'teamSchedules.list': Out_GetSchedulesOutput_2024_06_11;
	'teamUserOutOfOffice.create': Out_UserOooOutputResponseDto;
	'teamUserOutOfOffice.delete': Out_UserOooOutputResponseDto;
	'teamUserOutOfOffice.list': Out_UserOoosOutputResponseDto;
	'teamUserOutOfOffice.update': Out_UserOooOutputResponseDto;
	'teamVerifiedResources.getEmail': Out_TeamVerifiedEmailOutput;
	'teamVerifiedResources.getPhone': Out_TeamVerifiedPhoneOutput;
	'teamVerifiedResources.listEmails': Out_TeamVerifiedEmailsOutput;
	'teamVerifiedResources.listPhones': Out_TeamVerifiedPhonesOutput;
	'teamVerifiedResources.requestEmailCode': Out_RequestEmailVerificationOutput;
	'teamVerifiedResources.requestPhoneCode': Out_RequestPhoneVerificationOutput;
	'teamVerifiedResources.verifyEmail': Out_TeamVerifiedEmailOutput;
	'teamVerifiedResources.verifyPhone': Out_TeamVerifiedPhoneOutput;
	'teams.createInviteLink': Out_CreateInviteOutputDto;
	'teams.delete': Out_OrgTeamOutputResponseDto;
	'teams.get': Out_GetTeamOutput;
	'teams.list': Out_GetTeamsOutput;
	'teams.update': Out_UpdateTeamOutput;
	'timezones.list': Out_GetTimezonesOutput;
	'verifiedResources.getEmail': Out_UserVerifiedEmailOutput;
	'verifiedResources.getPhone': Out_UserVerifiedPhoneOutput;
	'verifiedResources.listEmails': Out_UserVerifiedEmailsOutput;
	'verifiedResources.listPhones': Out_UserVerifiedPhonesOutput;
	'verifiedResources.requestEmailCode': Out_RequestEmailVerificationOutput;
	'verifiedResources.requestPhoneCode': Out_RequestPhoneVerificationOutput;
	'verifiedResources.verifyEmail': Out_UserVerifiedEmailOutput;
	'verifiedResources.verifyPhone': Out_UserVerifiedPhoneOutput;
	'webhooks.create': Out_UserWebhookOutputResponseDto;
	'webhooks.delete': Out_UserWebhookOutputResponseDto;
	'webhooks.get': Out_UserWebhookOutputResponseDto;
	'webhooks.list': Out_UserWebhooksOutputResponseDto;
	'webhooks.update': Out_UserWebhookOutputResponseDto;
	'workflows.create': Out_GetEventTypeWorkflowOutput_2026_09_22;
	'workflows.delete': Record<string, unknown> | null | undefined;
	'workflows.get': Out_GetEventTypeWorkflowOutput_2026_09_22;
	'workflows.getConditionFields': Out_WorkflowConditionFieldsOutput;
	'workflows.list': Out_GetEventTypeWorkflowsOutput_2026_09_22;
	'workflows.update': Out_GetEventTypeWorkflowOutput_2026_09_22;
};
export type CalOperationId = keyof CalOperationInputs;
