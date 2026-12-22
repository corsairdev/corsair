// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
// `unknown`: Social Fetch's spec leaves these values open, such as scraped page data or the
// parameters of whichever endpoint a job or monitor runs.
export type Application = {
	id?: string | null;
	name?: string | null;
	slug?: string | null;
	customInstallUrl?: string | null;
	primarySkuId?: string | null;
	primarySku?: {
		id?: string | null;
		name?: string | null;
		slug?: string | null;
	} | null;
	description?: string | null;
	summary?: string | null;
	iconUrl?: string | null;
	iconHash?: string | null;
	coverImageUrl?: string | null;
	coverImageHash?: string | null;
	splashUrl?: string | null;
	splashHash?: string | null;
	type?: number | null;
	tags?: Array<string> | null;
	aliases?: Array<string> | null;
	executables?: Array<Record<string, unknown>> | null;
	linkedGames?: Array<Record<string, unknown>> | null;
	thirdPartySkus?: Array<Record<string, unknown>> | null;
	isVerified?: boolean | null;
	isDiscoverable?: boolean | null;
	isMonetized?: boolean | null;
	botPublic?: boolean | null;
	botRequireCodeGrant?: boolean | null;
	storefrontAvailable?: boolean | null;
	overlay?: boolean | null;
	termsUrl?: string | null;
	privacyUrl?: string | null;
	installParams?: Record<string, unknown> | null;
	installTypes?: Record<string, unknown> | null;
	maxParticipants?: number | null;
	embeddedSurfaces?: Array<number> | null;
	contentClassification?: Record<string, unknown> | null;
	flags?: number | null;
	flagsNew?: string | null;
	overlayMethods?: Array<number> | null;
	bot?: {
		id?: string | null;
		username?: string | null;
		avatarUrl?: string | null;
		bannerUrl?: string | null;
		publicFlags?: number | null;
	} | null;
	serverId?: string | null;
	serverCount?: number | null;
	detailedDescription?: string | null;
	carouselItems?: Array<CarouselItem> | null;
	categories?: Array<Categorie> | null;
	server?: {
		id?: string | null;
		name?: string | null;
		iconUrl?: string | null;
		description?: string | null;
		splashUrl?: string | null;
		discoverySplashUrl?: string | null;
		homeHeaderHash?: string | null;
		features?: Array<string> | null;
		members?: number | null;
		online?: number | null;
	} | null;
	directory?: {
		serverCount?: number | null;
		detailedDescription?: string | null;
		shortDescription?: string | null;
		supportedLocales?: Array<string> | null;
		externalUrls?: Array<Record<string, unknown>> | null;
		carouselItems?: Array<CarouselItem> | null;
		popularApplicationCommandIds?: Array<string> | null;
		popularApplicationCommands?: Array<{
			id?: string | null;
			applicationId?: string | null;
			version?: string | null;
			defaultMemberPermissions?: string | null;
			type?: number | null;
			nsfw?: boolean | null;
			name?: string | null;
			description?: string | null;
			dmPermission?: boolean | null;
			contexts?: Array<number> | null;
			integrationTypes?: Array<number> | null;
			options?: Array<{
				type?: number | null;
				name?: string | null;
				description?: string | null;
				required?: boolean | null;
				autocomplete?: boolean | null;
				channelTypes?: Array<number> | null;
				choices?: Array<{
					name?: string | null;
					value?: string | number | null;
				}> | null;
				minValue?: number | null;
				maxValue?: number | null;
				minLength?: number | null;
				maxLength?: number | null;
				descriptionLocalized?: string | null;
				fileTypes?: Array<number> | null;
				options?: Array<{
					type?: number | null;
					name?: string | null;
					description?: string | null;
					required?: boolean | null;
					autocomplete?: boolean | null;
					channelTypes?: Array<number> | null;
					choices?: Array<{
						name?: string | null;
						value?: string | number | null;
					}> | null;
					minValue?: number | null;
					maxValue?: number | null;
					minLength?: number | null;
					maxLength?: number | null;
					descriptionLocalized?: string | null;
					fileTypes?: Array<number> | null;
					options?: Array<Record<string, unknown>> | null;
				}> | null;
			}> | null;
		}> | null;
	} | null;
};
export type CarouselItem = {
	id?: string | null;
	type?: number | null;
	url?: string | null;
	mediaUrl?: string | null;
};
export type Categorie = {
	id?: number | null;
	name?: string | null;
	isPrimary?: boolean | null;
	nameLocalizations?: Record<string, string> | null;
};
export type Invite = {
	code?: string | null;
	url?: string | null;
	channel?: {
		id?: string | null;
		name?: string | null;
	} | null;
};
export type Invite2 = {
	code?: string | null;
	url?: string | null;
	temporary?: boolean | null;
};
export type OfficialServer = {
	id?: string | null;
	name?: string | null;
	iconUrl?: string | null;
	bannerUrl?: string | null;
	description?: string | null;
	inviteUrl?: string | null;
	members?: number | null;
	online?: number | null;
	hasWebPage?: boolean | null;
	webPageSlug?: string | null;
	verified?: boolean | null;
	partnered?: boolean | null;
};
export type Post = {
	id?: string | null;
	text?: string | null;
	postedAt?: string | null;
	editedAt?: string | null;
	attachments?: Array<{
		url?: string | null;
		mediaUrl?: string | null;
		contentType?: string | null;
		width?: number | null;
		height?: number | null;
		description?: string | null;
	}> | null;
	reactions?: Array<{
		emojiId?: string | null;
		emojiName?: string | null;
		animated?: boolean | null;
		count?: number | null;
	}> | null;
};
export type Result = {
	id?: string | null;
	name?: string | null;
	description?: string | null;
	iconUrl?: string | null;
	splashUrl?: string | null;
	discoverySplashUrl?: string | null;
	bannerUrl?: string | null;
	members?: number | null;
	online?: number | null;
	countsAsOf?: 'live' | 'index' | (string & {}) | null;
	boosts?: {
		count?: number | null;
	} | null;
	locale?: string | null;
	verificationLevel?:
		| 'none'
		| 'low'
		| 'medium'
		| 'high'
		| 'very_high'
		| 'unknown'
		| (string & {})
		| null
		| null;
	ageRestricted?: boolean | null;
	nsfwLevel?: number | null;
	vanityCode?: string | null;
	keywords?: Array<string> | null;
	features?: Array<string> | null;
	categories?: Array<Categorie> | null;
	primaryCategory?: Categorie | null;
	verified?: boolean | null;
	partnered?: boolean | null;
	autoRemoved?: boolean | null;
	isPublished?: boolean | null;
	shape?: 'browse' | 'search' | (string & {}) | null;
};
export type Server = {
	id?: string | null;
	name?: string | null;
	description?: string | null;
	iconUrl?: string | null;
	splashUrl?: string | null;
	bannerUrl?: string | null;
	inviteCode?: string | null;
	members?: number | null;
	online?: number | null;
};
export type Server2 = {
	id?: string | null;
	name?: string | null;
	description?: string | null;
	iconUrl?: string | null;
	splashUrl?: string | null;
	discoverySplashUrl?: string | null;
	bannerUrl?: string | null;
	customBannerUrl?: string | null;
	customBannerHash?: string | null;
	members?: number | null;
	online?: number | null;
	countsAsOf?: 'live' | 'index' | (string & {}) | null | null;
	boosts?: {
		count?: number | null;
		tier?: number | null;
	} | null;
	locale?: string | null;
	verificationLevel?:
		| 'none'
		| 'low'
		| 'medium'
		| 'high'
		| 'very_high'
		| 'unknown'
		| (string & {})
		| null
		| null;
	ageRestricted?: boolean | null;
	nsfwLevel?: number | null;
	vanityCode?: string | null;
	tag?: string | null;
	tagBadge?: {
		id?: number | null;
		hash?: string | null;
		url?: string | null;
		colors?: {
			primary?: string | null;
			secondary?: string | null;
		} | null;
	} | null;
	brandColor?: string | null;
	traits?: Array<{
		label?: string | null;
		emojiName?: string | null;
		emojiId?: string | null;
		emojiAnimated?: boolean | null;
	}> | null;
	games?: Array<{
		applicationId?: string | null;
		activityLevel?: number | null;
		activityScore?: number | null;
	}> | null;
	features?: Array<string> | null;
	profileFeatures?: Array<string> | null;
	profileVisibility?: number | null;
	flags?: number | null;
	nsfwProperties?: Record<string, unknown> | null;
	keywords?: Array<string> | null;
	categories?: Array<Categorie> | null;
	primaryCategory?: Categorie | null;
	createdAt?: string | null;
	reasonsToJoin?: Array<{
		text?: string | null;
		emojiName?: string | null;
		emojiId?: string | null;
	}> | null;
	socialLinks?: Array<string> | null;
	about?: string | null;
	categoryIds?: Array<number> | null;
};
export type Trial = {
	days?: number | null;
	maxUsers?: number | null;
	activeUsers?: number | null;
};
export type DiscordInputs = {
	'discord.getAnnouncement': {
		channelId: string | number;
		messageId: string | number;
	};
	'discord.getApplication': {
		applicationId: string | number;
	};
	'discord.getGame': {
		applicationId: string | number;
	};
	'discord.getInvite': {
		code: string;
	};
	'discord.getServer': {
		serverId: string | number;
		include?: Array<'widget'> | string;
		announcements?: boolean;
	};
	'discord.getServerWidget': {
		serverId: string | number;
	};
	'discord.getTemplate': {
		code: string;
	};
	'discord.listAnnouncementIndex': {
		page?: number;
		cursor?: string;
	};
	'discord.listAnnouncements': {
		channelId: string | number;
	};
	'discord.listApplicationCollections': Record<string, never>;
	'discord.listApplicationIndex': {
		page?: number;
		cursor?: string;
	};
	'discord.listGameIndex': {
		page?: number;
		cursor?: string;
	};
	'discord.listServerIndex': {
		page?: number;
		cursor?: string;
	};
	'discord.listServers': {
		category?:
			| 'gaming'
			| 'music'
			| 'entertainment'
			| 'science-tech'
			| 'education';
		page?: number;
		cursor?: string;
	};
	'discord.listSimilarApplications': {
		applicationId: string | number;
		page?: number;
		cursor?: string;
	};
	'discord.listTrendingGames': {
		week?: string;
		category?:
			| 'adventure'
			| 'crafting'
			| 'fantasy'
			| 'fps'
			| 'horror'
			| 'indie'
			| 'mmo'
			| 'open-world'
			| 'rpg'
			| 'sandbox'
			| 'sci-fi'
			| 'shooter'
			| 'simulation'
			| 'sports'
			| 'story-rich'
			| 'strategy'
			| 'survival'
			| 'tactical';
		include?: Array<'weeks'> | string;
	};
	'discord.searchServers': {
		query: string;
		category?:
			| 'gaming'
			| 'music'
			| 'entertainment'
			| 'science-tech'
			| 'education';
		page?: number;
		cursor?: string;
	};
};
export type DiscordOutputs = {
	'discord.getAnnouncement': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		channelId?: string | null;
		server?: Server | null;
		channel?: {
			id?: string | null;
			name?: string | null;
			topic?: string | null;
		} | null;
		post?: Post | null;
	}>;
	'discord.getApplication': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		application?: Application | null;
		directoryStatus?:
			| 'included'
			| 'absent'
			| 'not_checked'
			| (string & {})
			| null;
	}>;
	'discord.getGame': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		game?: {
			applicationId?: string | null;
			name?: string | null;
			summary?: string | null;
			genres?: Array<string> | null;
			platforms?: Array<string> | null;
			publishers?: Array<string> | null;
			developers?: Array<string> | null;
			releaseDate?: string | null;
			rank30d?: number | null;
			links?: Array<{
				type?: number | null;
				label?: string | null;
				url?: string | null;
			}> | null;
			media?: {
				coverImageUrl?: string | null;
				bannerImageUrl?: string | null;
				screenshotUrls?: Array<string> | null;
				artworkUrls?: Array<string> | null;
			} | null;
			trailers?: Array<{
				id?: string | null;
				contentUrl?: string | null;
				thumbnailUrl?: string | null;
				width?: number | null;
				height?: number | null;
				mimeType?: string | null;
				uploadedAt?: string | null;
			}> | null;
			reviews?: {
				steam?: {
					rating?: number | null;
					ratingCount?: number | null;
					recentRating?: number | null;
					recentRatingCount?: number | null;
				} | null;
				opencritic?: {
					topCriticRating?: number | null;
					topCriticRatingCount?: number | null;
					tier?: number | null;
					url?: string | null;
				} | null;
			} | null;
			officialServer?: OfficialServer | null;
			trending?: Array<{
				name?: string | null;
				slug?: string | null;
				rank?: number | null;
				weekTrendingStreak?: number | null;
			}> | null;
			announcements?: {
				channel?: {
					id?: string | null;
					name?: string | null;
					topic?: string | null;
				} | null;
				messages?: Array<Post> | null;
			} | null;
		} | null;
	}>;
	'discord.getInvite': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		reason?: 'unknown_or_expired' | 'not_found' | (string & {}) | null | null;
		invite?: {
			code?: string | null;
			type?: 'guild' | 'group_dm' | 'friend' | 'unknown' | (string & {}) | null;
			expiresAt?: string | null;
			channel?: {
				id?: string | null;
				name?: string | null;
				type?: 'text' | 'announcement' | 'unknown' | (string & {}) | null;
				typeId?: number | null;
			} | null;
		} | null;
		server?: Server2 | null;
	}>;
	'discord.getServer': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		reason?: 'not_listed' | (string & {}) | null | null;
		listed?: boolean | null;
		server?: Server2 | null;
		invite?: Invite | null;
		subscriptions?: {
			storeDescription?: string | null;
			coverImage?: {
				id?: string | null;
				size?: number | null;
				mimeType?: string | null;
				width?: number | null;
				height?: number | null;
				applicationId?: string | null;
			} | null;
			coverImageUrl?: string | null;
			trailerUrl?: string | null;
			primaryColor?: string | null;
			purchaseInvite?: Invite | null;
			subscriberCount?: number | null;
			groups?: Array<{
				id?: string | null;
				name?: string | null;
				description?: string | null;
				applicationId?: string | null;
				tiers?: Array<{
					name?: string | null;
					description?: string | null;
					imageUrl?: string | null;
					roleId?: string | null;
					published?: boolean | null;
					archived?: boolean | null;
					price?: {
						amount?: number | null;
						currency?: string | null;
						interval?: number | null;
						intervalCount?: number | null;
						taxInclusive?: boolean | null;
					} | null;
					storePrices?: Record<string, unknown> | null;
					benefits?: Array<{
						text?: string | null;
						emojiName?: string | null;
						emojiId?: string | null;
						type?: number | null;
						channelId?: string | null;
					}> | null;
					trial?: Trial | null;
				}> | null;
			}> | null;
			trials?: Array<Trial> | null;
			benefitChannels?: Array<{
				id?: string | null;
				name?: string | null;
				type?: number | null;
			}> | null;
			benefitEmojis?: Array<{
				name?: string | null;
				id?: string | null;
				animated?: boolean | null;
			}> | null;
		} | null;
		announcements?: {
			channels?: Array<{
				id?: string | null;
				name?: string | null;
				topic?: string | null;
				messages?: Array<Post> | null;
			}> | null;
		} | null;
		widget?: {
			enabled?: boolean | null;
			server?: {
				id?: string | null;
				name?: string | null;
			} | null;
			online?: number | null;
			invite?: Invite2 | null;
			voiceChannels?: Array<{
				id?: string | null;
				name?: string | null;
				position?: number | null;
			}> | null;
			onlineSampleSize?: number | null;
		} | null;
	}>;
	'discord.getServerWidget': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		server?: {
			id?: string | null;
			name?: string | null;
		} | null;
		online?: number | null;
		invite?: Invite2 | null;
		voiceChannels?: Array<{
			id?: string | null;
			name?: string | null;
			position?: number | null;
		}> | null;
		onlineSampleSize?: number | null;
	}>;
	'discord.getTemplate': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		template?: {
			code?: string | null;
			name?: string | null;
			description?: string | null;
			usageCount?: number | null;
			creatorId?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			isDirty?: boolean | null;
			sourceServerId?: string | null;
			serializedSourceServer?: {
				name?: string | null;
				description?: string | null;
				region?: string | null;
				verificationLevel?: number | null;
				defaultMessageNotifications?: number | null;
				explicitContentFilter?: number | null;
				preferredLocale?: string | null;
				afkChannelId?: number | null;
				afkTimeout?: number | null;
				systemChannelId?: number | null;
				systemChannelFlags?: number | null;
				roles?: Array<{
					id?: number | null;
					name?: string | null;
					permissions?: string | null;
					color?: number | null;
					colors?: Record<string, unknown> | null;
					hoist?: boolean | null;
					mentionable?: boolean | null;
					icon?: string | null;
					unicodeEmoji?: string | null;
				}> | null;
				channels?: Array<{
					id?: number | null;
					type?: number | null;
					name?: string | null;
					position?: number | null;
					topic?: string | null;
					nsfw?: boolean | null;
					parentId?: number | null;
					bitrate?: number | null;
					userLimit?: number | null;
					rateLimitPerUser?: number | null;
					permissionOverwrites?: Array<Record<string, unknown>> | null;
					availableTags?: Array<Record<string, unknown>> | null;
					defaultAutoArchiveDuration?: number | null;
					iconEmoji?: Record<string, unknown> | null;
					themeColor?: number | null;
				}> | null;
			} | null;
		} | null;
	}>;
	'discord.listAnnouncementIndex': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		generatedAt?: string | null;
		entries?: Array<{
			type?: 'channel' | 'post' | (string & {}) | null;
			channelId?: string | null;
			messageId?: string | null;
			lastModified?: string | null;
		}> | null;
		totalUrls?: number | null;
		page?: {
			page?: number | null;
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
		limitReached?: boolean | null;
	}>;
	'discord.listAnnouncements': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		channel?: {
			id?: string | null;
			name?: string | null;
			topic?: string | null;
			server?: Server | null;
			messages?: Array<Post> | null;
			truncated?: boolean | null;
		} | null;
	}>;
	'discord.listApplicationCollections': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		collections?: Array<{
			id?: string | null;
			title?: string | null;
			description?: string | null;
			position?: number | null;
			items?: Array<{
				id?: string | null;
				position?: number | null;
				application?: Application | null;
			}> | null;
		}> | null;
	}>;
	'discord.listApplicationIndex': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		ids?: Array<string> | null;
		totalIds?: number | null;
		page?: {
			page?: number | null;
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
		limitReached?: boolean | null;
	}>;
	'discord.listGameIndex': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		generatedAt?: string | null;
		ids?: Array<string> | null;
		slugs?: Array<string> | null;
		totalIds?: number | null;
		page?: {
			page?: number | null;
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
		limitReached?: boolean | null;
	}>;
	'discord.listServerIndex': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		generatedAt?: string | null;
		ids?: Array<string> | null;
		slugs?: Array<string> | null;
		totalIds?: number | null;
		page?: {
			page?: number | null;
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
		limitReached?: boolean | null;
	}>;
	'discord.listServers': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		category?:
			| 'gaming'
			| 'music'
			| 'entertainment'
			| 'science-tech'
			| 'education'
			| (string & {})
			| null
			| null;
		results?: Array<Result> | null;
		page?: {
			page?: number | null;
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
		reachableSoFar?: number | null;
		limitReached?: boolean | null;
	}>;
	'discord.listSimilarApplications': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		applicationId?: string | null;
		applications?: Array<Application> | null;
		numPages?: number | null;
		page?: {
			page?: number | null;
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
		limitReached?: boolean | null;
	}>;
	'discord.listTrendingGames': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		requestedWeek?: string | null;
		category?:
			| 'adventure'
			| 'crafting'
			| 'fantasy'
			| 'fps'
			| 'horror'
			| 'indie'
			| 'mmo'
			| 'open-world'
			| 'rpg'
			| 'sandbox'
			| 'sci-fi'
			| 'shooter'
			| 'simulation'
			| 'sports'
			| 'story-rich'
			| 'strategy'
			| 'survival'
			| 'tactical'
			| (string & {})
			| null
			| null;
		week?: {
			date?: string | null;
			prevWeek?: string | null;
			nextWeek?: string | null;
			publishedAt?: string | null;
		} | null;
		weekFallback?: boolean | null;
		games?: Array<{
			rank?: number | null;
			applicationId?: string | null;
			name?: string | null;
			profileSlug?: string | null;
			description?: string | null;
			releaseDate?: string | null;
			totalPlayersChange?: number | null;
			streamingChange7d?: number | null;
			weekTrendingStreak?: number | null;
			coverImageUrl?: string | null;
			screenshotUrl?: string | null;
			serverCount?: number | null;
			categories?: Array<{
				name?: string | null;
				slug?: string | null;
				rank?: number | null;
			}> | null;
			officialServer?: OfficialServer | null;
		}> | null;
		siblings?: Array<{
			slug?: string | null;
			imageUrl?: string | null;
			games?: Array<{
				applicationId?: string | null;
				name?: string | null;
			}> | null;
		}> | null;
		weeks?: Array<{
			date?: string | null;
			category?: string | null;
			lastModified?: string | null;
		}> | null;
	}>;
	'discord.searchServers': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		query?: string | null;
		category?:
			| 'gaming'
			| 'music'
			| 'entertainment'
			| 'science-tech'
			| 'education'
			| (string & {})
			| null
			| null;
		results?: Array<Result> | null;
		page?: {
			page?: number | null;
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
		reachableSoFar?: number | null;
		limitReached?: boolean | null;
	}>;
};
