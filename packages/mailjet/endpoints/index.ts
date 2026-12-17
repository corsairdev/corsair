import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { MailjetContext } from '../index';

function operation<
	I extends z.ZodType<Record<string, unknown>>,
	O extends z.ZodType,
>(
	id: string,
	method: Parameters<typeof send>[1],
	path: string,
	input: I,
	output: O,
	description: string,
	riskLevel: 'read' | 'write' | 'destructive',
	emptyStatus?: number,
) {
	const endpoint: CorsairEndpoint<
		MailjetContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success)
			throw new Error(
				'Invalid Mailjet ' +
					id +
					' input at ' +
					(parsed.error.issues[0]?.path.join('.') || 'root'),
			);
		const response = await send(
			ctx.key,
			method,
			path,
			parsed.data,
			emptyStatus,
		);
		const result = output.safeParse(response);
		if (!result.success) throw new Error('Invalid Mailjet ' + id + ' response');
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel };
}

const inputMailjetNewSendAPIv31Send = z.strictObject({
	SandboxMode: z.boolean().optional(),
	AdvanceErrorHandling: z.boolean().optional(),
	Globals: z
		.strictObject({
			From: z
				.strictObject({
					Email: z.email().optional(),
					Name: z.string().optional(),
				})
				.optional(),
		})
		.optional(),
	Messages: z
		.array(
			z.strictObject({
				From: z
					.strictObject({
						Email: z.email().optional(),
						Name: z.string().optional(),
					})
					.optional(),
				Sender: z
					.strictObject({ Email: z.email(), Name: z.string().optional() })
					.optional(),
				To: z.array(
					z.strictObject({ Email: z.email(), Name: z.string().optional() }),
				),
				Cc: z
					.array(
						z.strictObject({ Email: z.email(), Name: z.string().optional() }),
					)
					.optional(),
				Bcc: z
					.array(
						z.strictObject({ Email: z.email(), Name: z.string().optional() }),
					)
					.optional(),
				ReplyTo: z
					.strictObject({ Email: z.email(), Name: z.string().optional() })
					.optional(),
				Subject: z.string().max(255).optional(),
				TextPart: z.string().optional(),
				HTMLPart: z.string().optional(),
				TemplateID: z.int().optional(),
				TemplateLanguage: z.boolean().optional(),
				TemplateErrorReporting: z
					.strictObject({ Email: z.email(), Name: z.string().optional() })
					.optional(),
				TemplateErrorDeliver: z.boolean().optional(),
				Attachments: z
					.array(
						z.strictObject({
							Filename: z.string(),
							ContentType: z.string(),
							Base64Content: z.string(),
						}),
					)
					.optional(),
				InlinedAttachments: z
					.array(
						z.strictObject({
							Filename: z.string(),
							ContentType: z.string(),
							Base64Content: z.string(),
							ContentID: z.string().optional(),
						}),
					)
					.optional(),
				Priority: z.int().optional(),
				CustomCampaign: z.string().optional(),
				DeduplicateCampaign: z.boolean().optional(),
				TrackOpens: z
					.enum(['account_default', 'disabled', 'enabled', 'anon'])
					.optional(),
				TrackClicks: z
					.enum(['account_default', 'disabled', 'enabled', 'anon'])
					.optional(),
				CustomID: z.string().max(64).optional(),
				EventPayload: z.string().optional(),
				URLTags: z.string().optional(),
				Headers: z.record(z.string(), z.json()).optional(),
				Variables: z.record(z.string(), z.json()).optional(),
			}),
		)
		.max(50),
});
const outputMailjetOutputSendAPIv31Error = z.object({
	ErrorIdentifier: z.string(),
	ErrorCode: z.string().optional(),
	StatusCode: z.number().refine(Number.isInteger),
	ErrorMessage: z.string(),
	ErrorRelatedTo: z.array(z.string()).optional(),
});
const outputMailjetOutputSendAPIv31Send = z.object({
	Status: z.string(),
	Errors: z.array(outputMailjetOutputSendAPIv31Error).optional(),
	CustomID: z.string().optional(),
	To: z
		.array(
			z
				.object({
					Email: z.string().optional(),
					MessageUUID: z.string().optional(),
					MessageID: z.number().refine(Number.isInteger).optional(),
					MessageHref: z.string().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		)
		.optional(),
	Cc: z
		.array(
			z
				.object({
					Email: z.string().optional(),
					MessageUUID: z.string().optional(),
					MessageID: z.number().refine(Number.isInteger).optional(),
					MessageHref: z.string().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		)
		.optional(),
	Bcc: z
		.array(
			z
				.object({
					Email: z.string().optional(),
					MessageUUID: z.string().optional(),
					MessageID: z.number().refine(Number.isInteger).optional(),
					MessageHref: z.string().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		)
		.optional(),
});
const inputMailjetNewMessageSendAPIv3Send = z.strictObject({
	FromEmail: z.string().optional(),
	FromName: z.string().optional(),
	Sender: z.boolean().optional(),
	Recipients: z
		.array(
			z.strictObject({
				Email: z.email(),
				Name: z.string().optional(),
				Vars: z.record(z.string(), z.json()).optional(),
			}),
		)
		.optional(),
	To: z.string().optional(),
	Cc: z.string().optional(),
	Bcc: z.string().optional(),
	Subject: z.string().optional(),
	'Text-part': z.string().optional(),
	'Html-part': z.string().optional(),
	'Mj-TemplateID': z.int().optional(),
	'Mj-TemplateLanguage': z.boolean().optional(),
	'Mj-TemplateErrorReporting': z.string().optional(),
	'Mj-TemplateErrorDeliver': z.string().optional(),
	Attachments: z.array(z.json()).optional(),
	Inline_attachments: z.array(z.json()).optional(),
	'Mj-prio': z.int().optional(),
	'Mj-campaign': z.string().optional(),
	'Mj-deduplicatecampaign': z.int().optional(),
	'Mj-trackopen': z.int().optional(),
	'Mj-trackclick': z.int().optional(),
	'Mj-CustomID': z.string().max(64).optional(),
	'Mj-EventPayload': z.string().optional(),
	Headers: z.record(z.string(), z.json()).optional(),
	Vars: z.record(z.string(), z.json()).optional(),
});
const outputMailjetOutputSendAPIv3Send = z
	.object({
		Email: z.string().optional(),
		MessageID: z.number().refine(Number.isInteger).optional(),
		MessageUUID: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputMailjetOutputMessage = z
	.object({
		ArrivedAt: z.string().optional(),
		AttachmentCount: z.number().refine(Number.isInteger).optional(),
		AttemptCount: z.number().refine(Number.isInteger).optional(),
		CampaignID: z.number().refine(Number.isInteger).optional(),
		ContactAlt: z.string().optional(),
		ContactID: z.number().refine(Number.isInteger).optional(),
		Delay: z.number().optional(),
		DestinationID: z.number().refine(Number.isInteger).optional(),
		FilterTime: z.number().refine(Number.isInteger).optional(),
		ID: z.number().refine(Number.isInteger).optional(),
		IsClickTracked: z.boolean().optional(),
		IsHTMLPartIncluded: z.boolean().optional(),
		IsOpenTracked: z.boolean().optional(),
		IsTextPartIncluded: z.boolean().optional(),
		IsUnsubTracked: z.boolean().optional(),
		MessageSize: z.number().refine(Number.isInteger).optional(),
		SenderID: z.number().refine(Number.isInteger).optional(),
		SpamassassinScore: z.number().optional(),
		SpamassRules: z.string().optional(),
		StateID: z.number().refine(Number.isInteger).optional(),
		StatePermanent: z.boolean().optional(),
		Status: z.string().optional(),
		Subject: z.string().optional(),
		UUID: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputMailjetOutputMessagehistory = z
	.object({
		Comment: z.string().optional(),
		EventAt: z.number().refine(Number.isInteger).optional(),
		EventType: z.string().optional(),
		State: z.string().optional(),
		Useragent: z.string().optional(),
		UseragentID: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputMailjetOutputMessageinformation = z
	.object({
		CampaignID: z.number().refine(Number.isInteger).optional(),
		ClickTrackedCount: z.number().refine(Number.isInteger).optional(),
		ContactID: z.number().refine(Number.isInteger).optional(),
		CreatedAt: z.string().optional(),
		ID: z.number().refine(Number.isInteger).optional(),
		MessageSize: z.number().refine(Number.isInteger).optional(),
		OpenTrackedCount: z.number().refine(Number.isInteger).optional(),
		QueuedCount: z.number().refine(Number.isInteger).optional(),
		SendEndAt: z.string().optional(),
		SentCount: z.number().refine(Number.isInteger).optional(),
		SpamAssassinRules: z.record(z.string(), z.json()).optional(),
		SpamAssassinScore: z.number().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputMailjetOutputOpeninformation = z
	.object({
		ArrivedAt: z.string().optional(),
		CampaignID: z.number().refine(Number.isInteger).optional(),
		ContactID: z.number().refine(Number.isInteger).optional(),
		ID: z.number().refine(Number.isInteger).optional(),
		MessageID: z.number().refine(Number.isInteger).optional(),
		OpenedAt: z.string().optional(),
		UserAgentFull: z.string().optional(),
		UserAgentID: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputMailjetOutputClickstatistics = z
	.object({
		ClickedAt: z.string().optional(),
		ClickedDelay: z.number().refine(Number.isInteger).optional(),
		ContactID: z.number().refine(Number.isInteger).optional(),
		ID: z.number().refine(Number.isInteger).optional(),
		MessageID: z.number().refine(Number.isInteger).optional(),
		Url: z.string().optional(),
		UserAgentID: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputMailjetOutputBouncestatistics = z
	.object({
		BouncedAt: z.string().optional(),
		CampaignID: z.number().refine(Number.isInteger).optional(),
		ContactID: z.number().refine(Number.isInteger).optional(),
		ID: z.number().refine(Number.isInteger).optional(),
		IsBlocked: z.boolean().optional(),
		IsStatePermanent: z.boolean().optional(),
		StateID: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputMailjetOutputStatcounters = z
	.object({
		APIKeyID: z.number().refine(Number.isInteger).optional(),
		EventClickDelay: z.number().refine(Number.isInteger).optional(),
		EventClickedCount: z.number().refine(Number.isInteger).optional(),
		EventOpenDelay: z.number().refine(Number.isInteger).optional(),
		EventOpenedCount: z.number().refine(Number.isInteger).optional(),
		EventSpamCount: z.number().refine(Number.isInteger).optional(),
		EventUnsubscribedCount: z.number().refine(Number.isInteger).optional(),
		EventWorkflowExitedCount: z.number().refine(Number.isInteger).optional(),
		MessageBlockedCount: z.number().refine(Number.isInteger).optional(),
		MessageClickedCount: z.number().refine(Number.isInteger).optional(),
		MessageDeferredCount: z.number().refine(Number.isInteger).optional(),
		MessageHardBouncedCount: z.number().refine(Number.isInteger).optional(),
		MessageOpenedCount: z.number().refine(Number.isInteger).optional(),
		MessageQueuedCount: z.number().refine(Number.isInteger).optional(),
		MessageSentCount: z.number().refine(Number.isInteger).optional(),
		MessageSoftBouncedCount: z.number().refine(Number.isInteger).optional(),
		MessageSpamCount: z.number().refine(Number.isInteger).optional(),
		MessageUnsubscribedCount: z.number().refine(Number.isInteger).optional(),
		MessageWorkFlowExitedCount: z.number().refine(Number.isInteger).optional(),
		SourceID: z.number().refine(Number.isInteger).optional(),
		Timeslice: z.string().optional(),
		Total: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputMailjetOutputCampaignoverview = z
	.object({
		ClickedCount: z.number().refine(Number.isInteger).optional(),
		DeliveredCount: z.number().refine(Number.isInteger).optional(),
		EditMode: z.string().optional(),
		EditType: z.string().optional(),
		ID: z.number().refine(Number.isInteger).optional(),
		IDType: z.string().optional(),
		OpenedCount: z.number().refine(Number.isInteger).optional(),
		ProcessedCount: z.number().refine(Number.isInteger).optional(),
		SendTimeStart: z.number().refine(Number.isInteger).optional(),
		Starred: z.boolean().optional(),
		Status: z.number().refine(Number.isInteger).optional(),
		Subject: z.string().optional(),
		Title: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputMailjetOutputContactstatistics = z
	.object({
		BlockedCount: z.number().refine(Number.isInteger).optional(),
		BouncedCount: z.number().refine(Number.isInteger).optional(),
		ClickedCount: z.number().refine(Number.isInteger).optional(),
		ContactID: z.number().refine(Number.isInteger).optional(),
		DeferredCount: z.number().refine(Number.isInteger).optional(),
		DeliveredCount: z.number().refine(Number.isInteger).optional(),
		HardBouncedCount: z.number().refine(Number.isInteger).optional(),
		LastActivityAt: z.string().optional(),
		MarketingContacts: z.number().refine(Number.isInteger).optional(),
		OpenedCount: z.number().refine(Number.isInteger).optional(),
		ProcessedCount: z.number().refine(Number.isInteger).optional(),
		PreQueuedCount: z.number().refine(Number.isInteger).optional(),
		QueuedCount: z.number().refine(Number.isInteger).optional(),
		SoftBouncedCount: z.number().refine(Number.isInteger).optional(),
		SpamComplaintCount: z.number().refine(Number.isInteger).optional(),
		UnsubscribedCount: z.number().refine(Number.isInteger).optional(),
		UserMarketingContacts: z.number().refine(Number.isInteger).optional(),
		WorkFlowExitedCount: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputMailjetArrayListrecipientstatisticsData = z
	.object({ Name: z.string().optional(), Value: z.string().optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputMailjetOutputListrecipientstatistics = z
	.object({
		BlockedCount: z.number().refine(Number.isInteger).optional(),
		BouncedCount: z.number().refine(Number.isInteger).optional(),
		ClickedCount: z.number().refine(Number.isInteger).optional(),
		Data: z.array(outputMailjetArrayListrecipientstatisticsData).optional(),
		DeferredCount: z.number().refine(Number.isInteger).optional(),
		DeliveredCount: z.number().refine(Number.isInteger).optional(),
		HardBouncedCount: z.number().refine(Number.isInteger).optional(),
		LastActivityAt: z.string().optional(),
		ListRecipientID: z.number().refine(Number.isInteger).optional(),
		OpenedCount: z.number().refine(Number.isInteger).optional(),
		PreQueuedCount: z.number().refine(Number.isInteger).optional(),
		ProcessedCount: z.number().refine(Number.isInteger).optional(),
		QueuedCount: z.number().refine(Number.isInteger).optional(),
		SoftBouncedCount: z.number().refine(Number.isInteger).optional(),
		SpamComplaintCount: z.number().refine(Number.isInteger).optional(),
		UnsubscribedCount: z.number().refine(Number.isInteger).optional(),
		WorkFlowExitedCount: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputMailjetOutputLinkClick = z
	.object({
		ClickedEventsCount: z.number().refine(Number.isInteger).optional(),
		ClickedMessagesCount: z.number().refine(Number.isInteger).optional(),
		PositionIndex: z.number().refine(Number.isInteger).optional(),
		URL: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputMailjetOutputToplinkclicked = z
	.object({
		ClickedCount: z.number().refine(Number.isInteger).optional(),
		LinkId: z.number().refine(Number.isInteger).optional(),
		Url: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputMailjetOutputUseragentstatistics = z
	.object({
		Count: z.number().refine(Number.isInteger).optional(),
		DistinctCount: z.number().refine(Number.isInteger).optional(),
		Platform: z.string().optional(),
		UserAgent: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputMailjetOutputRecipientEsp = z
	.object({
		AttemptedMessagesCount: z.number().refine(Number.isInteger).optional(),
		ClickedMessagesCount: z.number().refine(Number.isInteger).optional(),
		DeferredMessagesCount: z.number().refine(Number.isInteger).optional(),
		DeliveredMessagesCount: z.number().refine(Number.isInteger).optional(),
		HardBouncedMessagesCount: z.number().refine(Number.isInteger).optional(),
		ESPName: z.string().optional(),
		OpenedMessagesCount: z.number().refine(Number.isInteger).optional(),
		SoftBouncedMessagesCount: z.number().refine(Number.isInteger).optional(),
		SpamReportsCount: z.number().refine(Number.isInteger).optional(),
		UnsubscribedMessagesCount: z.number().refine(Number.isInteger).optional(),
		OpenRate: z.number().optional(),
		ClickThroughRate: z.number().optional(),
		SoftBouncedRate: z.number().optional(),
		HardBouncedRate: z.number().optional(),
		UnsubscribedRate: z.number().optional(),
		SpamReportsRate: z.number().optional(),
		DeferredRate: z.number().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputMailjetOutputContact = z
	.object({
		IsExcludedFromCampaigns: z.boolean().optional(),
		Name: z.string().optional(),
		CreatedAt: z.string().optional(),
		DeliveredCount: z.number().refine(Number.isInteger).optional(),
		Email: z.string().optional(),
		ExclusionFromCampaignsUpdatedAt: z.string().optional(),
		ID: z.number().refine(Number.isInteger).optional(),
		IsOptInPending: z.boolean().optional(),
		IsSpamComplaining: z.boolean().optional(),
		LastActivityAt: z.string().optional(),
		LastUpdateAt: z.string().optional(),
		UnsubscribedAt: z.string().optional(),
		UnsubscribedBy: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputMailjetNewContact = z.strictObject({
	IsExcludedFromCampaigns: z.boolean().optional(),
	Name: z.string().optional(),
	Email: z.string(),
});
const inputMailjetUpdateContact = z.strictObject({
	IsExcludedFromCampaigns: z.boolean().optional(),
	Name: z.string().optional(),
});
const outputMailjetOutputContactmetadata = z
	.object({
		Datatype: z.string().optional(),
		ID: z.number().refine(Number.isInteger).optional(),
		Name: z.string().optional(),
		NameSpace: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputMailjetNewContactmetadata = z.strictObject({
	Datatype: z.string().optional(),
	Name: z.string(),
	NameSpace: z.string().optional(),
});
const inputMailjetUpdateContactmetadata = z.strictObject({
	Datatype: z.string().optional(),
	Name: z.string().optional(),
});
const outputMailjetArrayContactdataData = z
	.object({ Name: z.string().optional(), Value: z.string().optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputMailjetOutputContactdata = z
	.object({
		Data: z.array(outputMailjetArrayContactdataData).optional(),
		ContactID: z.number().refine(Number.isInteger).optional(),
		ID: z.number().refine(Number.isInteger).optional(),
		MethodCollection: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputMailjetArrayContactdataData = z.strictObject({
	Name: z.string().optional(),
	Value: z.string().optional(),
});
const inputMailjetUpdateContactdata = z.strictObject({
	Data: z.array(inputMailjetArrayContactdataData).optional(),
});
const outputMailjetOutputContactslist = z
	.object({
		IsDeleted: z.boolean().optional(),
		Name: z.string().optional(),
		Address: z.string().optional(),
		CreatedAt: z.string().optional(),
		ID: z.number().refine(Number.isInteger).optional(),
		SubscriberCount: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputMailjetNewContactslist = z.strictObject({
	IsDeleted: z.boolean().optional(),
	Name: z.string(),
});
const inputMailjetUpdateContactslist = z.strictObject({
	IsDeleted: z.boolean().optional(),
	Name: z.string().optional(),
});
const outputMailjetOutputContactGetcontactslists = z
	.object({
		ListID: z.number().refine(Number.isInteger).optional(),
		IsUnsub: z.boolean().optional(),
		IsActive: z.boolean().optional(),
		SubscribedAt: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputMailjetNewContactManagecontactslists = z.strictObject({
	ContactsLists: z.array(
		z.strictObject({
			ListID: z.number().refine(Number.isInteger),
			Action: z.enum(['addforce', 'addnoforce', 'remove', 'unsub']),
		}),
	),
});
const outputMailjetOutputContactManagecontactslists = z
	.object({
		ContactsLists: z
			.array(
				z
					.object({
						ListID: z.number().refine(Number.isInteger).optional(),
						Action: z
							.enum(['addforce', 'addnoforce', 'remove', 'unsub'])
							.optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputMailjetNewContactslistManageContact = z.strictObject({
	Name: z.string().optional(),
	Properties: z.record(z.string(), z.json()).optional(),
	Action: z.string(),
	Email: z.string(),
});
const outputMailjetOutputContactslistManageContact = z
	.object({
		Name: z.string().optional(),
		Properties: z.record(z.string(), z.json()).optional(),
		Action: z.string().optional(),
		Email: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputMailjetOutputContactslistsignup = z
	.object({
		ConfirmAt: z.number().refine(Number.isInteger).optional(),
		ConfirmIp: z.string().optional(),
		ContactID: z.number().refine(Number.isInteger).optional(),
		Email: z.string().optional(),
		ID: z.number().refine(Number.isInteger).optional(),
		ListID: z.number().refine(Number.isInteger).optional(),
		SignupAt: z.number().refine(Number.isInteger).optional(),
		SignupIp: z.string().optional(),
		SignupKey: z.string().optional(),
		SourceId: z.number().refine(Number.isInteger).optional(),
		Source: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputMailjetOutputListrecipient = z
	.object({
		IsUnsubscribed: z.boolean().optional(),
		ContactID: z.number().refine(Number.isInteger).optional(),
		ID: z.number().refine(Number.isInteger).optional(),
		IsActive: z.boolean().optional(),
		ListID: z.number().refine(Number.isInteger).optional(),
		ListName: z.string().optional(),
		SubscribedAt: z.string().optional(),
		UnsubscribedAt: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputMailjetNewListrecipient = z.strictObject({
	IsUnsubscribed: z.boolean().optional(),
	ContactID: z.int(),
	ContactAlt: z.string().optional(),
	ListID: z.int(),
	ListAlt: z.string().optional(),
});
const inputMailjetUpdateListrecipient = z.strictObject({
	IsUnsubscribed: z.boolean().optional(),
});
const inputMailjetNewContactManagemanycontacts = z.strictObject({
	Contacts: z.array(
		z.strictObject({
			Email: z.string(),
			Name: z.string().optional(),
			IsExcludedFromCampaigns: z.boolean().optional(),
			Properties: z.record(z.string(), z.json()).optional(),
		}),
	),
	ContactsLists: z
		.array(
			z.strictObject({
				ListID: z.number().refine(Number.isInteger),
				Action: z.enum(['addforce', 'addnoforce', 'remove', 'unsub']),
			}),
		)
		.optional(),
});
const outputMailjetActionIDContactManagemanycontacts = z
	.object({ JobID: z.number().refine(Number.isInteger).optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputMailjetOutputContactManagemanycontacts = z
	.object({
		ContactsLists: z
			.array(
				z
					.object({
						ListID: z.number().refine(Number.isInteger).optional(),
						Action: z
							.enum(['addforce', 'addnoforce', 'remove', 'unsub'])
							.optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
		Count: z.number().refine(Number.isInteger).optional(),
		Error: z.string().optional(),
		ErrorFile: z.string().optional(),
		JobEnd: z.string().optional(),
		JobStart: z.string().optional(),
		Status: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputMailjetNewContactslistManageManyContacts = z.strictObject({
	Action: z.string(),
	Contacts: z.array(
		z.strictObject({
			Email: z.string(),
			Name: z.string().optional(),
			IsExcludedFromCampaigns: z.boolean().optional(),
			Properties: z.record(z.string(), z.json()).optional(),
		}),
	),
});
const outputMailjetActionIDContactslistManageManyContacts = z
	.object({ JobID: z.number().refine(Number.isInteger).optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputMailjetOutputContactslistManageManyContacts = z
	.object({
		ContactsLists: z
			.array(
				z
					.object({
						ListID: z.number().refine(Number.isInteger).optional(),
						Action: z
							.enum(['addforce', 'addnoforce', 'remove', 'unsub'])
							.optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
		Count: z.number().refine(Number.isInteger).optional(),
		Error: z.string().optional(),
		ErrorFile: z.string().optional(),
		JobEnd: z.string().optional(),
		JobStart: z.string().optional(),
		Status: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputMailjetNewContactslistImportList = z.strictObject({
	Action: z.string(),
	ListID: z.int(),
});
const outputMailjetActionIDContactslistImportList = z
	.object({ JobID: z.number().refine(Number.isInteger).optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputMailjetOutputContactslistImportList = z
	.object({
		JobID: z.number().refine(Number.isInteger).optional(),
		Action: z.string().optional(),
		ListID: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputMailjetNewCsvimport = z.strictObject({
	ErrTreshold: z.int().optional(),
	ImportOptions: z.string().optional(),
	Method: z.string().optional(),
	ContactsListID: z.int().optional(),
	DataID: z.int(),
});
const outputMailjetOutputCsvimport = z
	.object({
		ErrTreshold: z.number().refine(Number.isInteger).optional(),
		ImportOptions: z.string().optional(),
		Method: z.string().optional(),
		AliveAt: z.string().optional(),
		ContactsListID: z.number().refine(Number.isInteger).optional(),
		Count: z.number().refine(Number.isInteger).optional(),
		Current: z.number().refine(Number.isInteger).optional(),
		DataID: z.number().refine(Number.isInteger).optional(),
		Errcount: z.number().refine(Number.isInteger).optional(),
		ID: z.number().refine(Number.isInteger).optional(),
		JobEnd: z.string().optional(),
		JobStart: z.string().optional(),
		RequestAt: z.string().optional(),
		Status: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputMailjetUpdateCsvimport = z.strictObject({
	ErrTreshold: z.int().optional(),
	ImportOptions: z.string().optional(),
	Method: z.string().optional(),
	ContactsListID: z.int().optional(),
	DataID: z.int().optional(),
	Status: z.string().optional(),
});
const inputMailjetNewContactslistVerify = z.strictObject({
	Method: z.string().optional(),
});
const outputMailjetActionIDContactslistVerify = z
	.object({ JobID: z.number().refine(Number.isInteger).optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputMailjetOutputContactslistVerifyData = z
	.object({
		Akid: z.number().refine(Number.isInteger).optional(),
		ContactListID: z.number().refine(Number.isInteger).optional(),
		Count: z.number().refine(Number.isInteger).optional(),
		Error: z.string().optional(),
		ID: z.number().refine(Number.isInteger).optional(),
		JobEnd: z.string().optional(),
		JobStart: z.string().optional(),
		Method: z.string().optional(),
		ResponseURL: z.string().optional(),
		Status: z.string().optional(),
		Summary: z
			.object({
				result: z.record(z.string(), z.json()).optional(),
				risk: z.record(z.string(), z.json()).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputMailjetOutputContactfilter = z
	.object({
		Description: z.string().optional(),
		Expression: z.string().optional(),
		Name: z.string().optional(),
		ID: z.number().refine(Number.isInteger).optional(),
		Status: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputMailjetNewContactfilter = z.strictObject({
	Description: z.string().optional(),
	Expression: z.string(),
	Name: z.string(),
});
const inputMailjetUpdateContactfilter = z.strictObject({
	Description: z.string().optional(),
	Expression: z.string().optional(),
	Name: z.string().optional(),
	Status: z.string().optional(),
});
const outputMailjetOutputTemplate = z
	.object({
		Author: z.string().optional(),
		Categories: z.array(z.string()).optional(),
		Copyright: z.string().optional(),
		Description: z.string().optional(),
		EditMode: z.number().refine(Number.isInteger).optional(),
		IsStarred: z.boolean().optional(),
		IsTextPartGenerationEnabled: z.boolean().optional(),
		Locale: z.string().optional(),
		Name: z.string().optional(),
		OwnerType: z.string().optional(),
		Presets: z.string().optional(),
		Purposes: z
			.array(z.enum(['marketing', 'transactional', 'automation']))
			.optional(),
		ID: z.number().refine(Number.isInteger).optional(),
		OwnerId: z.number().refine(Number.isInteger).optional(),
		LocaleList: z.array(z.string()).optional(),
		Previews: z.array(z.number().refine(Number.isInteger)).optional(),
		CreatedAt: z.string().optional(),
		LastUpdatedAt: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputMailjetNewTemplate = z.strictObject({
	Author: z.string().optional(),
	Categories: z.array(z.string()).optional(),
	Copyright: z.string().optional(),
	Description: z.string().optional(),
	EditMode: z.int().optional(),
	IsStarred: z.boolean().optional(),
	IsTextPartGenerationEnabled: z.boolean().optional(),
	Locale: z.string().optional(),
	Name: z.string(),
	OwnerType: z.string().optional(),
	Presets: z.string().optional(),
	Purposes: z
		.array(z.enum(['marketing', 'transactional', 'automation']))
		.optional(),
});
const inputMailjetUpdateTemplate = z.strictObject({
	Author: z.string().optional(),
	Categories: z.array(z.string()).optional(),
	Copyright: z.string().optional(),
	Description: z.string().optional(),
	EditMode: z.int().optional(),
	IsStarred: z.boolean().optional(),
	IsTextPartGenerationEnabled: z.boolean().optional(),
	Locale: z.string().optional(),
	Name: z.string().optional(),
	OwnerType: z.string().optional(),
	Presets: z.string().optional(),
	Purposes: z
		.array(z.enum(['marketing', 'transactional', 'automation']))
		.optional(),
});
const outputMailjetOutputTemplateDetailcontent = z
	.object({
		Headers: z
			.object({
				From: z.string().optional(),
				Subject: z.string().optional(),
				'Reply-to': z.string().optional(),
				'Reply-To': z.string().optional(),
				ReplyEmail: z.string().optional(),
				SenderName: z.string().optional(),
				SenderEmail: z.string().optional(),
				'X-MJ-TemplateLanguage': z.string().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		'Html-part': z.string().optional(),
		MJMLContent: z
			.union([z.string(), z.record(z.string(), z.json())])
			.optional(),
		'Text-part': z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputMailjetNewTemplateDetailcontent = z.strictObject({
	Headers: z
		.strictObject({
			From: z.string().optional(),
			Subject: z.string().optional(),
			'Reply-to': z.string().optional(),
			'Reply-To': z.string().optional(),
			ReplyEmail: z.string().optional(),
			SenderName: z.string().optional(),
			SenderEmail: z.string().optional(),
			'X-MJ-TemplateLanguage': z.string().optional(),
		})
		.optional(),
	'Html-part': z.string().optional(),
	MJMLContent: z.union([z.string(), z.record(z.string(), z.json())]).optional(),
	'Text-part': z.string().optional(),
});
const outputMailjetOutputCampaigndraft = z
	.object({
		AXFraction: z.number().optional(),
		AXFractionName: z.string().optional(),
		AXTestingID: z.number().refine(Number.isInteger).optional(),
		Current: z.number().refine(Number.isInteger).optional(),
		EditMode: z.string().optional(),
		IsStarred: z.boolean().optional(),
		IsTextPartIncluded: z.boolean().optional(),
		ReplyEmail: z.string().optional(),
		SenderName: z.string().optional(),
		TemplateID: z.number().refine(Number.isInteger).optional(),
		Title: z.string().optional(),
		CampaignID: z.number().refine(Number.isInteger).optional(),
		ContactsListID: z.number().refine(Number.isInteger).optional(),
		CreatedAt: z.string().optional(),
		DeliveredAt: z.string().optional(),
		ID: z.number().refine(Number.isInteger).optional(),
		IsCampaignTemplate: z.boolean().optional(),
		Locale: z.string().optional(),
		ModifiedAt: z.string().optional(),
		PreviewText: z.string().optional(),
		Preset: z.string().optional(),
		SegmentationID: z.number().refine(Number.isInteger).optional(),
		Sender: z.string().optional(),
		SenderEmail: z.string().optional(),
		Status: z.number().refine(Number.isInteger).optional(),
		Subject: z.string().optional(),
		Url: z.string().optional(),
		Used: z.boolean().optional(),
		VarCount: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputMailjetNewCampaigndraft = z.strictObject({
	AXFraction: z.number().optional(),
	AXFractionName: z.string().optional(),
	AXTestingID: z.int().optional(),
	Current: z.int().optional(),
	EditMode: z.string().optional(),
	IsStarred: z.boolean().optional(),
	IsTextPartIncluded: z.boolean().optional(),
	ReplyEmail: z.string().optional(),
	SenderName: z.string().optional(),
	TemplateID: z.int().optional(),
	Title: z.string().optional(),
	ContactsListID: z.int().optional(),
	ContactsListAlt: z.string().optional(),
	Locale: z.string(),
	SegmentationID: z.int().optional(),
	SegmentationAlt: z.string().optional(),
	Sender: z.string().optional(),
	SenderEmail: z.string().optional(),
	Subject: z.string(),
});
const inputMailjetUpdateCampaigndraft = z.strictObject({
	AXFraction: z.number().optional(),
	AXFractionName: z.string().optional(),
	AXTestingID: z.int().optional(),
	Current: z.int().optional(),
	EditMode: z.string().optional(),
	IsStarred: z.boolean().optional(),
	IsTextPartIncluded: z.boolean().optional(),
	ReplyEmail: z.string().optional(),
	SenderName: z.string().optional(),
	TemplateID: z.int().optional(),
	Title: z.string().optional(),
	ContactsListID: z.int().optional(),
	Locale: z.string().optional(),
	SegmentationID: z.int().optional(),
	SegmentationAlt: z.string().optional(),
	Sender: z.string().optional(),
	SenderEmail: z.string().optional(),
	Status: z.string().optional(),
	Subject: z.string().optional(),
});
const outputMailjetOutputCampaigndraftDetailcontent = z
	.object({
		Headers: z.record(z.string(), z.json()).optional(),
		'Html-part': z.string().optional(),
		MJMLContent: z
			.union([z.string(), z.record(z.string(), z.json())])
			.optional(),
		'Text-part': z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputMailjetNewCampaigndraftDetailcontent = z.strictObject({
	Headers: z.record(z.string(), z.json()).optional(),
	'Html-part': z.string().optional(),
	MJMLContent: z.union([z.string(), z.record(z.string(), z.json())]).optional(),
	'Text-part': z.string().optional(),
});
const inputMailjetArrayCampaigndraftTestRecipients = z.strictObject({
	Email: z.string(),
	Name: z.string().optional(),
});
const inputMailjetNewCampaigndraftTest = z.strictObject({
	Recipients: z.array(inputMailjetArrayCampaigndraftTestRecipients),
});
const outputMailjetActionStatusCampaigndraftTest = z.object({
	Status: z.string(),
});
const outputMailjetOutputCampaigndraftSchedule = z.object({
	Date: z.string().optional(),
	Status: z.string(),
});
const inputMailjetNewCampaigndraftSchedule = z.strictObject({
	Date: z.string(),
});
const inputMailjetUpdateCampaigndraftSchedule = z.strictObject({
	Date: z.string().optional(),
});
const outputMailjetActionStatusCampaigndraftSend = z.object({
	Status: z.string(),
});
const outputMailjetActionStatusCampaigndraftStatus = z.object({
	Status: z.string(),
});
const outputMailjetOutputCampaign = z
	.object({
		IsDeleted: z.boolean().optional(),
		IsStarred: z.boolean().optional(),
		CampaignType: z.number().refine(Number.isInteger).optional(),
		ClickTracked: z.number().refine(Number.isInteger).optional(),
		CreatedAt: z.string().optional(),
		CustomValue: z.string().optional(),
		FirstMessageID: z.number().refine(Number.isInteger).optional(),
		FromEmail: z.string().optional(),
		FromID: z.number().refine(Number.isInteger).optional(),
		FromName: z.string().optional(),
		HasHtmlCount: z.number().refine(Number.isInteger).optional(),
		HasTxtCount: z.number().refine(Number.isInteger).optional(),
		ID: z.number().refine(Number.isInteger).optional(),
		ListID: z.number().refine(Number.isInteger).optional(),
		NewsLetterID: z.number().refine(Number.isInteger).optional(),
		OpenTracked: z.number().refine(Number.isInteger).optional(),
		SegmentationID: z.number().refine(Number.isInteger).optional(),
		SendEndAt: z.string().optional(),
		SendStartAt: z.string().optional(),
		SpamassScore: z.number().optional(),
		Status: z.number().refine(Number.isInteger).optional(),
		Subject: z.string().optional(),
		UnsubscribeTrackedCount: z.number().refine(Number.isInteger).optional(),
		WorkflowID: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputMailjetUpdateCampaign = z.strictObject({
	IsDeleted: z.boolean().optional(),
	IsStarred: z.boolean().optional(),
});
const outputMailjetOutputSender = z
	.object({
		EmailType: z.string().optional(),
		IsDefaultSender: z.boolean().optional(),
		Name: z.string().optional(),
		CreatedAt: z.string().optional(),
		DNSID: z.number().refine(Number.isInteger).optional(),
		Email: z.string().optional(),
		Filename: z.string().optional(),
		ID: z.number().refine(Number.isInteger).optional(),
		Status: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputMailjetNewSender = z.strictObject({
	EmailType: z.string().optional(),
	IsDefaultSender: z.boolean().optional(),
	Name: z.string().optional(),
	Email: z.string(),
});
const inputMailjetUpdateSender = z.strictObject({
	EmailType: z.string().optional(),
	IsDefaultSender: z.boolean().optional(),
	Name: z.string().optional(),
});
const outputMailjetOutputSenderValidate = z
	.object({
		ValidationMethod: z.string().optional(),
		Errors: z.string().optional(),
		GlobalError: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputMailjetOutputDns = z
	.object({
		DKIMRecordName: z.string().optional(),
		DKIMRecordValue: z.string().optional(),
		DKIMStatus: z.string().optional(),
		Domain: z.string().optional(),
		ID: z.number().refine(Number.isInteger).optional(),
		IsCheckInProgress: z.boolean().optional(),
		LastCheckAt: z.string().optional(),
		OwnerShipToken: z.string().optional(),
		OwnerShipTokenRecordName: z.string().optional(),
		SPFRecordValue: z.string().optional(),
		SPFStatus: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputMailjetOutputDnsCheck = z
	.object({
		DKIMErrors: z.string().optional(),
		DKIMRecordCurrentValue: z.string().optional(),
		DKIMStatus: z.string().optional(),
		SPFErrors: z.string().optional(),
		SPFRecordCurrentValue: z.string().optional(),
		SPFStatus: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputMailjetOutputMetasender = z
	.object({
		Description: z.string().optional(),
		CreatedAt: z.string().optional(),
		Email: z.string().optional(),
		Filename: z.string().optional(),
		ID: z.number().refine(Number.isInteger).optional(),
		IsEnabled: z.boolean().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputMailjetNewMetasender = z.strictObject({
	Description: z.string().optional(),
	Email: z.string(),
});
const inputMailjetUpdateMetasender = z.strictObject({
	Description: z.string().optional(),
});
const outputMailjetOutputMyprofile = z
	.object({
		AddressCity: z.string().optional(),
		AddressCountry: z.string().optional(),
		AddressPostalCode: z.string().optional(),
		AddressState: z.string().optional(),
		AddressStreet: z.string().optional(),
		BillingEmail: z.string().optional(),
		BirthdayAt: z.string().optional(),
		CompanyName: z.string().optional(),
		CompanyNumOfEmployees: z.string().optional(),
		ContactPhone: z.string().optional(),
		EstimatedVolume: z.number().refine(Number.isInteger).optional(),
		Features: z.string().optional(),
		Firstname: z.string().optional(),
		Industry: z
			.union([z.number().refine(Number.isInteger), z.enum([''])])
			.optional(),
		JobTitle: z.string().optional(),
		Lastname: z.string().optional(),
		VATNumber: z.string().optional(),
		Website: z.string().optional(),
		ID: z.number().refine(Number.isInteger).optional(),
		VAT: z.number().optional(),
		UserID: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputMailjetUpdateMyprofile = z.strictObject({
	AddressCity: z.string().optional(),
	AddressCountry: z.string().optional(),
	AddressPostalCode: z.string().optional(),
	AddressState: z.string().optional(),
	AddressStreet: z.string().optional(),
	BillingEmail: z.string().optional(),
	BirthdayAt: z.string().optional(),
	CompanyName: z.string().optional(),
	CompanyNumOfEmployees: z.string().optional(),
	ContactPhone: z.string().optional(),
	EstimatedVolume: z.int().optional(),
	Features: z.string().optional(),
	Firstname: z.string().optional(),
	Industry: z.union([z.int(), z.enum([''])]).optional(),
	JobTitle: z.string().optional(),
	Lastname: z.string().optional(),
	VATNumber: z.string().optional(),
	Website: z.string().optional(),
});
const outputMailjetOutputUser = z
	.object({
		ACL: z.string().optional(),
		Email: z.string().optional(),
		LastLoginAt: z.string().optional(),
		Locale: z.string().optional(),
		Timezone: z.string().optional(),
		CreatedAt: z.string().optional(),
		FirstIp: z.string().optional(),
		ID: z.number().refine(Number.isInteger).optional(),
		LastIp: z.string().optional(),
		MaxAllowedAPIKeys: z.number().refine(Number.isInteger).optional(),
		Username: z.string().optional(),
		WarnedRatelimitAt: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputMailjetUpdateUser = z.strictObject({
	ACL: z.string().optional(),
	Email: z.string().optional(),
	LastLoginAt: z.string().optional(),
	Locale: z.string().optional(),
	Timezone: z.string().optional(),
	LastIp: z.string().optional(),
	Username: z.string().optional(),
});
const outputMailjetOutputNewsletter = z
	.object({
		AXFraction: z.number().optional(),
		AXFractionName: z.string().optional(),
		AXTesting: z.record(z.string(), z.json()).optional(),
		Callback: z.string().optional(),
		EditMode: z.string().optional(),
		EditType: z.string().optional(),
		Footer: z.string().optional(),
		FooterAddress: z.string().optional(),
		FooterWYSIWYGType: z.number().refine(Number.isInteger).optional(),
		HeaderFilename: z.string().optional(),
		HeaderLink: z.string().optional(),
		HeaderText: z.string().optional(),
		HeaderUrl: z.string().optional(),
		Ip: z.string().optional(),
		IsStarred: z.boolean().optional(),
		IsTextPartIncluded: z.boolean().optional(),
		Permalink: z.string().optional(),
		PermalinkHost: z.string().optional(),
		PermalinkWYSIWYGType: z.number().refine(Number.isInteger).optional(),
		PolitenessMode: z.number().refine(Number.isInteger).optional(),
		ReplyEmail: z.string().optional(),
		SenderName: z.string().optional(),
		Status: z.number().refine(Number.isInteger).optional(),
		TemplateID: z.number().refine(Number.isInteger).optional(),
		TestAddress: z.string().optional(),
		Title: z.string().optional(),
		Url: z.string().optional(),
		CampaignID: z.number().refine(Number.isInteger).optional(),
		ContactsListID: z.number().refine(Number.isInteger).optional(),
		CreatedAt: z.string().optional(),
		DeliveredAt: z.string().optional(),
		ID: z.number().refine(Number.isInteger).optional(),
		IsHandled: z.boolean().optional(),
		Locale: z.string().optional(),
		ModifiedAt: z.string().optional(),
		SegmentationID: z.number().refine(Number.isInteger).optional(),
		Sender: z.string().optional(),
		SenderEmail: z.string().optional(),
		Subject: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputMailjetNewNewsletter = z.strictObject({
	AXFraction: z.number().optional(),
	AXFractionName: z.string().optional(),
	AXTesting: z.record(z.string(), z.json()).optional(),
	Callback: z.string().optional(),
	EditMode: z.string().optional(),
	EditType: z.string().optional(),
	Footer: z.string().optional(),
	FooterAddress: z.string().optional(),
	FooterWYSIWYGType: z.int().optional(),
	HeaderFilename: z.string().optional(),
	HeaderLink: z.string().optional(),
	HeaderText: z.string().optional(),
	HeaderUrl: z.string().optional(),
	Ip: z.string().optional(),
	IsStarred: z.boolean().optional(),
	IsTextPartIncluded: z.boolean().optional(),
	Permalink: z.string().optional(),
	PermalinkHost: z.string().optional(),
	PermalinkWYSIWYGType: z.int().optional(),
	PolitenessMode: z.int().optional(),
	ReplyEmail: z.string().optional(),
	SenderName: z.string().optional(),
	Status: z.int().optional(),
	TemplateID: z.int().optional(),
	TestAddress: z.string().optional(),
	Title: z.string().optional(),
	Url: z.string().optional(),
	ContactsListID: z.int().optional(),
	ContactsListAlt: z.string().optional(),
	Locale: z.string(),
	SegmentationID: z.int().optional(),
	SegmentationAlt: z.string().optional(),
	Sender: z.string().optional(),
	SenderEmail: z.string().optional(),
	Subject: z.string(),
});
const inputMailjetUpdateNewsletter = z.strictObject({
	AXFraction: z.number().optional(),
	AXFractionName: z.string().optional(),
	AXTesting: z.record(z.string(), z.json()).optional(),
	Callback: z.string().optional(),
	EditMode: z.string().optional(),
	EditType: z.string().optional(),
	Footer: z.string().optional(),
	FooterAddress: z.string().optional(),
	FooterWYSIWYGType: z.int().optional(),
	HeaderFilename: z.string().optional(),
	HeaderLink: z.string().optional(),
	HeaderText: z.string().optional(),
	HeaderUrl: z.string().optional(),
	Ip: z.string().optional(),
	IsStarred: z.boolean().optional(),
	IsTextPartIncluded: z.boolean().optional(),
	Permalink: z.string().optional(),
	PermalinkHost: z.string().optional(),
	PermalinkWYSIWYGType: z.int().optional(),
	PolitenessMode: z.int().optional(),
	ReplyEmail: z.string().optional(),
	SenderName: z.string().optional(),
	Status: z.int().optional(),
	TemplateID: z.int().optional(),
	TestAddress: z.string().optional(),
	Title: z.string().optional(),
	Url: z.string().optional(),
	ContactsListID: z.int().optional(),
	Locale: z.string().optional(),
	SegmentationID: z.int().optional(),
	SegmentationAlt: z.string().optional(),
	Sender: z.string().optional(),
	SenderEmail: z.string().optional(),
	Subject: z.string().optional(),
});
const outputMailjetOutputNewsletterDetailcontent = z
	.object({
		'Html-part': z.string().optional(),
		'Text-part': z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputMailjetNewNewsletterDetailcontent = z.strictObject({
	'Html-part': z.string().optional(),
	'Text-part': z.string().optional(),
});
const inputMailjetUpdateNewsletterDetailcontent = z.strictObject({
	'Html-part': z.string().optional(),
	'Text-part': z.string().optional(),
});
const inputMailjetArrayNewsletterTestRecipients = z.strictObject({
	Email: z.string(),
	Name: z.string().optional(),
});
const inputMailjetNewNewsletterTest = z.strictObject({
	Recipients: z.array(inputMailjetArrayNewsletterTestRecipients),
});
const outputMailjetActionStatusNewsletterTest = z.object({
	Status: z.string(),
});
const outputMailjetOutputNewsletterSchedule = z
	.object({ Date: z.string().optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputMailjetNewNewsletterSchedule = z.strictObject({ Date: z.string() });
const inputMailjetUpdateNewsletterSchedule = z.strictObject({
	Date: z.string().optional(),
});
const outputMailjetActionStatusNewsletterSend = z.object({
	Status: z.string(),
});
const outputMailjetActionStatusNewsletterStatus = z.object({
	Status: z.string(),
});
const outputMailjetOutputApikeytotals = z
	.object({
		BlockedCount: z.number().refine(Number.isInteger).optional(),
		BouncedCount: z.number().refine(Number.isInteger).optional(),
		ClickedCount: z.number().refine(Number.isInteger).optional(),
		DeferredCount: z.number().refine(Number.isInteger).optional(),
		DeliveredCount: z.number().refine(Number.isInteger).optional(),
		HardbouncedCount: z.number().refine(Number.isInteger).optional(),
		LastActivity: z.number().refine(Number.isInteger).optional(),
		OpenedCount: z.number().refine(Number.isInteger).optional(),
		ProcessedCount: z.number().refine(Number.isInteger).optional(),
		QueuedCount: z.number().refine(Number.isInteger).optional(),
		SoftbouncedCount: z.number().refine(Number.isInteger).optional(),
		SpamcomplaintCount: z.number().refine(Number.isInteger).optional(),
		UnsubscribedCount: z.number().refine(Number.isInteger).optional(),
		WorkFlowExitedCount: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputMailjetOutputCampaigngraphstatistics = z
	.object({
		Clickcount: z.number().refine(Number.isInteger).optional(),
		ID: z.number().refine(Number.isInteger).optional(),
		Opencount: z.number().refine(Number.isInteger).optional(),
		Spamcount: z.number().refine(Number.isInteger).optional(),
		Tick: z.number().refine(Number.isInteger).optional(),
		Unsubcount: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputMailjetOutputCampaignstatistics = z
	.object({
		AXTestingID: z.record(z.string(), z.json()).optional(),
		BlockedCount: z.number().refine(Number.isInteger).optional(),
		BouncedCount: z.number().refine(Number.isInteger).optional(),
		CampaignID: z.number().refine(Number.isInteger).optional(),
		CampaignIsStarred: z.boolean().optional(),
		CampaignSendStartAt: z.string().optional(),
		CampaignSubject: z.string().optional(),
		ClickedCount: z.number().refine(Number.isInteger).optional(),
		ContactListName: z.string().optional(),
		DeferredCount: z.number().refine(Number.isInteger).optional(),
		DeliveredCount: z.number().refine(Number.isInteger).optional(),
		HardbouncedCount: z.number().refine(Number.isInteger).optional(),
		LastActivityAt: z.string().optional(),
		NewsLetterID: z.number().refine(Number.isInteger).optional(),
		OpenedCount: z.number().refine(Number.isInteger).optional(),
		PreQueuedCount: z.number().refine(Number.isInteger).optional(),
		ProcessedCount: z.number().refine(Number.isInteger).optional(),
		QueuedCount: z.number().refine(Number.isInteger).optional(),
		SegmentName: z.string().optional(),
		SoftbouncedCount: z.number().refine(Number.isInteger).optional(),
		SpamComplaintCount: z.number().refine(Number.isInteger).optional(),
		UnsubscribedCount: z.number().refine(Number.isInteger).optional(),
		WorkFlowExitedCount: z.number().refine(Number.isInteger).optional(),
		WorkflowID: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputMailjetOutputDomainstatistics = z
	.object({
		BlockedCount: z.number().refine(Number.isInteger).optional(),
		BouncedCount: z.number().refine(Number.isInteger).optional(),
		ClickedCount: z.number().refine(Number.isInteger).optional(),
		DeliveredCount: z.number().refine(Number.isInteger).optional(),
		Domain: z.string().optional(),
		ID: z.number().refine(Number.isInteger).optional(),
		OpenedCount: z.number().refine(Number.isInteger).optional(),
		ProcessedCount: z.number().refine(Number.isInteger).optional(),
		QueuedCount: z.number().refine(Number.isInteger).optional(),
		SpamComplaintCount: z.number().refine(Number.isInteger).optional(),
		UnsubscribedCount: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputMailjetOutputGraphstatistics = z
	.object({
		BlockedCount: z.number().refine(Number.isInteger).optional(),
		BouncedCount: z.number().refine(Number.isInteger).optional(),
		ClickedCount: z.number().refine(Number.isInteger).optional(),
		DeferredCount: z.number().refine(Number.isInteger).optional(),
		DeliveredCount: z.number().refine(Number.isInteger).optional(),
		HardbouncedCount: z.number().refine(Number.isInteger).optional(),
		OpenedCount: z.number().refine(Number.isInteger).optional(),
		ProcessedCount: z.number().refine(Number.isInteger).optional(),
		QueuedCount: z.number().refine(Number.isInteger).optional(),
		RefTimestamp: z.string().optional(),
		SendtimeStart: z.number().refine(Number.isInteger).optional(),
		SoftbouncedCount: z.number().refine(Number.isInteger).optional(),
		SpamcomplaintCount: z.number().refine(Number.isInteger).optional(),
		UnsubscribedCount: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputMailjetOutputListstatistics = z
	.object({
		ActiveCount: z.number().refine(Number.isInteger).optional(),
		ActiveExcludedSubscriberCount: z
			.number()
			.refine(Number.isInteger)
			.optional(),
		ActiveUnsubscribedCount: z.number().refine(Number.isInteger).optional(),
		BlockedCount: z.number().refine(Number.isInteger).optional(),
		BouncedCount: z.number().refine(Number.isInteger).optional(),
		ClickedCount: z.number().refine(Number.isInteger).optional(),
		CreatedAt: z.string().optional(),
		DeferredCount: z.number().refine(Number.isInteger).optional(),
		DeliveredCount: z.number().refine(Number.isInteger).optional(),
		ExcludedSubscriberCount: z.number().refine(Number.isInteger).optional(),
		HardbouncedCount: z.number().refine(Number.isInteger).optional(),
		ID: z.number().refine(Number.isInteger).optional(),
		IsDeleted: z.boolean().optional(),
		LastActivityAt: z.string().optional(),
		Name: z.string().optional(),
		OpenedCount: z.number().refine(Number.isInteger).optional(),
		PreQueuedCount: z.number().refine(Number.isInteger).optional(),
		ProcessedCount: z.number().refine(Number.isInteger).optional(),
		QueuedCount: z.number().refine(Number.isInteger).optional(),
		SoftbouncedCount: z.number().refine(Number.isInteger).optional(),
		SpamComplaintCount: z.number().refine(Number.isInteger).optional(),
		SubscriberCount: z.number().refine(Number.isInteger).optional(),
		UnsubscribedCount: z.number().refine(Number.isInteger).optional(),
		WorkFlowExitedCount: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputMailjetOutputMessagestatistics = z
	.object({
		AverageClickDelay: z.number().optional(),
		AverageClickedCount: z.number().optional(),
		AverageOpenDelay: z.number().optional(),
		AverageOpenedCount: z.number().optional(),
		BlockedCount: z.number().refine(Number.isInteger).optional(),
		BouncedCount: z.number().refine(Number.isInteger).optional(),
		CampaignCount: z.number().refine(Number.isInteger).optional(),
		ClickedCount: z.number().refine(Number.isInteger).optional(),
		DeferredCount: z.number().refine(Number.isInteger).optional(),
		DeliveredCount: z.number().refine(Number.isInteger).optional(),
		HardbouncedCount: z.number().refine(Number.isInteger).optional(),
		OpenedCount: z.number().refine(Number.isInteger).optional(),
		ProcessedCount: z.number().refine(Number.isInteger).optional(),
		QueuedCount: z.number().refine(Number.isInteger).optional(),
		SoftbouncedCount: z.number().refine(Number.isInteger).optional(),
		SpamComplaintCount: z.number().refine(Number.isInteger).optional(),
		TotalClicksCount: z.number().refine(Number.isInteger).optional(),
		TotalOpensCount: z.number().refine(Number.isInteger).optional(),
		TransactionalCount: z.number().refine(Number.isInteger).optional(),
		UnsubscribedCount: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputMailjetOutputOpenstatistics = z
	.object({
		OpenedCount: z.number().refine(Number.isInteger).optional(),
		OpenedDelay: z.number().optional(),
		ProcessedCount: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputMailjetOutputSenderstatistics = z
	.object({
		BlockedCount: z.number().refine(Number.isInteger).optional(),
		BouncedCount: z.number().refine(Number.isInteger).optional(),
		ClickedCount: z.number().refine(Number.isInteger).optional(),
		DeferredCount: z.number().refine(Number.isInteger).optional(),
		DeliveredCount: z.number().refine(Number.isInteger).optional(),
		LastActivityAt: z.string().optional(),
		HardBouncedCount: z.number().refine(Number.isInteger).optional(),
		OpenedCount: z.number().refine(Number.isInteger).optional(),
		PreQueuedCount: z.number().refine(Number.isInteger).optional(),
		ProcessedCount: z.number().refine(Number.isInteger).optional(),
		QueuedCount: z.number().refine(Number.isInteger).optional(),
		SenderID: z.number().refine(Number.isInteger).optional(),
		SoftbouncedCount: z.number().refine(Number.isInteger).optional(),
		SpamComplaintCount: z.number().refine(Number.isInteger).optional(),
		UnsubscribedCount: z.number().refine(Number.isInteger).optional(),
		WorkFlowExitedCount: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputPassporttemplatesResponse = z.object({
	Count: z.number().refine(Number.isInteger).optional(),
	Data: z.array(
		z
			.object({
				ID: z.number().refine(Number.isInteger).optional(),
				OrganisationID: z.number().refine(Number.isInteger).optional(),
				Name: z.string().optional(),
				EditMode: z.number().refine(Number.isInteger).optional(),
				LabelIDs: z.array(z.number().refine(Number.isInteger)).optional(),
				LastContentType: z.string().nullable().optional(),
				PartialIDs: z
					.array(z.number().refine(Number.isInteger))
					.nullable()
					.optional(),
				Purposes: z.array(z.string()).optional(),
				Categories: z.array(z.string()).nullable().optional(),
				Presets: z.string().nullable().optional(),
				ExternalID: z.string().nullable().optional(),
				Description: z.string().nullable().optional(),
				IsPublished: z.boolean().optional(),
				IsStarred: z.boolean().optional(),
				SoftDeleted: z.boolean().optional(),
				IsTextPartGenerationEnabled: z.boolean().optional(),
				CreatedAt: z.string().optional(),
				UpdatedAt: z.string().optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
	),
	Total: z.number().refine(Number.isInteger).optional(),
});
const inputPassportCreateTemplateRequest = z.strictObject({
	Name: z.string(),
	EditMode: z.int().optional(),
	LabelIDs: z.array(z.int()).optional(),
	Purposes: z
		.array(z.enum(['marketing', 'transactional', 'automation', 'opt-in']))
		.optional(),
	Description: z.string().nullable().optional(),
	IsStarred: z.boolean().optional(),
	IsTextPartGenerationEnabled: z.boolean().optional(),
});
const inputPassportUpdateTemplateRequest = z.strictObject({
	Name: z.string().optional(),
	EditMode: z.int().optional(),
	LabelIDs: z.array(z.int()).optional(),
	Purposes: z
		.array(z.enum(['marketing', 'transactional', 'automation', 'opt-in']))
		.optional(),
	Description: z.string().nullable().optional(),
	IsStarred: z.boolean().optional(),
	IsTextPartGenerationEnabled: z.boolean().optional(),
});
const outputPassporttemplateContent = z
	.object({
		ID: z.number().refine(Number.isInteger).optional(),
		OrganisationID: z.number().refine(Number.isInteger).optional(),
		UserID: z.number().refine(Number.isInteger).optional(),
		TemplateID: z.number().refine(Number.isInteger).optional(),
		ContentType: z.string().optional(),
		Author: z.string().nullable().optional(),
		Name: z.string().optional(),
		IsLocked: z.boolean().optional(),
		Locale: z.string().optional(),
		MJMLPart: z.string().nullable().optional(),
		HTMLPart: z.string().nullable().optional(),
		TextPart: z.string().nullable().optional(),
		Headers: z.record(z.string(), z.json()).optional(),
		CreatedAt: z.string().optional(),
		UpdatedAt: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputPassporttemplateContentsResponse = z.object({
	Count: z.number().refine(Number.isInteger).optional(),
	Data: z.array(outputPassporttemplateContent),
	Total: z.number().refine(Number.isInteger).optional(),
});
const inputPassportCreateTemplateContentRequest = z.strictObject({
	Author: z.string().optional(),
	Name: z.string().optional(),
	Locale: z.string(),
	MJMLPart: z.string().optional(),
	HTMLPart: z.string().optional(),
	TextPart: z.string().optional(),
	Headers: z
		.strictObject({
			Subject: z.string().optional(),
			From: z.string().optional(),
			'Reply-To': z.string().optional(),
			SenderName: z.string().optional(),
			SenderEmail: z.string().optional(),
		})
		.optional(),
});
const inputPassportUpdateTemplateContentRequest = z.strictObject({
	Author: z.string().optional(),
	Name: z.string().optional(),
	Locale: z.string().optional(),
	MJMLPart: z.string().nullable().optional(),
	HTMLPart: z.string().nullable().optional(),
	TextPart: z.string().nullable().optional(),
	Headers: z
		.strictObject({
			Subject: z.string().optional(),
			From: z.string().optional(),
			'Reply-To': z.string().optional(),
			SenderName: z.string().optional(),
			SenderEmail: z.string().optional(),
		})
		.optional(),
});
const outputPassportimagesResponse = z.object({
	Count: z.number().refine(Number.isInteger).optional(),
	Data: z.array(
		z
			.object({
				ID: z.string().optional(),
				OrganisationID: z.number().refine(Number.isInteger).optional(),
				Name: z.string().optional(),
				Status: z.string().optional(),
				TargetContent: z.string().optional(),
				ImageSize: z.number().refine(Number.isInteger).optional(),
				ThumbnailSize: z.number().refine(Number.isInteger).optional(),
				TotalSize: z.number().refine(Number.isInteger).optional(),
				LabelIDs: z.array(z.number().refine(Number.isInteger)).optional(),
				IsStarred: z.boolean().optional(),
				ImageUrl: z.string().optional(),
				ThumbnailUrl: z.string().nullable().optional(),
				CreatedAt: z.string().optional(),
				UpdatedAt: z.string().optional(),
				ExpiresAt: z.string().optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
	),
	Total: z.number().refine(Number.isInteger).optional(),
});
const inputPassportUpdateImageMetadataRequest = z.strictObject({
	Name: z.string().optional(),
	Status: z.enum(['open', 'locked']).optional(),
	LabelIDs: z.array(z.int()).optional(),
	IsStarred: z.boolean().optional(),
});
const outputPassportlabelsResponse = z.object({
	Count: z.number().refine(Number.isInteger).optional(),
	Data: z.array(
		z
			.object({
				ID: z.number().refine(Number.isInteger).optional(),
				OrganisationID: z.number().refine(Number.isInteger).optional(),
				Name: z.string().optional(),
				Color: z.string().optional(),
				UsedFor: z.string().optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
	),
	Total: z.number().refine(Number.isInteger).optional(),
});
const inputPassportCreateLabelRequest = z.strictObject({
	Name: z.string(),
	Color: z.string(),
	UsedFor: z.enum(['resource', 'image']).optional(),
});
const inputPassportUpdateLabelRequest = z.strictObject({
	Name: z.string().optional(),
	Color: z.string().optional(),
});
const operations = {
	'apikeytotals.list': operation(
		'apikeytotals.list',
		'GET',
		'/v3/REST/apikeytotals',
		z.strictObject({
			Limit: z.int().min(1).max(1000).optional(),
			Offset: z.int().min(0).optional(),
			Sort: z.string().optional(),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputApikeytotals),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'API Key Totals',
		'read',
	),
	'bouncestatistics.get': operation(
		'bouncestatistics.get',
		'GET',
		'/v3/REST/bouncestatistics/{message_ID}',
		z.strictObject({
			message_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputBouncestatistics),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Bounce Statistics by ID',
		'read',
	),
	'bouncestatistics.list': operation(
		'bouncestatistics.list',
		'GET',
		'/v3/REST/bouncestatistics',
		z.strictObject({
			CampaignID: z.int().optional(),
			ContactsList: z.int().optional(),
			EventFromTs: z.string().optional(),
			EventToTs: z.string().optional(),
			FromTS: z.string().optional(),
			Period: z.string().optional(),
			ToTS: z.string().optional(),
			Limit: z.int().min(1).max(1000).optional(),
			Offset: z.int().min(0).optional(),
			Sort: z.string().optional(),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputBouncestatistics),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Bounce Statistics',
		'read',
	),
	'campaigngraphstatistics.get': operation(
		'campaigngraphstatistics.get',
		'GET',
		'/v3/REST/campaigngraphstatistics/{campaign_ID}',
		z.strictObject({
			campaign_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			Click: z.boolean().optional(),
			Open: z.boolean().optional(),
			Range: z.string().optional(),
			Spam: z.boolean().optional(),
			Unsub: z.boolean().optional(),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputCampaigngraphstatistics),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Campaign Graph Statistics by ID',
		'read',
	),
	'campaigngraphstatistics.list': operation(
		'campaigngraphstatistics.list',
		'GET',
		'/v3/REST/campaigngraphstatistics',
		z.strictObject({
			Click: z.boolean().optional(),
			IDS: z.string(),
			Open: z.boolean().optional(),
			Range: z.string().optional(),
			Spam: z.boolean().optional(),
			Unsub: z.boolean().optional(),
			Limit: z.int().min(1).max(1000).optional(),
			Offset: z.int().min(0).optional(),
			Sort: z.string().optional(),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputCampaigngraphstatistics),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Campaign Graph Statistics',
		'read',
	),
	'campaignoverview.get': operation(
		'campaignoverview.get',
		'GET',
		'/v3/REST/campaignoverview/{ID}',
		z.strictObject({
			ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			IDType: z.string(),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputCampaignoverview),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Campaign Overview by ID',
		'read',
	),
	'campaignoverview.list': operation(
		'campaignoverview.list',
		'GET',
		'/v3/REST/campaignoverview',
		z.strictObject({
			All: z.boolean().optional(),
			Archived: z.boolean().optional(),
			Drafts: z.boolean().optional(),
			ID: z.int().optional(),
			IDType: z.string().optional(),
			Programmed: z.boolean().optional(),
			Sent: z.boolean().optional(),
			Starred: z.boolean().optional(),
			Subject: z.string().optional(),
			Limit: z.int().min(1).max(1000).optional(),
			Offset: z.int().min(0).optional(),
			Sort: z.string().optional(),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputCampaignoverview),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Campaign Overview List',
		'read',
	),
	'campaigns.get': operation(
		'campaigns.get',
		'GET',
		'/v3/REST/campaign/{campaign_ID}',
		z.strictObject({
			campaign_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputCampaign),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Campaign by ID',
		'read',
	),
	'campaigns.list': operation(
		'campaigns.list',
		'GET',
		'/v3/REST/campaign',
		z.strictObject({
			CampaignID: z.int().optional(),
			ContactsListID: z.int().optional(),
			CustomCampaign: z.string().optional(),
			From: z.string().optional(),
			FromDomain: z.string().optional(),
			FromID: z.int().optional(),
			FromTS: z.string().optional(),
			FromType: z.int().optional(),
			IsDeleted: z.boolean().optional(),
			IsNewsletterTool: z.boolean().optional(),
			IsStarred: z.boolean().optional(),
			Period: z.string().optional(),
			ToTS: z.string().optional(),
			WorkflowID: z.int().optional(),
			Limit: z.int().min(1).max(1000).optional(),
			Offset: z.int().min(0).optional(),
			Sort: z.string().optional(),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputCampaign),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Campaign List',
		'read',
	),
	'campaigns.update': operation(
		'campaigns.update',
		'PUT',
		'/v3/REST/campaign/{campaign_ID}',
		z.strictObject({
			campaign_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputMailjetUpdateCampaign,
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputCampaign),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Update Campaign',
		'write',
	),
	'campaignstatistics.get': operation(
		'campaignstatistics.get',
		'GET',
		'/v3/REST/campaignstatistics/{campaign_ID}',
		z.strictObject({
			campaign_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputCampaignstatistics),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Campaign Statistics by ID',
		'read',
	),
	'campaignstatistics.list': operation(
		'campaignstatistics.list',
		'GET',
		'/v3/REST/campaignstatistics',
		z.strictObject({
			AXTesting: z.int().optional(),
			Blocked: z.boolean().optional(),
			Bounced: z.boolean().optional(),
			Click: z.boolean().optional(),
			ContactsList: z.int().optional(),
			Deferred: z.boolean().optional(),
			FromTS: z.string().optional(),
			FromType: z.int().optional(),
			GroupAX: z.boolean().optional(),
			Hardbounced: z.boolean().optional(),
			IsDeleted: z.boolean().optional(),
			IsStarred: z.boolean().optional(),
			LastActivityAt: z.string().optional(),
			MaxLastActivityAt: z.string().optional(),
			MinLastActivityAt: z.string().optional(),
			NewsLetter: z.int().optional(),
			Open: z.boolean().optional(),
			Queued: z.boolean().optional(),
			Segmentation: z.int().optional(),
			Sender: z.int().optional(),
			Sent: z.boolean().optional(),
			ShowExtraData: z.boolean().optional(),
			Spam: z.boolean().optional(),
			Softbounced: z.boolean().optional(),
			Subject: z.string().optional(),
			ToTS: z.string().optional(),
			Unsubscribed: z.boolean().optional(),
			WorkflowID: z.int().optional(),
			Limit: z.int().min(1).max(1000).optional(),
			Offset: z.int().min(0).optional(),
			Sort: z.string().optional(),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputCampaignstatistics),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Campaign Statistics',
		'read',
	),
	'clickstatistics.list': operation(
		'clickstatistics.list',
		'GET',
		'/v3/REST/clickstatistics',
		z.strictObject({
			CampaignID: z.int().optional(),
			ContactsList: z.int().optional(),
			CustomCampaign: z.string().optional(),
			EventFromTs: z.string().optional(),
			EventToTs: z.string().optional(),
			FromTS: z.string().optional(),
			From: z.string().optional(),
			FromDomain: z.string().optional(),
			FromID: z.int().optional(),
			FromType: z.int().optional(),
			IsDeleted: z.boolean().optional(),
			IsNewsletterTool: z.boolean().optional(),
			MessageID: z.int().optional(),
			MessageStatus: z.int().optional(),
			Period: z.string().optional(),
			ToTS: z.string().optional(),
			Limit: z.int().min(1).max(1000).optional(),
			Offset: z.int().min(0).optional(),
			Sort: z.string().optional(),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputClickstatistics),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Click Statistics',
		'read',
	),
	'contactData.delete': operation(
		'contactData.delete',
		'DELETE',
		'/v3/REST/contactdata/{contact_ID}',
		z.strictObject({
			contact_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete Contact Data',
		'destructive',
		204,
	),
	'contactData.get': operation(
		'contactData.get',
		'GET',
		'/v3/REST/contactdata/{contact_ID}',
		z.strictObject({
			contact_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputContactdata),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Contact Data by ID',
		'read',
	),
	'contactData.list': operation(
		'contactData.list',
		'GET',
		'/v3/REST/contactdata',
		z.strictObject({
			Campaign: z.int().optional(),
			ContactEmail: z.string().optional(),
			ContactsList: z.int().optional(),
			Fields: z.string().optional(),
			LastActivityAt: z.string().optional(),
			Limit: z.int().min(1).max(1000).optional(),
			Offset: z.int().min(0).optional(),
			Sort: z.string().optional(),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputContactdata),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Contact Data',
		'read',
	),
	'contactData.update': operation(
		'contactData.update',
		'PUT',
		'/v3/REST/contactdata/{contact_ID}',
		z.strictObject({
			contact_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputMailjetUpdateContactdata,
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputContactdata),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Update Contact Data',
		'write',
	),
	'contactMetadata.create': operation(
		'contactMetadata.create',
		'POST',
		'/v3/REST/contactmetadata',
		z.strictObject({ body: inputMailjetNewContactmetadata }),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputContactmetadata),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Create Contact Metadata',
		'write',
	),
	'contactMetadata.delete': operation(
		'contactMetadata.delete',
		'DELETE',
		'/v3/REST/contactmetadata/{contactmetadata_ID}',
		z.strictObject({
			contactmetadata_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete Contact Metadata',
		'destructive',
		204,
	),
	'contactMetadata.get': operation(
		'contactMetadata.get',
		'GET',
		'/v3/REST/contactmetadata/{contactmetadata_ID}',
		z.strictObject({
			contactmetadata_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputContactmetadata),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Contact Metadata by ID',
		'read',
	),
	'contactMetadata.list': operation(
		'contactMetadata.list',
		'GET',
		'/v3/REST/contactmetadata',
		z.strictObject({
			DataType: z.string().optional(),
			Namespace: z.string().optional(),
			Limit: z.int().min(1).max(1000).optional(),
			Offset: z.int().min(0).optional(),
			Sort: z.string().optional(),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputContactmetadata),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Contact Metadata List',
		'read',
	),
	'contactMetadata.update': operation(
		'contactMetadata.update',
		'PUT',
		'/v3/REST/contactmetadata/{contactmetadata_ID}',
		z.strictObject({
			contactmetadata_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputMailjetUpdateContactmetadata,
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputContactmetadata),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Update Contact Metadata',
		'write',
	),
	'contacts.create': operation(
		'contacts.create',
		'POST',
		'/v3/REST/contact',
		z.strictObject({ body: inputMailjetNewContact }),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputContact),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Create Contact',
		'write',
	),
	'contacts.delete': operation(
		'contacts.delete',
		'DELETE',
		'/v4/contacts/{contact_ID}',
		z.strictObject({
			contact_ID: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(200) }),
		'Delete a contact for GDPR compliance',
		'destructive',
		200,
	),
	'contacts.get': operation(
		'contacts.get',
		'GET',
		'/v3/REST/contact/{contact_ID}',
		z.strictObject({
			contact_ID: z
				.union([z.int(), z.email()])
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputContact),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Contact by ID',
		'read',
	),
	'contacts.getGetcontactslists': operation(
		'contacts.getGetcontactslists',
		'GET',
		'/v3/REST/contact/{contact_ID}/getcontactslists',
		z.strictObject({
			contact_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputContactGetcontactslists),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Get Contact: Get Contact Lists',
		'read',
	),
	'contacts.getManagemanycontacts': operation(
		'contacts.getManagemanycontacts',
		'GET',
		'/v3/REST/contact/managemanycontacts/{job_ID}',
		z.strictObject({
			job_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputContactManagemanycontacts),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Get Contact: Manage Many Contacts',
		'read',
	),
	'contacts.list': operation(
		'contacts.list',
		'GET',
		'/v3/REST/contact',
		z.strictObject({
			Campaign: z.int().optional(),
			ContactsList: z.int().optional(),
			IsExcludedFromCampaigns: z.boolean().optional(),
			LastActivityAt: z.string().optional(),
			Limit: z.int().min(1).max(1000).optional(),
			Offset: z.int().min(0).optional(),
			Sort: z.string().optional(),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputContact),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'List Contacts',
		'read',
	),
	'contacts.managecontactslists': operation(
		'contacts.managecontactslists',
		'POST',
		'/v3/REST/contact/{contact_ID}/managecontactslists',
		z.strictObject({
			contact_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputMailjetNewContactManagecontactslists,
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputContactManagecontactslists),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Contact: Manage Contact Lists',
		'destructive',
	),
	'contacts.managemanycontacts': operation(
		'contacts.managemanycontacts',
		'POST',
		'/v3/REST/contact/managemanycontacts',
		z.strictObject({ body: inputMailjetNewContactManagemanycontacts }),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetActionIDContactManagemanycontacts),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Contact: Manage Many Contacts',
		'destructive',
	),
	'contacts.update': operation(
		'contacts.update',
		'PUT',
		'/v3/REST/contact/{contact_ID}',
		z.strictObject({
			contact_ID: z
				.union([z.int(), z.email()])
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputMailjetUpdateContact,
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputContact),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Update Contact',
		'write',
	),
	'contactslistsignup.get': operation(
		'contactslistsignup.get',
		'GET',
		'/v3/REST/contactslistsignup/{signuprequest_ID}',
		z.strictObject({
			signuprequest_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputContactslistsignup),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Contact List Signup by ID',
		'read',
	),
	'contactslistsignup.list': operation(
		'contactslistsignup.list',
		'GET',
		'/v3/REST/contactslistsignup',
		z.strictObject({
			Contact: z.int().optional(),
			ContactsList: z.int().optional(),
			Domain: z.string().optional(),
			Email: z.string().optional(),
			LocalPart: z.string().optional(),
			MaxConfirmAt: z.int().optional(),
			MaxSignupAt: z.int().optional(),
			MinConfirmAt: z.int().optional(),
			MinSignupAt: z.int().optional(),
			SignupIp: z.string().optional(),
			Source: z.string().optional(),
			SourceID: z.int().optional(),
			Limit: z.int().min(1).max(1000).optional(),
			Offset: z.int().min(0).optional(),
			Sort: z.string().optional(),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputContactslistsignup),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Contact List Signup List',
		'read',
	),
	'contactstatistics.get': operation(
		'contactstatistics.get',
		'GET',
		'/v3/REST/contactstatistics/{contact_ID}',
		z.strictObject({
			contact_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputContactstatistics),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Contact Statistics by ID',
		'read',
	),
	'contactstatistics.list': operation(
		'contactstatistics.list',
		'GET',
		'/v3/REST/contactstatistics',
		z.strictObject({
			Blocked: z.boolean().optional(),
			Bounced: z.boolean().optional(),
			Click: z.boolean().optional(),
			Deferred: z.boolean().optional(),
			Hardbounced: z.boolean().optional(),
			LastActivityAt: z.string().optional(),
			MaxLastActivityAt: z.string().optional(),
			MinLastActivityAt: z.string().optional(),
			Open: z.boolean().optional(),
			Queued: z.boolean().optional(),
			Recalculate: z.boolean().optional(),
			Sent: z.boolean().optional(),
			Spam: z.boolean().optional(),
			Softbounced: z.boolean().optional(),
			Unsubscribed: z.boolean().optional(),
			Limit: z.int().min(1).max(1000).optional(),
			Offset: z.int().min(0).optional(),
			Sort: z.string().optional(),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputContactstatistics),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Contact Statistics List',
		'read',
	),
	'csvimport.create': operation(
		'csvimport.create',
		'POST',
		'/v3/REST/csvimport',
		z.strictObject({ body: inputMailjetNewCsvimport }),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputCsvimport),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Create CSV Import',
		'destructive',
	),
	'csvimport.get': operation(
		'csvimport.get',
		'GET',
		'/v3/REST/csvimport/{importjob_ID}',
		z.strictObject({
			importjob_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputCsvimport),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'CSV Import by ID',
		'read',
	),
	'csvimport.update': operation(
		'csvimport.update',
		'PUT',
		'/v3/REST/csvimport/{importjob_ID}',
		z.strictObject({
			importjob_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputMailjetUpdateCsvimport,
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputCsvimport),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Update CSV Import',
		'destructive',
	),
	'dns.check': operation(
		'dns.check',
		'POST',
		'/v3/REST/dns/{dns_ID}/check',
		z.strictObject({
			dns_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputDnsCheck),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'DNS: Check',
		'write',
	),
	'dns.get': operation(
		'dns.get',
		'GET',
		'/v3/REST/dns/{dns_ID}',
		z.strictObject({
			dns_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputDns),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'DNS by ID',
		'read',
	),
	'dns.list': operation(
		'dns.list',
		'GET',
		'/v3/REST/dns',
		z.strictObject({
			IsCheckInProgress: z.boolean().optional(),
			IsSenderIdentified: z.boolean().optional(),
			IsYahooFBL: z.boolean().optional(),
			MaxLastCheckAt: z.string().optional(),
			MinLastCheckAt: z.string().optional(),
			SPFStatus: z.string().optional(),
			Limit: z.int().min(1).max(1000).optional(),
			Offset: z.int().min(0).optional(),
			Sort: z.string().optional(),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputDns),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'DNS List',
		'read',
	),
	'domainstatistics.list': operation(
		'domainstatistics.list',
		'GET',
		'/v3/REST/domainstatistics',
		z.strictObject({
			CampaignID: z.int().optional(),
			ContactsList: z.int().optional(),
			CustomCampaign: z.string().optional(),
			From: z.string().optional(),
			FromDomain: z.string().optional(),
			FromID: z.int().optional(),
			FromTS: z.string().optional(),
			FromType: z.int().optional(),
			IsDeleted: z.boolean().optional(),
			IsNewsletterTool: z.boolean().optional(),
			IsStarred: z.boolean().optional(),
			MessageStatus: z.int().optional(),
			Period: z.string().optional(),
			ToTS: z.string().optional(),
			Limit: z.int().min(1).max(1000).optional(),
			Offset: z.int().min(0).optional(),
			Sort: z.string().optional(),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputDomainstatistics),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Domain Statistics',
		'read',
	),
	'drafts.create': operation(
		'drafts.create',
		'POST',
		'/v3/REST/campaigndraft',
		z.strictObject({ body: inputMailjetNewCampaigndraft }),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputCampaigndraft),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Create Campaign Draft',
		'write',
	),
	'drafts.createDetailcontent': operation(
		'drafts.createDetailcontent',
		'POST',
		'/v3/REST/campaigndraft/{draft_ID}/detailcontent',
		z.strictObject({
			draft_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputMailjetNewCampaigndraftDetailcontent,
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputCampaigndraftDetailcontent),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Campaign Draft: Detail Content',
		'write',
	),
	'drafts.createSchedule': operation(
		'drafts.createSchedule',
		'POST',
		'/v3/REST/campaigndraft/{draft_ID}/schedule',
		z.strictObject({
			draft_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputMailjetNewCampaigndraftSchedule,
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputCampaigndraftSchedule),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Campaign Draft: Schedule',
		'destructive',
	),
	'drafts.deleteSchedule': operation(
		'drafts.deleteSchedule',
		'DELETE',
		'/v3/REST/campaigndraft/{draft_ID}/schedule',
		z.strictObject({
			draft_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete Campaign Draft: Schedule',
		'destructive',
		204,
	),
	'drafts.get': operation(
		'drafts.get',
		'GET',
		'/v3/REST/campaigndraft/{draft_ID}',
		z.strictObject({
			draft_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputCampaigndraft),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Campaign Draft by ID',
		'read',
	),
	'drafts.getDetailcontent': operation(
		'drafts.getDetailcontent',
		'GET',
		'/v3/REST/campaigndraft/{draft_ID}/detailcontent',
		z.strictObject({
			draft_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputCampaigndraftDetailcontent),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Get Campaign Draft: Detail Content',
		'read',
	),
	'drafts.getSchedule': operation(
		'drafts.getSchedule',
		'GET',
		'/v3/REST/campaigndraft/{draft_ID}/schedule',
		z.strictObject({
			draft_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputCampaigndraftSchedule),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Get Campaign Draft: Schedule',
		'read',
	),
	'drafts.getStatus': operation(
		'drafts.getStatus',
		'GET',
		'/v3/REST/campaigndraft/{draft_ID}/status',
		z.strictObject({
			draft_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetActionStatusCampaigndraftStatus),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Get Campaign Draft: Status',
		'read',
	),
	'drafts.list': operation(
		'drafts.list',
		'GET',
		'/v3/REST/campaigndraft',
		z.strictObject({
			AXTesting: z.int().optional(),
			Campaign: z.int().optional(),
			ContactsList: z.int().optional(),
			DeliveredAt: z.string().optional(),
			EditMode: z.string().optional(),
			IsArchived: z.boolean().optional(),
			IsCampaign: z.boolean().optional(),
			IsDeleted: z.boolean().optional(),
			IsHandled: z.boolean().optional(),
			IsStarred: z.boolean().optional(),
			Modified: z.boolean().optional(),
			NewsLetterTemplate: z.int().optional(),
			Segmentation: z.int().optional(),
			Status: z.int().optional(),
			Subject: z.string().optional(),
			Template: z.int().optional(),
			Limit: z.int().min(1).max(1000).optional(),
			Offset: z.int().min(0).optional(),
			Sort: z.string().optional(),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputCampaigndraft),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Campaign Draft List',
		'read',
	),
	'drafts.send': operation(
		'drafts.send',
		'POST',
		'/v3/REST/campaigndraft/{draft_ID}/send',
		z.strictObject({
			draft_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetActionStatusCampaigndraftSend),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Campaign Draft: Send',
		'destructive',
	),
	'drafts.test': operation(
		'drafts.test',
		'POST',
		'/v3/REST/campaigndraft/{draft_ID}/test',
		z.strictObject({
			draft_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputMailjetNewCampaigndraftTest,
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetActionStatusCampaigndraftTest),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Campaign Draft: Test',
		'destructive',
	),
	'drafts.update': operation(
		'drafts.update',
		'PUT',
		'/v3/REST/campaigndraft/{draft_ID}',
		z.strictObject({
			draft_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputMailjetUpdateCampaigndraft,
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputCampaigndraft),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Update Campaign Draft',
		'write',
	),
	'drafts.updateSchedule': operation(
		'drafts.updateSchedule',
		'PUT',
		'/v3/REST/campaigndraft/{draft_ID}/schedule',
		z.strictObject({
			draft_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputMailjetUpdateCampaigndraftSchedule,
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputCampaigndraftSchedule),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Update Campaign Draft: Schedule',
		'destructive',
	),
	'email.send': operation(
		'email.send',
		'POST',
		'/v3.1/send',
		z
			.strictObject({ body: inputMailjetNewSendAPIv31Send })
			.refine(
				(v) =>
					v.body.Messages.length > 0 &&
					v.body.Messages.every(
						(m) =>
							m.To.length > 0 && (m.From?.Email || v.body.Globals?.From?.Email),
					),
				'Each message needs a sender and recipient',
			),
		z.object({ Messages: z.array(outputMailjetOutputSendAPIv31Send).min(1) }),
		'Send an email message via Send API v3.1',
		'destructive',
	),
	'email.sendLegacy': operation(
		'email.sendLegacy',
		'POST',
		'/v3/send',
		z
			.strictObject({ body: inputMailjetNewMessageSendAPIv3Send })
			.refine(
				(v) =>
					v.body.FromEmail?.trim() &&
					(v.body.Recipients?.length || v.body.To?.trim()),
				'Provide sender and recipients',
			),
		z.object({ Sent: z.array(outputMailjetOutputSendAPIv3Send).min(1) }),
		'Send an email message via Send API v3',
		'destructive',
	),
	'geostatistics.list': operation(
		'geostatistics.list',
		'GET',
		'/v3/REST/geostatistics',
		z.strictObject({
			Limit: z.int().optional(),
			Offset: z.int().optional(),
			Sort: z.string().optional(),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(
				z
					.object({
						ClickedCount: z.number().refine(Number.isInteger).optional(),
						Country: z.string().optional(),
						OpenedCount: z.number().refine(Number.isInteger).optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Geographic Statistics',
		'read',
	),
	'graphstatistics.list': operation(
		'graphstatistics.list',
		'GET',
		'/v3/REST/graphstatistics',
		z.strictObject({
			CampaignID: z.int().optional(),
			ContactID: z.int().optional(),
			ContactsList: z.int().optional(),
			CustomCampaign: z.string().optional(),
			From: z.string().optional(),
			FromDomain: z.string().optional(),
			FromID: z.int().optional(),
			FromTS: z.string().optional(),
			FromType: z.int().optional(),
			IsDeleted: z.boolean().optional(),
			IsNewsletterTool: z.boolean().optional(),
			IsStarred: z.boolean().optional(),
			MessageStatus: z.int().optional(),
			Period: z.string().optional(),
			Scale: z.string(),
			TimeShift: z.int().optional(),
			ToTS: z.string().optional(),
			WorkflowID: z.int().optional(),
			Limit: z.int().min(1).max(1000).optional(),
			Offset: z.int().min(0).optional(),
			Sort: z.string().optional(),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputGraphstatistics),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Graph Statistics',
		'read',
	),
	'images.delete': operation(
		'images.delete',
		'DELETE',
		'/v1/REST/images/{id}',
		z.strictObject({
			id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete an image',
		'destructive',
		204,
	),
	'images.get': operation(
		'images.get',
		'GET',
		'/v1/REST/images/{id}',
		z.strictObject({
			id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputPassportimagesResponse,
		'Retrieve image metadata',
		'read',
	),
	'images.list': operation(
		'images.list',
		'GET',
		'/v1/REST/images',
		z.strictObject({
			ID: z.string().optional(),
			IDs: z.array(z.string()).optional(),
			IsStarred: z.boolean().optional(),
			Status: z.enum(['open', 'locked']).optional(),
			LabelIDs: z.array(z.int()).optional(),
			Name: z.string().optional(),
			PartialName: z.string().optional(),
			Limit: z.int().optional(),
			Offset: z.int().optional(),
			Sort: z.string().optional(),
		}),
		outputPassportimagesResponse,
		'List image metadata',
		'read',
	),
	'images.update': operation(
		'images.update',
		'PUT',
		'/v1/REST/images/{id}',
		z.strictObject({
			id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputPassportUpdateImageMetadataRequest,
		}),
		outputPassportimagesResponse,
		'Update image metadata',
		'write',
	),
	'labels.create': operation(
		'labels.create',
		'POST',
		'/v1/REST/labels',
		z.strictObject({ body: inputPassportCreateLabelRequest }),
		outputPassportlabelsResponse,
		'Create a label',
		'write',
	),
	'labels.delete': operation(
		'labels.delete',
		'DELETE',
		'/v1/REST/labels/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete a label',
		'destructive',
		204,
	),
	'labels.get': operation(
		'labels.get',
		'GET',
		'/v1/REST/labels/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputPassportlabelsResponse,
		'Retrieve a single label',
		'read',
	),
	'labels.list': operation(
		'labels.list',
		'GET',
		'/v1/REST/labels',
		z.strictObject({
			Name: z.string().optional(),
			IDs: z.array(z.int()).optional(),
			UsedFor: z.enum(['image', 'resource']).optional(),
			Limit: z.int().optional(),
			Offset: z.int().optional(),
			Sort: z.string().optional(),
		}),
		outputPassportlabelsResponse,
		'List labels',
		'read',
	),
	'labels.update': operation(
		'labels.update',
		'PUT',
		'/v1/REST/labels/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputPassportUpdateLabelRequest,
		}),
		outputPassportlabelsResponse,
		'Update a label',
		'write',
	),
	'legacyTemplates.create': operation(
		'legacyTemplates.create',
		'POST',
		'/v3/REST/template',
		z.strictObject({ body: inputMailjetNewTemplate }),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputTemplate),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Create Template',
		'write',
	),
	'legacyTemplates.createDetailcontent': operation(
		'legacyTemplates.createDetailcontent',
		'POST',
		'/v3/REST/template/{template_ID}/detailcontent',
		z.strictObject({
			template_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputMailjetNewTemplateDetailcontent,
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputTemplateDetailcontent),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Template: Detail Content',
		'write',
	),
	'legacyTemplates.delete': operation(
		'legacyTemplates.delete',
		'DELETE',
		'/v3/REST/template/{template_ID}',
		z.strictObject({
			template_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete Template',
		'destructive',
		204,
	),
	'legacyTemplates.get': operation(
		'legacyTemplates.get',
		'GET',
		'/v3/REST/template/{template_ID}',
		z.strictObject({
			template_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputTemplate),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Template by ID',
		'read',
	),
	'legacyTemplates.getDetailcontent': operation(
		'legacyTemplates.getDetailcontent',
		'GET',
		'/v3/REST/template/{template_ID}/detailcontent',
		z.strictObject({
			template_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputTemplateDetailcontent),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Get Template: Detail Content',
		'read',
	),
	'legacyTemplates.list': operation(
		'legacyTemplates.list',
		'GET',
		'/v3/REST/template',
		z.strictObject({
			Categories: z.string().optional(),
			CategoriesSelectionMethod: z.string().optional(),
			EditMode: z.int().optional(),
			Name: z.string().optional(),
			OwnerType: z.string().optional(),
			Purposes: z.string().optional(),
			PurposesSelectionMethod: z.string().optional(),
			Limit: z.int().min(1).max(1000).optional(),
			Offset: z.int().min(0).optional(),
			Sort: z.string().optional(),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputTemplate),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Template List',
		'read',
	),
	'legacyTemplates.update': operation(
		'legacyTemplates.update',
		'PUT',
		'/v3/REST/template/{template_ID}',
		z.strictObject({
			template_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputMailjetUpdateTemplate,
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputTemplate),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Update Template',
		'write',
	),
	'legacyTemplates.updateDetailcontent': operation(
		'legacyTemplates.updateDetailcontent',
		'PUT',
		'/v3/REST/template/{template_ID}/detailcontent',
		z.strictObject({
			template_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputMailjetNewTemplateDetailcontent,
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputTemplateDetailcontent),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Update Template: Detail Content',
		'write',
	),
	'listRecipients.create': operation(
		'listRecipients.create',
		'POST',
		'/v3/REST/listrecipient',
		z.strictObject({ body: inputMailjetNewListrecipient }),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputListrecipient),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Create List Recipient',
		'write',
	),
	'listRecipients.delete': operation(
		'listRecipients.delete',
		'DELETE',
		'/v3/REST/listrecipient/{listrecipient_ID}',
		z.strictObject({
			listrecipient_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete List Recipient',
		'destructive',
		204,
	),
	'listRecipients.get': operation(
		'listRecipients.get',
		'GET',
		'/v3/REST/listrecipient/{listrecipient_ID}',
		z.strictObject({
			listrecipient_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputListrecipient),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'List Recipient by ID',
		'read',
	),
	'listRecipients.list': operation(
		'listRecipients.list',
		'GET',
		'/v3/REST/listrecipient',
		z.strictObject({
			Active: z.boolean().optional(),
			Blocked: z.boolean().optional(),
			Contact: z.int().optional(),
			ContactEmail: z.string().optional(),
			ContactsList: z.int().optional(),
			IgnoreDeleted: z.boolean().optional(),
			IsExcludedFromCampaigns: z.boolean().optional(),
			LastActivityAt: z.string().optional(),
			ListName: z.string().optional(),
			Opened: z.boolean().optional(),
			Unsub: z.boolean().optional(),
			Limit: z.int().min(1).max(1000).optional(),
			Offset: z.int().min(0).optional(),
			Sort: z.string().optional(),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputListrecipient),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'List Recipient List',
		'read',
	),
	'listRecipients.update': operation(
		'listRecipients.update',
		'PUT',
		'/v3/REST/listrecipient/{listrecipient_ID}',
		z.strictObject({
			listrecipient_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputMailjetUpdateListrecipient,
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputListrecipient),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Update List Recipient',
		'write',
	),
	'listrecipientstatistics.get': operation(
		'listrecipientstatistics.get',
		'GET',
		'/v3/REST/listrecipientstatistics/{listrecipient_ID}',
		z.strictObject({
			listrecipient_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputListrecipientstatistics),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'List Recipient Statistics by ID',
		'read',
	),
	'listrecipientstatistics.list': operation(
		'listrecipientstatistics.list',
		'GET',
		'/v3/REST/listrecipientstatistics',
		z.strictObject({
			Blocked: z.boolean().optional(),
			Bounced: z.boolean().optional(),
			Click: z.boolean().optional(),
			Contact: z.int().optional(),
			ContactsList: z.int().optional(),
			IsExcludedFromCampaigns: z.boolean().optional(),
			IsUnsubscribed: z.boolean().optional(),
			LastActivityAt: z.string().optional(),
			MaxLastActivityAt: z.string().optional(),
			MaxUnsubscribedAt: z.string().optional(),
			MinLastActivityAt: z.string().optional(),
			MinUnsubscribedAt: z.string().optional(),
			Open: z.boolean().optional(),
			Queued: z.boolean().optional(),
			Sent: z.boolean().optional(),
			ShowExtraData: z.boolean().optional(),
			Spam: z.boolean().optional(),
			TimeZone: z.string().optional(),
			Unsubscribed: z.boolean().optional(),
			Limit: z.int().min(1).max(1000).optional(),
			Offset: z.int().min(0).optional(),
			Sort: z.string().optional(),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputListrecipientstatistics),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'List Recipient Statistics',
		'read',
	),
	'lists.create': operation(
		'lists.create',
		'POST',
		'/v3/REST/contactslist',
		z.strictObject({ body: inputMailjetNewContactslist }),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputContactslist),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Create Contact List',
		'write',
	),
	'lists.delete': operation(
		'lists.delete',
		'DELETE',
		'/v3/REST/contactslist/{list_ID}',
		z.strictObject({
			list_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete Contact List',
		'destructive',
		204,
	),
	'lists.get': operation(
		'lists.get',
		'GET',
		'/v3/REST/contactslist/{list_ID}',
		z.strictObject({
			list_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputContactslist),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Contact List by ID',
		'read',
	),
	'lists.getImportlist': operation(
		'lists.getImportlist',
		'GET',
		'/v3/REST/contactslist/{list_ID}/importlist/{job_ID}',
		z.strictObject({
			list_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			job_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputContactslistImportList),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Get Contact List: Import List',
		'read',
	),
	'lists.getManagemanycontacts': operation(
		'lists.getManagemanycontacts',
		'GET',
		'/v3/REST/contactslist/{list_ID}/managemanycontacts/{job_ID}',
		z.strictObject({
			list_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			job_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputContactslistManageManyContacts),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Get Contact List: Manage Many Contacts',
		'read',
	),
	'lists.getVerify': operation(
		'lists.getVerify',
		'GET',
		'/v3/REST/contactslist/{list_ID}/verify/{job_ID}',
		z.strictObject({
			list_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			job_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputContactslistVerifyData),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Get Contact List: Verify',
		'read',
	),
	'lists.importlist': operation(
		'lists.importlist',
		'POST',
		'/v3/REST/contactslist/{list_ID}/importlist',
		z.strictObject({
			list_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputMailjetNewContactslistImportList,
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetActionIDContactslistImportList),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Contact List: Import List',
		'destructive',
	),
	'lists.list': operation(
		'lists.list',
		'GET',
		'/v3/REST/contactslist',
		z.strictObject({
			Address: z.string().optional(),
			ExcludeID: z.int().optional(),
			IsDeleted: z.boolean().optional(),
			Name: z.string().optional(),
			Limit: z.int().min(1).max(1000).optional(),
			Offset: z.int().min(0).optional(),
			Sort: z.string().optional(),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputContactslist),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'List Contact Lists',
		'read',
	),
	'lists.managecontact': operation(
		'lists.managecontact',
		'POST',
		'/v3/REST/contactslist/{list_ID}/managecontact',
		z.strictObject({
			list_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputMailjetNewContactslistManageContact,
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputContactslistManageContact),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Contact List: Manage Contact',
		'destructive',
	),
	'lists.managemanycontacts': operation(
		'lists.managemanycontacts',
		'POST',
		'/v3/REST/contactslist/{list_ID}/managemanycontacts',
		z.strictObject({
			list_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputMailjetNewContactslistManageManyContacts,
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetActionIDContactslistManageManyContacts),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Contact List: Manage Many Contacts',
		'destructive',
	),
	'lists.update': operation(
		'lists.update',
		'PUT',
		'/v3/REST/contactslist/{list_ID}',
		z.strictObject({
			list_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputMailjetUpdateContactslist,
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputContactslist),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Update Contact List',
		'write',
	),
	'lists.verify': operation(
		'lists.verify',
		'POST',
		'/v3/REST/contactslist/{list_ID}/verify',
		z.strictObject({
			list_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputMailjetNewContactslistVerify,
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetActionIDContactslistVerify),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Contact List: Verify',
		'destructive',
	),
	'liststatistics.get': operation(
		'liststatistics.get',
		'GET',
		'/v3/REST/liststatistics/{list_ID}',
		z.strictObject({
			list_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputListstatistics),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'List Statistics by ID',
		'read',
	),
	'liststatistics.list': operation(
		'liststatistics.list',
		'GET',
		'/v3/REST/liststatistics',
		z.strictObject({
			Address: z.string().optional(),
			CalcExcludedSubscriber: z.boolean().optional(),
			ContactsListID: z.int().optional(),
			ExcludeID: z.int().optional(),
			Limit: z.int().min(1).max(1000).optional(),
			Offset: z.int().min(0).optional(),
			Sort: z.string().optional(),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputListstatistics),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'List Statistics',
		'read',
	),
	'messagehistory.get': operation(
		'messagehistory.get',
		'GET',
		'/v3/REST/messagehistory/{message_ID}',
		z.strictObject({
			message_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputMessagehistory),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Message History by ID',
		'read',
	),
	'messageinformation.get': operation(
		'messageinformation.get',
		'GET',
		'/v3/REST/messageinformation/{message_ID}',
		z.strictObject({
			message_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputMessageinformation),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Message Information by ID',
		'read',
	),
	'messageinformation.list': operation(
		'messageinformation.list',
		'GET',
		'/v3/REST/messageinformation',
		z.strictObject({
			CampaignID: z.int().optional(),
			ContactsList: z.int().optional(),
			CustomCampaign: z.string().optional(),
			From: z.string().optional(),
			FromDomain: z.string().optional(),
			FromID: z.int().optional(),
			FromTS: z.string().optional(),
			FromType: z.int().optional(),
			IsDeleted: z.boolean().optional(),
			IsNewsletterTool: z.boolean().optional(),
			IsStarred: z.boolean().optional(),
			MessageStatus: z.int().optional(),
			Period: z.string().optional(),
			ToTS: z.string().optional(),
			Limit: z.int().min(1).max(1000).optional(),
			Offset: z.int().min(0).optional(),
			Sort: z.string().optional(),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputMessageinformation),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Message Information',
		'read',
	),
	'messages.get': operation(
		'messages.get',
		'GET',
		'/v3/REST/message/{message_ID}',
		z.strictObject({
			message_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputMessage),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Message by ID',
		'read',
	),
	'messages.list': operation(
		'messages.list',
		'GET',
		'/v3/REST/message',
		z.strictObject({
			Campaign: z.int().optional(),
			Contact: z.int().optional(),
			ContactAlt: z.email().optional(),
			CustomID: z.string().optional(),
			Destination: z.int().optional(),
			FromTS: z.string().optional(),
			FromType: z.int().optional(),
			MessageState: z.int().optional(),
			MessageStatus: z.int().optional(),
			PlanSubscription: z.int().optional(),
			SenderID: z.int().optional(),
			ShowContactAlt: z.boolean().optional(),
			ShowCustomID: z.boolean().optional(),
			ShowSubject: z.boolean().optional(),
			ToTS: z.string().optional(),
			Limit: z.int().min(1).max(1000).optional(),
			Offset: z.int().min(0).optional(),
			Sort: z.string().optional(),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputMessage),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Message List',
		'read',
	),
	'messagestatistics.get': operation(
		'messagestatistics.get',
		'GET',
		'/v3/REST/messagestatistics/{message_ID}',
		z.strictObject({
			message_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputMessagestatistics),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Message Statistics by ID',
		'read',
	),
	'messagestatistics.list': operation(
		'messagestatistics.list',
		'GET',
		'/v3/REST/messagestatistics',
		z.strictObject({
			CampaignID: z.int().optional(),
			ContactEmail: z.string().optional(),
			ContactID: z.int().optional(),
			ContactListID: z.int().optional(),
			ContactsList: z.int().optional(),
			CustomCampaign: z.string().optional(),
			From: z.string().optional(),
			FromDomain: z.string().optional(),
			FromID: z.int().optional(),
			FromTS: z.string().optional(),
			FromType: z.int().optional(),
			IsDeleted: z.boolean().optional(),
			IsNewsletterTool: z.boolean().optional(),
			IsStarred: z.boolean().optional(),
			MessageStatus: z.int().optional(),
			Period: z.string().optional(),
			ProcessTotalClicksCount: z.boolean().optional(),
			ProcessTotalOpensCount: z.boolean().optional(),
			ToTS: z.string().optional(),
			Limit: z.int().min(1).max(1000).optional(),
			Offset: z.int().min(0).optional(),
			Sort: z.string().optional(),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputMessagestatistics),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Message Statistics',
		'read',
	),
	'metaSenders.create': operation(
		'metaSenders.create',
		'POST',
		'/v3/REST/metasender',
		z.strictObject({ body: inputMailjetNewMetasender }),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputMetasender),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Create Meta Sender',
		'destructive',
	),
	'metaSenders.get': operation(
		'metaSenders.get',
		'GET',
		'/v3/REST/metasender/{metasender_ID}',
		z.strictObject({
			metasender_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputMetasender),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Meta Sender by ID',
		'read',
	),
	'metaSenders.list': operation(
		'metaSenders.list',
		'GET',
		'/v3/REST/metasender',
		z.strictObject({
			DNS: z.int().optional(),
			Limit: z.int().min(1).max(1000).optional(),
			Offset: z.int().min(0).optional(),
			Sort: z.string().optional(),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputMetasender),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Meta Sender List',
		'read',
	),
	'metaSenders.update': operation(
		'metaSenders.update',
		'PUT',
		'/v3/REST/metasender/{metasender_ID}',
		z.strictObject({
			metasender_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputMailjetUpdateMetasender,
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputMetasender),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Update Metasender',
		'destructive',
	),
	'myprofile.get': operation(
		'myprofile.get',
		'GET',
		'/v3/REST/myprofile',
		z.strictObject({ User: z.int().optional() }),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputMyprofile),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'My Profile',
		'read',
	),
	'myprofile.update': operation(
		'myprofile.update',
		'PUT',
		'/v3/REST/myprofile',
		z.strictObject({ body: inputMailjetUpdateMyprofile }),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputMyprofile),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Update My Profile',
		'write',
	),
	'newsletters.create': operation(
		'newsletters.create',
		'POST',
		'/v3/REST/newsletter',
		z.strictObject({ body: inputMailjetNewNewsletter }),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputNewsletter),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Create Newsletter',
		'write',
	),
	'newsletters.createDetailcontent': operation(
		'newsletters.createDetailcontent',
		'POST',
		'/v3/REST/newsletter/{newsletter_ID}/detailcontent',
		z.strictObject({
			newsletter_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputMailjetNewNewsletterDetailcontent,
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputNewsletterDetailcontent),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Newsletter: Detail Content',
		'write',
	),
	'newsletters.createSchedule': operation(
		'newsletters.createSchedule',
		'POST',
		'/v3/REST/newsletter/{newsletter_ID}/schedule',
		z.strictObject({
			newsletter_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputMailjetNewNewsletterSchedule,
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputNewsletterSchedule),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Newsletter: Schedule',
		'destructive',
	),
	'newsletters.deleteDetailcontent': operation(
		'newsletters.deleteDetailcontent',
		'DELETE',
		'/v3/REST/newsletter/{newsletter_ID}/detailcontent',
		z.strictObject({
			newsletter_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete Newsletter: Detail Content',
		'destructive',
		204,
	),
	'newsletters.deleteSchedule': operation(
		'newsletters.deleteSchedule',
		'DELETE',
		'/v3/REST/newsletter/{newsletter_ID}/schedule',
		z.strictObject({
			newsletter_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete Newsletter: Schedule',
		'destructive',
		204,
	),
	'newsletters.get': operation(
		'newsletters.get',
		'GET',
		'/v3/REST/newsletter/{newsletter_ID}',
		z.strictObject({
			newsletter_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputNewsletter),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Newsletter by ID',
		'read',
	),
	'newsletters.getDetailcontent': operation(
		'newsletters.getDetailcontent',
		'GET',
		'/v3/REST/newsletter/{newsletter_ID}/detailcontent',
		z.strictObject({
			newsletter_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputNewsletterDetailcontent),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Get Newsletter: Detail Content',
		'read',
	),
	'newsletters.getSchedule': operation(
		'newsletters.getSchedule',
		'GET',
		'/v3/REST/newsletter/{newsletter_ID}/schedule',
		z.strictObject({
			newsletter_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputNewsletterSchedule),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Get Newsletter: Schedule',
		'read',
	),
	'newsletters.getStatus': operation(
		'newsletters.getStatus',
		'GET',
		'/v3/REST/newsletter/{newsletter_ID}/status',
		z.strictObject({
			newsletter_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetActionStatusNewsletterStatus),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Get Newsletter: Status',
		'read',
	),
	'newsletters.list': operation(
		'newsletters.list',
		'GET',
		'/v3/REST/newsletter',
		z.strictObject({
			AXTesting: z.int().optional(),
			Campaign: z.int().optional(),
			ContactsList: z.int().optional(),
			DeliveredAt: z.string().optional(),
			EditMode: z.string().optional(),
			IsArchived: z.boolean().optional(),
			IsCampaign: z.boolean().optional(),
			IsDeleted: z.boolean().optional(),
			IsHandled: z.boolean().optional(),
			IsStarred: z.boolean().optional(),
			Modified: z.boolean().optional(),
			NewsLetterTemplate: z.int().optional(),
			Segmentation: z.int().optional(),
			Status: z.string().optional(),
			Subject: z.string().optional(),
			Limit: z.int().min(1).max(1000).optional(),
			Offset: z.int().min(0).optional(),
			Sort: z.string().optional(),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputNewsletter),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Newsletter List',
		'read',
	),
	'newsletters.send': operation(
		'newsletters.send',
		'POST',
		'/v3/REST/newsletter/{newsletter_ID}/send',
		z.strictObject({
			newsletter_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetActionStatusNewsletterSend),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Newsletter: Send',
		'destructive',
	),
	'newsletters.test': operation(
		'newsletters.test',
		'POST',
		'/v3/REST/newsletter/{newsletter_ID}/test',
		z.strictObject({
			newsletter_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputMailjetNewNewsletterTest,
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetActionStatusNewsletterTest),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Newsletter: Test',
		'destructive',
	),
	'newsletters.update': operation(
		'newsletters.update',
		'PUT',
		'/v3/REST/newsletter/{newsletter_ID}',
		z.strictObject({
			newsletter_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputMailjetUpdateNewsletter,
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputNewsletter),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Update Newsletter',
		'write',
	),
	'newsletters.updateDetailcontent': operation(
		'newsletters.updateDetailcontent',
		'PUT',
		'/v3/REST/newsletter/{newsletter_ID}/detailcontent',
		z.strictObject({
			newsletter_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputMailjetUpdateNewsletterDetailcontent,
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputNewsletterDetailcontent),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Update Newsletter: Detail Content',
		'write',
	),
	'newsletters.updateSchedule': operation(
		'newsletters.updateSchedule',
		'PUT',
		'/v3/REST/newsletter/{newsletter_ID}/schedule',
		z.strictObject({
			newsletter_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputMailjetUpdateNewsletterSchedule,
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputNewsletterSchedule),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Update Newsletter: Schedule',
		'destructive',
	),
	'openinformation.get': operation(
		'openinformation.get',
		'GET',
		'/v3/REST/openinformation/{message_ID}',
		z.strictObject({
			message_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputOpeninformation),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Open Information by ID',
		'read',
	),
	'openinformation.list': operation(
		'openinformation.list',
		'GET',
		'/v3/REST/openinformation',
		z.strictObject({
			CampaignID: z.int().optional(),
			ContactsList: z.int().optional(),
			CustomCampaign: z.string().optional(),
			EventFromTs: z.string().optional(),
			EventToTs: z.string().optional(),
			FromTS: z.string().optional(),
			From: z.string().optional(),
			FromDomain: z.string().optional(),
			FromID: z.int().optional(),
			FromType: z.int().optional(),
			IsDeleted: z.boolean().optional(),
			MessageStatus: z.int().optional(),
			Period: z.string().optional(),
			ToTS: z.string().optional(),
			Limit: z.int().min(1).max(1000).optional(),
			Offset: z.int().min(0).optional(),
			Sort: z.string().optional(),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputOpeninformation),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Open Information',
		'read',
	),
	'openstatistics.list': operation(
		'openstatistics.list',
		'GET',
		'/v3/REST/openstatistics',
		z.strictObject({
			CampaignID: z.int().optional(),
			ContactsList: z.int().optional(),
			CustomCampaign: z.string().optional(),
			From: z.string().optional(),
			FromDomain: z.string().optional(),
			FromID: z.int().optional(),
			FromTS: z.string().optional(),
			FromType: z.int().optional(),
			IsDeleted: z.boolean().optional(),
			IsNewsletterTool: z.boolean().optional(),
			IsStarred: z.boolean().optional(),
			MessageStatus: z.int().optional(),
			Period: z.string().optional(),
			ToTS: z.string().optional(),
			Limit: z.int().min(1).max(1000).optional(),
			Offset: z.int().min(0).optional(),
			Sort: z.string().optional(),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputOpenstatistics),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Open Statistics',
		'read',
	),
	'segments.create': operation(
		'segments.create',
		'POST',
		'/v3/REST/contactfilter',
		z.strictObject({ body: inputMailjetNewContactfilter }),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputContactfilter),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Create Contact Filter',
		'write',
	),
	'segments.delete': operation(
		'segments.delete',
		'DELETE',
		'/v3/REST/contactfilter/{contactfilter_ID}',
		z.strictObject({
			contactfilter_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete Contact Filter',
		'destructive',
		204,
	),
	'segments.get': operation(
		'segments.get',
		'GET',
		'/v3/REST/contactfilter/{contactfilter_ID}',
		z.strictObject({
			contactfilter_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputContactfilter),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Contact Filter by ID',
		'read',
	),
	'segments.list': operation(
		'segments.list',
		'GET',
		'/v3/REST/contactfilter',
		z.strictObject({
			ShowDeleted: z.boolean().optional(),
			Status: z.string().optional(),
			Limit: z.int().min(1).max(1000).optional(),
			Offset: z.int().min(0).optional(),
			Sort: z.string().optional(),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputContactfilter),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Contact Filter List',
		'read',
	),
	'segments.update': operation(
		'segments.update',
		'PUT',
		'/v3/REST/contactfilter/{contactfilter_ID}',
		z.strictObject({
			contactfilter_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputMailjetUpdateContactfilter,
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputContactfilter),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Update Contact Filter',
		'write',
	),
	'senders.create': operation(
		'senders.create',
		'POST',
		'/v3/REST/sender',
		z.strictObject({ body: inputMailjetNewSender }),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputSender),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Create Sender',
		'destructive',
	),
	'senders.delete': operation(
		'senders.delete',
		'DELETE',
		'/v3/REST/sender/{sender_ID}',
		z.strictObject({
			sender_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete Sender',
		'destructive',
		204,
	),
	'senders.get': operation(
		'senders.get',
		'GET',
		'/v3/REST/sender/{sender_ID}',
		z.strictObject({
			sender_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputSender),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Sender by ID',
		'read',
	),
	'senders.list': operation(
		'senders.list',
		'GET',
		'/v3/REST/sender',
		z.strictObject({
			DnsID: z.int().optional(),
			Domain: z.string().optional(),
			Email: z.string().optional(),
			IsDomainSender: z.boolean().optional(),
			LocalPart: z.string().optional(),
			ShowDeleted: z.boolean().optional(),
			Status: z.string().optional(),
			Limit: z.int().min(1).max(1000).optional(),
			Offset: z.int().min(0).optional(),
			Sort: z.string().optional(),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputSender),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Sender List',
		'read',
	),
	'senders.update': operation(
		'senders.update',
		'PUT',
		'/v3/REST/sender/{sender_ID}',
		z.strictObject({
			sender_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputMailjetUpdateSender,
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputSender),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Update Sender',
		'destructive',
	),
	'senders.validate': operation(
		'senders.validate',
		'POST',
		'/v3/REST/sender/{sender_ID}/validate',
		z.strictObject({
			sender_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputSenderValidate),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Sender: Validate',
		'destructive',
	),
	'senderstatistics.get': operation(
		'senderstatistics.get',
		'GET',
		'/v3/REST/senderstatistics/{sender_ID}',
		z.strictObject({
			sender_ID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputSenderstatistics),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Sender Statistics by ID',
		'read',
	),
	'senderstatistics.list': operation(
		'senderstatistics.list',
		'GET',
		'/v3/REST/senderstatistics',
		z.strictObject({
			Domain: z.string().optional(),
			Email: z.string().optional(),
			Sender: z.int().optional(),
			Limit: z.int().min(1).max(1000).optional(),
			Offset: z.int().min(0).optional(),
			Sort: z.string().optional(),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputSenderstatistics),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Sender Statistics',
		'read',
	),
	'statcounters.list': operation(
		'statcounters.list',
		'GET',
		'/v3/REST/statcounters',
		z.strictObject({
			CounterSource: z.string(),
			CounterResolution: z.string(),
			CounterTiming: z.string(),
			FromTS: z.string().optional(),
			SourceID: z.int().optional(),
			ToTS: z.string().optional(),
			Limit: z.int().min(1).max(1000).optional(),
			Offset: z.int().min(0).optional(),
			Sort: z.string().optional(),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputStatcounters),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Stat Counters List',
		'read',
	),
	'statistics.listLinkclick': operation(
		'statistics.listLinkclick',
		'GET',
		'/v3/REST/statistics/link-click',
		z.strictObject({ CampaignID: z.int() }),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputLinkClick),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Link Click Statistics',
		'read',
	),
	'statistics.listRecipientesp': operation(
		'statistics.listRecipientesp',
		'GET',
		'/v3/REST/statistics/recipient-esp',
		z.strictObject({
			CampaignID: z.int(),
			ESP_Name: z.string().optional(),
			countOnly: z.boolean().optional(),
			Sort: z.string().optional(),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputRecipientEsp),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Recipient ESP Statistics',
		'read',
	),
	'templates.contentsLock': operation(
		'templates.contentsLock',
		'POST',
		'/v1/REST/templates/{id}/contents/lock',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Lock template content',
		'write',
		204,
	),
	'templates.contentsPublish': operation(
		'templates.contentsPublish',
		'POST',
		'/v1/REST/templates/{id}/contents/publish',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputPassporttemplateContentsResponse,
		'Publish template content',
		'destructive',
	),
	'templates.contentsUnlock': operation(
		'templates.contentsUnlock',
		'POST',
		'/v1/REST/templates/{id}/contents/unlock',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Unlock template content',
		'write',
		204,
	),
	'templates.create': operation(
		'templates.create',
		'POST',
		'/v1/REST/templates',
		z.strictObject({ body: inputPassportCreateTemplateRequest }),
		outputPassporttemplatesResponse,
		'Create a template',
		'write',
	),
	'templates.createContents': operation(
		'templates.createContents',
		'POST',
		'/v1/REST/templates/{id}/contents',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputPassportCreateTemplateContentRequest,
		}),
		outputPassporttemplateContent,
		'Create template content',
		'write',
	),
	'templates.delete': operation(
		'templates.delete',
		'DELETE',
		'/v1/REST/templates/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete a template',
		'destructive',
		204,
	),
	'templates.get': operation(
		'templates.get',
		'GET',
		'/v1/REST/templates/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputPassporttemplatesResponse,
		'Retrieve a single template',
		'read',
	),
	'templates.getContents': operation(
		'templates.getContents',
		'GET',
		'/v1/REST/templates/{id}/contents',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			Sort: z.string().optional(),
			ID: z.int().optional(),
			Locale: z.string().optional(),
			ContentType: z.enum(['D', 'P', 'A']).optional(),
			IsLocked: z.boolean().optional(),
			Limit: z.int().optional(),
			Offset: z.int().optional(),
		}),
		outputPassporttemplateContentsResponse,
		'List all template content',
		'read',
	),
	'templates.getContentsByType': operation(
		'templates.getContentsByType',
		'GET',
		'/v1/REST/templates/{id}/contents/types/{content_type}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			content_type: z
				.enum(['D', 'P', 'A'])
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputPassporttemplateContentsResponse,
		'Get template content by status',
		'read',
	),
	'templates.list': operation(
		'templates.list',
		'GET',
		'/v1/REST/templates',
		z.strictObject({
			Sort: z.string().optional(),
			CheckLocaleOnLastContent: z.boolean().optional(),
			ID: z.int().optional(),
			IDs: z.array(z.int()).optional(),
			Name: z.string().optional(),
			PartialName: z.string().optional(),
			Locale: z.string().optional(),
			EditMode: z.int().optional(),
			LabelIDs: z.array(z.int()).optional(),
			Purposes: z.string().optional(),
			ExternalID: z.string().optional(),
			IsPublished: z.boolean().optional(),
			IsStarred: z.boolean().optional(),
			Limit: z.int().optional(),
			Offset: z.int().optional(),
		}),
		outputPassporttemplatesResponse,
		'List of templates',
		'read',
	),
	'templates.update': operation(
		'templates.update',
		'PUT',
		'/v1/REST/templates/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputPassportUpdateTemplateRequest,
		}),
		outputPassporttemplatesResponse,
		'Update a template',
		'write',
	),
	'templates.updateContents': operation(
		'templates.updateContents',
		'PUT',
		'/v1/REST/templates/{id}/contents/types/{content_type}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			content_type: z
				.enum(['D'])
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputPassportUpdateTemplateContentRequest,
		}),
		outputPassporttemplateContentsResponse,
		'Update template content',
		'write',
	),
	'toplinkclicked.list': operation(
		'toplinkclicked.list',
		'GET',
		'/v3/REST/toplinkclicked',
		z.strictObject({
			ActualClicks: z.boolean().optional(),
			CampaignID: z.int().optional(),
			Contact: z.int().optional(),
			ContactsList: z.int().optional(),
			CustomCampaign: z.string().optional(),
			From: z.string().optional(),
			FromDomain: z.string().optional(),
			FromID: z.int().optional(),
			FromTS: z.string().optional(),
			FromType: z.int().optional(),
			IsDeleted: z.boolean().optional(),
			IsNewsletterTool: z.boolean().optional(),
			IsStarred: z.boolean().optional(),
			Message: z.int().optional(),
			Period: z.string().optional(),
			ToTS: z.string().optional(),
			Limit: z.int().min(1).max(1000).optional(),
			Offset: z.int().min(0).optional(),
			Sort: z.string().optional(),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputToplinkclicked),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Top Link Clicked List',
		'read',
	),
	'user.get': operation(
		'user.get',
		'GET',
		'/v3/REST/user',
		z.strictObject({
			IsActivated: z.boolean().optional(),
			NewEmail: z.string().optional(),
			UserName: z.string().optional(),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputUser),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'User List',
		'read',
	),
	'user.update': operation(
		'user.update',
		'PUT',
		'/v3/REST/user',
		z.strictObject({ body: inputMailjetUpdateUser }),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputUser),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'Update User',
		'destructive',
	),
	'useragentstatistics.list': operation(
		'useragentstatistics.list',
		'GET',
		'/v3/REST/useragentstatistics',
		z.strictObject({
			CampaignID: z.int().optional(),
			ContactsList: z.int().optional(),
			CustomCampaign: z.string().optional(),
			Event: z.string().optional(),
			ExcludePlatform: z.string().optional(),
			From: z.string().optional(),
			FromDomain: z.string().optional(),
			FromID: z.int().optional(),
			FromTS: z.string().optional(),
			FromType: z.int().optional(),
			IsDeleted: z.boolean().optional(),
			IsNewsletterTool: z.boolean().optional(),
			IsStarred: z.boolean().optional(),
			Period: z.string().optional(),
			Platform: z.string().optional(),
			ToTS: z.string().optional(),
			Limit: z.int().min(1).max(1000).optional(),
			Offset: z.int().min(0).optional(),
			Sort: z.string().optional(),
		}),
		z.object({
			Count: z.number().refine(Number.isInteger).optional(),
			Data: z.array(outputMailjetOutputUseragentstatistics),
			Total: z.number().refine(Number.isInteger).optional(),
		}),
		'User Agent Statistics',
		'read',
	),
};
export const mailjetEndpoints = {
	apikeytotals: { list: operations['apikeytotals.list'].endpoint },
	bouncestatistics: {
		get: operations['bouncestatistics.get'].endpoint,
		list: operations['bouncestatistics.list'].endpoint,
	},
	campaigngraphstatistics: {
		get: operations['campaigngraphstatistics.get'].endpoint,
		list: operations['campaigngraphstatistics.list'].endpoint,
	},
	campaignoverview: {
		get: operations['campaignoverview.get'].endpoint,
		list: operations['campaignoverview.list'].endpoint,
	},
	campaigns: {
		get: operations['campaigns.get'].endpoint,
		list: operations['campaigns.list'].endpoint,
		update: operations['campaigns.update'].endpoint,
	},
	campaignstatistics: {
		get: operations['campaignstatistics.get'].endpoint,
		list: operations['campaignstatistics.list'].endpoint,
	},
	clickstatistics: { list: operations['clickstatistics.list'].endpoint },
	contactData: {
		delete: operations['contactData.delete'].endpoint,
		get: operations['contactData.get'].endpoint,
		list: operations['contactData.list'].endpoint,
		update: operations['contactData.update'].endpoint,
	},
	contactMetadata: {
		create: operations['contactMetadata.create'].endpoint,
		delete: operations['contactMetadata.delete'].endpoint,
		get: operations['contactMetadata.get'].endpoint,
		list: operations['contactMetadata.list'].endpoint,
		update: operations['contactMetadata.update'].endpoint,
	},
	contacts: {
		create: operations['contacts.create'].endpoint,
		delete: operations['contacts.delete'].endpoint,
		get: operations['contacts.get'].endpoint,
		getGetcontactslists: operations['contacts.getGetcontactslists'].endpoint,
		getManagemanycontacts:
			operations['contacts.getManagemanycontacts'].endpoint,
		list: operations['contacts.list'].endpoint,
		managecontactslists: operations['contacts.managecontactslists'].endpoint,
		managemanycontacts: operations['contacts.managemanycontacts'].endpoint,
		update: operations['contacts.update'].endpoint,
	},
	contactslistsignup: {
		get: operations['contactslistsignup.get'].endpoint,
		list: operations['contactslistsignup.list'].endpoint,
	},
	contactstatistics: {
		get: operations['contactstatistics.get'].endpoint,
		list: operations['contactstatistics.list'].endpoint,
	},
	csvimport: {
		create: operations['csvimport.create'].endpoint,
		get: operations['csvimport.get'].endpoint,
		update: operations['csvimport.update'].endpoint,
	},
	dns: {
		check: operations['dns.check'].endpoint,
		get: operations['dns.get'].endpoint,
		list: operations['dns.list'].endpoint,
	},
	domainstatistics: { list: operations['domainstatistics.list'].endpoint },
	drafts: {
		create: operations['drafts.create'].endpoint,
		createDetailcontent: operations['drafts.createDetailcontent'].endpoint,
		createSchedule: operations['drafts.createSchedule'].endpoint,
		deleteSchedule: operations['drafts.deleteSchedule'].endpoint,
		get: operations['drafts.get'].endpoint,
		getDetailcontent: operations['drafts.getDetailcontent'].endpoint,
		getSchedule: operations['drafts.getSchedule'].endpoint,
		getStatus: operations['drafts.getStatus'].endpoint,
		list: operations['drafts.list'].endpoint,
		send: operations['drafts.send'].endpoint,
		test: operations['drafts.test'].endpoint,
		update: operations['drafts.update'].endpoint,
		updateSchedule: operations['drafts.updateSchedule'].endpoint,
	},
	email: {
		send: operations['email.send'].endpoint,
		sendLegacy: operations['email.sendLegacy'].endpoint,
	},
	geostatistics: { list: operations['geostatistics.list'].endpoint },
	graphstatistics: { list: operations['graphstatistics.list'].endpoint },
	images: {
		delete: operations['images.delete'].endpoint,
		get: operations['images.get'].endpoint,
		list: operations['images.list'].endpoint,
		update: operations['images.update'].endpoint,
	},
	labels: {
		create: operations['labels.create'].endpoint,
		delete: operations['labels.delete'].endpoint,
		get: operations['labels.get'].endpoint,
		list: operations['labels.list'].endpoint,
		update: operations['labels.update'].endpoint,
	},
	legacyTemplates: {
		create: operations['legacyTemplates.create'].endpoint,
		createDetailcontent:
			operations['legacyTemplates.createDetailcontent'].endpoint,
		delete: operations['legacyTemplates.delete'].endpoint,
		get: operations['legacyTemplates.get'].endpoint,
		getDetailcontent: operations['legacyTemplates.getDetailcontent'].endpoint,
		list: operations['legacyTemplates.list'].endpoint,
		update: operations['legacyTemplates.update'].endpoint,
		updateDetailcontent:
			operations['legacyTemplates.updateDetailcontent'].endpoint,
	},
	listRecipients: {
		create: operations['listRecipients.create'].endpoint,
		delete: operations['listRecipients.delete'].endpoint,
		get: operations['listRecipients.get'].endpoint,
		list: operations['listRecipients.list'].endpoint,
		update: operations['listRecipients.update'].endpoint,
	},
	listrecipientstatistics: {
		get: operations['listrecipientstatistics.get'].endpoint,
		list: operations['listrecipientstatistics.list'].endpoint,
	},
	lists: {
		create: operations['lists.create'].endpoint,
		delete: operations['lists.delete'].endpoint,
		get: operations['lists.get'].endpoint,
		getImportlist: operations['lists.getImportlist'].endpoint,
		getManagemanycontacts: operations['lists.getManagemanycontacts'].endpoint,
		getVerify: operations['lists.getVerify'].endpoint,
		importlist: operations['lists.importlist'].endpoint,
		list: operations['lists.list'].endpoint,
		managecontact: operations['lists.managecontact'].endpoint,
		managemanycontacts: operations['lists.managemanycontacts'].endpoint,
		update: operations['lists.update'].endpoint,
		verify: operations['lists.verify'].endpoint,
	},
	liststatistics: {
		get: operations['liststatistics.get'].endpoint,
		list: operations['liststatistics.list'].endpoint,
	},
	messagehistory: { get: operations['messagehistory.get'].endpoint },
	messageinformation: {
		get: operations['messageinformation.get'].endpoint,
		list: operations['messageinformation.list'].endpoint,
	},
	messages: {
		get: operations['messages.get'].endpoint,
		list: operations['messages.list'].endpoint,
	},
	messagestatistics: {
		get: operations['messagestatistics.get'].endpoint,
		list: operations['messagestatistics.list'].endpoint,
	},
	metaSenders: {
		create: operations['metaSenders.create'].endpoint,
		get: operations['metaSenders.get'].endpoint,
		list: operations['metaSenders.list'].endpoint,
		update: operations['metaSenders.update'].endpoint,
	},
	myprofile: {
		get: operations['myprofile.get'].endpoint,
		update: operations['myprofile.update'].endpoint,
	},
	newsletters: {
		create: operations['newsletters.create'].endpoint,
		createDetailcontent: operations['newsletters.createDetailcontent'].endpoint,
		createSchedule: operations['newsletters.createSchedule'].endpoint,
		deleteDetailcontent: operations['newsletters.deleteDetailcontent'].endpoint,
		deleteSchedule: operations['newsletters.deleteSchedule'].endpoint,
		get: operations['newsletters.get'].endpoint,
		getDetailcontent: operations['newsletters.getDetailcontent'].endpoint,
		getSchedule: operations['newsletters.getSchedule'].endpoint,
		getStatus: operations['newsletters.getStatus'].endpoint,
		list: operations['newsletters.list'].endpoint,
		send: operations['newsletters.send'].endpoint,
		test: operations['newsletters.test'].endpoint,
		update: operations['newsletters.update'].endpoint,
		updateDetailcontent: operations['newsletters.updateDetailcontent'].endpoint,
		updateSchedule: operations['newsletters.updateSchedule'].endpoint,
	},
	openinformation: {
		get: operations['openinformation.get'].endpoint,
		list: operations['openinformation.list'].endpoint,
	},
	openstatistics: { list: operations['openstatistics.list'].endpoint },
	segments: {
		create: operations['segments.create'].endpoint,
		delete: operations['segments.delete'].endpoint,
		get: operations['segments.get'].endpoint,
		list: operations['segments.list'].endpoint,
		update: operations['segments.update'].endpoint,
	},
	senders: {
		create: operations['senders.create'].endpoint,
		delete: operations['senders.delete'].endpoint,
		get: operations['senders.get'].endpoint,
		list: operations['senders.list'].endpoint,
		update: operations['senders.update'].endpoint,
		validate: operations['senders.validate'].endpoint,
	},
	senderstatistics: {
		get: operations['senderstatistics.get'].endpoint,
		list: operations['senderstatistics.list'].endpoint,
	},
	statcounters: { list: operations['statcounters.list'].endpoint },
	statistics: {
		listLinkclick: operations['statistics.listLinkclick'].endpoint,
		listRecipientesp: operations['statistics.listRecipientesp'].endpoint,
	},
	templates: {
		contentsLock: operations['templates.contentsLock'].endpoint,
		contentsPublish: operations['templates.contentsPublish'].endpoint,
		contentsUnlock: operations['templates.contentsUnlock'].endpoint,
		create: operations['templates.create'].endpoint,
		createContents: operations['templates.createContents'].endpoint,
		delete: operations['templates.delete'].endpoint,
		get: operations['templates.get'].endpoint,
		getContents: operations['templates.getContents'].endpoint,
		getContentsByType: operations['templates.getContentsByType'].endpoint,
		list: operations['templates.list'].endpoint,
		update: operations['templates.update'].endpoint,
		updateContents: operations['templates.updateContents'].endpoint,
	},
	toplinkclicked: { list: operations['toplinkclicked.list'].endpoint },
	user: {
		get: operations['user.get'].endpoint,
		update: operations['user.update'].endpoint,
	},
	useragentstatistics: {
		list: operations['useragentstatistics.list'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the relationship between each ID and its field.
// Each projection keeps the original ID and reads only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Preserve each ID's exact input/output pair after Object.fromEntries widens the keys.
export const mailjetEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const mailjetEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const mailjetEndpointInputSchemas = project('input');
export const mailjetEndpointOutputSchemas = project('output');
