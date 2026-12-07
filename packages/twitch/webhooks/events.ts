// Generated from the official Twitch EventSub reference.
export const eventDefinitions = {
	automodMessageHoldV1: {
		type: 'automod.message.hold',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				user_id: {
					type: 'string',
				},
				user_login: {
					type: 'string',
				},
				user_name: {
					type: 'string',
				},
				message_id: {
					type: 'string',
				},
				message: {
					type: 'object',
					properties: {
						text: {
							type: 'string',
						},
						fragments: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									type: {
										type: 'string',
										enum: ['text', 'emote', 'cheermote'],
									},
									text: {
										type: 'string',
									},
									emote: {
										type: 'object',
										nullable: true,
										properties: {
											id: {
												type: 'string',
											},
											emote_set_id: {
												type: 'string',
											},
										},
									},
									cheermote: {
										type: 'object',
										nullable: true,
										properties: {
											prefix: {
												type: 'string',
											},
											bits: {
												type: 'integer',
											},
											tier: {
												type: 'integer',
											},
										},
									},
								},
							},
						},
					},
				},
				category: {
					type: 'string',
				},
				level: {
					type: 'integer',
				},
				held_at: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/automod/#automod-message-hold',
	},
	automodMessageHoldV2: {
		type: 'automod.message.hold',
		version: '2',
		fields: {
			type: 'object',
			properties: {
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				user_id: {
					type: 'string',
				},
				user_login: {
					type: 'string',
				},
				user_name: {
					type: 'string',
				},
				message_id: {
					type: 'string',
				},
				message: {
					type: 'object',
					properties: {
						text: {
							type: 'string',
						},
						fragments: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									type: {
										type: 'string',
										enum: ['text', 'emote', 'cheermote'],
									},
									text: {
										type: 'string',
									},
									emote: {
										type: 'object',
										nullable: true,
										properties: {
											id: {
												type: 'string',
											},
											emote_set_id: {
												type: 'string',
											},
										},
									},
									cheermote: {
										type: 'object',
										nullable: true,
										properties: {
											prefix: {
												type: 'string',
											},
											bits: {
												type: 'integer',
											},
											tier: {
												type: 'integer',
											},
										},
									},
								},
							},
						},
					},
				},
				held_at: {
					type: 'string',
				},
				reason: {
					type: 'string',
					enum: ['automod', 'blocked_term', 'blocked_link'],
				},
				automod: {
					type: 'object',
					nullable: true,
					properties: {
						category: {
							type: 'string',
						},
						level: {
							type: 'integer',
						},
						boundaries: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									start_pos: {
										type: 'integer',
									},
									end_pos: {
										type: 'integer',
									},
								},
							},
						},
					},
				},
				blocked_term: {
					type: 'object',
					nullable: true,
					properties: {
						terms_found: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									term_id: {
										type: 'string',
									},
									boundary: {
										type: 'object',
										properties: {
											start_pos: {
												type: 'integer',
											},
											end_pos: {
												type: 'integer',
											},
										},
									},
									owner_broadcaster_user_id: {
										type: 'string',
									},
									owner_broadcaster_user_login: {
										type: 'string',
									},
									owner_broadcaster_user_name: {
										type: 'string',
									},
								},
							},
						},
					},
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/automod/#automod-message-hold-v2',
	},
	automodMessageUpdateV1: {
		type: 'automod.message.update',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				user_id: {
					type: 'string',
				},
				user_login: {
					type: 'string',
				},
				user_name: {
					type: 'string',
				},
				moderator_user_id: {
					type: 'string',
				},
				moderator_user_name: {
					type: 'string',
				},
				moderator_user_login: {
					type: 'string',
				},
				message_id: {
					type: 'string',
				},
				message: {
					type: 'object',
					properties: {
						text: {
							type: 'string',
						},
						fragments: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									type: {
										type: 'string',
										enum: ['text', 'emote', 'cheermote'],
									},
									text: {
										type: 'string',
									},
									emote: {
										type: 'object',
										nullable: true,
										properties: {
											id: {
												type: 'string',
											},
											emote_set_id: {
												type: 'string',
											},
										},
									},
									cheermote: {
										type: 'object',
										nullable: true,
										properties: {
											prefix: {
												type: 'string',
											},
											bits: {
												type: 'integer',
											},
											tier: {
												type: 'integer',
											},
										},
									},
								},
							},
						},
					},
				},
				category: {
					type: 'string',
				},
				level: {
					type: 'integer',
				},
				status: {
					type: 'string',
				},
				held_at: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/automod/#automod-message-update',
	},
	automodMessageUpdateV2: {
		type: 'automod.message.update',
		version: '2',
		fields: {
			type: 'object',
			properties: {
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				user_id: {
					type: 'string',
				},
				user_login: {
					type: 'string',
				},
				user_name: {
					type: 'string',
				},
				moderator_user_id: {
					type: 'string',
				},
				moderator_user_name: {
					type: 'string',
				},
				moderator_user_login: {
					type: 'string',
				},
				message_id: {
					type: 'string',
				},
				message: {
					type: 'object',
					properties: {
						text: {
							type: 'string',
						},
						fragments: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									text: {
										type: 'string',
									},
									type: {
										type: 'string',
										enum: ['text', 'emote', 'cheermote'],
									},
									emote: {
										type: 'object',
										nullable: true,
										properties: {
											id: {
												type: 'string',
											},
											emote_set_id: {
												type: 'string',
											},
										},
									},
									cheermote: {
										type: 'object',
										nullable: true,
										properties: {
											prefix: {
												type: 'string',
											},
											bits: {
												type: 'integer',
											},
											tier: {
												type: 'integer',
											},
										},
									},
								},
							},
						},
					},
				},
				status: {
					type: 'string',
				},
				held_at: {
					type: 'string',
				},
				reason: {
					type: 'string',
					enum: ['automod', 'blocked_term', 'blocked_link'],
				},
				automod: {
					type: 'object',
					nullable: true,
					properties: {
						category: {
							type: 'string',
						},
						level: {
							type: 'integer',
						},
						boundaries: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									start_pos: {
										type: 'integer',
									},
									end_pos: {
										type: 'integer',
									},
								},
							},
						},
					},
				},
				blocked_term: {
					type: 'object',
					nullable: true,
					properties: {
						terms_found: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									term_id: {
										type: 'string',
									},
									boundary: {
										type: 'object',
										properties: {
											start_pos: {
												type: 'integer',
											},
											end_pos: {
												type: 'integer',
											},
										},
									},
									owner_broadcaster_user_id: {
										type: 'string',
									},
									owner_broadcaster_user_login: {
										type: 'string',
									},
									owner_broadcaster_user_name: {
										type: 'string',
									},
								},
							},
						},
					},
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/automod/#automod-message-update-v2',
	},
	automodSettingsUpdateV1: {
		type: 'automod.settings.update',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				moderator_user_id: {
					type: 'string',
				},
				moderator_user_login: {
					type: 'string',
				},
				moderator_user_name: {
					type: 'string',
				},
				bullying: {
					type: 'integer',
				},
				overall_level: {
					type: 'integer',
					nullable: true,
				},
				disability: {
					type: 'integer',
				},
				race_ethnicity_or_religion: {
					type: 'integer',
				},
				misogyny: {
					type: 'integer',
				},
				sexuality_sex_or_gender: {
					type: 'integer',
				},
				aggression: {
					type: 'integer',
				},
				sex_based_terms: {
					type: 'integer',
				},
				swearing: {
					type: 'integer',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/automod/#automod-settings-update',
	},
	automodTermsUpdateV1: {
		type: 'automod.terms.update',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				moderator_user_id: {
					type: 'string',
				},
				moderator_user_login: {
					type: 'string',
				},
				moderator_user_name: {
					type: 'string',
				},
				action: {
					type: 'string',
					enum: [
						'add_permitted',
						'remove_permitted',
						'add_blocked',
						'remove_blocked',
					],
				},
				from_automod: {
					type: 'boolean',
				},
				terms: {
					type: 'array',
					items: {
						type: 'string',
					},
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/automod/#automod-terms-update',
	},
	channelBanV1: {
		type: 'channel.ban',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				user_id: {
					type: 'string',
				},
				user_login: {
					type: 'string',
				},
				user_name: {
					type: 'string',
				},
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				moderator_user_id: {
					type: 'string',
				},
				moderator_user_login: {
					type: 'string',
				},
				moderator_user_name: {
					type: 'string',
				},
				reason: {
					type: 'string',
				},
				banned_at: {
					type: 'string',
				},
				ends_at: {
					type: 'string',
					nullable: true,
				},
				is_permanent: {
					type: 'boolean',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/channel-moderation/#channel-ban',
	},
	channelModerateV1: {
		type: 'channel.moderate',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				source_broadcaster_user_id: {
					type: 'string',
					nullable: true,
				},
				source_broadcaster_user_login: {
					type: 'string',
					nullable: true,
				},
				source_broadcaster_user_name: {
					type: 'string',
					nullable: true,
				},
				moderator_user_id: {
					type: 'string',
				},
				moderator_user_login: {
					type: 'string',
				},
				moderator_user_name: {
					type: 'string',
				},
				action: {
					type: 'string',
					enum: [
						'ban',
						'timeout',
						'unban',
						'untimeout',
						'clear',
						'emoteonly',
						'emoteonlyoff',
						'followers',
						'followersoff',
						'uniquechat',
						'uniquechatoff',
						'slow',
						'slowoff',
						'subscribers',
						'subscribersoff',
						'unraid',
						'delete',
						'unvip',
						'vip',
						'raid',
						'add_blocked_term',
						'add_permitted_term',
						'remove_blocked_term',
						'remove_permitted_term',
						'mod',
						'unmod',
						'approve_unban_request',
						'deny_unban_request',
						'shared_chat_ban',
						'shared_chat_timeout',
						'shared_chat_untimeout',
						'shared_chat_unban',
						'shared_chat_delete',
					],
				},
				followers: {
					type: 'object',
					nullable: true,
					properties: {
						follow_duration_minutes: {
							type: 'integer',
						},
					},
				},
				slow: {
					type: 'object',
					nullable: true,
					properties: {
						wait_time_seconds: {
							type: 'integer',
						},
					},
				},
				vip: {
					type: 'object',
					nullable: true,
					properties: {
						user_id: {
							type: 'string',
						},
						user_login: {
							type: 'string',
						},
						user_name: {
							type: 'string',
						},
					},
				},
				unvip: {
					type: 'object',
					nullable: true,
					properties: {
						user_id: {
							type: 'string',
						},
						user_login: {
							type: 'string',
						},
						user_name: {
							type: 'string',
						},
					},
				},
				mod: {
					type: 'object',
					nullable: true,
					properties: {
						user_id: {
							type: 'string',
						},
						user_login: {
							type: 'string',
						},
						user_name: {
							type: 'string',
						},
					},
				},
				unmod: {
					type: 'object',
					nullable: true,
					properties: {
						user_id: {
							type: 'string',
						},
						user_login: {
							type: 'string',
						},
						user_name: {
							type: 'string',
						},
					},
				},
				ban: {
					type: 'object',
					nullable: true,
					properties: {
						user_id: {
							type: 'string',
						},
						user_login: {
							type: 'string',
						},
						user_name: {
							type: 'string',
						},
						reason: {
							type: 'string',
							nullable: true,
						},
					},
				},
				unban: {
					type: 'object',
					nullable: true,
					properties: {
						user_id: {
							type: 'string',
						},
						user_login: {
							type: 'string',
						},
						user_name: {
							type: 'string',
						},
					},
				},
				timeout: {
					type: 'object',
					nullable: true,
					properties: {
						user_id: {
							type: 'string',
						},
						user_login: {
							type: 'string',
						},
						user_name: {
							type: 'string',
						},
						reason: {
							type: 'string',
							nullable: true,
						},
						expires_at: {
							type: 'string',
						},
					},
				},
				untimeout: {
					type: 'object',
					nullable: true,
					properties: {
						user_id: {
							type: 'string',
						},
						user_login: {
							type: 'string',
						},
						user_name: {
							type: 'string',
						},
					},
				},
				raid: {
					type: 'object',
					nullable: true,
					properties: {
						user_id: {
							type: 'string',
						},
						user_login: {
							type: 'string',
						},
						user_name: {
							type: 'string',
						},
						viewer_count: {
							type: 'integer',
						},
					},
				},
				unraid: {
					type: 'object',
					nullable: true,
					properties: {
						user_id: {
							type: 'string',
						},
						user_login: {
							type: 'string',
						},
						user_name: {
							type: 'string',
						},
					},
				},
				delete: {
					type: 'object',
					nullable: true,
					properties: {
						user_id: {
							type: 'string',
						},
						user_login: {
							type: 'string',
						},
						user_name: {
							type: 'string',
						},
						message_id: {
							type: 'string',
						},
						message_body: {
							type: 'string',
						},
					},
				},
				automod_terms: {
					type: 'object',
					nullable: true,
					properties: {
						action: {
							type: 'string',
						},
						list: {
							type: 'string',
						},
						terms: {
							type: 'array',
							items: {
								type: 'string',
							},
						},
						from_automod: {
							type: 'boolean',
						},
					},
				},
				unban_request: {
					type: 'object',
					nullable: true,
					properties: {
						is_approved: {
							type: 'boolean',
						},
						user_id: {
							type: 'string',
						},
						user_login: {
							type: 'string',
						},
						user_name: {
							type: 'string',
						},
						moderator_message: {
							type: 'string',
						},
					},
				},
				shared_chat_ban: {
					type: 'object',
					nullable: true,
				},
				shared_chat_unban: {
					type: 'object',
					nullable: true,
				},
				shared_chat_timeout: {
					type: 'object',
					nullable: true,
				},
				shared_chat_untimeout: {
					type: 'object',
					nullable: true,
				},
				shared_chat_delete: {
					type: 'object',
					nullable: true,
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/channel-moderation/#channel-moderate',
	},
	channelModerateV2: {
		type: 'channel.moderate',
		version: '2',
		fields: {
			type: 'object',
			properties: {
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				source_broadcaster_user_id: {
					type: 'string',
					nullable: true,
				},
				source_broadcaster_user_login: {
					type: 'string',
					nullable: true,
				},
				source_broadcaster_user_name: {
					type: 'string',
					nullable: true,
				},
				moderator_user_id: {
					type: 'string',
				},
				moderator_user_login: {
					type: 'string',
				},
				moderator_user_name: {
					type: 'string',
				},
				action: {
					type: 'string',
					enum: [
						'ban',
						'timeout',
						'unban',
						'untimeout',
						'clear',
						'emoteonly',
						'emoteonlyoff',
						'followers',
						'followersoff',
						'uniquechat',
						'uniquechatoff',
						'slow',
						'slowoff',
						'subscribers',
						'subscribersoff',
						'unraid',
						'delete',
						'unvip',
						'vip',
						'raid',
						'add_blocked_term',
						'add_permitted_term',
						'remove_blocked_term',
						'remove_permitted_term',
						'mod',
						'unmod',
						'approve_unban_request',
						'deny_unban_request',
						'warn',
						'shared_chat_ban',
						'shared_chat_timeout',
						'shared_chat_unban',
						'shared_chat_untimeout',
						'shared_chat_delete',
					],
				},
				followers: {
					type: 'object',
					nullable: true,
					properties: {
						follow_duration_minutes: {
							type: 'integer',
						},
					},
				},
				slow: {
					type: 'object',
					nullable: true,
					properties: {
						wait_time_seconds: {
							type: 'integer',
						},
					},
				},
				vip: {
					type: 'object',
					nullable: true,
					properties: {
						user_id: {
							type: 'string',
						},
						user_login: {
							type: 'string',
						},
						user_name: {
							type: 'string',
						},
					},
				},
				unvip: {
					type: 'object',
					nullable: true,
					properties: {
						user_id: {
							type: 'string',
						},
						user_login: {
							type: 'string',
						},
						user_name: {
							type: 'string',
						},
					},
				},
				mod: {
					type: 'object',
					nullable: true,
					properties: {
						user_id: {
							type: 'string',
						},
						user_login: {
							type: 'string',
						},
						user_name: {
							type: 'string',
						},
					},
				},
				unmod: {
					type: 'object',
					nullable: true,
					properties: {
						user_id: {
							type: 'string',
						},
						user_login: {
							type: 'string',
						},
						user_name: {
							type: 'string',
						},
					},
				},
				ban: {
					type: 'object',
					nullable: true,
					properties: {
						user_id: {
							type: 'string',
						},
						user_login: {
							type: 'string',
						},
						user_name: {
							type: 'string',
						},
						reason: {
							type: 'string',
							nullable: true,
						},
					},
				},
				unban: {
					type: 'object',
					nullable: true,
					properties: {
						user_id: {
							type: 'string',
						},
						user_login: {
							type: 'string',
						},
						user_name: {
							type: 'string',
						},
					},
				},
				timeout: {
					type: 'object',
					nullable: true,
					properties: {
						user_id: {
							type: 'string',
						},
						user_login: {
							type: 'string',
						},
						user_name: {
							type: 'string',
						},
						reason: {
							type: 'string',
							nullable: true,
						},
						expires_at: {
							type: 'string',
						},
					},
				},
				untimeout: {
					type: 'object',
					nullable: true,
					properties: {
						user_id: {
							type: 'string',
						},
						user_login: {
							type: 'string',
						},
						user_name: {
							type: 'string',
						},
					},
				},
				raid: {
					type: 'object',
					nullable: true,
					properties: {
						user_id: {
							type: 'string',
						},
						user_login: {
							type: 'string',
						},
						user_name: {
							type: 'string',
						},
						viewer_count: {
							type: 'integer',
						},
					},
				},
				unraid: {
					type: 'object',
					nullable: true,
					properties: {
						user_id: {
							type: 'string',
						},
						user_login: {
							type: 'string',
						},
						user_name: {
							type: 'string',
						},
					},
				},
				delete: {
					type: 'object',
					nullable: true,
					properties: {
						user_id: {
							type: 'string',
						},
						user_login: {
							type: 'string',
						},
						user_name: {
							type: 'string',
						},
						message_id: {
							type: 'string',
						},
						message_body: {
							type: 'string',
						},
					},
				},
				automod_terms: {
					type: 'object',
					nullable: true,
					properties: {
						action: {
							type: 'string',
						},
						list: {
							type: 'string',
						},
						terms: {
							type: 'array',
							items: {
								type: 'string',
							},
						},
						from_automod: {
							type: 'boolean',
						},
					},
				},
				unban_request: {
					type: 'object',
					nullable: true,
					properties: {
						is_approved: {
							type: 'boolean',
						},
						user_id: {
							type: 'string',
						},
						user_login: {
							type: 'string',
						},
						user_name: {
							type: 'string',
						},
						moderator_message: {
							type: 'string',
						},
					},
				},
				warn: {
					type: 'object',
					nullable: true,
					properties: {
						user_id: {
							type: 'string',
						},
						user_login: {
							type: 'string',
						},
						user_name: {
							type: 'string',
						},
						reason: {
							type: 'string',
							nullable: true,
						},
						chat_rules_cited: {
							type: 'array',
							items: {
								type: 'string',
							},
							nullable: true,
						},
					},
				},
				shared_chat_ban: {
					type: 'object',
					nullable: true,
				},
				shared_chat_unban: {
					type: 'object',
					nullable: true,
				},
				shared_chat_timeout: {
					type: 'object',
					nullable: true,
				},
				shared_chat_untimeout: {
					type: 'object',
					nullable: true,
				},
				shared_chat_delete: {
					type: 'object',
					nullable: true,
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/channel-moderation/#channel-moderate-v2',
	},
	channelModeratorAddV1: {
		type: 'channel.moderator.add',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				user_id: {
					type: 'string',
				},
				user_login: {
					type: 'string',
				},
				user_name: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/channel-moderation/#channel-moderator-add',
	},
	channelModeratorRemoveV1: {
		type: 'channel.moderator.remove',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				user_id: {
					type: 'string',
				},
				user_login: {
					type: 'string',
				},
				user_name: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/channel-moderation/#channel-moderator-remove',
	},
	channelShieldModeBeginV1: {
		type: 'channel.shield_mode.begin',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				moderator_user_id: {
					type: 'string',
				},
				moderator_user_login: {
					type: 'string',
				},
				moderator_user_name: {
					type: 'string',
				},
				started_at: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/channel-moderation/#channel-shield-mode-begin',
	},
	channelShieldModeEndV1: {
		type: 'channel.shield_mode.end',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				moderator_user_id: {
					type: 'string',
				},
				moderator_user_login: {
					type: 'string',
				},
				moderator_user_name: {
					type: 'string',
				},
				ended_at: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/channel-moderation/#channel-shield-mode-end',
	},
	channelSuspiciousUserMessageV1: {
		type: 'channel.suspicious_user.message',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				user_id: {
					type: 'string',
				},
				user_name: {
					type: 'string',
				},
				user_login: {
					type: 'string',
				},
				low_trust_status: {
					type: 'string',
				},
				shared_ban_channel_ids: {
					type: 'array',
					items: {
						type: 'string',
					},
					nullable: true,
				},
				types: {
					type: 'array',
					items: {
						type: 'string',
						enum: ['manually_added', 'ban_evader', 'banned_in_shared_channel'],
					},
				},
				ban_evasion_evaluation: {
					type: 'string',
				},
				message: {
					type: 'object',
					properties: {
						message_id: {
							type: 'string',
						},
						text: {
							type: 'string',
						},
						fragments: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									type: {
										type: 'string',
										enum: ['text', 'cheermote', 'emote'],
									},
									text: {
										type: 'string',
									},
									cheermote: {
										type: 'object',
										nullable: true,
										properties: {
											prefix: {
												type: 'string',
											},
											bits: {
												type: 'integer',
											},
											tier: {
												type: 'integer',
											},
										},
									},
									emote: {
										type: 'object',
										nullable: true,
										properties: {
											id: {
												type: 'string',
											},
											emote_set_id: {
												type: 'string',
											},
										},
									},
								},
							},
						},
					},
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/channel-moderation/#channel-suspicious-user-message',
	},
	channelSuspiciousUserUpdateV1: {
		type: 'channel.suspicious_user.update',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				moderator_user_id: {
					type: 'string',
				},
				moderator_user_name: {
					type: 'string',
				},
				moderator_user_login: {
					type: 'string',
				},
				user_id: {
					type: 'string',
				},
				user_name: {
					type: 'string',
				},
				user_login: {
					type: 'string',
				},
				low_trust_status: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/channel-moderation/#channel-suspicious-user-update',
	},
	channelUnbanV1: {
		type: 'channel.unban',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				user_id: {
					type: 'string',
				},
				user_login: {
					type: 'string',
				},
				user_name: {
					type: 'string',
				},
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				moderator_user_id: {
					type: 'string',
				},
				moderator_user_login: {
					type: 'string',
				},
				moderator_user_name: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/channel-moderation/#channel-unban',
	},
	channelUnbanRequestCreateV1: {
		type: 'channel.unban_request.create',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
				},
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				user_id: {
					type: 'string',
				},
				user_login: {
					type: 'string',
				},
				user_name: {
					type: 'string',
				},
				text: {
					type: 'string',
				},
				created_at: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/channel-moderation/#channel-unban-request-create',
	},
	channelUnbanRequestResolveV1: {
		type: 'channel.unban_request.resolve',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
				},
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				moderator_user_id: {
					type: 'string',
					nullable: true,
				},
				moderator_user_login: {
					type: 'string',
					nullable: true,
				},
				moderator_user_name: {
					type: 'string',
					nullable: true,
				},
				user_id: {
					type: 'string',
				},
				user_login: {
					type: 'string',
				},
				user_name: {
					type: 'string',
				},
				resolution_text: {
					type: 'string',
					nullable: true,
				},
				status: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/channel-moderation/#channel-unban-request-resolve',
	},
	channelWarningAcknowledgeV1: {
		type: 'channel.warning.acknowledge',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				user_id: {
					type: 'string',
				},
				user_login: {
					type: 'string',
				},
				user_name: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/channel-moderation/#channel-warning-acknowledge',
	},
	channelWarningSendV1: {
		type: 'channel.warning.send',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				moderator_user_id: {
					type: 'string',
				},
				moderator_user_login: {
					type: 'string',
				},
				moderator_user_name: {
					type: 'string',
				},
				user_id: {
					type: 'string',
				},
				user_login: {
					type: 'string',
				},
				user_name: {
					type: 'string',
				},
				reason: {
					type: 'string',
					nullable: true,
				},
				chat_rules_cited: {
					type: 'array',
					items: {
						type: 'string',
					},
					nullable: true,
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/channel-moderation/#channel-warning-send',
	},
	channelChannelPointsAutomaticRewardRedemptionAddV1: {
		type: 'channel.channel_points_automatic_reward_redemption.add',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				user_id: {
					type: 'string',
				},
				user_login: {
					type: 'string',
				},
				user_name: {
					type: 'string',
				},
				id: {
					type: 'string',
				},
				reward: {
					type: 'object',
					properties: {
						type: {
							type: 'string',
							enum: [
								'single_message_bypass_sub_mode',
								'send_highlighted_message',
								'random_sub_emote_unlock',
								'chosen_sub_emote_unlock',
								'chosen_modified_sub_emote_unlock',
							],
						},
						cost: {
							type: 'integer',
						},
						unlocked_emote: {
							type: 'object',
							nullable: true,
							properties: {
								id: {
									type: 'string',
								},
								name: {
									type: 'string',
								},
							},
						},
					},
				},
				message: {
					type: 'object',
					properties: {
						text: {
							type: 'string',
						},
						emotes: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									begin: {
										type: 'integer',
									},
									end: {
										type: 'integer',
									},
									id: {
										type: 'string',
									},
								},
							},
							nullable: true,
						},
					},
				},
				user_input: {
					type: 'string',
					nullable: true,
				},
				redeemed_at: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/channel-points/#channel-channel-points-automatic-reward-redemption-add',
	},
	channelChannelPointsAutomaticRewardRedemptionAddV2: {
		type: 'channel.channel_points_automatic_reward_redemption.add',
		version: '2',
		fields: {
			type: 'object',
			properties: {
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				user_id: {
					type: 'string',
				},
				user_login: {
					type: 'string',
				},
				user_name: {
					type: 'string',
				},
				id: {
					type: 'string',
				},
				reward: {
					type: 'object',
					properties: {
						type: {
							type: 'string',
							enum: [
								'single_message_bypass_sub_mode',
								'send_highlighted_message',
								'random_sub_emote_unlock',
								'chosen_sub_emote_unlock',
								'chosen_modified_sub_emote_unlock',
							],
						},
						channel_points: {
							type: 'integer',
						},
						emote: {
							type: 'object',
							nullable: true,
							properties: {
								id: {
									type: 'string',
								},
								name: {
									type: 'string',
								},
							},
						},
					},
				},
				message: {
					type: 'object',
					nullable: true,
					properties: {
						text: {
							type: 'string',
						},
						fragments: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									text: {
										type: 'string',
									},
									type: {
										type: 'string',
										enum: ['text', 'emote'],
									},
									emote: {
										type: 'object',
										nullable: true,
										properties: {
											id: {
												type: 'string',
											},
										},
									},
								},
							},
						},
					},
				},
				redeemed_at: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/channel-points/#channel-channel-points-automatic-reward-redemption-add-v2',
	},
	channelChannelPointsCustomRewardRedemptionAddV1: {
		type: 'channel.channel_points_custom_reward_redemption.add',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
				},
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				user_id: {
					type: 'string',
				},
				user_login: {
					type: 'string',
				},
				user_name: {
					type: 'string',
				},
				user_input: {
					type: 'string',
				},
				status: {
					type: 'string',
				},
				redeemed_at: {
					type: 'string',
				},
				reward: {
					type: 'object',
					properties: {
						id: {
							type: 'string',
						},
						title: {
							type: 'string',
						},
						cost: {
							type: 'integer',
						},
						prompt: {
							type: 'string',
						},
					},
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/channel-points/#channel-channel-points-custom-reward-redemption-add',
	},
	channelChannelPointsCustomRewardRedemptionUpdateV1: {
		type: 'channel.channel_points_custom_reward_redemption.update',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
				},
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				user_id: {
					type: 'string',
				},
				user_login: {
					type: 'string',
				},
				user_name: {
					type: 'string',
				},
				user_input: {
					type: 'string',
				},
				status: {
					type: 'string',
				},
				reward: {
					type: 'object',
					properties: {
						id: {
							type: 'string',
						},
						title: {
							type: 'string',
						},
						cost: {
							type: 'integer',
						},
						prompt: {
							type: 'string',
						},
					},
				},
				redeemed_at: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/channel-points/#channel-channel-points-custom-reward-redemption-update',
	},
	channelChannelPointsCustomRewardAddV1: {
		type: 'channel.channel_points_custom_reward.add',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
				},
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				is_enabled: {
					type: 'boolean',
				},
				is_paused: {
					type: 'boolean',
				},
				is_in_stock: {
					type: 'boolean',
				},
				title: {
					type: 'string',
				},
				cost: {
					type: 'integer',
				},
				prompt: {
					type: 'string',
				},
				is_user_input_required: {
					type: 'boolean',
				},
				should_redemptions_skip_request_queue: {
					type: 'boolean',
				},
				max_per_stream: {
					type: 'object',
					properties: {
						is_enabled: {
							type: 'boolean',
						},
						value: {
							type: 'integer',
						},
					},
				},
				max_per_user_per_stream: {
					type: 'object',
					properties: {
						is_enabled: {
							type: 'boolean',
						},
						value: {
							type: 'integer',
						},
					},
				},
				background_color: {
					type: 'string',
				},
				image: {
					type: 'object',
					nullable: true,
					properties: {
						url_1x: {
							type: 'string',
						},
						url_2x: {
							type: 'string',
						},
						url_4x: {
							type: 'string',
						},
					},
				},
				default_image: {
					type: 'object',
					properties: {
						url_1x: {
							type: 'string',
						},
						url_2x: {
							type: 'string',
						},
						url_4x: {
							type: 'string',
						},
					},
				},
				global_cooldown: {
					type: 'object',
					properties: {
						is_enabled: {
							type: 'boolean',
						},
						seconds: {
							type: 'integer',
						},
					},
				},
				cooldown_expires_at: {
					type: 'string',
					nullable: true,
				},
				redemptions_redeemed_current_stream: {
					type: 'integer',
					nullable: true,
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/channel-points/#channel-channel-points-custom-reward-add',
	},
	channelChannelPointsCustomRewardRemoveV1: {
		type: 'channel.channel_points_custom_reward.remove',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
				},
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				is_enabled: {
					type: 'boolean',
				},
				is_paused: {
					type: 'boolean',
				},
				is_in_stock: {
					type: 'boolean',
				},
				title: {
					type: 'string',
				},
				cost: {
					type: 'integer',
				},
				prompt: {
					type: 'string',
				},
				is_user_input_required: {
					type: 'boolean',
				},
				should_redemptions_skip_request_queue: {
					type: 'boolean',
				},
				max_per_stream: {
					type: 'object',
					properties: {
						is_enabled: {
							type: 'boolean',
						},
						value: {
							type: 'integer',
						},
					},
				},
				max_per_user_per_stream: {
					type: 'object',
					properties: {
						is_enabled: {
							type: 'boolean',
						},
						value: {
							type: 'integer',
						},
					},
				},
				background_color: {
					type: 'string',
				},
				image: {
					type: 'object',
					nullable: true,
					properties: {
						url_1x: {
							type: 'string',
						},
						url_2x: {
							type: 'string',
						},
						url_4x: {
							type: 'string',
						},
					},
				},
				default_image: {
					type: 'object',
					properties: {
						url_1x: {
							type: 'string',
						},
						url_2x: {
							type: 'string',
						},
						url_4x: {
							type: 'string',
						},
					},
				},
				global_cooldown: {
					type: 'object',
					properties: {
						is_enabled: {
							type: 'boolean',
						},
						seconds: {
							type: 'integer',
						},
					},
				},
				cooldown_expires_at: {
					type: 'string',
					nullable: true,
				},
				redemptions_redeemed_current_stream: {
					type: 'integer',
					nullable: true,
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/channel-points/#channel-channel-points-custom-reward-remove',
	},
	channelChannelPointsCustomRewardUpdateV1: {
		type: 'channel.channel_points_custom_reward.update',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
				},
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				is_enabled: {
					type: 'boolean',
				},
				is_paused: {
					type: 'boolean',
				},
				is_in_stock: {
					type: 'boolean',
				},
				title: {
					type: 'string',
				},
				cost: {
					type: 'integer',
				},
				prompt: {
					type: 'string',
				},
				is_user_input_required: {
					type: 'boolean',
				},
				should_redemptions_skip_request_queue: {
					type: 'boolean',
				},
				max_per_stream: {
					type: 'object',
					properties: {
						is_enabled: {
							type: 'boolean',
						},
						value: {
							type: 'integer',
						},
					},
				},
				max_per_user_per_stream: {
					type: 'object',
					properties: {
						is_enabled: {
							type: 'boolean',
						},
						value: {
							type: 'integer',
						},
					},
				},
				background_color: {
					type: 'string',
				},
				image: {
					type: 'object',
					nullable: true,
					properties: {
						url_1x: {
							type: 'string',
						},
						url_2x: {
							type: 'string',
						},
						url_4x: {
							type: 'string',
						},
					},
				},
				default_image: {
					type: 'object',
					properties: {
						url_1x: {
							type: 'string',
						},
						url_2x: {
							type: 'string',
						},
						url_4x: {
							type: 'string',
						},
					},
				},
				global_cooldown: {
					type: 'object',
					properties: {
						is_enabled: {
							type: 'boolean',
						},
						seconds: {
							type: 'integer',
						},
					},
				},
				cooldown_expires_at: {
					type: 'string',
					nullable: true,
				},
				redemptions_redeemed_current_stream: {
					type: 'integer',
					nullable: true,
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/channel-points/#channel-channel-points-custom-reward-update',
	},
	channelAdBreakBeginV1: {
		type: 'channel.ad_break.begin',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				duration_seconds: {
					type: 'integer',
				},
				started_at: {
					type: 'string',
				},
				is_automatic: {
					type: 'boolean',
				},
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				requester_user_id: {
					type: 'string',
				},
				requester_user_login: {
					type: 'string',
				},
				requester_user_name: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/channel/#channel-ad-break-begin',
	},
	channelBitsUseV1: {
		type: 'channel.bits.use',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				user_id: {
					type: 'string',
				},
				user_login: {
					type: 'string',
				},
				user_name: {
					type: 'string',
				},
				bits: {
					type: 'integer',
				},
				type: {
					type: 'string',
					enum: ['cheer', 'power_up', 'custom_power_up'],
				},
				message: {
					type: 'object',
					properties: {
						text: {
							type: 'string',
						},
						fragments: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									text: {
										type: 'string',
									},
									type: {
										type: 'string',
										enum: ['text', 'cheermote', 'emote'],
									},
									emote: {
										type: 'object',
										nullable: true,
										properties: {
											id: {
												type: 'string',
											},
											emote_set_id: {
												type: 'string',
											},
											owner_id: {
												type: 'string',
											},
											format: {
												type: 'array',
												items: {
													type: 'string',
												},
											},
										},
									},
									cheermote: {
										type: 'object',
										nullable: true,
										properties: {
											prefix: {
												type: 'string',
											},
											bits: {
												type: 'integer',
											},
											tier: {
												type: 'integer',
											},
										},
									},
								},
							},
						},
					},
				},
				power_up: {
					type: 'object',
					nullable: true,
					properties: {
						type: {
							type: 'string',
							enum: ['message_effect', 'celebration', 'gigantify_an_emote'],
						},
						emote: {
							type: 'object',
							nullable: true,
							properties: {
								id: {
									type: 'string',
								},
								name: {
									type: 'string',
								},
							},
						},
						message_effect_id: {
							type: 'string',
							nullable: true,
						},
					},
				},
				custom_power_up: {
					type: 'object',
					nullable: true,
					properties: {
						title: {
							type: 'string',
						},
						reward_id: {
							type: 'string',
						},
					},
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/channel/#channel-bits-use',
	},
	channelCheerV1: {
		type: 'channel.cheer',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				is_anonymous: {
					type: 'boolean',
				},
				user_id: {
					type: 'string',
					nullable: true,
				},
				user_login: {
					type: 'string',
					nullable: true,
				},
				user_name: {
					type: 'string',
					nullable: true,
				},
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				message: {
					type: 'string',
				},
				bits: {
					type: 'integer',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/channel/#channel-cheer',
	},
	channelCustomPowerUpRedemptionAddV1: {
		type: 'channel.custom_power_up_redemption.add',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
				},
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				user_id: {
					type: 'string',
				},
				user_login: {
					type: 'string',
				},
				user_name: {
					type: 'string',
				},
				user_input: {
					type: 'string',
				},
				status: {
					type: 'string',
				},
				custom_power_up: {
					type: 'object',
					properties: {
						id: {
							type: 'string',
						},
						title: {
							type: 'string',
						},
						bits: {
							type: 'integer',
						},
						prompt: {
							type: 'string',
						},
					},
				},
				redeemed_at: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/channel/#channel-custom-power-up-redemption-add',
	},
	channelFollowV2: {
		type: 'channel.follow',
		version: '2',
		fields: {
			type: 'object',
			properties: {
				user_id: {
					type: 'string',
				},
				user_login: {
					type: 'string',
				},
				user_name: {
					type: 'string',
				},
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				followed_at: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/channel/#channel-follow',
	},
	channelRaidV1: {
		type: 'channel.raid',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				from_broadcaster_user_id: {
					type: 'string',
				},
				from_broadcaster_user_login: {
					type: 'string',
				},
				from_broadcaster_user_name: {
					type: 'string',
				},
				to_broadcaster_user_id: {
					type: 'string',
				},
				to_broadcaster_user_login: {
					type: 'string',
				},
				to_broadcaster_user_name: {
					type: 'string',
				},
				viewers: {
					type: 'integer',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/channel/#channel-raid',
	},
	channelShoutoutCreateV1: {
		type: 'channel.shoutout.create',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				to_broadcaster_user_id: {
					type: 'string',
				},
				to_broadcaster_user_login: {
					type: 'string',
				},
				to_broadcaster_user_name: {
					type: 'string',
				},
				moderator_user_id: {
					type: 'string',
				},
				moderator_user_login: {
					type: 'string',
				},
				moderator_user_name: {
					type: 'string',
				},
				viewer_count: {
					type: 'integer',
				},
				started_at: {
					type: 'string',
				},
				cooldown_ends_at: {
					type: 'string',
				},
				target_cooldown_ends_at: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/channel/#channel-shoutout-create',
	},
	channelShoutoutReceiveV1: {
		type: 'channel.shoutout.receive',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				from_broadcaster_user_id: {
					type: 'string',
				},
				from_broadcaster_user_login: {
					type: 'string',
				},
				from_broadcaster_user_name: {
					type: 'string',
				},
				viewer_count: {
					type: 'integer',
				},
				started_at: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/channel/#channel-shoutout-receive',
	},
	channelSubscribeV1: {
		type: 'channel.subscribe',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				user_id: {
					type: 'string',
				},
				user_login: {
					type: 'string',
				},
				user_name: {
					type: 'string',
				},
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				tier: {
					type: 'string',
				},
				is_gift: {
					type: 'boolean',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/channel/#channel-subscribe',
	},
	channelSubscriptionEndV1: {
		type: 'channel.subscription.end',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				user_id: {
					type: 'string',
				},
				user_login: {
					type: 'string',
				},
				user_name: {
					type: 'string',
				},
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				tier: {
					type: 'string',
				},
				is_gift: {
					type: 'boolean',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/channel/#channel-subscription-end',
	},
	channelSubscriptionGiftV1: {
		type: 'channel.subscription.gift',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				user_id: {
					type: 'string',
					nullable: true,
				},
				user_login: {
					type: 'string',
					nullable: true,
				},
				user_name: {
					type: 'string',
					nullable: true,
				},
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				total: {
					type: 'integer',
				},
				tier: {
					type: 'string',
				},
				cumulative_total: {
					type: 'integer',
					nullable: true,
				},
				is_anonymous: {
					type: 'boolean',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/channel/#channel-subscription-gift',
	},
	channelSubscriptionMessageV1: {
		type: 'channel.subscription.message',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				user_id: {
					type: 'string',
				},
				user_login: {
					type: 'string',
				},
				user_name: {
					type: 'string',
				},
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				tier: {
					type: 'string',
				},
				message: {
					type: 'object',
					properties: {
						text: {
							type: 'string',
						},
						emotes: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									begin: {
										type: 'integer',
									},
									end: {
										type: 'integer',
									},
									id: {
										type: 'string',
									},
								},
							},
							nullable: true,
						},
					},
				},
				cumulative_months: {
					type: 'integer',
				},
				streak_months: {
					type: 'integer',
					nullable: true,
				},
				duration_months: {
					type: 'integer',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/channel/#channel-subscription-message',
	},
	channelUpdateV2: {
		type: 'channel.update',
		version: '2',
		fields: {
			type: 'object',
			properties: {
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				title: {
					type: 'string',
				},
				language: {
					type: 'string',
				},
				category_id: {
					type: 'string',
				},
				category_name: {
					type: 'string',
				},
				content_classification_labels: {
					type: 'array',
					items: {
						type: 'string',
					},
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/channel/#channel-update',
	},
	channelVipAddV1: {
		type: 'channel.vip.add',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				user_id: {
					type: 'string',
				},
				user_login: {
					type: 'string',
				},
				user_name: {
					type: 'string',
				},
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/channel/#channel-vip-add',
	},
	channelVipRemoveV1: {
		type: 'channel.vip.remove',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				user_id: {
					type: 'string',
				},
				user_login: {
					type: 'string',
				},
				user_name: {
					type: 'string',
				},
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/channel/#channel-vip-remove',
	},
	channelCharityCampaignDonateV1: {
		type: 'channel.charity_campaign.donate',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
				},
				campaign_id: {
					type: 'string',
				},
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				user_id: {
					type: 'string',
				},
				user_login: {
					type: 'string',
				},
				user_name: {
					type: 'string',
				},
				charity_name: {
					type: 'string',
				},
				charity_description: {
					type: 'string',
				},
				charity_logo: {
					type: 'string',
				},
				charity_website: {
					type: 'string',
				},
				amount: {
					type: 'object',
					properties: {
						value: {
							type: 'integer',
						},
						decimal_places: {
							type: 'integer',
						},
						currency: {
							type: 'string',
						},
					},
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/charity/#channel-charity-campaign-donate',
	},
	channelCharityCampaignProgressV1: {
		type: 'channel.charity_campaign.progress',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
				},
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				charity_name: {
					type: 'string',
				},
				charity_description: {
					type: 'string',
				},
				charity_logo: {
					type: 'string',
				},
				charity_website: {
					type: 'string',
				},
				current_amount: {
					type: 'object',
					properties: {
						value: {
							type: 'integer',
						},
						decimal_places: {
							type: 'integer',
						},
						currency: {
							type: 'string',
						},
					},
				},
				target_amount: {
					type: 'object',
					properties: {
						value: {
							type: 'integer',
						},
						decimal_places: {
							type: 'integer',
						},
						currency: {
							type: 'string',
						},
					},
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/charity/#channel-charity-campaign-progress',
	},
	channelCharityCampaignStartV1: {
		type: 'channel.charity_campaign.start',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
				},
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				charity_name: {
					type: 'string',
				},
				charity_description: {
					type: 'string',
				},
				charity_logo: {
					type: 'string',
				},
				charity_website: {
					type: 'string',
				},
				current_amount: {
					type: 'object',
					properties: {
						value: {
							type: 'integer',
						},
						decimal_places: {
							type: 'integer',
						},
						currency: {
							type: 'string',
						},
					},
				},
				target_amount: {
					type: 'object',
					properties: {
						value: {
							type: 'integer',
						},
						decimal_places: {
							type: 'integer',
						},
						currency: {
							type: 'string',
						},
					},
				},
				started_at: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/charity/#channel-charity-campaign-start',
	},
	channelCharityCampaignStopV1: {
		type: 'channel.charity_campaign.stop',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
				},
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				charity_name: {
					type: 'string',
				},
				charity_description: {
					type: 'string',
				},
				charity_logo: {
					type: 'string',
				},
				charity_website: {
					type: 'string',
				},
				current_amount: {
					type: 'object',
					properties: {
						value: {
							type: 'integer',
						},
						decimal_places: {
							type: 'integer',
						},
						currency: {
							type: 'string',
						},
					},
				},
				target_amount: {
					type: 'object',
					properties: {
						value: {
							type: 'integer',
						},
						decimal_places: {
							type: 'integer',
						},
						currency: {
							type: 'string',
						},
					},
				},
				stopped_at: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/charity/#channel-charity-campaign-stop',
	},
	channelChatSettingsUpdateV1: {
		type: 'channel.chat_settings.update',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				emote_mode: {
					type: 'boolean',
				},
				follower_mode: {
					type: 'boolean',
				},
				follower_mode_duration_minutes: {
					type: 'integer',
					nullable: true,
				},
				slow_mode: {
					type: 'boolean',
				},
				slow_mode_wait_time_seconds: {
					type: 'integer',
					nullable: true,
				},
				subscriber_mode: {
					type: 'boolean',
				},
				unique_chat_mode: {
					type: 'boolean',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/chat/#channel-chat-settings-update',
	},
	channelChatClearV1: {
		type: 'channel.chat.clear',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/chat/#channel-chat-clear',
	},
	channelChatClearUserMessagesV1: {
		type: 'channel.chat.clear_user_messages',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				target_user_id: {
					type: 'string',
				},
				target_user_name: {
					type: 'string',
				},
				target_user_login: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/chat/#channel-chat-clear-user-messages',
	},
	channelChatMessageV1: {
		type: 'channel.chat.message',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				chatter_user_id: {
					type: 'string',
				},
				chatter_user_name: {
					type: 'string',
				},
				chatter_user_login: {
					type: 'string',
				},
				message_id: {
					type: 'string',
				},
				message: {
					type: 'object',
					properties: {
						text: {
							type: 'string',
						},
						fragments: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									type: {
										type: 'string',
										enum: ['text', 'cheermote', 'emote', 'mention', 'gif'],
									},
									text: {
										type: 'string',
									},
									cheermote: {
										type: 'object',
										nullable: true,
										properties: {
											prefix: {
												type: 'string',
											},
											bits: {
												type: 'integer',
											},
											tier: {
												type: 'integer',
											},
										},
									},
									emote: {
										type: 'object',
										nullable: true,
										properties: {
											id: {
												type: 'string',
											},
											emote_set_id: {
												type: 'string',
											},
											owner_id: {
												type: 'string',
											},
											format: {
												type: 'array',
												items: {
													type: 'string',
												},
											},
										},
									},
									mention: {
										type: 'object',
										nullable: true,
										properties: {
											user_id: {
												type: 'string',
											},
											user_name: {
												type: 'string',
											},
											user_login: {
												type: 'string',
											},
										},
									},
									gif: {
										type: 'object',
										nullable: true,
										properties: {
											id: {
												type: 'string',
											},
											url: {
												type: 'string',
											},
										},
									},
								},
							},
						},
					},
				},
				message_type: {
					type: 'string',
					enum: [
						'text',
						'channel_points_highlighted',
						'channel_points_sub_only',
						'power_ups_message_effect',
						'power_ups_gigantified_emote',
					],
				},
				badges: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							set_id: {
								type: 'string',
							},
							id: {
								type: 'string',
							},
							info: {
								type: 'string',
							},
						},
					},
				},
				cheer: {
					type: 'object',
					nullable: true,
					properties: {
						bits: {
							type: 'integer',
						},
					},
				},
				color: {
					type: 'string',
				},
				reply: {
					type: 'object',
					nullable: true,
					properties: {
						parent_message_id: {
							type: 'string',
						},
						parent_message_body: {
							type: 'string',
						},
						parent_user_id: {
							type: 'string',
						},
						parent_user_name: {
							type: 'string',
						},
						parent_user_login: {
							type: 'string',
						},
						thread_message_id: {
							type: 'string',
						},
						thread_user_id: {
							type: 'string',
						},
						thread_user_name: {
							type: 'string',
						},
						thread_user_login: {
							type: 'string',
						},
					},
				},
				channel_points_custom_reward_id: {
					type: 'string',
					nullable: true,
				},
				channel_points_animation_id: {
					type: 'string',
					nullable: true,
				},
				source_broadcaster_user_id: {
					type: 'string',
					nullable: true,
				},
				source_broadcaster_user_name: {
					type: 'string',
					nullable: true,
				},
				source_broadcaster_user_login: {
					type: 'string',
					nullable: true,
				},
				source_message_id: {
					type: 'string',
					nullable: true,
				},
				source_badges: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							set_id: {
								type: 'string',
							},
							id: {
								type: 'string',
							},
							info: {
								type: 'string',
							},
						},
					},
					nullable: true,
				},
				is_source_only: {
					type: 'boolean',
					nullable: true,
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/chat/#channel-chat-message',
	},
	channelChatMessageDeleteV1: {
		type: 'channel.chat.message_delete',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				target_user_id: {
					type: 'string',
				},
				target_user_name: {
					type: 'string',
				},
				target_user_login: {
					type: 'string',
				},
				message_id: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/chat/#channel-chat-message-delete',
	},
	channelChatNotificationV1: {
		type: 'channel.chat.notification',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				chatter_user_id: {
					type: 'string',
					nullable: true,
				},
				chatter_user_name: {
					type: 'string',
					nullable: true,
				},
				chatter_user_login: {
					type: 'string',
					nullable: true,
				},
				chatter_is_anonymous: {
					type: 'boolean',
				},
				color: {
					type: 'string',
				},
				badges: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							set_id: {
								type: 'string',
							},
							id: {
								type: 'string',
							},
							info: {
								type: 'string',
							},
						},
					},
				},
				system_message: {
					type: 'string',
				},
				message_id: {
					type: 'string',
				},
				message: {
					type: 'object',
					properties: {
						text: {
							type: 'string',
						},
						fragments: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									type: {
										type: 'string',
										enum: ['text', 'emote', 'mention'],
									},
									text: {
										type: 'string',
									},
									cheermote: {
										type: 'object',
										nullable: true,
									},
									emote: {
										type: 'object',
										nullable: true,
										properties: {
											id: {
												type: 'string',
											},
											emote_set_id: {
												type: 'string',
											},
											owner_id: {
												type: 'string',
											},
											format: {
												type: 'array',
												items: {
													type: 'string',
												},
											},
										},
									},
									mention: {
										type: 'object',
										nullable: true,
										properties: {
											user_id: {
												type: 'string',
											},
											user_name: {
												type: 'string',
											},
											user_login: {
												type: 'string',
											},
										},
									},
								},
							},
						},
					},
				},
				notice_type: {
					type: 'string',
					enum: [
						'sub',
						'resub',
						'sub_gift',
						'community_sub_gift',
						'gift_paid_upgrade',
						'prime_paid_upgrade',
						'raid',
						'unraid',
						'pay_it_forward',
						'announcement',
						'bits_badge_tier',
						'charity_donation',
						'watch_streak',
						'modiversary',
						'gifted_drops_summary',
						'shared_chat_sub',
						'shared_chat_resub',
						'shared_chat_sub_gift',
						'shared_chat_community_sub_gift',
						'shared_chat_gift_paid_upgrade',
						'shared_chat_prime_paid_upgrade',
						'shared_chat_raid',
						'shared_chat_pay_it_forward',
						'shared_chat_announcement',
						'shared_chat_modiversary',
						'shared_chat_gifted_drops_summary',
					],
				},
				sub: {
					type: 'object',
					nullable: true,
					properties: {
						sub_tier: {
							type: 'string',
						},
						is_prime: {
							type: 'boolean',
						},
						duration_months: {
							type: 'integer',
						},
					},
				},
				resub: {
					type: 'object',
					nullable: true,
					properties: {
						cumulative_months: {
							type: 'integer',
						},
						duration_months: {
							type: 'integer',
						},
						streak_months: {
							type: 'integer',
							nullable: true,
						},
						sub_tier: {
							type: 'string',
						},
						is_prime: {
							type: 'boolean',
						},
						is_gift: {
							type: 'boolean',
						},
						gifter_is_anonymous: {
							type: 'boolean',
							nullable: true,
						},
						gifter_user_id: {
							type: 'string',
							nullable: true,
						},
						gifter_user_name: {
							type: 'string',
							nullable: true,
						},
						gifter_user_login: {
							type: 'string',
							nullable: true,
						},
					},
				},
				sub_gift: {
					type: 'object',
					nullable: true,
					properties: {
						duration_months: {
							type: 'integer',
						},
						cumulative_total: {
							type: 'integer',
							nullable: true,
						},
						recipient_user_id: {
							type: 'string',
						},
						recipient_user_name: {
							type: 'string',
						},
						recipient_user_login: {
							type: 'string',
						},
						sub_tier: {
							type: 'string',
						},
						community_gift_id: {
							type: 'string',
							nullable: true,
						},
					},
				},
				community_sub_gift: {
					type: 'object',
					nullable: true,
					properties: {
						id: {
							type: 'string',
						},
						total: {
							type: 'integer',
						},
						sub_tier: {
							type: 'string',
						},
						cumulative_total: {
							type: 'integer',
							nullable: true,
						},
					},
				},
				gift_paid_upgrade: {
					type: 'object',
					nullable: true,
					properties: {
						gifter_is_anonymous: {
							type: 'boolean',
						},
						gifter_user_id: {
							type: 'string',
							nullable: true,
						},
						gifter_user_name: {
							type: 'string',
							nullable: true,
						},
						gifter_user_login: {
							type: 'string',
							nullable: true,
						},
					},
				},
				prime_paid_upgrade: {
					type: 'object',
					nullable: true,
					properties: {
						sub_tier: {
							type: 'string',
						},
					},
				},
				pay_it_forward: {
					type: 'object',
					nullable: true,
					properties: {
						recipient_user_id: {
							type: 'string',
							nullable: true,
						},
						recipient_user_name: {
							type: 'string',
							nullable: true,
						},
						recipient_user_login: {
							type: 'string',
							nullable: true,
						},
						gifter_is_anonymous: {
							type: 'boolean',
						},
						gifter_user_id: {
							type: 'string',
							nullable: true,
						},
						gifter_user_name: {
							type: 'string',
							nullable: true,
						},
						gifter_user_login: {
							type: 'string',
							nullable: true,
						},
					},
				},
				raid: {
					type: 'object',
					nullable: true,
					properties: {
						user_id: {
							type: 'string',
						},
						user_name: {
							type: 'string',
						},
						user_login: {
							type: 'string',
						},
						viewer_count: {
							type: 'integer',
						},
						profile_image_url: {
							type: 'string',
						},
					},
				},
				unraid: {
					type: 'object',
					nullable: true,
				},
				announcement: {
					type: 'object',
					nullable: true,
					properties: {
						color: {
							type: 'string',
							enum: ['BLUE', 'GREEN', 'ORANGE', 'PURPLE'],
						},
					},
				},
				bits_badge_tier: {
					type: 'object',
					nullable: true,
					properties: {
						tier: {
							type: 'integer',
						},
					},
				},
				charity_donation: {
					type: 'object',
					nullable: true,
					properties: {
						charity_name: {
							type: 'string',
						},
						amount: {
							type: 'object',
							properties: {
								value: {
									type: 'integer',
								},
								decimal_places: {
									type: 'integer',
								},
								currency: {
									type: 'string',
								},
							},
						},
					},
				},
				watch_streak: {
					type: 'object',
					nullable: true,
					properties: {
						streak_count: {
							type: 'integer',
						},
						channel_points_awarded: {
							type: 'integer',
						},
					},
				},
				modiversary: {
					type: 'object',
					nullable: true,
					properties: {
						months: {
							type: 'integer',
						},
					},
				},
				gifted_drops_summary: {
					type: 'object',
					nullable: true,
					properties: {
						recipient_count: {
							type: 'integer',
						},
					},
				},
				source_broadcaster_user_id: {
					type: 'string',
					nullable: true,
				},
				source_broadcaster_user_name: {
					type: 'string',
					nullable: true,
				},
				source_broadcaster_user_login: {
					type: 'string',
					nullable: true,
				},
				source_message_id: {
					type: 'string',
					nullable: true,
				},
				source_badges: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							set_id: {
								type: 'string',
							},
							id: {
								type: 'string',
							},
							info: {
								type: 'string',
							},
						},
					},
					nullable: true,
				},
				is_source_only: {
					type: 'boolean',
					nullable: true,
				},
				shared_chat_sub: {
					type: 'object',
					nullable: true,
				},
				shared_chat_resub: {
					type: 'object',
					nullable: true,
				},
				shared_chat_sub_gift: {
					type: 'object',
					nullable: true,
				},
				shared_chat_community_sub_gift: {
					type: 'object',
					nullable: true,
				},
				shared_chat_gift_paid_upgrade: {
					type: 'object',
					nullable: true,
				},
				shared_chat_prime_paid_upgrade: {
					type: 'object',
					nullable: true,
				},
				shared_chat_pay_it_forward: {
					type: 'object',
					nullable: true,
				},
				shared_chat_raid: {
					type: 'object',
					nullable: true,
				},
				shared_chat_announcement: {
					type: 'object',
					nullable: true,
				},
				shared_chat_modiversary: {
					type: 'object',
					nullable: true,
				},
				shared_chat_gifted_drops_summary: {
					type: 'object',
					nullable: true,
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/chat/#channel-chat-notification',
	},
	channelChatUserMessageHoldV1: {
		type: 'channel.chat.user_message_hold',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				user_id: {
					type: 'string',
				},
				user_login: {
					type: 'string',
				},
				user_name: {
					type: 'string',
				},
				message_id: {
					type: 'string',
				},
				message: {
					type: 'object',
					properties: {
						text: {
							type: 'string',
						},
						fragments: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									type: {
										type: 'string',
										enum: ['text', 'cheermote', 'emote', 'gif'],
									},
									text: {
										type: 'string',
									},
									emote: {
										type: 'object',
										nullable: true,
										properties: {
											id: {
												type: 'string',
											},
											emote_set_id: {
												type: 'string',
											},
										},
									},
									cheermote: {
										type: 'object',
										nullable: true,
										properties: {
											prefix: {
												type: 'string',
											},
											bits: {
												type: 'integer',
											},
											tier: {
												type: 'integer',
											},
										},
									},
								},
							},
						},
					},
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/chat/#channel-chat-user-message-hold',
	},
	channelChatUserMessageUpdateV1: {
		type: 'channel.chat.user_message_update',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				user_id: {
					type: 'string',
				},
				user_login: {
					type: 'string',
				},
				user_name: {
					type: 'string',
				},
				status: {
					type: 'string',
					enum: ['approved', 'denied', 'invalid'],
				},
				message_id: {
					type: 'string',
				},
				message: {
					type: 'object',
					properties: {
						text: {
							type: 'string',
						},
						fragments: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									type: {
										type: 'string',
										enum: ['text', 'cheermote', 'emote', 'gif'],
									},
									text: {
										type: 'string',
									},
									emote: {
										type: 'object',
										nullable: true,
										properties: {
											id: {
												type: 'string',
											},
											emote_set_id: {
												type: 'string',
											},
										},
									},
									cheermote: {
										type: 'object',
										nullable: true,
										properties: {
											prefix: {
												type: 'string',
											},
											bits: {
												type: 'integer',
											},
											tier: {
												type: 'integer',
											},
										},
									},
								},
							},
						},
					},
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/chat/#channel-chat-user-message-update',
	},
	channelSharedChatBeginV1: {
		type: 'channel.shared_chat.begin',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				session_id: {
					type: 'string',
				},
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				host_broadcaster_user_id: {
					type: 'string',
				},
				host_broadcaster_user_name: {
					type: 'string',
				},
				host_broadcaster_user_login: {
					type: 'string',
				},
				participants: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							broadcaster_user_id: {
								type: 'string',
							},
							broadcaster_user_name: {
								type: 'string',
							},
							broadcaster_user_login: {
								type: 'string',
							},
						},
					},
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/chat/#channel-shared-chat-begin',
	},
	channelSharedChatEndV1: {
		type: 'channel.shared_chat.end',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				session_id: {
					type: 'string',
				},
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				host_broadcaster_user_id: {
					type: 'string',
				},
				host_broadcaster_user_name: {
					type: 'string',
				},
				host_broadcaster_user_login: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/chat/#channel-shared-chat-end',
	},
	channelSharedChatUpdateV1: {
		type: 'channel.shared_chat.update',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				session_id: {
					type: 'string',
				},
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				host_broadcaster_user_id: {
					type: 'string',
				},
				host_broadcaster_user_name: {
					type: 'string',
				},
				host_broadcaster_user_login: {
					type: 'string',
				},
				participants: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							broadcaster_user_id: {
								type: 'string',
							},
							broadcaster_user_name: {
								type: 'string',
							},
							broadcaster_user_login: {
								type: 'string',
							},
						},
					},
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/chat/#channel-shared-chat-update',
	},
	conduitShardDisabledV1: {
		type: 'conduit.shard.disabled',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				conduit_id: {
					type: 'string',
				},
				shard_id: {
					type: 'string',
				},
				status: {
					type: 'string',
				},
				transport: {
					type: 'object',
					properties: {
						method: {
							type: 'string',
						},
						callback: {
							type: 'string',
							nullable: true,
						},
						session_id: {
							type: 'string',
							nullable: true,
						},
						connected_at: {
							type: 'string',
							nullable: true,
						},
						disconnected_at: {
							type: 'string',
							nullable: true,
						},
					},
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/conduit/#conduit-shard-disabled',
	},
	dropEntitlementGrantV1: {
		type: 'drop.entitlement.grant',
		version: '1',
		fields: {
			type: 'array',
			items: {
				type: 'object',
				properties: {
					id: {
						type: 'string',
					},
					data: {
						type: 'object',
						properties: {
							organization_id: {
								type: 'string',
							},
							category_id: {
								type: 'string',
							},
							category_name: {
								type: 'string',
							},
							campaign_id: {
								type: 'string',
							},
							user_id: {
								type: 'string',
							},
							user_name: {
								type: 'string',
							},
							user_login: {
								type: 'string',
							},
							entitlement_id: {
								type: 'string',
							},
							benefit_id: {
								type: 'string',
							},
							created_at: {
								type: 'string',
							},
						},
					},
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/drop/#drop-entitlement-grant',
	},
	extensionBitsTransactionCreateV1: {
		type: 'extension.bits_transaction.create',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				extension_client_id: {
					type: 'string',
				},
				id: {
					type: 'string',
				},
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				user_id: {
					type: 'string',
				},
				user_login: {
					type: 'string',
				},
				user_name: {
					type: 'string',
				},
				product: {
					type: 'object',
					properties: {
						name: {
							type: 'string',
						},
						bits: {
							type: 'integer',
						},
						sku: {
							type: 'string',
						},
						in_development: {
							type: 'boolean',
						},
					},
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/extension/#extension-bits-transaction-create',
	},
	channelGoalBeginV1: {
		type: 'channel.goal.begin',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
				},
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				type: {
					type: 'string',
				},
				description: {
					type: 'string',
				},
				current_amount: {
					type: 'integer',
				},
				target_amount: {
					type: 'integer',
				},
				started_at: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/goal/#channel-goal-begin',
	},
	channelGoalEndV1: {
		type: 'channel.goal.end',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
				},
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				type: {
					type: 'string',
				},
				description: {
					type: 'string',
				},
				is_achieved: {
					type: 'boolean',
				},
				current_amount: {
					type: 'integer',
				},
				target_amount: {
					type: 'integer',
				},
				started_at: {
					type: 'string',
				},
				ended_at: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/goal/#channel-goal-end',
	},
	channelGoalProgressV1: {
		type: 'channel.goal.progress',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
				},
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				type: {
					type: 'string',
				},
				description: {
					type: 'string',
				},
				current_amount: {
					type: 'integer',
				},
				target_amount: {
					type: 'integer',
				},
				started_at: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/goal/#channel-goal-progress',
	},
	channelGuestStarGuestUpdateVbeta: {
		type: 'channel.guest_star_guest.update',
		version: 'beta',
		fields: {
			type: 'object',
			properties: {
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				session_id: {
					type: 'string',
				},
				moderator_user_id: {
					type: 'string',
					nullable: true,
				},
				moderator_user_name: {
					type: 'string',
					nullable: true,
				},
				moderator_user_login: {
					type: 'string',
					nullable: true,
				},
				guest_user_id: {
					type: 'string',
					nullable: true,
				},
				guest_user_name: {
					type: 'string',
					nullable: true,
				},
				guest_user_login: {
					type: 'string',
					nullable: true,
				},
				slot_id: {
					type: 'string',
					nullable: true,
				},
				state: {
					type: 'string',
					nullable: true,
				},
				host_user_id: {
					type: 'string',
				},
				host_user_name: {
					type: 'string',
				},
				host_user_login: {
					type: 'string',
				},
				host_video_enabled: {
					type: 'boolean',
					nullable: true,
				},
				host_audio_enabled: {
					type: 'boolean',
					nullable: true,
				},
				host_volume: {
					type: 'integer',
					nullable: true,
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/guest-star/#channel-guest-star-guest-update',
	},
	channelGuestStarSessionBeginVbeta: {
		type: 'channel.guest_star_session.begin',
		version: 'beta',
		fields: {
			type: 'object',
			properties: {
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				session_id: {
					type: 'string',
				},
				started_at: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/guest-star/#channel-guest-star-session-begin',
	},
	channelGuestStarSessionEndVbeta: {
		type: 'channel.guest_star_session.end',
		version: 'beta',
		fields: {
			type: 'object',
			properties: {
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				session_id: {
					type: 'string',
				},
				started_at: {
					type: 'string',
				},
				ended_at: {
					type: 'string',
				},
				host_user_id: {
					type: 'string',
				},
				host_user_name: {
					type: 'string',
				},
				host_user_login: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/guest-star/#channel-guest-star-session-end',
	},
	channelGuestStarSettingsUpdateVbeta: {
		type: 'channel.guest_star_settings.update',
		version: 'beta',
		fields: {
			type: 'object',
			properties: {
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				is_moderator_send_live_enabled: {
					type: 'boolean',
				},
				slot_count: {
					type: 'integer',
				},
				is_browser_source_audio_enabled: {
					type: 'boolean',
				},
				group_layout: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/guest-star/#channel-guest-star-settings-update',
	},
	channelHypeTrainBeginV2: {
		type: 'channel.hype_train.begin',
		version: '2',
		fields: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
				},
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				total: {
					type: 'integer',
				},
				progress: {
					type: 'integer',
				},
				goal: {
					type: 'integer',
				},
				top_contributions: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							user_id: {
								type: 'string',
							},
							user_login: {
								type: 'string',
							},
							user_name: {
								type: 'string',
							},
							type: {
								type: 'string',
							},
							total: {
								type: 'integer',
							},
						},
					},
				},
				level: {
					type: 'integer',
				},
				all_time_high_level: {
					type: 'integer',
				},
				all_time_high_total: {
					type: 'integer',
				},
				shared_train_participants: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							broadcaster_user_id: {
								type: 'string',
							},
							broadcaster_user_login: {
								type: 'string',
							},
							broadcaster_user_name: {
								type: 'string',
							},
						},
					},
					nullable: true,
				},
				started_at: {
					type: 'string',
				},
				expires_at: {
					type: 'string',
				},
				type: {
					type: 'string',
					enum: ['treasure', 'golden_kappa', 'mythic', 'regular'],
				},
				is_shared_train: {
					type: 'boolean',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/hype-train/#channel-hype-train-begin',
	},
	channelHypeTrainEndV2: {
		type: 'channel.hype_train.end',
		version: '2',
		fields: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
				},
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				total: {
					type: 'integer',
				},
				top_contributions: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							user_id: {
								type: 'string',
							},
							user_login: {
								type: 'string',
							},
							user_name: {
								type: 'string',
							},
							type: {
								type: 'string',
							},
							total: {
								type: 'integer',
							},
						},
					},
				},
				level: {
					type: 'integer',
				},
				shared_train_participants: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							broadcaster_user_id: {
								type: 'string',
							},
							broadcaster_user_login: {
								type: 'string',
							},
							broadcaster_user_name: {
								type: 'string',
							},
						},
					},
					nullable: true,
				},
				started_at: {
					type: 'string',
				},
				cooldown_ends_at: {
					type: 'string',
				},
				ended_at: {
					type: 'string',
				},
				type: {
					type: 'string',
					enum: ['treasure', 'golden_kappa', 'mythic', 'regular'],
				},
				is_shared_train: {
					type: 'boolean',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/hype-train/#channel-hype-train-end',
	},
	channelHypeTrainProgressV2: {
		type: 'channel.hype_train.progress',
		version: '2',
		fields: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
				},
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				total: {
					type: 'integer',
				},
				progress: {
					type: 'integer',
				},
				goal: {
					type: 'integer',
				},
				top_contributions: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							user_id: {
								type: 'string',
							},
							user_login: {
								type: 'string',
							},
							user_name: {
								type: 'string',
							},
							type: {
								type: 'string',
							},
							total: {
								type: 'integer',
							},
						},
					},
				},
				level: {
					type: 'integer',
				},
				shared_train_participants: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							broadcaster_user_id: {
								type: 'string',
							},
							broadcaster_user_login: {
								type: 'string',
							},
							broadcaster_user_name: {
								type: 'string',
							},
						},
					},
					nullable: true,
				},
				started_at: {
					type: 'string',
				},
				expires_at: {
					type: 'string',
				},
				type: {
					type: 'string',
					enum: ['treasure', 'golden_kappa', 'mythic', 'regular'],
				},
				is_shared_train: {
					type: 'boolean',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/hype-train/#channel-hype-train-progress',
	},
	channelPollBeginV1: {
		type: 'channel.poll.begin',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
				},
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				title: {
					type: 'string',
				},
				choices: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: {
								type: 'string',
							},
							title: {
								type: 'string',
							},
						},
					},
				},
				bits_voting: {
					type: 'object',
					properties: {
						is_enabled: {
							type: 'boolean',
						},
						amount_per_vote: {
							type: 'integer',
						},
					},
				},
				channel_points_voting: {
					type: 'object',
					properties: {
						is_enabled: {
							type: 'boolean',
						},
						amount_per_vote: {
							type: 'integer',
						},
					},
				},
				started_at: {
					type: 'string',
				},
				ends_at: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/poll/#channel-poll-begin',
	},
	channelPollEndV1: {
		type: 'channel.poll.end',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
				},
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				title: {
					type: 'string',
				},
				choices: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: {
								type: 'string',
							},
							title: {
								type: 'string',
							},
							bits_votes: {
								type: 'integer',
							},
							channel_points_votes: {
								type: 'integer',
							},
							votes: {
								type: 'integer',
							},
						},
					},
				},
				bits_voting: {
					type: 'object',
					properties: {
						is_enabled: {
							type: 'boolean',
						},
						amount_per_vote: {
							type: 'integer',
						},
					},
				},
				channel_points_voting: {
					type: 'object',
					properties: {
						is_enabled: {
							type: 'boolean',
						},
						amount_per_vote: {
							type: 'integer',
						},
					},
				},
				status: {
					type: 'string',
				},
				started_at: {
					type: 'string',
				},
				ended_at: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/poll/#channel-poll-end',
	},
	channelPollProgressV1: {
		type: 'channel.poll.progress',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
				},
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				title: {
					type: 'string',
				},
				choices: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: {
								type: 'string',
							},
							title: {
								type: 'string',
							},
							bits_votes: {
								type: 'integer',
							},
							channel_points_votes: {
								type: 'integer',
							},
							votes: {
								type: 'integer',
							},
						},
					},
				},
				bits_voting: {
					type: 'object',
					properties: {
						is_enabled: {
							type: 'boolean',
						},
						amount_per_vote: {
							type: 'integer',
						},
					},
				},
				channel_points_voting: {
					type: 'object',
					properties: {
						is_enabled: {
							type: 'boolean',
						},
						amount_per_vote: {
							type: 'integer',
						},
					},
				},
				started_at: {
					type: 'string',
				},
				ends_at: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/poll/#channel-poll-progress',
	},
	channelPredictionBeginV1: {
		type: 'channel.prediction.begin',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
				},
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				title: {
					type: 'string',
				},
				outcomes: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: {
								type: 'string',
							},
							title: {
								type: 'string',
							},
							color: {
								type: 'string',
							},
						},
					},
				},
				started_at: {
					type: 'string',
				},
				locks_at: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/prediction/#channel-prediction-begin',
	},
	channelPredictionEndV1: {
		type: 'channel.prediction.end',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
				},
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				title: {
					type: 'string',
				},
				winning_outcome_id: {
					type: 'string',
				},
				outcomes: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: {
								type: 'string',
							},
							title: {
								type: 'string',
							},
							color: {
								type: 'string',
							},
							users: {
								type: 'integer',
							},
							channel_points: {
								type: 'integer',
							},
							top_predictors: {
								type: 'array',
								nullable: true,
								items: {
									type: 'object',
									properties: {
										user_id: {
											type: 'string',
										},
										user_login: {
											type: 'string',
										},
										user_name: {
											type: 'string',
										},
										channel_points_won: {
											type: 'integer',
										},
										channel_points_used: {
											type: 'integer',
										},
									},
								},
							},
						},
					},
				},
				status: {
					type: 'string',
				},
				started_at: {
					type: 'string',
				},
				ended_at: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/prediction/#channel-prediction-end',
	},
	channelPredictionLockV1: {
		type: 'channel.prediction.lock',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
				},
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				title: {
					type: 'string',
				},
				outcomes: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: {
								type: 'string',
							},
							title: {
								type: 'string',
							},
							color: {
								type: 'string',
							},
							users: {
								type: 'integer',
							},
							channel_points: {
								type: 'integer',
							},
							top_predictors: {
								type: 'array',
								nullable: true,
								items: {
									type: 'object',
									properties: {
										user_id: {
											type: 'string',
										},
										user_login: {
											type: 'string',
										},
										user_name: {
											type: 'string',
										},
										channel_points_won: {
											type: 'integer',
											nullable: true,
										},
										channel_points_used: {
											type: 'integer',
										},
									},
								},
							},
						},
					},
				},
				started_at: {
					type: 'string',
				},
				locked_at: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/prediction/#channel-prediction-lock',
	},
	channelPredictionProgressV1: {
		type: 'channel.prediction.progress',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
				},
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				title: {
					type: 'string',
				},
				outcomes: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: {
								type: 'string',
							},
							title: {
								type: 'string',
							},
							color: {
								type: 'string',
							},
							users: {
								type: 'integer',
							},
							channel_points: {
								type: 'integer',
							},
							top_predictors: {
								type: 'array',
								nullable: true,
								items: {
									type: 'object',
									properties: {
										user_id: {
											type: 'string',
										},
										user_login: {
											type: 'string',
										},
										user_name: {
											type: 'string',
										},
										channel_points_won: {
											type: 'integer',
											nullable: true,
										},
										channel_points_used: {
											type: 'integer',
										},
									},
								},
							},
						},
					},
				},
				started_at: {
					type: 'string',
				},
				locks_at: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/prediction/#channel-prediction-progress',
	},
	streamOfflineV1: {
		type: 'stream.offline',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
				},
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/stream/#stream-offline',
	},
	streamOnlineV1: {
		type: 'stream.online',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
				},
				broadcaster_user_id: {
					type: 'string',
				},
				broadcaster_user_login: {
					type: 'string',
				},
				broadcaster_user_name: {
					type: 'string',
				},
				type: {
					type: 'string',
				},
				started_at: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/stream/#stream-online',
	},
	userAuthorizationGrantV1: {
		type: 'user.authorization.grant',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				client_id: {
					type: 'string',
				},
				user_id: {
					type: 'string',
				},
				user_login: {
					type: 'string',
				},
				user_name: {
					type: 'string',
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/user/#user-authorization-grant',
	},
	userAuthorizationRevokeV1: {
		type: 'user.authorization.revoke',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				client_id: {
					type: 'string',
				},
				user_id: {
					type: 'string',
				},
				user_login: {
					type: 'string',
					nullable: true,
				},
				user_name: {
					type: 'string',
					nullable: true,
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/user/#user-authorization-revoke',
	},
	userUpdateV1: {
		type: 'user.update',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				user_id: {
					type: 'string',
				},
				user_login: {
					type: 'string',
				},
				user_name: {
					type: 'string',
				},
				email: {
					type: 'string',
				},
				email_verified: {
					type: 'boolean',
				},
				description: {
					type: 'string',
				},
			},
		},
		source: 'https://dev.twitch.tv/docs/eventsub/reference/user/#user-update',
	},
	userWhisperMessageV1: {
		type: 'user.whisper.message',
		version: '1',
		fields: {
			type: 'object',
			properties: {
				from_user_id: {
					type: 'string',
				},
				from_user_name: {
					type: 'string',
				},
				from_user_login: {
					type: 'string',
				},
				to_user_id: {
					type: 'string',
				},
				to_user_name: {
					type: 'string',
				},
				to_user_login: {
					type: 'string',
				},
				whisper_id: {
					type: 'string',
				},
				whisper: {
					type: 'object',
					properties: {
						text: {
							type: 'string',
						},
					},
				},
			},
		},
		source:
			'https://dev.twitch.tv/docs/eventsub/reference/user/#user-whisper-message',
	},
} as const;
