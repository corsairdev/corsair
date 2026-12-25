import { FileInputSchema } from 'corsair/http';
import { z } from 'zod';

// A day that the calendar does not have, such as 2027-02-30, is refused.
const when = z.string().refine((text) => {
	const day =
		/^(?<year>\d{4})-(?<month>\d\d)-(?<date>\d\d)/.exec(text)?.groups ??
		/^(?<month>\d\d)-(?<date>\d\d)-(?<year>\d{4})/.exec(text)?.groups;
	if (!day) return true;
	const { year, month, date } = day;
	const real = new Date(
		Date.UTC(Number(year), Number(month) - 1, Number(date)),
	);
	return (
		real.getUTCMonth() + 1 === Number(month) &&
		real.getUTCDate() === Number(date)
	);
}, 'This day does not exist');
// The vendor leaves the shape of these objects open: customers and integrations name the keys.
const map = z.record(z.string(), z.json());

const agentRecord = z.looseObject({
	messageText: z.string().nullish(),
	messageBackground: z.string().nullish(),
});
const mobileRecord = z.looseObject({
	position: z.string().nullish(),
	show: z.boolean().nullish(),
});
const policyRecord = z.looseObject({
	text: z.string().nullish(),
	url: z.string().nullish(),
});
const actionsRecord = z.looseObject({
	accept: z.string().nullish(),
	reject: z.string().nullish(),
});
const formRecord = z.looseObject({
	aiLabeling: z.boolean().nullish(),
	message: z.string().nullish(),
	policy: policyRecord.nullish(),
	actions: actionsRecord.nullish(),
});
const widgetUsPrivacyShieldStateRecord = z.looseObject({
	enabled: z.boolean().nullish(),
	form: formRecord.nullish(),
});
const widgetCardsRecord = z.looseObject({
	id: z.string().nullish(),
	type: z.string().nullish(),
	enabled: z.boolean().nullish(),
	content: map.nullish(),
});
const awayRecord = z.looseObject({
	minimizedText: z.string().nullish(),
	cards: z.array(widgetCardsRecord).nullish(),
	header: z.array(z.string()).nullish(),
	body: z.array(z.string()).nullish(),
});
const agentInput = z.strictObject({
	messageText: z.string().optional().describe('Widget agent text hex color'),
	messageBackground: z
		.string()
		.optional()
		.describe('Widget agent backkground hex color'),
});
const mobileInput = z.strictObject({
	position: z
		.enum(['br', 'bl', 'tr', 'tl', 'cr', 'cl'])
		.optional()
		.describe("Widget's position on mobile"),
	show: z.boolean().optional().describe('Show widget on mobile'),
});
const policyInput = z.strictObject({
	text: z.string().optional().describe('Widget consent form policy text'),
	url: z.string().optional().describe('Widget consent form policy url'),
});
const actionsInput = z.strictObject({
	accept: z.string().optional().describe('Widget consent form accept text'),
	reject: z.string().optional().describe('Widget consent form reject text'),
});
const widgetUsPrivacyShieldStateInput = z.strictObject({
	enabled: z
		.boolean()
		.optional()
		.describe(
			'Enable the US consent form (global master switch on default, per-state override on a state)',
		),
	form: z
		.strictObject({
			aiLabeling: z
				.boolean()
				.optional()
				.describe('Enable AI-disclosure labelling'),
			message: z.string().optional().describe('US consent form message'),
			policy: policyInput
				.optional()
				.describe('US consent form policy settings'),
			actions: actionsInput
				.optional()
				.describe('US consent form actions settings'),
		})
		.optional()
		.describe('US consent form settings; unset fields inherit from default'),
});
const dataRecord = z.looseObject({
	id: z.string().nullish(),
	name: z.string().nullish(),
});
const socialProfilesInput = z.strictObject({
	facebook: z.string().optional().describe('Facebook URL or empty string'),
	twitter: z.string().optional().describe('Twitter handle or empty string'),
	instagram: z.string().optional().describe('Instagram handle or empty string'),
	linkedin: z.string().optional().describe('LinkedIn URL or empty string'),
});
const nameRecord = z.looseObject({
	first: z.string().nullish(),
	last: z.string().nullish(),
});
const socialProfilesRecord = z.looseObject({
	facebook: z.string().nullish(),
	twitter: z.string().nullish(),
	instagram: z.string().nullish(),
	linkedin: z.string().nullish(),
});
const liveChatRecord = z.looseObject({
	first: z.string().nullish(),
	latest: z.string().nullish(),
	count: z.number().nullish(),
});
const personRecord = z.looseObject({
	id: z.string().nullish(),
	name: nameRecord.nullish(),
	jobTitle: z.string().nullish(),
	primaryEmail: z.string().nullish(),
	emails: z.array(z.string()).nullish(),
	primaryPhone: z.string().nullish(),
	phones: z.array(z.string()).nullish(),
	avatar: z
		.looseObject({ type: z.string().nullish(), link: z.string().nullish() })
		.nullish(),
	socialProfiles: socialProfilesRecord.nullish(),
	tags: z
		.array(
			z.union([
				z.string(),
				z.looseObject({ id: z.string().nullish(), name: z.string().nullish() }),
			]),
		)
		.nullish(),
	organizationId: z.string().nullish(),
	organization: dataRecord.nullish(),
	relevance: z.number().nullish(),
	userId: z.string().nullish(),
	device: z
		.looseObject({
			ip: z.string().nullish(),
			browser: z.string().nullish(),
			os: z.string().nullish(),
		})
		.nullish(),
	location: z
		.looseObject({
			continent: z.string().nullish(),
			country: z.string().nullish(),
			cityId: z.string().nullish(),
			cityName: z.string().nullish(),
			regionId: z.string().nullish(),
			regionName: z.string().nullish(),
			point: z.string().nullish(),
		})
		.nullish(),
	webSession: z
		.looseObject({
			first: z.string().nullish(),
			latest: z.string().nullish(),
			count: z.number().nullish(),
			pageViews: z.number().nullish(),
			timeSpent: z.number().nullish(),
		})
		.nullish(),
	liveChat: liveChatRecord.nullish(),
	ticket: liveChatRecord.nullish(),
	firstSeenOn: z.string().nullish(),
	lastSeenOn: z.string().nullish(),
	customAttributes: map.nullish(),
	customEvents: z.record(z.string(), liveChatRecord.nullable()).nullish(),
	createdOn: z.string().nullish(),
	updatedOn: z.string().nullish(),
});
const sortInput = z.strictObject({
	attribute: z.string().describe('Data attribute to sort by'),
	order: z.enum(['asc', 'desc']).describe('Sort order'),
});
const warningsRecord = z.looseObject({
	unknownFields: z.array(z.string()).nullish(),
});
const emailInput = z.strictObject({
	value: z.string().describe('Email address'),
	primary: z.boolean().describe('Whether the value should be primary'),
});
const updateInput = z.strictObject({
	email: z.string().optional().describe('New email address'),
	primary: z
		.boolean()
		.optional()
		.describe('If true, set the new email as primary'),
});
const updateInput2 = z.strictObject({
	phone: z.string().optional().describe('New phone number'),
	primary: z
		.boolean()
		.optional()
		.describe('If true, set the new phone as primary'),
});
const optionRecord = z.looseObject({
	id: z.string().nullish(),
	label: z.string().nullish(),
});
const dataAttributeRecord = z.looseObject({
	id: z.string().nullish(),
	key: z.string().nullish(),
	object: z.string().nullish(),
	fullPath: z.string().nullish(),
	dataType: z.string().nullish(),
	label: z.string().nullish(),
	writable: z.boolean().nullish(),
	options: z.array(optionRecord).nullish(),
	createdOn: z.string().nullish(),
});
const organizationRecord = z.looseObject({
	id: z.string().nullish(),
	name: z.string().nullish(),
	logo: z
		.looseObject({ type: z.string().nullish(), link: z.string().nullish() })
		.nullish(),
	primaryEmail: z.string().nullish(),
	emails: z.array(z.string()).nullish(),
	primaryPhone: z.string().nullish(),
	phones: z.array(z.string()).nullish(),
	website: z.string().nullish(),
	socialProfiles: socialProfilesRecord.nullish(),
	tags: z
		.array(
			z.union([
				z.string(),
				z.looseObject({ id: z.string().nullish(), name: z.string().nullish() }),
			]),
		)
		.nullish(),
	customAttributes: map.nullish(),
	relevance: z.number().nullish(),
	createdOn: z.string().nullish(),
	updatedOn: z.string().nullish(),
});
const noteRecord = z.looseObject({
	id: z.string().nullish(),
	personId: z.string().nullish(),
	organizationId: z.string().nullish(),
	content: z.string().nullish(),
	createdBy: z
		.looseObject({ id: z.string().nullish(), type: z.string().nullish() })
		.nullish(),
	updatedBy: z
		.looseObject({ id: z.string().nullish(), type: z.string().nullish() })
		.nullish(),
	createdOn: z.string().nullish(),
	updatedOn: z.string().nullish(),
});
const visitorRecord = z.looseObject({
	id: z.string().nullish(),
	name: z.string().nullish(),
	email: z.string().nullish(),
});
const locationRecord = z.looseObject({
	countryCode: z.string().nullish(),
	city: z.string().nullish(),
});
const messageRecord = z.looseObject({
	sender: z
		.looseObject({
			t: z.string().nullish(),
			n: z.string().nullish(),
			id: z.string().nullish(),
		})
		.nullish(),
	type: z.string().nullish(),
	msg: z.string().nullish(),
	data: map.nullish(),
	attchs: z
		.array(
			z.union([
				z.looseObject({
					type: z.string().nullish(),
					content: z
						.looseObject({
							options: z
								.array(z.looseObject({ text: z.string().nullish() }))
								.nullish(),
						})
						.nullish(),
				}),
				z.looseObject({
					type: z.string().nullish(),
					content: z
						.looseObject({
							file: z
								.looseObject({
									url: z.string().nullish(),
									name: z.string().nullish(),
									mimeType: z.string().nullish(),
									size: z.number().nullish(),
									extension: z.string().nullish(),
								})
								.nullish(),
						})
						.nullish(),
				}),
				z.looseObject({ type: z.string().nullish() }),
			]),
		)
		.nullish(),
	time: z.string().nullish(),
});
const requesterRecord = z.looseObject({
	email: z.string().nullish(),
	name: z.string().nullish(),
});
const creatorRecord = z.looseObject({
	id: z.string().nullish(),
	type: z.string().nullish(),
	name: z.string().nullish(),
});
const assigneeRecord = z.looseObject({
	id: z.string().nullish(),
	type: z.string().nullish(),
	name: z.string().nullish(),
});
const dataRecord2 = z.looseObject({
	propertyId: z.string().nullish(),
	tabId: z.string().nullish(),
	type: z.string().nullish(),
	subType: z.string().nullish(),
	position: z.number().nullish(),
	enabled: z.boolean().nullish(),
	label: z.string().nullish(),
	content: z.string().nullish(),
	parent: z.string().nullish(),
	icon: z
		.looseObject({ type: z.string().nullish(), value: z.string().nullish() })
		.nullish(),
});
const metadataInput = z.strictObject({
	banner: z
		.strictObject({
			type: z.literal('url').describe('Banner content type'),
			content: z
				.string()
				.describe(
					'Content for the given type. For url type, the value must be a valid URL.',
				),
		})
		.nullable()
		.optional()
		.describe(
			'Meta image for the Article. On update, can be set to null to remove the banner.',
		),
	description: z
		.string()
		.optional()
		.describe('Meta description for the Article'),
});
const contentInput = z.strictObject({
	type: z.literal('header').describe('Type of content'),
	content: z.strictObject({
		text: z.string().describe('Text content'),
		heading: z.enum(['h2', 'h3', 'h4', 'h5', 'h6']).describe('Heading'),
		color: z
			.string()
			.optional()
			.describe('Color hex code e.g. #ddd or #dddddd.'),
	}),
});
const contentInput2 = z.strictObject({
	type: z.literal('paragraph').describe('Type of content'),
	content: z.strictObject({
		text: z.string().describe('Text content'),
		color: z
			.string()
			.optional()
			.describe('Color hex code e.g. #ddd or #dddddd.'),
		backgroundColor: z
			.string()
			.optional()
			.describe(
				'Background color for paragraph, hex code e.g. #ddd or #dddddd',
			),
		size: z.number().int().optional().describe('Font size. Min: 8, Max: 48'),
	}),
});
const contentInput3 = z.strictObject({
	type: z.literal('image').describe('Type of content'),
	content: z.strictObject({
		url: z.string().describe('URL of image'),
		alignment: z
			.enum(['left', 'center', 'right'])
			.optional()
			.describe('Image alignment from: left, center, right'),
	}),
});
const contentInput4 = z.strictObject({
	type: z.literal('code').describe('Type of content'),
	content: z.strictObject({
		text: z.string().describe('Text content'),
		mime: z.string().optional().describe('Coding language mime-types'),
	}),
});
const contentInput5 = z.strictObject({
	type: z.literal('video').describe('Type of content'),
	content: z.strictObject({
		url: z.string().describe('URL of video'),
		source: z
			.enum(['youtube', 'vimeo', 'dailymotion', 'selfhosted'])
			.describe('Video hosting provider'),
		options: z
			.strictObject({
				startTime: when.describe('Start time of video'),
				endTime: when.optional().describe('End time of video'),
				autoplay: z.boolean().describe('To autoplay video'),
				mobile: z.boolean().describe('To show video on mobile devices'),
				mute: z.boolean().describe('To start video muted'),
				controls: z.boolean().optional().describe('To show video controls'),
				loop: z.boolean().optional().describe('To loop video'),
				branding: z.boolean().optional().describe('To show brand info'),
				privacy: z.boolean().optional().describe('To show private video'),
				controlsColor: z
					.string()
					.optional()
					.describe('Color for controls, e.g. #ddd or #dddddd'),
				introTitle: z.boolean().optional().describe('To show intro title'),
				introPortrait: z
					.boolean()
					.optional()
					.describe('To show intro in portrait mode'),
				introByLine: z.boolean().optional().describe('To show intro by line'),
				info: z.boolean().optional().describe('To show video info'),
				logo: z.boolean().optional().describe('To show logo of brand'),
			})
			.optional()
			.describe('Options object as per video source'),
	}),
});
const contentInput6 = z.strictObject({
	type: z.literal('divider').describe('Type of content'),
	content: z.strictObject({
		type: z
			.enum(['line-min', 'line-full', 'dotted-full', 'blank'])
			.describe('The desired divider type'),
		height: z
			.number()
			.int()
			.optional()
			.describe(
				'The height for the divider. Only applicable to blank divider type. Min: 5, Max: 120',
			),
		color: z
			.string()
			.optional()
			.describe('Color hex code e.g. #ddd or #dddddd.'),
	}),
});
const contentInput7 = z.strictObject({
	type: z.literal('table').describe('Type of content'),
	content: z.strictObject({
		rows: z
			.number()
			.int()
			.describe('Desired number of rows for the table. Min: 1, Max: 100'),
		columns: z
			.number()
			.int()
			.describe('Desired number of columns for the table. Min: 1, Max: 20'),
		color: z
			.string()
			.optional()
			.describe('Color hex code e.g. #ddd or #dddddd.'),
		backgroundColor: z
			.string()
			.optional()
			.describe('Background color for table, hex code e.g. #ddd or #dddddd'),
		head: z
			.strictObject({
				cells: z
					.array(
						z.strictObject({
							value: z.string().optional().describe('Table cell value'),
						}),
					)
					.optional()
					.describe('List of cell objects'),
			})
			.nullable()
			.optional()
			.describe('Table header'),
		body: z
			.array(
				z.strictObject({
					cells: z.array(map).optional().describe('List of cell objects'),
				}),
			)
			.describe('Table body'),
	}),
});
const metaInput = z.strictObject({
	visibility: z
		.enum(['private', 'public'])
		.optional()
		.describe('Article visibility setting'),
	categories: z
		.array(
			z.strictObject({
				id: z.string().min(1).describe('ID of category'),
				name: z.string().optional().describe('Name of the category'),
				primary: z
					.boolean()
					.describe('Flag to determine if category is primary'),
			}),
		)
		.optional(),
	relatedArticles: z
		.array(
			z.strictObject({
				id: z.string().min(1).describe('ID of article.'),
				title: z.string().describe('Title of article.'),
			}),
		)
		.optional(),
});
const feedbackRecord = z.looseObject({
	upvotes: z.number().nullish(),
	downvotes: z.number().nullish(),
	total: z.number().nullish(),
});
const createdAtInput = z.strictObject({
	from: z.string().describe('Filter by start date (inclusive)'),
	to: z.string().describe('Filter by end date (exclusive)'),
});
const kbArticleFiltersDateInput = z.strictObject({
	from: z.string().optional().describe('Filter by start date (inclusive)'),
	to: z.string().optional().describe('Filter by end date (exclusive)'),
});
const categorieRecord = z.looseObject({
	id: z.string().nullish(),
	primary: z.boolean().nullish(),
	name: z.string().nullish(),
});
const metaInput2 = z.strictObject({
	icon: z
		.strictObject({
			type: z
				.literal('predefined')
				.describe('The type of icon that will be provided.'),
			content: z
				.string()
				.describe('The icon from the list of available icons.'),
		})
		.nullable()
		.optional()
		.describe('Icon of choice for the category.'),
	parent: z
		.string()
		.nullable()
		.optional()
		.describe('Parent category ID. null for root category.'),
	position: z
		.number()
		.int()
		.optional()
		.describe('The position of the category from the list.'),
});
const iconRecord = z.looseObject({
	type: z.string().nullish(),
	content: z.string().nullish(),
});
const kbSettingsImageRecord = z.looseObject({
	type: z.string().nullish(),
	content: z.string().nullish(),
});
const kbSettingsImageInput = z.strictObject({
	type: z
		.literal('file')
		.optional()
		.describe(
			'The type for the uploaded content. Currently file is the only supported type.',
		),
	content: z
		.string()
		.optional()
		.describe('Content will be the path where it was uploaded.'),
});
const siteRecord = z.looseObject({
	id: z.string().nullish(),
	ticketForm: z
		.looseObject({
			title: z.string().nullish(),
			nameLabel: z.string().nullish(),
			emailLabel: z.string().nullish(),
			subjectLabel: z.string().nullish(),
			messageLabel: z.string().nullish(),
			enabled: z.boolean().nullish(),
			additionalFields: z
				.array(
					z.looseObject({
						type: z.string().nullish(),
						label: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	language: z.string().nullish(),
	primary: z.boolean().nullish(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	header: z.string().nullish(),
	banner: z
		.looseObject({
			title: z.string().nullish(),
			subtitle: z.string().nullish(),
		})
		.nullish(),
	enabled: z.boolean().nullish(),
	widgetId: z.string().nullish(),
});
const messagesRecord = z.looseObject({
	min: z.number().nullish(),
	max: z.number().nullish(),
	avg: z.number().nullish(),
	total: z.number().nullish(),
});
const reponseTimeRecord = z.looseObject({
	min: z.number().nullish(),
	max: z.number().nullish(),
	avg: z.number().nullish(),
});
const queryInput = z.strictObject({
	startTime: when.describe('Start time (Format : datetime)'),
	endTime: when.describe('End time (Format : datetime)'),
	timezone: z
		.number()
		.int()
		.optional()
		.describe(
			'Timezone offset in minutes. Multiple of 15 (Default : 0 translates to +00:00, Min : -720, Max : 840)',
		),
	granularity: z
		.enum(['hour', 'day', 'week', 'month'])
		.optional()
		.describe('Histogram scale. (Default : day)'),
	tags: z.array(z.string()).optional().describe('Tags filter'),
	assignee: z
		.array(z.string())
		.optional()
		.describe(
			'Assignee filter. The array can be combination of agent ids and/or department ids',
		),
});

export const tawktoEndpointInputSchemas = {
	'properties.createSite': z.strictObject({
		name: z.string().describe('Name of the new property'),
		uri: z.string().optional().describe('Domain URI for the new property'),
		lang: z.string().optional().describe('Language code values'),
	}),
	'properties.get': z.strictObject({
		propertyId: z.string().min(1).describe('Id of property'),
		fields: z
			.strictObject({
				settings: z
					.boolean()
					.optional()
					.describe(
						'Should property settings be returned (only valid value is true, should not be set otherwise)',
					),
				agents: z
					.boolean()
					.optional()
					.describe(
						'Should agent information be returned (only valid value is true, should not be set otherwise. Will require members_read scope)',
					),
				widgets: z
					.boolean()
					.optional()
					.describe(
						'Should widget information be returned (only valid value is true, should not be set otherwise. Will require widgets_read scope)',
					),
				assets: z
					.boolean()
					.optional()
					.describe(
						'Should assets information be returned (only valid value is true, should not be set otherwise.)',
					),
				createdOn: z
					.boolean()
					.optional()
					.describe(
						'Should property creation time be returned (only valid value is true, should not be set otherwise)',
					),
			})
			.optional(),
	}),
	'properties.list': z.strictObject({
		type: z
			.enum(['business', 'profile'])
			.optional()
			.describe('Type to filter property to'),
		enabled: z
			.boolean()
			.optional()
			.describe('Enabled state to filter properties to'),
	}),
	'widgets.create': z.strictObject({
		propertyId: z
			.string()
			.min(1)
			.describe('ID of property to where the widgets belongs'),
		widget: z
			.strictObject({
				type: z.enum(['embed', 'inline']).optional().describe('Type of widget'),
				name: z.string().describe('Name of widget'),
				language: z.string().optional().describe('Language code values'),
			})
			.describe('Settings for the widget'),
	}),
	'widgets.addCard': z.strictObject({
		propertyId: z.string().min(1).describe('Property id'),
		widgetId: z.string().min(1).describe('Widget id'),
		state: z
			.enum(['online', 'away', 'prechat', 'offline'])
			.describe('Widget state'),
		card: z
			.strictObject({
				type: z
					.enum([
						'agents',
						'logo',
						'heading',
						'text',
						'image',
						'video',
						'kb-search',
						'kb-featured-articles',
						'kb-featured-article',
						'chat',
						'form',
					])
					.describe('Card type'),
				section: z.enum(['header', 'body']).describe('Card section'),
				position: z.number().int().optional().describe('Card position'),
				enabled: z.boolean().optional().describe('Card enabled'),
				content: map.describe(
					'What the card shows, by type. agents: agentIds. heading and text: value. logo and image: image {type, content}. video: url, source, config. kb-search: siteId. kb-featured-articles: siteId with articleIds or categoryId.',
				),
			})
			.describe('Card to be added in a widget'),
	}),
	'widgets.removeCard': z.strictObject({
		propertyId: z.string().min(1).describe('Property id'),
		widgetId: z.string().min(1).describe('Widget id'),
		cardId: z.string().min(1).describe('Card id'),
		state: z
			.enum(['online', 'away', 'prechat', 'offline'])
			.describe('Widget state'),
	}),
	'widgets.updateCard': z.strictObject({
		propertyId: z.string().min(1).describe('Property id'),
		widgetId: z.string().min(1).describe('Widget id'),
		cardId: z.string().min(1).describe('Card id'),
		state: z
			.enum(['online', 'away', 'prechat', 'offline'])
			.describe('Widget state'),
		card: z
			.strictObject({
				section: z.enum(['header', 'body']).optional().describe('Card section'),
				position: z.number().int().optional().describe('Card position'),
				enabled: z.boolean().optional().describe('Card enabled'),
				content: map
					.optional()
					.describe(
						'What the card shows, by type. agents: agentIds. heading and text: value. logo and image: image {type, content}. video: url, source, config. kb-search: siteId. kb-featured-articles: siteId with articleIds or categoryId.',
					),
			})
			.describe('Card to be updated in a widget'),
	}),
	'widgets.get': z.strictObject({
		propertyId: z
			.string()
			.min(1)
			.describe('ID of property to where the widgets belongs'),
		widgetId: z.string().min(1).describe('ID of widgets to retrieve'),
		fields: z
			.array(
				z.enum([
					'id',
					'propertyId',
					'name',
					'type',
					'enabled',
					'version',
					'language',
					'sessionShareable',
					'minimized',
					'maximized',
					'bubble',
					'theme',
					'notification',
					'behavior',
					'visibility',
					'features',
					'components',
					'consent',
					'usPrivacyShield',
					'scheduler',
					'restrictions',
					'states',
				]),
			)
			.optional(),
	}),
	'widgets.getGlobalSettings': z.strictObject({
		propertyId: z
			.string()
			.min(1)
			.describe('Id of property to retrieve settings for'),
	}),
	'widgets.updateGlobalSettings': z.strictObject({
		propertyId: z.string().min(1).describe('Property id'),
		settings: z
			.strictObject({
				secureJsAPI: z
					.boolean()
					.optional()
					.describe('Should widget work with secure JS API enabled'),
			})
			.describe('Settings to be updated (at least one required)'),
	}),
	'widgets.remove': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property'),
		widgetId: z.string().min(1).describe('ID of widget of the property'),
	}),
	'widgets.update': z.strictObject({
		widgetId: z.string().min(1).describe('Widget Id'),
		propertyId: z.string().min(1).describe('Property Id'),
		widget: z
			.strictObject({
				name: z.string().optional().describe('Widget name'),
				enabled: z.boolean().optional().describe('Enable widget flag'),
				language: z.string().optional().describe('Language code values'),
				sessionShareable: z
					.boolean()
					.optional()
					.describe('Enable widget session shareable flag'),
				minimized: z
					.strictObject({
						desktop: z
							.strictObject({
								type: z
									.enum(['rectangle', 'round'])
									.optional()
									.describe('Widget minimized desktop type'),
								height: z
									.number()
									.int()
									.optional()
									.describe(
										'Required for type rectangle. Widget minimized desktop height. Either a constant value of 0 or minimum of 40.',
									),
								width: z
									.number()
									.int()
									.optional()
									.describe(
										'Required for type rectangle. Widget minimized desktop width. Either a constant value of 0 or minimum of 126.',
									),
								borderRadiusTop: z
									.number()
									.int()
									.optional()
									.describe(
										'Required for type rectangle. Widget minimized desktop border radius top. Minimum of 0.',
									),
								borderRadiusBottom: z
									.number()
									.int()
									.optional()
									.describe(
										'Required for type rectangle. Widget minimized desktop border radius bottom. Minimum of 0.',
									),
							})
							.optional()
							.describe('Widget minimized desktop configuration'),
						mobile: z
							.strictObject({
								type: z
									.enum(['round', 'rectangle'])
									.optional()
									.describe('Widget minimized mobile type'),
							})
							.optional()
							.describe('Widget minimized mobile configuration'),
					})
					.optional()
					.describe('Settings for widget minimized'),
				maximized: z
					.strictObject({
						desktop: z
							.strictObject({
								height: z
									.number()
									.int()
									.optional()
									.describe(
										'Widget maximized desktop height. Either a constant value of 0 or minimum of 330.',
									),
								width: z
									.number()
									.int()
									.optional()
									.describe(
										'Widget maximized desktop width. Either a constant value of 0 or minimum of 280.',
									),
							})
							.optional()
							.describe('Widget maximized desktop configuration'),
					})
					.optional()
					.describe('Settings for widget maximized'),
				theme: z
					.strictObject({
						header: z
							.strictObject({
								text: z
									.string()
									.optional()
									.describe('Widget header text hex color'),
								background: z
									.string()
									.optional()
									.describe('Widget header backkground hex color'),
							})
							.optional()
							.describe('Widget header theme'),
						agent: agentInput.optional().describe('Widget agent theme'),
						visitor: agentInput.optional().describe('Widget visitor theme'),
					})
					.optional()
					.describe("Color settings for widget's theme"),
				notification: z
					.strictObject({
						all: z
							.strictObject({
								estimatedWaitTime: z
									.boolean()
									.optional()
									.describe('Show the estimated wait time flag'),
								sound: z.boolean().optional().describe('Enable sound flag'),
								agentTyping: z
									.boolean()
									.optional()
									.describe('Show agent typing flag'),
								visitorTyping: z
									.boolean()
									.optional()
									.describe('Show visitor typing flag'),
								tab: z.boolean().optional().describe('Show tab indicator flag'),
							})
							.optional()
							.describe('Widget generic notifications'),
						desktop: z
							.strictObject({
								preview: z
									.boolean()
									.optional()
									.describe('Show preview on desktop flag'),
							})
							.optional()
							.describe('Widget desktop notifications'),
						mobile: z
							.strictObject({
								preview: z
									.boolean()
									.optional()
									.describe('Show preview on desktop flag'),
							})
							.optional()
							.describe('Widget mobile notifications'),
					})
					.optional()
					.describe('Settings for widget notifications'),
				behavior: z
					.strictObject({
						click: z
							.enum(['max', 'pop', 'slide'])
							.optional()
							.describe(
								'Widget click behavior. max - maximize widget, pop - pops widget to pop-up, and slide - comes out from the sidebar at full height',
							),
					})
					.optional()
					.describe("Settings for the widget's behavior"),
				visibility: z
					.strictObject({
						all: z
							.strictObject({
								showWhenOffline: z
									.boolean()
									.optional()
									.describe('Show widget when offline'),
							})
							.optional()
							.describe("Widget's generic visibility settings"),
						mobile: mobileInput
							.optional()
							.describe("Widget's mobile visibility settings"),
						desktop: mobileInput
							.optional()
							.describe("Widget's desktop visibility settings"),
					})
					.optional()
					.describe("Settings for widget's visibility location"),
				features: z
					.strictObject({
						emoji: z
							.boolean()
							.optional()
							.describe('Enable widget emoji feature flag'),
						uploads: z
							.boolean()
							.optional()
							.describe('Enable widget upload feature flag'),
						rating: z
							.boolean()
							.optional()
							.describe('Enable widget rating feature flag'),
						transcript: z
							.boolean()
							.optional()
							.describe('Enable widget email transcript feature flag'),
					})
					.optional()
					.describe('Settings for availble widget features'),
				components: z
					.strictObject({
						liveChat: z
							.boolean()
							.optional()
							.describe('Enable live chat component flag'),
						kb: z
							.boolean()
							.optional()
							.describe('Enable knowledge base component flag'),
						webrtc: z
							.boolean()
							.optional()
							.describe('Enable webrtc component flag'),
					})
					.optional()
					.describe('Settings for widget components'),
				consent: z
					.strictObject({
						enabled: z
							.boolean()
							.optional()
							.describe('Enable widget consent flag'),
						form: z
							.strictObject({
								target: z
									.enum(['europe', 'all'])
									.optional()
									.describe('Widget consent form target'),
								message: z
									.string()
									.optional()
									.describe('Widget consent form message'),
								policy: policyInput
									.optional()
									.describe('Widget consent form policy settings'),
								actions: actionsInput
									.optional()
									.describe('Widget consent form actions settings'),
								aiLabeling: z
									.boolean()
									.optional()
									.describe(
										'AI disclosure toggle for the GDPR consent form. Defaults to false if omitted',
									),
							})
							.optional()
							.describe('Widget consent form settings'),
					})
					.optional()
					.describe("Settings for widget's consent"),
				usPrivacyShield: z
					.strictObject({
						default: widgetUsPrivacyShieldStateInput
							.optional()
							.describe(
								'US consent settings for default or a single state. State entries inherit any unset field from default, whose form must be complete when provided.',
							),
						CA: widgetUsPrivacyShieldStateInput
							.optional()
							.describe(
								'US consent settings for default or a single state. State entries inherit any unset field from default, whose form must be complete when provided.',
							),
						CT: widgetUsPrivacyShieldStateInput
							.optional()
							.describe(
								'US consent settings for default or a single state. State entries inherit any unset field from default, whose form must be complete when provided.',
							),
						DE: widgetUsPrivacyShieldStateInput
							.optional()
							.describe(
								'US consent settings for default or a single state. State entries inherit any unset field from default, whose form must be complete when provided.',
							),
						FL: widgetUsPrivacyShieldStateInput
							.optional()
							.describe(
								'US consent settings for default or a single state. State entries inherit any unset field from default, whose form must be complete when provided.',
							),
						IL: widgetUsPrivacyShieldStateInput
							.optional()
							.describe(
								'US consent settings for default or a single state. State entries inherit any unset field from default, whose form must be complete when provided.',
							),
						MA: widgetUsPrivacyShieldStateInput
							.optional()
							.describe(
								'US consent settings for default or a single state. State entries inherit any unset field from default, whose form must be complete when provided.',
							),
						MD: widgetUsPrivacyShieldStateInput
							.optional()
							.describe(
								'US consent settings for default or a single state. State entries inherit any unset field from default, whose form must be complete when provided.',
							),
						MI: widgetUsPrivacyShieldStateInput
							.optional()
							.describe(
								'US consent settings for default or a single state. State entries inherit any unset field from default, whose form must be complete when provided.',
							),
						MT: widgetUsPrivacyShieldStateInput
							.optional()
							.describe(
								'US consent settings for default or a single state. State entries inherit any unset field from default, whose form must be complete when provided.',
							),
						NH: widgetUsPrivacyShieldStateInput
							.optional()
							.describe(
								'US consent settings for default or a single state. State entries inherit any unset field from default, whose form must be complete when provided.',
							),
						NV: widgetUsPrivacyShieldStateInput
							.optional()
							.describe(
								'US consent settings for default or a single state. State entries inherit any unset field from default, whose form must be complete when provided.',
							),
						OR: widgetUsPrivacyShieldStateInput
							.optional()
							.describe(
								'US consent settings for default or a single state. State entries inherit any unset field from default, whose form must be complete when provided.',
							),
						PA: widgetUsPrivacyShieldStateInput
							.optional()
							.describe(
								'US consent settings for default or a single state. State entries inherit any unset field from default, whose form must be complete when provided.',
							),
						WA: widgetUsPrivacyShieldStateInput
							.optional()
							.describe(
								'US consent settings for default or a single state. State entries inherit any unset field from default, whose form must be complete when provided.',
							),
					})
					.optional()
					.describe(
						'US state two-party-consent settings, keyed by default plus the 14 state codes (CA, CT, DE, FL, IL, MA, MD, MI, MT, NH, NV, OR, PA, WA). The global on/off lives in default.enabled;',
					),
				scheduler: z
					.strictObject({
						enabled: z
							.boolean()
							.optional()
							.describe('Enable widget scheduler flag'),
						config: z
							.strictObject({
								timezone: z.string().optional().describe('Timezone'),
								schedule: z
									.array(
										z.strictObject({
											day: z
												.number()
												.int()
												.optional()
												.describe(
													'Day of the week (0 - Sunday, 6 - Saturday) objects in array are sorted by day lowest to highest.',
												),
											start: z
												.number()
												.int()
												.optional()
												.describe(
													'Start time in minutes, min of 0, max of 1440, must be multiple of 15',
												),
											end: z
												.number()
												.int()
												.optional()
												.describe(
													'End time in minutes, min of start time, max of 1440 must be multiple of 15',
												),
										}),
									)
									.optional()
									.describe('Widget schedules'),
							})
							.optional()
							.describe('Widget scheduler configuration'),
					})
					.optional()
					.describe('Settings for the widget scheduler'),
				restrictions: z
					.strictObject({
						country: z
							.strictObject({
								enabled: z
									.boolean()
									.optional()
									.describe('Enable widget country restrictions flag'),
								conditions: z
									.strictObject({
										mode: z
											.boolean()
											.optional()
											.describe(
												'Restriction mode. true if whitelist, false if blacklist',
											),
										items: z
											.array(z.string())
											.optional()
											.describe('Allowed/restricted countries'),
									})
									.optional()
									.describe('Country restriction conditions'),
							})
							.optional()
							.describe('Countries that can be whitelisted or blacklisted'),
						url: z
							.strictObject({
								enabled: z
									.boolean()
									.optional()
									.describe('Enable widget url restrictions flag'),
								conditions: z
									.strictObject({
										allow: z
											.array(z.string())
											.optional()
											.describe('Allowed Urls'),
										deny: z
											.array(z.string())
											.optional()
											.describe('Denied Urls'),
									})
									.optional()
									.describe('Country restriction conditions'),
							})
							.optional()
							.describe('Urls that can be whitelisted or blacklisted'),
						platform: z
							.strictObject({
								enabled: z
									.boolean()
									.optional()
									.describe('Enable widget platform restrictions flag'),
								conditions: z
									.strictObject({
										mode: z
											.boolean()
											.optional()
											.describe(
												'Restriction mode. true if whitelist, false if blacklist',
											),
										items: z
											.array(z.string())
											.optional()
											.describe('Allowed/restricted platforms'),
									})
									.optional()
									.describe('Platform restriction conditions'),
							})
							.optional()
							.describe('Platforms that can be whitelisted or blacklisted'),
					})
					.optional()
					.describe('Settings for widget restrictions'),
				states: z
					.strictObject({
						online: z
							.strictObject({
								minimizedText: z
									.string()
									.optional()
									.describe('Online widget state text when minimized'),
							})
							.optional()
							.describe('Online widget state Settings'),
						away: z
							.strictObject({
								minimizedText: z
									.string()
									.optional()
									.describe('Away widget state text when minimized'),
							})
							.optional()
							.describe('Away widget state Settings'),
						prechat: z
							.strictObject({
								handlers: z
									.strictObject({
										form: z
											.boolean()
											.optional()
											.describe('Enable widget form handler flag'),
									})
									.optional()
									.describe('Pre-chat form handler settings'),
							})
							.optional()
							.describe('Pre-chat widget state Settings'),
						offline: z
							.strictObject({
								minimizedText: z
									.string()
									.optional()
									.describe('Offline widget state text when minimized'),
							})
							.optional()
							.describe('Offline widget state Settings'),
					})
					.optional()
					.describe("Settings for widget's state"),
				bubble: z
					.strictObject({
						type: z
							.enum(['text', 'image'])
							.optional()
							.describe('Widget bubble type'),
						config: z
							.union([
								z.strictObject({
									content: z
										.string()
										.optional()
										.describe('Widget bubble text content'),
									background: z
										.string()
										.optional()
										.describe('Widget bubble text background hex color'),
									foreground: z
										.string()
										.optional()
										.describe('Widget bubble text foreground hex color'),
								}),
								z.strictObject({
									width: z
										.number()
										.int()
										.optional()
										.describe('Widget bubble image width'),
									height: z
										.number()
										.int()
										.optional()
										.describe('Widget bubble image height'),
									zIndex: z
										.number()
										.int()
										.optional()
										.describe('Widget bubble image zIndex'),
									rotate: z
										.union([z.literal('0'), z.literal('90'), z.literal('-90')])
										.optional()
										.describe('Widget bubble image rotate'),
									offsetX: z
										.number()
										.int()
										.optional()
										.describe('Widget bubble image offsetX'),
									offsetY: z
										.number()
										.int()
										.optional()
										.describe('Widget bubble image offsetY'),
									image: z
										.strictObject({
											type: z
												.enum(['file', 'gallery'])
												.optional()
												.describe('Widget bubble image type'),
											content: z
												.string()
												.optional()
												.describe(
													'Widget bubble image content. If image type is gallery it should contain Bubble Id from gallery, ids that are numbers from 1 to 179 in string form. If type file it should contain an upload path.',
												),
										})
										.optional()
										.describe('Widget bubble image configuration'),
								}),
							])
							.optional()
							.describe('Widget bubble configuration'),
					})
					.optional()
					.describe('Settings for widget bubble'),
			})
			.describe('Widget information'),
	}),
	'agents.get': z.strictObject({
		id: z.string().min(1).describe('ID of agent to get'),
	}),
	'agents.me': z.strictObject({}),
	'members.list': z.strictObject({
		propertyId: z.string().min(1).describe('Id of property'),
	}),
	'members.listInvites': z.strictObject({
		propertyId: z
			.string()
			.min(1)
			.describe('ID of property for which to get invites'),
	}),
	'members.invite': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property'),
		email: z.string().describe('Email of the agent being invited'),
		role: z
			.enum(['agent', 'admin'])
			.describe('Role of the invited agent in property'),
	}),
	'members.updateInvite': z.strictObject({
		propertyId: z
			.string()
			.min(1)
			.describe('ID of property for which to remove the invite'),
		inviteId: z.string().min(1).describe('ID of invite to remove'),
		role: z
			.enum(['agent', 'admin'])
			.describe('Role of the invited agent in property'),
	}),
	'members.revokeInvite': z.strictObject({
		propertyId: z
			.string()
			.min(1)
			.describe('ID of property for which to remove the invite'),
		inviteId: z.string().min(1).describe('ID of invite to remove'),
	}),
	'members.enable': z.strictObject({
		propertyId: z
			.string()
			.min(1)
			.describe('ID of property of which the agent is a member of'),
		agentId: z
			.string()
			.min(1)
			.describe('ID of agent for which to modify access'),
	}),
	'members.disable': z.strictObject({
		propertyId: z
			.string()
			.min(1)
			.describe('ID of property from which to disable member access'),
		agentId: z
			.string()
			.min(1)
			.describe('ID of agent whom to disable from property'),
		successor: z
			.strictObject({
				type: z.enum(['agent', 'department']).describe('Type of assignee'),
				id: z.string().min(1).describe('Id of assignee (agent or department)'),
			})
			.optional()
			.describe('Successor assignee of disabled property member (optional)'),
	}),
	'members.updateRole': z.strictObject({
		propertyId: z
			.string()
			.min(1)
			.describe('ID of property of which the agent is a member of'),
		agentId: z
			.string()
			.min(1)
			.describe('ID of agent for which to modify permissions'),
		role: z.enum(['agent', 'admin']).describe('Role of the agent in property'),
	}),
	'members.remove': z.strictObject({
		propertyId: z
			.string()
			.min(1)
			.describe('ID of property from which to remove agent access'),
		agentId: z
			.string()
			.min(1)
			.describe('ID of agent whom to remove from property'),
		successor: z
			.union([
				z.strictObject({
					type: z.enum(['agent', 'department']),
					id: z.string().min(1).describe('ID of the agent or department'),
				}),
				z.strictObject({ type: z.literal('unknown') }),
			])
			.describe('Who takes over. Use unknown only when you remove yourself.'),
	}),
	'members.updateAccess': z.strictObject({
		propertyId: z
			.string()
			.min(1)
			.describe('ID of property of which the agent is a member of'),
		agentId: z.string().min(1).describe('ID of agent for which to edit access'),
		role: z.enum(['agent', 'admin']).describe('Role of the agent in property'),
		enabled: z
			.boolean()
			.describe("Whether the agent's access to the property is enabled"),
	}),
	'people.create': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property'),
		allowDuplicatePrimaryEmail: z
			.boolean()
			.optional()
			.describe(
				'Allow creating a person when another person with the same primary email already exists. Requires the contact.person.createAllowDuplicatePrimaryEmail permission.',
			),
		person: z.strictObject({
			name: z
				.union([
					z.string(),
					z.strictObject({
						first: z.string().optional(),
						last: z.string().optional(),
					}),
				])
				.describe(
					'Person name. Either a full name string (1-255 chars) or an object with at least one of first/last; at least one non-empty value must be present.',
				),
			organizationId: z
				.string()
				.min(1)
				.optional()
				.describe('Organization ID to associate with the person'),
			primaryEmail: z.string().optional().describe("Person's primary email"),
			primaryPhone: z.string().optional().describe("Person's primary phone"),
			jobTitle: z.string().optional().describe('Person job title'),
			avatar: z
				.strictObject({
					type: z.enum(['file', 'avatar', 'url']).describe('Image type'),
					link: z.string().describe('Image link (format depends on type)'),
				})
				.optional(),
			socialProfiles: socialProfilesInput
				.optional()
				.describe('Social media profiles'),
			customAttributes: map
				.optional()
				.describe(
					'Custom attribute values by attribute key. Define the attribute first with attributes.create.',
				),
			userId: z
				.string()
				.min(1)
				.optional()
				.describe('External user ID to associate with the person'),
			rawAttributes: map
				.optional()
				.describe(
					'Raw attributes map. Requires the contact.person.updateAsync permission.',
				),
			verified: z
				.boolean()
				.optional()
				.describe(
					'Mark the person as verified. Requires the contact.person.setVerified permission.',
				),
		}),
	}),
	'people.get': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property'),
		personId: z.string().min(1).describe('ID of person'),
		fields: z.array(
			z.enum([
				'id',
				'name',
				'jobTitle',
				'primaryEmail',
				'emails',
				'primaryPhone',
				'phones',
				'avatar',
				'socialProfiles',
				'tags',
				'organizationId',
				'userId',
				'device',
				'location',
				'webSession',
				'liveChat',
				'ticket',
				'firstSeenOn',
				'lastSeenOn',
				'customAttributes',
				'customEvents',
				'createdOn',
				'updatedOn',
			]),
		),
	}),
	'people.list': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property'),
		sort: sortInput,
		fields: z
			.array(z.string())
			.describe(
				'Data attributes to return, by fullPath (e.g. socialProfiles.instagram or customAttributes.).',
			),
		query: z.string().optional().describe('Search query (maximum 5 words)'),
		filters: z
			.union([map, z.array(map)])
			.optional()
			.describe('A filter object, or an array of attribute filters.'),
		timezone: z
			.string()
			.optional()
			.describe('Timezone for relative date math. Defaults to UTC.'),
		next: z
			.string()
			.optional()
			.describe(
				'Cursor to retrieve the next page. Provide either next or previous, not both.',
			),
		previous: z
			.string()
			.optional()
			.describe(
				'Cursor to retrieve the previous page. Provide either next or previous, not both.',
			),
		limit: z
			.number()
			.int()
			.optional()
			.describe('Number of people to fetch per page'),
		expand: z
			.boolean()
			.optional()
			.describe('Whether data objects should be expanded'),
		includeRelevance: z
			.boolean()
			.optional()
			.describe('Whether search relevance should be included in the result'),
	}),
	'people.search': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property'),
		search: z
			.strictObject({ query: z.string().describe('Search query') })
			.optional(),
		cursor: z
			.strictObject({
				next: z
					.string()
					.optional()
					.describe('Cursor to retrieve the next page'),
				previous: z
					.string()
					.optional()
					.describe('Cursor to retrieve the previous page'),
			})
			.optional()
			.describe(
				'Pagination cursor. Provide either next or previous, not both.',
			),
		limit: z
			.number()
			.int()
			.optional()
			.describe('Number of people to fetch per page'),
	}),
	'people.update': z.strictObject({
		personId: z.string().min(1).describe('ID of person'),
		propertyId: z.string().min(1).describe('ID of property'),
		person: z
			.strictObject({
				name: z
					.union([
						z.string(),
						z.strictObject({
							first: z.string().optional(),
							last: z.string().optional(),
						}),
					])
					.optional()
					.describe(
						'Person name. Either a full name string (1-255 chars) or an object with at least one of first/last. Name is updated as a single value — send the complete value when updating it.',
					),
				jobTitle: z.string().optional().describe('Person job title'),
				avatar: z
					.strictObject({
						type: z.enum(['file', 'avatar', 'url']).describe('Image type'),
						link: z.string().describe('Image link (format depends on type)'),
					})
					.nullable()
					.optional()
					.describe('Person avatar. Provide null to remove.'),
				socialProfiles: socialProfilesInput
					.optional()
					.describe('Social media profiles'),
				customAttributes: map
					.optional()
					.describe(
						"Custom attribute key/value pairs. Value formats must match the property's defined data attributes. Provide null for a key to unset that custom attribute.",
					),
			})
			.describe(
				'Person object containing the updates (at least one property required)',
			),
	}),
	'people.changeExternalUser': z.strictObject({
		personId: z.string().min(1).describe('ID of person'),
		propertyId: z.string().min(1).describe('ID of property'),
		person: z.strictObject({
			userId: z
				.string()
				.min(1)
				.nullable()
				.describe('New user ID. Null removes the link.'),
		}),
	}),
	'people.setExternalUser': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property'),
		personId: z.string().min(1).describe('ID of person'),
		person: z.strictObject({
			userId: z
				.string()
				.min(1)
				.describe('External user ID to associate with the person'),
			userDetails: z
				.strictObject({
					name: z
						.union([
							z.string(),
							z.strictObject({
								first: z.string().optional(),
								last: z.string().optional(),
							}),
						])
						.optional()
						.describe('Person name (full name string or first/last object)'),
					email: emailInput.optional().describe('Email collection update'),
					phone: emailInput.optional().describe('Phone collection update'),
					verified: z
						.boolean()
						.optional()
						.describe('Set the person as verified'),
					rawAttributes: map.optional().describe('Raw attributes map'),
				})
				.optional()
				.describe(
					'Additional updates for the person. Requires the contact.person.updateAsync permission.',
				),
		}),
	}),
	'people.addEmail': z.strictObject({
		personId: z.string().min(1).describe('ID of person'),
		propertyId: z.string().min(1).describe('ID of property'),
		email: z.string().describe('Email address to add'),
		primary: z
			.boolean()
			.optional()
			.describe('Set the provided value as the primary email (default false)'),
	}),
	'people.updateEmail': z.strictObject({
		personId: z.string().min(1).describe('ID of person'),
		propertyId: z.string().min(1).describe('ID of property'),
		email: z.string().describe('Current email address to update'),
		update: updateInput.describe(
			'The new email address and/or primary flag (at least one required)',
		),
	}),
	'people.setPrimaryEmail': z.strictObject({
		personId: z.string().min(1).describe('ID of person'),
		propertyId: z.string().min(1).describe('ID of property'),
		email: z.string().describe('Email address to set as primary'),
	}),
	'people.removeEmail': z.strictObject({
		personId: z.string().min(1).describe('ID of person'),
		propertyId: z.string().min(1).describe('ID of property'),
		email: z.string().describe('Email address to remove'),
	}),
	'people.addPhone': z.strictObject({
		personId: z.string().min(1).describe('ID of person'),
		propertyId: z.string().min(1).describe('ID of property'),
		phone: z.string().describe('Phone number to add'),
		primary: z
			.boolean()
			.optional()
			.describe('Set the provided value as the primary phone (default false)'),
	}),
	'people.updatePhone': z.strictObject({
		personId: z.string().min(1).describe('ID of person'),
		propertyId: z.string().min(1).describe('ID of property'),
		phone: z.string().describe('Current phone number to update'),
		update: updateInput2.describe(
			'The new phone number and/or primary flag (at least one required)',
		),
	}),
	'people.setPrimaryPhone': z.strictObject({
		personId: z.string().min(1).describe('ID of person'),
		propertyId: z.string().min(1).describe('ID of property'),
		phone: z.string().describe('Phone number to set as primary (E.164 format)'),
	}),
	'people.removePhone': z.strictObject({
		personId: z.string().min(1).describe('ID of person'),
		propertyId: z.string().min(1).describe('ID of property'),
		phone: z.string().describe('Phone number to remove'),
	}),
	'people.addTag': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property'),
		personId: z.string().min(1).describe('ID of person'),
		tagId: z.string().min(1).describe('ID of tag'),
	}),
	'people.removeTag': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property'),
		personId: z.string().min(1).describe('ID of person'),
		tagId: z.string().min(1).describe('ID of tag'),
	}),
	'people.linkOrganization': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property'),
		personId: z.string().min(1).describe('ID of person'),
		organizationId: z
			.string()
			.min(1)
			.describe('ID of the organization to associate with the person'),
	}),
	'people.unlinkOrganization': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property'),
		personId: z.string().min(1).describe('ID of person'),
		organizationId: z
			.string()
			.min(1)
			.describe('ID of the organization currently associated with the person'),
	}),
	'attributes.list': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property'),
		object: z.enum(['person', 'organization']).describe('Contact type'),
	}),
	'attributes.listInternal': z.strictObject({
		object: z
			.enum(['person', 'organization'])
			.describe('Type of object the attributes are associated with'),
	}),
	'attributes.create': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property'),
		dataAttribute: z.strictObject({
			key: z
				.string()
				.optional()
				.describe(
					'Attribute key (lowercase letters, numbers, underscore, hyphen)',
				),
			object: z
				.enum(['person', 'organization'])
				.describe('Type of object the attribute is associated with'),
			label: z.string().describe('Human readable attribute name'),
			dataType: z
				.enum([
					'string',
					'integer',
					'float',
					'boolean',
					'datetime',
					'text',
					'enum',
					'set',
				])
				.describe('Attribute value data type'),
			options: z
				.array(z.string())
				.optional()
				.describe('Attribute value options (only for set/enum data types)'),
		}),
	}),
	'attributes.update': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property'),
		attributeId: z.string().min(1).describe('ID of attribute'),
		dataAttribute: z.strictObject({
			label: z.string().optional().describe('Human readable attribute name'),
		}),
	}),
	'attributes.remove': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property'),
		attributeId: z.string().min(1).describe('ID of attribute'),
	}),
	'attributes.addOption': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property'),
		attributeId: z.string().min(1).describe('ID of attribute'),
		option: z.strictObject({
			label: z.string().describe('The new option label'),
		}),
	}),
	'attributes.updateOption': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property'),
		attributeId: z.string().min(1).describe('ID of attribute'),
		optionId: z.string().min(1).describe('ID of option'),
		option: z.strictObject({
			label: z.string().describe('The new option label'),
		}),
	}),
	'attributes.removeOption': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property'),
		attributeId: z.string().min(1).describe('ID of attribute'),
		optionId: z.string().min(1).describe('ID of option'),
	}),
	'organizations.create': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property'),
		organization: z
			.strictObject({
				name: z.string().describe('Name of organization'),
				logo: z
					.strictObject({
						type: z
							.enum(['file', 'url'])
							.describe(
								'Image type. Use file with the name returned by an upload, or url for an externally hosted image',
							),
						link: z.string().describe('Image link'),
					})
					.optional()
					.describe('Organization logo'),
				primaryEmail: z.string().optional().describe('Primary email address'),
				primaryPhone: z
					.string()
					.optional()
					.describe('Primary phone number, in E.164 format'),
				website: z
					.string()
					.optional()
					.describe(
						'Organization website. Must be a valid URL, or an empty string',
					),
				socialProfiles: socialProfilesInput
					.optional()
					.describe('Social media profiles (at least one required)'),
				customAttributes: map
					.optional()
					.describe(
						'Custom attributes keyed by attribute key. The attribute must already exist on the property — see contact.attribute.list-custom',
					),
			})
			.describe('Organization to create'),
	}),
	'organizations.get': z.strictObject({
		organizationId: z.string().min(1).describe('ID of organization'),
		propertyId: z.string().min(1).describe('ID of property'),
		fields: z
			.array(
				z.enum([
					'id',
					'name',
					'logo',
					'website',
					'primaryEmail',
					'emails',
					'primaryPhone',
					'phones',
					'socialProfiles',
					'tags',
					'customAttributes',
					'createdOn',
					'updatedOn',
				]),
			)
			.describe('Fields to return'),
	}),
	'organizations.list': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property'),
		sort: sortInput,
		fields: z
			.array(z.string())
			.describe(
				'Data attributes to return, by fullPath (e.g. socialProfiles.instagram or customAttributes.).',
			),
		query: z.string().optional().describe('Search query (maximum 5 words)'),
		filters: z
			.union([map, z.array(map)])
			.optional()
			.describe('A filter object, or an array of attribute filters.'),
		timezone: z
			.string()
			.optional()
			.describe('Timezone for relative date math. Defaults to UTC.'),
		next: z
			.string()
			.optional()
			.describe(
				'Cursor to retrieve the next page. Provide either next or previous, not both.',
			),
		previous: z
			.string()
			.optional()
			.describe(
				'Cursor to retrieve the previous page. Provide either next or previous, not both.',
			),
		limit: z
			.number()
			.int()
			.optional()
			.describe('Number of organizations to fetch per page'),
		expand: z
			.boolean()
			.optional()
			.describe('Whether data objects should be expanded'),
		includeRelevance: z
			.boolean()
			.optional()
			.describe('Whether search relevance should be included in the result'),
	}),
	'organizations.update': z.strictObject({
		organizationId: z.string().min(1).describe('ID of organization'),
		propertyId: z.string().min(1).describe('ID of property'),
		organization: z
			.strictObject({
				name: z.string().optional().describe('Name of organization'),
				logo: z
					.strictObject({
						type: z
							.enum(['file', 'url'])
							.describe(
								'Image type. Use file with the name returned by an upload, or url for an externally hosted image',
							),
						link: z.string().describe('Image link'),
					})
					.nullable()
					.optional()
					.describe('Organization logo. Send null to remove the current logo'),
				website: z
					.string()
					.optional()
					.describe(
						'Organization website. Must be a valid URL, or an empty string to clear it',
					),
				socialProfiles: socialProfilesInput
					.optional()
					.describe(
						'Social media profiles (at least one required). Send an empty string for a profile to clear it',
					),
				customAttributes: map
					.optional()
					.describe(
						'Custom attributes keyed by attribute key. Send null for an attribute value to unset it',
					),
			})
			.describe(
				'Organization object containing the updates (at least one property required)',
			),
	}),
	'organizations.addEmail': z.strictObject({
		organizationId: z.string().min(1).describe('ID of organization'),
		propertyId: z.string().min(1).describe('ID of property'),
		email: z.string().describe('Email address to add'),
		primary: z
			.boolean()
			.optional()
			.describe('Set the provided value as the primary email (default false)'),
	}),
	'organizations.updateEmail': z.strictObject({
		organizationId: z.string().min(1).describe('ID of organization'),
		propertyId: z.string().min(1).describe('ID of property'),
		email: z.string().describe('Current email address to update'),
		update: updateInput.describe(
			'The new email address and/or primary flag (at least one required)',
		),
	}),
	'organizations.setPrimaryEmail': z.strictObject({
		organizationId: z.string().min(1).describe('ID of organization'),
		propertyId: z.string().min(1).describe('ID of property'),
		email: z.string().describe('Email address to set as primary'),
	}),
	'organizations.removeEmail': z.strictObject({
		organizationId: z.string().min(1).describe('ID of organization'),
		propertyId: z.string().min(1).describe('ID of property'),
		email: z.string().describe('Email address to remove'),
	}),
	'organizations.addPhone': z.strictObject({
		organizationId: z.string().min(1).describe('ID of organization'),
		propertyId: z.string().min(1).describe('ID of property'),
		phone: z.string().describe('Phone number to add'),
		primary: z
			.boolean()
			.optional()
			.describe('Set the provided value as the primary phone (default false)'),
	}),
	'organizations.updatePhone': z.strictObject({
		organizationId: z.string().min(1).describe('ID of organization'),
		propertyId: z.string().min(1).describe('ID of property'),
		phone: z.string().describe('Current phone number to update'),
		update: updateInput2.describe(
			'The new phone number and/or primary flag (at least one required)',
		),
	}),
	'organizations.setPrimaryPhone': z.strictObject({
		organizationId: z.string().min(1).describe('ID of organization'),
		propertyId: z.string().min(1).describe('ID of property'),
		phone: z.string().describe('Phone number to set as primary (E.164 format)'),
	}),
	'organizations.removePhone': z.strictObject({
		organizationId: z.string().min(1).describe('ID of organization'),
		propertyId: z.string().min(1).describe('ID of property'),
		phone: z.string().describe('Phone number to remove'),
	}),
	'organizations.addTag': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property'),
		organizationId: z.string().min(1).describe('ID of organization'),
		tagId: z.string().min(1).describe('ID of tag'),
	}),
	'organizations.removeTag': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property'),
		organizationId: z.string().min(1).describe('ID of organization'),
		tagId: z.string().min(1).describe('ID of tag'),
	}),
	'contacts.uploadImage': z.strictObject({
		propertyId: z.string().min(1).describe('ID of the property'),
		type: z
			.enum(['contact-person-avatar', 'contact-organization-logo'])
			.describe('What the image is for'),
		objectId: z.string().min(1).describe('ID of the person or organization'),
		file: FileInputSchema,
	}),
	'notes.createForPerson': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property'),
		personId: z.string().min(1).describe('ID of person'),
		content: z.string().describe('Note content'),
	}),
	'notes.createForOrganization': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property'),
		organizationId: z.string().min(1).describe('ID of organization'),
		content: z.string().describe('Note content'),
	}),
	'notes.get': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property'),
		noteId: z.string().min(1).describe('ID of note'),
	}),
	'notes.listForPerson': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property'),
		personId: z.string().min(1).describe('ID of person'),
		limit: z
			.number()
			.int()
			.optional()
			.describe('Number of notes to fetch per page (default 5)'),
		next: z.string().optional().describe('Cursor to retrieve the next page'),
		previous: z
			.string()
			.optional()
			.describe('Cursor to retrieve the previous page'),
	}),
	'notes.listForOrganization': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property'),
		organizationId: z.string().min(1).describe('ID of organization'),
		limit: z
			.number()
			.int()
			.optional()
			.describe('Number of notes to fetch per page (default 5)'),
		next: z.string().optional().describe('Cursor to retrieve the next page'),
		previous: z
			.string()
			.optional()
			.describe('Cursor to retrieve the previous page'),
	}),
	'notes.update': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property'),
		noteId: z.string().min(1).describe('ID of note'),
		content: z.string().describe('Note content'),
	}),
	'notes.remove': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property'),
		noteId: z.string().min(1).describe('ID of note'),
	}),
	'timeline.list': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property'),
		sort: z
			.strictObject({
				order: z
					.enum(['asc', 'desc'])
					.describe('Sort order, by the time the event occurred'),
			})
			.describe('Sort object'),
		filters: z
			.strictObject({
				personId: z
					.string()
					.min(1)
					.optional()
					.describe('Only events associated with this person'),
				organizationId: z
					.string()
					.min(1)
					.optional()
					.describe('Only events associated with this organization'),
				objectType: z
					.array(
						z.enum([
							'custom-event',
							'live-chat',
							'live-chat-session',
							'note',
							'ticket',
						]),
					)
					.optional()
					.describe('Only events with these subject types'),
				activity: z
					.string()
					.optional()
					.describe(
						'Only events produced by this integration activity, for example live-chat or whatsapp-waba.message. Cannot be combined with objectType',
					),
				createdOn: z
					.strictObject({
						before: when.optional().describe('Only events before this time'),
						after: when.optional().describe('Only events after this time'),
					})
					.optional()
					.describe('Only events that occurred within this range'),
			})
			.optional()
			.describe('Filters to narrow the timeline (at least one required)'),
		expand: z
			.array(z.literal('person'))
			.optional()
			.describe('Related objects to expand into each record'),
		limit: z
			.number()
			.int()
			.optional()
			.describe('Number of records to fetch per page (default 10)'),
		next: z.string().optional().describe('Cursor to retrieve the next page'),
		previous: z
			.string()
			.optional()
			.describe('Cursor to retrieve the previous page'),
	}),
	'chats.get': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property'),
		chatId: z.string().min(1).describe('ID of chat'),
	}),
	'chats.list': z.strictObject({
		propertyId: z
			.string()
			.min(1)
			.describe('ID of property for which to get chats for'),
		size: z
			.number()
			.int()
			.optional()
			.describe('Number of entries to return. Min: 1, Max: 1000, Default: 50'),
		startDate: when.optional().describe('Time from which to return chats'),
		endDate: when.optional().describe('Time up to which to return chats'),
		messageCount: z
			.number()
			.int()
			.optional()
			.describe('Minimum message count chat needs to contain'),
		deleted: z
			.boolean()
			.optional()
			.describe('Deleted state of chats to return'),
		status: z
			.enum(['open', 'closed'])
			.optional()
			.describe('Status of chats to return'),
		tags: z
			.array(z.string())
			.optional()
			.describe('Tags that a chat should have to be returned'),
		sort: z
			.enum(['co-new-old', 'co-old-new', 'uo-new-old', 'uo-old-new'])
			.optional()
			.describe(
				'Sort order of chats to be returned. Use co-new-old and co-old-new to sort by creation time, uo-new-old and uo-old-new to sort by update time',
			),
		dateType: z
			.enum(['cso', 'cuo'])
			.optional()
			.describe(
				'Date type to use for filtering. cso for start date, cuo for date of last update',
			),
	}),
	'tickets.get': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property'),
		ticketId: z.string().min(1).describe('ID of ticket'),
	}),
	'tickets.list': z.strictObject({
		propertyId: z
			.string()
			.min(1)
			.describe('ID of property for which to get tickets for'),
		size: z
			.number()
			.int()
			.optional()
			.describe('Number of entries to return. Min: 1, Max: 1000, Default: 50'),
		startDate: when.optional().describe('Time from which to return tickets'),
		endDate: when.optional().describe('Time up to which to return tickets'),
		deleted: z
			.boolean()
			.optional()
			.describe('Deleted state of tickets to return'),
		status: z
			.enum(['open', 'closed'])
			.optional()
			.describe('Status of tickets to return'),
		tags: z
			.array(z.string())
			.optional()
			.describe('Tags that a ticket should have to be returned'),
		sort: z
			.enum(['co-new-old', 'co-old-new', 'uo-new-old', 'uo-old-new'])
			.optional()
			.describe(
				'Sort order of tickets to be returned. Use co-new-old and co-old-new to sort by creation time, uo-new-old and uo-old-new to sort by update time',
			),
		dateType: z
			.enum(['cso', 'cuo'])
			.optional()
			.describe(
				'Date type to use for filtering. cso for start date, cuo for date of last update',
			),
	}),
	'tabs.create': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property to add a tab to'),
		type: z
			.enum(['url', 'text', 'menu', 'internal', 'integration'])
			.describe('Type of tab to add.'),
		subType: z
			.enum([
				'shopify',
				'history',
				'shortcuts',
				'chat_details',
				'knowledge_base',
			])
			.optional()
			.describe(
				'Sub-type of tab. For internal type the possible values are history, shortcuts, chat_details and knowledge_base For integration type the only valid subType is shopify (if shopify is installed)',
			),
		enabled: z
			.boolean()
			.optional()
			.describe(
				'Specifies enabled status If this property is not specified, it defaults to true',
			),
		parent: z
			.string()
			.optional()
			.describe(
				'ID of parent menu tab. Any type can have a parent except for the menu type',
			),
		position: z
			.number()
			.int()
			.optional()
			.describe(
				'Position is indexed by zero, and it determines the location of the tab',
			),
		label: z
			.string()
			.optional()
			.describe(
				'Label for the tab label can only be added to url, text, and menu type of tab Minimum number of character is 1 Maximum number of character is 25',
			),
		content: z
			.string()
			.optional()
			.describe(
				'Theurl type of tab should always begin with https and it must a valid URL (e.g. https://www.tawk.to) For url type of tab The maximum number of character is 1024.',
			),
		icon: z
			.strictObject({
				type: z.literal('icon').describe('Type of the icon'),
				value: z.string().describe('Icon value. For more details see here'),
			})
			.optional()
			.describe(
				'The url and text type of tabs are only allowed to have an icon',
			),
	}),
	'tabs.listAvailable': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property'),
	}),
	'tabs.get': z.strictObject({
		propertyId: z
			.string()
			.min(1)
			.describe('ID of property to where the tab belongs'),
		tabId: z.string().min(1).describe('ID of tab to retrieve'),
	}),
	'tabs.list': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property'),
	}),
	'tabs.remove': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property'),
		tabId: z.string().min(1).describe('ID of tab to remove'),
	}),
	'tabs.update': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property'),
		tabId: z.string().min(1).describe('ID of tab to update'),
		enabled: z
			.boolean()
			.describe('Whether agents see the tab. tabs.get shows it.'),
		label: z
			.string()
			.optional()
			.describe(
				'Label for the tab label can only be added to url, text, and menu type of tab Minimum number of character is 1 Maximum number of character is 25',
			),
		content: z
			.string()
			.optional()
			.describe(
				'The url type of tab should always begin with https and it must a valid URL (e.g. https://www.tawk.to) For url type of tab The maximum number of character is 1024.',
			),
		parent: z
			.string()
			.optional()
			.describe(
				'ID of parent menu tab. Any type can have a parent except for the menu type',
			),
		position: z
			.number()
			.int()
			.optional()
			.describe(
				'Position is indexed by zero, and it determines the location of the tab',
			),
		icon: z
			.strictObject({
				type: z.literal('icon').describe('Type of the icon'),
				value: z.string().describe('Icon value. For more details see here'),
			})
			.nullable()
			.optional()
			.describe(
				'The url and text type of tabs are only allowed to have an icon to remove an icon, user can provide null instead of an object',
			),
	}),
	'articles.create': z.strictObject({
		propertyId: z.string().min(1).describe('Property Id'),
		article: z.strictObject({
			content: z.strictObject({
				siteId: z.string().min(1).describe('Site Id'),
				title: z.string().describe('Article title'),
				status: z
					.enum(['draft', 'published', 'archived'])
					.optional()
					.describe('Article status'),
				subtitle: z.string().optional().describe('Subtitle of the article'),
				author: z
					.string()
					.nullable()
					.optional()
					.describe(
						'Agent Id of the article author. On update, can be set to null to remove the author.',
					),
				slug: z.string().optional().describe('Article-translation slug'),
				metadata: metadataInput
					.optional()
					.describe('Additional information for the Article'),
				contents: z
					.array(
						z.union([
							contentInput,
							contentInput2,
							contentInput3,
							contentInput4,
							contentInput5,
							contentInput6,
							contentInput7,
						]),
					)
					.optional(),
			}),
			meta: metaInput.optional(),
		}),
	}),
	'articles.removeTranslation': z.strictObject({
		propertyId: z.string().min(1).describe('Property Id'),
		articleId: z.string().min(1).describe('Article Id'),
		siteId: z.string().min(1).describe('Site Id'),
	}),
	'articles.remove': z.strictObject({
		propertyId: z.string().min(1).describe('Property Id'),
		articleId: z.string().min(1).describe('Article Id'),
	}),
	'articles.get': z.strictObject({
		propertyId: z.string().min(1).describe('Property Id'),
		articleId: z.string().min(1).describe('Article Id'),
		siteId: z.string().min(1).describe('Site Id'),
		fields: z
			.array(z.enum(['meta', 'content']))
			.optional()
			.describe('Fields to return'),
		includePreviewUrl: z
			.boolean()
			.optional()
			.describe(
				'Flag whether to return the article preview url together with the token',
			),
		includeWhitelabelUrl: z
			.boolean()
			.optional()
			.describe('Flag whether to return the whitelabel url'),
	}),
	'articles.list': z.strictObject({
		propertyId: z.string().min(1).describe('Property Id'),
		query: z.string().optional().describe('Article query'),
		filters: z
			.strictObject({
				site: z
					.array(z.string())
					.optional()
					.describe('List of site ids to be filtered'),
				author: z
					.array(z.string())
					.optional()
					.describe('List of author ids to be filtered'),
				category: z
					.array(z.string())
					.optional()
					.describe('List of category ids to be filtered'),
				status: z
					.string()
					.optional()
					.describe('Status of an article to be filtered'),
				visibility: z
					.enum(['private', 'public'])
					.optional()
					.describe('Article visibility setting'),
				createdAt: createdAtInput.optional().describe('Date filter'),
				updatedAt: kbArticleFiltersDateInput.optional().describe('Date filter'),
			})
			.optional()
			.describe('List article filters'),
		highlight: z
			.boolean()
			.optional()
			.describe('Article highlight match option'),
		sort: z
			.strictObject({
				field: z
					.enum(['title', 'createdAt', 'updatedAt'])
					.describe('Sort by field'),
				order: z.enum(['asc', 'desc']).describe('Sort order'),
			})
			.optional()
			.describe('Article sort option'),
		next: z.string().optional().describe('Value of the next cursor'),
		previous: z.string().optional().describe('Value of the previous cursor'),
		limit: z
			.number()
			.int()
			.optional()
			.describe('Number of articles to be fetched'),
	}),
	'articles.search': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property'),
		siteId: z.string().min(1).describe('Site Id'),
		query: z.string().optional().describe('The keyword to be searched'),
		filters: z
			.strictObject({
				slug: z.string().optional().describe('Slug to be filtered'),
				author: z.string().optional().describe('Author ID to be filtered'),
				category: z.string().optional().describe('Category ID to be filtered'),
				status: z
					.enum(['draft', 'published', 'archived'])
					.optional()
					.describe('Status of an article to be filtered'),
				visibility: z
					.enum(['private', 'public'])
					.optional()
					.describe('Article visibility setting'),
				createdAt: createdAtInput.optional().describe('Date filter'),
				updatedAt: kbArticleFiltersDateInput.optional().describe('Date filter'),
			})
			.optional()
			.describe('Search article filters'),
		sort: z
			.strictObject({
				field: z
					.enum(['score', 'updatedAt'])
					.describe('The target field to be sorted'),
				order: z
					.enum(['asc', 'desc'])
					.describe('The order in which the field to be sorted'),
			})
			.optional()
			.describe('Sorting to be applied for the search results'),
		highlight: z
			.boolean()
			.optional()
			.describe(
				'If set to true the result will have the snippet property which contains the matched word from query',
			),
		includeUrl: z
			.boolean()
			.optional()
			.describe('Flag whether to return the article public and tab urls'),
		from: z.number().int().optional().describe('Article offset'),
		next: z
			.string()
			.optional()
			.describe('Cursor to retrieve next set of articles for next page'),
		previous: z
			.string()
			.optional()
			.describe('Cursor to retrieve next set of articles for next page'),
		limit: z
			.number()
			.int()
			.optional()
			.describe('Number of articles to be fetched'),
	}),
	'articles.update': z.strictObject({
		articleId: z.string().min(1).describe('Article Id'),
		propertyId: z.string().min(1).describe('Property Id'),
		article: z.strictObject({
			content: z
				.strictObject({
					siteId: z.string().min(1).describe('Site Id'),
					title: z.string().describe('Article title'),
					status: z
						.enum(['draft', 'published', 'archived'])
						.describe('Article status'),
					subtitle: z.string().describe('Subtitle of the article'),
					author: z
						.string()
						.nullable()
						.describe(
							'Agent Id of the article author. On update, can be set to null to remove the author.',
						),
					slug: z.string().optional().describe('Article-translation slug'),
					metadata: metadataInput
						.optional()
						.describe('Additional information for the Article'),
					contents: z.array(
						z.union([
							contentInput,
							contentInput2,
							contentInput3,
							contentInput4,
							contentInput5,
							contentInput6,
							contentInput7,
						]),
					),
				})
				.optional(),
			meta: metaInput.optional(),
		}),
	}),
	'categories.listArticles': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property.'),
		categoryId: z.string().min(1).describe('ID of category.'),
	}),
	'categories.moveArticle': z.strictObject({
		propertyId: z.string().min(1).describe('Property Id'),
		articleId: z.string().min(1).describe('Article Id'),
		categoryId: z.string().min(1).describe('Category Id'),
		position: z.number().describe('Article Position'),
	}),
	'categories.create': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property.'),
		category: z.strictObject({
			meta: metaInput2.optional(),
			content: z.strictObject({
				siteId: z.string().min(1).describe('ID of site.'),
				name: z.string().describe('The name of the category for the site.'),
				description: z
					.string()
					.optional()
					.describe('The description for the category.'),
				slug: z
					.string()
					.optional()
					.describe(
						"Slug can be given a custom name, by default it is category name in 'small-case-hyphen-separated'",
					),
			}),
		}),
	}),
	'categories.removeTranslation': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property.'),
		categoryId: z.string().min(1).describe('ID of category.'),
		siteId: z.string().min(1).describe('ID of site.'),
	}),
	'categories.remove': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property.'),
		categoryId: z.string().min(1).describe('ID of category.'),
	}),
	'categories.get': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property.'),
		categoryId: z.string().min(1).describe('ID of category.'),
		siteId: z.string().min(1).describe('ID of site.'),
		fields: z
			.array(z.enum(['meta', 'content']))
			.optional()
			.describe(
				'If provided, the provided items will be the fields to be returned.',
			),
	}),
	'categories.list': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property.'),
		siteId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'ID of site. If provided, name, description, slug, createdAt and updatedAt are returned based on the category translation when available.',
			),
		parentId: z
			.string()
			.min(1)
			.nullable()
			.optional()
			.describe('Parent category ID'),
		fields: z
			.array(
				z.enum([
					'name',
					'description',
					'slug',
					'sites',
					'icon',
					'position',
					'parent',
					'articlesCount',
					'hasChildren',
					'createdAt',
					'updatedAt',
				]),
			)
			.optional()
			.describe('The fields to be returned'),
	}),
	'categories.update': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property.'),
		categoryId: z.string().min(1).describe('ID of category.'),
		category: z.strictObject({
			meta: metaInput2.optional(),
			content: z
				.strictObject({
					siteId: z.string().min(1).describe('ID of site.'),
					name: z.string().describe('The name of the category for the site.'),
					description: z.string().describe('The description for the category.'),
					slug: z.string().optional().describe('Custom slug for the category'),
				})
				.optional(),
		}),
	}),
	'knowledgeBase.create': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property.'),
		language: z.string().describe('Language code.'),
		title: z.string().describe('The title for the knowledge base.'),
		description: z
			.string()
			.optional()
			.describe('A short description for the knowledge base.'),
		subdomain: z.string().describe('The subdomain for the knowledge base.'),
		widgetId: z.string().min(1).optional().describe('ID of widget.'),
		published: z
			.boolean()
			.optional()
			.describe('Flag whether to publish the knowledge base publicly.'),
	}),
	'knowledgeBase.listFonts': z.strictObject({}),
	'knowledgeBase.listLanguages': z.strictObject({}),
	'knowledgeBase.addDomainCandidate': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property.'),
		domain: z.string().describe('domain candidate.'),
	}),
	'knowledgeBase.checkDomain': z.strictObject({
		domain: z.string().describe('The domain name to check availability for.'),
	}),
	'knowledgeBase.checkSubdomain': z.strictObject({
		subdomain: z
			.string()
			.describe('The subdomain name to check availability for.'),
	}),
	'knowledgeBase.getSettings': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property.'),
		fields: z
			.array(
				z.enum([
					'sites',
					'locked',
					'published',
					'whitelabel',
					'domain',
					'subdomain',
					'socialLinks',
					'colors',
					'font',
					'homepageLayout',
					'logo',
					'favicon',
					'headerBanner',
					'socialMediaBanner',
					'feedback',
					'ticketFormEnabled',
					'googleAnalyticsId',
					'createdAt',
					'updatedAt',
				]),
			)
			.optional()
			.describe(
				'If specified, the items that will be provided in the array are the fields to be returned.',
			),
	}),
	'knowledgeBase.removeDomainCandidate': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property.'),
	}),
	'knowledgeBase.removeDomain': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property.'),
	}),
	'knowledgeBase.updateSubdomain': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property.'),
		subdomain: z.string().describe('Subdomain to be used.'),
	}),
	'knowledgeBase.updateSettings': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property.'),
		settings: z.strictObject({
			published: z
				.boolean()
				.optional()
				.describe(
					'true if it is published and available to consumption, otherwise false',
				),
			socialLinks: z
				.strictObject({
					linkedin: z.string().optional().describe('URL for linkedIn hanndle'),
					facebook: z.string().optional().describe('URL for Facebook hanndle'),
					instagram: z
						.string()
						.optional()
						.describe('URL for Instagram hanndle'),
					twitter: z.string().optional().describe('URL for Twitter hanndle'),
				})
				.optional(),
			colors: z
				.strictObject({
					primary: z
						.string()
						.optional()
						.describe('A six digit hex code for the preferred primary color'),
					highlight: z
						.string()
						.optional()
						.describe('A six digit hex code for the preferred highlight color'),
					headingText: z
						.string()
						.optional()
						.describe(
							'A six digit hex code for the preferred heading text color',
						),
					categoryText: z
						.string()
						.optional()
						.describe(
							'A six digit hex code for the preferred category text color',
						),
				})
				.optional(),
			font: z.string().optional().describe('Font to be used.'),
			homepageLayout: z
				.enum(['card', 'list'])
				.optional()
				.describe('The default layout to be used.'),
			logo: z
				.strictObject({
					type: z
						.literal('file')
						.describe(
							'The type for the uploaded content. Currently file is the only supported type.',
						),
					content: z
						.string()
						.describe('Content will be the path where it was uploaded.'),
				})
				.nullable()
				.optional()
				.describe(
					'When updating, this property can be set to null to remove the image.',
				),
			favicon: kbSettingsImageInput
				.nullable()
				.optional()
				.describe(
					'When updating, this property can be set to null to remove the image.',
				),
			headerBanner: z
				.strictObject({
					type: z
						.enum(['file', 'url', 'predefined'])
						.describe('The type for the uploaded content'),
					content: z
						.string()
						.describe(
							'For predefined type, the content will hold the reference to the image',
						),
				})
				.nullable()
				.optional()
				.describe(
					'When updating, this property can be set to null to remove the image.',
				),
			socialMediaBanner: kbSettingsImageInput
				.nullable()
				.optional()
				.describe(
					'When updating, this property can be set to null to remove the image.',
				),
			feedback: z
				.strictObject({
					style: z
						.enum(['thumbs', 'emoji1', 'emoji2', 'yesno'])
						.describe('Preferred style for the feedback'),
					enabled: z
						.boolean()
						.describe('When enabled feedback option will be visible'),
				})
				.optional(),
			ticketFormEnabled: z
				.boolean()
				.optional()
				.describe('Option whether to show the ticket form'),
			googleAnalyticsId: z
				.string()
				.min(1)
				.optional()
				.describe('Google Analytics tracking ID'),
		}),
	}),
	'sites.create': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property.'),
		language: z.string().describe('Language code.'),
		title: z.string().describe('Title for the site.'),
		description: z
			.string()
			.optional()
			.describe('The description you want to give for the site.'),
	}),
	'sites.remove': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property.'),
		siteId: z.string().min(1).describe('ID of site.'),
	}),
	'sites.get': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property.'),
		siteId: z.string().min(1).describe('ID of site.'),
		fields: z
			.array(
				z.enum([
					'id',
					'primary',
					'language',
					'title',
					'description',
					'header',
					'banner',
					'links',
					'ticketForm',
					'enabled',
					'widgetId',
				]),
			)
			.optional()
			.describe(
				'If specified, the items that will be provided in the array are the fields to be returned.',
			),
	}),
	'sites.addLink': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property.'),
		siteId: z.string().min(1).describe('ID of site.'),
		link: z.strictObject({
			label: z.string().describe('Label for naviation link'),
			url: z.string().describe('URL for naviation link'),
		}),
	}),
	'sites.removeLink': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property.'),
		siteId: z.string().min(1).describe('ID of site.'),
		linkId: z.string().min(1).describe('ID of link.'),
	}),
	'sites.updateLink': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property.'),
		siteId: z.string().min(1).describe('ID of site.'),
		linkId: z.string().min(1).describe('ID of link.'),
		link: z.strictObject({
			label: z.string().optional().describe('Label for naviation link'),
			url: z.string().optional().describe('URL for naviation link'),
		}),
	}),
	'sites.list': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property.'),
		fields: z
			.array(
				z.enum([
					'id',
					'primary',
					'language',
					'title',
					'description',
					'header',
					'banner',
					'links',
					'ticketForm',
					'enabled',
					'widgetId',
				]),
			)
			.optional()
			.describe(
				'If specified, the items that will be provided in the array are the fields to be returned.',
			),
	}),
	'sites.update': z.strictObject({
		propertyId: z.string().min(1).describe('ID of property.'),
		siteId: z.string().min(1).describe('ID of site.'),
		site: z.strictObject({
			language: z.string().optional().describe('Language code'),
			primary: z
				.boolean()
				.optional()
				.describe(
					'true if it is the primary site for the Knowledge base, otherwise false',
				),
			title: z.string().optional().describe('Title for the site'),
			description: z
				.string()
				.optional()
				.describe('The description you want to give for the site'),
			header: z.string().optional().describe('Site header'),
			banner: z
				.strictObject({
					title: z.string().optional().describe('Title for the banner'),
					subtitle: z.string().optional().describe('Subtitle for the banner'),
				})
				.optional(),
			ticketForm: z
				.strictObject({
					title: z.string().optional().describe('Label for navigation link'),
					nameLabel: z.string().optional().describe('Label for the name field'),
					emailLabel: z
						.string()
						.optional()
						.describe('Label for the email field'),
					subjectLabel: z
						.string()
						.optional()
						.describe('Label for the subject field'),
					messageLabel: z
						.string()
						.optional()
						.describe('Label for the message field'),
					enabled: z
						.boolean()
						.optional()
						.describe('An option whether to show the ticket form or not'),
					additionalFields: z
						.array(
							z.strictObject({
								type: z.enum(['text', 'file']).describe('Field type'),
								label: z.string().describe('Field label'),
							}),
						)
						.optional()
						.describe(
							'A custom fields can be added along with the default ones',
						),
				})
				.optional()
				.describe('Ticket Form'),
			enabled: z
				.boolean()
				.optional()
				.describe('true if site is enabled, otherwise false'),
			widgetId: z.string().min(1).optional().describe('tawk.to widget ID'),
		}),
	}),
	'webhooks.create': z.strictObject({
		propertyId: z.string().min(1).describe('Property id'),
		events: z
			.array(
				z.enum([
					'chat:start',
					'chat:end',
					'chat:transcript_created',
					'ticket:create',
				]),
			)
			.describe('Webhook events'),
		url: z.string().describe('HTTPS address that gets the events'),
		enabled: z.boolean().optional().describe('Webhook enabled state'),
		name: z.string().describe('Webhook config name'),
	}),
	'webhooks.remove': z.strictObject({
		hookId: z.string().min(1).describe('Webhook id'),
		propertyId: z.string().min(1).describe('Property id'),
	}),
	'webhooks.get': z.strictObject({
		hookId: z.string().min(1).describe('Webhook id'),
		propertyId: z.string().min(1).describe('Property id'),
	}),
	'webhooks.list': z.strictObject({
		propertyId: z.string().min(1).describe('Property id'),
	}),
	'webhooks.update': z.strictObject({
		hookId: z.string().min(1).describe('Webhook id'),
		propertyId: z.string().min(1).describe('Property id'),
		config: z
			.strictObject({
				events: z
					.array(
						z.enum([
							'chat:start',
							'chat:end',
							'chat:transcript_created',
							'ticket:create',
						]),
					)
					.optional()
					.describe('Webhook events'),
				url: z.string().optional().describe('Webhook url'),
				enabled: z.boolean().optional().describe('Webhook enabled state'),
				name: z.string().optional().describe('Webhook config name'),
			})
			.describe('Webhook config to be updated'),
	}),
	'metrics.chats': z.strictObject({
		propertyId: z.string().min(1).describe('Property id'),
		metrics: z
			.strictObject({
				total: z.boolean().optional().describe('Return total chats'),
				ratings: z.boolean().optional().describe('Return ratings statistics'),
				missed: z
					.boolean()
					.optional()
					.describe('Return missed chats statistics'),
				messages: z.boolean().optional().describe('Return messages statistics'),
				responseTime: z
					.boolean()
					.optional()
					.describe('Return response time statistics'),
				duration: z.boolean().optional().describe('Return duration statistics'),
			})
			.describe('Metrics options'),
		query: z
			.strictObject({
				startTime: when.describe('Start time (Format : datetime)'),
				endTime: when.describe('End time (Format : datetime)'),
				timezone: z
					.number()
					.int()
					.optional()
					.describe(
						'Timezone offset in minutes. Multiple of 15 (Default : 0 translates to +00:00, Min : -720, Max : 840)',
					),
				granularity: z
					.enum(['hour', 'day', 'week', 'month'])
					.optional()
					.describe('Histogram scale. (Default : day)'),
				tags: z.array(z.string()).optional().describe('Tags filter'),
				agents: z.array(z.string()).optional().describe('Agents filter'),
				departments: z
					.array(z.string())
					.optional()
					.describe('Departments filter'),
			})
			.describe('Query options'),
	}),
	'metrics.newTickets': z.strictObject({
		propertyId: z.string().min(1).describe('Property id'),
		metrics: z
			.strictObject({
				total: z.boolean().optional().describe('Return total new tickets'),
				source: z.boolean().optional().describe('Return source statistics'),
			})
			.describe('Metrics options'),
		query: queryInput.describe('Query options'),
	}),
	'metrics.reopenedTickets': z.strictObject({
		propertyId: z.string().min(1).describe('Property id'),
		metrics: z
			.strictObject({
				total: z.boolean().optional().describe('Return total reopened tickets'),
				reopenedBy: z
					.boolean()
					.optional()
					.describe('Return reopened tickets statistics'),
			})
			.describe('Metrics options'),
		query: queryInput.describe('Query options'),
	}),
	'metrics.resolvedTickets': z.strictObject({
		propertyId: z.string().min(1).describe('Property id'),
		metrics: z
			.strictObject({
				total: z.boolean().optional().describe('Return total resolved tickets'),
				resolutionTime: z
					.boolean()
					.optional()
					.describe('Return resolution time statistics'),
			})
			.describe('Metrics options'),
		query: z
			.strictObject({
				startTime: when.describe('Start time (Format : datetime)'),
				endTime: when.describe('End time (Format : datetime)'),
				timezone: z
					.number()
					.int()
					.optional()
					.describe(
						'Timezone offset in minutes. Multiple of 15 (Default : 0 translates to +00:00, Min : -720, Max : 840)',
					),
				granularity: z
					.enum(['hour', 'day', 'week', 'month'])
					.optional()
					.describe('Histogram scale. (Default : day)'),
				tags: z.array(z.string()).optional().describe('Tags filter'),
				resolvedBy: z
					.array(z.string())
					.optional()
					.describe(
						'Resolved by filter. The array can be combination of agent ids and/or sender emails',
					),
			})
			.describe('Query options'),
	}),
	'metrics.ticketResponses': z.strictObject({
		propertyId: z.string().min(1).describe('Property id'),
		metrics: z
			.strictObject({
				total: z
					.boolean()
					.optional()
					.describe('Return total responded tickets'),
				firstResponseTime: z
					.boolean()
					.optional()
					.describe('Return response time statistics'),
			})
			.describe('Metrics options'),
		query: z
			.strictObject({
				startTime: when.describe('Start time (Format : datetime)'),
				endTime: when.describe('End time (Format : datetime)'),
				timezone: z
					.number()
					.int()
					.optional()
					.describe(
						'Timezone offset in minutes. Multiple of 15 (Default : 0 translates to +00:00, Min : -720, Max : 840)',
					),
				granularity: z
					.enum(['hour', 'day', 'week', 'month'])
					.optional()
					.describe('Histogram scale. (Default : day)'),
				tags: z.array(z.string()).optional().describe('Tags filter'),
				firstRespondedBy: z
					.array(z.string())
					.optional()
					.describe('Assignee filter. Array of agent ids'),
			})
			.describe('Query options'),
	}),
};

// Outputs keep fields the vendor adds later. Only what every reply carries is required.
export const tawktoEndpointOutputSchemas = {
	'properties.createSite': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({ id: z.string() }),
	}),
	'properties.get': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			enabled: z.boolean().nullish(),
			domain: z.string().nullish(),
			agents: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						role: z.string().nullish(),
						enabled: z.boolean().nullish(),
					}),
				)
				.nullish(),
			widgets: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						name: z.string().nullish(),
						enabled: z.boolean().nullish(),
					}),
				)
				.nullish(),
			assets: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						name: z.string().nullish(),
						enabled: z.boolean().nullish(),
						config: z
							.looseObject({
								tawkId: z.string().nullish(),
								widgetId: z.string().nullish(),
								type: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			created: z.string().nullish(),
		}),
	}),
	'properties.list': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				propertyId: z.string().nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
				enabled: z.boolean().nullish(),
				domain: z.string().nullish(),
			}),
		),
	}),
	'widgets.create': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({
			widget: z.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
				language: z.string().nullish(),
			}),
		}),
	}),
	'widgets.addCard': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({ card: z.looseObject({ id: z.string().nullish() }) }),
	}),
	'widgets.removeCard': z.looseObject({ ok: z.boolean().nullish() }),
	'widgets.updateCard': z.looseObject({ ok: z.boolean().nullish() }),
	'widgets.get': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({
			id: z.string().nullish(),
			propertyId: z.string().nullish(),
			name: z.string().nullish(),
			enabled: z.boolean().nullish(),
			version: z.number().nullish(),
			language: z.string().nullish(),
			sessionShareable: z.boolean().nullish(),
			minimized: z
				.looseObject({
					desktop: z
						.looseObject({
							type: z.string().nullish(),
							height: z.number().nullish(),
							width: z.number().nullish(),
							borderRadiusTop: z.number().nullish(),
							borderRadiusBottom: z.number().nullish(),
						})
						.nullish(),
					mobile: z.looseObject({ type: z.string().nullish() }).nullish(),
				})
				.nullish(),
			maximized: z
				.looseObject({
					desktop: z
						.looseObject({
							height: z.number().nullish(),
							width: z.number().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			theme: z
				.looseObject({
					header: z
						.looseObject({
							text: z.string().nullish(),
							background: z.string().nullish(),
						})
						.nullish(),
					agent: agentRecord.nullish(),
					visitor: agentRecord.nullish(),
				})
				.nullish(),
			notification: z
				.looseObject({
					all: z
						.looseObject({
							estimatedWaitTime: z.boolean().nullish(),
							sound: z.boolean().nullish(),
							agentTyping: z.boolean().nullish(),
							visitorTyping: z.boolean().nullish(),
							tab: z.boolean().nullish(),
						})
						.nullish(),
					desktop: z.looseObject({ preview: z.boolean().nullish() }).nullish(),
					mobile: z.looseObject({ preview: z.boolean().nullish() }).nullish(),
				})
				.nullish(),
			behavior: z.looseObject({ click: z.string().nullish() }).nullish(),
			visibility: z
				.looseObject({
					all: z
						.looseObject({ showWhenOffline: z.boolean().nullish() })
						.nullish(),
					mobile: mobileRecord.nullish(),
					desktop: mobileRecord.nullish(),
				})
				.nullish(),
			features: z
				.looseObject({
					emoji: z.boolean().nullish(),
					uploads: z.boolean().nullish(),
					rating: z.boolean().nullish(),
					transcript: z.boolean().nullish(),
				})
				.nullish(),
			components: z
				.looseObject({
					liveChat: z.boolean().nullish(),
					kb: z.boolean().nullish(),
					webrtc: z.boolean().nullish(),
				})
				.nullish(),
			consent: z
				.looseObject({
					enabled: z.boolean().nullish(),
					form: z
						.looseObject({
							target: z.string().nullish(),
							message: z.string().nullish(),
							policy: policyRecord.nullish(),
							actions: actionsRecord.nullish(),
							aiLabeling: z.boolean().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			usPrivacyShield: z
				.looseObject({
					default: z
						.looseObject({
							enabled: z.boolean().nullish(),
							form: formRecord.nullish(),
						})
						.nullish(),
					CA: widgetUsPrivacyShieldStateRecord.nullish(),
					CT: widgetUsPrivacyShieldStateRecord.nullish(),
					DE: widgetUsPrivacyShieldStateRecord.nullish(),
					FL: widgetUsPrivacyShieldStateRecord.nullish(),
					IL: widgetUsPrivacyShieldStateRecord.nullish(),
					MA: widgetUsPrivacyShieldStateRecord.nullish(),
					MD: widgetUsPrivacyShieldStateRecord.nullish(),
					MI: widgetUsPrivacyShieldStateRecord.nullish(),
					MT: widgetUsPrivacyShieldStateRecord.nullish(),
					NH: widgetUsPrivacyShieldStateRecord.nullish(),
					NV: widgetUsPrivacyShieldStateRecord.nullish(),
					OR: widgetUsPrivacyShieldStateRecord.nullish(),
					PA: widgetUsPrivacyShieldStateRecord.nullish(),
					WA: widgetUsPrivacyShieldStateRecord.nullish(),
				})
				.nullish(),
			scheduler: z
				.looseObject({
					enabled: z.boolean().nullish(),
					config: z
						.looseObject({
							timezone: z.string().nullish(),
							schedule: z
								.array(
									z.looseObject({
										day: z.number().nullish(),
										start: z.number().nullish(),
										end: z.number().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			restrictions: z
				.looseObject({
					country: z
						.looseObject({
							enabled: z.boolean().nullish(),
							conditions: z
								.looseObject({
									mode: z.boolean().nullish(),
									items: z.array(z.string()).nullish(),
								})
								.nullish(),
						})
						.nullish(),
					url: z
						.looseObject({
							enabled: z.boolean().nullish(),
							conditions: z
								.looseObject({
									allow: z.array(z.string()).nullish(),
									deny: z.array(z.string()).nullish(),
								})
								.nullish(),
						})
						.nullish(),
					platform: z
						.looseObject({
							enabled: z.boolean().nullish(),
							conditions: z
								.looseObject({
									mode: z.boolean().nullish(),
									items: z.array(z.string()).nullish(),
								})
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			states: z
				.looseObject({
					online: z
						.looseObject({
							minimizedText: z.string().nullish(),
							cards: z
								.array(
									z.looseObject({
										id: z.string().nullish(),
										type: z.string().nullish(),
										enabled: z.boolean().nullish(),
										content: map.nullish(),
									}),
								)
								.nullish(),
							header: z.array(z.string()).nullish(),
							body: z.array(z.string()).nullish(),
						})
						.nullish(),
					away: awayRecord.nullish(),
					prechat: z
						.looseObject({
							handlers: z
								.looseObject({ form: z.boolean().nullish() })
								.nullish(),
							cards: z.array(widgetCardsRecord).nullish(),
							header: z.array(z.string()).nullish(),
							body: z.array(z.string()).nullish(),
						})
						.nullish(),
					offline: awayRecord.nullish(),
				})
				.nullish(),
			bubble: z
				.looseObject({
					type: z.string().nullish(),
					config: z
						.union([
							z.looseObject({
								content: z.string().nullish(),
								background: z.string().nullish(),
								foreground: z.string().nullish(),
							}),
							z.looseObject({
								width: z.number().nullish(),
								height: z.number().nullish(),
								zIndex: z.number().nullish(),
								rotate: z.number().nullish(),
								offsetX: z.number().nullish(),
								offsetY: z.number().nullish(),
								image: z
									.looseObject({
										type: z.string().nullish(),
										content: z.string().nullish(),
									})
									.nullish(),
							}),
						])
						.nullish(),
				})
				.nullish(),
		}),
	}),
	'widgets.getGlobalSettings': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({
			settings: z.looseObject({ secureJsAPI: z.boolean().nullish() }),
		}),
	}),
	'widgets.updateGlobalSettings': z.looseObject({ ok: z.boolean().nullish() }),
	'widgets.remove': z.looseObject({ ok: z.boolean().nullish() }),
	'widgets.update': z.looseObject({ ok: z.boolean().nullish() }),
	'agents.get': z.looseObject({ ok: z.boolean().nullish(), data: dataRecord }),
	'agents.me': z.looseObject({ ok: z.boolean().nullish(), data: dataRecord }),
	'members.list': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				role: z.string().nullish(),
				enabled: z.boolean().nullish(),
			}),
		),
	}),
	'members.listInvites': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				id: z.string().nullish(),
				propertyId: z.string().nullish(),
				role: z.string().nullish(),
				email: z.string().nullish(),
				invitedBy: z.string().nullish(),
				createdOn: z.string().nullish(),
			}),
		),
	}),
	'members.invite': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({ id: z.string() }),
		warnings: z.array(z.string()).nullish(),
	}),
	'members.updateInvite': z.looseObject({
		ok: z.boolean().nullish(),
		found: z.boolean().nullish(),
	}),
	'members.revokeInvite': z.looseObject({
		ok: z.boolean().nullish(),
		found: z.boolean().nullish(),
		data: z.looseObject({ id: z.string() }),
	}),
	'members.enable': z.looseObject({ ok: z.boolean().nullish() }),
	'members.disable': z.looseObject({ ok: z.boolean().nullish() }),
	'members.updateRole': z.looseObject({ ok: z.boolean().nullish() }),
	'members.remove': z.looseObject({ ok: z.boolean().nullish() }),
	'members.updateAccess': z.looseObject({ ok: z.boolean().nullish() }),
	'people.create': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({ person: personRecord }),
	}),
	'people.get': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({ person: personRecord }),
	}),
	'people.list': z.looseObject({
		ok: z.boolean().nullish(),
		warnings: warningsRecord.nullish(),
		data: z.looseObject({
			total: z.number().nullish(),
			people: z.array(personRecord),
			next: z.string().nullish(),
			previous: z.string().nullish(),
			hasNext: z.boolean().nullish(),
			hasPrevious: z.boolean().nullish(),
		}),
	}),
	'people.search': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({
			records: z.array(
				z.looseObject({
					id: z.string().nullish(),
					name: nameRecord.nullish(),
					email: z.string().nullish(),
					phone: z.string().nullish(),
					organization: dataRecord.nullish(),
				}),
			),
			next: z.string().nullish(),
			previous: z.string().nullish(),
			hasNext: z.boolean().nullish(),
			hasPrevious: z.boolean().nullish(),
		}),
	}),
	'people.update': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({ person: personRecord }),
	}),
	'people.changeExternalUser': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({ person: personRecord }),
	}),
	'people.setExternalUser': z.looseObject({ ok: z.boolean().nullish() }),
	'people.addEmail': z.looseObject({ ok: z.boolean().nullish() }),
	'people.updateEmail': z.looseObject({ ok: z.boolean().nullish() }),
	'people.setPrimaryEmail': z.looseObject({ ok: z.boolean().nullish() }),
	'people.removeEmail': z.looseObject({ ok: z.boolean().nullish() }),
	'people.addPhone': z.looseObject({ ok: z.boolean().nullish() }),
	'people.updatePhone': z.looseObject({ ok: z.boolean().nullish() }),
	'people.setPrimaryPhone': z.looseObject({ ok: z.boolean().nullish() }),
	'people.removePhone': z.looseObject({ ok: z.boolean().nullish() }),
	'people.addTag': z.looseObject({ ok: z.boolean().nullish() }),
	'people.removeTag': z.looseObject({ ok: z.boolean().nullish() }),
	'people.linkOrganization': z.looseObject({ ok: z.boolean().nullish() }),
	'people.unlinkOrganization': z.looseObject({ ok: z.boolean().nullish() }),
	'attributes.list': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({ dataAttributes: z.array(dataAttributeRecord) }),
	}),
	'attributes.listInternal': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({
			dataAttributes: z.array(
				z.looseObject({
					id: z.string().nullish(),
					key: z.string().nullish(),
					object: z.string().nullish(),
					path: z.string().nullish(),
					fullPath: z.string().nullish(),
					dataType: z.string().nullish(),
					label: z.string().nullish(),
					options: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								label: z.string().nullish(),
							}),
						)
						.nullish(),
					filterable: z.boolean().nullish(),
					sortable: z.boolean().nullish(),
					writable: z.boolean().nullish(),
					custom: z.boolean().nullish(),
				}),
			),
		}),
	}),
	'attributes.create': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({ dataAttribute: dataAttributeRecord }),
	}),
	'attributes.update': z.looseObject({ ok: z.boolean().nullish() }),
	'attributes.remove': z.looseObject({ ok: z.boolean().nullish() }),
	'attributes.addOption': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({
			id: z.string().nullish(),
			label: z.string().nullish(),
		}),
	}),
	'attributes.updateOption': z.looseObject({ ok: z.boolean().nullish() }),
	'attributes.removeOption': z.looseObject({ ok: z.boolean().nullish() }),
	'organizations.create': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({ organization: organizationRecord }),
	}),
	'organizations.get': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({ organization: organizationRecord }),
	}),
	'organizations.list': z.looseObject({
		ok: z.boolean().nullish(),
		warnings: warningsRecord.nullish(),
		data: z.looseObject({
			total: z.number().nullish(),
			organizations: z.array(organizationRecord),
			next: z.string().nullish(),
			previous: z.string().nullish(),
			hasNext: z.boolean().nullish(),
			hasPrevious: z.boolean().nullish(),
		}),
	}),
	'organizations.update': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({ organization: organizationRecord }),
	}),
	'organizations.addEmail': z.looseObject({ ok: z.boolean().nullish() }),
	'organizations.updateEmail': z.looseObject({ ok: z.boolean().nullish() }),
	'organizations.setPrimaryEmail': z.looseObject({ ok: z.boolean().nullish() }),
	'organizations.removeEmail': z.looseObject({ ok: z.boolean().nullish() }),
	'organizations.addPhone': z.looseObject({ ok: z.boolean().nullish() }),
	'organizations.updatePhone': z.looseObject({ ok: z.boolean().nullish() }),
	'organizations.setPrimaryPhone': z.looseObject({ ok: z.boolean().nullish() }),
	'organizations.removePhone': z.looseObject({ ok: z.boolean().nullish() }),
	'organizations.addTag': z.looseObject({ ok: z.boolean().nullish() }),
	'organizations.removeTag': z.looseObject({ ok: z.boolean().nullish() }),
	'contacts.uploadImage': z.looseObject({ name: z.string() }),
	'notes.createForPerson': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({ note: noteRecord }),
	}),
	'notes.createForOrganization': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({ note: noteRecord }),
	}),
	'notes.get': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({ note: noteRecord }),
	}),
	'notes.listForPerson': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({
			notes: z.array(noteRecord),
			next: z.string().nullish(),
			previous: z.string().nullish(),
			hasNext: z.boolean().nullish(),
			hasPrevious: z.boolean().nullish(),
		}),
	}),
	'notes.listForOrganization': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({
			notes: z.array(noteRecord),
			next: z.string().nullish(),
			previous: z.string().nullish(),
			hasNext: z.boolean().nullish(),
			hasPrevious: z.boolean().nullish(),
		}),
	}),
	'notes.update': z.looseObject({ ok: z.boolean().nullish() }),
	'notes.remove': z.looseObject({ ok: z.boolean().nullish() }),
	'timeline.list': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({
			total: z.number().nullish(),
			records: z.array(
				z.looseObject({
					id: z.string().nullish(),
					personId: z.string().nullish(),
					organizationId: z.string().nullish(),
					object: z
						.looseObject({
							type: z.string().nullish(),
							id: z.string().nullish(),
						})
						.nullish(),
					type: z.string().nullish(),
					activity: z.string().nullish(),
					data: map.nullish(),
					executedBy: z
						.looseObject({
							type: z.string().nullish(),
							id: z.string().nullish(),
						})
						.nullish(),
					relatedObjects: z
						.looseObject({
							person: map.nullish(),
							people: z.array(map).nullish(),
						})
						.nullish(),
					createdOn: z.string().nullish(),
				}),
			),
			next: z.string().nullish(),
			previous: z.string().nullish(),
			hasNext: z.boolean().nullish(),
			hasPrevious: z.boolean().nullish(),
		}),
	}),
	'chats.get': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({
			id: z.string().nullish(),
			type: z.string().nullish(),
			propertyId: z.string().nullish(),
			status: z.string().nullish(),
			visitor: visitorRecord.nullish(),
			location: locationRecord.nullish(),
			domain: z.string().nullish(),
			ip: z.string().nullish(),
			personId: z.string().nullish(),
			messageCount: z.number().nullish(),
			chatDuration: z.number().nullish(),
			rating: z.number().nullish(),
			agents: z.array(z.string()),
			createdOn: z.string().nullish(),
			updatedOn: z.string().nullish(),
			deleted: z.boolean().nullish(),
			tags: z.array(z.string()),
			offlineForm: z.boolean().nullish(),
			messages: z.array(messageRecord),
		}),
	}),
	'chats.list': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				id: z.string().nullish(),
				type: z.string().nullish(),
				propertyId: z.string().nullish(),
				status: z.string().nullish(),
				visitor: visitorRecord.nullish(),
				location: locationRecord.nullish(),
				domain: z.string().nullish(),
				ip: z.string().nullish(),
				personId: z.string().nullish(),
				messageCount: z.number().nullish(),
				chatDuration: z.number().nullish(),
				rating: z.number().nullish(),
				agents: z.array(z.string()).nullish(),
				createdOn: z.string().nullish(),
				updatedOn: z.string().nullish(),
				deleted: z.boolean().nullish(),
				tags: z.array(z.string()).nullish(),
				offlineForm: z.boolean().nullish(),
				messages: z.array(messageRecord).nullish(),
			}),
		),
	}),
	'tickets.get': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({
			id: z.string().nullish(),
			humanId: z.number().nullish(),
			type: z.string().nullish(),
			source: z.string().nullish(),
			propertyId: z.string().nullish(),
			subject: z.string().nullish(),
			message: z.string().nullish(),
			requester: requesterRecord.nullish(),
			personId: z.string().nullish(),
			status: z.string().nullish(),
			priority: z.string().nullish(),
			createdOn: z.string().nullish(),
			updatedOn: z.string().nullish(),
			deleted: z.boolean().nullish(),
			tags: z.array(z.string()),
			spam: z.boolean().nullish(),
			creator: creatorRecord.nullish(),
			assignee: assigneeRecord.nullish(),
			events: z.array(
				z.looseObject({
					operation: z.string().nullish(),
					createdOn: z.string().nullish(),
					creator: assigneeRecord.nullish(),
					data: map.nullish(),
				}),
			),
		}),
	}),
	'tickets.list': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				id: z.string().nullish(),
				humanId: z.number().nullish(),
				type: z.string().nullish(),
				source: z.string().nullish(),
				propertyId: z.string().nullish(),
				subject: z.string().nullish(),
				message: z.string().nullish(),
				requester: requesterRecord.nullish(),
				personId: z.string().nullish(),
				status: z.string().nullish(),
				priority: z.string().nullish(),
				createdOn: z.string().nullish(),
				updatedOn: z.string().nullish(),
				deleted: z.boolean().nullish(),
				tags: z.array(z.string()).nullish(),
				spam: z.boolean().nullish(),
				creator: creatorRecord.nullish(),
				assignee: assigneeRecord.nullish(),
			}),
		),
	}),
	'tabs.create': z.looseObject({
		ok: z.boolean().nullish(),
		data: dataRecord2,
	}),
	'tabs.listAvailable': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({
			available: z.array(
				z.looseObject({
					type: z.string().nullish(),
					subType: z.string().nullish(),
				}),
			),
		}),
	}),
	'tabs.get': z.looseObject({ ok: z.boolean().nullish(), data: dataRecord2 }),
	'tabs.list': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({
			tabs: z.array(dataRecord2),
			updatedOn: z.string().nullish(),
		}),
	}),
	'tabs.remove': z.looseObject({ ok: z.boolean().nullish() }),
	'tabs.update': z.looseObject({ ok: z.boolean().nullish() }),
	'articles.create': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({
			article: z.looseObject({
				id: z.string().nullish(),
				meta: z
					.looseObject({
						visibility: z.string().nullish(),
						categories: z
							.array(
								z.looseObject({
									id: z.string().nullish(),
									name: z.string().nullish(),
									primary: z.boolean().nullish(),
								}),
							)
							.nullish(),
						relatedArticles: z
							.array(
								z.looseObject({
									id: z.string().nullish(),
									title: z.string().nullish(),
								}),
							)
							.nullish(),
						sites: z
							.array(
								z.looseObject({
									id: z.string().nullish(),
									author: z.string().nullish(),
									status: z.string().nullish(),
								}),
							)
							.nullish(),
						feedback: feedbackRecord.nullish(),
						createdAt: z.string().nullish(),
						updatedAt: z.string().nullish(),
					})
					.nullish(),
				content: z
					.looseObject({
						siteId: z.string().nullish(),
						title: z.string().nullish(),
						status: z.string().nullish(),
						subtitle: z.string().nullish(),
						author: z.string().nullish(),
						slug: z.string().nullish(),
						metadata: z
							.looseObject({
								banner: z
									.looseObject({
										type: z.string().nullish(),
										content: z.string().nullish(),
									})
									.nullish(),
								description: z.string().nullish(),
							})
							.nullish(),
						contents: z
							.array(
								z.union([
									z.looseObject({
										type: z.string().nullish(),
										content: z
											.looseObject({
												text: z.string().nullish(),
												heading: z.string().nullish(),
												color: z.string().nullish(),
											})
											.nullish(),
									}),
									z.looseObject({
										type: z.string().nullish(),
										content: z
											.looseObject({
												text: z.string().nullish(),
												color: z.string().nullish(),
												backgroundColor: z.string().nullish(),
												size: z.number().nullish(),
											})
											.nullish(),
									}),
									z.looseObject({
										type: z.string().nullish(),
										content: z
											.looseObject({
												url: z.string().nullish(),
												alignment: z.string().nullish(),
											})
											.nullish(),
									}),
									z.looseObject({
										type: z.string().nullish(),
										content: z
											.looseObject({
												text: z.string().nullish(),
												mime: z.string().nullish(),
											})
											.nullish(),
									}),
									z.looseObject({
										type: z.string().nullish(),
										content: z
											.looseObject({
												url: z.string().nullish(),
												source: z.string().nullish(),
												options: z
													.looseObject({
														startTime: z.string().nullish(),
														endTime: z.string().nullish(),
														autoplay: z.boolean().nullish(),
														mobile: z.boolean().nullish(),
														mute: z.boolean().nullish(),
														controls: z.boolean().nullish(),
														loop: z.boolean().nullish(),
														branding: z.boolean().nullish(),
														privacy: z.boolean().nullish(),
														controlsColor: z.string().nullish(),
														introTitle: z.boolean().nullish(),
														introPortrait: z.boolean().nullish(),
														introByLine: z.boolean().nullish(),
														info: z.boolean().nullish(),
														logo: z.boolean().nullish(),
													})
													.nullish(),
											})
											.nullish(),
									}),
									z.looseObject({
										type: z.string().nullish(),
										content: z
											.looseObject({
												type: z.string().nullish(),
												height: z.number().nullish(),
												color: z.string().nullish(),
											})
											.nullish(),
									}),
									z.looseObject({
										type: z.string().nullish(),
										content: z
											.looseObject({
												rows: z.number().nullish(),
												columns: z.number().nullish(),
												color: z.string().nullish(),
												backgroundColor: z.string().nullish(),
												head: z
													.looseObject({
														cells: z
															.array(
																z.looseObject({ value: z.string().nullish() }),
															)
															.nullish(),
													})
													.nullish(),
												body: z
													.array(
														z.looseObject({ cells: z.array(map).nullish() }),
													)
													.nullish(),
											})
											.nullish(),
									}),
								]),
							)
							.nullish(),
					})
					.nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
			}),
		}),
	}),
	'articles.removeTranslation': z.looseObject({ ok: z.boolean().nullish() }),
	'articles.remove': z.looseObject({ ok: z.boolean().nullish() }),
	'articles.get': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({
			article: z.looseObject({
				id: z.string().nullish(),
				meta: z
					.looseObject({
						visibility: z.string().nullish(),
						categories: z
							.array(
								z.looseObject({
									id: z.string().nullish(),
									name: z.string().nullish(),
									primary: z.boolean().nullish(),
								}),
							)
							.nullish(),
						relatedArticles: z
							.array(
								z.looseObject({
									id: z.string().nullish(),
									title: z.string().nullish(),
								}),
							)
							.nullish(),
						sites: z
							.array(
								z.looseObject({
									id: z.string().nullish(),
									author: z.string().nullish(),
									status: z.string().nullish(),
								}),
							)
							.nullish(),
						feedback: feedbackRecord.nullish(),
						createdAt: z.string().nullish(),
						updatedAt: z.string().nullish(),
					})
					.nullish(),
				content: z
					.looseObject({
						siteId: z.string().nullish(),
						title: z.string().nullish(),
						status: z.string().nullish(),
						subtitle: z.string().nullish(),
						author: z.string().nullish(),
						slug: z.string().nullish(),
						metadata: z
							.looseObject({
								banner: z
									.looseObject({
										type: z.string().nullish(),
										content: z.string().nullish(),
									})
									.nullish(),
								description: z.string().nullish(),
							})
							.nullish(),
						contents: z
							.array(
								z.union([
									z.looseObject({
										type: z.string().nullish(),
										content: z
											.looseObject({
												text: z.string().nullish(),
												heading: z.string().nullish(),
												color: z.string().nullish(),
											})
											.nullish(),
									}),
									z.looseObject({
										type: z.string().nullish(),
										content: z
											.looseObject({
												text: z.string().nullish(),
												color: z.string().nullish(),
												backgroundColor: z.string().nullish(),
												size: z.number().nullish(),
											})
											.nullish(),
									}),
									z.looseObject({
										type: z.string().nullish(),
										content: z
											.looseObject({
												url: z.string().nullish(),
												alignment: z.string().nullish(),
											})
											.nullish(),
									}),
									z.looseObject({
										type: z.string().nullish(),
										content: z
											.looseObject({
												text: z.string().nullish(),
												mime: z.string().nullish(),
											})
											.nullish(),
									}),
									z.looseObject({
										type: z.string().nullish(),
										content: z
											.looseObject({
												url: z.string().nullish(),
												source: z.string().nullish(),
												options: z
													.looseObject({
														startTime: z.string().nullish(),
														endTime: z.string().nullish(),
														autoplay: z.boolean().nullish(),
														mobile: z.boolean().nullish(),
														mute: z.boolean().nullish(),
														controls: z.boolean().nullish(),
														loop: z.boolean().nullish(),
														branding: z.boolean().nullish(),
														privacy: z.boolean().nullish(),
														controlsColor: z.string().nullish(),
														introTitle: z.boolean().nullish(),
														introPortrait: z.boolean().nullish(),
														introByLine: z.boolean().nullish(),
														info: z.boolean().nullish(),
														logo: z.boolean().nullish(),
													})
													.nullish(),
											})
											.nullish(),
									}),
									z.looseObject({
										type: z.string().nullish(),
										content: z
											.looseObject({
												type: z.string().nullish(),
												height: z.number().nullish(),
												color: z.string().nullish(),
											})
											.nullish(),
									}),
									z.looseObject({
										type: z.string().nullish(),
										content: z
											.looseObject({
												rows: z.number().nullish(),
												columns: z.number().nullish(),
												color: z.string().nullish(),
												backgroundColor: z.string().nullish(),
												head: z
													.looseObject({
														cells: z
															.array(
																z.looseObject({ value: z.string().nullish() }),
															)
															.nullish(),
													})
													.nullish(),
												body: z
													.array(
														z.looseObject({ cells: z.array(map).nullish() }),
													)
													.nullish(),
											})
											.nullish(),
									}),
								]),
							)
							.nullish(),
					})
					.nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
			}),
		}),
	}),
	'articles.list': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({
			total: z.number().nullish(),
			articles: z
				.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					visibility: z.string().nullish(),
					categories: z.array(categorieRecord).nullish(),
					sites: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								author: z.string().nullish(),
								status: z.string().nullish(),
							}),
						)
						.nullish(),
					feedback: feedbackRecord.nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					highlight: z
						.looseObject({ title: z.array(z.string()).nullish() })
						.nullish(),
				})
				.nullish(),
			next: z.string().nullish(),
			previous: z.string().nullish(),
			hasNext: z.boolean().nullish(),
			hasPrevious: z.boolean().nullish(),
		}),
	}),
	'articles.search': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({
			total: z.number().nullish(),
			articles: z.array(
				z.looseObject({
					id: z.string().nullish(),
					siteId: z.string().nullish(),
					articleId: z.string().nullish(),
					author: z.string().nullish(),
					slug: z.string().nullish(),
					title: z.string().nullish(),
					subtitle: z.string().nullish(),
					status: z.string().nullish(),
					visibility: z.string().nullish(),
					categories: z.array(categorieRecord).nullish(),
					highlight: z
						.looseObject({
							title: z.array(z.string()).nullish(),
							subtitle: z.array(z.string()).nullish(),
							contents: z.array(z.string()).nullish(),
						})
						.nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
				}),
			),
			next: z.string().nullish(),
			previous: z.string().nullish(),
			hasNext: z.boolean().nullish(),
			hasPrevious: z.boolean().nullish(),
		}),
	}),
	'articles.update': z.looseObject({ ok: z.boolean().nullish() }),
	'categories.listArticles': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({
			articles: z.array(
				z.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					position: z.string().nullish(),
				}),
			),
		}),
	}),
	'categories.moveArticle': z.looseObject({ ok: z.boolean().nullish() }),
	'categories.create': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({
			category: z.looseObject({
				meta: z
					.looseObject({
						icon: iconRecord.nullish(),
						parent: z.string().nullish(),
						position: z.number().nullish(),
					})
					.nullish(),
				content: z
					.looseObject({
						siteId: z.string().nullish(),
						name: z.string().nullish(),
						description: z.string().nullish(),
						slug: z.string().nullish(),
						createdAt: z.string().nullish(),
						updatedAt: z.string().nullish(),
					})
					.nullish(),
			}),
		}),
	}),
	'categories.removeTranslation': z.looseObject({ ok: z.boolean().nullish() }),
	'categories.remove': z.looseObject({ ok: z.boolean().nullish() }),
	'categories.get': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({
			category: z.looseObject({
				meta: z
					.looseObject({
						icon: iconRecord.nullish(),
						parent: z.string().nullish(),
						position: z.number().nullish(),
					})
					.nullish(),
				content: z
					.looseObject({
						siteId: z.string().nullish(),
						name: z.string().nullish(),
						description: z.string().nullish(),
						slug: z.string().nullish(),
						createdAt: z.string().nullish(),
						updatedAt: z.string().nullish(),
					})
					.nullish(),
			}),
		}),
	}),
	'categories.list': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({
			categories: z.array(
				z.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					slug: z.string().nullish(),
					sites: z.array(z.string()).nullish(),
					icon: iconRecord.nullish(),
					position: z.number().nullish(),
					parent: z.string().nullish(),
					articlesCount: z.number().nullish(),
					hasChildren: z.boolean().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
				}),
			),
		}),
	}),
	'categories.update': z.looseObject({ ok: z.boolean().nullish() }),
	'knowledgeBase.create': z.looseObject({ ok: z.boolean().nullish() }),
	'knowledgeBase.listFonts': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				displayName: z.string().nullish(),
				code: z.string().nullish(),
			}),
		),
	}),
	'knowledgeBase.listLanguages': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				displayName: z.string().nullish(),
				code: z.string().nullish(),
			}),
		),
	}),
	'knowledgeBase.addDomainCandidate': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({
			fqdn: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
		}),
	}),
	'knowledgeBase.checkDomain': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({ available: z.boolean() }),
	}),
	'knowledgeBase.checkSubdomain': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({ available: z.boolean() }),
	}),
	'knowledgeBase.getSettings': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({
			settings: z.looseObject({
				sites: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							language: z.string().nullish(),
							primary: z.boolean().nullish(),
							enabled: z.boolean().nullish(),
						}),
					)
					.nullish(),
				locked: z.boolean().nullish(),
				published: z.boolean().nullish(),
				whitelabel: z
					.looseObject({
						expiry: z.string().nullish(),
						enabled: z.boolean().nullish(),
					})
					.nullish(),
				domain: z.string().nullish(),
				subdomain: z.string().nullish(),
				domainCandidate: z
					.looseObject({
						fqdn: z.string().nullish(),
						createdAt: z.string().nullish(),
						updatedAt: z.string().nullish(),
						failed: z.boolean().nullish(),
						reason: z.string().nullish(),
					})
					.nullish(),
				secureDomain: z.boolean().nullish(),
				socialLinks: z
					.looseObject({
						linkedin: z.string().nullish(),
						facebook: z.string().nullish(),
						instagram: z.string().nullish(),
						twitter: z.string().nullish(),
					})
					.nullish(),
				colors: z
					.looseObject({
						primary: z.string().nullish(),
						highlight: z.string().nullish(),
						headingText: z.string().nullish(),
						categoryText: z.string().nullish(),
					})
					.nullish(),
				font: z.string().nullish(),
				homepageLayout: z.string().nullish(),
				logo: z
					.looseObject({
						type: z.string().nullish(),
						content: z.string().nullish(),
					})
					.nullish(),
				favicon: kbSettingsImageRecord.nullish(),
				headerBanner: z
					.looseObject({
						type: z.string().nullish(),
						content: z.string().nullish(),
					})
					.nullish(),
				socialMediaBanner: kbSettingsImageRecord.nullish(),
				feedback: z
					.looseObject({
						style: z.string().nullish(),
						enabled: z.boolean().nullish(),
					})
					.nullish(),
				ticketFormEnabled: z.boolean().nullish(),
				googleAnalyticsId: z.string().nullish(),
				kbUrl: z.string().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
			}),
		}),
	}),
	'knowledgeBase.removeDomainCandidate': z.looseObject({
		ok: z.boolean().nullish(),
	}),
	'knowledgeBase.removeDomain': z.looseObject({ ok: z.boolean().nullish() }),
	'knowledgeBase.updateSubdomain': z.looseObject({ ok: z.boolean().nullish() }),
	'knowledgeBase.updateSettings': z.looseObject({ ok: z.boolean().nullish() }),
	'sites.create': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({
			site: z.looseObject({
				id: z.string().nullish(),
				banner: map.nullish(),
				ticketForm: map.nullish(),
				links: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							label: z.string().nullish(),
							url: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		}),
	}),
	'sites.remove': z.looseObject({ ok: z.boolean().nullish() }),
	'sites.get': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({ site: siteRecord }),
	}),
	'sites.addLink': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({
			link: z.looseObject({
				id: z.string().nullish(),
				label: z.string().nullish(),
				url: z.string().nullish(),
			}),
		}),
	}),
	'sites.removeLink': z.looseObject({ ok: z.boolean().nullish() }),
	'sites.updateLink': z.looseObject({ ok: z.boolean().nullish() }),
	'sites.list': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({ sites: z.array(siteRecord) }),
	}),
	'sites.update': z.looseObject({ ok: z.boolean().nullish() }),
	'webhooks.create': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({ hookId: z.string() }),
	}),
	'webhooks.remove': z.looseObject({ ok: z.boolean().nullish() }),
	'webhooks.get': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({
			hookId: z.string().nullish(),
			propertyId: z.string().nullish(),
			name: z.string().nullish(),
			url: z.string().nullish(),
			events: z.array(z.string()),
			enabled: z.boolean().nullish(),
			createdOn: z.string().nullish(),
			updatedOn: z.string().nullish(),
		}),
	}),
	'webhooks.list': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({
			hooks: z.array(
				z.looseObject({
					hookId: z.string().nullish(),
					propertyId: z.string().nullish(),
					name: z.string().nullish(),
					url: z.string().nullish(),
					events: z.array(z.string()).nullish(),
					enabled: z.boolean().nullish(),
					createdOn: z.string().nullish(),
					updatedOn: z.string().nullish(),
				}),
			),
		}),
	}),
	'webhooks.update': z.looseObject({ ok: z.boolean().nullish() }),
	'metrics.chats': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({
			metrics: z.array(
				z.looseObject({
					date: z.string().nullish(),
					total: z.number().nullish(),
					ratings: z
						.looseObject({
							positive: z.number().nullish(),
							negative: z.number().nullish(),
						})
						.nullish(),
					missed: z
						.looseObject({
							total: z.number().nullish(),
							offline: z.number().nullish(),
						})
						.nullish(),
					messages: messagesRecord.nullish(),
					reponseTime: reponseTimeRecord.nullish(),
					duration: messagesRecord.nullish(),
				}),
			),
		}),
	}),
	'metrics.newTickets': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({
			metrics: z.array(
				z.looseObject({
					date: z.string().nullish(),
					total: z.number().nullish(),
					source: z
						.looseObject({
							email: z.number().nullish(),
							agent: z.number().nullish(),
							chat: z.number().nullish(),
						})
						.nullish(),
				}),
			),
		}),
	}),
	'metrics.reopenedTickets': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({
			metrics: z.array(
				z.looseObject({
					date: z.string().nullish(),
					total: z.number().nullish(),
					reopenedBy: z
						.looseObject({
							agent: z.number().nullish(),
							user: z.number().nullish(),
						})
						.nullish(),
				}),
			),
		}),
	}),
	'metrics.resolvedTickets': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({
			metrics: z.array(
				z.looseObject({
					date: z.string().nullish(),
					total: z.number().nullish(),
					resolutionTime: reponseTimeRecord.nullish(),
				}),
			),
		}),
	}),
	'metrics.ticketResponses': z.looseObject({
		ok: z.boolean().nullish(),
		data: z.looseObject({
			metrics: z.array(
				z.looseObject({
					date: z.string().nullish(),
					total: z.number().nullish(),
					firstResponseTime: reponseTimeRecord.nullish(),
				}),
			),
		}),
	}),
};
