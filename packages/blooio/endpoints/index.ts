import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { BlooioContext } from '../index';

function operation<
	// Only the endpoint's input schema knows its parameters. Keep those types
	// on I and require a record here so the shared transport can enumerate it.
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
) {
	const endpoint: CorsairEndpoint<
		BlooioContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success)
			throw new Error(
				'Invalid Blooio ' +
					id +
					' input at ' +
					(parsed.error.issues[0]?.path.join('.') || 'root'),
			);

		// The validated shapes differ. Extract only the local storage flag and
		// leave all operation-specific fields intact for the transport.
		const args: Record<string, unknown> = parsed.data;
		const { replaceSigningSecret, ...request } = args;
		if (replaceSigningSecret) {
			// The provider returns this secret only once. Verify storage before creating anything.
			if (
				!ctx.keys?.set_webhook_signature ||
				!ctx.keys.get_webhook_signature ||
				!(await ctx.keys.get_dek?.().catch(() => undefined))
			) {
				throw new Error(
					'Set up account encryption before storing a webhook secret',
				);
			}
		}
		// The installation belongs to the connected account. An OAuth user with
		// one installation can omit this field. API keys already pin an organization.
		const organizationId =
			ctx.options.authType === 'oauth_2'
				? await ctx.keys.get_organization_id()
				: undefined;
		const response = await send(ctx.key, method, path, request, organizationId);

		// The provider issues this secret once. Keep it even if a new metadata
		// value is rejected by the public response schema.
		if (replaceSigningSecret && ctx.keys) {
			const signing = z
				.object({
					data: z.object({
						signing_secret: z.string().refine((s) => s.trim().length > 0),
					}),
				})
				.safeParse(response);
			if (!signing.success)
				throw new Error(
					'Webhook created without a signing secret. Check the provider dashboard before retrying.',
				);

			try {
				await ctx.keys.set_webhook_signature(signing.data.data.signing_secret);

				// A disconnected account may update zero rows without a database error.
				if (
					(await ctx.keys.get_webhook_signature()) !==
					signing.data.data.signing_secret
				)
					throw new Error('Signature was not persisted');
			} catch {
				throw new Error(
					'Webhook created but signing secret storage failed. Check the provider dashboard before retrying.',
				);
			}
		}
		const result = output.safeParse(response);
		if (!result.success) {
			if (replaceSigningSecret)
				throw new Error(
					'Webhook created and signing secret stored, but response metadata was invalid. Check the provider dashboard before retrying.',
				);
			throw new Error('Invalid Blooio ' + id + ' response');
		}
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel };
}
const segment = z
	.string()
	.trim()
	.min(1)
	.refine((value) => value !== '.' && value !== '..', 'Use a resource ID');
const outputChannelType = z.enum([
	'blooio',
	'twilio',
	'whatsapp',
	'whatsapp_business',
	'rcs_business',
	'amb',
	'sms',
	'voice',
]);
const outputPriorityChannel = z.object({
	channel_id: z.string(),
	type: outputChannelType.optional(),
	address: z.string().nullable().optional(),
	alias: z.string().optional(),
	priority: z.int(),
});
const outputPriorityStepRule = z.object({
	outreach_only: z.boolean(),
	transition: z
		.object({ mode: z.enum(['pre', 'post']), text: z.string() })
		.nullable()
		.optional(),
});
const outputPrioritySettings = z
	.object({
		on_banned_sticky: z.enum(['switch_number', 'error']).optional(),
		steps: z.record(z.string(), outputPriorityStepRule).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputPriority = z
	.object({
		id: z.string().optional(),
		name: z.string().nullable().optional(),
		is_default: z.boolean().optional(),
		channels: z.array(outputPriorityChannel).optional(),
		settings: outputPrioritySettings.optional(),
		created_at: z.int().optional(),
		updated_at: z.int().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputItemEnvelope = z.object({ data: z.record(z.string(), z.json()) });
const outputTicketStatus = z.enum([
	'open',
	'in_progress',
	'waiting_on_customer',
	'closed',
]);
const inputChannelType = z.enum([
	'blooio',
	'twilio',
	'whatsapp',
	'whatsapp_business',
	'rcs_business',
	'amb',
	'sms',
	'voice',
]);
const inputChannelStatus = z.enum([
	'pending_verification',
	'active',
	'suspended',
	'banned',
	'deprecated',
]);
const outputChannelStatus = z.enum([
	'pending_verification',
	'active',
	'suspended',
	'banned',
	'deprecated',
]);
const outputChannelCapabilities = z
	.object({
		protocols: z.array(z.string()).optional(),
		content: z.array(z.string()).optional(),
		actions: z.array(z.string()).optional(),
		interactive: z.array(z.string()).optional(),
		gates: z.array(z.string()).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputChannelProfile = z
	.object({
		display_name: z.string().nullable().optional(),
		about: z.string().nullable().optional(),
		email: z.string().nullable().optional(),
		avatar: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputChannel = z
	.object({
		id: z.string().optional(),
		type: outputChannelType.optional(),
		address: z.string().nullable().optional(),
		business_id: z.string().optional(),
		alias: z.string().optional(),
		status: outputChannelStatus.optional(),
		capabilities: outputChannelCapabilities.optional(),
		profile: outputChannelProfile.optional(),
		settings: z.record(z.string(), z.json()).optional(),
		created_at: z.int().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputChannelHealthRiskFactor = z.object({
	value: z.number().nullable(),
	points: z.int(),
	status: z.enum([
		'ok',
		'warning',
		'high',
		'bonus',
		'not_applicable',
		'insufficient_data',
	]),
});
const outputChannelHealth = z.object({
	channel_id: z.string(),
	address: z.string(),
	window: z.object({ start: z.int(), end: z.int(), days: z.int() }),
	computed_at: z.int(),
	has_activity: z.boolean(),
	safety: z.object({
		tier: z.enum(['new', 'warming', 'established']),
		action: z.enum([
			'none',
			'queue',
			'slow',
			'pause_new',
			'reply_only',
			'review',
		]),
		reasons: z.record(z.string(), z.json()),
		limits_disabled: z.boolean(),
		evaluated_at: z.int().nullable(),
	}),
	replies: z.object({
		new_conversations: z.int(),
		first_replies: z.int(),
		first_reply_rate: z.number().nullable(),
		unanswered_conversations: z.int(),
		unanswered_rate: z.number().nullable(),
	}),
	delivery: z.object({
		resolved: z.int(),
		imessage: z.int(),
		reached: z.int(),
		failed: z.int(),
		imessage_share: z.number().nullable(),
		failure_rate: z.number().nullable(),
	}),
	risk: z.object({
		score: z.int().nullable(),
		level: z.string().nullable(),
		factors: z.record(z.string(), outputChannelHealthRiskFactor),
	}),
	daily: z.array(
		z.object({
			date: z.string(),
			sent: z.int(),
			received: z.int(),
			new_conversations: z.int(),
			first_replies: z.int(),
		}),
	),
});
const outputChannelSettings = z
	.object({
		channel_id: z.string().optional(),
		type: outputChannelType.optional(),
		settings: z.record(z.string(), z.json()).optional(),
		available: z.record(z.string(), z.boolean()).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputVoiceInboundSettings = z.strictObject({
	handler: z.enum(['softphone', 'agent']).optional(),
	ring_timeout_seconds: z.int().min(5).max(120).optional(),
});
const inputVoiceOutboundSettings = z.strictObject({
	caller_id: z.string().nullable(),
});
const inputAmbOpener = z.strictObject({
	enabled: z.boolean().optional(),
	template_id: z.string().nullable().optional(),
	parameters: z.record(z.string(), z.json()).nullable().optional(),
	locale: z.string().nullable().optional(),
});
const inputWhatsAppOpener = z.strictObject({
	enabled: z.boolean().optional(),
	name: z.string().nullable().optional(),
	language: z.string().nullable().optional(),
	variables: z
		.union([z.array(z.string()), z.record(z.string(), z.string()), z.null()])
		.optional(),
});
const inputChannelSettingsUpdate = z.strictObject({
	auto_mark_read: z.boolean().optional(),
	auto_share_contact: z.boolean().optional(),
	imessage_only: z.boolean().optional(),
	inbound: inputVoiceInboundSettings.optional(),
	outbound: inputVoiceOutboundSettings.optional(),
	opener: z.union([inputAmbOpener, inputWhatsAppOpener]).optional(),
});
const inputChannelProfile = z.strictObject({
	display_name: z.string().nullable().optional(),
	about: z.string().nullable().optional(),
	email: z.string().nullable().optional(),
	avatar: z.string().nullable().optional(),
});
const inputLinkPreview = z.strictObject({
	imageUrl: z.url().optional(),
	title: z.string().optional(),
});
const inputRcsSuggestion = z.strictObject({
	type: z.enum([
		'reply',
		'open_url',
		'dial',
		'view_location',
		'share_location',
		'create_calendar_event',
	]),
	text: z.string().max(25),
	id: z.string().max(2048).optional(),
	url: z.url().optional(),
	phone_number: z.string().optional(),
	latitude: z.number().optional(),
	longitude: z.number().optional(),
	query: z.string().max(200).optional(),
	label: z.string().optional(),
	title: z.string().max(100).optional(),
	start_time: z.iso.datetime({ offset: true }).optional(),
	end_time: z.iso.datetime({ offset: true }).optional(),
	description: z.string().optional(),
});
const inputRcsCard = z.strictObject({
	title: z.string().max(200).optional(),
	description: z.string().max(2000).optional(),
	media: z
		.strictObject({
			url: z.url(),
			height: z.enum(['short', 'medium', 'tall']).optional(),
		})
		.optional(),
	suggestions: z.array(inputRcsSuggestion).max(4).optional(),
});
const inputRecipient = z.union([
	z.string(),
	z.array(z.string()),
	z.strictObject({ contact_id: z.string() }),
	z.strictObject({ group_id: z.string() }),
]);
const inputSendToChannelRequest = z.strictObject({
	text: z.string().optional(),
	format: z.enum(['plain', 'markdown']).optional(),
	attachments: z.array(z.url()).min(1).optional(),
	rich_link: z
		.strictObject({
			url: z.url(),
			title: z.string().optional(),
			image_url: z.url().optional(),
			video_url: z.url().optional(),
		})
		.optional(),
	app_clip: z
		.strictObject({
			url: z.url().optional(),
			bundle_id: z.string().optional(),
			title: z.string().optional(),
		})
		.optional(),
	imessage_app: z
		.strictObject({
			bundle_id: z.string(),
			team_id: z.string(),
			url: z.string(),
			app_name: z.string().optional(),
			caption: z.string().optional(),
			subcaption: z.string().optional(),
			image_url: z.url().optional(),
			app_store_id: z.int().min(1).optional(),
		})
		.optional(),
	poll: z
		.strictObject({
			title: z.string().min(1),
			options: z.array(z.string().min(1)).min(2),
		})
		.optional(),
	sticker: z
		.strictObject({
			url: z.url(),
			placed_on: z.string().optional(),
			part_index: z.int().min(0).optional(),
			placement: z
				.strictObject({
					x: z.number().optional(),
					y: z.number().optional(),
					scale: z.number().min(0).optional(),
					rotation: z.number().optional(),
					width: z.number().min(1).optional(),
				})
				.optional(),
		})
		.optional(),
	interactive: z
		.strictObject({
			kind: z.enum([
				'quick_reply',
				'list_picker',
				'time_picker',
				'form',
				'apple_pay',
				'authenticate',
				'imessage_app',
			]),
			summary_text: z.string().optional(),
			text: z.string().optional(),
			request_identifier: z.string().optional(),
			received_message: z
				.strictObject({
					title: z.string().optional(),
					subtitle: z.string().optional(),
					style: z.enum(['icon', 'small', 'large']).optional(),
					imageIdentifier: z.string().optional(),
				})
				.optional(),
			reply_message: z
				.strictObject({
					title: z.string().optional(),
					subtitle: z.string().optional(),
					style: z.enum(['icon', 'small', 'large']).optional(),
					imageIdentifier: z.string().optional(),
				})
				.optional(),
			images: z
				.array(
					z.strictObject({
						identifier: z.string().optional(),
						data: z.string().optional(),
						url: z.url().optional(),
						expected_size: z
							.strictObject({
								width: z.int().optional(),
								height: z.int().optional(),
								style: z.string().optional(),
							})
							.optional(),
					}),
				)
				.optional(),
			items: z
				.array(z.strictObject({ id: z.string(), title: z.string() }))
				.min(1)
				.max(5)
				.optional(),
			sections: z
				.array(
					z.strictObject({
						title: z.string(),
						order: z.int().optional(),
						multipleSelection: z.boolean().optional(),
						items: z
							.array(
								z.strictObject({
									identifier: z.string(),
									title: z.string(),
									subtitle: z.string().optional(),
									order: z.int().optional(),
									style: z.enum(['default']).optional(),
									imageIdentifier: z.string().optional(),
								}),
							)
							.min(1),
					}),
				)
				.min(1)
				.optional(),
			list: z.record(z.string(), z.json()).optional(),
			event: z
				.strictObject({
					identifier: z.string().optional(),
					title: z.string().optional(),
					location: z.strictObject({ title: z.string().optional() }).optional(),
					timezoneOffset: z.int().optional(),
					timeslots: z
						.array(
							z.strictObject({
								identifier: z.string().optional(),
								startTime: z.string(),
								duration: z.int(),
							}),
						)
						.optional(),
				})
				.optional(),
			dynamic: z.record(z.string(), z.json()).optional(),
			form: z.record(z.string(), z.json()).optional(),
			payment: z.record(z.string(), z.json()).optional(),
			authenticate: z.record(z.string(), z.json()).optional(),
			oauth2: z.record(z.string(), z.json()).optional(),
			app: z
				.strictObject({
					app_id: z.int().optional(),
					app_name: z.string().optional(),
					app_icon: z.string().optional(),
					bid: z.string().optional(),
					url: z.string().optional(),
				})
				.optional(),
			app_id: z.int().optional(),
			app_name: z.string().optional(),
			app_icon: z.string().optional(),
			bid: z.string().optional(),
			url: z.string().optional(),
			session_identifier: z.string().optional(),
			use_live_layout: z.boolean().optional(),
		})
		.optional(),
	invitation: z
		.strictObject({
			template_id: z.string(),
			reference_id: z.string().max(1000),
			parameters: z.record(z.string(), z.json()).optional(),
			locale: z.string().optional(),
		})
		.optional(),
	template: z.strictObject({ template_id: z.string().optional() }).optional(),
	parts: z
		.array(
			z.strictObject({ text: z.string().optional(), url: z.url().optional() }),
		)
		.min(1)
		.optional(),
	reply_to: z.string().optional(),
	effect: z.string().optional(),
	link_preview: inputLinkPreview.optional(),
	badge: z.enum(['sent_with_siri', 'sent_with_facetime']).optional(),
	carousel: z.boolean().optional(),
	rich_card: z
		.strictObject({ cards: z.array(inputRcsCard).min(1).max(10) })
		.optional(),
	suggestions: z.array(inputRcsSuggestion).max(11).optional(),
	fallback: z.enum(['reject', 'auto']).optional(),
	to: inputRecipient,
	dry_run: z.boolean().optional(),
});
const outputDirection = z.enum(['inbound', 'outbound']);
const outputMessageErrorCode = z.enum([
	'delivery_unconfirmed',
	'service_unavailable',
	'number_banned',
	'recipient_unreachable',
	'recipient_blocked',
	'attachment_unavailable',
	'attachment_failed',
	'message_too_large',
	'invalid_content',
	'group_unavailable',
	'send_failed',
]);
const outputMessageError = z
	.object({
		code: z.union([outputMessageErrorCode, z.string().nullable()]),
		message: z.string().nullable(),
	})
	.nullable();
const outputRoutingAttempt = z.object({
	channel_id: z.string(),
	channel_type: outputChannelType,
	outcome: z.enum(['skipped', 'refused']),
	code: z.string(),
	message: z.string().optional(),
});
const outputRoutingMetadata = z
	.object({
		mode: z.enum(['explicit', 'priority']).optional(),
		channel_type: outputChannelType.optional(),
		number: z.string().optional(),
		alias: z.string().optional(),
		priority_id: z.string().optional(),
		priority: z.int().optional(),
		source: z
			.enum([
				'priority',
				'last_inbound',
				'last_outbound',
				'claim',
				'switch_number',
			])
			.optional(),
		fallthrough: z.array(outputRoutingAttempt).optional(),
		transition: z
			.object({
				mode: z.enum(['pre', 'post']),
				message_id: z.string().optional(),
				error: z
					.object({
						code: z.string().optional(),
						message: z.string().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
			})
			.optional(),
		opener: z
			.object({
				type: z.enum(['invitation', 'template']),
				message_id: z.string().optional(),
			})
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputMessageSendResult = z
	.object({
		id: z.string().optional(),
		chat_id: z.string().optional(),
		channel_id: z.string().optional(),
		channel_type: outputChannelType.optional(),
		protocol: z
			.enum([
				'pending',
				'unknown',
				'imessage',
				'sms',
				'rcs',
				'whatsapp',
				'whatsapp_business',
				'rcs_business',
				'amb',
			])
			.optional(),
		from: z.string().nullable().optional(),
		direction: outputDirection.optional(),
		type: z.string().optional(),
		status: z.string().optional(),
		group_id: z.string().optional(),
		error: outputMessageError.optional(),
		fallback: z
			.object({
				recommended: z.boolean().optional(),
				reason: z.string().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		downgraded_from: z.string().optional(),
		to: z.string().optional(),
		dry_run: z.boolean().optional(),
		would_send: z.boolean().optional(),
		preview: z.record(z.string(), z.json()).optional(),
		poll: z
			.object({
				title: z.string().optional(),
				options: z.array(z.string()).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		routing: outputRoutingMetadata.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
	.refine(
		(v) => !!v.id || v.dry_run === true || !!v.error,
		'Expected a message or a preview',
	);
const outputFanOutResult = z.object({
	data: z.array(outputMessageSendResult),
	fan_out: z.boolean().optional(),
	sent: z.int().optional(),
	failed: z.int().optional(),
	dry_run: z.boolean().optional(),
	routing: outputRoutingMetadata.optional(),
});
// A dry run can describe one or many recipients. A single preview must
// never consume a fan-out response and strip its per-recipient outcomes.
const sendResult = z.union([
	outputFanOutResult,
	outputMessageSendResult.safeExtend({ data: z.never().optional() }),
]);
const outputLocationContact = z
	.object({
		handle: z.string().optional(),
		coordinates: z.array(z.number()).optional(),
		short_address: z.string().nullable().optional(),
		long_address: z.string().nullable().optional(),
		last_updated: z.int().optional(),
		status: z.enum(['live', 'shallow', 'legacy']).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputPriorityStepRule = z.strictObject({
	outreach_only: z.boolean(),
	transition: z
		.strictObject({ mode: z.enum(['pre', 'post']), text: z.string().min(1) })
		.nullable()
		.optional(),
});
const inputPrioritySettingsPatch = z.strictObject({
	on_banned_sticky: z.string().nullable().optional(),
	steps: z.record(z.string(), inputPriorityStepRule).nullable().optional(),
});
const inputCreatePriorityRequest = z.strictObject({
	name: z.string().optional(),
	is_default: z.boolean().optional(),
	channels: z
		.array(
			z.union([
				z.string(),
				z.strictObject({
					channel_id: z.string(),
					priority: z.int().min(1).optional(),
				}),
			]),
		)
		.min(1),
	settings: inputPrioritySettingsPatch.optional(),
});
const inputUpdatePriorityRequest = z.strictObject({
	name: z.string().optional(),
	is_default: z.boolean().optional(),
	channels: z
		.array(
			z.union([
				z.string(),
				z.strictObject({
					channel_id: z.string(),
					priority: z.int().min(1).optional(),
				}),
			]),
		)
		.min(1)
		.optional(),
	settings: inputPrioritySettingsPatch.optional(),
});
const outputContact = z
	.object({
		id: z.string().optional(),
		name: z.string().nullable().optional(),
		created_at: z.int().optional(),
		tags: z.array(z.string()).optional(),
		last_message_time: z.int().nullable().optional(),
		last_direction: z.string().nullable().optional(),
		last_text: z.string().nullable().optional(),
		last_status: z.string().nullable().optional(),
		identities: z
			.array(
				z
					.object({
						id: z.string().optional(),
						channel_type: outputChannelType.optional(),
						identifier: z.string().optional(),
						channel_id: z.string().nullable().optional(),
						created_at: z.int().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputCreateContactRequest = z.strictObject({
	name: z.string().nullable().optional(),
	identifier: z.string().optional(),
	channel_type: inputChannelType.optional(),
	channel_id: z.string().optional(),
});
const outputContactIdentity = z
	.object({
		id: z.string().optional(),
		contact_id: z.string().optional(),
		channel_type: outputChannelType.optional(),
		identifier: z.string().optional(),
		channel_id: z.string().nullable().optional(),
		created_at: z.int().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputAttachIdentityRequest = z.strictObject({
	identifier: z.string(),
	channel_type: inputChannelType.optional(),
	channel_id: z.string().optional(),
});
const outputTimelineItem = z
	.object({
		type: z.enum(['message', 'message_event', 'chat_event']).optional(),
		occurred_at: z.int().optional(),
		id: z.string().optional(),
		chat_id: z.string().nullable().optional(),
		channel_id: z.string().nullable().optional(),
		channel_type: z.string().nullable().optional(),
		object: z.record(z.string(), z.json()).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputGroupMember = z
	.object({
		identity_id: z.string().optional(),
		contact_id: z.string().nullable().optional(),
		role: z.string().optional(),
		channel_type: outputChannelType.optional(),
		identifier: z.string().optional(),
		name: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputGroup = z
	.object({
		id: z.string().optional(),
		channel_id: z.string().optional(),
		channel_type: outputChannelType.optional(),
		name: z.string().nullable().optional(),
		icon_url: z.string().nullable().optional(),
		chat_id: z.string().nullable().optional(),
		chat_linked: z.boolean().optional(),
		created_at: z.int().optional(),
		members: z.array(outputGroupMember).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputCreateGroupRequest = z.strictObject({
	channel_id: z.string(),
	members: z
		.array(z.union([z.string(), z.strictObject({ identifier: z.string() })]))
		.min(1),
	name: z.string().optional(),
});
const inputChatState = z.enum([
	'open',
	'closed',
	'blocked',
	'deprecated',
	'left',
]);
const outputContactSummary = z.object({
	contact_id: z.string().nullable(),
	identifier: z.string(),
	name: z.string().nullable(),
});
const outputGroupSummary = z.object({
	group_id: z.string(),
	name: z.string().nullable(),
});
const outputChatState = z.enum([
	'open',
	'closed',
	'blocked',
	'deprecated',
	'left',
]);
const outputChat = z
	.object({
		id: z.string().optional(),
		channel_id: z.string().optional(),
		channel_type: outputChannelType.optional(),
		contact_id: z.string().nullable().optional(),
		identity_id: z.string().nullable().optional(),
		group_id: z.string().nullable().optional(),
		contact: z.union([outputContactSummary, z.null()]).optional(),
		group: z.union([outputGroupSummary, z.null()]).optional(),
		state: outputChatState.optional(),
		capabilities: z
			.object({
				amb_capability_list: z
					.array(z.enum(['QUICK', 'LIST', 'TIME', 'AUTH', 'AUTH2', 'FORM']))
					.optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		supported_interactive_kinds: z
			.array(
				z.enum([
					'quick_reply',
					'list_picker',
					'time_picker',
					'form',
					'apple_pay',
					'authenticate',
					'imessage_app',
				]),
			)
			.optional(),
		window_expires_at: z.int().nullable().optional(),
		last_message_at: z.int().nullable().optional(),
		created_at: z.int().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputCreateChatRequest = z.strictObject({
	channel_id: z.string(),
	to: z.string(),
});
const outputChatCreated = z
	.object({
		id: z.string().optional(),
		channel_id: z.string().optional(),
		channel_type: outputChannelType.optional(),
		contact_id: z.string().nullable().optional(),
		identity_id: z.string().nullable().optional(),
		state: outputChatState.optional(),
		created: z.boolean().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputSendPollRequest = z.strictObject({
	title: z.string(),
	options: z.array(z.string()).min(2),
});
const outputPoll = z
	.object({
		id: z.string().optional(),
		chat_id: z.string().optional(),
		channel_id: z.string().optional(),
		channel_type: outputChannelType.optional(),
		type: z.enum(['poll']).optional(),
		status: z.string().optional(),
		poll: z
			.object({
				title: z.string().optional(),
				options: z.array(z.string()).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputVotePollRequest = z.strictObject({
	option_index: z.int().optional(),
	option: z.string().optional(),
});
const outputPollVoteResult = z
	.object({
		id: z.string().optional(),
		poll_id: z.string().optional(),
		voted_option: z.string().optional(),
		toggled: z.enum(['on', 'off']).optional(),
		active_votes: z.array(z.string()).optional(),
		active_vote_indices: z.array(z.int()).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputPollResults = z
	.object({
		poll_id: z.string().optional(),
		chat_id: z.string().optional(),
		title: z.string().optional(),
		options: z
			.array(
				z
					.object({ text: z.string().optional(), votes: z.int().optional() })
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
		total_votes: z.int().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputRcsSuggestion = z.object({
	type: z.enum([
		'reply',
		'open_url',
		'dial',
		'view_location',
		'share_location',
		'create_calendar_event',
	]),
	text: z.string(),
	id: z.string().optional(),
	url: z.string().optional(),
	phone_number: z.string().optional(),
	latitude: z.number().optional(),
	longitude: z.number().optional(),
	query: z.string().optional(),
	label: z.string().optional(),
	title: z.string().optional(),
	start_time: z.string().optional(),
	end_time: z.string().optional(),
	description: z.string().optional(),
});
const outputRcsCard = z
	.object({
		title: z.string().optional(),
		description: z.string().optional(),
		media: z
			.object({
				url: z.string(),
				height: z.enum(['short', 'medium', 'tall']).optional(),
			})
			.optional(),
		suggestions: z.array(outputRcsSuggestion).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputMessage = z
	.object({
		id: z.string().optional(),
		chat_id: z.string().optional(),
		channel_id: z.string().optional(),
		channel_type: outputChannelType.optional(),
		channel_address: z.string().nullable().optional(),
		protocol: z
			.enum([
				'pending',
				'unknown',
				'imessage',
				'sms',
				'rcs',
				'whatsapp',
				'whatsapp_business',
				'rcs_business',
				'amb',
			])
			.optional(),
		direction: outputDirection.optional(),
		sender: z.string().nullable().optional(),
		recipient: z.string().nullable().optional(),
		contact: z.union([outputContactSummary, z.null()]).optional(),
		group: z.union([outputGroupSummary, z.null()]).optional(),
		type: z.string().optional(),
		text: z.string().nullable().optional(),
		formatted_text: z.string().optional(),
		status: z.string().optional(),
		reply_to_message_id: z.string().nullable().optional(),
		error: outputMessageError.optional(),
		attachments: z
			.array(
				z
					.object({
						url: z.string().nullable().optional(),
						media_type: z.string().nullable().optional(),
						size: z.int().nullable().optional(),
						caption: z.string().nullable().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
		interactive: z.record(z.string(), z.json()).optional(),
		imessage_app: z.record(z.string(), z.json()).optional(),
		sticker: z
			.object({
				placed_on: z.string().nullable(),
				part_index: z.int().nullable(),
				placement: z
					.object({
						x: z.number().optional(),
						y: z.number().optional(),
						scale: z.number().optional(),
						rotation: z.number().optional(),
						width: z.number().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.nullable(),
			})
			.optional(),
		rich_card: z
			.object({ cards: z.array(outputRcsCard).optional() })
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		suggestions: z.array(outputRcsSuggestion).optional(),
		routing: z
			.object({
				intent_id: z.string().optional(),
				group_id: z.string().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		locale: z.string().optional(),
		created_at: z.int().optional(),
		updated_at: z.int().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputSendToChatRequest = z.strictObject({
	text: z.string().optional(),
	format: z.enum(['plain', 'markdown']).optional(),
	attachments: z.array(z.url()).min(1).optional(),
	rich_link: z
		.strictObject({
			url: z.url(),
			title: z.string().optional(),
			image_url: z.url().optional(),
			video_url: z.url().optional(),
		})
		.optional(),
	app_clip: z
		.strictObject({
			url: z.url().optional(),
			bundle_id: z.string().optional(),
			title: z.string().optional(),
		})
		.optional(),
	imessage_app: z
		.strictObject({
			bundle_id: z.string(),
			team_id: z.string(),
			url: z.string(),
			app_name: z.string().optional(),
			caption: z.string().optional(),
			subcaption: z.string().optional(),
			image_url: z.url().optional(),
			app_store_id: z.int().min(1).optional(),
		})
		.optional(),
	poll: z
		.strictObject({
			title: z.string().min(1),
			options: z.array(z.string().min(1)).min(2),
		})
		.optional(),
	sticker: z
		.strictObject({
			url: z.url(),
			placed_on: z.string().optional(),
			part_index: z.int().min(0).optional(),
			placement: z
				.strictObject({
					x: z.number().optional(),
					y: z.number().optional(),
					scale: z.number().min(0).optional(),
					rotation: z.number().optional(),
					width: z.number().min(1).optional(),
				})
				.optional(),
		})
		.optional(),
	interactive: z
		.strictObject({
			kind: z.enum([
				'quick_reply',
				'list_picker',
				'time_picker',
				'form',
				'apple_pay',
				'authenticate',
				'imessage_app',
			]),
			summary_text: z.string().optional(),
			text: z.string().optional(),
			request_identifier: z.string().optional(),
			received_message: z
				.strictObject({
					title: z.string().optional(),
					subtitle: z.string().optional(),
					style: z.enum(['icon', 'small', 'large']).optional(),
					imageIdentifier: z.string().optional(),
				})
				.optional(),
			reply_message: z
				.strictObject({
					title: z.string().optional(),
					subtitle: z.string().optional(),
					style: z.enum(['icon', 'small', 'large']).optional(),
					imageIdentifier: z.string().optional(),
				})
				.optional(),
			images: z
				.array(
					z.strictObject({
						identifier: z.string().optional(),
						data: z.string().optional(),
						url: z.url().optional(),
						expected_size: z
							.strictObject({
								width: z.int().optional(),
								height: z.int().optional(),
								style: z.string().optional(),
							})
							.optional(),
					}),
				)
				.optional(),
			items: z
				.array(z.strictObject({ id: z.string(), title: z.string() }))
				.min(1)
				.max(5)
				.optional(),
			sections: z
				.array(
					z.strictObject({
						title: z.string(),
						order: z.int().optional(),
						multipleSelection: z.boolean().optional(),
						items: z
							.array(
								z.strictObject({
									identifier: z.string(),
									title: z.string(),
									subtitle: z.string().optional(),
									order: z.int().optional(),
									style: z.enum(['default']).optional(),
									imageIdentifier: z.string().optional(),
								}),
							)
							.min(1),
					}),
				)
				.min(1)
				.optional(),
			list: z.record(z.string(), z.json()).optional(),
			event: z
				.strictObject({
					identifier: z.string().optional(),
					title: z.string().optional(),
					location: z.strictObject({ title: z.string().optional() }).optional(),
					timezoneOffset: z.int().optional(),
					timeslots: z
						.array(
							z.strictObject({
								identifier: z.string().optional(),
								startTime: z.string(),
								duration: z.int(),
							}),
						)
						.optional(),
				})
				.optional(),
			dynamic: z.record(z.string(), z.json()).optional(),
			form: z.record(z.string(), z.json()).optional(),
			payment: z.record(z.string(), z.json()).optional(),
			authenticate: z.record(z.string(), z.json()).optional(),
			oauth2: z.record(z.string(), z.json()).optional(),
			app: z
				.strictObject({
					app_id: z.int().optional(),
					app_name: z.string().optional(),
					app_icon: z.string().optional(),
					bid: z.string().optional(),
					url: z.string().optional(),
				})
				.optional(),
			app_id: z.int().optional(),
			app_name: z.string().optional(),
			app_icon: z.string().optional(),
			bid: z.string().optional(),
			url: z.string().optional(),
			session_identifier: z.string().optional(),
			use_live_layout: z.boolean().optional(),
		})
		.optional(),
	invitation: z
		.strictObject({
			template_id: z.string(),
			reference_id: z.string().max(1000),
			parameters: z.record(z.string(), z.json()).optional(),
			locale: z.string().optional(),
		})
		.optional(),
	template: z.strictObject({ template_id: z.string().optional() }).optional(),
	parts: z
		.array(
			z.strictObject({ text: z.string().optional(), url: z.url().optional() }),
		)
		.min(1)
		.optional(),
	reply_to: z.string().optional(),
	effect: z.string().optional(),
	link_preview: inputLinkPreview.optional(),
	badge: z.enum(['sent_with_siri', 'sent_with_facetime']).optional(),
	carousel: z.boolean().optional(),
	rich_card: z
		.strictObject({ cards: z.array(inputRcsCard).min(1).max(10) })
		.optional(),
	suggestions: z.array(inputRcsSuggestion).max(11).optional(),
	fallback: z.enum(['reject', 'auto']).optional(),
	dry_run: z.boolean().optional(),
});
const inputFrom = z.string();
const inputSendMessageRequest = z.strictObject({
	text: z.string().optional(),
	format: z.enum(['plain', 'markdown']).optional(),
	attachments: z.array(z.url()).min(1).optional(),
	rich_link: z
		.strictObject({
			url: z.url(),
			title: z.string().optional(),
			image_url: z.url().optional(),
			video_url: z.url().optional(),
		})
		.optional(),
	app_clip: z
		.strictObject({
			url: z.url().optional(),
			bundle_id: z.string().optional(),
			title: z.string().optional(),
		})
		.optional(),
	imessage_app: z
		.strictObject({
			bundle_id: z.string(),
			team_id: z.string(),
			url: z.string(),
			app_name: z.string().optional(),
			caption: z.string().optional(),
			subcaption: z.string().optional(),
			image_url: z.url().optional(),
			app_store_id: z.int().min(1).optional(),
		})
		.optional(),
	poll: z
		.strictObject({
			title: z.string().min(1),
			options: z.array(z.string().min(1)).min(2),
		})
		.optional(),
	sticker: z
		.strictObject({
			url: z.url(),
			placed_on: z.string().optional(),
			part_index: z.int().min(0).optional(),
			placement: z
				.strictObject({
					x: z.number().optional(),
					y: z.number().optional(),
					scale: z.number().min(0).optional(),
					rotation: z.number().optional(),
					width: z.number().min(1).optional(),
				})
				.optional(),
		})
		.optional(),
	interactive: z
		.strictObject({
			kind: z.enum([
				'quick_reply',
				'list_picker',
				'time_picker',
				'form',
				'apple_pay',
				'authenticate',
				'imessage_app',
			]),
			summary_text: z.string().optional(),
			text: z.string().optional(),
			request_identifier: z.string().optional(),
			received_message: z
				.strictObject({
					title: z.string().optional(),
					subtitle: z.string().optional(),
					style: z.enum(['icon', 'small', 'large']).optional(),
					imageIdentifier: z.string().optional(),
				})
				.optional(),
			reply_message: z
				.strictObject({
					title: z.string().optional(),
					subtitle: z.string().optional(),
					style: z.enum(['icon', 'small', 'large']).optional(),
					imageIdentifier: z.string().optional(),
				})
				.optional(),
			images: z
				.array(
					z.strictObject({
						identifier: z.string().optional(),
						data: z.string().optional(),
						url: z.url().optional(),
						expected_size: z
							.strictObject({
								width: z.int().optional(),
								height: z.int().optional(),
								style: z.string().optional(),
							})
							.optional(),
					}),
				)
				.optional(),
			items: z
				.array(z.strictObject({ id: z.string(), title: z.string() }))
				.min(1)
				.max(5)
				.optional(),
			sections: z
				.array(
					z.strictObject({
						title: z.string(),
						order: z.int().optional(),
						multipleSelection: z.boolean().optional(),
						items: z
							.array(
								z.strictObject({
									identifier: z.string(),
									title: z.string(),
									subtitle: z.string().optional(),
									order: z.int().optional(),
									style: z.enum(['default']).optional(),
									imageIdentifier: z.string().optional(),
								}),
							)
							.min(1),
					}),
				)
				.min(1)
				.optional(),
			list: z.record(z.string(), z.json()).optional(),
			event: z
				.strictObject({
					identifier: z.string().optional(),
					title: z.string().optional(),
					location: z.strictObject({ title: z.string().optional() }).optional(),
					timezoneOffset: z.int().optional(),
					timeslots: z
						.array(
							z.strictObject({
								identifier: z.string().optional(),
								startTime: z.string(),
								duration: z.int(),
							}),
						)
						.optional(),
				})
				.optional(),
			dynamic: z.record(z.string(), z.json()).optional(),
			form: z.record(z.string(), z.json()).optional(),
			payment: z.record(z.string(), z.json()).optional(),
			authenticate: z.record(z.string(), z.json()).optional(),
			oauth2: z.record(z.string(), z.json()).optional(),
			app: z
				.strictObject({
					app_id: z.int().optional(),
					app_name: z.string().optional(),
					app_icon: z.string().optional(),
					bid: z.string().optional(),
					url: z.string().optional(),
				})
				.optional(),
			app_id: z.int().optional(),
			app_name: z.string().optional(),
			app_icon: z.string().optional(),
			bid: z.string().optional(),
			url: z.string().optional(),
			session_identifier: z.string().optional(),
			use_live_layout: z.boolean().optional(),
		})
		.optional(),
	invitation: z
		.strictObject({
			template_id: z.string(),
			reference_id: z.string().max(1000),
			parameters: z.record(z.string(), z.json()).optional(),
			locale: z.string().optional(),
		})
		.optional(),
	template: z.strictObject({ template_id: z.string().optional() }).optional(),
	parts: z
		.array(
			z.strictObject({ text: z.string().optional(), url: z.url().optional() }),
		)
		.min(1)
		.optional(),
	reply_to: z.string().optional(),
	effect: z.string().optional(),
	link_preview: inputLinkPreview.optional(),
	badge: z.enum(['sent_with_siri', 'sent_with_facetime']).optional(),
	carousel: z.boolean().optional(),
	rich_card: z
		.strictObject({ cards: z.array(inputRcsCard).min(1).max(10) })
		.optional(),
	suggestions: z.array(inputRcsSuggestion).max(11).optional(),
	fallback: z.enum(['reject', 'auto']).optional(),
	from: inputFrom.optional(),
	priority_id: z.string().optional(),
	channel_type: inputChannelType.optional(),
	hybrid: z.union([z.boolean(), z.string()]).optional(),
	to: inputRecipient,
	dry_run: z.boolean().optional(),
});
const outputMessageStatus = z
	.object({
		id: z.string().optional(),
		status: z.string().optional(),
		protocol: z
			.enum([
				'pending',
				'unknown',
				'imessage',
				'sms',
				'rcs',
				'whatsapp',
				'whatsapp_business',
				'rcs_business',
				'amb',
			])
			.optional(),
		error: outputMessageError.optional(),
		created_at: z.int().optional(),
		updated_at: z.int().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputMessageEvent = z
	.object({
		id: z.string().optional(),
		message_id: z.string().optional(),
		kind: z.string().optional(),
		occurred_at: z.int().optional(),
		metadata: z.record(z.string(), z.json()).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputWebhookApiVersionId = z.enum(['2026-10-01', '2026-09-01']);
const outputWebhook = z
	.object({
		id: z.string().optional(),
		url: z.string().optional(),
		event_types: z.array(z.string()).optional(),
		status: z.enum(['active', 'disabled']).optional(),
		scope: z.enum(['organization', 'api_key', 'integration']).optional(),
		integration_id: z.string().nullable().optional(),
		channel_id: z.string().nullable().optional(),
		channel_type: z.string().nullable().optional(),
		api_version: outputWebhookApiVersionId.optional(),
		created_at: z.int().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputWebhookApiVersionId = z.enum(['2026-10-01', '2026-09-01']);
const inputCreateWebhookRequest = z.strictObject({
	url: z.url(),
	event_types: z.array(z.string()).optional(),
	integration_id: z.string().optional(),
	channel_id: z.string().optional(),
	channel_type: inputChannelType.optional(),
	api_version: inputWebhookApiVersionId.optional(),
});
const outputWebhookWithSecret = z
	.object({
		id: z.string().optional(),
		url: z.string().optional(),
		event_types: z.array(z.string()).optional(),
		status: z.enum(['active', 'disabled']).optional(),
		scope: z.enum(['organization', 'api_key', 'integration']).optional(),
		integration_id: z.string().nullable().optional(),
		channel_id: z.string().nullable().optional(),
		channel_type: z.string().nullable().optional(),
		api_version: outputWebhookApiVersionId.optional(),
		created_at: z.int().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputWebhookApiVersion = z.object({
	version: outputWebhookApiVersionId,
	latest: z.boolean(),
	released_at: z.string(),
	summary: z.string(),
	changes: z.array(z.string()),
});
const inputUpdateWebhookRequest = z.strictObject({
	url: z.url().optional(),
	event_types: z.array(z.string()).optional(),
	status: z.enum(['active', 'disabled']).optional(),
	api_version: inputWebhookApiVersionId.optional(),
});
const outputWebhookDelivery = z
	.object({
		id: z.string().optional(),
		webhook_id: z.string().optional(),
		event_id: z.string().optional(),
		event_type: z.string().optional(),
		status: z.string().optional(),
		attempt_count: z.int().optional(),
		response_status: z.int().nullable().optional(),
		last_attempt_at: z.int().nullable().optional(),
		next_attempt_at: z.int().nullable().optional(),
		created_at: z.int().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputEvent = z.object({
	id: z.string().optional(),
	type: z.string().optional(),
	message_id: z.string().nullable().optional(),
	chat_id: z.string().nullable().optional(),
	channel_type: z.string().nullable().optional(),
	occurred_at: z.int().optional(),
	data: z.record(z.string(), z.json()),
});
const inputTicketStatus = z.enum([
	'open',
	'in_progress',
	'waiting_on_customer',
	'closed',
]);
const inputTicketType = z.enum([
	'purchase',
	'purchase_failure',
	'support',
	'billing',
	'technical',
	'feature_request',
	'call_forwarding',
	'system',
]);
const outputTicketType = z.enum([
	'purchase',
	'purchase_failure',
	'support',
	'billing',
	'technical',
	'feature_request',
	'call_forwarding',
	'system',
]);
const outputTicketForwarding = z
	.object({
		state: z.enum(['pending', 'in_progress', 'completed', 'failed']).optional(),
		source_number: z.string().nullable().optional(),
		destination_number: z.string().nullable().optional(),
		completed_at: z.int().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTicketAssistant = z.object({
	reply_pending: z.boolean(),
	can_confirm_answer: z.boolean(),
	can_choose_escalation: z.boolean(),
	can_escalate: z.boolean(),
});
const outputTicket = z
	.object({
		id: z.string().optional(),
		type: outputTicketType.optional(),
		status: outputTicketStatus.optional(),
		priority: z.enum(['low', 'medium', 'high', 'urgent']).optional(),
		content: z.string().nullable().optional(),
		forwarding: z.union([outputTicketForwarding, z.null()]).optional(),
		can_comment: z.boolean().optional(),
		assistant: outputTicketAssistant.optional(),
		created_at: z.int().optional(),
		updated_at: z.int().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputCreateTicketRequest = z.strictObject({
	type: z.enum([
		'support',
		'billing',
		'technical',
		'feature_request',
		'call_forwarding',
	]),
	content: z.string().min(1).max(10000),
});
const inputUpdateTicketRequest = z.strictObject({ status: inputTicketStatus });
const outputTicketComment = z
	.object({
		id: z.string().optional(),
		ticket_id: z.string().optional(),
		author_type: z.enum(['customer', 'staff', 'system']).optional(),
		author_name: z.string().nullable().optional(),
		content: z.string().optional(),
		created_at: z.int().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputTicketResolutionRequest = z.strictObject({
	answered: z.boolean().optional(),
	choice: z.enum(['escalate', 'continue']).optional(),
});
const inputLookupDataSet = z.enum([
	'portability',
	'carrier',
	'caller_name',
	'enhanced_caller_name',
	'caller_identity',
]);
const outputLookupDataSet = z.enum([
	'portability',
	'carrier',
	'caller_name',
	'enhanced_caller_name',
	'caller_identity',
]);
const outputPhoneNumberLookup = z.object({
	input: z.string(),
	valid: z.boolean(),
	error: z.string().optional(),
	possible: z.boolean().optional(),
	e164: z.string().optional(),
	national: z.string().optional(),
	international: z.string().optional(),
	country_calling_code: z.string().optional(),
	country: z.string().nullable().optional(),
	national_number: z.string().optional(),
	type: z.string().nullable().optional(),
	location: z
		.object({
			city: z.string().optional(),
			region: z.string().optional(),
			region_name: z.string().optional(),
		})
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
		.nullable()
		.optional(),
	area_code: z.string().optional(),
	exchange: z.string().optional(),
	area_code_region: z.string().optional(),
	portability: z
		.object({
			ported: z.boolean().nullable().optional(),
			ported_date: z.string().nullable().optional(),
			line_type: z.string().nullable().optional(),
			lrn: z.string().nullable().optional(),
			ocn: z.string().nullable().optional(),
			spid: z.string().nullable().optional(),
			spid_carrier_name: z.string().nullable().optional(),
			city: z.string().nullable().optional(),
			state: z.string().nullable().optional(),
		})
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
		.nullable()
		.optional(),
	carrier: z
		.object({
			name: z.string().nullable().optional(),
			normalized_name: z.string().nullable().optional(),
			line_type: z.string().nullable().optional(),
			mobile_country_code: z.string().nullable().optional(),
			mobile_network_code: z.string().nullable().optional(),
		})
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
		.nullable()
		.optional(),
	caller_name: z.string().nullable().optional(),
	enhanced_caller_name: z
		.object({
			name: z.string().nullable().optional(),
			entity_type: z.string().nullable().optional(),
		})
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
		.nullable()
		.optional(),
	caller_identity: z
		.object({
			name: z.string().nullable().optional(),
			address: z
				.object({
					street_line_1: z.string().nullable().optional(),
					street_line_2: z.string().nullable().optional(),
					city: z.string().nullable().optional(),
					state_code: z.string().nullable().optional(),
					postal_code: z.string().nullable().optional(),
					zip4: z.string().nullable().optional(),
					country_code: z.string().nullable().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
			confidence_score: z.number().nullable().optional(),
		})
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
		.nullable()
		.optional(),
	enriched_with: z.array(outputLookupDataSet).optional(),
	enrichment_error: z.string().optional(),
});
const outputNumberProduct = z.enum(['imessage', 'sms', 'voice']);
const outputNumberChannel = z.object({
	channel_id: z.string(),
	type: z.enum(['blooio', 'sms', 'voice']),
	status: z.string(),
	campaign_id: z.string().nullable().optional(),
	assignment_status: z
		.enum(['unassigned', 'pending', 'assigned', 'failed'])
		.optional(),
	inbound_handler: z.enum(['softphone', 'agent']).optional(),
	ring_timeout_seconds: z.int().optional(),
	outbound_caller_id: z.string().nullable().optional(),
});
const outputNumber = z.object({
	number: z.string(),
	products: z.array(outputNumberProduct),
	status: z.enum(['active', 'pending_verification', 'suspended', 'banned']),
	channels: z.array(outputNumberChannel),
	created_at: z.int(),
});
const inputTelecomProduct = z.enum(['sms', 'voice']);
const inputCreateNumberPurchaseRequest = z.strictObject({
	phone_numbers: z
		.array(z.string().regex(/^\+1[2-9]\d{2}[2-9]\d{6}$/))
		.min(1)
		.max(10),
	products: z.array(inputTelecomProduct).min(1),
	auto_bind: z.string().optional(),
});
const outputTelecomProduct = z.enum(['sms', 'voice']);
const outputNumberPurchase = z.object({
	purchase_id: z.string(),
	status: z.enum(['provisioning', 'completed', 'failed']),
	phone_numbers: z.array(z.string()),
	products: z.array(outputTelecomProduct),
	error: z
		.object({ code: z.string().optional() })
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
		.optional(),
	created_at: z.int(),
});
const outputAvailableNumber = z.object({
	number: z.string(),
	products: z.array(outputTelecomProduct),
	locality: z.string().nullable(),
	region: z.string().nullable(),
});
const inputUpdateNumberRequest = z.strictObject({
	products: z.array(inputTelecomProduct).min(1).optional(),
	campaign_id: z.string().optional(),
});
const outputReleasedNumber = z.object({
	number: z.string(),
	channel_ids: z.array(z.string()),
});
const outputCallHandler = z.object({
	type: z.enum(['stream', 'softphone', 'agent', 'phone']),
	url: z.string().optional(),
	to: z.string().optional(),
});
const outputCallError = z.object({ code: z.string(), message: z.string() });
const outputCallerIdShown = z.object({
	number: z.string(),
	kind: z.enum(['line', 'org_number', 'verified']),
	attestation: z.enum(['A', 'B']),
});
const outputCall = z.object({
	call_id: z.string(),
	channel_id: z.string(),
	direction: z.enum(['inbound', 'outbound']),
	from: z.string(),
	to: z.string(),
	contact_id: z.string().nullable(),
	contact: z.union([outputContactSummary, z.null()]),
	status: z.enum([
		'queued',
		'ringing',
		'in_progress',
		'completed',
		'missed',
		'failed',
	]),
	handler: z.union([outputCallHandler, z.null()]),
	answered_by_user_id: z.string().nullable(),
	hangup_cause: z.string().nullable(),
	error: z.union([outputCallError, z.null()]),
	created_at: z.int(),
	answered_at: z.int().nullable(),
	ended_at: z.int().nullable(),
	is_recorded: z.boolean(),
	caller_id: z.union([outputCallerIdShown, z.null()]),
});
const inputCallHandlerRequest = z
	.strictObject({
		type: z.enum(['agent', 'stream']),
		url: z.url().optional(),
		auth_token: z.string().max(4000).optional(),
	})
	.refine(
		(v) => v.type !== 'stream' || !!v.url?.startsWith('wss://'),
		'Provide a secure WebSocket URL',
	);
const inputPlaceCallRequest = z.strictObject({
	from: z.string(),
	to: z.string(),
	caller_id: z.string().nullable().optional(),
	handler: inputCallHandlerRequest,
});
const outputCallerId = z.object({
	phone_number: z.string(),
	verified_at: z.int(),
	attestation: z.enum(['B']),
});
const inputCreateCallerIdRequest = z.strictObject({
	phone_number: z.string(),
	method: z.enum(['sms', 'call']).optional(),
	extension: z
		.string()
		.regex(/^[0-9A-D*#wW]{1,50}$/)
		.optional(),
});
const outputPendingCallerId = z.object({
	phone_number: z.string(),
	verification_method: z.enum(['sms', 'call']),
	status: z.enum(['pending']),
});
const inputConfirmCallerIdRequest = z.strictObject({
	code: z.string().regex(/^\d{4,10}$/),
});
const outputCallTranscriptSegment = z.object({
	seq: z.int(),
	speaker: z.enum(['contact', 'agent']),
	text: z.string(),
	occurred_at: z.int(),
});
const outputCallRecording = z.object({
	call_id: z.string(),
	status: z.enum(['ready', 'failed', 'deleted']),
	started_at: z.int().nullable(),
	ended_at: z.int().nullable(),
	duration_ms: z.int().nullable(),
	error: z.union([
		z.object({ code: z.string(), message: z.string() }),
		z.null(),
	]),
	download_url: z.string().nullable().optional(),
});
const inputAnswerCallRequest = z.strictObject({
	handler: inputCallHandlerRequest,
});
const inputTransferCallRequest = z.strictObject({
	to: z.string().optional(),
	handler: inputCallHandlerRequest.optional(),
});
const inputCallDtmfRequest = z.strictObject({
	digits: z.string().regex(/^[0-9A-D*#wW]{1,64}$/),
});
const operations = {
	'account.get': operation(
		'account.get',
		'GET',
		'/me',
		z.strictObject({}),
		z.object({ data: z.record(z.string(), z.json()) }),
		'Get the authenticated account.',
		'read',
	),
	'account.getContactCard': operation(
		'account.getContactCard',
		'GET',
		'/me/numbers/{number}/contact-card',
		z.strictObject({ number: segment }),
		outputItemEnvelope,
		"Get a number's contact card.",
		'read',
	),
	'account.getPriority': operation(
		'account.getPriority',
		'GET',
		'/me/priority',
		z.strictObject({}),
		z.object({ data: z.union([outputPriority, z.null()]) }),
		"Get the key's default priority.",
		'read',
	),
	'account.listNumbers': operation(
		'account.listNumbers',
		'GET',
		'/me/numbers',
		z.strictObject({}),
		z.object({
			data: z.array(
				z
					.object({
						phone_number: z.string().optional(),
						is_active: z.boolean().optional(),
						banned: z.boolean().optional(),
						suspended: z.boolean().optional(),
						status: z.enum(['active', 'suspended', 'banned']).optional(),
						last_active: z.int().nullable().optional(),
						plan_kind: z.string().nullable().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			),
		}),
		'List sender numbers.',
		'read',
	),
	'account.requestCallForwarding': operation(
		'account.requestCallForwarding',
		'POST',
		'/me/numbers/{number}/call-forwarding',
		z.strictObject({
			number: segment,
			body: z.strictObject({ forward_to: z.string().regex(/^\+1[2-9]\d{9}$/) }),
		}),
		z.object({
			data: z
				.object({
					success: z.boolean().optional(),
					ticket_id: z.string().optional(),
					status: outputTicketStatus.optional(),
					number: z.string().optional(),
					forward_to: z.string().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'Request call forwarding.',
		'destructive',
	),
	'account.updateContactCard': operation(
		'account.updateContactCard',
		'PUT',
		'/me/numbers/{number}/contact-card',
		z.strictObject({
			number: segment,
			body: z.strictObject({
				first_name: z.string().optional(),
				last_name: z.string().optional(),
				avatar: z.string().nullable().optional(),
				sharing: z
					.strictObject({
						enabled: z.boolean().optional(),
						audience: z.int().optional(),
						name_format: z.int().optional(),
					})
					.optional(),
			}),
		}),
		outputItemEnvelope,
		"Update a number's contact card.",
		'write',
	),
	'callerIds.confirm': operation(
		'callerIds.confirm',
		'POST',
		'/caller-ids/{phone}/verify',
		z.strictObject({ phone: segment, body: inputConfirmCallerIdRequest }),
		z.object({ data: outputCallerId }),
		'Confirm a caller ID.',
		'destructive',
	),
	'callerIds.create': operation(
		'callerIds.create',
		'POST',
		'/caller-ids',
		z.strictObject({ body: inputCreateCallerIdRequest }),
		z.object({ data: outputPendingCallerId }),
		'Verify a caller ID.',
		'destructive',
	),
	'callerIds.delete': operation(
		'callerIds.delete',
		'DELETE',
		'/caller-ids/{phone}',
		z.strictObject({ phone: segment }),
		z.object({
			data: z.object({ phone_number: z.string(), deleted: z.literal(true) }),
		}),
		'Remove a caller ID.',
		'destructive',
	),
	'callerIds.list': operation(
		'callerIds.list',
		'GET',
		'/caller-ids',
		z.strictObject({}),
		z.object({ data: z.array(outputCallerId) }),
		'List caller IDs.',
		'read',
	),
	'calls.answer': operation(
		'calls.answer',
		'POST',
		'/calls/{callId}/answer',
		z.strictObject({ callId: segment, body: inputAnswerCallRequest }),
		z.object({ data: outputCall }),
		'Answer a call.',
		'destructive',
	),
	'calls.deleteCallRecording': operation(
		'calls.deleteCallRecording',
		'DELETE',
		'/calls/{callId}/recording',
		z.strictObject({ callId: segment }),
		z.object({ data: outputCallRecording }),
		'Delete a call recording.',
		'destructive',
	),
	'calls.get': operation(
		'calls.get',
		'GET',
		'/calls/{callId}',
		z.strictObject({ callId: segment }),
		z.object({ data: outputCall }),
		'Get a call.',
		'read',
	),
	'calls.getCallTranscript': operation(
		'calls.getCallTranscript',
		'GET',
		'/calls/{callId}/transcript',
		z.strictObject({ callId: segment }),
		z.object({ data: z.array(outputCallTranscriptSegment) }),
		'Get a call transcript.',
		'read',
	),
	'calls.hangup': operation(
		'calls.hangup',
		'POST',
		'/calls/{callId}/hangup',
		z.strictObject({ callId: segment }),
		z.object({ data: outputCall }),
		'Hang up a call.',
		'destructive',
	),
	'calls.list': operation(
		'calls.list',
		'GET',
		'/calls',
		z.strictObject({
			limit: z.int().min(1).max(200).optional(),
			cursor: z.string().optional(),
		}),
		z.object({
			data: z.array(outputCall),
			has_more: z.boolean().optional(),
			next_cursor: z.string().nullable().optional(),
		}),
		'List calls.',
		'read',
	),
	'calls.place': operation(
		'calls.place',
		'POST',
		'/calls',
		z.strictObject({ body: inputPlaceCallRequest }),
		z.object({ data: outputCall }),
		'Place a call.',
		'destructive',
	),
	'calls.sendCallDtmf': operation(
		'calls.sendCallDtmf',
		'POST',
		'/calls/{callId}/dtmf',
		z.strictObject({ callId: segment, body: inputCallDtmfRequest }),
		z.object({ data: outputCall }),
		'Send DTMF.',
		'destructive',
	),
	'calls.transfer': operation(
		'calls.transfer',
		'POST',
		'/calls/{callId}/transfer',
		z.strictObject({ callId: segment, body: inputTransferCallRequest }),
		z.object({ data: outputCall }),
		'Transfer a call.',
		'destructive',
	),
	'channels.get': operation(
		'channels.get',
		'GET',
		'/channels/{channel}',
		z.strictObject({ channel: segment }),
		z.object({ data: outputChannel }),
		'Get a channel.',
		'read',
	),
	'channels.getBlooioPurchase': operation(
		'channels.getBlooioPurchase',
		'GET',
		'/channels/blooio/purchases/{purchaseId}',
		z.strictObject({ purchaseId: segment }),
		z.object({
			data: z
				.object({
					purchase_id: z.string().optional(),
					status: z.enum(['pending', 'completed', 'failed']).optional(),
					allocations: z
						.array(
							z
								.object({
									binding_id: z.string().optional(),
									phone_number: z.string().nullable().optional(),
									type: z.string().nullable().optional(),
									ticket_id: z.string().nullable().optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								),
						)
						.optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'Get purchase status.',
		'read',
	),
	'channels.getCapabilities': operation(
		'channels.getCapabilities',
		'GET',
		'/channels/{channel}/capabilities',
		z.strictObject({ channel: segment }),
		z.object({
			data: z
				.object({
					channel_id: z.string().optional(),
					type: outputChannelType.optional(),
					capabilities: outputChannelCapabilities.optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'Get channel capabilities.',
		'read',
	),
	'channels.getHealth': operation(
		'channels.getHealth',
		'GET',
		'/channels/{channel}/health',
		z.strictObject({
			channel: segment,
			days: z.int().min(1).max(30).optional(),
		}),
		z.object({ data: outputChannelHealth }),
		'Get line health.',
		'read',
	),
	'channels.getLocationContact': operation(
		'channels.getLocationContact',
		'GET',
		'/channels/{channel}/location/contacts/{handle}',
		z.strictObject({ channel: segment, handle: segment }),
		z.object({ data: outputLocationContact }),
		"Get one contact's location on a line.",
		'read',
	),
	'channels.getSettings': operation(
		'channels.getSettings',
		'GET',
		'/channels/{channel}/settings',
		z.strictObject({ channel: segment }),
		z.object({ data: outputChannelSettings }),
		'Get channel settings.',
		'read',
	),
	'channels.list': operation(
		'channels.list',
		'GET',
		'/channels',
		z.strictObject({
			type: inputChannelType.optional(),
			status: inputChannelStatus.optional(),
			limit: z.int().min(1).max(200).optional(),
			cursor: z.string().optional(),
		}),
		z.object({
			data: z.array(outputChannel),
			has_more: z.boolean().optional(),
			next_cursor: z.string().nullable().optional(),
		}),
		'List channels.',
		'read',
	),
	'channels.listAvailableBlooioNumbers': operation(
		'channels.listAvailableBlooioNumbers',
		'GET',
		'/channels/blooio/available',
		z
			.strictObject({
				type: z.enum(['shared', 'dedicated', 'inbound']).optional(),
				area_code: z
					.string()
					.regex(/^[2-9]\d{2}$/)
					.optional(),
				area_codes: z
					.string()
					.regex(/^[2-9]\d{2}(?:,[2-9]\d{2})*$/)
					.optional(),
				country: z.string().optional(),
				limit: z.int().min(1).max(200).optional(),
				cursor: z.string().min(1).optional(),
			})
			.refine(
				(v) => !v.area_code || !v.area_codes,
				'Provide either area_code or area_codes',
			),
		z.object({
			data: z.array(
				z
					.object({
						masked_national: z.string().nullish(),
						area_code: z.string().nullish(),
						country_code: z.string().nullish(),
						phone_number_country: z.string().nullish(),
						location: z.string().optional(),
						matched: z.boolean().optional(),
						custom_order: z.boolean().optional(),
						auto_assigned: z.boolean().optional(),
						zip_code: z.string().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			),
			matched_count: z.int().optional(),
			custom_order_count: z.int().optional(),
			has_more: z.boolean().optional(),
			next_cursor: z.string().nullable().optional(),
		}),
		'List available Blooio numbers. Pass next_cursor as cursor for the next page. For dedicated or inbound quotes, use area_code or comma-separated area_codes.',
		'read',
	),
	'channels.listChannelLocationContacts': operation(
		'channels.listChannelLocationContacts',
		'GET',
		'/channels/{channel}/location/contacts',
		z.strictObject({ channel: segment }),
		z.object({ data: z.array(outputLocationContact) }),
		"List a line's Find My contacts.",
		'read',
	),
	'channels.purchaseBlooioNumbers': operation(
		'channels.purchaseBlooioNumbers',
		'POST',
		'/channels/blooio/purchases',
		z.strictObject({
			'Idempotency-Key': z.string().regex(/^[\x20-\x7e]+$/),
			body: z.strictObject({
				plan: z.enum([
					'shared_nc',
					'shared_com',
					'dedicated_com',
					'dedicated_ent',
					'inbound_basic',
				]),
				quantity: z.int().min(1).optional(),
				area_codes: z.array(z.string()).optional(),
				zip_codes: z.array(z.string()).optional(),
				custom_requests: z
					.array(
						z.union([
							z.strictObject({ notes: z.string().nullable().optional() }),
							z.null(),
						]),
					)
					.optional(),
				auto_bind: z.string().optional(),
			}),
		}),
		z.object({
			data: z
				.object({
					purchase_id: z.string().optional(),
					status: z.enum(['provisioning', 'action_required']).optional(),
					action_url: z.string().nullable().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'Purchase Blooio numbers.',
		'destructive',
	),
	'channels.refreshChannelLocationContacts': operation(
		'channels.refreshChannelLocationContacts',
		'POST',
		'/channels/{channel}/location/contacts/refresh',
		z.strictObject({ channel: segment }),
		z.object({
			data: z
				.object({
					success: z.boolean().optional(),
					friends: z.array(outputLocationContact).optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		"Refresh a line's Find My locations.",
		'destructive',
	),
	'channels.removeBlooioNumber': operation(
		'channels.removeBlooioNumber',
		'DELETE',
		'/channels/{channel}',
		z.strictObject({
			channel: segment,
			body: z.strictObject({ reasons: z.array(z.string()) }),
		}),
		z.object({
			data: z
				.object({
					phone_number: z.string().optional(),
					channel_id: z.string().nullable().optional(),
					reasons: z.array(z.string()).optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'Remove (unsubscribe) a Blooio number.',
		'destructive',
	),
	'channels.sendMessage': operation(
		'channels.sendMessage',
		'POST',
		'/channels/{channel}/messages',
		z.strictObject({
			channel: segment,
			'Idempotency-Key': z
				.string()
				.regex(/^[\x20-\x7e]+$/)
				.optional(),
			body: inputSendToChannelRequest.refine(
				(v) =>
					Object.entries(v).some(
						([k, x]) =>
							[
								'text',
								'attachments',
								'rich_link',
								'app_clip',
								'imessage_app',
								'poll',
								'sticker',
								'interactive',
								'invitation',
								'template',
								'parts',
								'badge',
								'carousel',
								'rich_card',
							].includes(k) &&
							(Array.isArray(x)
								? x.length > 0
								: typeof x === 'string'
									? !!x.trim()
									: !!x),
					),
				'Provide message content',
			),
		}),
		sendResult,
		'Send a message on a specific channel.',
		'destructive',
	),
	'channels.updateProfile': operation(
		'channels.updateProfile',
		'PUT',
		'/channels/{channel}/profile',
		z.strictObject({ channel: segment, body: inputChannelProfile }),
		z.object({ data: outputChannel }),
		'Update channel profile.',
		'write',
	),
	'channels.updateSettings': operation(
		'channels.updateSettings',
		'PATCH',
		'/channels/{channel}/settings',
		z.strictObject({
			channel: segment,
			body: inputChannelSettingsUpdate.refine(
				(value) => Object.values(value).some((v) => v !== undefined),
				'Provide a change',
			),
		}),
		z.object({ data: outputChannelSettings }),
		'Update channel settings.',
		'destructive',
	),
	'chats.addReaction': operation(
		'chats.addReaction',
		'POST',
		'/chats/{chatId}/messages/{messageId}/reactions',
		z.strictObject({
			chatId: segment,
			messageId: segment,
			body: z.strictObject({ reaction: z.string().regex(/^[+-]\S+$/) }),
		}),
		z.object({
			data: z
				.object({
					message_id: z.string().optional(),
					reaction: z.string().optional(),
					at: z.int().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'React to a message.',
		'destructive',
	),
	'chats.create': operation(
		'chats.create',
		'POST',
		'/chats',
		z.strictObject({ body: inputCreateChatRequest }),
		outputChatCreated,
		'Find or create a chat.',
		'write',
	),
	'chats.get': operation(
		'chats.get',
		'GET',
		'/chats/{chatId}',
		z.strictObject({ chatId: segment }),
		z.object({ data: outputChat }),
		'Get a chat.',
		'read',
	),
	'chats.getBackground': operation(
		'chats.getBackground',
		'GET',
		'/chats/{chatId}/background',
		z.strictObject({ chatId: segment }),
		z.object({
			data: z
				.object({
					chat_id: z.string().optional(),
					has_background: z.boolean().optional(),
					background_id: z.string().nullable().optional(),
					background_version: z.int().nullable().optional(),
					background_url: z.string().nullable().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'Get chat background.',
		'read',
	),
	'chats.getFocus': operation(
		'chats.getFocus',
		'GET',
		'/chats/{chatId}/focus',
		z.strictObject({ chatId: segment }),
		z.object({
			data: z
				.object({
					chat_id: z.string().optional(),
					status: z.enum(['none', 'silenced', 'unknown']).optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'Read Focus status.',
		'read',
	),
	'chats.getMessage': operation(
		'chats.getMessage',
		'GET',
		'/chats/{chatId}/messages/{messageId}',
		z.strictObject({ chatId: segment, messageId: segment }),
		z.object({ data: outputMessage }),
		'Get a message.',
		'read',
	),
	'chats.getMessageStatus': operation(
		'chats.getMessageStatus',
		'GET',
		'/chats/{chatId}/messages/{messageId}/status',
		z.strictObject({ chatId: segment, messageId: segment }),
		z.object({ data: outputMessageStatus }),
		'Get message status.',
		'read',
	),
	'chats.getPollResults': operation(
		'chats.getPollResults',
		'GET',
		'/chats/{chatId}/polls/{pollId}',
		z.strictObject({ chatId: segment, pollId: segment }),
		z.object({ data: outputPollResults }),
		'Get poll results.',
		'read',
	),
	'chats.list': operation(
		'chats.list',
		'GET',
		'/chats',
		z.strictObject({
			type: inputChannelType.optional(),
			state: inputChatState.optional(),
			channel_id: z.string().optional(),
			contact_id: z.string().optional(),
			limit: z.int().min(1).max(200).optional(),
			cursor: z.string().optional(),
		}),
		z.object({
			data: z.array(outputChat),
			has_more: z.boolean().optional(),
			next_cursor: z.string().nullable().optional(),
		}),
		'List chats.',
		'read',
	),
	'chats.listMessageEvents': operation(
		'chats.listMessageEvents',
		'GET',
		'/chats/{chatId}/messages/{messageId}/events',
		z.strictObject({
			chatId: segment,
			messageId: segment,
			limit: z.int().min(1).max(200).optional(),
			cursor: z.string().optional(),
		}),
		z.object({
			data: z.array(outputMessageEvent),
			has_more: z.boolean().optional(),
			next_cursor: z.string().nullable().optional(),
		}),
		'List message events.',
		'read',
	),
	'chats.listMessages': operation(
		'chats.listMessages',
		'GET',
		'/chats/{chatId}/messages',
		z.strictObject({
			chatId: segment,
			order: z.enum(['asc', 'desc']).optional(),
			limit: z.int().min(1).max(200).optional(),
			cursor: z.string().optional(),
		}),
		z.object({
			data: z.array(outputMessage),
			has_more: z.boolean().optional(),
			next_cursor: z.string().nullable().optional(),
		}),
		'List chat messages.',
		'read',
	),
	'chats.markChatRead': operation(
		'chats.markChatRead',
		'POST',
		'/chats/{chatId}/read',
		z.strictObject({ chatId: segment }),
		z.object({
			data: z
				.object({
					chat_id: z.string().optional(),
					read: z.boolean().optional(),
					at: z.int().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'Mark chat as read.',
		'destructive',
	),
	'chats.notifyMessage': operation(
		'chats.notifyMessage',
		'POST',
		'/chats/{chatId}/messages/{messageId}/notify',
		z.strictObject({ chatId: segment, messageId: segment }),
		z.object({
			data: z
				.object({
					chat_id: z.string().optional(),
					message_id: z.string().optional(),
					notified: z.boolean().optional(),
					at: z.int().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'Notify Anyway.',
		'destructive',
	),
	'chats.removeChatBackground': operation(
		'chats.removeChatBackground',
		'DELETE',
		'/chats/{chatId}/background',
		z.strictObject({ chatId: segment }),
		z.object({
			data: z
				.object({
					chat_id: z.string().optional(),
					removed: z.boolean().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'Remove chat background.',
		'destructive',
	),
	'chats.sendMessage': operation(
		'chats.sendMessage',
		'POST',
		'/chats/{chatId}/messages',
		z.strictObject({
			chatId: segment,
			'Idempotency-Key': z
				.string()
				.regex(/^[\x20-\x7e]+$/)
				.optional(),
			body: inputSendToChatRequest.refine(
				(v) =>
					Object.entries(v).some(
						([k, x]) =>
							[
								'text',
								'attachments',
								'rich_link',
								'app_clip',
								'imessage_app',
								'poll',
								'sticker',
								'interactive',
								'invitation',
								'template',
								'parts',
								'badge',
								'carousel',
								'rich_card',
							].includes(k) &&
							(Array.isArray(x)
								? x.length > 0
								: typeof x === 'string'
									? !!x.trim()
									: !!x),
					),
				'Provide message content',
			),
		}),
		outputMessageSendResult,
		'Send a message to a chat.',
		'destructive',
	),
	'chats.sendPoll': operation(
		'chats.sendPoll',
		'POST',
		'/chats/{chatId}/polls',
		z.strictObject({ chatId: segment, body: inputSendPollRequest }),
		z.object({ data: outputPoll }),
		'Send a poll.',
		'destructive',
	),
	'chats.setTyping': operation(
		'chats.setTyping',
		'POST',
		'/chats/{chatId}/typing',
		z.strictObject({
			chatId: segment,
			body: z.strictObject({
				state: z.enum(['started', 'stopped']).optional(),
			}),
		}),
		z.object({
			data: z
				.object({
					chat_id: z.string().optional(),
					state: z.string().optional(),
					at: z.int().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'Start/stop typing indicator.',
		'destructive',
	),
	'chats.shareContactCard': operation(
		'chats.shareContactCard',
		'POST',
		'/chats/{chatId}/contact-card',
		z.strictObject({ chatId: segment }),
		z.object({
			data: z
				.object({
					chat_id: z.string().optional(),
					shared: z.boolean().optional(),
					at: z.int().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'Share contact card.',
		'destructive',
	),
	'chats.stopTyping': operation(
		'chats.stopTyping',
		'DELETE',
		'/chats/{chatId}/typing',
		z.strictObject({ chatId: segment }),
		z.object({
			data: z
				.object({
					chat_id: z.string().optional(),
					state: z.string().optional(),
					at: z.int().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'Stop typing indicator.',
		'destructive',
	),
	'chats.update': operation(
		'chats.update',
		'PATCH',
		'/chats/{chatId}',
		z.strictObject({
			chatId: segment,
			body: z
				.strictObject({ state: z.enum(['open', 'closed']).optional() })
				.refine(
					(value) => Object.values(value).some((v) => v !== undefined),
					'Provide a change',
				),
		}),
		z.object({ data: outputChat }),
		'Update a chat.',
		'write',
	),
	'chats.votePoll': operation(
		'chats.votePoll',
		'POST',
		'/chats/{chatId}/polls/{pollId}/vote',
		z.strictObject({
			chatId: segment,
			pollId: segment,
			body: inputVotePollRequest,
		}),
		z.object({ data: outputPollVoteResult }),
		'Vote on a poll.',
		'destructive',
	),
	'contacts.addContactTags': operation(
		'contacts.addContactTags',
		'POST',
		'/contacts/{contactId}/tags',
		z.strictObject({
			contactId: segment,
			body: z.strictObject({
				tags: z.array(z.string()).optional(),
				tag: z.string().optional(),
			}),
		}),
		z.object({ data: z.array(z.string()) }),
		'Add contact tags.',
		'write',
	),
	'contacts.attachContactIdentity': operation(
		'contacts.attachContactIdentity',
		'POST',
		'/contacts/{contactId}/identities',
		z.strictObject({ contactId: segment, body: inputAttachIdentityRequest }),
		z.object({ data: outputContactIdentity }),
		'Attach an identity.',
		'write',
	),
	'contacts.create': operation(
		'contacts.create',
		'POST',
		'/contacts',
		z.strictObject({ body: inputCreateContactRequest }),
		z.object({ data: outputContact }),
		'Create a contact.',
		'write',
	),
	'contacts.delete': operation(
		'contacts.delete',
		'DELETE',
		'/contacts/{contactId}',
		z.strictObject({ contactId: segment }),
		z.object({
			data: z
				.object({ id: z.string().optional(), deleted: z.boolean().optional() })
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'Delete a contact.',
		'destructive',
	),
	'contacts.detachContactIdentity': operation(
		'contacts.detachContactIdentity',
		'DELETE',
		'/contacts/{contactId}/identities/{identityId}',
		z.strictObject({ contactId: segment, identityId: segment }),
		z.object({
			data: z
				.object({ id: z.string().optional(), detached: z.boolean().optional() })
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'Detach an identity.',
		'destructive',
	),
	'contacts.get': operation(
		'contacts.get',
		'GET',
		'/contacts/{contactId}',
		z.strictObject({ contactId: segment }),
		z.object({ data: outputContact }),
		'Get a contact.',
		'read',
	),
	'contacts.getCapabilities': operation(
		'contacts.getCapabilities',
		'GET',
		'/contacts/{contactId}/capabilities',
		z.strictObject({ contactId: segment }),
		z.object({
			data: z
				.object({
					contact_id: z.string().optional(),
					identities: z
						.array(
							z
								.object({
									id: z.string().optional(),
									channel_type: outputChannelType.optional(),
									identifier: z.string().optional(),
									channel_id: z.string().nullable().optional(),
									capabilities: z.record(z.string(), z.json()).optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								),
						)
						.optional(),
					rcs: z
						.array(
							z
								.object({
									channel_id: z.string().optional(),
									phone_number: z.string().optional(),
									reachable: z.boolean().optional(),
									features: z.array(z.string()).nullable().optional(),
									error: z
										.object({ code: z.string().optional() })
										.refine(
											(value) => Object.keys(value).length > 0,
											'Missing result fields',
										)
										.optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								),
						)
						.optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'Get contact capabilities.',
		'read',
	),
	'contacts.getTimeline': operation(
		'contacts.getTimeline',
		'GET',
		'/contacts/{contactId}/timeline',
		z.strictObject({
			contactId: segment,
			limit: z.int().min(1).max(200).optional(),
			cursor: z.string().optional(),
			include_events: z.boolean().optional(),
		}),
		z.object({
			data: z.array(outputTimelineItem),
			has_more: z.boolean().optional(),
			next_cursor: z.string().nullable().optional(),
		}),
		'Get contact timeline.',
		'read',
	),
	'contacts.list': operation(
		'contacts.list',
		'GET',
		'/contacts',
		z.strictObject({
			identifier: z.string().optional(),
			q: z.string().optional(),
			tag: z.string().optional(),
			agent_id: z.string().optional(),
			sort: z.enum(['recent', 'oldest', 'name_asc', 'name_desc']).optional(),
			filter: z
				.enum(['none', 'has_tags', 'no_tags', 'inbound_last', 'outbound_last'])
				.optional(),
			offset: z.int().min(0).optional(),
			limit: z.int().min(1).max(200).optional(),
			cursor: z.string().optional(),
		}),
		z.object({
			data: z.array(outputContact),
			has_more: z.boolean().optional(),
			next_cursor: z.string().nullable().optional(),
			pagination: z
				.object({
					limit: z.int().optional(),
					offset: z.int().optional(),
					total: z.int().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.optional(),
		}),
		'List contacts.',
		'read',
	),
	'contacts.listIdentities': operation(
		'contacts.listIdentities',
		'GET',
		'/contacts/{contactId}/identities',
		z.strictObject({ contactId: segment }),
		z.object({
			data: z.array(outputContactIdentity),
			has_more: z.boolean().optional(),
			next_cursor: z.string().nullable().optional(),
		}),
		'List contact identities.',
		'read',
	),
	'contacts.listTags': operation(
		'contacts.listTags',
		'GET',
		'/contacts/{contactId}/tags',
		z.strictObject({ contactId: segment }),
		z.object({ data: z.array(z.string()) }),
		'List contact tags.',
		'read',
	),
	'contacts.merge': operation(
		'contacts.merge',
		'POST',
		'/contacts/{contactId}/merge',
		z.strictObject({
			contactId: segment,
			body: z.strictObject({ source_contact_id: z.string() }),
		}),
		z.object({ data: outputContact }),
		'Merge a contact.',
		'destructive',
	),
	'contacts.removeContactTag': operation(
		'contacts.removeContactTag',
		'DELETE',
		'/contacts/{contactId}/tags/{tag}',
		z.strictObject({ contactId: segment, tag: segment }),
		z.object({ data: z.array(z.string()) }),
		'Remove a contact tag.',
		'destructive',
	),
	'contacts.update': operation(
		'contacts.update',
		'PATCH',
		'/contacts/{contactId}',
		z.strictObject({
			contactId: segment,
			body: z
				.strictObject({ name: z.string() })
				.refine(
					(value) => Object.values(value).some((v) => v !== undefined),
					'Provide a change',
				),
		}),
		z.object({ data: outputContact }),
		'Update a contact.',
		'write',
	),
	'contacts.updateContactIdentity': operation(
		'contacts.updateContactIdentity',
		'PATCH',
		'/contacts/{contactId}/identities/{identityId}',
		z.strictObject({
			contactId: segment,
			identityId: segment,
			body: z
				.strictObject({
					identifier: z.string(),
					name: z.string().nullable().optional(),
				})
				.refine(
					(value) => Object.values(value).some((v) => v !== undefined),
					'Provide a change',
				),
		}),
		z.object({ data: outputContactIdentity }),
		'Update an identity.',
		'write',
	),
	'events.get': operation(
		'events.get',
		'GET',
		'/events/{eventId}',
		z.strictObject({ eventId: segment }),
		z.object({ data: outputEvent }),
		'Get an event.',
		'read',
	),
	'events.list': operation(
		'events.list',
		'GET',
		'/events',
		z.strictObject({
			type: z.string().optional(),
			chat_id: z.string().optional(),
			message_id: z.string().optional(),
			limit: z.int().min(1).max(200).optional(),
			cursor: z.string().optional(),
		}),
		z.object({
			data: z.array(outputEvent),
			has_more: z.boolean().optional(),
			next_cursor: z.string().nullable().optional(),
		}),
		'List events.',
		'read',
	),
	'groups.create': operation(
		'groups.create',
		'POST',
		'/groups',
		z.strictObject({ body: inputCreateGroupRequest }),
		z.object({ data: outputGroup }),
		'Create a group.',
		'destructive',
	),
	'groups.delete': operation(
		'groups.delete',
		'DELETE',
		'/groups/{groupId}',
		z.strictObject({ groupId: segment }),
		z.object({
			data: z
				.object({ id: z.string().optional(), deleted: z.boolean().optional() })
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'Delete a group.',
		'destructive',
	),
	'groups.get': operation(
		'groups.get',
		'GET',
		'/groups/{groupId}',
		z.strictObject({ groupId: segment }),
		z.object({ data: outputGroup }),
		'Get a group.',
		'read',
	),
	'groups.list': operation(
		'groups.list',
		'GET',
		'/groups',
		z.strictObject({
			limit: z.int().min(1).max(200).optional(),
			cursor: z.string().optional(),
		}),
		z.object({
			data: z.array(outputGroup),
			has_more: z.boolean().optional(),
			next_cursor: z.string().nullable().optional(),
		}),
		'List groups.',
		'read',
	),
	'groups.listGroupMembers': operation(
		'groups.listGroupMembers',
		'GET',
		'/groups/{groupId}/members',
		z.strictObject({ groupId: segment }),
		z.object({ data: z.array(outputGroupMember) }),
		'List group members.',
		'read',
	),
	'groups.removeGroupIcon': operation(
		'groups.removeGroupIcon',
		'DELETE',
		'/groups/{groupId}/icon',
		z.strictObject({ groupId: segment }),
		z.object({
			data: z
				.object({ id: z.string().optional(), removed: z.boolean().optional() })
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'Remove group icon.',
		'destructive',
	),
	'groups.update': operation(
		'groups.update',
		'PATCH',
		'/groups/{groupId}',
		z.strictObject({
			groupId: segment,
			body: z
				.strictObject({ name: z.string() })
				.refine(
					(value) => Object.values(value).some((v) => v !== undefined),
					'Provide a change',
				),
		}),
		z.object({ data: outputGroup }),
		'Update a group.',
		'destructive',
	),
	'location.getLocationContact': operation(
		'location.getLocationContact',
		'GET',
		'/location/contacts/{handle}',
		z.strictObject({ handle: segment }),
		outputItemEnvelope,
		'Get one Find My contact.',
		'read',
	),
	'location.listLocationContacts': operation(
		'location.listLocationContacts',
		'GET',
		'/location/contacts',
		z.strictObject({}),
		z.object({ data: z.array(z.record(z.string(), z.json())) }),
		'List Find My contacts.',
		'read',
	),
	'location.refreshLocationContacts': operation(
		'location.refreshLocationContacts',
		'POST',
		'/location/contacts/refresh',
		z.strictObject({}),
		outputItemEnvelope,
		'Refresh Find My locations.',
		'destructive',
	),
	'messages.send': operation(
		'messages.send',
		'POST',
		'/messages',
		z.strictObject({
			'Idempotency-Key': z
				.string()
				.regex(/^[\x20-\x7e]+$/)
				.optional(),
			body: inputSendMessageRequest.refine(
				(v) =>
					Object.entries(v).some(
						([k, x]) =>
							[
								'text',
								'attachments',
								'rich_link',
								'app_clip',
								'imessage_app',
								'poll',
								'sticker',
								'interactive',
								'invitation',
								'template',
								'parts',
								'badge',
								'carousel',
								'rich_card',
							].includes(k) &&
							(Array.isArray(x)
								? x.length > 0
								: typeof x === 'string'
									? !!x.trim()
									: !!x),
					),
				'Provide message content',
			),
		}),
		sendResult,
		'Send a message.',
		'destructive',
	),
	'numbers.buy': operation(
		'numbers.buy',
		'POST',
		'/numbers',
		z.strictObject({
			'Idempotency-Key': z.string().regex(/^[\x20-\x7e]+$/),
			body: inputCreateNumberPurchaseRequest,
		}),
		z.object({ data: outputNumberPurchase }),
		'Buy numbers.',
		'destructive',
	),
	'numbers.get': operation(
		'numbers.get',
		'GET',
		'/numbers/{number}',
		z.strictObject({ number: segment }),
		z.object({ data: outputNumber }),
		'Get a number.',
		'read',
	),
	'numbers.getNumberPurchase': operation(
		'numbers.getNumberPurchase',
		'GET',
		'/numbers/purchases/{purchaseId}',
		z.strictObject({ purchaseId: segment }),
		z.object({ data: outputNumberPurchase }),
		'Get a number purchase.',
		'read',
	),
	'numbers.listNumberPurchases': operation(
		'numbers.listNumberPurchases',
		'GET',
		'/numbers/purchases',
		z.strictObject({
			status: z.enum(['provisioning', 'completed', 'failed']).optional(),
			limit: z.int().min(1).max(200).optional(),
		}),
		z.object({ data: z.array(outputNumberPurchase) }),
		'List number purchases.',
		'read',
	),
	'numbers.listOrg': operation(
		'numbers.listOrg',
		'GET',
		'/numbers',
		z.strictObject({
			products: z.string().optional(),
			limit: z.int().min(1).max(200).optional(),
			cursor: z.string().optional(),
		}),
		z.object({
			data: z.array(outputNumber),
			has_more: z.boolean().optional(),
			next_cursor: z.string().nullable().optional(),
		}),
		'List numbers.',
		'read',
	),
	'numbers.release': operation(
		'numbers.release',
		'DELETE',
		'/numbers/{number}',
		z.strictObject({ number: segment }),
		z.object({ data: outputReleasedNumber }),
		'Release a number.',
		'destructive',
	),
	'numbers.searchAvailable': operation(
		'numbers.searchAvailable',
		'GET',
		'/numbers/available',
		z.strictObject({
			products: z.string().regex(/^(?:sms|voice|sms,voice|voice,sms)$/),
			area_code: z
				.string()
				.regex(/^[2-9]\d{2}$/)
				.optional(),
			region: z
				.string()
				.regex(/^[A-Z]{2}$/)
				.optional(),
			locality: z.string().optional(),
			contains: z
				.string()
				.regex(/^\d{1,10}$/)
				.optional(),
			limit: z.int().min(1).max(50).optional(),
		}),
		z.object({
			data: z.array(outputAvailableNumber),
			has_more: z.boolean().optional(),
			next_cursor: z.string().nullable().optional(),
		}),
		'Search available numbers.',
		'read',
	),
	'numbers.update': operation(
		'numbers.update',
		'PATCH',
		'/numbers/{number}',
		z.strictObject({
			number: segment,
			body: inputUpdateNumberRequest.refine(
				(value) => Object.values(value).some((v) => v !== undefined),
				'Provide a change',
			),
		}),
		z.object({ data: outputNumber }),
		'Update a number.',
		'write',
	),
	'phoneNumbers.batchLookup': operation(
		'phoneNumbers.batchLookup',
		'POST',
		'/phone-numbers/batch',
		z.strictObject({
			body: z.strictObject({
				numbers: z.array(z.string()).min(1).max(100),
				enrich: z.array(inputLookupDataSet).min(1).optional(),
			}),
		}),
		z.object({ data: z.array(outputPhoneNumberLookup) }),
		'Batch phone number lookup.',
		'read',
	),
	'phoneNumbers.lookup': operation(
		'phoneNumbers.lookup',
		'GET',
		'/phone-numbers/lookup',
		z.strictObject({
			number: z.string(),
			enrich: z.array(inputLookupDataSet).min(1).optional(),
		}),
		z.object({ data: outputPhoneNumberLookup }),
		'Look up a phone number.',
		'read',
	),
	'phoneNumbers.lookupPhoneNumberPost': operation(
		'phoneNumbers.lookupPhoneNumberPost',
		'POST',
		'/phone-numbers/lookup',
		z.strictObject({
			body: z.strictObject({
				number: z.string(),
				enrich: z.array(inputLookupDataSet).min(1).optional(),
			}),
		}),
		z.object({ data: outputPhoneNumberLookup }),
		'Look up a phone number (POST).',
		'read',
	),
	'priorities.createPriority': operation(
		'priorities.createPriority',
		'POST',
		'/priorities',
		z.strictObject({ body: inputCreatePriorityRequest }),
		z.object({ data: outputPriority }),
		'Create a priority.',
		'write',
	),
	'priorities.deletePriority': operation(
		'priorities.deletePriority',
		'DELETE',
		'/priorities/{priorityId}',
		z.strictObject({ priorityId: segment }),
		z.object({
			data: z
				.object({ id: z.string().optional(), deleted: z.boolean().optional() })
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'Delete a priority.',
		'destructive',
	),
	'priorities.getPriority': operation(
		'priorities.getPriority',
		'GET',
		'/priorities/{priorityId}',
		z.strictObject({ priorityId: segment }),
		z.object({ data: outputPriority }),
		'Get a priority.',
		'read',
	),
	'priorities.list': operation(
		'priorities.list',
		'GET',
		'/priorities',
		z.strictObject({
			limit: z.int().min(1).max(200).optional(),
			cursor: z.string().optional(),
		}),
		z.object({
			data: z.array(outputPriority),
			has_more: z.boolean().optional(),
			next_cursor: z.string().nullable().optional(),
		}),
		'List priorities.',
		'read',
	),
	'priorities.updatePriority': operation(
		'priorities.updatePriority',
		'PATCH',
		'/priorities/{priorityId}',
		z.strictObject({
			priorityId: segment,
			body: inputUpdatePriorityRequest.refine(
				(value) => Object.values(value).some((v) => v !== undefined),
				'Provide a change',
			),
		}),
		z.object({ data: outputPriority }),
		'Update a priority.',
		'write',
	),
	'tickets.addTicketComment': operation(
		'tickets.addTicketComment',
		'POST',
		'/tickets/{ticketId}/comments',
		z.strictObject({
			ticketId: segment,
			body: z.strictObject({ content: z.string().min(1).max(10000) }),
		}),
		z.object({ data: outputTicketComment }),
		'Reply to a ticket.',
		'destructive',
	),
	'tickets.create': operation(
		'tickets.create',
		'POST',
		'/tickets',
		z.strictObject({ body: inputCreateTicketRequest }),
		z.object({ data: outputTicket }),
		'Open a ticket.',
		'destructive',
	),
	'tickets.get': operation(
		'tickets.get',
		'GET',
		'/tickets/{ticketId}',
		z.strictObject({ ticketId: segment }),
		z.object({ data: outputTicket }),
		'Get a ticket.',
		'read',
	),
	'tickets.list': operation(
		'tickets.list',
		'GET',
		'/tickets',
		z.strictObject({
			status: inputTicketStatus.optional(),
			type: inputTicketType.optional(),
			limit: z.int().min(1).max(200).optional(),
			cursor: z.string().optional(),
		}),
		z.object({
			data: z.array(outputTicket),
			has_more: z.boolean().optional(),
			next_cursor: z.string().nullable().optional(),
		}),
		'List tickets.',
		'read',
	),
	'tickets.listTicketComments': operation(
		'tickets.listTicketComments',
		'GET',
		'/tickets/{ticketId}/comments',
		z.strictObject({ ticketId: segment }),
		z.object({ data: z.array(outputTicketComment) }),
		'List ticket comments.',
		'read',
	),
	'tickets.retryTicketReply': operation(
		'tickets.retryTicketReply',
		'POST',
		'/tickets/{ticketId}/reply-retry',
		z.strictObject({ ticketId: segment }),
		z.object({ data: outputTicket }),
		'Retry a stalled assistant reply.',
		'destructive',
	),
	'tickets.submitTicketResolution': operation(
		'tickets.submitTicketResolution',
		'POST',
		'/tickets/{ticketId}/resolution',
		z.strictObject({ ticketId: segment, body: inputTicketResolutionRequest }),
		z.object({ data: outputTicket }),
		'Answer the assistant.',
		'destructive',
	),
	'tickets.update': operation(
		'tickets.update',
		'PATCH',
		'/tickets/{ticketId}',
		z.strictObject({
			ticketId: segment,
			body: inputUpdateTicketRequest.refine(
				(value) => Object.values(value).some((v) => v !== undefined),
				'Provide a change',
			),
		}),
		z.object({ data: outputTicket }),
		"Update a ticket's status.",
		'destructive',
	),
	'webhooks.create': operation(
		'webhooks.create',
		'POST',
		'/webhooks',
		z.strictObject({
			body: inputCreateWebhookRequest
				.refine(
					(v) =>
						!v.url || z.url({ protocol: /^https$/ }).safeParse(v.url).success,
					'Use an HTTPS endpoint',
				)
				.refine(
					(v) =>
						!v.event_types ||
						(v.event_types.length === 1 && v.event_types[0] === '*'),
					'Filter events in your handler',
				),
			replaceSigningSecret: z.boolean().optional(),
		}),
		z.object({ data: outputWebhookWithSecret }),
		'Create a webhook. Set replaceSigningSecret to overwrite the stored account signature with the new secret.',
		'destructive',
	),
	'webhooks.delete': operation(
		'webhooks.delete',
		'DELETE',
		'/webhooks/{webhookId}',
		z.strictObject({ webhookId: segment }),
		z.object({
			data: z
				.object({ id: z.string().optional(), deleted: z.boolean().optional() })
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'Delete a webhook.',
		'destructive',
	),
	'webhooks.get': operation(
		'webhooks.get',
		'GET',
		'/webhooks/{webhookId}',
		z.strictObject({ webhookId: segment }),
		z.object({ data: outputWebhook }),
		'Get a webhook.',
		'read',
	),
	'webhooks.list': operation(
		'webhooks.list',
		'GET',
		'/webhooks',
		z.strictObject({
			limit: z.int().min(1).max(200).optional(),
			cursor: z.string().optional(),
		}),
		z.object({
			data: z.array(outputWebhook),
			has_more: z.boolean().optional(),
			next_cursor: z.string().nullable().optional(),
		}),
		'List webhooks.',
		'read',
	),
	'webhooks.listDeliveries': operation(
		'webhooks.listDeliveries',
		'GET',
		'/webhooks/{webhookId}/deliveries',
		z.strictObject({
			webhookId: segment,
			limit: z.int().min(1).max(200).optional(),
			cursor: z.string().optional(),
		}),
		z.object({
			data: z.array(outputWebhookDelivery),
			has_more: z.boolean().optional(),
			next_cursor: z.string().nullable().optional(),
		}),
		'List webhook deliveries.',
		'read',
	),
	'webhooks.listVersions': operation(
		'webhooks.listVersions',
		'GET',
		'/webhooks/versions',
		z.strictObject({}),
		z.object({ data: z.array(outputWebhookApiVersion) }),
		'List webhook payload versions.',
		'read',
	),
	'webhooks.replayDelivery': operation(
		'webhooks.replayDelivery',
		'POST',
		'/webhooks/{webhookId}/deliveries/{deliveryId}/replay',
		z.strictObject({ webhookId: segment, deliveryId: segment }),
		z.object({
			data: z
				.object({
					id: z.string().optional(),
					replay_of: z.string().optional(),
					status: z.string().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'Replay a webhook delivery.',
		'destructive',
	),
	'webhooks.update': operation(
		'webhooks.update',
		'PATCH',
		'/webhooks/{webhookId}',
		z.strictObject({
			webhookId: segment,
			body: inputUpdateWebhookRequest
				.refine(
					(value) => Object.values(value).some((v) => v !== undefined),
					'Provide a change',
				)
				.refine(
					(v) =>
						!v.url || z.url({ protocol: /^https$/ }).safeParse(v.url).success,
					'Use an HTTPS endpoint',
				)
				.refine(
					(v) =>
						!v.event_types ||
						(v.event_types.length === 1 && v.event_types[0] === '*'),
					'Filter events in your handler',
				),
		}),
		z.object({ data: outputWebhook }),
		'Update a webhook.',
		'destructive',
	),
};
export const blooioEndpoints = {
	account: {
		get: operations['account.get'].endpoint,
		getContactCard: operations['account.getContactCard'].endpoint,
		getPriority: operations['account.getPriority'].endpoint,
		listNumbers: operations['account.listNumbers'].endpoint,
		requestCallForwarding: operations['account.requestCallForwarding'].endpoint,
		updateContactCard: operations['account.updateContactCard'].endpoint,
	},
	callerIds: {
		confirm: operations['callerIds.confirm'].endpoint,
		create: operations['callerIds.create'].endpoint,
		delete: operations['callerIds.delete'].endpoint,
		list: operations['callerIds.list'].endpoint,
	},
	calls: {
		answer: operations['calls.answer'].endpoint,
		deleteCallRecording: operations['calls.deleteCallRecording'].endpoint,
		get: operations['calls.get'].endpoint,
		getCallTranscript: operations['calls.getCallTranscript'].endpoint,
		hangup: operations['calls.hangup'].endpoint,
		list: operations['calls.list'].endpoint,
		place: operations['calls.place'].endpoint,
		sendCallDtmf: operations['calls.sendCallDtmf'].endpoint,
		transfer: operations['calls.transfer'].endpoint,
	},
	channels: {
		get: operations['channels.get'].endpoint,
		getBlooioPurchase: operations['channels.getBlooioPurchase'].endpoint,
		getCapabilities: operations['channels.getCapabilities'].endpoint,
		getHealth: operations['channels.getHealth'].endpoint,
		getLocationContact: operations['channels.getLocationContact'].endpoint,
		getSettings: operations['channels.getSettings'].endpoint,
		list: operations['channels.list'].endpoint,
		listAvailableBlooioNumbers:
			operations['channels.listAvailableBlooioNumbers'].endpoint,
		listChannelLocationContacts:
			operations['channels.listChannelLocationContacts'].endpoint,
		purchaseBlooioNumbers:
			operations['channels.purchaseBlooioNumbers'].endpoint,
		refreshChannelLocationContacts:
			operations['channels.refreshChannelLocationContacts'].endpoint,
		removeBlooioNumber: operations['channels.removeBlooioNumber'].endpoint,
		sendMessage: operations['channels.sendMessage'].endpoint,
		updateProfile: operations['channels.updateProfile'].endpoint,
		updateSettings: operations['channels.updateSettings'].endpoint,
	},
	chats: {
		addReaction: operations['chats.addReaction'].endpoint,
		create: operations['chats.create'].endpoint,
		get: operations['chats.get'].endpoint,
		getBackground: operations['chats.getBackground'].endpoint,
		getFocus: operations['chats.getFocus'].endpoint,
		getMessage: operations['chats.getMessage'].endpoint,
		getMessageStatus: operations['chats.getMessageStatus'].endpoint,
		getPollResults: operations['chats.getPollResults'].endpoint,
		list: operations['chats.list'].endpoint,
		listMessageEvents: operations['chats.listMessageEvents'].endpoint,
		listMessages: operations['chats.listMessages'].endpoint,
		markChatRead: operations['chats.markChatRead'].endpoint,
		notifyMessage: operations['chats.notifyMessage'].endpoint,
		removeChatBackground: operations['chats.removeChatBackground'].endpoint,
		sendMessage: operations['chats.sendMessage'].endpoint,
		sendPoll: operations['chats.sendPoll'].endpoint,
		setTyping: operations['chats.setTyping'].endpoint,
		shareContactCard: operations['chats.shareContactCard'].endpoint,
		stopTyping: operations['chats.stopTyping'].endpoint,
		update: operations['chats.update'].endpoint,
		votePoll: operations['chats.votePoll'].endpoint,
	},
	contacts: {
		addContactTags: operations['contacts.addContactTags'].endpoint,
		attachContactIdentity:
			operations['contacts.attachContactIdentity'].endpoint,
		create: operations['contacts.create'].endpoint,
		delete: operations['contacts.delete'].endpoint,
		detachContactIdentity:
			operations['contacts.detachContactIdentity'].endpoint,
		get: operations['contacts.get'].endpoint,
		getCapabilities: operations['contacts.getCapabilities'].endpoint,
		getTimeline: operations['contacts.getTimeline'].endpoint,
		list: operations['contacts.list'].endpoint,
		listIdentities: operations['contacts.listIdentities'].endpoint,
		listTags: operations['contacts.listTags'].endpoint,
		merge: operations['contacts.merge'].endpoint,
		removeContactTag: operations['contacts.removeContactTag'].endpoint,
		update: operations['contacts.update'].endpoint,
		updateContactIdentity:
			operations['contacts.updateContactIdentity'].endpoint,
	},
	events: {
		get: operations['events.get'].endpoint,
		list: operations['events.list'].endpoint,
	},
	groups: {
		create: operations['groups.create'].endpoint,
		delete: operations['groups.delete'].endpoint,
		get: operations['groups.get'].endpoint,
		list: operations['groups.list'].endpoint,
		listGroupMembers: operations['groups.listGroupMembers'].endpoint,
		removeGroupIcon: operations['groups.removeGroupIcon'].endpoint,
		update: operations['groups.update'].endpoint,
	},
	location: {
		getLocationContact: operations['location.getLocationContact'].endpoint,
		listLocationContacts: operations['location.listLocationContacts'].endpoint,
		refreshLocationContacts:
			operations['location.refreshLocationContacts'].endpoint,
	},
	messages: { send: operations['messages.send'].endpoint },
	numbers: {
		buy: operations['numbers.buy'].endpoint,
		get: operations['numbers.get'].endpoint,
		getNumberPurchase: operations['numbers.getNumberPurchase'].endpoint,
		listNumberPurchases: operations['numbers.listNumberPurchases'].endpoint,
		listOrg: operations['numbers.listOrg'].endpoint,
		release: operations['numbers.release'].endpoint,
		searchAvailable: operations['numbers.searchAvailable'].endpoint,
		update: operations['numbers.update'].endpoint,
	},
	phoneNumbers: {
		batchLookup: operations['phoneNumbers.batchLookup'].endpoint,
		lookup: operations['phoneNumbers.lookup'].endpoint,
		lookupPhoneNumberPost:
			operations['phoneNumbers.lookupPhoneNumberPost'].endpoint,
	},
	priorities: {
		createPriority: operations['priorities.createPriority'].endpoint,
		deletePriority: operations['priorities.deletePriority'].endpoint,
		getPriority: operations['priorities.getPriority'].endpoint,
		list: operations['priorities.list'].endpoint,
		updatePriority: operations['priorities.updatePriority'].endpoint,
	},
	tickets: {
		addTicketComment: operations['tickets.addTicketComment'].endpoint,
		create: operations['tickets.create'].endpoint,
		get: operations['tickets.get'].endpoint,
		list: operations['tickets.list'].endpoint,
		listTicketComments: operations['tickets.listTicketComments'].endpoint,
		retryTicketReply: operations['tickets.retryTicketReply'].endpoint,
		submitTicketResolution:
			operations['tickets.submitTicketResolution'].endpoint,
		update: operations['tickets.update'].endpoint,
	},
	webhooks: {
		create: operations['webhooks.create'].endpoint,
		delete: operations['webhooks.delete'].endpoint,
		get: operations['webhooks.get'].endpoint,
		list: operations['webhooks.list'].endpoint,
		listDeliveries: operations['webhooks.listDeliveries'].endpoint,
		listVersions: operations['webhooks.listVersions'].endpoint,
		replayDelivery: operations['webhooks.replayDelivery'].endpoint,
		update: operations['webhooks.update'].endpoint,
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
export const blooioEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const blooioEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const blooioEndpointInputSchemas = project('input');
export const blooioEndpointOutputSchemas = project('output');
