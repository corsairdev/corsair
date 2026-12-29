import { z } from 'zod';

const text = z.string().nullish();
const count = z.union([z.number(), z.string().regex(/^-?\d+(?:\.\d+)?$/)]);
const number = count.nullish();
const id = z.string().min(1);
export const empty = z.object({
	status: z.union([z.literal(200), z.literal(204)]),
});
export function page<T extends z.ZodType>(item: T) {
	return z.object({
		Results: z.array(item),
		ResultsOrderedBy: text,
		OrderDirection: text,
		PageNumber: number,
		PageSize: number,
		RecordsOnThisPage: number,
		TotalNumberOfRecords: number,
		NumberOfPages: number,
	});
}
export const client = z.object({ ClientID: id, Name: text });
export const list = z.object({
	ListID: id,
	Name: text,
	Title: text,
	UnsubscribeSetting: text,
	UnsubscribePage: text,
	ConfirmationSuccessPage: text,
	ConfirmedOptIn: z.boolean().nullish(),
	ListName: text,
	SubscriberState: text,
	DateSubscriberAdded: text,
});
export const segment = z.object({
	SegmentID: id,
	ListID: text,
	Title: text,
	ActiveSubscribers: number,
	RuleGroups: z
		.array(
			z.object({
				Rules: z.array(z.object({ RuleType: z.string(), Clause: z.string() })),
			}),
		)
		.nullish(),
});
export const field = z.object({
	Key: id,
	FieldName: text,
	DataType: text,
	FieldOptions: z.array(z.string()).nullish(),
	VisibleInPreferenceCenter: z.boolean().nullish(),
});
export const template = z.object({ TemplateID: id, Name: text });
export const tag = z.object({ Name: id, NumberOfCampaigns: number });
export const suppression = z.object({
	EmailAddress: id,
	SuppressionReason: text,
	Date: text,
	State: text,
});
export const subscriber = z.object({
	EmailAddress: id,
	Name: text,
	MobileNumber: text,
	ListJoinedDate: text,
	Date: text,
	State: text,
	ReadsEmailWith: text,
	ConsentToTrack: text,
	ConsentToSendSms: text,
	CustomFields: z
		.array(
			z.object({
				Key: z.string(),
				Value: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			}),
		)
		.nullish(),
});
export const history = z.object({
	ID: id,
	Type: text,
	Name: text,
	Actions: z.array(z.object({ Event: z.string(), Date: text })).nullish(),
});
export const imported = z.object({
	TotalUniqueEmailsSubmitted: count,
	TotalExistingSubscribers: number,
	TotalNewSubscribers: number,
	FailureDetails: z
		.array(z.object({ Code: number, EmailAddress: text }))
		.nullish(),
	DuplicateEmailsInSubmission: z.array(z.string()).nullish(),
});
// Preview, hosted view and recipient URLs may grant access to client content.
export const campaign = z.object({
	CampaignID: id,
	FromName: text,
	FromEmail: text,
	ReplyTo: text,
	Subject: text,
	Name: text,
	SentDate: text,
	DateScheduled: text,
	ScheduledTimeZone: text,
	DateCreated: text,
	TotalRecipients: number,
	Tags: z.array(z.string()).nullish(),
});
export const summary = z.object({
	Name: text,
	Recipients: count,
	TotalOpened: number,
	Clicks: number,
	Unsubscribed: number,
	Bounced: number,
	UniqueOpened: number,
	SpamComplaints: number,
	Forwards: number,
	Likes: number,
	Mentions: number,
});
export const usage = z.object({
	Client: z.string(),
	Version: text,
	Percentage: number,
	Subscribers: number,
});
export const report = z.object({
	EmailAddress: id,
	ListID: text,
	Date: text,
	SentDate: text,
	BounceType: text,
	Reason: text,
	City: text,
	Region: text,
	CountryCode: text,
	CountryName: text,
});
export const journey = z.object({
	JourneyID: id,
	ListID: text,
	Name: text,
	Status: text,
	TriggerType: text,
	Emails: z
		.array(
			z.object({
				EmailID: id,
				Name: text,
				Bounced: number,
				Clicked: number,
				Opened: number,
				Sent: number,
				UniqueOpened: number,
				Unsubscribed: number,
			}),
		)
		.nullish(),
});
export const stats = z.object({
	TotalActiveSubscribers: count,
	NewActiveSubscribersToday: number,
	NewActiveSubscribersYesterday: number,
	NewActiveSubscribersThisWeek: number,
	NewActiveSubscribersThisMonth: number,
	NewActiveSubscribersThisYear: number,
	TotalUnsubscribes: number,
	UnsubscribesToday: number,
	UnsubscribesYesterday: number,
	UnsubscribesThisWeek: number,
	UnsubscribesThisMonth: number,
	UnsubscribesThisYear: number,
	TotalDeleted: number,
	DeletedToday: number,
	DeletedYesterday: number,
	DeletedThisWeek: number,
	DeletedThisMonth: number,
	DeletedThisYear: number,
	TotalBounces: number,
	BouncesToday: number,
	BouncesYesterday: number,
	BouncesThisWeek: number,
	BouncesThisMonth: number,
	BouncesThisYear: number,
});
