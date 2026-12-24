import { z } from 'zod';

// IDs appear as numbers in some replies and as text in others. Take either.
const identifier = z.union([z.number(), z.string().min(1)]);
// One path segment. encodeURIComponent handles the rest.
const segment = identifier.refine(
	(v) =>
		!['.', '..'].includes(String(v)) && !/[\\/\x00-\x1f\x7f]/.test(String(v)),
);
// Amounts and counts come back as numbers or as decimal text.
const numeric = z.union([z.number(), z.string()]);
const form = z.looseObject({
	form_id: identifier,
	title: z.string().nullish(),
	requires_contact_info: z.boolean().nullish(),
	hide_branding: z.boolean().nullish(),
	metadata: z.record(z.string(), z.json()).nullish(),
	share_id: identifier.nullish(),
	share_url: z.string().nullish(),
	show_contact_name: z.boolean().nullish(),
	show_contact_email: z.boolean().nullish(),
	show_contact_phone_number: z.boolean().nullish(),
	show_consent: z.boolean().nullish(),
	requires_contact_name: z.boolean().nullish(),
	requires_contact_email: z.boolean().nullish(),
	requires_contact_phone_number: z.boolean().nullish(),
	requires_consent: z.boolean().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	respondents_count: numeric.nullish(),
	author_id: identifier.nullish(),
	questions: z
		.array(
			z.looseObject({
				question_id: identifier.nullish(),
				form_id: identifier.nullish(),
				metadata: z.record(z.string(), z.json()).nullish(),
				type: z.string().nullish(),
				allowed_answer_media_types: z.array(z.string()).nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				thumbnail: z.string().nullish(),
				transcode_status: z.string().nullish(),
				media_type: z.string().nullish(),
				media_url: z.string().nullish(),
				collect_contact_information: z.boolean().nullish(),
				label: z.string().nullish(),
				logic_actions: z
					.array(
						z.looseObject({
							action: z.string().nullish(),
							details: z
								.looseObject({
									to: z
										.looseObject({
											type: z.string().nullish(),
											value: z.string().nullish(),
										})
										.nullish(),
									operations: z
										.array(
											z.looseObject({
												type: z.string().nullish(),
												value: numeric.nullish(),
												variable: z.string().nullish(),
											}),
										)
										.nullish(),
								})
								.nullish(),
							condition: z
								.looseObject({
									op: z.string().nullish(),
									vars: z
										.array(
											z.looseObject({
												type: z.string().nullish(),
												value: z.string().nullish(),
												op: z.string().nullish(),
												vars: z
													.array(
														z.looseObject({
															type: z.string().nullish(),
															value: z.union([z.string(), numeric]).nullish(),
															variable: z.string().nullish(),
														}),
													)
													.nullish(),
											}),
										)
										.nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				media_id: identifier.nullish(),
				share_id: identifier.nullish(),
				share_url: z.string().nullish(),
				transcribe_status: z.string().nullish(),
				answers_count: numeric.nullish(),
				poll_options: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							content: z.string().nullish(),
							total_count: numeric.nullish(),
							option_id: identifier.nullish(),
							ref: z.string().nullish(),
						}),
					)
					.nullish(),
				allow_multiple_selection: z.boolean().nullish(),
				title: z.string().nullish(),
			}),
		)
		.nullish(),
	are_answers_public: z.boolean().nullish(),
	are_messages_public: z.boolean().nullish(),
	folder_id: identifier.nullish(),
	idle_deadline_time_in_minutes: numeric.nullish(),
	notifications: z
		.looseObject({ send_contact_message_emails: z.boolean().nullish() })
		.nullish(),
	organization_id: identifier.nullish(),
	requires_contact_product_name: z.boolean().nullish(),
	responses_share_id: identifier.nullish(),
	responses_share_url: z.string().nullish(),
	show_contact_product_name: z.boolean().nullish(),
	tag_share_id: identifier.nullish(),
	tag_share_url: z.string().nullish(),
	is_password_protected: z.boolean().nullish(),
	drop_off_analysis: z.boolean().nullish(),
	canvas_metadata: z
		.looseObject({
			positions: z.record(z.string(), z.json()).nullish(),
			auto_layout: z.boolean().nullish(),
		})
		.nullish(),
	custom_language: z
		.looseObject({
			custom_language_id: identifier.nullish(),
			organization_id: identifier.nullish(),
			id: identifier.nullish(),
			name: z.string().nullish(),
			base_language: z.string().nullish(),
			values: z.record(z.string(), z.json()).nullish(),
		})
		.nullish(),
	password: z.string().nullish(),
	show_footnote: z.boolean().nullish(),
	reply_media_time_limit: numeric.nullish(),
	variables: z.array(z.looseObject({ key: z.string().nullish() })).nullish(),
	is_respondent_confirmation_email_enabled: z.boolean().nullish(),
	expired_at: z.string().nullish(),
});
const question = z.looseObject({
	question_id: identifier,
	form_id: identifier.nullish(),
	metadata: z.record(z.string(), z.json()).nullish(),
	type: z.string().nullish(),
	allowed_answer_media_types: z.array(z.string()).nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	thumbnail: z.string().nullish(),
	transcode_status: z.string().nullish(),
	media_type: z.string().nullish(),
	media_url: z.string().nullish(),
	share_id: identifier.nullish(),
	share_url: z.string().nullish(),
	media_id: identifier.nullish(),
	poll_options: z
		.array(
			z.looseObject({
				id: identifier.nullish(),
				content: z.string().nullish(),
				total_count: numeric.nullish(),
				option_id: identifier.nullish(),
				ref: z.string().nullish(),
			}),
		)
		.nullish(),
	answers_count: numeric.nullish(),
	collect_contact_information: z.boolean().nullish(),
	label: z.string().nullish(),
	transcribe_status: z.string().nullish(),
	allow_multiple_selection: z.boolean().nullish(),
	logic_actions: z
		.array(
			z.looseObject({
				action: z.string().nullish(),
				details: z
					.looseObject({
						to: z
							.looseObject({
								type: z.string().nullish(),
								value: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				condition: z
					.looseObject({
						op: z.string().nullish(),
						vars: z
							.array(
								z.looseObject({
									type: z.string().nullish(),
									value: z.string().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	title: z.string().nullish(),
	media_time_limit: numeric.nullish(),
	gif: z.string().nullish(),
	media_duration: numeric.nullish(),
	transcription: z.string().nullish(),
});
// Values come back unchanged and VideoAsk adds new appearance settings over time, so known names are listed and typed.
const formLook = z.strictObject({
	primary_color: z.string().optional(),
	secondary_color: z.string().optional(),
	background_color: z.string().optional(),
	font_family: z.string().optional(),
	font_value: z.string().optional(),
	locale: z.string().optional(),
	transcription_locale: z.string().optional(),
	filter_profanities: z.boolean().optional(),
	show_form_title: z.boolean().optional(),
	live_recording: z.boolean().optional(),
	show_overlay_close_button: z.boolean().optional(),
	show_player_controls: z.boolean().optional(),
	show_subtitles_by_default: z.boolean().optional(),
	pause_autoplay: z.boolean().optional(),
	enhance_video_button: z.boolean().optional(),
	overlay_text_color: z.string().optional(),
	overlay_text_background_color: z.string().optional(),
	square_button_radius: z.union([z.number(), z.string()]).optional(),
	consent_label: z.string().nullable().optional(),
	footnote_label: z.string().nullable().optional(),
	goodbye_screen: z
		.strictObject({
			title: z.string().nullable().optional(),
			subtitle: z.string().nullable().optional(),
			use_brand: z.boolean().optional(),
			background_color: z.string().nullable().optional(),
			show_social_media_share_buttons: z.boolean().optional(),
		})
		.optional(),
});
const contactForm = {
	show_contact_name: z.boolean().optional(),
	show_contact_email: z.boolean().optional(),
	show_contact_phone_number: z.boolean().optional(),
	show_contact_product_name: z.boolean().optional(),
	show_consent: z.boolean().optional(),
	show_footnote: z.boolean().optional(),
	requires_contact_name: z.boolean().optional(),
	requires_contact_email: z.boolean().optional(),
	requires_contact_phone_number: z.boolean().optional(),
	requires_contact_product_name: z.boolean().optional(),
	requires_consent: z.boolean().optional(),
	collect_contact_information: z.boolean().optional(),
	default_country_code: z.string().nullable().optional(),
};
const mediaType = z.enum(['video', 'audio', 'text']);
// Conditions differ by answer type and the reference shows only some of them.
const logicAction = z.looseObject({
	action: z.string(),
	details: z.record(z.string(), z.json()),
	condition: z.looseObject({ op: z.string(), vars: z.array(z.json()) }),
});
const pollOption = z.strictObject({
	content: z.string(),
	id: identifier.optional(),
	option_id: identifier.optional(),
	ref: identifier.optional(),
	total_count: z.number().optional(),
});
const callback = z.url().refine((v) => {
	try {
		return new URL(v).password !== '***';
	} catch {
		return false;
	}
}, 'Enter the real password');
const webhook = z.looseObject({
	tag: z.string().nullish(),
	url: z.string().nullish(),
	event_types: z.array(z.string()).nullish(),
	headers: z.record(z.string(), z.string()).nullish(),
});
const answer = z.looseObject({
	answer_id: identifier,
	contact_id: identifier.nullish(),
	contact_email: z.string().nullish(),
	contact_name: z.string().nullish(),
	form_id: identifier.nullish(),
	form_author_id: identifier.nullish(),
	form_hide_branding: z.boolean().nullish(),
	form_share_id: identifier.nullish(),
	created_at: z.string().nullish(),
	media_id: identifier.nullish(),
	media_url: z.string().nullish(),
	media_type: z.string().nullish(),
	question_id: identifier.nullish(),
	share_id: identifier.nullish(),
	share_url: z.string().nullish(),
	thumbnail: z.string().nullish(),
	transcode_status: z.string().nullish(),
	transcription: z.string().nullish(),
	type: z.string().nullish(),
	is_public: z.boolean().nullish(),
});
const person = z.looseObject({
	id: identifier,
	name: z.string().nullish(),
	email: z.string().nullish(),
	phone_number: z.string().nullish(),
	phone_numbers: z.array(z.string()).nullish(),
	thumbnail: z.json().nullish(),
});
const media = z.looseObject({
	caption_data: z.string().nullish(),
	gif: z.string().nullish(),
	media_id: identifier,
	organization_id: identifier.nullish(),
	thumbnail: z.string().nullish(),
	transcode_status: z.string().nullish(),
	transcribe_status: z.string().nullish(),
	transcription: z.string().nullish(),
	transcription_data: z
		.array(
			z.looseObject({
				confidence: numeric.nullish(),
				transcript: z.string().nullish(),
				words: z
					.array(
						z.looseObject({
							word: z.string().nullish(),
							start_time: numeric.nullish(),
							end_time: numeric.nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	url: z.string().nullish(),
	created_at: z.string().nullish(),
});
const tag = z.looseObject({ tag_id: identifier, title: z.string().nullish() });
const brand = z.looseObject({
	branding_id: identifier,
	name: z.string().nullish(),
	logo: identifier.nullish(),
	logo_url: z.string().nullish(),
	favicon: identifier.nullish(),
	favicon_url: z.string().nullish(),
	branding_url: z.string().nullish(),
	custom_domain: z.string().nullish(),
	dns_validated_at: z.string().nullish(),
});

export const videoaskEndpointInputSchemas = {
	'account.get': z.strictObject({}),
	'organizations.list': z.strictObject({}),
	'organizations.inviteMember': z.strictObject({
		organization_id: segment,
		body: z.strictObject({
			email: z.string(),
			role: z.enum(['admin', 'member']),
			permissions: z.strictObject({
				default: z.enum(['read', 'read/write']).nullable(),
				folders: z
					.record(z.string(), z.enum(['read', 'read/write']))
					.optional(),
			}),
		}),
	}),
	'organizations.updateDefaults': z.strictObject({
		organization_id: segment,
		body: z.strictObject({
			branding: identifier.nullable().optional(),
			custom_language: identifier.nullable().optional(),
			form_settings: z
				.strictObject({
					hide_branding: z.boolean().optional(),
					primary_color: z.string().optional(),
					secondary_color: z.string().optional(),
					background_color: z.string().optional(),
					square_button_radius: z.union([z.number(), z.string()]).optional(),
					font_family: z.string().optional(),
					font_value: z.string().optional(),
					locale: z.string().optional(),
				})
				.optional(),
		}),
	}),
	'organizations.setWorkingHours': z.strictObject({
		organization_id: segment,
		body: z.strictObject({
			working_hours_enabled: z.boolean(),
			working_start_time: z.string().nullable(),
			working_end_time: z.string().nullable(),
			working_days: z
				.array(
					z.enum([
						'monday',
						'tuesday',
						'wednesday',
						'thursday',
						'friday',
						'saturday',
						'sunday',
					]),
				)
				.nullable(),
			working_timezone: z.string().nullable(),
			vacation_mode_enabled: z.boolean(),
			vacation_start_date: z.string().nullable(),
			vacation_end_date: z.string().nullable(),
			vacation_timezone: z.string().nullable(),
		}),
	}),
	'organizations.updateNotifications': z.strictObject({
		organization_id: segment,
		body: z.strictObject({
			form_responses: z.strictObject({ ignore_humans: z.boolean() }),
		}),
	}),
	'forms.list': z.strictObject({
		limit: z.number().int().min(1).optional(),
		offset: z.number().int().min(0).optional(),
		with_count: z.literal(1).optional(),
		organization_id: segment.optional(),
	}),
	'forms.search': z.strictObject({
		search: z.string().min(1),
		limit: z.number().int().min(1).optional(),
		organization_id: segment.optional(),
	}),
	'forms.get': z.strictObject({
		form_id: segment,
		organization_id: segment.optional(),
	}),
	'forms.getMetrics': z.strictObject({
		form_id: segment,
		interval: z.enum(['daily', 'weekly', 'monthly']),
		since: z.string(),
		until: z.string(),
		organization_id: segment.optional(),
	}),
	'forms.create': z.strictObject({
		body: z.strictObject({
			title: z.string().min(1),
			folder_id: identifier.nullable().optional(),
			...contactForm,
		}),
		organization_id: segment.optional(),
	}),
	'forms.duplicate': z.strictObject({
		form_id: segment,
		body: z.strictObject({ folder_id: identifier.optional() }).optional(),
		organization_id: segment.optional(),
	}),
	'forms.move': z.strictObject({
		form_id: segment,
		body: z.strictObject({ new_organization_id: identifier }),
		organization_id: segment.optional(),
	}),
	'forms.restore': z.strictObject({
		form_id: segment,
		body: z.strictObject({ folder_id: identifier.nullable() }),
		organization_id: segment.optional(),
	}),
	'forms.update': z.strictObject({
		form_id: segment,
		body: z.strictObject({
			title: z.string().min(1).optional(),
			...contactForm,
			metadata: formLook.optional(),
			hide_branding: z.boolean().optional(),
			branding: identifier.nullable().optional(),
			custom_language: identifier.nullable().optional(),
			variables: z.array(z.strictObject({ key: z.string() })).optional(),
			reply_media_time_limit: z.number().int().positive().optional(),
			notifications: z
				.strictObject({ send_contact_message_emails: z.boolean() })
				.optional(),
		}),
		organization_id: segment.optional(),
	}),
	'forms.setSharing': z.strictObject({
		form_id: segment,
		body: z.strictObject({
			are_answers_public: z.boolean().optional(),
			are_messages_public: z.boolean().optional(),
		}),
		organization_id: segment.optional(),
	}),
	'forms.setPassword': z.strictObject({
		form_id: segment,
		body: z.strictObject({
			is_password_protected: z.boolean(),
			password: z.string().min(1).optional(),
		}),
		organization_id: segment.optional(),
	}),
	'forms.scheduleClose': z.strictObject({
		form_id: segment,
		body: z.strictObject({
			expired_at: z.string().nullable(),
			metadata: z
				.strictObject({
					schedule_close_date_message: z.string().nullable().optional(),
					expired_at_timezone: z.string().optional(),
				})
				.optional(),
		}),
		organization_id: segment.optional(),
	}),
	'forms.delete': z.strictObject({
		form_id: segment,
		organization_id: segment.optional(),
	}),
	'questions.get': z.strictObject({
		question_id: segment,
		organization_id: segment.optional(),
	}),
	'questions.create': z.strictObject({
		body: z.union([
			z.strictObject({
				form_id: identifier,
				media_type: z.enum(['video', 'audio', 'image']),
				media_url: z.url(),
				thumbnail_url: z.url().optional(),
				allowed_answer_media_types: z.array(mediaType).optional(),
				poll_options: z
					.array(z.union([z.string(), z.strictObject({ content: z.string() })]))
					.optional(),
				allow_multiple_selection: z.boolean().optional(),
				title: z.string().optional(),
			}),
			z.strictObject({
				form_id: identifier,
				media_type: z.enum(['video', 'audio', 'image']),
				media_id: identifier,
				allowed_answer_media_types: z.array(mediaType).optional(),
				poll_options: z
					.array(z.union([z.string(), z.strictObject({ content: z.string() })]))
					.optional(),
				allow_multiple_selection: z.boolean().optional(),
				title: z.string().optional(),
			}),
		]),
		organization_id: segment.optional(),
	}),
	'questions.duplicate': z.strictObject({
		question_id: segment,
		organization_id: segment.optional(),
	}),
	'questions.trim': z.strictObject({
		question_id: segment,
		body: z.strictObject({
			start_time: z.number().int().min(0),
			end_time: z.number().int().positive(),
		}),
		organization_id: segment.optional(),
	}),
	'questions.update': z.strictObject({
		question_id: segment,
		body: z.strictObject({
			title: z.string().nullable().optional(),
			type: z.enum(['standard', 'poll', 'file_upload', 'live_call']).optional(),
			allowed_answer_media_types: z.array(mediaType).optional(),
			collect_contact_information: z.boolean().optional(),
			media_time_limit: z.number().int().positive().nullable().optional(),
			allow_multiple_selection: z.boolean().optional(),
			metadata: z
				.strictObject({
					text: z.string().nullable().optional(),
					notes: z.string().nullable().optional(),
					darken_text_background: z.boolean().optional(),
					fit_video: z.boolean().optional(),
					overlay_text_size: z.union([z.number(), z.string()]).optional(),
					disable_data_collection: z.boolean().optional(),
					answer_reveal_delay_time: z.number().nullable().optional(),
					randomize_poll_options: z.boolean().optional(),
					custom_type: z.enum(['nps', 'button', 'calendly']).optional(),
					left_label: z.string().optional(),
					right_label: z.string().optional(),
					calendly_url: z.url().optional(),
					live_call_cta_label: z.string().optional(),
					live_call_cta_reject_label: z.string().optional(),
					file_upload_cta_label: z.string().optional(),
				})
				.optional(),
		}),
		organization_id: segment.optional(),
	}),
	'questions.setPollOptions': z.strictObject({
		question_id: segment,
		body: z.strictObject({ poll_options: z.array(pollOption) }),
		organization_id: segment.optional(),
	}),
	'questions.setLogic': z.strictObject({
		question_id: segment,
		body: z.strictObject({ logic_actions: z.array(logicAction) }),
		organization_id: segment.optional(),
	}),
	'questions.setPayment': z.strictObject({
		question_id: segment,
		body: z.strictObject({
			metadata: z.strictObject({
				currency: z.string().length(3),
				amount: z.number().positive(),
			}),
		}),
		organization_id: segment.optional(),
	}),
	'questions.listAnswers': z.strictObject({
		question_id: segment,
		limit: z.number().int().min(1).optional(),
		offset: z.number().int().min(0).optional(),
		organization_id: segment.optional(),
	}),
	'questions.getInsights': z.strictObject({
		question_id: segment,
		organization_id: segment.optional(),
	}),
	'questions.delete': z.strictObject({
		question_id: segment,
		organization_id: segment.optional(),
	}),
	'responses.list': z.strictObject({
		form_id: segment,
		limit: z.number().int().min(1).optional(),
		offset: z.number().int().min(0).optional(),
		exclude_humans: z.boolean().optional(),
		only_unread: z.boolean().optional(),
		only_without_tags: z.boolean().optional(),
		message_status: z.string().optional(),
		score_gt: z.number().optional(),
		score_lt: z.number().optional(),
		tag: segment.optional(),
		created_at_start_date: z.string().optional(),
		created_at_end_date: z.string().optional(),
		order_by: z.string().optional(),
		organization_id: segment.optional(),
	}),
	'responses.get': z.strictObject({
		form_id: segment,
		contact_id: segment,
		include_answers: z.boolean().optional(),
		include_messages: z.boolean().optional(),
		all_answers_transcoded: z.boolean().optional(),
		organization_id: segment.optional(),
	}),
	'responses.setRead': z.strictObject({
		contact_id: segment,
		body: z.strictObject({ read: z.boolean() }),
		organization_id: segment.optional(),
	}),
	'responses.delete': z.strictObject({
		contact_id: segment,
		form_id: segment,
		organization_id: segment.optional(),
	}),
	'contacts.create': z.strictObject({
		body: z.strictObject({
			email: z.string().min(3),
			name: z.string().optional(),
			phone_number: z.string().optional(),
		}),
		organization_id: segment.optional(),
	}),
	'contacts.update': z.strictObject({
		respondent_id: segment,
		body: z.strictObject({
			email: z.string().optional(),
			name: z.string().nullable().optional(),
			phone_number: z.string().nullable().optional(),
		}),
		organization_id: segment.optional(),
	}),
	'contacts.delete': z.strictObject({
		respondent_id: segment,
		organization_id: segment.optional(),
	}),
	'media.get': z.strictObject({
		media_id: segment,
		organization_id: segment.optional(),
	}),
	'media.updateCaptions': z.strictObject({
		media_id: segment,
		body: z.strictObject({ caption_data: z.string() }),
		organization_id: segment.optional(),
	}),
	'tags.list': z.strictObject({
		limit: z.number().int().min(1).optional(),
		offset: z.number().int().min(0).optional(),
		title: z.string().optional(),
		organization_id: segment.optional(),
	}),
	'tags.create': z.strictObject({
		body: z.strictObject({ title: z.string().min(1) }),
		organization_id: segment.optional(),
	}),
	'tags.update': z.strictObject({
		tag_id: segment,
		body: z.strictObject({ title: z.string().min(1) }),
		organization_id: segment.optional(),
	}),
	'tags.delete': z.strictObject({
		tag_id: segment,
		organization_id: segment.optional(),
	}),
	'tags.addToResponse': z.strictObject({
		contact_id: segment,
		tag_id: segment,
		organization_id: segment.optional(),
	}),
	'tags.removeFromResponse': z.strictObject({
		contact_id: segment,
		tag_id: segment,
		organization_id: segment.optional(),
	}),
	'folders.create': z.strictObject({
		body: z.strictObject({ name: z.string().min(1) }),
		organization_id: segment.optional(),
	}),
	'folders.update': z.strictObject({
		folder_id: segment,
		body: z.strictObject({ name: z.string().min(1) }),
		organization_id: segment.optional(),
	}),
	'folders.delete': z.strictObject({
		folder_id: segment,
		organization_id: segment.optional(),
	}),
	'languages.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			base_language: z.string(),
			values: z.record(z.string(), z.string()),
		}),
		organization_id: segment.optional(),
	}),
	'brands.list': z.strictObject({
		limit: z.number().int().min(1).optional(),
		offset: z.number().int().min(0).optional(),
		organization_id: segment.optional(),
	}),
	'brands.get': z.strictObject({
		branding_id: segment,
		organization_id: segment.optional(),
	}),
	'brands.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			branding_url: z.string().nullable().optional(),
			logo: identifier.nullable().optional(),
			favicon: identifier.nullable().optional(),
		}),
		organization_id: segment.optional(),
	}),
	'brands.update': z.strictObject({
		branding_id: segment,
		body: z.strictObject({
			name: z.string().min(1).optional(),
			branding_url: z.string().nullable().optional(),
			logo: identifier.nullable().optional(),
			favicon: identifier.nullable().optional(),
		}),
		organization_id: segment.optional(),
	}),
	'brands.setDomain': z.strictObject({
		branding_id: segment,
		body: z.strictObject({ custom_domain: z.string().nullable() }),
		organization_id: segment.optional(),
	}),
	'webhooks.list': z.strictObject({
		form_id: segment,
		organization_id: segment.optional(),
	}),
	'webhooks.get': z.strictObject({
		form_id: segment,
		tag: segment,
		organization_id: segment.optional(),
	}),
	'webhooks.save': z.strictObject({
		form_id: segment,
		tag: segment,
		body: z.strictObject({
			url: callback,
			event_types: z
				.array(
					z.enum([
						'form_response',
						'form_response_transcribed',
						'form_author_message',
						'form_contact_message',
					]),
				)
				.min(1),
			headers: z
				.record(
					z.string(),
					z.string().refine((v) => v !== '***', 'Enter the real value'),
				)
				.optional(),
		}),
		organization_id: segment.optional(),
	}),
	'webhooks.delete': z.strictObject({
		form_id: segment,
		tag: segment,
		organization_id: segment.optional(),
	}),
};
export const videoaskEndpointOutputSchemas = {
	'account.get': z.looseObject({
		user_id: identifier,
		username: z.string().nullish(),
		email: z.string().nullish(),
		terms_and_conditions: z.boolean().nullish(),
		marketing_communications_opt_in: z.boolean().nullish(),
		tailored_experience_opt_in: z.boolean().nullish(),
		third_parties_data_opt_in: z.boolean().nullish(),
		created_at: z.string().nullish(),
	}),
	'organizations.list': z.union([
		z.array(
			z.looseObject({
				organization_id: identifier.nullish(),
				id: identifier.nullish(),
				name: z.string().nullish(),
			}),
		),
		z.looseObject({
			results: z.array(
				z.looseObject({
					organization_id: identifier.nullish(),
					id: identifier.nullish(),
					name: z.string().nullish(),
				}),
			),
		}),
	]),
	'organizations.inviteMember': z.looseObject({
		invitation_id: identifier,
		role: z.string().nullish(),
		email: z.string().nullish(),
		permissions: z
			.looseObject({
				default: z.string().nullish(),
				folders: z.record(z.string(), z.json()).nullish(),
			})
			.nullish(),
		invited_at: z.string().nullish(),
	}),
	'organizations.updateDefaults': z.looseObject({
		organization_id: identifier.nullish(),
		form_settings: z
			.looseObject({
				primary_color: z.string().nullish(),
				secondary_color: z.string().nullish(),
				background_color: z.string().nullish(),
				square_button_radius: numeric.nullish(),
				hide_branding: z.boolean().nullish(),
				font_family: z.string().nullish(),
				font_value: z.string().nullish(),
				locale: z.string().nullish(),
			})
			.nullish(),
		branding: z
			.looseObject({
				branding_id: identifier.nullish(),
				id: identifier.nullish(),
				organization_id: identifier.nullish(),
				name: z.string().nullish(),
				logo: z.string().nullish(),
				logo_url: z.string().nullish(),
				branding_url: z.string().nullish(),
				favicon: z.json().nullish(),
				favicon_url: z.json().nullish(),
				custom_domain: z.json().nullish(),
				dns_validated_at: z.json().nullish(),
			})
			.nullish(),
	}),
	'organizations.setWorkingHours': z.looseObject({
		working_hours_enabled: z.boolean().nullish(),
		working_start_time: z.string().nullish(),
		working_end_time: z.string().nullish(),
		working_days: z.array(z.string()).nullish(),
		working_timezone: z.string().nullish(),
		vacation_mode_enabled: z.boolean().nullish(),
		vacation_start_date: z.string().nullish(),
		vacation_end_date: z.string().nullish(),
		vacation_timezone: z.string().nullish(),
	}),
	'organizations.updateNotifications': z.looseObject({
		contact_messages: z
			.looseObject({
				email: z.string().nullish(),
				push_notification: z.string().nullish(),
			})
			.nullish(),
		form_responses: z
			.looseObject({
				email: z.boolean().nullish(),
				push_notification: z.boolean().nullish(),
				ignore_humans: z.boolean().nullish(),
			})
			.nullish(),
	}),
	'forms.list': z.looseObject({
		count: numeric.nullish(),
		next: z.json().nullish(),
		previous: z.json().nullish(),
		results: z.array(
			z.looseObject({
				form_id: identifier.nullish(),
				title: z.string().nullish(),
				share_id: identifier.nullish(),
				share_url: z.string().nullish(),
				show_contact_name: z.boolean().nullish(),
				show_contact_email: z.boolean().nullish(),
				show_contact_phone_number: z.boolean().nullish(),
				show_consent: z.boolean().nullish(),
				requires_contact_name: z.boolean().nullish(),
				requires_contact_email: z.boolean().nullish(),
				requires_contact_phone_number: z.boolean().nullish(),
				requires_consent: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				respondents_count: numeric.nullish(),
				first_question: z
					.looseObject({
						question_id: identifier.nullish(),
						thumbnail: z.string().nullish(),
						last_answer: z
							.looseObject({
								answer_id: identifier.nullish(),
								thumbnail: z.json().nullish(),
								media_type: z.json().nullish(),
							})
							.nullish(),
					})
					.nullish(),
			}),
		),
	}),
	'forms.search': z.looseObject({
		count: numeric.nullish(),
		next: z.json().nullish(),
		previous: z.json().nullish(),
		facets: z.record(z.string(), z.json()).nullish(),
		results: z.array(
			z.looseObject({
				id: identifier.nullish(),
				created_at: z.string().nullish(),
				deleted_at: z.json().nullish(),
				folder_id: identifier.nullish(),
				organization_id: identifier.nullish(),
				thumbnail: z.string().nullish(),
				title: z.string().nullish(),
				highlight: z.record(z.string(), z.json()).nullish(),
			}),
		),
	}),
	'forms.get': form,
	'forms.getMetrics': z.looseObject({
		interval: z.string().nullish(),
		since: z.string().nullish(),
		until: z.string().nullish(),
		platforms: z.array(z.string()).nullish(),
		totals: z
			.looseObject({
				landed: numeric.nullish(),
				unique_landed: numeric.nullish(),
				interacted: numeric.nullish(),
				answered: numeric.nullish(),
				completed: numeric.nullish(),
			})
			.nullish(),
		data: z.array(
			z.looseObject({
				id: identifier.nullish(),
				landed: numeric.nullish(),
				unique_landed: numeric.nullish(),
				interacted: numeric.nullish(),
				answered: numeric.nullish(),
				completed: numeric.nullish(),
			}),
		),
	}),
	'forms.create': form,
	'forms.duplicate': form,
	'forms.move': z.union([form, z.null()]),
	'forms.restore': form,
	'forms.update': form,
	'forms.setSharing': form,
	'forms.setPassword': z.union([form, z.null()]),
	'forms.scheduleClose': form,
	'forms.delete': z.null(),
	'questions.get': question,
	'questions.create': question,
	'questions.duplicate': question,
	'questions.trim': z.looseObject({ task_id: identifier }),
	'questions.update': question,
	'questions.setPollOptions': question,
	'questions.setLogic': question,
	'questions.setPayment': question,
	'questions.listAnswers': z.union([
		z.array(answer),
		z.looseObject({ results: z.array(answer), next: z.string().nullish() }),
	]),
	'questions.getInsights': z.looseObject({
		answers_count: numeric,
		poll_options: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					content: z.string().nullish(),
					total_count: numeric.nullish(),
				}),
			)
			.nullish(),
	}),
	'questions.delete': z.union([question, z.null()]),
	'responses.list': z.looseObject({
		next: z.json().nullish(),
		previous: z.json().nullish(),
		results: z.array(
			z.looseObject({
				contact_id: identifier.nullish(),
				organization_id: identifier.nullish(),
				respondent_id: identifier.nullish(),
				name: z.string().nullish(),
				product_name: z.json().nullish(),
				email: z.string().nullish(),
				phone_number: z.json().nullish(),
				thumbnail: z.json().nullish(),
				status: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				platform: z.string().nullish(),
				tags: z.array(z.json()).nullish(),
				variables: z.json().nullish(),
				are_answers_public: z.boolean().nullish(),
				are_messages_public: z.boolean().nullish(),
				share_id: identifier.nullish(),
				share_url: z.string().nullish(),
				consent_given: z.json().nullish(),
				scoring: z.record(z.string(), z.json()).nullish(),
				read: z.boolean().nullish(),
				latest_interaction_at: z.string().nullish(),
			}),
		),
		count: numeric.nullish(),
	}),
	'responses.get': z.looseObject({
		contact_id: identifier,
		name: z.string().nullish(),
		email: z.string().nullish(),
		phone_number: z.json().nullish(),
		thumbnail: z.string().nullish(),
		status: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		answers: z
			.array(
				z.looseObject({
					answer_id: identifier.nullish(),
					created_at: z.string().nullish(),
					media_id: identifier.nullish(),
					media_url: z.string().nullish(),
					question_id: identifier.nullish(),
					share_id: identifier.nullish(),
					share_url: z.string().nullish(),
					thumbnail: z.string().nullish(),
					transcode_status: z.string().nullish(),
					transcription: z.string().nullish(),
					type: z.string().nullish(),
					is_public: z.boolean().nullish(),
					poll_option_content: z.string().nullish(),
					poll_option_id: identifier.nullish(),
					input_text: z.string().nullish(),
				}),
			)
			.nullish(),
		messages: z.array(z.json()).nullish(),
	}),
	'responses.setRead': z.union([z.looseObject({}), z.null()]),
	'responses.delete': z.null(),
	'contacts.create': person,
	'contacts.update': person,
	'contacts.delete': z.null(),
	'media.get': media,
	'media.updateCaptions': media,
	'tags.list': z.looseObject({
		results: z.array(tag),
		count: numeric.nullish(),
		next: z.string().nullish(),
		previous: z.string().nullish(),
	}),
	'tags.create': tag,
	'tags.update': tag,
	'tags.delete': z.null(),
	'tags.addToResponse': z.array(tag),
	'tags.removeFromResponse': z.array(tag),
	'folders.create': z.looseObject({
		folder_id: identifier,
		name: z.string().nullish(),
		organization_id: identifier.nullish(),
		created_at: z.string().nullish(),
		permission: z.string().nullish(),
	}),
	'folders.update': z.looseObject({
		folder_id: identifier,
		name: z.string().nullish(),
		organization_id: identifier.nullish(),
		created_at: z.string().nullish(),
		permission: z.string().nullish(),
	}),
	'folders.delete': z.null(),
	'languages.create': z.looseObject({
		custom_language_id: identifier,
		organization_id: identifier.nullish(),
		id: identifier.nullish(),
		name: z.string().nullish(),
		base_language: z.string().nullish(),
		values: z.record(z.string(), z.json()).nullish(),
	}),
	'brands.list': z.looseObject({
		results: z.array(brand),
		count: numeric.nullish(),
		next: z.string().nullish(),
		previous: z.string().nullish(),
	}),
	'brands.get': brand,
	'brands.create': brand,
	'brands.update': brand,
	'brands.setDomain': brand,
	'webhooks.list': z.union([
		z.array(webhook),
		z.looseObject({ results: z.array(webhook) }),
	]),
	'webhooks.get': webhook,
	'webhooks.save': z.union([webhook, z.null()]),
	'webhooks.delete': z.null(),
};
