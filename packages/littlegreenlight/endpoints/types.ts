import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash, "..", or either of them encoded. */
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

const day = z.iso.date({ error: 'Give a day such as 2026-12-01' });
/** Numbers are taken as text too, as in the examples of the reference. */
const amount = z.union([z.number(), z.string().regex(/^-?\d+(\.\d+)?$/)], {
	error: 'Give a number such as 100 or 99.5',
});
const whole = z.union([z.number().int(), z.string().regex(/^-?\d+$/)], {
	error: 'Give a whole number',
});
const rsvp = z.union([z.literal([1, 2, 3, 4]), z.enum(['1', '2', '3', '4'])]);
const monthDay = z
	.string()
	.regex(
		/^(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/,
		'Give month and day, such as 06-01',
	);
const moment = z.union([z.iso.date(), z.iso.datetime({ offset: true })], {
	error:
		'Give a day such as 2026-12-01, or a time such as 2026-12-01T00:00:00Z',
});
/** Terms of a search are joined with a semicolon, so one inside a value would start another term. */
const term = z
	.string()
	.refine((value) => !value.includes(';'), 'Leave out the semicolon')
	.refine((value) => value.trim() !== '', 'Give something to look for');
const idList = z
	.string()
	.regex(/^\d+(,\d+)*$/, 'Give ids with commas between them, such as 12,15');
const picked = z
	.string()
	.regex(
		/^(in|ni)\|\d+(,\d+)*$/,
		'Give in|1,7 for any of these, or ni|1,7 for none of these',
	);
const pickedOrNone = z
	.string()
	.regex(
		/^((in|ni)\|\d+(,\d+)*|bl)$/,
		'Give in|1,7 for any of these, ni|1,7 for none of these, or bl for blank',
	);
const range = z
	.string()
	.regex(
		/^((gte|lte|gt|lt|eq|ne)\|-?\d+(\.\d+)?|btw\|-?\d+(\.\d+)?\|-?\d+(\.\d+)?)$/,
		'Give gte|100, lte|100, eq|100 or btw|100|1000',
	);
/** The answer to a deletion, and to a keyword that was added or taken off. */
const finished = z.looseObject({ result: z.literal('success') });

const appealRequestsCustomValueReply = z.looseObject({
	category_id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	short_code: text.nullish(),
	ordinal: count.nullish(),
	removable: flag.nullish(),
	can_change: flag.nullish(),
	can_select: flag.nullish(),
});
const appealRequestsCustomFieldReply = z.looseObject({
	id: text.nullish(),
	item_type: text.nullish(),
	name: text.nullish(),
	key: text.nullish(),
	facet_type: text.nullish(),
	ordinal: count.nullish(),
	removable: flag.nullish(),
	editable: flag.nullish(),
	values: z.array(appealRequestsCustomValueReply).nullish(),
});
const appealRequestsCustomAttrReply = z.looseObject({
	id: text.nullish(),
	classification: text.nullish(),
	name: text.nullish(),
	key: text.nullish(),
	ordinal: count.nullish(),
	value: text.nullish(),
});
const appealRequestsAppealRequestResponseReply = z.looseObject({
	id: text.nullish(),
	constituent_id: text.nullish(),
	constituent_name: text.nullish(),
	appeal_id: text.nullish(),
	name: text.nullish(),
	raised: count.nullish(),
	status: text.nullish(),
	ask_amount: count.nullish(),
	assigned_to: count.nullish(),
	custom_fields: z.array(appealRequestsCustomFieldReply).nullish(),
	custom_attrs: z.array(appealRequestsCustomAttrReply).nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const appealsAppealResponseReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	campaign_id: text.nullish(),
	campaign_name: text.nullish(),
	description: text.nullish(),
	date: text.nullish(),
	financial_goal: count.nullish(),
	projected_amount: count.nullish(),
	code: text.nullish(),
	cost: count.nullish(),
	appeal_type_id: text.nullish(),
	appeal_type_name: text.nullish(),
	is_active: flag.nullish(),
});
const attributesAttributeResponseReply = z.looseObject({
	id: text.nullish(),
	item_type: count.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	key: text.nullish(),
	min_val: count.nullish(),
	max_val: count.nullish(),
});
const campaignsCampaignResponseReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	start_date: text.nullish(),
	end_date: text.nullish(),
	financial_goal: count.nullish(),
	code: text.nullish(),
	is_active: flag.nullish(),
});
const categoriesKeywordResponseReply = z.looseObject({
	id: text.nullish(),
	category_id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	short_code: text.nullish(),
	ordinal: count.nullish(),
	removable: flag.nullish(),
	can_change: flag.nullish(),
	can_select: flag.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const categoriesCategoryReply = z.looseObject({
	id: text.nullish(),
	item_type: text.nullish(),
	name: text.nullish(),
	key: text.nullish(),
	facet_type: text.nullish(),
	ordinal: count.nullish(),
	removable: flag.nullish(),
	editable: flag.nullish(),
	display_format: text.nullish(),
	keywords: z.array(categoriesKeywordResponseReply).nullish(),
});
const classAffiliationTypesClassAffiliationTypeResponseReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	ordinal: count.nullish(),
});
const classAffiliationsClassAffiliationResponseReply = z.looseObject({
	id: text.nullish(),
	constituent_id: text.nullish(),
	class_affiliation_type_id: text.nullish(),
	year: count.nullish(),
	note: text.nullish(),
});
const constituentRelationshipsConstituentRelationshipResponseReply =
	z.looseObject({
		id: text.nullish(),
		relationship_type_id: text.nullish(),
		constituent_id: text.nullish(),
		related_constituent_id: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		auto_soft_credit: flag.nullish(),
		also_acknowledge: flag.nullish(),
		share_address: count.nullish(),
		share_phone: count.nullish(),
	});
const constituentsClassAffiliationAggregatedResponseReply = z.looseObject({
	id: text.nullish(),
	constituent_id: text.nullish(),
	class_affiliation_type_id: text.nullish(),
	year: count.nullish(),
	note: text.nullish(),
});
const constituentsConstituentRelationshipAggregatedResponseReply =
	z.looseObject({
		id: text.nullish(),
		relationship_type_id: text.nullish(),
		constituent_id: text.nullish(),
		related_constituent_id: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		auto_soft_credit: flag.nullish(),
		also_acknowledge: flag.nullish(),
		share_address: count.nullish(),
		share_phone: count.nullish(),
	});
const constituentsStreetAddressAggregatedResponseReply = z.looseObject({
	id: text.nullish(),
	street: text.nullish(),
	city: text.nullish(),
	state: text.nullish(),
	country: text.nullish(),
	postal_code: text.nullish(),
	county: text.nullish(),
	street_address_type_id: text.nullish(),
	street_type_name: text.nullish(),
	is_preferred: flag.nullish(),
	not_current: flag.nullish(),
	seasonal_from: text.nullish(),
	seasonal_to: text.nullish(),
	seasonal: flag.nullish(),
	lat: count.nullish(),
	lng: count.nullish(),
	zip5: text.nullish(),
	verified: flag.nullish(),
	verified_on: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const constituentsPhoneNumberAggregatedResponseReply = z.looseObject({
	id: text.nullish(),
	number: text.nullish(),
	phone_number_type_id: text.nullish(),
	phone_type_name: text.nullish(),
	is_preferred: flag.nullish(),
	not_current: flag.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const constituentsEmailAddressAggregatedResponseReply = z.looseObject({
	id: text.nullish(),
	address: text.nullish(),
	email_address_type_id: text.nullish(),
	email_type_name: text.nullish(),
	is_preferred: flag.nullish(),
	not_current: flag.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const constituentsWebAddressAggregatedResponseReply = z.looseObject({
	id: text.nullish(),
	url: text.nullish(),
	web_address_type_id: text.nullish(),
	web_address_type_name: text.nullish(),
	is_preferred: flag.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const constituentsKeywordResponseReply = z.looseObject({
	id: text.nullish(),
	category_id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	short_code: text.nullish(),
	ordinal: count.nullish(),
	removable: flag.nullish(),
	can_change: flag.nullish(),
	can_select: flag.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const constituentsCategoryReply = z.looseObject({
	id: text.nullish(),
	item_type: text.nullish(),
	name: text.nullish(),
	key: text.nullish(),
	facet_type: text.nullish(),
	ordinal: count.nullish(),
	removable: flag.nullish(),
	editable: flag.nullish(),
	display_format: text.nullish(),
	keywords: z.array(constituentsKeywordResponseReply).nullish(),
});
const constituentsGroupMembershipAggregatedResponseReply = z.looseObject({
	id: text.nullish(),
	constituent_id: text.nullish(),
	group_id: text.nullish(),
	group_name: text.nullish(),
	date_start: text.nullish(),
	date_end: text.nullish(),
	is_current: flag.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const constituentsMembershipAggregatedResponseReply = z.looseObject({
	id: text.nullish(),
	constituent_id: text.nullish(),
	membership_level_id: text.nullish(),
	membership_level_name: text.nullish(),
	date_start: text.nullish(),
	finish_date: text.nullish(),
	note: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const constituentsCustomAttrReply = z.looseObject({
	id: text.nullish(),
	classification: text.nullish(),
	name: text.nullish(),
	key: text.nullish(),
	ordinal: count.nullish(),
	value: text.nullish(),
});
const constituentsConstituentResponseIndexReply = z.looseObject({
	id: text.nullish(),
	external_constituent_id: text.nullish(),
	is_org: flag.nullish(),
	constituent_contact_type_id: text.nullish(),
	constituent_contact_type_name: text.nullish(),
	prefix: text.nullish(),
	first_name: text.nullish(),
	middle_name: text.nullish(),
	last_name: text.nullish(),
	suffix: text.nullish(),
	spouse_name: text.nullish(),
	org_name: text.nullish(),
	job_title: text.nullish(),
	addressee: text.nullish(),
	salutation: text.nullish(),
	sort_name: text.nullish(),
	constituent_interest_level_id: text.nullish(),
	constituent_interest_level_name: text.nullish(),
	constituent_rating_id: text.nullish(),
	constituent_rating_name: text.nullish(),
	is_deceased: flag.nullish(),
	deceased_date: text.nullish(),
	annual_report_name: text.nullish(),
	birthday: text.nullish(),
	gender: text.nullish(),
	maiden_name: text.nullish(),
	nick_name: text.nullish(),
	spouse_nick_name: text.nullish(),
	date_added: text.nullish(),
	alt_salutation: text.nullish(),
	alt_addressee: text.nullish(),
	honorary_name: text.nullish(),
	assistant_name: text.nullish(),
	marital_status_id: text.nullish(),
	marital_status_name: text.nullish(),
	is_anon: flag.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const contactReportsContactReportResponseReply = z.looseObject({
	id: text.nullish(),
	constituent_id: text.nullish(),
	name: text.nullish(),
	contact_report_type_id: text.nullish(),
	contact_report_type_name: text.nullish(),
	original_date: text.nullish(),
	text: text.nullish(),
	team_member: text.nullish(),
	team_member_email: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const emailAddressesEmailAddressResponseReply = z.looseObject({
	id: text.nullish(),
	item_id: text.nullish(),
	item_type: text.nullish(),
	address: text.nullish(),
	email_address_type_id: text.nullish(),
	email_type_name: text.nullish(),
	is_preferred: flag.nullish(),
	not_current: flag.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const eventsEventResponseReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	campaign_id: text.nullish(),
	campaign_name: text.nullish(),
	description: text.nullish(),
	date: text.nullish(),
	end_date: text.nullish(),
	financial_goal: count.nullish(),
	projected_amount: count.nullish(),
	code: text.nullish(),
	event_type_id: text.nullish(),
	event_type_name: text.nullish(),
	multi_attend: flag.nullish(),
	is_active: flag.nullish(),
});
const fundsFundResponseReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	campaign_id: text.nullish(),
	campaign_name: text.nullish(),
	description: text.nullish(),
	code: count.nullish(),
	financial_goal: count.nullish(),
	is_active: flag.nullish(),
});
const giftCategoriesGiftCategoryResponseReply = z.looseObject({
	id: text.nullish(),
	display_name: text.nullish(),
	gift_type_id: text.nullish(),
	gift_type_name: text.nullish(),
});
const giftTypesGiftTypeResponseReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	ordinal: count.nullish(),
});
const giftsCustomValueReply = z.looseObject({
	category_id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	short_code: text.nullish(),
	ordinal: count.nullish(),
	removable: flag.nullish(),
	can_change: flag.nullish(),
	can_select: flag.nullish(),
});
const giftsCustomFieldReply = z.looseObject({
	id: text.nullish(),
	item_type: text.nullish(),
	name: text.nullish(),
	key: text.nullish(),
	facet_type: text.nullish(),
	ordinal: count.nullish(),
	removable: flag.nullish(),
	editable: flag.nullish(),
	values: z.array(giftsCustomValueReply).nullish(),
});
const giftsGiftResponseReply = z.looseObject({
	id: text.nullish(),
	constituent_id: text.nullish(),
	external_id: text.nullish(),
	is_anon: flag.nullish(),
	gift_type_id: text.nullish(),
	gift_type_name: text.nullish(),
	gift_category_id: text.nullish(),
	gift_category_name: text.nullish(),
	campaign_id: text.nullish(),
	campaign_name: text.nullish(),
	fund_id: text.nullish(),
	fund_name: text.nullish(),
	appeal_id: text.nullish(),
	appeal_name: text.nullish(),
	event_id: text.nullish(),
	event_name: text.nullish(),
	received_amount: count.nullish(),
	received_date: text.nullish(),
	payment_type_id: text.nullish(),
	payment_type_name: text.nullish(),
	check_number: text.nullish(),
	deductible_amount: count.nullish(),
	in_kind_quantity: count.nullish(),
	note: text.nullish(),
	ack_template_name: text.nullish(),
	deposit_date: text.nullish(),
	deposited_amount: count.nullish(),
	parent_gift_id: text.nullish(),
	parent_external_id: text.nullish(),
	auto_sync_to_qbo: flag.nullish(),
	tribute_name: text.nullish(),
	tributee_name: text.nullish(),
	tribute_dedication: text.nullish(),
	tribute_recipient_name: text.nullish(),
	tribute_recipient_salutation: text.nullish(),
	tribute_recipient_email: text.nullish(),
	tribute_recipient_address: text.nullish(),
	tribute_recipient_notification_template: text.nullish(),
	team_member_email: text.nullish(),
	custom_fields: z.array(giftsCustomFieldReply).nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const groupMembershipsGroupMembershipResponseReply = z.looseObject({
	id: text.nullish(),
	constituent_id: text.nullish(),
	group_id: text.nullish(),
	group_name: text.nullish(),
	date_start: text.nullish(),
	date_end: text.nullish(),
	is_current: flag.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const groupsGroupResponseReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	key: text.nullish(),
	ordinal: count.nullish(),
});
const invitationsAttendanceReply = z.looseObject({
	id: text.nullish(),
	date: text.nullish(),
	notes: text.nullish(),
});
const invitationsCustomValueReply = z.looseObject({
	category_id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	short_code: text.nullish(),
	ordinal: count.nullish(),
	removable: flag.nullish(),
	can_change: flag.nullish(),
	can_select: flag.nullish(),
});
const invitationsCustomFieldReply = z.looseObject({
	id: text.nullish(),
	item_type: text.nullish(),
	name: text.nullish(),
	key: text.nullish(),
	facet_type: text.nullish(),
	ordinal: count.nullish(),
	removable: flag.nullish(),
	editable: flag.nullish(),
	values: z.array(invitationsCustomValueReply).nullish(),
});
const invitationsCustomAttrReply = z.looseObject({
	id: text.nullish(),
	classification: text.nullish(),
	name: text.nullish(),
	key: text.nullish(),
	ordinal: count.nullish(),
	value: text.nullish(),
});
const invitationsInvitationReply = z.looseObject({
	id: text.nullish(),
	constituent_id: text.nullish(),
	guest_name: text.nullish(),
	is_a_guest: flag.nullish(),
	parent_invitation_id: text.nullish(),
	parent_invitation_guest_name: text.nullish(),
	event_id: text.nullish(),
	name: text.nullish(),
	notes: text.nullish(),
	rsvp: count.nullish(),
	attended: count.nullish(),
	raised: count.nullish(),
	status: text.nullish(),
	donated: flag.nullish(),
	assigned_to: count.nullish(),
	additional_guests: count.nullish(),
	attendees: count.nullish(),
	attendee_names: text.nullish(),
	attend_count: count.nullish(),
	attendances: z.array(invitationsAttendanceReply).nullish(),
	custom_fields: z.array(invitationsCustomFieldReply).nullish(),
	custom_attrs: z.array(invitationsCustomAttrReply).nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const keywordsKeywordResponseReply = z.looseObject({
	id: text.nullish(),
	category_id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	short_code: text.nullish(),
	ordinal: count.nullish(),
	removable: flag.nullish(),
	can_change: flag.nullish(),
	can_select: flag.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const listsListResponseReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	key: text.nullish(),
	parent_list_id: text.nullish(),
	list_type_id: text.nullish(),
	list_type_name: text.nullish(),
	is_favorite: flag.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const mailingTemplatesMailingTemplateResponseReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	code: flag.nullish(),
	mailing_type_id: text.nullish(),
	mailing_type_name: text.nullish(),
	template_type: text.nullish(),
});
const membershipLevelsMembershipLevelResponseReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	ordinal: count.nullish(),
});
const membershipsMembershipResponseReply = z.looseObject({
	id: text.nullish(),
	constituent_id: text.nullish(),
	membership_level_id: text.nullish(),
	membership_level_name: text.nullish(),
	date_start: text.nullish(),
	finish_date: text.nullish(),
	note: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const notesNoteResponseReply = z.looseObject({
	id: text.nullish(),
	constituent_id: text.nullish(),
	note_type_id: text.nullish(),
	note_type_name: text.nullish(),
	text: text.nullish(),
	external_id: text.nullish(),
	original_date: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const paymentTypesPaymentTypeResponseReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	key: count.nullish(),
	ordinal: count.nullish(),
});
const phoneNumbersPhoneNumberResponseReply = z.looseObject({
	id: text.nullish(),
	item_id: text.nullish(),
	item_type: text.nullish(),
	number: text.nullish(),
	phone_number_type_id: text.nullish(),
	phone_type_name: text.nullish(),
	is_preferred: flag.nullish(),
	not_current: flag.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const relationshipTypesRelationshipTypeResponseReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	short_code: text.nullish(),
	type_code: text.nullish(),
	ordinal: count.nullish(),
	reciprocal_id: text.nullish(),
	auto_soft_credit: count.nullish(),
	is_spouse_partner: flag.nullish(),
});
const streetAddressesStreetAddressResponseReply = z.looseObject({
	id: text.nullish(),
	item_id: text.nullish(),
	item_type: text.nullish(),
	street: text.nullish(),
	city: text.nullish(),
	state: text.nullish(),
	country: text.nullish(),
	postal_code: text.nullish(),
	county: text.nullish(),
	street_address_type_id: text.nullish(),
	street_type_name: text.nullish(),
	is_preferred: flag.nullish(),
	not_current: flag.nullish(),
	seasonal_from: text.nullish(),
	seasonal_to: text.nullish(),
	seasonal: flag.nullish(),
	lat: count.nullish(),
	lng: count.nullish(),
	zip5: text.nullish(),
	verified: flag.nullish(),
	verified_on: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const teamMembersTeamMemberResponseReply = z.looseObject({
	id: text.nullish(),
	first_name: text.nullish(),
	last_name: text.nullish(),
	email: text.nullish(),
	role_id: text.nullish(),
	is_primary_contact: flag.nullish(),
	is_billing_contact: flag.nullish(),
});
const typesTypeValueReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	display_name: text.nullish(),
	code: text.nullish(),
	ordinal: count.nullish(),
});
const typesTypeReply = z.looseObject({
	name: text.nullish(),
	key: text.nullish(),
	values: z.array(typesTypeValueReply).nullish(),
});
const volunteerTimesCustomValueReply = z.looseObject({
	category_id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	short_code: text.nullish(),
	ordinal: count.nullish(),
	removable: flag.nullish(),
	can_change: flag.nullish(),
	can_select: flag.nullish(),
});
const volunteerTimesCustomFieldReply = z.looseObject({
	id: text.nullish(),
	item_type: text.nullish(),
	name: text.nullish(),
	key: text.nullish(),
	facet_type: text.nullish(),
	ordinal: count.nullish(),
	removable: flag.nullish(),
	editable: flag.nullish(),
	values: z.array(volunteerTimesCustomValueReply).nullish(),
});
const volunteerTimesVolunteerTimeResponseReply = z.looseObject({
	id: text.nullish(),
	constituent_id: text.nullish(),
	external_id: text.nullish(),
	volunteering_category_id: text.nullish(),
	volunteering_category_name: text.nullish(),
	description: text.nullish(),
	hours: count.nullish(),
	date: text.nullish(),
	end_date: text.nullish(),
	completed_hours: count.nullish(),
	custom_fields: z.array(volunteerTimesCustomFieldReply).nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const webAddressesWebAddressResponseReply = z.looseObject({
	id: text.nullish(),
	item_id: text.nullish(),
	item_type: text.nullish(),
	url: text.nullish(),
	web_address_type_id: text.nullish(),
	web_address_type_name: text.nullish(),
	is_preferred: flag.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});

export const littlegreenlightEndpointInputSchemas = {
	'appealRequests.listForAppeal': z.strictObject({
		appeal_id: segment.describe('Id of the appeal, from appeals.list.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to give. Left out, it is 25.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip: next_item of the page before.'),
	}),
	'appealRequests.create': z.strictObject({
		appeal_id: segment.describe('Id of the appeal, from appeals.list.'),
		constituent_id: id.describe(
			'Constituent it belongs to: an id from constituents.search.',
		),
		ask_amount: amount
			.optional()
			.describe('Amount to ask for, such as 100 or 99.5.'),
		status: z.string().optional().describe('Status of the request.'),
		assigned_to: z
			.number()
			.int()
			.optional()
			.describe(
				'Team member this is assigned to: an id from teamMembers.list.',
			),
		custom_fields: z
			.array(
				z
					.strictObject({
						name: z
							.string()
							.optional()
							.describe(
								'Name of the custom field. Give this, the key or the id.',
							),
						key: z
							.string()
							.optional()
							.describe('Key of it, a short name without spaces.'),
						remove_previous_values: z
							.boolean()
							.optional()
							.describe('true takes away the values this field has now.'),
						values: z
							.array(
								z.union([
									z.strictObject({
										id: id.describe('Id of the value, from keywords.list.'),
									}),
									z.strictObject({
										name: z
											.string()
											.min(1)
											.describe('Exact name of the value.'),
									}),
								]),
							)
							.min(1)
							.describe(
								'The values. Give the id or the exact name of each: they are keywords of the field.',
							),
						id: id
							.optional()
							.describe('Id of the custom field, from categories.list.'),
					})
					.refine(
						(value) => value.id === undefined || value.name === undefined,
						'Give id or name, not both',
					),
			)
			.min(1)
			.optional()
			.describe(
				'Custom fields with their values. Values you give are added, unless remove_previous_values is true.',
			),
		custom_attrs: z
			.array(
				z.strictObject({
					key: z
						.string()
						.optional()
						.describe('Key of it, a short name without spaces.'),
					value: z.string().describe('Value.'),
				}),
			)
			.min(1)
			.optional()
			.describe('Custom attributes with their values.'),
	}),
	'appealRequests.get': z.strictObject({ id: segment.describe('Its id.') }),
	'appealRequests.update': z
		.strictObject({
			id: segment.describe('Its id.'),
			constituent_id: id
				.optional()
				.describe('Constituent it belongs to: an id from constituents.search.'),
			appeal_id: id.optional().describe('Id from appeals.list.'),
			ask_amount: amount
				.optional()
				.describe('Amount to ask for, such as 100 or 99.5.'),
			status: z.string().optional().describe('Status of the request.'),
			assigned_to: z
				.number()
				.int()
				.optional()
				.describe(
					'Team member this is assigned to: an id from teamMembers.list.',
				),
			custom_fields: z
				.array(
					z
						.strictObject({
							name: z
								.string()
								.optional()
								.describe(
									'Name of the custom field. Give this, the key or the id.',
								),
							key: z
								.string()
								.optional()
								.describe('Key of it, a short name without spaces.'),
							remove_previous_values: z
								.boolean()
								.optional()
								.describe('true takes away the values this field has now.'),
							values: z
								.array(
									z.union([
										z.strictObject({
											id: id.describe('Id of the value, from keywords.list.'),
										}),
										z.strictObject({
											name: z
												.string()
												.min(1)
												.describe('Exact name of the value.'),
										}),
									]),
								)
								.min(1)
								.describe(
									'The values. Give the id or the exact name of each: they are keywords of the field.',
								),
							id: id
								.optional()
								.describe('Id of the custom field, from categories.list.'),
						})
						.refine(
							(value) => value.id === undefined || value.name === undefined,
							'Give id or name, not both',
						),
				)
				.min(1)
				.optional()
				.describe(
					'Custom fields with their values. Values you give are added, unless remove_previous_values is true.',
				),
			custom_attrs: z
				.array(
					z.strictObject({
						key: z
							.string()
							.optional()
							.describe('Key of it, a short name without spaces.'),
						value: z.string().describe('Value.'),
					}),
				)
				.min(1)
				.optional()
				.describe('Custom attributes with their values.'),
		})
		.refine(
			({ id: record, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		),
	'appealRequests.delete': z.strictObject({ id: segment.describe('Its id.') }),
	'appealRequests.listForConstituent': z.strictObject({
		constituent_id: segment.describe(
			'Id of the constituent, from constituents.search.',
		),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to give. Left out, it is 25.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip: next_item of the page before.'),
	}),
	'appeals.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to give. Left out, it is 25.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip: next_item of the page before.'),
	}),
	'appeals.create': z
		.strictObject({
			name: z.string().describe('Name.'),
			campaign_id: id.optional().describe('Id from campaigns.list.'),
			campaign_name: z
				.string()
				.optional()
				.describe('Exact name from campaigns.list. Give this or the id.'),
			description: z.string().optional().describe('Description.'),
			date: day.optional().describe('Date.'),
			financial_goal: amount
				.optional()
				.describe('Amount to raise, such as 10000.'),
			projected_amount: amount
				.optional()
				.describe('Amount you expect, such as 8000.'),
			code: z.string().optional().describe('Short code.'),
			cost: amount.optional().describe('What it costs, such as 250.'),
			appeal_type_id: id.optional().describe('Id from types.list.'),
			appeal_type_name: z
				.string()
				.optional()
				.describe('Exact name from types.list. Give this or the id.'),
			is_active: z
				.boolean()
				.optional()
				.describe(
					'false closes it: it stays in reports and is no longer offered for new gifts.',
				),
		})
		.refine(
			(value) =>
				value.campaign_id === undefined || value.campaign_name === undefined,
			'Give campaign_id or campaign_name, not both',
		)
		.refine(
			(value) =>
				value.appeal_type_id === undefined ||
				value.appeal_type_name === undefined,
			'Give appeal_type_id or appeal_type_name, not both',
		),
	'appeals.get': z.strictObject({ id: segment.describe('Its id.') }),
	'appeals.update': z
		.strictObject({
			id: segment.describe('Its id.'),
			name: z.string().optional().describe('Name.'),
			campaign_id: id.optional().describe('Id from campaigns.list.'),
			campaign_name: z
				.string()
				.optional()
				.describe('Exact name from campaigns.list. Give this or the id.'),
			description: z.string().optional().describe('Description.'),
			date: day.optional().describe('Date.'),
			financial_goal: amount
				.optional()
				.describe('Amount to raise, such as 10000.'),
			projected_amount: amount
				.optional()
				.describe('Amount you expect, such as 8000.'),
			code: z.string().optional().describe('Short code.'),
			cost: amount.optional().describe('What it costs, such as 250.'),
			appeal_type_id: id.optional().describe('Id from types.list.'),
			appeal_type_name: z
				.string()
				.optional()
				.describe('Exact name from types.list. Give this or the id.'),
			is_active: z
				.boolean()
				.optional()
				.describe(
					'false closes it: it stays in reports and is no longer offered for new gifts.',
				),
		})
		.refine(
			({ id: record, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(value) =>
				value.campaign_id === undefined || value.campaign_name === undefined,
			'Give campaign_id or campaign_name, not both',
		)
		.refine(
			(value) =>
				value.appeal_type_id === undefined ||
				value.appeal_type_name === undefined,
			'Give appeal_type_id or appeal_type_name, not both',
		),
	'appeals.delete': z.strictObject({ id: segment.describe('Its id.') }),
	'attributes.list': z.strictObject({
		item_type: z
			.enum(['Constituent', 'Invitation'])
			.optional()
			.describe(
				'Kind of record: Constituent, Invitation. Left out, it is Constituent.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to give. Left out, it is 25.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip: next_item of the page before.'),
	}),
	'campaigns.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to give. Left out, it is 25.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip: next_item of the page before.'),
	}),
	'campaigns.create': z.strictObject({
		name: z.string().describe('Name.'),
		description: z.string().optional().describe('Description.'),
		start_date: day.optional().describe('Start Date.'),
		end_date: day.optional().describe('End Date.'),
		financial_goal: amount
			.optional()
			.describe('Amount to raise, such as 10000.'),
		code: z.string().optional().describe('Short code.'),
		is_active: z
			.boolean()
			.optional()
			.describe(
				'false closes it: it stays in reports and is no longer offered for new gifts.',
			),
	}),
	'campaigns.get': z.strictObject({ id: segment.describe('Its id.') }),
	'campaigns.update': z
		.strictObject({
			id: segment.describe('Its id.'),
			name: z.string().optional().describe('Name.'),
			description: z.string().optional().describe('Description.'),
			start_date: day.optional().describe('Start Date.'),
			end_date: day.optional().describe('End Date.'),
			financial_goal: amount
				.optional()
				.describe('Amount to raise, such as 10000.'),
			code: z.string().optional().describe('Short code.'),
			is_active: z
				.boolean()
				.optional()
				.describe(
					'false closes it: it stays in reports and is no longer offered for new gifts.',
				),
		})
		.refine(
			({ id: record, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		),
	'campaigns.delete': z.strictObject({ id: segment.describe('Its id.') }),
	'categories.list': z.strictObject({
		item_type: z
			.enum(['Constituent', 'Gift', 'VolunteerTime'])
			.optional()
			.describe(
				'Kind of record: Constituent, Gift, VolunteerTime. Left out, it is Constituent.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to give. Left out, it is 25.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip: next_item of the page before.'),
	}),
	'categories.create': z.strictObject({
		item_type: z
			.enum(['Constituent', 'Gift', 'VolunteerTime'])
			.describe('What it belongs to: Constituent, Gift or VolunteerTime.'),
		name: z.string().describe('Name.'),
		key: z
			.string()
			.optional()
			.describe('Key of it, a short name without spaces.'),
		facet_type: z
			.enum(['list', 'single'])
			.optional()
			.describe('list for several values per record, single for one.'),
		ordinal: whole.optional().describe('Place in the list.'),
		removable: z.boolean().optional().describe('Whether people can delete it.'),
		editable: z.boolean().optional().describe('Whether people can edit it.'),
		display_format: z.string().optional().describe('How it is shown.'),
	}),
	'categories.get': z.strictObject({ id: segment.describe('Its id.') }),
	'categories.update': z
		.strictObject({
			id: segment.describe('Its id.'),
			item_type: z
				.string()
				.optional()
				.describe('What it belongs to: Constituent, Gift or VolunteerTime.'),
			name: z.string().optional().describe('Name.'),
			key: z
				.string()
				.optional()
				.describe('Key of it, a short name without spaces.'),
			facet_type: z
				.enum(['list', 'single'])
				.optional()
				.describe('list for several values per record, single for one.'),
			ordinal: whole.optional().describe('Place in the list.'),
			removable: z
				.boolean()
				.optional()
				.describe('Whether people can delete it.'),
			editable: z.boolean().optional().describe('Whether people can edit it.'),
			display_format: z.string().optional().describe('How it is shown.'),
		})
		.refine(
			({ id: record, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		),
	'categories.delete': z.strictObject({ id: segment.describe('Its id.') }),
	'constituents.listCategories': z.strictObject({
		constituent_id: segment.describe(
			'Id of the constituent, from constituents.search.',
		),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to give. Left out, it is 25.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip: next_item of the page before.'),
	}),
	'classAffiliationTypes.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to give. Left out, it is 25.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip: next_item of the page before.'),
	}),
	'classAffiliations.list': z.strictObject({
		constituent_id: segment.describe(
			'Id of the constituent, from constituents.search.',
		),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to give. Left out, it is 25.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip: next_item of the page before.'),
	}),
	'classAffiliations.create': z.strictObject({
		constituent_id: segment.describe(
			'Id of the constituent, from constituents.search.',
		),
		class_affiliation_type_id: id.describe(
			'Id from classAffiliationTypes.list.',
		),
		year: whole.optional().describe('Year, such as 2004.'),
		note: z.string().optional().describe('A note.'),
	}),
	'classAffiliations.get': z.strictObject({ id: segment.describe('Its id.') }),
	'classAffiliations.update': z
		.strictObject({
			id: segment.describe('Its id.'),
			class_affiliation_type_id: id
				.optional()
				.describe('Id from classAffiliationTypes.list.'),
			year: whole.optional().describe('Year, such as 2004.'),
			note: z.string().optional().describe('A note.'),
		})
		.refine(
			({ id: record, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		),
	'classAffiliations.delete': z.strictObject({
		id: segment.describe('Its id.'),
	}),
	'relationships.list': z.strictObject({
		constituent_id: segment.describe(
			'Id of the constituent, from constituents.search.',
		),
	}),
	'relationships.create': z
		.strictObject({
			constituent_id: segment.describe(
				'Id of the constituent, from constituents.search.',
			),
			related_constituent_id: id.describe('Id from constituents.search.'),
			relationship_type_id: id
				.optional()
				.describe('Id from relationshipTypes.list.'),
			name: z.string().optional().describe('Relationship name.'),
			description: z.string().optional().describe('Relationship description.'),
			reciprocal_id: id
				.optional()
				.describe(
					'Relationship type as the other person sees it: an id from relationshipTypes.list.',
				),
			rec_name: z
				.string()
				.optional()
				.describe(
					'Relationship as the other person sees it, such as Employer.',
				),
			reciprocal_description: z
				.string()
				.optional()
				.describe('Note on the relationship for the other person.'),
			share_address: whole
				.optional()
				.describe('1 when both share an address, 0 when not.'),
			share_phone: whole
				.optional()
				.describe('1 when both share a phone number, 0 when not.'),
			auto_soft_credit: z
				.boolean()
				.optional()
				.describe(
					'true to credit the other person for coming gifts of this one.',
				),
			also_acknowledge: z
				.boolean()
				.optional()
				.describe(
					'true to have memorial acknowledgments made for the other person too.',
				),
		})
		.refine(
			(value) =>
				value.relationship_type_id !== undefined || value.name !== undefined,
			'Give relationship_type_id or its name',
		)
		.refine(
			(value) =>
				value.relationship_type_id === undefined || value.name === undefined,
			'Give relationship_type_id or name, not both',
		)
		.refine(
			(value) =>
				value.reciprocal_id === undefined || value.rec_name === undefined,
			'Give reciprocal_id or rec_name, not both',
		),
	'relationships.get': z.strictObject({ id: segment.describe('Its id.') }),
	'relationships.update': z
		.strictObject({
			id: segment.describe('Its id.'),
			related_constituent_id: id
				.optional()
				.describe('Id from constituents.search.'),
			relationship_type_id: id
				.optional()
				.describe('Id from relationshipTypes.list.'),
			name: z.string().optional().describe('Relationship name.'),
			description: z.string().optional().describe('Relationship description.'),
			reciprocal_id: id
				.optional()
				.describe(
					'Relationship type as the other person sees it: an id from relationshipTypes.list.',
				),
			rec_name: z
				.string()
				.optional()
				.describe(
					'Relationship as the other person sees it, such as Employer.',
				),
			reciprocal_description: z
				.string()
				.optional()
				.describe('Note on the relationship for the other person.'),
			share_address: whole
				.optional()
				.describe('1 when both share an address, 0 when not.'),
			share_phone: whole
				.optional()
				.describe('1 when both share a phone number, 0 when not.'),
			auto_soft_credit: z
				.boolean()
				.optional()
				.describe(
					'true to credit the other person for coming gifts of this one.',
				),
			also_acknowledge: z
				.boolean()
				.optional()
				.describe(
					'true to have memorial acknowledgments made for the other person too.',
				),
		})
		.refine(
			({ id: record, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(value) =>
				value.relationship_type_id === undefined || value.name === undefined,
			'Give relationship_type_id or name, not both',
		)
		.refine(
			(value) =>
				value.reciprocal_id === undefined || value.rec_name === undefined,
			'Give reciprocal_id or rec_name, not both',
		),
	'relationships.delete': z.strictObject({ id: segment.describe('Its id.') }),
	'constituents.search': z
		.strictObject({
			name: term.optional().describe('Part of any name.'),
			eaddr: term.optional().describe('Part of an email address.'),
			phone_number: term.optional().describe('Part of a phone number.'),
			street: term.optional().describe('Part of the street.'),
			city: term.optional().describe('The city, in full.'),
			state: term.optional().describe('The state, in two letters.'),
			postal_code: term
				.optional()
				.describe('Postal code, or its first digits.'),
			country: term.optional().describe('Part of the country.'),
			keyword: idList
				.optional()
				.describe('Has this keyword: an id from keywords.list.'),
			updated_from: moment.optional().describe('Changed from this moment on.'),
			updated_to: moment.optional().describe('Changed up to this moment.'),
			membership_status: z
				.enum(['0', '1'])
				.optional()
				.describe('1 for active members, 0 for lapsed ones.'),
			membership_level: idList
				.optional()
				.describe('Ids from membershipLevels.list, with commas.'),
			membership_end_date_from: day
				.optional()
				.describe('The latest membership ends from this day on.'),
			membership_end_date_to: day
				.optional()
				.describe('The latest membership ends up to this day.'),
			external_id: term
				.optional()
				.describe(
					'Your own id: eq|A17 is equal, ne|A17 is not, co|A1 contains, nc|A1 does not contain, bl is blank, nb is not blank.',
				),
			constituent_type: z
				.enum(['0', '1'])
				.optional()
				.describe('0 for people, 1 for organizations.'),
			groups: idList.optional().describe('Ids from groups.list, with commas.'),
			class: term
				.optional()
				.describe(
					'Class affiliation type ids and years: 516,517|2000 to 2009.',
				),
			custom_attr: term
				.optional()
				.describe(
					'Text attribute as key|op|value: background_info|ft|grant. ft contains, nft does not contain, eq, ne, sw starts with, bl blank, nb not blank. Keys are in attributes.list.',
				),
			custom_attr_from: term
				.optional()
				.describe('Date attribute from this day on: key|2026-01-01.'),
			custom_attr_to: term
				.optional()
				.describe('Date attribute up to this day: key|2026-12-31.'),
			custom_attr_int: term
				.optional()
				.describe(
					'Number attribute as key|op|number: score|gte|5, or score|btw|5|50.',
				),
			lists: idList.optional().describe('Ids from lists.list, with commas.'),
			expand: z
				.array(
					z.enum([
						'class_affiliations',
						'relationships',
						'street_addresses',
						'phone_numbers',
						'email_addresses',
						'web_addresses',
						'categories',
						'groups',
						'memberships',
						'custom_attrs',
					]),
				)
				.min(1)
				.optional()
				.describe('What to add to each result.'),
			sort: z
				.enum([
					'name',
					'name!',
					'external_id',
					'external_id!',
					'lgl_id',
					'lgl_id!',
					'date_created',
					'date_created!',
					'date_updated',
					'date_updated!',
					'membership_level',
					'membership_level!',
					'membership_end_date_from',
					'membership_end_date_from!',
				])
				.optional()
				.describe(
					'Order of the results. An exclamation mark turns it around: name!.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('How many to give. Left out, it is 25.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many to skip: next_item of the page before.'),
		})
		.refine(
			(value) =>
				[
					value.name,
					value.eaddr,
					value.phone_number,
					value.street,
					value.city,
					value.state,
					value.postal_code,
					value.country,
					value.keyword,
					value.updated_from,
					value.updated_to,
					value.membership_status,
					value.membership_level,
					value.membership_end_date_from,
					value.membership_end_date_to,
					value.external_id,
					value.constituent_type,
					value.groups,
					value.class,
					value.custom_attr,
					value.custom_attr_from,
					value.custom_attr_to,
					value.custom_attr_int,
					value.lists,
				].some((part) => part !== undefined),
			'Give at least one thing to look for',
		),
	'constituents.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to give. Left out, it is 25.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip: next_item of the page before.'),
	}),
	'constituents.create': z
		.strictObject({
			external_constituent_id: id
				.optional()
				.describe('Your own id for the constituent.'),
			is_org: z
				.boolean()
				.optional()
				.describe('true for an organization. Give org_name then.'),
			constituent_contact_type_id: id
				.optional()
				.describe('Id from types.list.'),
			constituent_contact_type_name: z
				.string()
				.optional()
				.describe('Exact name from types.list. Give this or the id.'),
			prefix: z.string().optional().describe('Prefix.'),
			first_name: z.string().optional().describe('First name.'),
			middle_name: z.string().optional().describe('Middle name.'),
			last_name: z.string().optional().describe('Last name.'),
			suffix: z.string().optional().describe('Suffix.'),
			spouse_name: z.string().optional().describe('Spouse/Partner.'),
			org_name: z.string().optional().describe('Organization name.'),
			job_title: z.string().optional().describe('Job title.'),
			addressee: z.string().optional().describe('Addressee/Label name.'),
			salutation: z.string().optional().describe('Salutation.'),
			is_deceased: z
				.boolean()
				.optional()
				.describe('true when the person has died.'),
			deceased_date: z.string().optional().describe('Day of death.'),
			annual_report_name: z.string().optional().describe('Annual report name.'),
			birthday: day.optional().describe('Birthday, such as 1954-03-27.'),
			gender: z.string().optional().describe('Gender.'),
			maiden_name: z.string().optional().describe('Maiden name.'),
			nick_name: z.string().optional().describe('Nickname.'),
			spouse_nick_name: z.string().optional().describe('Spouse nickname.'),
			date_added: day.optional().describe('Date added.'),
			alt_salutation: z.string().optional().describe('Alt salutation.'),
			alt_addressee: z.string().optional().describe('Alt addressee.'),
			honorary_name: z.string().optional().describe('Honorary name.'),
			assistant_name: z.string().optional().describe('Assistant name.'),
			marital_status_id: id.optional().describe('Id from types.list.'),
			marital_status_name: z
				.string()
				.optional()
				.describe('Exact name from types.list. Give this or the id.'),
			is_anon: z
				.boolean()
				.optional()
				.describe('true when the donor wants to stay anonymous.'),
			class_affiliations: z
				.array(
					z.strictObject({
						class_affiliation_type_id: id.describe(
							'Id from classAffiliationTypes.list.',
						),
						year: whole.optional().describe('Year, such as 2004.'),
						note: z.string().optional().describe('A note.'),
					}),
				)
				.min(1)
				.optional()
				.describe('Class affiliations.'),
			relationships: z
				.array(
					z
						.strictObject({
							related_constituent_id: id.describe(
								'Id from constituents.search.',
							),
							relationship_type_id: id
								.optional()
								.describe('Id from relationshipTypes.list.'),
							name: z.string().optional().describe('Relationship name.'),
							description: z
								.string()
								.optional()
								.describe('Relationship description.'),
							reciprocal_id: id
								.optional()
								.describe(
									'Relationship type as the other person sees it: an id from relationshipTypes.list.',
								),
							rec_name: z
								.string()
								.optional()
								.describe(
									'Relationship as the other person sees it, such as Employer.',
								),
							reciprocal_description: z
								.string()
								.optional()
								.describe('Note on the relationship for the other person.'),
							share_address: whole
								.optional()
								.describe('1 when both share an address, 0 when not.'),
							share_phone: whole
								.optional()
								.describe('1 when both share a phone number, 0 when not.'),
							auto_soft_credit: z
								.boolean()
								.optional()
								.describe(
									'true to credit the other person for coming gifts of this one.',
								),
							also_acknowledge: z
								.boolean()
								.optional()
								.describe(
									'true to have memorial acknowledgments made for the other person too.',
								),
						})
						.refine(
							(value) =>
								value.relationship_type_id === undefined ||
								value.name === undefined,
							'Give relationship_type_id or name, not both',
						)
						.refine(
							(value) =>
								value.reciprocal_id === undefined ||
								value.rec_name === undefined,
							'Give reciprocal_id or rec_name, not both',
						),
				)
				.min(1)
				.optional()
				.describe('Relationships to other constituents.'),
			email_addresses: z
				.array(
					z
						.strictObject({
							address: z.string().describe('Email Address.'),
							email_address_type_id: id
								.optional()
								.describe('Id from types.get with email_address_types.'),
							email_type_name: z
								.string()
								.optional()
								.describe(
									'Exact name from types.get with email_address_types. Give this or the id.',
								),
							is_preferred: z
								.boolean()
								.optional()
								.describe('true makes it the one that is used first.'),
							not_current: z
								.boolean()
								.optional()
								.describe('true when it is no longer in use.'),
						})
						.refine(
							(value) =>
								value.email_address_type_id === undefined ||
								value.email_type_name === undefined,
							'Give email_address_type_id or email_type_name, not both',
						),
				)
				.min(1)
				.optional()
				.describe('Email addresses.'),
			phone_numbers: z
				.array(
					z
						.strictObject({
							number: z.string().describe('Phone Number.'),
							phone_number_type_id: id
								.optional()
								.describe('Id from types.get with phone_number_types.'),
							phone_type_name: z
								.string()
								.optional()
								.describe(
									'Exact name from types.get with phone_number_types. Give this or the id.',
								),
							is_preferred: z
								.boolean()
								.optional()
								.describe('true makes it the one that is used first.'),
							not_current: z
								.boolean()
								.optional()
								.describe('true when it is no longer in use.'),
						})
						.refine(
							(value) =>
								value.phone_number_type_id === undefined ||
								value.phone_type_name === undefined,
							'Give phone_number_type_id or phone_type_name, not both',
						),
				)
				.min(1)
				.optional()
				.describe('Phone numbers.'),
			street_addresses: z
				.array(
					z
						.strictObject({
							street: z.string().optional().describe('Street.'),
							street_address_type_id: id
								.optional()
								.describe('Id from types.get with street_address_types.'),
							street_type_name: z
								.string()
								.optional()
								.describe(
									'Exact name from types.get with street_address_types. Give this or the id.',
								),
							city: z.string().optional().describe('City.'),
							state: z.string().optional().describe('State/Province.'),
							postal_code: z.string().optional().describe('Zip/Postal Code.'),
							county: z.string().optional().describe('County.'),
							country: z.string().optional().describe('Country.'),
							seasonal_from: monthDay
								.optional()
								.describe('First day of the season, as month and day: 06-01.'),
							seasonal_to: monthDay
								.optional()
								.describe('Last day of the season, as month and day: 09-15.'),
							seasonal: z
								.boolean()
								.optional()
								.describe('true when they live there for a part of the year.'),
							is_preferred: z
								.boolean()
								.optional()
								.describe('true makes it the one that is used first.'),
							not_current: z
								.boolean()
								.optional()
								.describe('true when it is no longer in use.'),
						})
						.refine(
							(value) =>
								value.street_address_type_id === undefined ||
								value.street_type_name === undefined,
							'Give street_address_type_id or street_type_name, not both',
						),
				)
				.min(1)
				.optional()
				.describe('Street addresses.'),
			web_addresses: z
				.array(
					z
						.strictObject({
							url: z.string().describe('Web Address.'),
							web_address_type_id: id
								.optional()
								.describe('Id from types.get with web_address_types.'),
							web_address_type_name: z
								.string()
								.optional()
								.describe(
									'Exact name from types.get with web_address_types. Give this or the id.',
								),
							is_preferred: z
								.boolean()
								.optional()
								.describe('true makes it the one that is used first.'),
						})
						.refine(
							(value) =>
								value.web_address_type_id === undefined ||
								value.web_address_type_name === undefined,
							'Give web_address_type_id or web_address_type_name, not both',
						),
				)
				.min(1)
				.optional()
				.describe('Web addresses.'),
			categories: z
				.array(
					z.strictObject({
						name: z.string().optional().describe('Name.'),
						key: z
							.string()
							.optional()
							.describe('Key of it, a short name without spaces.'),
						keywords: z
							.array(
								z.strictObject({
									name: z.string().optional().describe('Name.'),
									short_code: z.string().optional().describe('Short code.'),
								}),
							)
							.min(1)
							.describe('Keyword Values.'),
					}),
				)
				.min(1)
				.optional()
				.describe(
					'Categories with keywords. If the account is linked to Mailchimp or Constant Contact, categories decide who gets its emails: set those only when the person asked for it.',
				),
			groups: z
				.array(
					z
						.strictObject({
							group_id: id.optional().describe('Id from groups.list.'),
							group_name: z
								.string()
								.optional()
								.describe('Exact name from groups.list. Give this or the id.'),
							date_start: day.optional().describe('First day.'),
							date_end: day.optional().describe('Last day.'),
							is_current: z
								.boolean()
								.optional()
								.describe('Whether they are in the group now.'),
						})
						.refine(
							(value) =>
								value.group_id === undefined || value.group_name === undefined,
							'Give group_id or group_name, not both',
						),
				)
				.min(1)
				.optional()
				.describe('Groups.'),
			custom_attrs: z
				.array(
					z.strictObject({
						key: z
							.string()
							.optional()
							.describe('Key of it, a short name without spaces.'),
						value: z.string().describe('Value.'),
					}),
				)
				.min(1)
				.optional()
				.describe('Custom attributes.'),
		})
		.refine(
			(value) =>
				(value.is_org ? value.org_name : value.last_name) !== undefined,
			'Give last_name for a person, or is_org and org_name for an organization',
		)
		.refine(
			(value) =>
				value.constituent_contact_type_id === undefined ||
				value.constituent_contact_type_name === undefined,
			'Give constituent_contact_type_id or constituent_contact_type_name, not both',
		)
		.refine(
			(value) =>
				value.marital_status_id === undefined ||
				value.marital_status_name === undefined,
			'Give marital_status_id or marital_status_name, not both',
		),
	'constituents.get': z.strictObject({ id: segment.describe('Its id.') }),
	'constituents.update': z
		.strictObject({
			id: segment.describe('Its id.'),
			external_constituent_id: id
				.optional()
				.describe('Your own id for the constituent.'),
			is_org: z
				.boolean()
				.optional()
				.describe('true for an organization. Give org_name then.'),
			constituent_contact_type_id: id
				.optional()
				.describe('Id from types.list.'),
			constituent_contact_type_name: z
				.string()
				.optional()
				.describe('Exact name from types.list. Give this or the id.'),
			prefix: z.string().optional().describe('Prefix.'),
			first_name: z.string().optional().describe('First name.'),
			middle_name: z.string().optional().describe('Middle name.'),
			last_name: z.string().optional().describe('Last name.'),
			suffix: z.string().optional().describe('Suffix.'),
			spouse_name: z.string().optional().describe('Spouse/Partner.'),
			org_name: z.string().optional().describe('Organization name.'),
			job_title: z.string().optional().describe('Job title.'),
			addressee: z.string().optional().describe('Addressee/Label name.'),
			salutation: z.string().optional().describe('Salutation.'),
			is_deceased: z
				.boolean()
				.optional()
				.describe('true when the person has died.'),
			deceased_date: z.string().optional().describe('Day of death.'),
			annual_report_name: z.string().optional().describe('Annual report name.'),
			birthday: day.optional().describe('Birthday, such as 1954-03-27.'),
			gender: z.string().optional().describe('Gender.'),
			maiden_name: z.string().optional().describe('Maiden name.'),
			nick_name: z.string().optional().describe('Nickname.'),
			spouse_nick_name: z.string().optional().describe('Spouse nickname.'),
			date_added: day.optional().describe('Date added.'),
			alt_salutation: z.string().optional().describe('Alt salutation.'),
			alt_addressee: z.string().optional().describe('Alt addressee.'),
			honorary_name: z.string().optional().describe('Honorary name.'),
			assistant_name: z.string().optional().describe('Assistant name.'),
			marital_status_id: id.optional().describe('Id from types.list.'),
			marital_status_name: z
				.string()
				.optional()
				.describe('Exact name from types.list. Give this or the id.'),
			is_anon: z
				.boolean()
				.optional()
				.describe('true when the donor wants to stay anonymous.'),
			class_affiliations: z
				.array(
					z.strictObject({
						class_affiliation_type_id: id.describe(
							'Id from classAffiliationTypes.list.',
						),
						year: whole.optional().describe('Year, such as 2004.'),
						note: z.string().optional().describe('A note.'),
					}),
				)
				.min(1)
				.optional()
				.describe('Class affiliations. They are added to those there.'),
			relationships: z
				.array(
					z
						.strictObject({
							related_constituent_id: id.describe(
								'Id from constituents.search.',
							),
							relationship_type_id: id
								.optional()
								.describe('Id from relationshipTypes.list.'),
							name: z.string().optional().describe('Relationship name.'),
							description: z
								.string()
								.optional()
								.describe('Relationship description.'),
							reciprocal_id: id
								.optional()
								.describe(
									'Relationship type as the other person sees it: an id from relationshipTypes.list.',
								),
							rec_name: z
								.string()
								.optional()
								.describe(
									'Relationship as the other person sees it, such as Employer.',
								),
							reciprocal_description: z
								.string()
								.optional()
								.describe('Note on the relationship for the other person.'),
							share_address: whole
								.optional()
								.describe('1 when both share an address, 0 when not.'),
							share_phone: whole
								.optional()
								.describe('1 when both share a phone number, 0 when not.'),
							auto_soft_credit: z
								.boolean()
								.optional()
								.describe(
									'true to credit the other person for coming gifts of this one.',
								),
							also_acknowledge: z
								.boolean()
								.optional()
								.describe(
									'true to have memorial acknowledgments made for the other person too.',
								),
						})
						.refine(
							(value) =>
								value.relationship_type_id === undefined ||
								value.name === undefined,
							'Give relationship_type_id or name, not both',
						)
						.refine(
							(value) =>
								value.reciprocal_id === undefined ||
								value.rec_name === undefined,
							'Give reciprocal_id or rec_name, not both',
						),
				)
				.min(1)
				.optional()
				.describe(
					'Relationships to other constituents. They are added to those there.',
				),
			email_addresses: z
				.array(
					z
						.strictObject({
							address: z.string().describe('Email Address.'),
							email_address_type_id: id
								.optional()
								.describe('Id from types.get with email_address_types.'),
							email_type_name: z
								.string()
								.optional()
								.describe(
									'Exact name from types.get with email_address_types. Give this or the id.',
								),
							is_preferred: z
								.boolean()
								.optional()
								.describe('true makes it the one that is used first.'),
							not_current: z
								.boolean()
								.optional()
								.describe('true when it is no longer in use.'),
						})
						.refine(
							(value) =>
								value.email_address_type_id === undefined ||
								value.email_type_name === undefined,
							'Give email_address_type_id or email_type_name, not both',
						),
				)
				.min(1)
				.optional()
				.describe('Email addresses. They are added to those there.'),
			phone_numbers: z
				.array(
					z
						.strictObject({
							number: z.string().describe('Phone Number.'),
							phone_number_type_id: id
								.optional()
								.describe('Id from types.get with phone_number_types.'),
							phone_type_name: z
								.string()
								.optional()
								.describe(
									'Exact name from types.get with phone_number_types. Give this or the id.',
								),
							is_preferred: z
								.boolean()
								.optional()
								.describe('true makes it the one that is used first.'),
							not_current: z
								.boolean()
								.optional()
								.describe('true when it is no longer in use.'),
						})
						.refine(
							(value) =>
								value.phone_number_type_id === undefined ||
								value.phone_type_name === undefined,
							'Give phone_number_type_id or phone_type_name, not both',
						),
				)
				.min(1)
				.optional()
				.describe('Phone numbers. They are added to those there.'),
			street_addresses: z
				.array(
					z
						.strictObject({
							street: z.string().optional().describe('Street.'),
							street_address_type_id: id
								.optional()
								.describe('Id from types.get with street_address_types.'),
							street_type_name: z
								.string()
								.optional()
								.describe(
									'Exact name from types.get with street_address_types. Give this or the id.',
								),
							city: z.string().optional().describe('City.'),
							state: z.string().optional().describe('State/Province.'),
							postal_code: z.string().optional().describe('Zip/Postal Code.'),
							county: z.string().optional().describe('County.'),
							country: z.string().optional().describe('Country.'),
							seasonal_from: monthDay
								.optional()
								.describe('First day of the season, as month and day: 06-01.'),
							seasonal_to: monthDay
								.optional()
								.describe('Last day of the season, as month and day: 09-15.'),
							seasonal: z
								.boolean()
								.optional()
								.describe('true when they live there for a part of the year.'),
							is_preferred: z
								.boolean()
								.optional()
								.describe('true makes it the one that is used first.'),
							not_current: z
								.boolean()
								.optional()
								.describe('true when it is no longer in use.'),
						})
						.refine(
							(value) =>
								value.street_address_type_id === undefined ||
								value.street_type_name === undefined,
							'Give street_address_type_id or street_type_name, not both',
						),
				)
				.min(1)
				.optional()
				.describe('Street addresses. They are added to those there.'),
			web_addresses: z
				.array(
					z
						.strictObject({
							url: z.string().describe('Web Address.'),
							web_address_type_id: id
								.optional()
								.describe('Id from types.get with web_address_types.'),
							web_address_type_name: z
								.string()
								.optional()
								.describe(
									'Exact name from types.get with web_address_types. Give this or the id.',
								),
							is_preferred: z
								.boolean()
								.optional()
								.describe('true makes it the one that is used first.'),
						})
						.refine(
							(value) =>
								value.web_address_type_id === undefined ||
								value.web_address_type_name === undefined,
							'Give web_address_type_id or web_address_type_name, not both',
						),
				)
				.min(1)
				.optional()
				.describe('Web addresses. They are added to those there.'),
			categories: z
				.array(
					z.strictObject({
						name: z.string().optional().describe('Name.'),
						key: z
							.string()
							.optional()
							.describe('Key of it, a short name without spaces.'),
						keywords: z
							.array(
								z.strictObject({
									name: z.string().optional().describe('Name.'),
									short_code: z.string().optional().describe('Short code.'),
								}),
							)
							.min(1)
							.describe('Keyword Values.'),
					}),
				)
				.min(1)
				.optional()
				.describe(
					'Categories with keywords. If the account is linked to Mailchimp or Constant Contact, categories decide who gets its emails: set those only when the person asked for it.',
				),
			groups: z
				.array(
					z
						.strictObject({
							group_id: id.optional().describe('Id from groups.list.'),
							group_name: z
								.string()
								.optional()
								.describe('Exact name from groups.list. Give this or the id.'),
							date_start: day.optional().describe('First day.'),
							date_end: day.optional().describe('Last day.'),
							is_current: z
								.boolean()
								.optional()
								.describe('Whether they are in the group now.'),
						})
						.refine(
							(value) =>
								value.group_id === undefined || value.group_name === undefined,
							'Give group_id or group_name, not both',
						),
				)
				.min(1)
				.optional()
				.describe('Groups. They are added to those there.'),
			custom_attrs: z
				.array(
					z.strictObject({
						key: z
							.string()
							.optional()
							.describe('Key of it, a short name without spaces.'),
						value: z.string().describe('Value.'),
					}),
				)
				.min(1)
				.optional()
				.describe('Custom attributes.'),
		})
		.refine(
			({ id: record, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(value) =>
				value.constituent_contact_type_id === undefined ||
				value.constituent_contact_type_name === undefined,
			'Give constituent_contact_type_id or constituent_contact_type_name, not both',
		)
		.refine(
			(value) =>
				value.marital_status_id === undefined ||
				value.marital_status_name === undefined,
			'Give marital_status_id or marital_status_name, not both',
		),
	'constituents.replaceDetails': z
		.strictObject({
			id: segment.describe('Its id.'),
			remove_previous_email_addresses: z
				.boolean()
				.optional()
				.describe('true removes all email addresses there now.'),
			email_addresses: z
				.array(
					z
						.strictObject({
							address: z.string().describe('Email Address.'),
							email_address_type_id: id
								.optional()
								.describe('Id from types.get with email_address_types.'),
							email_type_name: z
								.string()
								.optional()
								.describe(
									'Exact name from types.get with email_address_types. Give this or the id.',
								),
							is_preferred: z
								.boolean()
								.optional()
								.describe('true makes it the one that is used first.'),
							not_current: z
								.boolean()
								.optional()
								.describe('true when it is no longer in use.'),
						})
						.refine(
							(value) =>
								value.email_address_type_id === undefined ||
								value.email_type_name === undefined,
							'Give email_address_type_id or email_type_name, not both',
						),
				)
				.min(1)
				.optional()
				.describe('Email addresses to put in their place.'),
			remove_previous_phone_numbers: z
				.boolean()
				.optional()
				.describe('true removes all phone numbers there now.'),
			phone_numbers: z
				.array(
					z
						.strictObject({
							number: z.string().describe('Phone Number.'),
							phone_number_type_id: id
								.optional()
								.describe('Id from types.get with phone_number_types.'),
							phone_type_name: z
								.string()
								.optional()
								.describe(
									'Exact name from types.get with phone_number_types. Give this or the id.',
								),
							is_preferred: z
								.boolean()
								.optional()
								.describe('true makes it the one that is used first.'),
							not_current: z
								.boolean()
								.optional()
								.describe('true when it is no longer in use.'),
						})
						.refine(
							(value) =>
								value.phone_number_type_id === undefined ||
								value.phone_type_name === undefined,
							'Give phone_number_type_id or phone_type_name, not both',
						),
				)
				.min(1)
				.optional()
				.describe('Phone numbers to put in their place.'),
			remove_previous_street_addresses: z
				.boolean()
				.optional()
				.describe('true removes all street addresses there now.'),
			street_addresses: z
				.array(
					z
						.strictObject({
							street: z.string().optional().describe('Street.'),
							street_address_type_id: id
								.optional()
								.describe('Id from types.get with street_address_types.'),
							street_type_name: z
								.string()
								.optional()
								.describe(
									'Exact name from types.get with street_address_types. Give this or the id.',
								),
							city: z.string().optional().describe('City.'),
							state: z.string().optional().describe('State/Province.'),
							postal_code: z.string().optional().describe('Zip/Postal Code.'),
							county: z.string().optional().describe('County.'),
							country: z.string().optional().describe('Country.'),
							seasonal_from: monthDay
								.optional()
								.describe('First day of the season, as month and day: 06-01.'),
							seasonal_to: monthDay
								.optional()
								.describe('Last day of the season, as month and day: 09-15.'),
							seasonal: z
								.boolean()
								.optional()
								.describe('true when they live there for a part of the year.'),
							is_preferred: z
								.boolean()
								.optional()
								.describe('true makes it the one that is used first.'),
							not_current: z
								.boolean()
								.optional()
								.describe('true when it is no longer in use.'),
						})
						.refine(
							(value) =>
								value.street_address_type_id === undefined ||
								value.street_type_name === undefined,
							'Give street_address_type_id or street_type_name, not both',
						),
				)
				.min(1)
				.optional()
				.describe('Street addresses to put in their place.'),
			remove_previous_web_addresses: z
				.boolean()
				.optional()
				.describe('true removes all web addresses there now.'),
			web_addresses: z
				.array(
					z
						.strictObject({
							url: z.string().describe('Web Address.'),
							web_address_type_id: id
								.optional()
								.describe('Id from types.get with web_address_types.'),
							web_address_type_name: z
								.string()
								.optional()
								.describe(
									'Exact name from types.get with web_address_types. Give this or the id.',
								),
							is_preferred: z
								.boolean()
								.optional()
								.describe('true makes it the one that is used first.'),
						})
						.refine(
							(value) =>
								value.web_address_type_id === undefined ||
								value.web_address_type_name === undefined,
							'Give web_address_type_id or web_address_type_name, not both',
						),
				)
				.min(1)
				.optional()
				.describe('Web addresses to put in their place.'),
			remove_previous_relationships: z
				.boolean()
				.optional()
				.describe('true removes all relationships there now.'),
			relationships: z
				.array(
					z
						.strictObject({
							related_constituent_id: id.describe(
								'Id from constituents.search.',
							),
							relationship_type_id: id
								.optional()
								.describe('Id from relationshipTypes.list.'),
							name: z.string().optional().describe('Relationship name.'),
							description: z
								.string()
								.optional()
								.describe('Relationship description.'),
							reciprocal_id: id
								.optional()
								.describe(
									'Relationship type as the other person sees it: an id from relationshipTypes.list.',
								),
							rec_name: z
								.string()
								.optional()
								.describe(
									'Relationship as the other person sees it, such as Employer.',
								),
							reciprocal_description: z
								.string()
								.optional()
								.describe('Note on the relationship for the other person.'),
							share_address: whole
								.optional()
								.describe('1 when both share an address, 0 when not.'),
							share_phone: whole
								.optional()
								.describe('1 when both share a phone number, 0 when not.'),
							auto_soft_credit: z
								.boolean()
								.optional()
								.describe(
									'true to credit the other person for coming gifts of this one.',
								),
							also_acknowledge: z
								.boolean()
								.optional()
								.describe(
									'true to have memorial acknowledgments made for the other person too.',
								),
						})
						.refine(
							(value) =>
								value.relationship_type_id === undefined ||
								value.name === undefined,
							'Give relationship_type_id or name, not both',
						)
						.refine(
							(value) =>
								value.reciprocal_id === undefined ||
								value.rec_name === undefined,
							'Give reciprocal_id or rec_name, not both',
						),
				)
				.min(1)
				.optional()
				.describe('Relationships to other constituents to put in their place.'),
			remove_previous_class_affiliations: z
				.boolean()
				.optional()
				.describe('true removes all class affiliations there now.'),
			class_affiliations: z
				.array(
					z.strictObject({
						class_affiliation_type_id: id.describe(
							'Id from classAffiliationTypes.list.',
						),
						year: whole.optional().describe('Year, such as 2004.'),
						note: z.string().optional().describe('A note.'),
					}),
				)
				.min(1)
				.optional()
				.describe('Class affiliations to put in their place.'),
			remove_previous_groups: z
				.boolean()
				.optional()
				.describe('true removes all groups there now.'),
			groups: z
				.array(
					z
						.strictObject({
							group_id: id.optional().describe('Id from groups.list.'),
							group_name: z
								.string()
								.optional()
								.describe('Exact name from groups.list. Give this or the id.'),
							date_start: day.optional().describe('First day.'),
							date_end: day.optional().describe('Last day.'),
							is_current: z
								.boolean()
								.optional()
								.describe('Whether they are in the group now.'),
						})
						.refine(
							(value) =>
								value.group_id === undefined || value.group_name === undefined,
							'Give group_id or group_name, not both',
						),
				)
				.min(1)
				.optional()
				.describe('Groups to put in their place.'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, part]) =>
						name.startsWith('remove_previous_') && part === true,
				),
			'Name what to remove. To add only, use constituents.update',
		)
		.refine(
			(value) =>
				value.email_addresses === undefined ||
				value.remove_previous_email_addresses === true,
			'email_addresses goes with remove_previous_email_addresses. To add only, use constituents.update',
		)
		.refine(
			(value) =>
				value.phone_numbers === undefined ||
				value.remove_previous_phone_numbers === true,
			'phone_numbers goes with remove_previous_phone_numbers. To add only, use constituents.update',
		)
		.refine(
			(value) =>
				value.street_addresses === undefined ||
				value.remove_previous_street_addresses === true,
			'street_addresses goes with remove_previous_street_addresses. To add only, use constituents.update',
		)
		.refine(
			(value) =>
				value.web_addresses === undefined ||
				value.remove_previous_web_addresses === true,
			'web_addresses goes with remove_previous_web_addresses. To add only, use constituents.update',
		)
		.refine(
			(value) =>
				value.relationships === undefined ||
				value.remove_previous_relationships === true,
			'relationships goes with remove_previous_relationships. To add only, use constituents.update',
		)
		.refine(
			(value) =>
				value.class_affiliations === undefined ||
				value.remove_previous_class_affiliations === true,
			'class_affiliations goes with remove_previous_class_affiliations. To add only, use constituents.update',
		)
		.refine(
			(value) =>
				value.groups === undefined || value.remove_previous_groups === true,
			'groups goes with remove_previous_groups. To add only, use constituents.update',
		),
	'constituents.delete': z.strictObject({ id: segment.describe('Its id.') }),
	'contactReports.listForConstituent': z.strictObject({
		constituent_id: segment.describe(
			'Id of the constituent, from constituents.search.',
		),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to give. Left out, it is 25.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip: next_item of the page before.'),
	}),
	'contactReports.create': z
		.strictObject({
			constituent_id: segment.describe(
				'Id of the constituent, from constituents.search.',
			),
			name: z.string().optional().describe('Name.'),
			contact_report_type_id: id
				.optional()
				.describe('Id from types.get with contact_report_types.'),
			contact_report_type_name: z
				.string()
				.optional()
				.describe(
					'Exact name from types.get with contact_report_types. Give this or the id.',
				),
			original_date: day
				.optional()
				.describe('Day it took place, such as 2026-12-01.'),
			text: z.string().describe('The text.'),
			team_member: z
				.string()
				.optional()
				.describe(
					'Team member: an id or email from teamMembers.list, or first and last name.',
				),
		})
		.refine(
			(value) =>
				value.contact_report_type_id === undefined ||
				value.contact_report_type_name === undefined,
			'Give contact_report_type_id or contact_report_type_name, not both',
		),
	'contactReports.search': z
		.strictObject({
			original_date_from: moment
				.optional()
				.describe('Took place from this moment on.'),
			original_date_to: moment
				.optional()
				.describe('Took place up to this moment.'),
			name: term.optional().describe('Part of the name.'),
			text: term.optional().describe('Part of the text.'),
			contact_report_type_id: idList
				.optional()
				.describe('Ids of types, with commas.'),
			constituent_id: idList
				.optional()
				.describe('Ids of constituents, with commas.'),
			const_keyword: idList
				.optional()
				.describe(
					'The constituent has one of these keywords: ids, with commas.',
				),
			updated_from: moment.optional().describe('Changed from this moment on.'),
			updated_to: moment.optional().describe('Changed up to this moment.'),
			sort: z
				.enum([
					'name',
					'name!',
					'date',
					'date!',
					'constituent_id',
					'constituent_id!',
				])
				.optional()
				.describe(
					'Order of the results. An exclamation mark turns it around: name!.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('How many to give. Left out, it is 25.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many to skip: next_item of the page before.'),
		})
		.refine(
			(value) =>
				[
					value.original_date_from,
					value.original_date_to,
					value.name,
					value.text,
					value.contact_report_type_id,
					value.constituent_id,
					value.const_keyword,
					value.updated_from,
					value.updated_to,
				].some((part) => part !== undefined),
			'Give at least one thing to look for',
		),
	'contactReports.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to give. Left out, it is 25.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip: next_item of the page before.'),
	}),
	'contactReports.get': z.strictObject({ id: segment.describe('Its id.') }),
	'contactReports.update': z
		.strictObject({
			id: segment.describe('Its id.'),
			constituent_id: id
				.optional()
				.describe('Constituent it belongs to: an id from constituents.search.'),
			name: z.string().optional().describe('Name.'),
			contact_report_type_id: id
				.optional()
				.describe('Id from types.get with contact_report_types.'),
			contact_report_type_name: z
				.string()
				.optional()
				.describe(
					'Exact name from types.get with contact_report_types. Give this or the id.',
				),
			original_date: day
				.optional()
				.describe('Day it took place, such as 2026-12-01.'),
			text: z.string().optional().describe('The text.'),
			team_member: z
				.string()
				.optional()
				.describe(
					'Team member: an id or email from teamMembers.list, or first and last name.',
				),
		})
		.refine(
			({ id: record, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(value) =>
				value.contact_report_type_id === undefined ||
				value.contact_report_type_name === undefined,
			'Give contact_report_type_id or contact_report_type_name, not both',
		),
	'contactReports.delete': z.strictObject({ id: segment.describe('Its id.') }),
	'emailAddresses.list': z.strictObject({
		constituent_id: segment.describe(
			'Id of the constituent, from constituents.search.',
		),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to give. Left out, it is 25.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip: next_item of the page before.'),
	}),
	'emailAddresses.create': z
		.strictObject({
			constituent_id: segment.describe(
				'Id of the constituent, from constituents.search.',
			),
			address: z.string().describe('Email Address.'),
			email_address_type_id: id
				.optional()
				.describe('Id from types.get with email_address_types.'),
			email_type_name: z
				.string()
				.optional()
				.describe(
					'Exact name from types.get with email_address_types. Give this or the id.',
				),
			is_preferred: z
				.boolean()
				.optional()
				.describe('true makes it the one that is used first.'),
			not_current: z
				.boolean()
				.optional()
				.describe('true when it is no longer in use.'),
		})
		.refine(
			(value) =>
				value.email_address_type_id === undefined ||
				value.email_type_name === undefined,
			'Give email_address_type_id or email_type_name, not both',
		),
	'emailAddresses.get': z.strictObject({ id: segment.describe('Its id.') }),
	'emailAddresses.update': z
		.strictObject({
			id: segment.describe('Its id.'),
			address: z.string().optional().describe('Email Address.'),
			email_address_type_id: id
				.optional()
				.describe('Id from types.get with email_address_types.'),
			email_type_name: z
				.string()
				.optional()
				.describe(
					'Exact name from types.get with email_address_types. Give this or the id.',
				),
			is_preferred: z
				.boolean()
				.optional()
				.describe('true makes it the one that is used first.'),
			not_current: z
				.boolean()
				.optional()
				.describe('true when it is no longer in use.'),
		})
		.refine(
			({ id: record, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(value) =>
				value.email_address_type_id === undefined ||
				value.email_type_name === undefined,
			'Give email_address_type_id or email_type_name, not both',
		),
	'emailAddresses.delete': z.strictObject({ id: segment.describe('Its id.') }),
	'events.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to give. Left out, it is 25.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip: next_item of the page before.'),
	}),
	'events.create': z
		.strictObject({
			name: z.string().describe('Name.'),
			campaign_id: id.optional().describe('Id from campaigns.list.'),
			campaign_name: z
				.string()
				.optional()
				.describe('Exact name from campaigns.list. Give this or the id.'),
			description: z.string().optional().describe('Description.'),
			date: day.optional().describe('Date.'),
			end_date: day.optional().describe('End Date.'),
			financial_goal: amount
				.optional()
				.describe('Amount to raise, such as 10000.'),
			projected_amount: amount
				.optional()
				.describe('Amount you expect, such as 8000.'),
			code: z.string().optional().describe('Short code.'),
			event_type_id: id.optional().describe('Id from types.list.'),
			event_type_name: z
				.string()
				.optional()
				.describe('Exact name from types.list. Give this or the id.'),
			multi_attend: z
				.boolean()
				.optional()
				.describe('true for an event of several days.'),
			is_active: z
				.boolean()
				.optional()
				.describe(
					'false closes it: it stays in reports and is no longer offered for new gifts.',
				),
		})
		.refine(
			(value) =>
				value.campaign_id === undefined || value.campaign_name === undefined,
			'Give campaign_id or campaign_name, not both',
		)
		.refine(
			(value) =>
				value.event_type_id === undefined ||
				value.event_type_name === undefined,
			'Give event_type_id or event_type_name, not both',
		),
	'events.get': z.strictObject({ id: segment.describe('Its id.') }),
	'events.update': z
		.strictObject({
			id: segment.describe('Its id.'),
			name: z.string().optional().describe('Name.'),
			campaign_id: id.optional().describe('Id from campaigns.list.'),
			campaign_name: z
				.string()
				.optional()
				.describe('Exact name from campaigns.list. Give this or the id.'),
			description: z.string().optional().describe('Description.'),
			date: day.optional().describe('Date.'),
			end_date: day.optional().describe('End Date.'),
			financial_goal: amount
				.optional()
				.describe('Amount to raise, such as 10000.'),
			projected_amount: amount
				.optional()
				.describe('Amount you expect, such as 8000.'),
			code: z.string().optional().describe('Short code.'),
			event_type_id: id.optional().describe('Id from types.list.'),
			event_type_name: z
				.string()
				.optional()
				.describe('Exact name from types.list. Give this or the id.'),
			multi_attend: z
				.boolean()
				.optional()
				.describe('true for an event of several days.'),
			is_active: z
				.boolean()
				.optional()
				.describe(
					'false closes it: it stays in reports and is no longer offered for new gifts.',
				),
		})
		.refine(
			({ id: record, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(value) =>
				value.campaign_id === undefined || value.campaign_name === undefined,
			'Give campaign_id or campaign_name, not both',
		)
		.refine(
			(value) =>
				value.event_type_id === undefined ||
				value.event_type_name === undefined,
			'Give event_type_id or event_type_name, not both',
		),
	'events.delete': z.strictObject({ id: segment.describe('Its id.') }),
	'funds.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to give. Left out, it is 25.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip: next_item of the page before.'),
	}),
	'funds.create': z
		.strictObject({
			name: z.string().describe('Name.'),
			campaign_id: id.optional().describe('Id from campaigns.list.'),
			campaign_name: z
				.string()
				.optional()
				.describe('Exact name from campaigns.list. Give this or the id.'),
			description: z.string().optional().describe('Description.'),
			code: whole.optional().describe('Short code.'),
			financial_goal: amount
				.optional()
				.describe('Amount to raise, such as 10000.'),
			is_active: z
				.boolean()
				.optional()
				.describe(
					'false closes it: it stays in reports and is no longer offered for new gifts.',
				),
		})
		.refine(
			(value) =>
				value.campaign_id === undefined || value.campaign_name === undefined,
			'Give campaign_id or campaign_name, not both',
		),
	'funds.get': z.strictObject({ id: segment.describe('Its id.') }),
	'funds.update': z
		.strictObject({
			id: segment.describe('Its id.'),
			name: z.string().optional().describe('Name.'),
			campaign_id: id.optional().describe('Id from campaigns.list.'),
			campaign_name: z
				.string()
				.optional()
				.describe('Exact name from campaigns.list. Give this or the id.'),
			description: z.string().optional().describe('Description.'),
			code: whole.optional().describe('Short code.'),
			financial_goal: amount
				.optional()
				.describe('Amount to raise, such as 10000.'),
			is_active: z
				.boolean()
				.optional()
				.describe(
					'false closes it: it stays in reports and is no longer offered for new gifts.',
				),
		})
		.refine(
			({ id: record, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(value) =>
				value.campaign_id === undefined || value.campaign_name === undefined,
			'Give campaign_id or campaign_name, not both',
		),
	'funds.delete': z.strictObject({ id: segment.describe('Its id.') }),
	'giftCategories.list': z.strictObject({
		gift_type_id: id
			.optional()
			.describe(
				'Only categories of this gift type: an id from giftTypes.list.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to give. Left out, it is 25.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip: next_item of the page before.'),
	}),
	'giftTypes.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to give. Left out, it is 25.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip: next_item of the page before.'),
	}),
	'gifts.list': z.strictObject({
		constituent_id: segment.describe(
			'Id of the constituent, from constituents.search.',
		),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to give. Left out, it is 25.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip: next_item of the page before.'),
	}),
	'gifts.create': z
		.strictObject({
			constituent_id: segment.describe(
				'Id of the constituent, from constituents.search.',
			),
			external_id: id.optional().describe('Your own id for it.'),
			is_anon: z
				.boolean()
				.optional()
				.describe('true when the donor wants to stay anonymous.'),
			gift_type_id: id.optional().describe('Id from giftTypes.list.'),
			gift_type_name: z
				.string()
				.optional()
				.describe('Exact name from giftTypes.list. Give this or the id.'),
			gift_category_id: id.optional().describe('Id from giftCategories.list.'),
			gift_category_name: z
				.string()
				.optional()
				.describe('Exact name from giftCategories.list. Give this or the id.'),
			campaign_id: id.optional().describe('Id from campaigns.list.'),
			campaign_name: z
				.string()
				.optional()
				.describe('Exact name from campaigns.list. Give this or the id.'),
			fund_id: id.optional().describe('Id from funds.list.'),
			fund_name: z
				.string()
				.optional()
				.describe('Exact name from funds.list. Give this or the id.'),
			appeal_id: id.optional().describe('Id from appeals.list.'),
			appeal_name: z
				.string()
				.optional()
				.describe('Exact name from appeals.list. Give this or the id.'),
			event_id: id.optional().describe('Id from events.list.'),
			event_name: z
				.string()
				.optional()
				.describe('Exact name from events.list. Give this or the id.'),
			received_amount: amount.describe(
				'Amount in the currency of the account, such as 100 or 99.5.',
			),
			received_date: day.describe('Day of the gift, such as 2026-12-01.'),
			payment_type_id: id.optional().describe('Id from paymentTypes.list.'),
			payment_type_name: z
				.string()
				.optional()
				.describe('Exact name from paymentTypes.list. Give this or the id.'),
			check_number: z
				.string()
				.optional()
				.describe('Number of the check, or another reference.'),
			deductible_amount: amount
				.optional()
				.describe(
					'The part of the amount that is tax deductible, in the same unit.',
				),
			in_kind_quantity: amount
				.optional()
				.describe('How many, for an in-kind gift.'),
			note: z.string().optional().describe('A note.'),
			ack_template_name: z
				.string()
				.optional()
				.describe(
					'Name of the acknowledgment template, from mailingTemplates.list, or do_not_ack for none.',
				),
			deposit_date: day.optional().describe('Day it was deposited.'),
			deposited_amount: amount
				.optional()
				.describe('Amount that reached the bank, in the same unit.'),
			parent_gift_id: id.optional().describe('Id from gifts.search.'),
			parent_external_id: id
				.optional()
				.describe('Your own id of the gift this one belongs to.'),
			auto_sync_to_qbo: z
				.boolean()
				.default(false)
				.describe(
					'true puts the gift into the queue for QuickBooks Online, where a person sends it on. Left out, it is false.',
				),
			tribute_name: z
				.string()
				.optional()
				.describe(
					'Honorary - General, Memorial - General, or a tribute of your own.',
				),
			tributee_name: z.string().optional().describe('Who the gift honors.'),
			tribute_dedication: z
				.string()
				.optional()
				.describe('The tribute dedication note/text for a gift.'),
			tribute_recipient_name: z
				.string()
				.optional()
				.describe('Who should be told about the tribute.'),
			tribute_recipient_salutation: z
				.string()
				.optional()
				.describe('How to greet the person who should be told.'),
			tribute_recipient_email: z
				.string()
				.optional()
				.describe('Email address of the person who should be told.'),
			tribute_recipient_address: z
				.string()
				.optional()
				.describe('Postal address of the person who should be told.'),
			tribute_recipient_notification_template: z
				.string()
				.optional()
				.describe('Template for the message to that person.'),
			team_member: z
				.string()
				.optional()
				.describe(
					'Team member: an id or email from teamMembers.list, or first and last name.',
				),
			custom_fields: z
				.array(
					z
						.strictObject({
							name: z
								.string()
								.optional()
								.describe(
									'Name of the custom field. Give this, the key or the id.',
								),
							key: z
								.string()
								.optional()
								.describe('Key of it, a short name without spaces.'),
							remove_previous_values: z
								.boolean()
								.optional()
								.describe('true takes away the values this field has now.'),
							values: z
								.array(
									z.union([
										z.strictObject({
											id: id.describe('Id of the value, from keywords.list.'),
										}),
										z.strictObject({
											name: z
												.string()
												.min(1)
												.describe('Exact name of the value.'),
										}),
									]),
								)
								.min(1)
								.describe(
									'The values. Give the id or the exact name of each: they are keywords of the field.',
								),
							id: id
								.optional()
								.describe('Id of the custom field, from categories.list.'),
						})
						.refine(
							(value) => value.id === undefined || value.name === undefined,
							'Give id or name, not both',
						),
				)
				.min(1)
				.optional()
				.describe(
					'Custom fields with their values. Values you give are added, unless remove_previous_values is true.',
				),
		})
		.refine(
			(value) =>
				value.gift_type_id !== undefined || value.gift_type_name !== undefined,
			'Give gift_type_id or its name',
		)
		.refine(
			(value) =>
				value.gift_type_id === undefined || value.gift_type_name === undefined,
			'Give gift_type_id or gift_type_name, not both',
		)
		.refine(
			(value) =>
				value.gift_category_id === undefined ||
				value.gift_category_name === undefined,
			'Give gift_category_id or gift_category_name, not both',
		)
		.refine(
			(value) =>
				value.campaign_id === undefined || value.campaign_name === undefined,
			'Give campaign_id or campaign_name, not both',
		)
		.refine(
			(value) => value.fund_id === undefined || value.fund_name === undefined,
			'Give fund_id or fund_name, not both',
		)
		.refine(
			(value) =>
				value.appeal_id === undefined || value.appeal_name === undefined,
			'Give appeal_id or appeal_name, not both',
		)
		.refine(
			(value) => value.event_id === undefined || value.event_name === undefined,
			'Give event_id or event_name, not both',
		)
		.refine(
			(value) =>
				value.payment_type_id === undefined ||
				value.payment_type_name === undefined,
			'Give payment_type_id or payment_type_name, not both',
		),
	'gifts.search': z
		.strictObject({
			date_from: day.optional().describe('Given from this day on.'),
			date_to: day.optional().describe('Given up to this day.'),
			gift_types: picked
				.optional()
				.describe(
					'in|1,7 for these gift types, ni|1,7 for all others. Ids are in giftTypes.list.',
				),
			gift_amount: range
				.optional()
				.describe(
					'Amount: gte|100 for at least, lte|100 for at most, eq|100 for exactly, btw|100|1000 for between.',
				),
			payment_types: pickedOrNone
				.optional()
				.describe(
					'in|3,4, ni|3,4, or bl for none. Ids are in paymentTypes.list.',
				),
			campaigns: pickedOrNone
				.optional()
				.describe('in|3,4, ni|3,4, or bl for none. Ids are in campaigns.list.'),
			funds: pickedOrNone
				.optional()
				.describe('in|3,4, ni|3,4, or bl for none. Ids are in funds.list.'),
			appeals: pickedOrNone
				.optional()
				.describe('in|3,4, ni|3,4, or bl for none. Ids are in appeals.list.'),
			appeal_types: picked
				.optional()
				.describe('in|3,4 or ni|3,4, by the type of the appeal.'),
			events: pickedOrNone
				.optional()
				.describe('in|3,4, ni|3,4, or bl for none. Ids are in events.list.'),
			event_types: picked
				.optional()
				.describe('in|3,4 or ni|3,4, by the type of the event.'),
			categories: pickedOrNone
				.optional()
				.describe(
					'in|3,4, ni|3,4, or bl for none. Ids are in giftCategories.list.',
				),
			constituent_type: z
				.enum(['0', '1'])
				.optional()
				.describe('0 for gifts of people, 1 for gifts of organizations.'),
			gift_ids: idList.optional().describe('Ids of gifts, with commas.'),
			external_gift_ids: term
				.optional()
				.describe(
					'Your own ids, with commas: in|A1,A2. ni for all others, bl for blank, nb for not blank.',
				),
			created_from: moment.optional().describe('Entered from this moment on.'),
			created_to: moment.optional().describe('Entered up to this moment.'),
			updated_from: moment.optional().describe('Changed from this moment on.'),
			updated_to: moment.optional().describe('Changed up to this moment.'),
			expand: z
				.array(
					z.enum([
						'external_constituent_id',
						'constituent_is_org',
						'first_name',
						'last_name',
						'org_name',
						'phone_numbers',
						'email_addresses',
						'street_addresses',
					]),
				)
				.min(1)
				.optional()
				.describe('What to add to each result.'),
			sort: z
				.enum([
					'name',
					'name!',
					'gift_amount',
					'gift_amount!',
					'date',
					'date!',
					'date_created',
					'date_created!',
					'date_updated',
					'date_updated!',
					'fund',
					'fund!',
					'appeal',
					'appeal!',
					'campaign',
					'campaign!',
					'gift_type',
					'gift_type!',
				])
				.optional()
				.describe(
					'Order of the results. An exclamation mark turns it around: name!.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('How many to give. Left out, it is 25.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many to skip: next_item of the page before.'),
		})
		.refine(
			(value) =>
				[
					value.date_from,
					value.date_to,
					value.gift_types,
					value.gift_amount,
					value.payment_types,
					value.campaigns,
					value.funds,
					value.appeals,
					value.appeal_types,
					value.events,
					value.event_types,
					value.categories,
					value.constituent_type,
					value.gift_ids,
					value.external_gift_ids,
					value.created_from,
					value.created_to,
					value.updated_from,
					value.updated_to,
				].some((part) => part !== undefined),
			'Give at least one thing to look for',
		),
	'gifts.get': z.strictObject({ id: segment.describe('Its id.') }),
	'gifts.update': z
		.strictObject({
			id: segment.describe('Its id.'),
			external_id: id.optional().describe('Your own id for it.'),
			is_anon: z
				.boolean()
				.optional()
				.describe('true when the donor wants to stay anonymous.'),
			gift_type_id: id.optional().describe('Id from giftTypes.list.'),
			gift_type_name: z
				.string()
				.optional()
				.describe('Exact name from giftTypes.list. Give this or the id.'),
			gift_category_id: id.optional().describe('Id from giftCategories.list.'),
			gift_category_name: z
				.string()
				.optional()
				.describe('Exact name from giftCategories.list. Give this or the id.'),
			campaign_id: id.optional().describe('Id from campaigns.list.'),
			campaign_name: z
				.string()
				.optional()
				.describe('Exact name from campaigns.list. Give this or the id.'),
			fund_id: id.optional().describe('Id from funds.list.'),
			fund_name: z
				.string()
				.optional()
				.describe('Exact name from funds.list. Give this or the id.'),
			appeal_id: id.optional().describe('Id from appeals.list.'),
			appeal_name: z
				.string()
				.optional()
				.describe('Exact name from appeals.list. Give this or the id.'),
			event_id: id.optional().describe('Id from events.list.'),
			event_name: z
				.string()
				.optional()
				.describe('Exact name from events.list. Give this or the id.'),
			received_amount: amount
				.optional()
				.describe(
					'Amount in the currency of the account, such as 100 or 99.5.',
				),
			received_date: day
				.optional()
				.describe('Day of the gift, such as 2026-12-01.'),
			payment_type_id: id.optional().describe('Id from paymentTypes.list.'),
			payment_type_name: z
				.string()
				.optional()
				.describe('Exact name from paymentTypes.list. Give this or the id.'),
			check_number: z
				.string()
				.optional()
				.describe('Number of the check, or another reference.'),
			deductible_amount: amount
				.optional()
				.describe(
					'The part of the amount that is tax deductible, in the same unit.',
				),
			in_kind_quantity: amount
				.optional()
				.describe('How many, for an in-kind gift.'),
			note: z.string().optional().describe('A note.'),
			ack_template_name: z
				.string()
				.optional()
				.describe(
					'Name of the acknowledgment template, from mailingTemplates.list, or do_not_ack for none.',
				),
			deposit_date: day.optional().describe('Day it was deposited.'),
			deposited_amount: amount
				.optional()
				.describe('Amount that reached the bank, in the same unit.'),
			parent_gift_id: id.optional().describe('Id from gifts.search.'),
			parent_external_id: id
				.optional()
				.describe('Your own id of the gift this one belongs to.'),
			auto_sync_to_qbo: z
				.boolean()
				.optional()
				.describe(
					'true puts the gift into the queue for QuickBooks Online, where a person sends it on.',
				),
			tribute_name: z
				.string()
				.optional()
				.describe(
					'Honorary - General, Memorial - General, or a tribute of your own.',
				),
			tributee_name: z.string().optional().describe('Who the gift honors.'),
			tribute_dedication: z
				.string()
				.optional()
				.describe('The tribute dedication note/text for a gift.'),
			tribute_recipient_name: z
				.string()
				.optional()
				.describe('Who should be told about the tribute.'),
			tribute_recipient_salutation: z
				.string()
				.optional()
				.describe('How to greet the person who should be told.'),
			tribute_recipient_email: z
				.string()
				.optional()
				.describe('Email address of the person who should be told.'),
			tribute_recipient_address: z
				.string()
				.optional()
				.describe('Postal address of the person who should be told.'),
			tribute_recipient_notification_template: z
				.string()
				.optional()
				.describe('Template for the message to that person.'),
			team_member: z
				.string()
				.optional()
				.describe(
					'Team member: an id or email from teamMembers.list, or first and last name.',
				),
			custom_fields: z
				.array(
					z
						.strictObject({
							name: z
								.string()
								.optional()
								.describe(
									'Name of the custom field. Give this, the key or the id.',
								),
							key: z
								.string()
								.optional()
								.describe('Key of it, a short name without spaces.'),
							remove_previous_values: z
								.boolean()
								.optional()
								.describe('true takes away the values this field has now.'),
							values: z
								.array(
									z.union([
										z.strictObject({
											id: id.describe('Id of the value, from keywords.list.'),
										}),
										z.strictObject({
											name: z
												.string()
												.min(1)
												.describe('Exact name of the value.'),
										}),
									]),
								)
								.min(1)
								.describe(
									'The values. Give the id or the exact name of each: they are keywords of the field.',
								),
							id: id
								.optional()
								.describe('Id of the custom field, from categories.list.'),
						})
						.refine(
							(value) => value.id === undefined || value.name === undefined,
							'Give id or name, not both',
						),
				)
				.min(1)
				.optional()
				.describe(
					'Custom fields with their values. Values you give are added, unless remove_previous_values is true.',
				),
		})
		.refine(
			({ id: record, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(value) =>
				value.gift_type_id === undefined || value.gift_type_name === undefined,
			'Give gift_type_id or gift_type_name, not both',
		)
		.refine(
			(value) =>
				value.gift_category_id === undefined ||
				value.gift_category_name === undefined,
			'Give gift_category_id or gift_category_name, not both',
		)
		.refine(
			(value) =>
				value.campaign_id === undefined || value.campaign_name === undefined,
			'Give campaign_id or campaign_name, not both',
		)
		.refine(
			(value) => value.fund_id === undefined || value.fund_name === undefined,
			'Give fund_id or fund_name, not both',
		)
		.refine(
			(value) =>
				value.appeal_id === undefined || value.appeal_name === undefined,
			'Give appeal_id or appeal_name, not both',
		)
		.refine(
			(value) => value.event_id === undefined || value.event_name === undefined,
			'Give event_id or event_name, not both',
		)
		.refine(
			(value) =>
				value.payment_type_id === undefined ||
				value.payment_type_name === undefined,
			'Give payment_type_id or payment_type_name, not both',
		),
	'gifts.delete': z.strictObject({ id: segment.describe('Its id.') }),
	'groupMemberships.get': z.strictObject({ id: segment.describe('Its id.') }),
	'groupMemberships.update': z
		.strictObject({
			id: segment.describe('Its id.'),
			constituent_id: id
				.optional()
				.describe('Constituent it belongs to: an id from constituents.search.'),
			group_id: id.optional().describe('Id from groups.list.'),
			group_name: z
				.string()
				.optional()
				.describe('Exact name from groups.list. Give this or the id.'),
			date_start: day.optional().describe('First day.'),
			date_end: day.optional().describe('Last day.'),
			is_current: z
				.boolean()
				.optional()
				.describe('Whether they are in the group now.'),
		})
		.refine(
			({ id: record, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(value) => value.group_id === undefined || value.group_name === undefined,
			'Give group_id or group_name, not both',
		),
	'groupMemberships.delete': z.strictObject({
		id: segment.describe('Its id.'),
	}),
	'groupMemberships.list': z.strictObject({
		constituent_id: segment.describe(
			'Id of the constituent, from constituents.search.',
		),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to give. Left out, it is 25.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip: next_item of the page before.'),
	}),
	'groupMemberships.create': z
		.strictObject({
			constituent_id: segment.describe(
				'Id of the constituent, from constituents.search.',
			),
			group_id: id.optional().describe('Id from groups.list.'),
			group_name: z
				.string()
				.optional()
				.describe('Exact name from groups.list. Give this or the id.'),
			date_start: day.optional().describe('First day.'),
			date_end: day.optional().describe('Last day.'),
			is_current: z
				.boolean()
				.optional()
				.describe('Whether they are in the group now.'),
		})
		.refine(
			(value) => value.group_id !== undefined || value.group_name !== undefined,
			'Give group_id or its name',
		)
		.refine(
			(value) => value.group_id === undefined || value.group_name === undefined,
			'Give group_id or group_name, not both',
		),
	'groups.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to give. Left out, it is 25.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip: next_item of the page before.'),
	}),
	'groups.create': z.strictObject({
		name: z.string().describe('Name.'),
		key: z
			.string()
			.optional()
			.describe('Key of it, a short name without spaces.'),
		ordinal: whole.optional().describe('Place in the list.'),
	}),
	'groups.get': z.strictObject({ id: segment.describe('Its id.') }),
	'groups.update': z
		.strictObject({
			id: segment.describe('Its id.'),
			name: z.string().optional().describe('Name.'),
			key: z
				.string()
				.optional()
				.describe('Key of it, a short name without spaces.'),
			ordinal: whole.optional().describe('Place in the list.'),
		})
		.refine(
			({ id: record, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		),
	'groups.delete': z.strictObject({ id: segment.describe('Its id.') }),
	'invitations.listForConstituent': z.strictObject({
		constituent_id: segment.describe(
			'Id of the constituent, from constituents.search.',
		),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to give. Left out, it is 25.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip: next_item of the page before.'),
	}),
	'invitations.listForEvent': z.strictObject({
		event_id: segment.describe('Id of the event, from events.list.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to give. Left out, it is 25.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip: next_item of the page before.'),
	}),
	'invitations.create': z
		.strictObject({
			event_id: segment.describe('Id of the event, from events.list.'),
			constituent_id: id
				.optional()
				.describe('Constituent it belongs to: an id from constituents.search.'),
			parent_invitation_id: id
				.optional()
				.describe('Id from invitations.listForEvent.'),
			notes: z.string().optional().describe('Notes.'),
			rsvp: rsvp.optional().describe('1 yes, 2 no, 3 maybe, 4 unknown.'),
			attended: whole
				.optional()
				.describe(
					'Whether they came, as a number. invitations.get shows the values in use.',
				),
			assigned_to: z
				.number()
				.int()
				.optional()
				.describe(
					'Team member this is assigned to: an id from teamMembers.list.',
				),
			attendee_names: z
				.string()
				.optional()
				.describe('Names of the people who come.'),
			guest_first_name: z
				.string()
				.optional()
				.describe('First name of the guest.'),
			guest_last_name: z
				.string()
				.optional()
				.describe('Last name of the guest.'),
			is_a_guest: z
				.boolean()
				.optional()
				.describe(
					'true for a guest of someone on the list. Give parent_invitation_id too.',
				),
			attendances: z
				.array(
					z.strictObject({
						date: day.describe('Attendance date.'),
						notes: z.string().optional().describe('Notes.'),
					}),
				)
				.min(1)
				.optional()
				.describe('The days they came.'),
			custom_fields: z
				.array(
					z
						.strictObject({
							name: z
								.string()
								.optional()
								.describe(
									'Name of the custom field. Give this, the key or the id.',
								),
							key: z
								.string()
								.optional()
								.describe('Key of it, a short name without spaces.'),
							remove_previous_values: z
								.boolean()
								.optional()
								.describe('true takes away the values this field has now.'),
							values: z
								.array(
									z.union([
										z.strictObject({
											id: id.describe('Id of the value, from keywords.list.'),
										}),
										z.strictObject({
											name: z
												.string()
												.min(1)
												.describe('Exact name of the value.'),
										}),
									]),
								)
								.min(1)
								.describe(
									'The values. Give the id or the exact name of each: they are keywords of the field.',
								),
							id: id
								.optional()
								.describe('Id of the custom field, from categories.list.'),
						})
						.refine(
							(value) => value.id === undefined || value.name === undefined,
							'Give id or name, not both',
						),
				)
				.min(1)
				.optional()
				.describe(
					'Custom fields with their values. Values you give are added, unless remove_previous_values is true.',
				),
			custom_attrs: z
				.array(
					z.strictObject({
						key: z
							.string()
							.optional()
							.describe('Key of it, a short name without spaces.'),
						value: z.string().describe('Value.'),
					}),
				)
				.min(1)
				.optional()
				.describe('Custom attributes with their values.'),
		})
		.refine(
			(value) =>
				(value.is_a_guest === true) ===
				(value.parent_invitation_id !== undefined),
			'is_a_guest true and parent_invitation_id go together',
		)
		.refine(
			(value) => value.is_a_guest || value.constituent_id !== undefined,
			'Give constituent_id, or a guest with parent_invitation_id',
		),
	'invitations.get': z.strictObject({ id: segment.describe('Its id.') }),
	'invitations.update': z
		.strictObject({
			id: segment.describe('Its id.'),
			constituent_id: id
				.optional()
				.describe('Constituent it belongs to: an id from constituents.search.'),
			parent_invitation_id: id
				.optional()
				.describe('Id from invitations.listForEvent.'),
			notes: z.string().optional().describe('Notes.'),
			rsvp: rsvp.optional().describe('1 yes, 2 no, 3 maybe, 4 unknown.'),
			attended: whole
				.optional()
				.describe(
					'Whether they came, as a number. invitations.get shows the values in use.',
				),
			assigned_to: z
				.number()
				.int()
				.optional()
				.describe(
					'Team member this is assigned to: an id from teamMembers.list.',
				),
			attendee_names: z
				.string()
				.optional()
				.describe('Names of the people who come.'),
			guest_first_name: z
				.string()
				.optional()
				.describe('First name of the guest.'),
			guest_last_name: z
				.string()
				.optional()
				.describe('Last name of the guest.'),
			is_a_guest: z
				.boolean()
				.optional()
				.describe(
					'true for a guest of someone on the list. Give parent_invitation_id too.',
				),
			attendances: z
				.array(
					z.strictObject({
						date: day.describe('Attendance date.'),
						notes: z.string().optional().describe('Notes.'),
					}),
				)
				.min(1)
				.optional()
				.describe('The days they came.'),
			custom_fields: z
				.array(
					z
						.strictObject({
							name: z
								.string()
								.optional()
								.describe(
									'Name of the custom field. Give this, the key or the id.',
								),
							key: z
								.string()
								.optional()
								.describe('Key of it, a short name without spaces.'),
							remove_previous_values: z
								.boolean()
								.optional()
								.describe('true takes away the values this field has now.'),
							values: z
								.array(
									z.union([
										z.strictObject({
											id: id.describe('Id of the value, from keywords.list.'),
										}),
										z.strictObject({
											name: z
												.string()
												.min(1)
												.describe('Exact name of the value.'),
										}),
									]),
								)
								.min(1)
								.describe(
									'The values. Give the id or the exact name of each: they are keywords of the field.',
								),
							id: id
								.optional()
								.describe('Id of the custom field, from categories.list.'),
						})
						.refine(
							(value) => value.id === undefined || value.name === undefined,
							'Give id or name, not both',
						),
				)
				.min(1)
				.optional()
				.describe(
					'Custom fields with their values. Values you give are added, unless remove_previous_values is true.',
				),
			custom_attrs: z
				.array(
					z.strictObject({
						key: z
							.string()
							.optional()
							.describe('Key of it, a short name without spaces.'),
						value: z.string().describe('Value.'),
					}),
				)
				.min(1)
				.optional()
				.describe('Custom attributes with their values.'),
		})
		.refine(
			({ id: record, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		),
	'invitations.delete': z.strictObject({ id: segment.describe('Its id.') }),
	'keywords.list': z.strictObject({
		category_id: segment.describe('Id of the category, from categories.list.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to give. Left out, it is 25.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip: next_item of the page before.'),
	}),
	'keywords.create': z.strictObject({
		category_id: segment.describe('Id of the category, from categories.list.'),
		name: z.string().describe('Name.'),
		description: z.string().optional().describe('Description.'),
		short_code: z.string().optional().describe('Short code.'),
		ordinal: whole.optional().describe('Place in the list.'),
		removable: z.boolean().optional().describe('Whether people can delete it.'),
		can_change: z
			.boolean()
			.optional()
			.describe('Whether people can rename it.'),
		can_select: z
			.boolean()
			.optional()
			.describe('Whether people can choose it.'),
	}),
	'constituents.addKeyword': z.strictObject({
		constituent_id: segment.describe(
			'Id of the constituent, from constituents.search.',
		),
		id: id.describe('Id of the keyword, from keywords.list.'),
	}),
	'constituents.removeKeyword': z.strictObject({
		id: segment.describe('Id of the keyword.'),
		constituent_id: segment.describe(
			'Id of the constituent, from constituents.search.',
		),
	}),
	'keywords.get': z.strictObject({
		id: segment.describe('Id of the keyword.'),
	}),
	'keywords.update': z
		.strictObject({
			id: segment.describe('Id of the keyword.'),
			category_id: id.optional().describe('Id from categories.list.'),
			name: z.string().optional().describe('Name.'),
			description: z.string().optional().describe('Description.'),
			short_code: z.string().optional().describe('Short code.'),
			ordinal: whole.optional().describe('Place in the list.'),
			removable: z
				.boolean()
				.optional()
				.describe('Whether people can delete it.'),
			can_change: z
				.boolean()
				.optional()
				.describe('Whether people can rename it.'),
			can_select: z
				.boolean()
				.optional()
				.describe('Whether people can choose it.'),
		})
		.refine(
			({ id: record, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		),
	'keywords.deactivate': z.strictObject({
		id: segment.describe('Id of the keyword.'),
	}),
	'keywords.delete': z.strictObject({
		id: segment.describe('Id of the keyword.'),
		permanent: z.literal(1).default(1).describe('Always 1: for good.'),
	}),
	'lists.search': z
		.strictObject({
			name: term.optional().describe('Part of the name.'),
			list_type_id: idList.optional().describe('Id of the list type.'),
			is_favorite: z
				.enum(['true', 'false'])
				.optional()
				.describe('true for favorites, false for the others.'),
			sort: z
				.enum([
					'name',
					'name!',
					'updated_at',
					'updated_at!',
					'is_favorite',
					'is_favorite!',
				])
				.optional()
				.describe(
					'Order of the results. An exclamation mark turns it around: name!.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('How many to give. Left out, it is 25.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many to skip: next_item of the page before.'),
		})
		.refine(
			(value) =>
				[value.name, value.list_type_id, value.is_favorite].some(
					(part) => part !== undefined,
				),
			'Give at least one thing to look for',
		),
	'lists.list': z.strictObject({
		sort: z
			.enum([
				'name',
				'name!',
				'updated_at',
				'updated_at!',
				'is_favorite',
				'is_favorite!',
			])
			.optional()
			.describe(
				'Order of the results. An exclamation mark turns it around: name!.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to give. Left out, it is 25.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip: next_item of the page before.'),
	}),
	'mailingTemplates.list': z.strictObject({
		mailing_type_id: id
			.optional()
			.describe('Only templates of this kind. mailing_type_id is in the list.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to give. Left out, it is 25.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip: next_item of the page before.'),
	}),
	'membershipLevels.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to give. Left out, it is 25.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip: next_item of the page before.'),
	}),
	'membershipLevels.create': z.strictObject({
		name: z.string().describe('Name.'),
		ordinal: whole.optional().describe('Place in the list.'),
	}),
	'membershipLevels.get': z.strictObject({ id: segment.describe('Its id.') }),
	'membershipLevels.update': z
		.strictObject({
			id: segment.describe('Its id.'),
			name: z.string().optional().describe('Name.'),
			ordinal: whole.optional().describe('Place in the list.'),
		})
		.refine(
			({ id: record, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		),
	'membershipLevels.delete': z.strictObject({
		id: segment.describe('Its id.'),
	}),
	'memberships.list': z.strictObject({
		constituent_id: segment.describe(
			'Id of the constituent, from constituents.search.',
		),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to give. Left out, it is 25.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip: next_item of the page before.'),
	}),
	'memberships.create': z
		.strictObject({
			constituent_id: segment.describe(
				'Id of the constituent, from constituents.search.',
			),
			membership_level_id: id
				.optional()
				.describe('Id from membershipLevels.list.'),
			membership_level_name: z
				.string()
				.optional()
				.describe(
					'Exact name from membershipLevels.list. Give this or the id.',
				),
			date_start: day.optional().describe('First day.'),
			finish_date: day.optional().describe('Last day of the membership.'),
			note: z.string().optional().describe('A note.'),
		})
		.refine(
			(value) =>
				value.membership_level_id !== undefined ||
				value.membership_level_name !== undefined,
			'Give membership_level_id or its name',
		)
		.refine(
			(value) =>
				value.membership_level_id === undefined ||
				value.membership_level_name === undefined,
			'Give membership_level_id or membership_level_name, not both',
		),
	'memberships.get': z.strictObject({ id: segment.describe('Its id.') }),
	'memberships.update': z
		.strictObject({
			id: segment.describe('Its id.'),
			membership_level_id: id
				.optional()
				.describe('Id from membershipLevels.list.'),
			membership_level_name: z
				.string()
				.optional()
				.describe(
					'Exact name from membershipLevels.list. Give this or the id.',
				),
			date_start: day.optional().describe('First day.'),
			finish_date: day.optional().describe('Last day of the membership.'),
			note: z.string().optional().describe('A note.'),
		})
		.refine(
			({ id: record, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(value) =>
				value.membership_level_id === undefined ||
				value.membership_level_name === undefined,
			'Give membership_level_id or membership_level_name, not both',
		),
	'memberships.delete': z.strictObject({ id: segment.describe('Its id.') }),
	'notes.listForConstituent': z.strictObject({
		constituent_id: segment.describe(
			'Id of the constituent, from constituents.search.',
		),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to give. Left out, it is 25.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip: next_item of the page before.'),
	}),
	'notes.create': z
		.strictObject({
			constituent_id: segment.describe(
				'Id of the constituent, from constituents.search.',
			),
			note_type_id: id
				.optional()
				.describe('Id from types.get with note_types.'),
			note_type_name: z
				.string()
				.optional()
				.describe(
					'Exact name from types.get with note_types. Give this or the id.',
				),
			text: z.string().describe('The text.'),
			external_id: id.optional().describe('Your own id for it.'),
			original_date: day.describe('Day it took place, such as 2026-12-01.'),
		})
		.refine(
			(value) =>
				value.note_type_id === undefined || value.note_type_name === undefined,
			'Give note_type_id or note_type_name, not both',
		),
	'notes.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to give. Left out, it is 25.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip: next_item of the page before.'),
	}),
	'notes.get': z.strictObject({ id: segment.describe('Its id.') }),
	'notes.update': z
		.strictObject({
			id: segment.describe('Its id.'),
			constituent_id: id
				.optional()
				.describe('Constituent it belongs to: an id from constituents.search.'),
			note_type_id: id
				.optional()
				.describe('Id from types.get with note_types.'),
			note_type_name: z
				.string()
				.optional()
				.describe(
					'Exact name from types.get with note_types. Give this or the id.',
				),
			text: z.string().optional().describe('The text.'),
			external_id: id.optional().describe('Your own id for it.'),
			original_date: day
				.optional()
				.describe('Day it took place, such as 2026-12-01.'),
		})
		.refine(
			({ id: record, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(value) =>
				value.note_type_id === undefined || value.note_type_name === undefined,
			'Give note_type_id or note_type_name, not both',
		),
	'notes.delete': z.strictObject({ id: segment.describe('Its id.') }),
	'paymentTypes.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to give. Left out, it is 25.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip: next_item of the page before.'),
	}),
	'phoneNumbers.list': z.strictObject({
		constituent_id: segment.describe(
			'Id of the constituent, from constituents.search.',
		),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to give. Left out, it is 25.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip: next_item of the page before.'),
	}),
	'phoneNumbers.create': z
		.strictObject({
			constituent_id: segment.describe(
				'Id of the constituent, from constituents.search.',
			),
			number: z.string().describe('Phone Number.'),
			phone_number_type_id: id
				.optional()
				.describe('Id from types.get with phone_number_types.'),
			phone_type_name: z
				.string()
				.optional()
				.describe(
					'Exact name from types.get with phone_number_types. Give this or the id.',
				),
			is_preferred: z
				.boolean()
				.optional()
				.describe('true makes it the one that is used first.'),
			not_current: z
				.boolean()
				.optional()
				.describe('true when it is no longer in use.'),
		})
		.refine(
			(value) =>
				value.phone_number_type_id === undefined ||
				value.phone_type_name === undefined,
			'Give phone_number_type_id or phone_type_name, not both',
		),
	'phoneNumbers.get': z.strictObject({ id: segment.describe('Its id.') }),
	'phoneNumbers.update': z
		.strictObject({
			id: segment.describe('Its id.'),
			number: z.string().optional().describe('Phone Number.'),
			phone_number_type_id: id
				.optional()
				.describe('Id from types.get with phone_number_types.'),
			phone_type_name: z
				.string()
				.optional()
				.describe(
					'Exact name from types.get with phone_number_types. Give this or the id.',
				),
			is_preferred: z
				.boolean()
				.optional()
				.describe('true makes it the one that is used first.'),
			not_current: z
				.boolean()
				.optional()
				.describe('true when it is no longer in use.'),
		})
		.refine(
			({ id: record, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(value) =>
				value.phone_number_type_id === undefined ||
				value.phone_type_name === undefined,
			'Give phone_number_type_id or phone_type_name, not both',
		),
	'phoneNumbers.delete': z.strictObject({ id: segment.describe('Its id.') }),
	'relationshipTypes.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to give. Left out, it is 25.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip: next_item of the page before.'),
	}),
	'streetAddresses.list': z.strictObject({
		constituent_id: segment.describe(
			'Id of the constituent, from constituents.search.',
		),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to give. Left out, it is 25.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip: next_item of the page before.'),
	}),
	'streetAddresses.create': z
		.strictObject({
			constituent_id: segment.describe(
				'Id of the constituent, from constituents.search.',
			),
			street: z.string().optional().describe('Street.'),
			street_address_type_id: id
				.optional()
				.describe('Id from types.get with street_address_types.'),
			street_type_name: z
				.string()
				.optional()
				.describe(
					'Exact name from types.get with street_address_types. Give this or the id.',
				),
			city: z.string().optional().describe('City.'),
			state: z.string().optional().describe('State/Province.'),
			postal_code: z.string().optional().describe('Zip/Postal Code.'),
			county: z.string().optional().describe('County.'),
			country: z.string().optional().describe('Country.'),
			seasonal_from: monthDay
				.optional()
				.describe('First day of the season, as month and day: 06-01.'),
			seasonal_to: monthDay
				.optional()
				.describe('Last day of the season, as month and day: 09-15.'),
			seasonal: z
				.boolean()
				.optional()
				.describe('true when they live there for a part of the year.'),
			is_preferred: z
				.boolean()
				.optional()
				.describe('true makes it the one that is used first.'),
			not_current: z
				.boolean()
				.optional()
				.describe('true when it is no longer in use.'),
		})
		.refine(
			(value) =>
				[
					value.street,
					value.city,
					value.state,
					value.postal_code,
					value.country,
				].some((part) => part !== undefined),
			'Give at least a part of the address',
		)
		.refine(
			(value) =>
				value.street_address_type_id === undefined ||
				value.street_type_name === undefined,
			'Give street_address_type_id or street_type_name, not both',
		),
	'streetAddresses.get': z.strictObject({ id: segment.describe('Its id.') }),
	'streetAddresses.update': z
		.strictObject({
			id: segment.describe('Its id.'),
			street: z.string().optional().describe('Street.'),
			street_address_type_id: id
				.optional()
				.describe('Id from types.get with street_address_types.'),
			street_type_name: z
				.string()
				.optional()
				.describe(
					'Exact name from types.get with street_address_types. Give this or the id.',
				),
			city: z.string().optional().describe('City.'),
			state: z.string().optional().describe('State/Province.'),
			postal_code: z.string().optional().describe('Zip/Postal Code.'),
			county: z.string().optional().describe('County.'),
			country: z.string().optional().describe('Country.'),
			seasonal_from: monthDay
				.optional()
				.describe('First day of the season, as month and day: 06-01.'),
			seasonal_to: monthDay
				.optional()
				.describe('Last day of the season, as month and day: 09-15.'),
			seasonal: z
				.boolean()
				.optional()
				.describe('true when they live there for a part of the year.'),
			is_preferred: z
				.boolean()
				.optional()
				.describe('true makes it the one that is used first.'),
			not_current: z
				.boolean()
				.optional()
				.describe('true when it is no longer in use.'),
		})
		.refine(
			({ id: record, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(value) =>
				value.street_address_type_id === undefined ||
				value.street_type_name === undefined,
			'Give street_address_type_id or street_type_name, not both',
		),
	'streetAddresses.delete': z.strictObject({ id: segment.describe('Its id.') }),
	'teamMembers.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to give. Left out, it is 25.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip: next_item of the page before.'),
	}),
	'types.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to give. Left out, it is 25.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip: next_item of the page before.'),
	}),
	'types.get': z.strictObject({
		type: segment.describe('Key of the menu, from types.list.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to give. Left out, it is 25.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip: next_item of the page before.'),
	}),
	'volunteerTimes.listForConstituent': z.strictObject({
		constituent_id: segment.describe(
			'Id of the constituent, from constituents.search.',
		),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to give. Left out, it is 25.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip: next_item of the page before.'),
	}),
	'volunteerTimes.create': z
		.strictObject({
			constituent_id: segment.describe(
				'Id of the constituent, from constituents.search.',
			),
			external_id: id.optional().describe('Your own id for it.'),
			volunteering_category_id: id.optional().describe('Id from types.list.'),
			volunteering_category_name: z
				.string()
				.optional()
				.describe('Exact name from types.list. Give this or the id.'),
			description: z.string().optional().describe('Description.'),
			hours: amount.optional().describe('Hours planned or worked.'),
			date: day.optional().describe('Date.'),
			end_date: day.optional().describe('End Date.'),
			completed_hours: amount.optional().describe('Hours worked.'),
			custom_fields: z
				.array(
					z
						.strictObject({
							name: z
								.string()
								.optional()
								.describe(
									'Name of the custom field. Give this, the key or the id.',
								),
							key: z
								.string()
								.optional()
								.describe('Key of it, a short name without spaces.'),
							remove_previous_values: z
								.boolean()
								.optional()
								.describe('true takes away the values this field has now.'),
							values: z
								.array(
									z.union([
										z.strictObject({
											id: id.describe('Id of the value, from keywords.list.'),
										}),
										z.strictObject({
											name: z
												.string()
												.min(1)
												.describe('Exact name of the value.'),
										}),
									]),
								)
								.min(1)
								.describe(
									'The values. Give the id or the exact name of each: they are keywords of the field.',
								),
							id: id
								.optional()
								.describe('Id of the custom field, from categories.list.'),
						})
						.refine(
							(value) => value.id === undefined || value.name === undefined,
							'Give id or name, not both',
						),
				)
				.min(1)
				.optional()
				.describe(
					'Custom fields with their values. Values you give are added, unless remove_previous_values is true.',
				),
		})
		.refine(
			(value) =>
				value.volunteering_category_id !== undefined ||
				value.volunteering_category_name !== undefined,
			'Give volunteering_category_id or its name',
		)
		.refine(
			(value) =>
				value.volunteering_category_id === undefined ||
				value.volunteering_category_name === undefined,
			'Give volunteering_category_id or volunteering_category_name, not both',
		),
	'volunteerTimes.search': z
		.strictObject({
			date_from: moment.optional().describe('Took place from this moment on.'),
			date_to: moment.optional().describe('Took place up to this moment.'),
			description: term.optional().describe('Part of the description.'),
			volunteering_category_id: idList
				.optional()
				.describe('Ids of categories, with commas.'),
			constituent_id: idList
				.optional()
				.describe('Ids of constituents, with commas.'),
			external_id: term
				.optional()
				.describe(
					'Your own ids: in|A1,A2. ni for all others, bl for blank, nb for not blank.',
				),
			const_keyword: idList
				.optional()
				.describe(
					'The constituent has one of these keywords: ids, with commas.',
				),
			updated_from: moment.optional().describe('Changed from this moment on.'),
			updated_to: moment.optional().describe('Changed up to this moment.'),
			sort: z
				.enum(['date', 'date!', 'constituent_id', 'constituent_id!'])
				.optional()
				.describe(
					'Order of the results. An exclamation mark turns it around: date!.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('How many to give. Left out, it is 25.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many to skip: next_item of the page before.'),
		})
		.refine(
			(value) =>
				[
					value.date_from,
					value.date_to,
					value.description,
					value.volunteering_category_id,
					value.constituent_id,
					value.external_id,
					value.const_keyword,
					value.updated_from,
					value.updated_to,
				].some((part) => part !== undefined),
			'Give at least one thing to look for',
		),
	'volunteerTimes.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to give. Left out, it is 25.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip: next_item of the page before.'),
	}),
	'volunteerTimes.get': z.strictObject({ id: segment.describe('Its id.') }),
	'volunteerTimes.update': z
		.strictObject({
			id: segment.describe('Its id.'),
			constituent_id: id
				.optional()
				.describe('Constituent it belongs to: an id from constituents.search.'),
			external_id: id.optional().describe('Your own id for it.'),
			volunteering_category_id: id.optional().describe('Id from types.list.'),
			volunteering_category_name: z
				.string()
				.optional()
				.describe('Exact name from types.list. Give this or the id.'),
			description: z.string().optional().describe('Description.'),
			hours: amount.optional().describe('Hours planned or worked.'),
			date: day.optional().describe('Date.'),
			end_date: day.optional().describe('End Date.'),
			completed_hours: amount.optional().describe('Hours worked.'),
			custom_fields: z
				.array(
					z
						.strictObject({
							name: z
								.string()
								.optional()
								.describe(
									'Name of the custom field. Give this, the key or the id.',
								),
							key: z
								.string()
								.optional()
								.describe('Key of it, a short name without spaces.'),
							remove_previous_values: z
								.boolean()
								.optional()
								.describe('true takes away the values this field has now.'),
							values: z
								.array(
									z.union([
										z.strictObject({
											id: id.describe('Id of the value, from keywords.list.'),
										}),
										z.strictObject({
											name: z
												.string()
												.min(1)
												.describe('Exact name of the value.'),
										}),
									]),
								)
								.min(1)
								.describe(
									'The values. Give the id or the exact name of each: they are keywords of the field.',
								),
							id: id
								.optional()
								.describe('Id of the custom field, from categories.list.'),
						})
						.refine(
							(value) => value.id === undefined || value.name === undefined,
							'Give id or name, not both',
						),
				)
				.min(1)
				.optional()
				.describe(
					'Custom fields with their values. Values you give are added, unless remove_previous_values is true.',
				),
		})
		.refine(
			({ id: record, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(value) =>
				value.volunteering_category_id === undefined ||
				value.volunteering_category_name === undefined,
			'Give volunteering_category_id or volunteering_category_name, not both',
		),
	'volunteerTimes.delete': z.strictObject({ id: segment.describe('Its id.') }),
	'webAddresses.list': z.strictObject({
		constituent_id: segment.describe(
			'Id of the constituent, from constituents.search.',
		),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to give. Left out, it is 25.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip: next_item of the page before.'),
	}),
	'webAddresses.create': z
		.strictObject({
			constituent_id: segment.describe(
				'Id of the constituent, from constituents.search.',
			),
			url: z.string().describe('Web Address.'),
			web_address_type_id: id
				.optional()
				.describe('Id from types.get with web_address_types.'),
			web_address_type_name: z
				.string()
				.optional()
				.describe(
					'Exact name from types.get with web_address_types. Give this or the id.',
				),
			is_preferred: z
				.boolean()
				.optional()
				.describe('true makes it the one that is used first.'),
		})
		.refine(
			(value) =>
				value.web_address_type_id === undefined ||
				value.web_address_type_name === undefined,
			'Give web_address_type_id or web_address_type_name, not both',
		),
	'webAddresses.get': z.strictObject({ id: segment.describe('Its id.') }),
	'webAddresses.update': z
		.strictObject({
			id: segment.describe('Its id.'),
			url: z.string().optional().describe('Web Address.'),
			web_address_type_id: id
				.optional()
				.describe('Id from types.get with web_address_types.'),
			web_address_type_name: z
				.string()
				.optional()
				.describe(
					'Exact name from types.get with web_address_types. Give this or the id.',
				),
			is_preferred: z
				.boolean()
				.optional()
				.describe('true makes it the one that is used first.'),
		})
		.refine(
			({ id: record, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(value) =>
				value.web_address_type_id === undefined ||
				value.web_address_type_name === undefined,
			'Give web_address_type_id or web_address_type_name, not both',
		),
	'webAddresses.delete': z.strictObject({ id: segment.describe('Its id.') }),
};

export const littlegreenlightEndpointOutputSchemas = {
	'appealRequests.listForAppeal': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(appealRequestsAppealRequestResponseReply),
	}),
	'appealRequests.create': z.looseObject({
		api_version: count.nullish(),
		id: text,
		constituent_id: text.nullish(),
		constituent_name: text.nullish(),
		appeal_id: text.nullish(),
		name: text.nullish(),
		raised: count.nullish(),
		status: text.nullish(),
		ask_amount: count.nullish(),
		assigned_to: count.nullish(),
		custom_fields: z.array(appealRequestsCustomFieldReply).nullish(),
		custom_attrs: z.array(appealRequestsCustomAttrReply).nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'appealRequests.get': z.looseObject({
		api_version: count.nullish(),
		id: text,
		constituent_id: text.nullish(),
		constituent_name: text.nullish(),
		appeal_id: text.nullish(),
		name: text.nullish(),
		raised: count.nullish(),
		status: text.nullish(),
		ask_amount: count.nullish(),
		assigned_to: count.nullish(),
		custom_fields: z.array(appealRequestsCustomFieldReply).nullish(),
		custom_attrs: z.array(appealRequestsCustomAttrReply).nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'appealRequests.update': z.looseObject({
		api_version: count.nullish(),
		id: text,
		constituent_id: text.nullish(),
		constituent_name: text.nullish(),
		appeal_id: text.nullish(),
		name: text.nullish(),
		raised: count.nullish(),
		status: text.nullish(),
		ask_amount: count.nullish(),
		assigned_to: count.nullish(),
		custom_fields: z.array(appealRequestsCustomFieldReply).nullish(),
		custom_attrs: z.array(appealRequestsCustomAttrReply).nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'appealRequests.delete': finished,
	'appealRequests.listForConstituent': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(appealRequestsAppealRequestResponseReply),
	}),
	'appeals.list': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(appealsAppealResponseReply),
	}),
	'appeals.create': z.looseObject({
		api_version: count.nullish(),
		id: text,
		name: text.nullish(),
		campaign_id: text.nullish(),
		campaign_name: text.nullish(),
		description: text.nullish(),
		date: text.nullish(),
		financial_goal: count.nullish(),
		projected_amount: count.nullish(),
		code: text.nullish(),
		cost: count.nullish(),
		appeal_type_id: text.nullish(),
		appeal_type_name: text.nullish(),
		is_active: flag.nullish(),
	}),
	'appeals.get': z.looseObject({
		api_version: count.nullish(),
		id: text,
		name: text.nullish(),
		campaign_id: text.nullish(),
		campaign_name: text.nullish(),
		description: text.nullish(),
		date: text.nullish(),
		financial_goal: count.nullish(),
		projected_amount: count.nullish(),
		code: text.nullish(),
		cost: count.nullish(),
		appeal_type_id: text.nullish(),
		appeal_type_name: text.nullish(),
		is_active: flag.nullish(),
	}),
	'appeals.update': z.looseObject({
		api_version: count.nullish(),
		id: text,
		name: text.nullish(),
		campaign_id: text.nullish(),
		campaign_name: text.nullish(),
		description: text.nullish(),
		date: text.nullish(),
		financial_goal: count.nullish(),
		projected_amount: count.nullish(),
		code: text.nullish(),
		cost: count.nullish(),
		appeal_type_id: text.nullish(),
		appeal_type_name: text.nullish(),
		is_active: flag.nullish(),
	}),
	'appeals.delete': finished,
	'attributes.list': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(attributesAttributeResponseReply),
	}),
	'campaigns.list': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(campaignsCampaignResponseReply),
	}),
	'campaigns.create': z.looseObject({
		api_version: count.nullish(),
		id: text,
		name: text.nullish(),
		description: text.nullish(),
		start_date: text.nullish(),
		end_date: text.nullish(),
		financial_goal: count.nullish(),
		code: text.nullish(),
		is_active: flag.nullish(),
	}),
	'campaigns.get': z.looseObject({
		api_version: count.nullish(),
		id: text,
		name: text.nullish(),
		description: text.nullish(),
		start_date: text.nullish(),
		end_date: text.nullish(),
		financial_goal: count.nullish(),
		code: text.nullish(),
		is_active: flag.nullish(),
	}),
	'campaigns.update': z.looseObject({
		api_version: count.nullish(),
		id: text,
		name: text.nullish(),
		description: text.nullish(),
		start_date: text.nullish(),
		end_date: text.nullish(),
		financial_goal: count.nullish(),
		code: text.nullish(),
		is_active: flag.nullish(),
	}),
	'campaigns.delete': finished,
	'categories.list': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(categoriesCategoryReply),
	}),
	'categories.create': z.looseObject({
		api_version: count.nullish(),
		id: text,
		item_type: text.nullish(),
		name: text.nullish(),
		key: text.nullish(),
		facet_type: text.nullish(),
		ordinal: count.nullish(),
		removable: flag.nullish(),
		editable: flag.nullish(),
		display_format: text.nullish(),
		keywords: z.array(categoriesKeywordResponseReply).nullish(),
	}),
	'categories.get': z.looseObject({
		api_version: count.nullish(),
		id: text,
		item_type: text.nullish(),
		name: text.nullish(),
		key: text.nullish(),
		facet_type: text.nullish(),
		ordinal: count.nullish(),
		removable: flag.nullish(),
		editable: flag.nullish(),
		display_format: text.nullish(),
		keywords: z.array(categoriesKeywordResponseReply).nullish(),
	}),
	'categories.update': z.looseObject({
		api_version: count.nullish(),
		id: text,
		item_type: text.nullish(),
		name: text.nullish(),
		key: text.nullish(),
		facet_type: text.nullish(),
		ordinal: count.nullish(),
		removable: flag.nullish(),
		editable: flag.nullish(),
		display_format: text.nullish(),
		keywords: z.array(categoriesKeywordResponseReply).nullish(),
	}),
	'categories.delete': finished,
	'constituents.listCategories': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(categoriesCategoryReply),
	}),
	'classAffiliationTypes.list': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(classAffiliationTypesClassAffiliationTypeResponseReply),
	}),
	'classAffiliations.list': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(classAffiliationsClassAffiliationResponseReply),
	}),
	'classAffiliations.create': z.looseObject({
		api_version: count.nullish(),
		id: text,
		constituent_id: text.nullish(),
		class_affiliation_type_id: text.nullish(),
		year: count.nullish(),
		note: text.nullish(),
	}),
	'classAffiliations.get': z.looseObject({
		api_version: count.nullish(),
		id: text,
		constituent_id: text.nullish(),
		class_affiliation_type_id: text.nullish(),
		year: count.nullish(),
		note: text.nullish(),
	}),
	'classAffiliations.update': z.looseObject({
		api_version: count.nullish(),
		id: text,
		constituent_id: text.nullish(),
		class_affiliation_type_id: text.nullish(),
		year: count.nullish(),
		note: text.nullish(),
	}),
	'classAffiliations.delete': finished,
	'relationships.list': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		item_type: text.nullish(),
		items: z.array(
			constituentRelationshipsConstituentRelationshipResponseReply,
		),
	}),
	'relationships.create': z.looseObject({
		api_version: count.nullish(),
		id: text,
		relationship_type_id: text.nullish(),
		constituent_id: text.nullish(),
		related_constituent_id: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		auto_soft_credit: flag.nullish(),
		also_acknowledge: flag.nullish(),
		share_address: count.nullish(),
		share_phone: count.nullish(),
	}),
	'relationships.get': z.looseObject({
		api_version: count.nullish(),
		id: text,
		relationship_type_id: text.nullish(),
		constituent_id: text.nullish(),
		related_constituent_id: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		auto_soft_credit: flag.nullish(),
		also_acknowledge: flag.nullish(),
		share_address: count.nullish(),
		share_phone: count.nullish(),
	}),
	'relationships.update': z.looseObject({
		api_version: count.nullish(),
		id: text,
		relationship_type_id: text.nullish(),
		constituent_id: text.nullish(),
		related_constituent_id: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		auto_soft_credit: flag.nullish(),
		also_acknowledge: flag.nullish(),
		share_address: count.nullish(),
		share_phone: count.nullish(),
	}),
	'relationships.delete': finished,
	'constituents.search': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(
			z.looseObject({
				id: text.nullish(),
				external_constituent_id: text.nullish(),
				is_org: flag.nullish(),
				constituent_contact_type_id: text.nullish(),
				constituent_contact_type_name: text.nullish(),
				prefix: text.nullish(),
				first_name: text.nullish(),
				middle_name: text.nullish(),
				last_name: text.nullish(),
				suffix: text.nullish(),
				spouse_name: text.nullish(),
				org_name: text.nullish(),
				job_title: text.nullish(),
				addressee: text.nullish(),
				salutation: text.nullish(),
				sort_name: text.nullish(),
				constituent_interest_level_id: text.nullish(),
				constituent_interest_level_name: text.nullish(),
				constituent_rating_id: text.nullish(),
				constituent_rating_name: text.nullish(),
				is_deceased: flag.nullish(),
				deceased_date: text.nullish(),
				annual_report_name: text.nullish(),
				birthday: text.nullish(),
				gender: text.nullish(),
				maiden_name: text.nullish(),
				nick_name: text.nullish(),
				spouse_nick_name: text.nullish(),
				date_added: text.nullish(),
				alt_salutation: text.nullish(),
				alt_addressee: text.nullish(),
				honorary_name: text.nullish(),
				assistant_name: text.nullish(),
				marital_status_id: text.nullish(),
				marital_status_name: text.nullish(),
				is_anon: flag.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				class_affiliations: z
					.array(constituentsClassAffiliationAggregatedResponseReply)
					.nullish(),
				relationships: z
					.array(constituentsConstituentRelationshipAggregatedResponseReply)
					.nullish(),
				street_addresses: z
					.array(constituentsStreetAddressAggregatedResponseReply)
					.nullish(),
				phone_numbers: z
					.array(constituentsPhoneNumberAggregatedResponseReply)
					.nullish(),
				email_addresses: z
					.array(constituentsEmailAddressAggregatedResponseReply)
					.nullish(),
				web_addresses: z
					.array(constituentsWebAddressAggregatedResponseReply)
					.nullish(),
				categories: z.array(constituentsCategoryReply).nullish(),
				groups: z
					.array(constituentsGroupMembershipAggregatedResponseReply)
					.nullish(),
				memberships: z
					.array(constituentsMembershipAggregatedResponseReply)
					.nullish(),
				custom_attrs: z.array(constituentsCustomAttrReply).nullish(),
			}),
		),
	}),
	'constituents.list': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(constituentsConstituentResponseIndexReply),
	}),
	'constituents.create': z.looseObject({
		api_version: count.nullish(),
		id: text,
		external_constituent_id: text.nullish(),
		is_org: flag.nullish(),
		constituent_contact_type_id: text.nullish(),
		constituent_contact_type_name: text.nullish(),
		prefix: text.nullish(),
		first_name: text.nullish(),
		middle_name: text.nullish(),
		last_name: text.nullish(),
		suffix: text.nullish(),
		spouse_name: text.nullish(),
		org_name: text.nullish(),
		job_title: text.nullish(),
		addressee: text.nullish(),
		salutation: text.nullish(),
		sort_name: text.nullish(),
		constituent_interest_level_id: text.nullish(),
		constituent_interest_level_name: text.nullish(),
		constituent_rating_id: text.nullish(),
		constituent_rating_name: text.nullish(),
		is_deceased: flag.nullish(),
		deceased_date: text.nullish(),
		annual_report_name: text.nullish(),
		birthday: text.nullish(),
		gender: text.nullish(),
		maiden_name: text.nullish(),
		nick_name: text.nullish(),
		spouse_nick_name: text.nullish(),
		date_added: text.nullish(),
		alt_salutation: text.nullish(),
		alt_addressee: text.nullish(),
		honorary_name: text.nullish(),
		assistant_name: text.nullish(),
		marital_status_id: text.nullish(),
		marital_status_name: text.nullish(),
		is_anon: flag.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		class_affiliations: z
			.array(constituentsClassAffiliationAggregatedResponseReply)
			.nullish(),
		relationships: z
			.array(constituentsConstituentRelationshipAggregatedResponseReply)
			.nullish(),
		email_addresses: z
			.array(constituentsEmailAddressAggregatedResponseReply)
			.nullish(),
		phone_numbers: z
			.array(constituentsPhoneNumberAggregatedResponseReply)
			.nullish(),
		street_addresses: z
			.array(constituentsStreetAddressAggregatedResponseReply)
			.nullish(),
		web_addresses: z
			.array(constituentsWebAddressAggregatedResponseReply)
			.nullish(),
		categories: z.array(constituentsCategoryReply).nullish(),
		groups: z
			.array(constituentsGroupMembershipAggregatedResponseReply)
			.nullish(),
		memberships: z
			.array(constituentsMembershipAggregatedResponseReply)
			.nullish(),
		custom_attrs: z.array(constituentsCustomAttrReply).nullish(),
	}),
	'constituents.get': z.looseObject({
		api_version: count.nullish(),
		id: text,
		external_constituent_id: text.nullish(),
		is_org: flag.nullish(),
		constituent_contact_type_id: text.nullish(),
		constituent_contact_type_name: text.nullish(),
		prefix: text.nullish(),
		first_name: text.nullish(),
		middle_name: text.nullish(),
		last_name: text.nullish(),
		suffix: text.nullish(),
		spouse_name: text.nullish(),
		org_name: text.nullish(),
		job_title: text.nullish(),
		addressee: text.nullish(),
		salutation: text.nullish(),
		sort_name: text.nullish(),
		constituent_interest_level_id: text.nullish(),
		constituent_interest_level_name: text.nullish(),
		constituent_rating_id: text.nullish(),
		constituent_rating_name: text.nullish(),
		is_deceased: flag.nullish(),
		deceased_date: text.nullish(),
		annual_report_name: text.nullish(),
		birthday: text.nullish(),
		gender: text.nullish(),
		maiden_name: text.nullish(),
		nick_name: text.nullish(),
		spouse_nick_name: text.nullish(),
		date_added: text.nullish(),
		alt_salutation: text.nullish(),
		alt_addressee: text.nullish(),
		honorary_name: text.nullish(),
		assistant_name: text.nullish(),
		marital_status_id: text.nullish(),
		marital_status_name: text.nullish(),
		is_anon: flag.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		class_affiliations: z
			.array(constituentsClassAffiliationAggregatedResponseReply)
			.nullish(),
		relationships: z
			.array(constituentsConstituentRelationshipAggregatedResponseReply)
			.nullish(),
		email_addresses: z
			.array(constituentsEmailAddressAggregatedResponseReply)
			.nullish(),
		phone_numbers: z
			.array(constituentsPhoneNumberAggregatedResponseReply)
			.nullish(),
		street_addresses: z
			.array(constituentsStreetAddressAggregatedResponseReply)
			.nullish(),
		web_addresses: z
			.array(constituentsWebAddressAggregatedResponseReply)
			.nullish(),
		categories: z.array(constituentsCategoryReply).nullish(),
		groups: z
			.array(constituentsGroupMembershipAggregatedResponseReply)
			.nullish(),
		memberships: z
			.array(constituentsMembershipAggregatedResponseReply)
			.nullish(),
		custom_attrs: z.array(constituentsCustomAttrReply).nullish(),
	}),
	'constituents.update': z.looseObject({
		api_version: count.nullish(),
		id: text,
		external_constituent_id: text.nullish(),
		is_org: flag.nullish(),
		constituent_contact_type_id: text.nullish(),
		constituent_contact_type_name: text.nullish(),
		prefix: text.nullish(),
		first_name: text.nullish(),
		middle_name: text.nullish(),
		last_name: text.nullish(),
		suffix: text.nullish(),
		spouse_name: text.nullish(),
		org_name: text.nullish(),
		job_title: text.nullish(),
		addressee: text.nullish(),
		salutation: text.nullish(),
		sort_name: text.nullish(),
		constituent_interest_level_id: text.nullish(),
		constituent_interest_level_name: text.nullish(),
		constituent_rating_id: text.nullish(),
		constituent_rating_name: text.nullish(),
		is_deceased: flag.nullish(),
		deceased_date: text.nullish(),
		annual_report_name: text.nullish(),
		birthday: text.nullish(),
		gender: text.nullish(),
		maiden_name: text.nullish(),
		nick_name: text.nullish(),
		spouse_nick_name: text.nullish(),
		date_added: text.nullish(),
		alt_salutation: text.nullish(),
		alt_addressee: text.nullish(),
		honorary_name: text.nullish(),
		assistant_name: text.nullish(),
		marital_status_id: text.nullish(),
		marital_status_name: text.nullish(),
		is_anon: flag.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		class_affiliations: z
			.array(constituentsClassAffiliationAggregatedResponseReply)
			.nullish(),
		relationships: z
			.array(constituentsConstituentRelationshipAggregatedResponseReply)
			.nullish(),
		email_addresses: z
			.array(constituentsEmailAddressAggregatedResponseReply)
			.nullish(),
		phone_numbers: z
			.array(constituentsPhoneNumberAggregatedResponseReply)
			.nullish(),
		street_addresses: z
			.array(constituentsStreetAddressAggregatedResponseReply)
			.nullish(),
		web_addresses: z
			.array(constituentsWebAddressAggregatedResponseReply)
			.nullish(),
		categories: z.array(constituentsCategoryReply).nullish(),
		groups: z
			.array(constituentsGroupMembershipAggregatedResponseReply)
			.nullish(),
		memberships: z
			.array(constituentsMembershipAggregatedResponseReply)
			.nullish(),
		custom_attrs: z.array(constituentsCustomAttrReply).nullish(),
	}),
	'constituents.replaceDetails': z.looseObject({
		api_version: count.nullish(),
		id: text,
		external_constituent_id: text.nullish(),
		is_org: flag.nullish(),
		constituent_contact_type_id: text.nullish(),
		constituent_contact_type_name: text.nullish(),
		prefix: text.nullish(),
		first_name: text.nullish(),
		middle_name: text.nullish(),
		last_name: text.nullish(),
		suffix: text.nullish(),
		spouse_name: text.nullish(),
		org_name: text.nullish(),
		job_title: text.nullish(),
		addressee: text.nullish(),
		salutation: text.nullish(),
		sort_name: text.nullish(),
		constituent_interest_level_id: text.nullish(),
		constituent_interest_level_name: text.nullish(),
		constituent_rating_id: text.nullish(),
		constituent_rating_name: text.nullish(),
		is_deceased: flag.nullish(),
		deceased_date: text.nullish(),
		annual_report_name: text.nullish(),
		birthday: text.nullish(),
		gender: text.nullish(),
		maiden_name: text.nullish(),
		nick_name: text.nullish(),
		spouse_nick_name: text.nullish(),
		date_added: text.nullish(),
		alt_salutation: text.nullish(),
		alt_addressee: text.nullish(),
		honorary_name: text.nullish(),
		assistant_name: text.nullish(),
		marital_status_id: text.nullish(),
		marital_status_name: text.nullish(),
		is_anon: flag.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		class_affiliations: z
			.array(constituentsClassAffiliationAggregatedResponseReply)
			.nullish(),
		relationships: z
			.array(constituentsConstituentRelationshipAggregatedResponseReply)
			.nullish(),
		email_addresses: z
			.array(constituentsEmailAddressAggregatedResponseReply)
			.nullish(),
		phone_numbers: z
			.array(constituentsPhoneNumberAggregatedResponseReply)
			.nullish(),
		street_addresses: z
			.array(constituentsStreetAddressAggregatedResponseReply)
			.nullish(),
		web_addresses: z
			.array(constituentsWebAddressAggregatedResponseReply)
			.nullish(),
		categories: z.array(constituentsCategoryReply).nullish(),
		groups: z
			.array(constituentsGroupMembershipAggregatedResponseReply)
			.nullish(),
		memberships: z
			.array(constituentsMembershipAggregatedResponseReply)
			.nullish(),
		custom_attrs: z.array(constituentsCustomAttrReply).nullish(),
	}),
	'constituents.delete': finished,
	'contactReports.listForConstituent': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(contactReportsContactReportResponseReply),
	}),
	'contactReports.create': z.looseObject({
		api_version: count.nullish(),
		id: text,
		constituent_id: text.nullish(),
		name: text.nullish(),
		contact_report_type_id: text.nullish(),
		contact_report_type_name: text.nullish(),
		original_date: text.nullish(),
		text: text.nullish(),
		team_member: text.nullish(),
		team_member_email: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'contactReports.search': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(contactReportsContactReportResponseReply),
	}),
	'contactReports.list': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(contactReportsContactReportResponseReply),
	}),
	'contactReports.get': z.looseObject({
		api_version: count.nullish(),
		id: text,
		constituent_id: text.nullish(),
		name: text.nullish(),
		contact_report_type_id: text.nullish(),
		contact_report_type_name: text.nullish(),
		original_date: text.nullish(),
		text: text.nullish(),
		team_member: text.nullish(),
		team_member_email: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'contactReports.update': z.looseObject({
		api_version: count.nullish(),
		id: text,
		constituent_id: text.nullish(),
		name: text.nullish(),
		contact_report_type_id: text.nullish(),
		contact_report_type_name: text.nullish(),
		original_date: text.nullish(),
		text: text.nullish(),
		team_member: text.nullish(),
		team_member_email: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'contactReports.delete': finished,
	'emailAddresses.list': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(emailAddressesEmailAddressResponseReply),
	}),
	'emailAddresses.create': z.looseObject({
		api_version: count.nullish(),
		id: text,
		item_id: text.nullish(),
		item_type: text.nullish(),
		address: text.nullish(),
		email_address_type_id: text.nullish(),
		email_type_name: text.nullish(),
		is_preferred: flag.nullish(),
		not_current: flag.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'emailAddresses.get': z.looseObject({
		api_version: count.nullish(),
		id: text,
		item_id: text.nullish(),
		item_type: text.nullish(),
		address: text.nullish(),
		email_address_type_id: text.nullish(),
		email_type_name: text.nullish(),
		is_preferred: flag.nullish(),
		not_current: flag.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'emailAddresses.update': z.looseObject({
		api_version: count.nullish(),
		id: text,
		item_id: text.nullish(),
		item_type: text.nullish(),
		address: text.nullish(),
		email_address_type_id: text.nullish(),
		email_type_name: text.nullish(),
		is_preferred: flag.nullish(),
		not_current: flag.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'emailAddresses.delete': finished,
	'events.list': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(eventsEventResponseReply),
	}),
	'events.create': z.looseObject({
		api_version: count.nullish(),
		id: text,
		name: text.nullish(),
		campaign_id: text.nullish(),
		campaign_name: text.nullish(),
		description: text.nullish(),
		date: text.nullish(),
		end_date: text.nullish(),
		financial_goal: count.nullish(),
		projected_amount: count.nullish(),
		code: text.nullish(),
		event_type_id: text.nullish(),
		event_type_name: text.nullish(),
		multi_attend: flag.nullish(),
		is_active: flag.nullish(),
	}),
	'events.get': z.looseObject({
		api_version: count.nullish(),
		id: text,
		name: text.nullish(),
		campaign_id: text.nullish(),
		campaign_name: text.nullish(),
		description: text.nullish(),
		date: text.nullish(),
		end_date: text.nullish(),
		financial_goal: count.nullish(),
		projected_amount: count.nullish(),
		code: text.nullish(),
		event_type_id: text.nullish(),
		event_type_name: text.nullish(),
		multi_attend: flag.nullish(),
		is_active: flag.nullish(),
	}),
	'events.update': z.looseObject({
		api_version: count.nullish(),
		id: text,
		name: text.nullish(),
		campaign_id: text.nullish(),
		campaign_name: text.nullish(),
		description: text.nullish(),
		date: text.nullish(),
		end_date: text.nullish(),
		financial_goal: count.nullish(),
		projected_amount: count.nullish(),
		code: text.nullish(),
		event_type_id: text.nullish(),
		event_type_name: text.nullish(),
		multi_attend: flag.nullish(),
		is_active: flag.nullish(),
	}),
	'events.delete': finished,
	'funds.list': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(fundsFundResponseReply),
	}),
	'funds.create': z.looseObject({
		api_version: count.nullish(),
		id: text,
		name: text.nullish(),
		campaign_id: text.nullish(),
		campaign_name: text.nullish(),
		description: text.nullish(),
		code: count.nullish(),
		financial_goal: count.nullish(),
		is_active: flag.nullish(),
	}),
	'funds.get': z.looseObject({
		api_version: count.nullish(),
		id: text,
		name: text.nullish(),
		campaign_id: text.nullish(),
		campaign_name: text.nullish(),
		description: text.nullish(),
		code: count.nullish(),
		financial_goal: count.nullish(),
		is_active: flag.nullish(),
	}),
	'funds.update': z.looseObject({
		api_version: count.nullish(),
		id: text,
		name: text.nullish(),
		campaign_id: text.nullish(),
		campaign_name: text.nullish(),
		description: text.nullish(),
		code: count.nullish(),
		financial_goal: count.nullish(),
		is_active: flag.nullish(),
	}),
	'funds.delete': finished,
	'giftCategories.list': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(giftCategoriesGiftCategoryResponseReply),
	}),
	'giftTypes.list': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(giftTypesGiftTypeResponseReply),
	}),
	'gifts.list': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(giftsGiftResponseReply),
	}),
	'gifts.create': z.looseObject({
		api_version: count.nullish(),
		id: text,
		constituent_id: text.nullish(),
		external_id: text.nullish(),
		is_anon: flag.nullish(),
		gift_type_id: text.nullish(),
		gift_type_name: text.nullish(),
		gift_category_id: text.nullish(),
		gift_category_name: text.nullish(),
		campaign_id: text.nullish(),
		campaign_name: text.nullish(),
		fund_id: text.nullish(),
		fund_name: text.nullish(),
		appeal_id: text.nullish(),
		appeal_name: text.nullish(),
		event_id: text.nullish(),
		event_name: text.nullish(),
		received_amount: count.nullish(),
		received_date: text.nullish(),
		payment_type_id: text.nullish(),
		payment_type_name: text.nullish(),
		check_number: text.nullish(),
		deductible_amount: count.nullish(),
		in_kind_quantity: count.nullish(),
		note: text.nullish(),
		ack_template_name: text.nullish(),
		deposit_date: text.nullish(),
		deposited_amount: count.nullish(),
		parent_gift_id: text.nullish(),
		parent_external_id: text.nullish(),
		auto_sync_to_qbo: flag.nullish(),
		tribute_name: text.nullish(),
		tributee_name: text.nullish(),
		tribute_dedication: text.nullish(),
		tribute_recipient_name: text.nullish(),
		tribute_recipient_salutation: text.nullish(),
		tribute_recipient_email: text.nullish(),
		tribute_recipient_address: text.nullish(),
		tribute_recipient_notification_template: text.nullish(),
		team_member_email: text.nullish(),
		custom_fields: z.array(giftsCustomFieldReply).nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'gifts.search': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(
			z.looseObject({
				id: text.nullish(),
				constituent_id: text.nullish(),
				external_id: text.nullish(),
				is_anon: flag.nullish(),
				gift_type_id: text.nullish(),
				gift_type_name: text.nullish(),
				gift_category_id: text.nullish(),
				gift_category_name: text.nullish(),
				campaign_id: text.nullish(),
				campaign_name: text.nullish(),
				fund_id: text.nullish(),
				fund_name: text.nullish(),
				appeal_id: text.nullish(),
				appeal_name: text.nullish(),
				event_id: text.nullish(),
				event_name: text.nullish(),
				received_amount: count.nullish(),
				received_date: text.nullish(),
				payment_type_id: text.nullish(),
				payment_type_name: text.nullish(),
				check_number: text.nullish(),
				deductible_amount: count.nullish(),
				in_kind_quantity: count.nullish(),
				note: text.nullish(),
				ack_template_name: text.nullish(),
				deposit_date: text.nullish(),
				deposited_amount: count.nullish(),
				parent_gift_id: text.nullish(),
				parent_external_id: text.nullish(),
				auto_sync_to_qbo: flag.nullish(),
				tribute_name: text.nullish(),
				tributee_name: text.nullish(),
				tribute_dedication: text.nullish(),
				tribute_recipient_name: text.nullish(),
				tribute_recipient_salutation: text.nullish(),
				tribute_recipient_email: text.nullish(),
				tribute_recipient_address: text.nullish(),
				tribute_recipient_notification_template: text.nullish(),
				team_member_email: text.nullish(),
				custom_fields: z.array(giftsCustomFieldReply).nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				external_constituent_id: text.nullish(),
				constituent_is_org: flag.nullish(),
				first_name: text.nullish(),
				last_name: text.nullish(),
				org_name: text.nullish(),
				phone_numbers: z
					.array(constituentsPhoneNumberAggregatedResponseReply)
					.nullish(),
				email_addresses: z
					.array(constituentsEmailAddressAggregatedResponseReply)
					.nullish(),
				street_addresses: z
					.array(constituentsStreetAddressAggregatedResponseReply)
					.nullish(),
			}),
		),
	}),
	'gifts.get': z.looseObject({
		api_version: count.nullish(),
		id: text,
		constituent_id: text.nullish(),
		external_id: text.nullish(),
		is_anon: flag.nullish(),
		gift_type_id: text.nullish(),
		gift_type_name: text.nullish(),
		gift_category_id: text.nullish(),
		gift_category_name: text.nullish(),
		campaign_id: text.nullish(),
		campaign_name: text.nullish(),
		fund_id: text.nullish(),
		fund_name: text.nullish(),
		appeal_id: text.nullish(),
		appeal_name: text.nullish(),
		event_id: text.nullish(),
		event_name: text.nullish(),
		received_amount: count.nullish(),
		received_date: text.nullish(),
		payment_type_id: text.nullish(),
		payment_type_name: text.nullish(),
		check_number: text.nullish(),
		deductible_amount: count.nullish(),
		in_kind_quantity: count.nullish(),
		note: text.nullish(),
		ack_template_name: text.nullish(),
		deposit_date: text.nullish(),
		deposited_amount: count.nullish(),
		parent_gift_id: text.nullish(),
		parent_external_id: text.nullish(),
		auto_sync_to_qbo: flag.nullish(),
		tribute_name: text.nullish(),
		tributee_name: text.nullish(),
		tribute_dedication: text.nullish(),
		tribute_recipient_name: text.nullish(),
		tribute_recipient_salutation: text.nullish(),
		tribute_recipient_email: text.nullish(),
		tribute_recipient_address: text.nullish(),
		tribute_recipient_notification_template: text.nullish(),
		team_member_email: text.nullish(),
		custom_fields: z.array(giftsCustomFieldReply).nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'gifts.update': z.looseObject({
		api_version: count.nullish(),
		id: text,
		constituent_id: text.nullish(),
		external_id: text.nullish(),
		is_anon: flag.nullish(),
		gift_type_id: text.nullish(),
		gift_type_name: text.nullish(),
		gift_category_id: text.nullish(),
		gift_category_name: text.nullish(),
		campaign_id: text.nullish(),
		campaign_name: text.nullish(),
		fund_id: text.nullish(),
		fund_name: text.nullish(),
		appeal_id: text.nullish(),
		appeal_name: text.nullish(),
		event_id: text.nullish(),
		event_name: text.nullish(),
		received_amount: count.nullish(),
		received_date: text.nullish(),
		payment_type_id: text.nullish(),
		payment_type_name: text.nullish(),
		check_number: text.nullish(),
		deductible_amount: count.nullish(),
		in_kind_quantity: count.nullish(),
		note: text.nullish(),
		ack_template_name: text.nullish(),
		deposit_date: text.nullish(),
		deposited_amount: count.nullish(),
		parent_gift_id: text.nullish(),
		parent_external_id: text.nullish(),
		auto_sync_to_qbo: flag.nullish(),
		tribute_name: text.nullish(),
		tributee_name: text.nullish(),
		tribute_dedication: text.nullish(),
		tribute_recipient_name: text.nullish(),
		tribute_recipient_salutation: text.nullish(),
		tribute_recipient_email: text.nullish(),
		tribute_recipient_address: text.nullish(),
		tribute_recipient_notification_template: text.nullish(),
		team_member_email: text.nullish(),
		custom_fields: z.array(giftsCustomFieldReply).nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'gifts.delete': finished,
	'groupMemberships.get': z.looseObject({
		api_version: count.nullish(),
		id: text,
		constituent_id: text.nullish(),
		group_id: text.nullish(),
		group_name: text.nullish(),
		date_start: text.nullish(),
		date_end: text.nullish(),
		is_current: flag.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'groupMemberships.update': z.looseObject({
		api_version: count.nullish(),
		id: text,
		constituent_id: text.nullish(),
		group_id: text.nullish(),
		group_name: text.nullish(),
		date_start: text.nullish(),
		date_end: text.nullish(),
		is_current: flag.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'groupMemberships.delete': finished,
	'groupMemberships.list': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(groupMembershipsGroupMembershipResponseReply),
	}),
	'groupMemberships.create': z.looseObject({
		api_version: count.nullish(),
		id: text,
		constituent_id: text.nullish(),
		group_id: text.nullish(),
		group_name: text.nullish(),
		date_start: text.nullish(),
		date_end: text.nullish(),
		is_current: flag.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'groups.list': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(groupsGroupResponseReply),
	}),
	'groups.create': z.looseObject({
		api_version: count.nullish(),
		id: text,
		name: text.nullish(),
		key: text.nullish(),
		ordinal: count.nullish(),
	}),
	'groups.get': z.looseObject({
		api_version: count.nullish(),
		id: text,
		name: text.nullish(),
		key: text.nullish(),
		ordinal: count.nullish(),
	}),
	'groups.update': z.looseObject({
		api_version: count.nullish(),
		id: text,
		name: text.nullish(),
		key: text.nullish(),
		ordinal: count.nullish(),
	}),
	'groups.delete': finished,
	'invitations.listForConstituent': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(invitationsInvitationReply),
	}),
	'invitations.listForEvent': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(invitationsInvitationReply),
	}),
	'invitations.create': z.looseObject({
		api_version: count.nullish(),
		id: text,
		constituent_id: text.nullish(),
		guest_name: text.nullish(),
		is_a_guest: flag.nullish(),
		parent_invitation_id: text.nullish(),
		parent_invitation_guest_name: text.nullish(),
		event_id: text.nullish(),
		name: text.nullish(),
		notes: text.nullish(),
		rsvp: count.nullish(),
		attended: count.nullish(),
		raised: count.nullish(),
		status: text.nullish(),
		donated: flag.nullish(),
		assigned_to: count.nullish(),
		additional_guests: count.nullish(),
		attendees: count.nullish(),
		attendee_names: text.nullish(),
		attend_count: count.nullish(),
		attendances: z.array(invitationsAttendanceReply).nullish(),
		custom_fields: z.array(invitationsCustomFieldReply).nullish(),
		custom_attrs: z.array(invitationsCustomAttrReply).nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'invitations.get': z.looseObject({
		api_version: count.nullish(),
		id: text,
		constituent_id: text.nullish(),
		guest_name: text.nullish(),
		is_a_guest: flag.nullish(),
		parent_invitation_id: text.nullish(),
		parent_invitation_guest_name: text.nullish(),
		event_id: text.nullish(),
		name: text.nullish(),
		notes: text.nullish(),
		rsvp: count.nullish(),
		attended: count.nullish(),
		raised: count.nullish(),
		status: text.nullish(),
		donated: flag.nullish(),
		assigned_to: count.nullish(),
		additional_guests: count.nullish(),
		attendees: count.nullish(),
		attendee_names: text.nullish(),
		attend_count: count.nullish(),
		attendances: z.array(invitationsAttendanceReply).nullish(),
		custom_fields: z.array(invitationsCustomFieldReply).nullish(),
		custom_attrs: z.array(invitationsCustomAttrReply).nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'invitations.update': z.looseObject({
		api_version: count.nullish(),
		id: text,
		constituent_id: text.nullish(),
		guest_name: text.nullish(),
		is_a_guest: flag.nullish(),
		parent_invitation_id: text.nullish(),
		parent_invitation_guest_name: text.nullish(),
		event_id: text.nullish(),
		name: text.nullish(),
		notes: text.nullish(),
		rsvp: count.nullish(),
		attended: count.nullish(),
		raised: count.nullish(),
		status: text.nullish(),
		donated: flag.nullish(),
		assigned_to: count.nullish(),
		additional_guests: count.nullish(),
		attendees: count.nullish(),
		attendee_names: text.nullish(),
		attend_count: count.nullish(),
		attendances: z.array(invitationsAttendanceReply).nullish(),
		custom_fields: z.array(invitationsCustomFieldReply).nullish(),
		custom_attrs: z.array(invitationsCustomAttrReply).nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'invitations.delete': finished,
	'keywords.list': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(keywordsKeywordResponseReply),
	}),
	'keywords.create': z.looseObject({
		api_version: count.nullish(),
		id: text,
		category_id: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		short_code: text.nullish(),
		ordinal: count.nullish(),
		removable: flag.nullish(),
		can_change: flag.nullish(),
		can_select: flag.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'constituents.addKeyword': finished,
	'constituents.removeKeyword': finished,
	'keywords.get': z.looseObject({
		api_version: count.nullish(),
		id: text,
		category_id: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		short_code: text.nullish(),
		ordinal: count.nullish(),
		removable: flag.nullish(),
		can_change: flag.nullish(),
		can_select: flag.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'keywords.update': z.looseObject({
		api_version: count.nullish(),
		id: text,
		category_id: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		short_code: text.nullish(),
		ordinal: count.nullish(),
		removable: flag.nullish(),
		can_change: flag.nullish(),
		can_select: flag.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'keywords.deactivate': finished,
	'keywords.delete': finished,
	'lists.search': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(listsListResponseReply),
	}),
	'lists.list': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(listsListResponseReply),
	}),
	'mailingTemplates.list': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(mailingTemplatesMailingTemplateResponseReply),
	}),
	'membershipLevels.list': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(membershipLevelsMembershipLevelResponseReply),
	}),
	'membershipLevels.create': z.looseObject({
		api_version: count.nullish(),
		id: text,
		name: text.nullish(),
		ordinal: count.nullish(),
	}),
	'membershipLevels.get': z.looseObject({
		api_version: count.nullish(),
		id: text,
		name: text.nullish(),
		ordinal: count.nullish(),
	}),
	'membershipLevels.update': z.looseObject({
		api_version: count.nullish(),
		id: text,
		name: text.nullish(),
		ordinal: count.nullish(),
	}),
	'membershipLevels.delete': finished,
	'memberships.list': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(membershipsMembershipResponseReply),
	}),
	'memberships.create': z.looseObject({
		api_version: count.nullish(),
		id: text,
		constituent_id: text.nullish(),
		membership_level_id: text.nullish(),
		membership_level_name: text.nullish(),
		date_start: text.nullish(),
		finish_date: text.nullish(),
		note: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'memberships.get': z.looseObject({
		api_version: count.nullish(),
		id: text,
		constituent_id: text.nullish(),
		membership_level_id: text.nullish(),
		membership_level_name: text.nullish(),
		date_start: text.nullish(),
		finish_date: text.nullish(),
		note: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'memberships.update': z.looseObject({
		api_version: count.nullish(),
		id: text,
		constituent_id: text.nullish(),
		membership_level_id: text.nullish(),
		membership_level_name: text.nullish(),
		date_start: text.nullish(),
		finish_date: text.nullish(),
		note: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'memberships.delete': finished,
	'notes.listForConstituent': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(notesNoteResponseReply),
	}),
	'notes.create': z.looseObject({
		api_version: count.nullish(),
		id: text,
		constituent_id: text.nullish(),
		note_type_id: text.nullish(),
		note_type_name: text.nullish(),
		text: text.nullish(),
		external_id: text.nullish(),
		original_date: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'notes.list': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(notesNoteResponseReply),
	}),
	'notes.get': z.looseObject({
		api_version: count.nullish(),
		id: text,
		constituent_id: text.nullish(),
		note_type_id: text.nullish(),
		note_type_name: text.nullish(),
		text: text.nullish(),
		external_id: text.nullish(),
		original_date: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'notes.update': z.looseObject({
		api_version: count.nullish(),
		id: text,
		constituent_id: text.nullish(),
		note_type_id: text.nullish(),
		note_type_name: text.nullish(),
		text: text.nullish(),
		external_id: text.nullish(),
		original_date: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'notes.delete': finished,
	'paymentTypes.list': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(paymentTypesPaymentTypeResponseReply),
	}),
	'phoneNumbers.list': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(phoneNumbersPhoneNumberResponseReply),
	}),
	'phoneNumbers.create': z.looseObject({
		api_version: count.nullish(),
		id: text,
		item_id: text.nullish(),
		item_type: text.nullish(),
		number: text.nullish(),
		phone_number_type_id: text.nullish(),
		phone_type_name: text.nullish(),
		is_preferred: flag.nullish(),
		not_current: flag.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'phoneNumbers.get': z.looseObject({
		api_version: count.nullish(),
		id: text,
		item_id: text.nullish(),
		item_type: text.nullish(),
		number: text.nullish(),
		phone_number_type_id: text.nullish(),
		phone_type_name: text.nullish(),
		is_preferred: flag.nullish(),
		not_current: flag.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'phoneNumbers.update': z.looseObject({
		api_version: count.nullish(),
		id: text,
		item_id: text.nullish(),
		item_type: text.nullish(),
		number: text.nullish(),
		phone_number_type_id: text.nullish(),
		phone_type_name: text.nullish(),
		is_preferred: flag.nullish(),
		not_current: flag.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'phoneNumbers.delete': finished,
	'relationshipTypes.list': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(relationshipTypesRelationshipTypeResponseReply),
	}),
	'streetAddresses.list': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(streetAddressesStreetAddressResponseReply),
	}),
	'streetAddresses.create': z.looseObject({
		api_version: count.nullish(),
		id: text,
		item_id: text.nullish(),
		item_type: text.nullish(),
		street: text.nullish(),
		city: text.nullish(),
		state: text.nullish(),
		country: text.nullish(),
		postal_code: text.nullish(),
		county: text.nullish(),
		street_address_type_id: text.nullish(),
		street_type_name: text.nullish(),
		is_preferred: flag.nullish(),
		not_current: flag.nullish(),
		seasonal_from: text.nullish(),
		seasonal_to: text.nullish(),
		seasonal: flag.nullish(),
		lat: count.nullish(),
		lng: count.nullish(),
		zip5: text.nullish(),
		verified: flag.nullish(),
		verified_on: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'streetAddresses.get': z.looseObject({
		api_version: count.nullish(),
		id: text,
		item_id: text.nullish(),
		item_type: text.nullish(),
		street: text.nullish(),
		city: text.nullish(),
		state: text.nullish(),
		country: text.nullish(),
		postal_code: text.nullish(),
		county: text.nullish(),
		street_address_type_id: text.nullish(),
		street_type_name: text.nullish(),
		is_preferred: flag.nullish(),
		not_current: flag.nullish(),
		seasonal_from: text.nullish(),
		seasonal_to: text.nullish(),
		seasonal: flag.nullish(),
		lat: count.nullish(),
		lng: count.nullish(),
		zip5: text.nullish(),
		verified: flag.nullish(),
		verified_on: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'streetAddresses.update': z.looseObject({
		api_version: count.nullish(),
		id: text,
		item_id: text.nullish(),
		item_type: text.nullish(),
		street: text.nullish(),
		city: text.nullish(),
		state: text.nullish(),
		country: text.nullish(),
		postal_code: text.nullish(),
		county: text.nullish(),
		street_address_type_id: text.nullish(),
		street_type_name: text.nullish(),
		is_preferred: flag.nullish(),
		not_current: flag.nullish(),
		seasonal_from: text.nullish(),
		seasonal_to: text.nullish(),
		seasonal: flag.nullish(),
		lat: count.nullish(),
		lng: count.nullish(),
		zip5: text.nullish(),
		verified: flag.nullish(),
		verified_on: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'streetAddresses.delete': finished,
	'teamMembers.list': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(teamMembersTeamMemberResponseReply),
	}),
	'types.list': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(typesTypeReply),
	}),
	'types.get': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(typesTypeValueReply),
	}),
	'volunteerTimes.listForConstituent': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(volunteerTimesVolunteerTimeResponseReply),
	}),
	'volunteerTimes.create': z.looseObject({
		api_version: count.nullish(),
		id: text,
		constituent_id: text.nullish(),
		external_id: text.nullish(),
		volunteering_category_id: text.nullish(),
		volunteering_category_name: text.nullish(),
		description: text.nullish(),
		hours: count.nullish(),
		date: text.nullish(),
		end_date: text.nullish(),
		completed_hours: count.nullish(),
		custom_fields: z.array(volunteerTimesCustomFieldReply).nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'volunteerTimes.search': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(volunteerTimesVolunteerTimeResponseReply),
	}),
	'volunteerTimes.list': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(volunteerTimesVolunteerTimeResponseReply),
	}),
	'volunteerTimes.get': z.looseObject({
		api_version: count.nullish(),
		id: text,
		constituent_id: text.nullish(),
		external_id: text.nullish(),
		volunteering_category_id: text.nullish(),
		volunteering_category_name: text.nullish(),
		description: text.nullish(),
		hours: count.nullish(),
		date: text.nullish(),
		end_date: text.nullish(),
		completed_hours: count.nullish(),
		custom_fields: z.array(volunteerTimesCustomFieldReply).nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'volunteerTimes.update': z.looseObject({
		api_version: count.nullish(),
		id: text,
		constituent_id: text.nullish(),
		external_id: text.nullish(),
		volunteering_category_id: text.nullish(),
		volunteering_category_name: text.nullish(),
		description: text.nullish(),
		hours: count.nullish(),
		date: text.nullish(),
		end_date: text.nullish(),
		completed_hours: count.nullish(),
		custom_fields: z.array(volunteerTimesCustomFieldReply).nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'volunteerTimes.delete': finished,
	'webAddresses.list': z.looseObject({
		api_version: count.nullish(),
		items_count: count.nullish(),
		total_items: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
		next_item: count.nullish(),
		next_link: text.nullish(),
		item_type: text.nullish(),
		items: z.array(webAddressesWebAddressResponseReply),
	}),
	'webAddresses.create': z.looseObject({
		api_version: count.nullish(),
		id: text,
		item_id: text.nullish(),
		item_type: text.nullish(),
		url: text.nullish(),
		web_address_type_id: text.nullish(),
		web_address_type_name: text.nullish(),
		is_preferred: flag.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'webAddresses.get': z.looseObject({
		api_version: count.nullish(),
		id: text,
		item_id: text.nullish(),
		item_type: text.nullish(),
		url: text.nullish(),
		web_address_type_id: text.nullish(),
		web_address_type_name: text.nullish(),
		is_preferred: flag.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'webAddresses.update': z.looseObject({
		api_version: count.nullish(),
		id: text,
		item_id: text.nullish(),
		item_type: text.nullish(),
		url: text.nullish(),
		web_address_type_id: text.nullish(),
		web_address_type_name: text.nullish(),
		is_preferred: flag.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'webAddresses.delete': finished,
};
