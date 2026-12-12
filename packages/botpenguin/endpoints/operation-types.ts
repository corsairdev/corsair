// Generated from Botpenguin's OpenAPI spec (https://help.botpenguin.com/api-documentation,
// fetched 2026-12-12); botpenguin-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type BotpenguinJsonValue =
	| null
	| boolean
	| number
	| string
	| BotpenguinJsonValue[]
	| { [key: string]: BotpenguinJsonValue | undefined };

export const BOTPENGUIN_OPERATION_IDS = [
	'chats.list',
	'chats.updateLead',
	'contacts.delete',
	'contacts.importWhatsApp',
	'contacts.list',
	'segments.list',
	'whatsapp.listTemplates',
	'whatsapp.sendMessage',
	'whatsapp.sendTemplate',
] as const;

export type BotpenguinOperationId = (typeof BOTPENGUIN_OPERATION_IDS)[number];

export type BotpenguinOperationInputs = {
	'chats.list': {
		botId: string;
		customerId: string;
		page: string;
		type: 'lead' | 'non-lead';
	};
	'chats.updateLead': {
		uuid: string;
		botId: string;
		customerId: string;
		agentId?: string;
		name?: string;
		email?: string;
		phone?: string;
		dialCode?: string;
		notes?: Array<{
			title: string;
			description: string;
		}>;
		status?:
			| 'OPEN'
			| 'INPROGRESS'
			| 'REVIEW'
			| 'ONHOLD'
			| 'DEPENDANCY'
			| 'CLOSED';
		picture?: string;
		tags?: Array<string>;
		attributes?: Array<{
			key: string;
			value: string;
		}>;
	};
	'contacts.delete': {
		ids: Array<string>;
		status: 'DELETED';
	};
	'contacts.importWhatsApp': {
		contacts: Array<{
			profile: {
				userDetails: {
					userProvidedName: string;
					contact: {
						email: string;
						phone: {
							number: string;
							prefix: string;
						};
					};
					tags: Array<string>;
					attributes: Array<{
						key: string;
						value: string;
					}>;
				};
			};
		}>;
	};
	'contacts.list': {
		searchText: string;
		tags: Array<string>;
		status: Array<
			'OPEN' | 'INPROGRESS' | 'REVIEW' | 'ONHOLD' | 'DEPENDANCY' | 'CLOSED'
		>;
		isOnline: boolean;
		_botWebsite: Array<string>;
		_botWhatsapp: Array<string>;
		_botTelegram: Array<string>;
		_botFacebook: Array<string>;
		_agentAssigned: Array<string>;
		segments: Array<string>;
		applicableFilters: Array<string>;
		lastSeenAt: {
			startAt: string;
			endsAt: string;
		};
		createdAt: {
			startAt: string;
			endsAt: string;
		};
		userInteracted: boolean;
		lastMessageBy: Array<'bot' | 'user' | 'agent'>;
		isLiveChatActive: boolean;
		hasOrdered: {
			status: boolean;
			lastAt: string;
		};
		page: number;
		isExport: 'none';
		isContact: boolean;
	};
	'segments.list': Record<string, never>;
	'whatsapp.listTemplates': Record<string, never>;
	'whatsapp.sendMessage': {
		userName: string;
		wa_id: string;
		type: 'text' | 'image';
		message:
			| {
					text: string;
			  }
			| {
					source: string;
					label?: string;
			  };
		tags?: Array<string>;
	};
	'whatsapp.sendTemplate': {
		userName: string;
		wa_id: string;
		templateId: string;
		params: Array<{
			type: string;
			parameters: Array<Record<string, BotpenguinJsonValue>>;
		}>;
		tags?: Array<string>;
		assignTo?: string;
	};
};

export type BotpenguinOperationOutputs = {
	'chats.list': {
		success?: boolean | null;
		message?: string | null;
		code?: number | null;
		data?: Array<{
			_id?: string | null;
			uuid?: string | null;
			isOnline?: boolean | null;
			status?: string | null;
			websiteVisits?: number | null;
			_agentAssigned?: string | null;
			lastMessage?: {
				at?: string | null;
				by?: string | null;
				text?: string | null;
			} | null;
			lastSeenAt?: string | null;
			profile?: {
				notes?: Array<{
					_id?: string | null;
					title?: string | null;
					description?: string | null;
				}> | null;
				userDetails?: {
					name?: string | null;
					picture?: string | null;
					contact?: {
						email?: string | null;
						phone?: {
							number?: string | null;
							prefix?: string | null;
						} | null;
					} | null;
					city?: string | null;
					country?: string | null;
					gender?: string | null;
					tags?: Array<string> | null;
					attributes?: Array<{
						key?: string | null;
						value?: string | null;
					}> | null;
				} | null;
			} | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		}> | null;
	};
	'chats.updateLead': {
		success?: boolean | null;
		message?: string | null;
		code?: number | null;
	};
	'contacts.delete': {
		success?: boolean | null;
		message?: string | null;
		code?: number | null;
	};
	'contacts.importWhatsApp': {
		success?: boolean | null;
		message?: string | null;
		code?: number | null;
	};
	'contacts.list': {
		success?: boolean | null;
		message?: string | null;
		code?: number | null;
		data?: Array<{
			_id?: string | null;
			_agency?: string | null;
			_customer?: string | null;
			uuid?: string | null;
			platform?: Array<string> | null;
			secondaryPlatform?: Array<string> | null;
			_aiAgent?: string | null;
			isSubscriber?: boolean | null;
			websiteVisits?: number | null;
			isOnline?: boolean | null;
			userInteracted?: boolean | null;
			profile?: {
				userDetails?: {
					name?: string | null;
					contact?: {
						email?: string | null;
						phone?: {
							number?: string | null;
							prefix?: string | null;
						} | null;
					} | null;
					city?: string | null;
					country?: string | null;
					gender?: string | null;
					tags?: Array<BotpenguinJsonValue> | null;
					attributes?: Array<BotpenguinJsonValue> | null;
				} | null;
				notes?: Array<BotpenguinJsonValue> | null;
				marketing?: {
					urlsVisited?: Array<BotpenguinJsonValue> | null;
				} | null;
			} | null;
			status?: string | null;
			lastSeenAt?: string | null;
			lastMessage?: {
				at?: string | null;
				text?: string | null;
				by?: string | null;
			} | null;
			isContact?: boolean | null;
			isImported?: boolean | null;
			isMigrated?: boolean | null;
			segments?: Array<BotpenguinJsonValue> | null;
			isLiveChatActive?: boolean | null;
			isPaid?: boolean | null;
			hasOrdered?: {
				status?: boolean | null;
			} | null;
			unreadMessages?: number | null;
			integrations?: {
				zoho?: {
					isTemplateSent?: boolean | null;
				} | null;
			} | null;
			chatBotType?: string | null;
			emailNotificationSent?: boolean | null;
			unreadMessage?: Array<{
				userId?: string | null;
				count?: number | null;
			}> | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			__v?: number | null;
		}> | null;
	};
	'segments.list': {
		success?: boolean | null;
		message?: string | null;
		code?: number | null;
		data?: Array<
			| {
					_id?: string | null;
					_customer?: string | null;
					segmentName?: string | null;
					filters?: {
						applicableFilters?: Array<string> | null;
						_botWebsite?: Array<BotpenguinJsonValue> | null;
						_botWhatsapp?: Array<BotpenguinJsonValue> | null;
						_botTelegram?: Array<BotpenguinJsonValue> | null;
						_botFacebook?: Array<BotpenguinJsonValue> | null;
						_botAutomation?: Array<BotpenguinJsonValue> | null;
						_agentAssigned?: Array<BotpenguinJsonValue> | null;
						isOnline?: boolean | null;
						status?: Array<BotpenguinJsonValue> | null;
						lastSeenAt?: {
							startAt?: string | null;
							endsAt?: string | null;
						} | null;
						createdAt?: {
							startAt?: string | null;
							endsAt?: string | null;
						} | null;
						tags?: Array<BotpenguinJsonValue> | null;
						tagsV2?: Array<BotpenguinJsonValue> | null;
						userInteracted?: boolean | null;
						lastMessageBy?: Array<BotpenguinJsonValue> | null;
						isSubscriber?: boolean | null;
						segments?: Array<BotpenguinJsonValue> | null;
						isLiveChatActive?: boolean | null;
						ctwaNewUsers?: boolean | null;
						ctwaOldUsers?: boolean | null;
					} | null;
					status?: string | null;
					createdAt?: string | null;
					updatedAt?: string | null;
					__v?: number | null;
					totalContacts?: number | null;
			  }
			| {
					_id?: string | null;
					_customer?: string | null;
					segmentName?: string | null;
					filters?: {
						applicableFilters?: Array<string> | null;
						_botWebsite?: Array<BotpenguinJsonValue> | null;
						_botWhatsapp?: Array<string> | null;
						_botTelegram?: Array<BotpenguinJsonValue> | null;
						_botFacebook?: Array<BotpenguinJsonValue> | null;
						_botAutomation?: Array<BotpenguinJsonValue> | null;
						_agentAssigned?: Array<BotpenguinJsonValue> | null;
						isOnline?: boolean | null;
						status?: Array<BotpenguinJsonValue> | null;
						lastSeenAt?: {
							startAt?: string | null;
							endsAt?: string | null;
						} | null;
						createdAt?: {
							startAt?: string | null;
							endsAt?: string | null;
						} | null;
						tags?: Array<BotpenguinJsonValue> | null;
						tagsV2?: Array<{
							filters?: Array<{
								operator?: string | null;
								tags?: Array<string> | null;
							}> | null;
						}> | null;
						userInteracted?: boolean | null;
						lastMessageBy?: Array<BotpenguinJsonValue> | null;
						isSubscriber?: boolean | null;
						segments?: Array<BotpenguinJsonValue> | null;
						isLiveChatActive?: boolean | null;
						ctwaNewUsers?: boolean | null;
						ctwaOldUsers?: boolean | null;
					} | null;
					status?: string | null;
					createdAt?: string | null;
					updatedAt?: string | null;
					__v?: number | null;
					totalContacts?: number | null;
			  }
		> | null;
	};
	'whatsapp.listTemplates': {
		success?: boolean | null;
		data?: Array<
			| {
					_id?: string | null;
					_user?: string | null;
					_bot?: string | null;
					templateId?: string | null;
					configuration?: {
						name?: string | null;
						category?: string | null;
						language?: string | null;
						parameterFormat?: string | null;
						components?: Array<
							| {
									type?: string | null;
									format?: string | null;
									text?: string | null;
							  }
							| {
									type?: string | null;
									text?: string | null;
									example?: {
										body_text?: Array<Array<string>> | null;
									} | null;
							  }
							| {
									type?: string | null;
									text?: string | null;
							  }
						> | null;
					} | null;
					status?: string | null;
					headerMediaUrl?: string | null;
					triggerConfig?: Array<BotpenguinJsonValue> | null;
					carousalHeaderUrls?: Array<BotpenguinJsonValue> | null;
					templateType?: string | null;
					createdAt?: string | null;
					updatedAt?: string | null;
					__v?: number | null;
			  }
			| {
					_id?: string | null;
					_user?: string | null;
					_bot?: string | null;
					templateId?: string | null;
					configuration?: {
						name?: string | null;
						category?: string | null;
						language?: string | null;
						parameterFormat?: string | null;
						components?: Array<
							| {
									type?: string | null;
									text?: string | null;
									example?: {
										body_text?: Array<Array<string>> | null;
									} | null;
							  }
							| {
									type?: string | null;
									cards?: Array<{
										components?: Array<
											| {
													type?: string | null;
													format?: string | null;
													example?: {
														header_handle?: Array<string> | null;
													} | null;
											  }
											| {
													type?: string | null;
													text?: string | null;
											  }
											| {
													type?: string | null;
													buttons?: Array<{
														type?: string | null;
														text?: string | null;
														url?: string | null;
														example?: Array<string> | null;
													}> | null;
											  }
										> | null;
									}> | null;
							  }
						> | null;
					} | null;
					status?: string | null;
					headerMediaUrl?: string | null;
					triggerConfig?: Array<BotpenguinJsonValue> | null;
					carousalHeaderUrls?: Array<string> | null;
					templateType?: string | null;
					createdAt?: string | null;
					updatedAt?: string | null;
					__v?: number | null;
			  }
			| {
					_id?: string | null;
					_user?: string | null;
					_bot?: string | null;
					templateId?: string | null;
					configuration?: {
						name?: string | null;
						category?: string | null;
						language?: string | null;
						parameterFormat?: string | null;
						components?: Array<{
							type?: string | null;
							text?: string | null;
							example?: {
								body_text?: Array<Array<string>> | null;
							} | null;
						}> | null;
					} | null;
					status?: string | null;
					headerMediaUrl?: string | null;
					triggerConfig?: Array<BotpenguinJsonValue> | null;
					carousalHeaderUrls?: Array<BotpenguinJsonValue> | null;
					templateType?: string | null;
					createdAt?: string | null;
					updatedAt?: string | null;
					__v?: number | null;
			  }
			| {
					_id?: string | null;
					_user?: string | null;
					_bot?: string | null;
					templateId?: string | null;
					configuration?: {
						name?: string | null;
						category?: string | null;
						language?: string | null;
						parameterFormat?: string | null;
						components?: Array<
							| {
									type?: string | null;
									text?: string | null;
									add_security_recommendation?: boolean | null;
									example?: {
										body_text?: Array<Array<string>> | null;
									} | null;
							  }
							| {
									type?: string | null;
									text?: string | null;
									code_expiration_minutes?: number | null;
							  }
							| {
									type?: string | null;
									buttons?: Array<{
										type?: string | null;
										text?: string | null;
										url?: string | null;
										example?: Array<string> | null;
									}> | null;
							  }
						> | null;
					} | null;
					status?: string | null;
					headerMediaUrl?: string | null;
					triggerConfig?: Array<BotpenguinJsonValue> | null;
					carousalHeaderUrls?: Array<BotpenguinJsonValue> | null;
					templateType?: string | null;
					createdAt?: string | null;
					updatedAt?: string | null;
					__v?: number | null;
			  }
		> | null;
	};
	'whatsapp.sendMessage': {
		success?: boolean | null;
		data?: {
			_id?: string | null;
			_user?: string | null;
			_bot?: string | null;
			_subscriber?: string | null;
			type?: string | null;
			trigger?: string | null;
			text?: string | null;
			status?: string | null;
			sentBy?: string | null;
			isTemplateSentFromInbox?: boolean | null;
			deliveryStatus?: Array<BotpenguinJsonValue> | null;
			isPaid?: boolean | null;
			forwarded?: boolean | null;
			starredBy?: Array<BotpenguinJsonValue> | null;
			links?: Array<BotpenguinJsonValue> | null;
			questionType?: string | null;
			mappedAttributeKeys?: Array<BotpenguinJsonValue> | null;
			senderInfo?: {
				userType?: string | null;
			} | null;
			isErrorMessage?: boolean | null;
			singleChoiceOptions?: Array<BotpenguinJsonValue> | null;
			medias?: Array<BotpenguinJsonValue> | null;
			translatedMessages?: Array<BotpenguinJsonValue> | null;
		} | null;
	};
	'whatsapp.sendTemplate': {
		success?: boolean | null;
		message?: string | null;
		code?: number | null;
	};
};
