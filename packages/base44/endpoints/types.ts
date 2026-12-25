import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

// Some custom fields and future response attributes have no fixed shape in the API.
const identifier = z.union([z.string().min(1), z.number()]);
const segment = identifier.refine(
	(value) =>
		!['.', '..'].includes(String(value)) &&
		!/[\\/\x00-\x1f\x7f]/.test(String(value)),
);
// An ID in a reply can be empty.
const replyId = z.union([z.string(), z.number()]);
// Base44 accepts User here, but then works on a separate set of records and not on the users of the app.
const entityName = segment
	.refine(
		(value) => value !== 'User',
		'Use the users operations for the users of an app',
	)
	.describe('Name of the entity, as entities.list gives it.');
const pagePath = z
	.string()
	.min(1)
	.refine(
		(value) =>
			value.split('/').every((part) => part && part !== '.' && part !== '..') &&
			!/[\\\x00-\x1f\x7f]/.test(value),
	);
// {"$and":[]} and {"$or":[{}]} name no condition, and may match every record.
function narrows(filter: Record<string, unknown>): boolean {
	const parts = Object.entries(filter);
	return (
		parts.length > 0 &&
		parts.every(
			([name, value]) =>
				!name.startsWith('$') ||
				!Array.isArray(value) ||
				(value.length > 0 &&
					value.every(
						(part) =>
							typeof part !== 'object' ||
							part === null ||
							narrows(part as Record<string, unknown>),
					)),
		)
	);
}
// Comes with a read and can not be changed here. It is accepted, so a record can be sent back whole, and left out of the request.
const fromRead = z
	.json()
	.optional()
	.describe("From the read. It can't be changed here, so it is not sent.");
export const base44EndpointInputSchemas = {
	'apps.list': z.strictObject({
		workspace_id: identifier
			.optional()
			.describe(
				"ID of the workspace to list apps from. Omit to use your personal workspace, or the token's workspace when you call with a personal access token. You must be a member of the workspace you request. Each request lists the apps in a single workspace.",
			),
		fields: z
			.string()
			.optional()
			.describe(
				'Comma-separated list of fields to return. For example, `id,name,slug,status`. Omit to receive the full app document.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Single field to sort by, prefixed with `-` for descending. For example, `-created_date` returns newest first.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(10000)
			.optional()
			.describe(
				'Maximum number of apps to return. Omit to return all the apps you can access.',
			),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of apps to skip before the page starts. Combine with `limit` to page through results.',
			),
		filter_mode: z
			.enum(['all_apps_workspace', 'my_apps_workspace'])
			.optional()
			.describe(
				"Which of the workspace's apps to list. With `all_apps_workspace`, a workspace owner or admin gets every app in the workspace, and anyone else gets the apps they collaborate on. With `my_apps_workspace`, everyone gets only the apps they collaborate on. Defaults to `all_apps_workspace`.",
			),
		search: z
			.string()
			.optional()
			.describe(
				"Text to match, case-insensitively, in the app's name, description, or creator's email. An app ID matches that app exactly, and a full email address matches the apps that person created or owns.",
			),
		folder_id: identifier
			.optional()
			.describe(
				"Only return apps in this folder. Get folder IDs from List app folders. You still only get apps you can access, and a folder you can't see returns an empty list.",
			),
		exclude_foldered: z
			.enum(['true'])
			.optional()
			.describe(
				'Set to `true` to leave out apps that are in a folder you can see. Ignored when `folder_id` is set.',
			),
		include_folder_ids: z
			.enum(['true'])
			.optional()
			.describe(
				'Set to `true` to add `folder_ids` to each app: the IDs of the folders you can see that hold it.',
			),
	}),
	'apps.get': z.strictObject({ app_id: segment.describe('App ID.') }),
	'apps.create': z.strictObject({
		body: z.strictObject({
			name: z
				.string()
				.optional()
				.describe(
					"Display name of the app. Omit it to have Base44 name the app once a build turn changes it. The app's URL slug is built from the name.",
				),
			user_description: z
				.string()
				.optional()
				.describe(
					'Description of the app. When you omit `name`, Base44 replaces it with a generated description once a build turn changes the app.',
				),
			custom_instructions: z
				.string()
				.optional()
				.describe(
					'Instructions the builder follows on every turn, starting with the first build. Only the first 10,000 characters reach the builder.',
				),
			organization_id: identifier
				.optional()
				.describe(
					"ID of the workspace to create the app in. Omit to use your default workspace, or the token's workspace when you call with a personal access token. You must have an editor-capable role (Editor or above) in the workspace. Viewers and guests cannot create apps. This is the same workspace ID that List apps accepts as `workspace_id`.",
				),
		}),
	}),
	'apps.build': z.strictObject({
		body: z.strictObject({
			initial_message: z
				.strictObject({
					content: z
						.string()
						.optional()
						.describe('Prompt describing the app to build.'),
					file_urls: z
						.array(z.string())
						.optional()
						.describe(
							'Publicly reachable URLs of files to build the app from, such as a screenshot or a mockup to copy the layout from. Base44 downloads each file, so a URL has to resolve without credentials. A URL Base44 cannot fetch does not fail this request. The app is still created, and the failure shows up afterwards as a `status.state` of `error`.',
						),
				})
				.optional()
				.describe(
					'First prompt to build the app from. Omit to create an empty app.',
				),
			name: z
				.string()
				.optional()
				.describe(
					"Display name of the app. Omit it to have Base44 name the app once a build turn changes it. The app's URL slug is built from the name.",
				),
			user_description: z
				.string()
				.optional()
				.describe(
					'Description of the app. When you omit `name`, Base44 replaces it with a generated description once a build turn changes the app.',
				),
			public_settings: z
				.enum([
					'public_without_login',
					'public_with_login',
					'workspace_with_login',
					'private_with_login',
				])
				.optional()
				.describe(
					'Who can open the published app. `public_without_login` lets anyone in, unless the workspace enforces SSO for apps, in which case visitors must log in. `public_with_login` lets anyone in who logs in, `workspace_with_login` admits only logged-in members of the workspace, and `private_with_login` admits only users who were granted access. Omit it to use the workspace default.',
				),
			custom_instructions: z
				.string()
				.optional()
				.describe(
					'Instructions the builder follows on every turn, starting with the first build. Only the first 10,000 characters reach the builder.',
				),
			secrets: z
				.record(
					z.string(),
					z.strictObject({
						type: z.enum(['value']).describe('Always `value`.'),
						value: z.string().describe("The secret's value."),
					}),
				)
				.optional()
				.describe(
					'Secrets to set on the app before its first build turn, keyed by secret name. Each entry sets the secret to `value`. The name must not be empty or contain `=`.',
				),
			prevent_iframe_embedding: z
				.boolean()
				.optional()
				.describe(
					'Whether the published app refuses to load inside an iframe on another site. Defaults to `true`. Set it to `false` to embed the app, although a workspace embedding policy can still restrict where. Preview URLs are not affected. It takes effect on the live app once you deploy it.',
				),
			organization_id: identifier
				.optional()
				.describe(
					"ID of the workspace to create the app in. Omit to use your default workspace, or the token's workspace when you call with a personal access token. You must have an editor-capable role (Editor or above) in the workspace. Viewers and guests cannot create apps. This is the same workspace ID that List apps accepts as `workspace_id`.",
				),
		}),
	}),
	'apps.update': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z
			.strictObject({
				name: z.string().optional().describe('New name for the app.'),
				user_description: z
					.string()
					.nullable()
					.optional()
					.describe('New description for the app, or `null` to remove it.'),
				dev_environment_enabled: z
					.boolean()
					.optional()
					.describe(
						"`true` turns on test data. The app gets a test database next to its live one, so you can try changes in the preview without touching live data. Turning it on needs a Builder plan or higher on the app's workspace. `false` turns it off.",
					),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'apps.updateAccess': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z
			.strictObject({
				public_settings: z
					.enum([
						'public_without_login',
						'public_with_login',
						'workspace_with_login',
						'private_with_login',
					])
					.optional()
					.describe(
						'Who can open the published app. `public_without_login` lets anyone in, unless the workspace enforces SSO for apps, in which case visitors must log in. `public_with_login` lets anyone in who logs in, `workspace_with_login` admits only logged-in members of the workspace, and `private_with_login` admits only users who were granted access.',
					),
				auth_config: z
					.strictObject({
						enable_username_password: z
							.boolean()
							.optional()
							.describe(
								'`true` lets people sign in with an email and password, and `false` removes that option.',
							),
						enable_email_code_login: z
							.boolean()
							.optional()
							.describe(
								'`true` lets people sign in with a one-time code sent to their email, and `false` removes that option.',
							),
						enable_google_login: z
							.boolean()
							.optional()
							.describe(
								'`true` lets people sign in with a Google account, and `false` removes that option.',
							),
						enable_microsoft_login: z
							.boolean()
							.optional()
							.describe(
								'`true` lets people sign in with a Microsoft account, and `false` removes that option.',
							),
						enable_facebook_login: z
							.boolean()
							.optional()
							.describe(
								'`true` lets people sign in with a Facebook account, and `false` removes that option.',
							),
						enable_apple_login: z
							.boolean()
							.optional()
							.describe(
								'`true` lets people sign in with an Apple account, and `false` removes that option.',
							),
					})
					.optional()
					.describe(
						"Which login methods the app's login page offers. Send only the methods you want to change. If the workspace enforces SSO for apps, the login page offers only SSO, whatever these are set to. Set up the app's own SSO provider with Update app SSO settings.",
					),
				is_remixable: z
					.boolean()
					.optional()
					.describe(
						"`true` shows the Base44 badge on the published app and lets others remix it. The badge only shows while the app is `public_with_login` or `public_without_login`. `false` hides the badge and turns remixing off, which needs a paid plan on the app's workspace.",
					),
				hide_entity_created_by: z
					.boolean()
					.optional()
					.describe(
						"`true` leaves the email of the user who created each record (`created_by`) out of the app's entity records, and `false` includes it. `created_by_id` is always included. Newer apps always leave the email out and ignore this field.",
					),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'apps.checkDelete': z.strictObject({ app_id: segment.describe('App ID.') }),
	'apps.remove': z.strictObject({ app_id: segment.describe('App ID.') }),
	'apps.restore': z.strictObject({ app_id: segment.describe('App ID.') }),
	'apps.remix': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			with_chat_history: z
				.boolean()
				.optional()
				.describe(
					"Whether to copy the app's chat history too. The remix then copies the app's current state, even when the app is an approved template. Only the app's owner, its editor-level collaborators, and its workspace admins can set it.",
				),
			name: z
				.string()
				.nullable()
				.optional()
				.describe(
					"The remix's name. Leave it out, or blank, to name it after the app with ` (Copy)` appended.",
				),
		}),
	}),
	'apps.getRemixRequirements': z.strictObject({
		app_id: segment.describe('App ID.'),
		with_chat_history: z
			.boolean()
			.optional()
			.describe(
				'Whether you plan to remix with `with_chat_history`. It decides `can_clone_secrets`.',
			),
	}),
	'apps.deploy': z.strictObject({
		app_id: segment.describe('App ID.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
		body: z.strictObject({
			checkpoint_id: identifier
				.nullable()
				.optional()
				.describe(
					"ID of a specific saved version of the app to deploy. If omitted, the app's current version is deployed.",
				),
			git_commit_hash: z
				.string()
				.nullable()
				.optional()
				.describe(
					'For an app whose source code you manage, the commit of a build already uploaded with the Base44 CLI. That build is deployed instead of a saved version. Cannot be combined with `checkpoint_id`.',
				),
			allow_unapproved_apis: z
				.boolean()
				.optional()
				.describe(
					"Publish despite the workspace's unapproved-API warning. Only a workspace set to warn accepts it; a workspace set to block refuses the publish anyway.",
				),
		}),
	}),
	'apps.unpublish': z.strictObject({
		app_id: segment.describe('App ID.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'apps.requestDeploy': z.strictObject({
		app_id: segment.describe('App ID.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
		body: z.strictObject({
			requested_visibility: z
				.enum([
					'private_with_login',
					'workspace_with_login',
					'public_with_login',
					'public_without_login',
				])
				.describe(
					"Who you're asking to be able to open the published app. The values are the ones `public_settings` takes in Update app.",
				),
			message: z
				.string()
				.max(1000)
				.nullable()
				.optional()
				.describe(
					"A note to the approvers, up to 1000 characters. It's included in the notification and the email.",
				),
		}),
	}),
	'apps.deployBuiltSite': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			file: FileInputSchema.describe(
				'The file, as a public link, a Corsair file ID or base64.',
			),
			allow_unapproved_apis: z
				.boolean()
				.optional()
				.describe(
					"Publish despite the workspace's unapproved-API warning. Only a workspace set to warn accepts it; a workspace set to block refuses the publish anyway.",
				),
		}),
	}),
	'apps.getPreviewUrl': z.strictObject({
		app_id: segment.describe('App ID.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'apps.exportCode': z.strictObject({
		app_id: segment.describe('App ID.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'apps.getApiReference': z.strictObject({
		app_id: segment.describe('App ID.'),
	}),
	'apps.setLogo': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			logo_url: z
				.string()
				.nullable()
				.describe("URL of the image to use as the app's logo."),
		}),
	}),
	'apps.generateLogo': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			prompt: z
				.string()
				.nullable()
				.describe('Description of the logo you want, in your own words.'),
		}),
	}),
	'apps.setSocialImage': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			social_image_url: z
				.string()
				.max(2048)
				.nullable()
				.optional()
				.describe(
					'`https` URL of the image to show in link previews, up to 2048 characters, or `null` to remove the current one. Leaving it out also removes it.',
				),
		}),
	}),
	'apps.setSlug': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			slug: z
				.string()
				.nullable()
				.describe(
					"New slug, 3 to 50 characters of letters, numbers, and hyphens that starts and ends with a letter or number, without hyphens as both its 3rd and 4th characters. It has to be unused by any other app and not a reserved name, and it's lowercased before it's saved. Send `null` to reset it to the slug Base44 generates from the app's name and ID.",
				),
		}),
	}),
	'folders.list': z.strictObject({
		app_type: z
			.string()
			.optional()
			.describe(
				'Which folders to list: `user_app` for builder app folders, or `user_agent` for agent folders. Defaults to `user_app`, and so does any other value.',
			),
	}),
	'folders.create': z.strictObject({
		body: z.strictObject({
			name: z
				.string()
				.max(100)
				.describe(
					"Name of the folder, 1 to 100 characters. Names don't have to be unique.",
				),
			scope: z
				.enum(['workspace', 'personal'])
				.describe(
					'`workspace` for a folder every member of the workspace sees, or `personal` for one only you see.',
				),
			parent_folder_id: identifier
				.nullable()
				.optional()
				.describe(
					'ID of the folder to create this one in, or `null` for a top-level folder. The parent must have the same `scope` and `app_type`, and a personal parent must be yours.',
				),
			position: z
				.number()
				.optional()
				.describe('Sort key among folders. Lower values come first.'),
			color: z
				.string()
				.max(32)
				.nullable()
				.optional()
				.describe(
					'Color for the folder, up to 32 characters, such as a hex color.',
				),
			icon: z
				.string()
				.max(64)
				.nullable()
				.optional()
				.describe('Icon name for the folder, up to 64 characters.'),
			app_type: z
				.enum(['user_app', 'user_agent'])
				.nullable()
				.optional()
				.describe(
					'`user_app` for a folder of builder apps, or `user_agent` for a folder of agents. Defaults to `user_app`.',
				),
		}),
	}),
	'folders.update': z.strictObject({
		item_id: segment.describe(
			'ID of the folder to update. Get it from `id` in List app folders.',
		),
		body: z.strictObject({
			name: z
				.string()
				.max(100)
				.optional()
				.describe('New name, 1 to 100 characters.'),
			position: z
				.number()
				.optional()
				.describe('New sort key among folders. Lower values come first.'),
			color: z
				.string()
				.max(32)
				.nullable()
				.optional()
				.describe('New color, up to 32 characters, or `null` to clear it.'),
			icon: z
				.string()
				.max(64)
				.nullable()
				.optional()
				.describe('New icon name, up to 64 characters, or `null` to clear it.'),
		}),
	}),
	'folders.remove': z.strictObject({
		item_id: segment.describe(
			'ID of the folder to delete. Get it from `id` in List app folders.',
		),
		mode: z
			.enum(['reparent', 'cascade'])
			.optional()
			.describe(
				"What happens to the folders inside it. `reparent`, the default, moves them up into the deleted folder's parent. `cascade` deletes them too.",
			),
	}),
	'folders.addApps': z.strictObject({
		folder_id: segment.describe(
			'ID of the folder to add apps to. Get it from `id` in List app folders.',
		),
		body: z.strictObject({
			app_ids: z
				.array(z.string())
				.min(1)
				.max(500)
				.describe('IDs of the apps to put in the folder, up to 500.'),
		}),
	}),
	'folders.removeApp': z.strictObject({
		folder_id: segment.describe(
			'ID of the folder to remove the app from. Get it from `id` in List app folders.',
		),
		app_id: segment.describe('App ID.'),
	}),
	'chat.send': z.strictObject({
		app_id: segment.describe('App ID.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
		main_session_id: identifier
			.optional()
			.describe(
				"ID of a session created with `on_main: true` that has no branch yet. Do not send with `branch_id` (`409 session_lane_on_branch`). Once the session's first change creates a branch, requests with `main_session_id` return `409 session_has_branch`; read `current_branch_id` from the session's lane and pass it as `branch_id` instead.",
			),
		body: z.strictObject({
			content: z
				.string()
				.describe('What you want the AI to do. Up to 100,000 characters.'),
			file_urls: z
				.array(z.string())
				.nullable()
				.optional()
				.describe(
					'Publicly reachable URLs of files to attach to the message, such as a screenshot or a mockup for the AI to work from. Base44 downloads each file, so a URL has to resolve without credentials.',
				),
			client_creation_id: identifier
				.nullable()
				.optional()
				.describe(
					'A unique ID that you choose for this message. Pass it as pending_client_id to Stop generation before you receive a request ID. Use a new ID for each new message.',
				),
			suggest_next_message: z
				.boolean()
				.optional()
				.describe(
					"`true` asks the AI to end its reply with a suggestion for the user's next message, returned as `next_message_suggestion` on the AI's final reply. Not available on game or mobile apps, in plan mode, or on apps in a workspace whose builder runs under its own brand and prompt (Base44 for platforms).",
				),
		}),
		idempotencyKey: z
			.string()
			.min(1)
			.max(128)
			.optional()
			.describe(
				'Your own text for this request. Send the same one when you retry, so it runs and is charged once.',
			),
	}),
	'chat.answer': z.strictObject({
		app_id: segment.describe('App ID.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
		main_session_id: identifier
			.optional()
			.describe(
				"ID of a session created with `on_main: true` that has no branch yet. Do not send with `branch_id` (`409 session_lane_on_branch`). Once the session's first change creates a branch, requests with `main_session_id` return `409 session_has_branch`; read `current_branch_id` from the session's lane and pass it as `branch_id` instead.",
			),
		body: z.strictObject({
			tool_call_id: identifier.describe(
				'ID of the tool call to answer. Read it off the waiting `assistant` message returned by Read conversation messages.',
			),
			action: z
				.enum(['approved', 'rejected'])
				.describe(
					'Whether to let the tool call run or turn it down. Rejecting tells the AI to continue without doing that step.',
				),
			extra_user_input: z
				.union([
					z.record(z.string(), z.json()),
					z.looseObject({
						encryption_consent: z
							.strictObject({
								acknowledged: z
									.boolean()
									.describe(
										'The user accepted the warning shown with the change.',
									),
								reason: z
									.string()
									.max(500)
									.describe(
										"Why the change is needed, in the user's words. Kept in the audit log.",
									),
								no_phi_fields: z
									.array(z.string())
									.optional()
									.describe(
										"Every field in the call's `decrypt_paths`: the user states that each holds no PHI.",
									),
								typed_field_names: z
									.record(z.string(), z.string())
									.optional()
									.describe(
										'Each field in both `decrypt_paths` and `likely_phi_paths`, with its own path as the value, as the user typed it.',
									),
							})
							.optional()
							.describe(
								"The user's consent to weaker encryption, sent when approving a tool call whose guard is `encryption_consent`.",
							),
						answer: z
							.string()
							.optional()
							.describe(
								'With a rejection of an `encryption_consent` call: what the user asked for instead, in their own words. The AI is told to do that and not to retry the call as it was.',
							),
						always_allow: z
							.boolean()
							.optional()
							.describe(
								'With an approval of a call whose `offers_always_allow` is true: the tool also runs without asking from now on, for you in this app, until its definition changes.',
							),
						allow_on_connection: z
							.boolean()
							.optional()
							.describe(
								'With an approval of a call whose `offers_connection_allow` is true: also saves an Allow for the tool on your connection, the rule its Tools tab shows, so later calls run without asking in every app. Saved only from a browser session; otherwise it approves just this call.',
							),
					}),
				])
				.nullable()
				.optional()
				.describe(
					'What the user answered, for a tool call whose `waiting_on.kind` is `choice` or `input`. Its shape is the tool\'s: a choice question takes `{"answers": [...]}`, one entry per answered question with its `question_index` and a `selected_label`, `selected_labels` or `custom_text`, and a secrets request takes `{"secrets": {"NAME": "value"}}`.',
				),
			nonblocking_cards: z
				.boolean()
				.optional()
				.describe(
					'Set to `true` when the AI may have kept working after it asked. The answer is then accepted until the user sends a new request, even after later AI replies or a stopped turn, and the AI goes on once every tool call still waiting in that turn is answered. While that turn is still running, the request returns as soon as the answer is kept, and the turn applies it. When `false`, an answer is refused once the user sent another message or stopped the turn. Ignored for users whose AI always stops to wait for an answer.',
				),
		}),
		idempotencyKey: z
			.string()
			.min(1)
			.max(128)
			.optional()
			.describe(
				'Your own text for this request. Send the same one when you retry, so it runs and is charged once.',
			),
	}),
	'chat.list': z.strictObject({
		app_id: segment.describe('App ID.'),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'Maximum number of messages to return, counted back from the newest. Omit to return the whole conversation.',
			),
		skip: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of messages to skip, counted back from the newest. Combine with `limit` to page back through the conversation. For example, `skip=20` with `limit=20` returns the 20 messages before the 20 most recent. Prefer `cursor`.',
			),
		cursor: z
			.string()
			.optional()
			.describe(
				'`next_cursor` from the previous page, which returns the older messages before it. Send it without `skip`. It carries the page size, so `limit` is ignored. Pages are counted back from the newest message, so a message added while you page shifts the next page by one and repeats a message you already have.',
			),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
		main_session_id: identifier
			.optional()
			.describe(
				"ID of a session created with `on_main: true` that has no branch yet. Do not send with `branch_id` (`409 session_lane_on_branch`). Once the session's first change creates a branch, requests with `main_session_id` return `409 session_has_branch`; read `current_branch_id` from the session's lane and pass it as `branch_id` instead.",
			),
	}),
	'chat.stop': z.strictObject({
		app_id: segment.describe('App ID.'),
		expected_request_id: identifier
			.optional()
			.describe(
				'ID of the active request to stop for Quick Edit. The request must still be active on the selected branch. Omit both IDs to stop the current turn without a request ID check.',
			),
		pending_client_id: identifier
			.optional()
			.describe(
				'The client_creation_id of a message in transit. Use this parameter only for an eligible Builder chat. Do not send expected_request_id with it.',
			),
		hold_queue_for_send: z
			.boolean()
			.optional()
			.describe(
				"Hold the message queue for your next message: the queued messages wait, and the next message you send runs first, before them; they run after it. Without it, Stop pauses the queue. Has no effect on a session's queue.",
			),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
		main_session_id: identifier
			.optional()
			.describe(
				"ID of a session created with `on_main: true` that has no branch yet. Do not send with `branch_id` (`409 session_lane_on_branch`). Once the session's first change creates a branch, requests with `main_session_id` return `409 session_has_branch`; read `current_branch_id` from the session's lane and pass it as `branch_id` instead.",
			),
	}),
	'chat.undo': z.strictObject({
		message_id: segment.describe(
			'ID of the message to roll back to. Take it from Read conversation messages.',
		),
		app_id: segment.describe('App ID.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
		main_session_id: identifier
			.optional()
			.describe(
				"ID of a session created with `on_main: true` that has no branch yet. Do not send with `branch_id` (`409 session_lane_on_branch`). Once the session's first change creates a branch, requests with `main_session_id` return `409 session_has_branch`; read `current_branch_id` from the session's lane and pass it as `branch_id` instead.",
			),
	}),
	'chat.editAndResend': z.strictObject({
		app_id: segment.describe('App ID.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
		main_session_id: identifier
			.optional()
			.describe(
				"ID of a session created with `on_main: true` that has no branch yet. Do not send with `branch_id` (`409 session_lane_on_branch`). Once the session's first change creates a branch, requests with `main_session_id` return `409 session_has_branch`; read `current_branch_id` from the session's lane and pass it as `branch_id` instead.",
			),
		body: z.strictObject({
			content: z
				.string()
				.describe('What to send instead. Up to 100,000 characters.'),
			file_urls: z
				.array(z.string())
				.nullable()
				.optional()
				.describe(
					'Publicly reachable URLs of files to attach to the new message. Base44 downloads each file, so a URL has to resolve without credentials.',
				),
			client_creation_id: identifier
				.nullable()
				.optional()
				.describe(
					'A unique ID that you choose for this message. Pass it as pending_client_id to Stop generation before you receive a request ID. Use a new ID for each new message.',
				),
			suggest_next_message: z
				.boolean()
				.optional()
				.describe(
					"`true` asks the AI to end its reply with a suggestion for the user's next message, returned as `next_message_suggestion` on the AI's final reply. Not available on game or mobile apps, in plan mode, or on apps in a workspace whose builder runs under its own brand and prompt (Base44 for platforms).",
				),
			message_id: identifier.describe(
				'ID of the message you are replacing. Everything from this message onwards is undone before the new one is sent.',
			),
		}),
		idempotencyKey: z
			.string()
			.min(1)
			.max(128)
			.optional()
			.describe(
				'Your own text for this request. Send the same one when you retry, so it runs and is charged once.',
			),
	}),
	'chat.getQueue': z.strictObject({
		app_id: segment.describe('App ID.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
		main_session_id: identifier
			.optional()
			.describe(
				"ID of a session created with `on_main: true` that has no branch yet. Do not send with `branch_id` (`409 session_lane_on_branch`). Once the session's first change creates a branch, requests with `main_session_id` return `409 session_has_branch`; read `current_branch_id` from the session's lane and pass it as `branch_id` instead.",
			),
	}),
	'chat.updateQueued': z.strictObject({
		item_id: segment.describe(
			'ID of the queued message to edit. Get it from `items[].id` in Get message queue.',
		),
		app_id: segment.describe('App ID.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
		main_session_id: identifier
			.optional()
			.describe(
				"ID of a session created with `on_main: true` that has no branch yet. Do not send with `branch_id` (`409 session_lane_on_branch`). Once the session's first change creates a branch, requests with `main_session_id` return `409 session_has_branch`; read `current_branch_id` from the session's lane and pass it as `branch_id` instead.",
			),
		body: z.strictObject({
			content: z
				.string()
				.describe('New text for the queued message. Up to 100,000 characters.'),
		}),
	}),
	'chat.removeQueued': z.strictObject({
		item_id: segment.describe(
			'ID of the queued message to remove. Get it from `items[].id` in Get message queue.',
		),
		app_id: segment.describe('App ID.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
		main_session_id: identifier
			.optional()
			.describe(
				"ID of a session created with `on_main: true` that has no branch yet. Do not send with `branch_id` (`409 session_lane_on_branch`). Once the session's first change creates a branch, requests with `main_session_id` return `409 session_has_branch`; read `current_branch_id` from the session's lane and pass it as `branch_id` instead.",
			),
	}),
	'chat.clearQueue': z.strictObject({
		app_id: segment.describe('App ID.'),
		keep_pr_watch: z
			.string()
			.optional()
			.describe(
				'`true` keeps queued PR Watch runs. If any remain, the queue keeps its pause.',
			),
		keep_sent: z
			.string()
			.optional()
			.describe(
				'`true` keeps messages already sent into the chat, which still run, and never refuses the clear with a 409. The response can then include them.',
			),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
		main_session_id: identifier
			.optional()
			.describe(
				"ID of a session created with `on_main: true` that has no branch yet. Do not send with `branch_id` (`409 session_lane_on_branch`). Once the session's first change creates a branch, requests with `main_session_id` return `409 session_has_branch`; read `current_branch_id` from the session's lane and pass it as `branch_id` instead.",
			),
	}),
	'chat.reorderQueue': z.strictObject({
		app_id: segment.describe('App ID.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
		main_session_id: identifier
			.optional()
			.describe(
				"ID of a session created with `on_main: true` that has no branch yet. Do not send with `branch_id` (`409 session_lane_on_branch`). Once the session's first change creates a branch, requests with `main_session_id` return `409 session_has_branch`; read `current_branch_id` from the session's lane and pass it as `branch_id` instead.",
			),
		body: z.strictObject({
			item_ids: z
				.array(z.string())
				.describe(
					'IDs of queued messages in the order you want them to run. IDs not in the queue are ignored, and queued messages you leave out keep their order after the ones you list. Each ID can appear once.',
				),
		}),
	}),
	'chat.pauseQueue': z.strictObject({
		app_id: segment.describe('App ID.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
		main_session_id: identifier
			.optional()
			.describe(
				"ID of a session created with `on_main: true` that has no branch yet. Do not send with `branch_id` (`409 session_lane_on_branch`). Once the session's first change creates a branch, requests with `main_session_id` return `409 session_has_branch`; read `current_branch_id` from the session's lane and pass it as `branch_id` instead.",
			),
	}),
	'chat.resumeQueue': z.strictObject({
		app_id: segment.describe('App ID.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
		main_session_id: identifier
			.optional()
			.describe(
				"ID of a session created with `on_main: true` that has no branch yet. Do not send with `branch_id` (`409 session_lane_on_branch`). Once the session's first change creates a branch, requests with `main_session_id` return `409 session_has_branch`; read `current_branch_id` from the session's lane and pass it as `branch_id` instead.",
			),
	}),
	'checkpoints.list': z.strictObject({
		app_id: segment.describe('App ID.'),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'Maximum number of checkpoints to return, between 1 and 10000. Omit to return all of them.',
			),
		skip: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of checkpoints to skip before the page starts, 0 or greater. Combine with `limit` to page through results.',
			),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'checkpoints.getFiles': z.strictObject({
		checkpoint_id: segment.describe(
			'ID of the checkpoint, as returned in `id` by List checkpoints.',
		),
		app_id: segment.describe('App ID.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'checkpoints.create': z.strictObject({
		app_id: segment.describe('App ID.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
		body: z.strictObject({
			name: z
				.string()
				.optional()
				.describe(
					"Name for the checkpoint, shown in the app's version history. Send a non-empty value: an empty string is not stored, and the checkpoint is named after the app's most recent chat message instead.",
				),
		}),
	}),
	'checkpoints.restore': z.strictObject({
		checkpoint_id: segment.describe(
			'ID of the checkpoint, as returned in `id` by List checkpoints.',
		),
		app_id: segment.describe('App ID.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'checkpoints.retryBuild': z.strictObject({
		checkpoint_id: segment.describe(
			'ID of the checkpoint, as returned in `id` by List checkpoints.',
		),
		app_id: segment.describe('App ID.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'branches.list': z.strictObject({
		app_id: segment.describe('App ID.'),
		include_merged: z
			.boolean()
			.optional()
			.describe(
				'Set to `true` to also return branches already merged into main.',
			),
		mine: z
			.boolean()
			.optional()
			.describe(
				"Set to `true` for only the caller's branches; merged ones are capped to the newest 30 (the rest page through `GET /branches/merged`).",
			),
	}),
	'branches.get': z.strictObject({
		branch_id: segment.describe(
			'ID of the branch, as returned by List branches.',
		),
		app_id: segment.describe('App ID.'),
	}),
	'branches.getSyncStatus': z.strictObject({
		branch_id: segment.describe(
			'ID of the branch, as returned by List branches.',
		),
		app_id: segment.describe('App ID.'),
	}),
	'branches.create': z.strictObject({
		app_id: segment.describe('App ID.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
		body: z.strictObject({
			branch_name: z
				.string()
				.max(100)
				.nullable()
				.optional()
				.describe(
					"Name of the branch. It starts with a letter or digit and contains only letters, digits, `.`, `_`, `/` and `-`. It can't contain `..` or `//`, end with `/` or `.`, start with `b44/`, or be `main`, and no part between slashes can start with `.` or end with `.lock`. Leave it out to have Base44 name the branch from `prompt`.",
				),
			from_checkpoint_id: identifier
				.nullable()
				.optional()
				.describe(
					"ID of a checkpoint on main, from List checkpoints. The branch starts from the app as it was in that checkpoint, and its chat starts with main's conversation up to when the checkpoint was saved. Use it for a checkpoint that no message points at, such as a manual save. Don't send it with `from_message_id`.",
				),
			is_private: z
				.boolean()
				.optional()
				.describe(
					"Make the branch visible only to you. Other collaborators can't list, open or join it. Once merged, its changes appear on main as usual. Not available for apps imported from GitHub.",
				),
		}),
		idempotencyKey: z
			.string()
			.min(1)
			.max(128)
			.optional()
			.describe(
				'Your own text for this request. Send the same one when you retry, so it runs and is charged once.',
			),
	}),
	'branches.updateFromMain': z.strictObject({
		branch_id: segment.describe(
			'ID of the branch, as returned by List branches.',
		),
		app_id: segment.describe('App ID.'),
	}),
	'branches.merge': z.strictObject({
		branch_id: segment.describe(
			'ID of the branch, as returned by List branches.',
		),
		app_id: segment.describe('App ID.'),
	}),
	'branches.remove': z.strictObject({
		branch_id: segment.describe(
			'ID of the branch, as returned by List branches.',
		),
		app_id: segment.describe('App ID.'),
	}),
	'branches.setMainProtection': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			protected: z
				.boolean()
				.describe(
					"Whether the app's main branch is protected. While it is, changes to main have to go through a branch that you merge back.",
				),
		}),
	}),
	'code.listFiles': z.strictObject({
		app_id: segment.describe('App ID.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'code.getFile': z.strictObject({
		app_id: segment.describe('App ID.'),
		path: z.string().describe('Path of the file, relative to the app root.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'code.getFiles': z.strictObject({
		app_id: segment.describe('App ID.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
		body: z.strictObject({
			paths: z
				.array(z.string())
				.min(1)
				.max(32)
				.describe('Paths of up to 32 files, relative to the app root.'),
			max_bytes: z
				.number()
				.int()
				.max(5242880.0)
				.optional()
				.describe(
					'Most bytes of file text to return across all the files, up to 5242880 (5 MB).',
				),
		}),
	}),
	'code.search': z.strictObject({
		app_id: segment.describe('App ID.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
		body: z.strictObject({
			query: z
				.string()
				.max(200)
				.describe(
					"Text to find, 2 to 200 characters on a single line. It's matched literally.",
				),
			case_sensitive: z
				.boolean()
				.optional()
				.describe('Whether the match respects case.'),
		}),
	}),
	'code.saveFile': z.strictObject({
		app_id: segment.describe('App ID.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
		body: z.strictObject({
			file_path: z.string().min(1),
			content: z
				.string()
				.min(1)
				.describe('The whole file. To delete it, use code.removeFile.'),
			expected_content_sha256: z
				.string()
				.optional()
				.describe(
					'Hash of the file you read. Base44 refuses the save if it changed since then.',
				),
		}),
	}),
	'code.removeFile': z.strictObject({
		app_id: segment.describe('App ID.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
		body: z.strictObject({
			file_path: z.string().min(1),
			expected_content_sha256: z
				.string()
				.optional()
				.describe('Hash of the file you read.'),
		}),
	}),
	'code.editFile': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			branch_id: identifier
				.nullable()
				.optional()
				.describe('Optional Base44 branch ID. Omit to operate on main.'),
			path: z.string().describe('File path relative to the app root.'),
			edits: z
				.array(
					z.strictObject({
						old_text: z
							.string()
							.describe(
								'Exact text to find. Must be unique in the file unless replace_all is true. Cannot be empty.',
							),
						new_text: z.string().describe('Replacement text.'),
						replace_all: z
							.boolean()
							.optional()
							.describe(
								'Replace every occurrence instead of requiring uniqueness.',
							),
					}),
				)
				.min(1)
				.max(100)
				.describe('Ordered exact-string edits. Applied all-or-nothing.'),
			dry_run: z
				.boolean()
				.optional()
				.describe('Return the unified diff without writing.'),
		}),
	}),
	'code.runCommand': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			branch_id: identifier
				.nullable()
				.optional()
				.describe('Optional Base44 branch ID. Omit to operate on main.'),
			command: z
				.string()
				.max(100000)
				.describe('Shell command to execute via bash inside the sandbox.'),
			cwd: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Working dir relative to the app root. `cd` does not persist across calls — use this or chain commands.',
				),
			timeout_ms: z
				.number()
				.int()
				.min(1)
				.max(600000)
				.optional()
				.describe('Timeout in milliseconds (default 120000, max 600000).'),
		}),
	}),
	'functions.list': z.strictObject({
		app_id: segment.describe('App ID.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'functions.getLogs': z.strictObject({
		function_name: pagePath.describe(
			'Name of the backend function, without a file extension. Nested functions have slashes in their name.',
		),
		app_id: segment.describe('App ID.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
		env: z
			.string()
			.optional()
			.describe(
				"Whose traffic to show. `prod` returns lines from the deployment serving the published app, and `preview` returns lines from the builder's preview. Leave it out for every line from the function's latest deployment. Any other value is ignored.",
			),
		since: z
			.string()
			.optional()
			.describe(
				'Start of the window, as an ISO 8601 timestamp. A timestamp without an offset is read as UTC. Defaults to 7 days before `until`.',
			),
		until: z
			.string()
			.optional()
			.describe(
				'End of the window, as an ISO 8601 timestamp. A timestamp without an offset is read as UTC. Defaults to now.',
			),
		level: z
			.string()
			.optional()
			.describe(
				'Keep only lines at this severity. Send `debug`, `info`, `warn`, or `error`, and `warning` is read as `warn`.',
			),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'Maximum number of lines to return, from 1 to 500. Defaults to 500, and a larger value is treated as 500.',
			),
	}),
	'functions.deploy': z.strictObject({
		function_name: pagePath.describe(
			'Name of the backend function, as a path under `functions/`. Send the bare name, the name with its file extension, or the name followed by `/entry.ts`. Nested functions have slashes in their name.',
		),
		app_id: segment.describe('App ID.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
		body: z.strictObject({
			code: z
				.string()
				.describe('Full source of the function to deploy and save.'),
		}),
	}),
	'functions.remove': z.strictObject({
		function_name: pagePath.describe(
			'Name of the backend function, as `name` in List backend functions. Nested functions have slashes in their name.',
		),
		app_id: segment.describe('App ID.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'secrets.list': z.strictObject({ app_id: segment.describe('App ID.') }),
	'secrets.set': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z
			.record(z.string().regex(/^[A-Za-z_][A-Za-z0-9_]*$/), z.string().min(1))
			.refine((v) => Object.keys(v).length > 0)
			.describe('Names and values.'),
	}),
	'secrets.remove': z.strictObject({
		app_id: segment.describe('App ID.'),
		secret_name: z
			.string()
			.describe('Name of the secret to delete, as returned by List secrets.'),
	}),
	'entities.list': z.strictObject({
		app_id: segment.describe('App ID.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'entities.get': z.strictObject({
		entity_name: segment.describe(
			'Name of the entity, as returned by List entity schemas. Pass `User` for the built-in user entity.',
		),
		app_id: segment.describe('App ID.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'entities.create': z.strictObject({
		app_id: segment.describe('App ID.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
		body: z.strictObject({
			entity_name: z
				.string()
				.describe(
					'Name for the new entity. Letters, numbers, and underscores only. Cannot be `User`.',
				),
			entity_schema: z
				.record(z.string(), z.json())
				.describe(
					'The entity\'s JSON Schema. Needs `"type": "object"` and a `properties` object, plus any `required` fields and row-level security rules under `rls`.',
				),
		}),
	}),
	'entities.replace': z.strictObject({
		entity_name: segment.describe(
			"Name of the entity to replace, as returned by List entity schemas. Pass `User` to set the built-in user entity's custom fields.",
		),
		app_id: segment.describe('App ID.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
		body: z.strictObject({
			entity_schema: z
				.record(z.string(), z.json())
				.describe(
					'The entity\'s full JSON Schema, replacing the stored one. Needs `"type": "object"` and a `properties` object, plus any `required` fields and row-level security rules under `rls`.',
				),
		}),
	}),
	'entities.remove': z.strictObject({
		entity_name: segment.describe(
			"Name of the entity to remove, as returned by List entity schemas. Pass `User` to drop the built-in user entity's custom fields.",
		),
		app_id: segment.describe('App ID.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'records.list': z.strictObject({
		app_id: segment.describe('App ID.'),
		entity_name: entityName,
		q: z
			.string()
			.optional()
			.describe(
				'Filter as a JSON object of field names and values, for example `{"status": "paid"}` for an exact match, or using an operator such as `$gt` for a comparison. See Filtering, sorting, and paging for a full list of operators.',
			),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of records on each page, from 1 to 5000, or up to 1000 with `distinct`. Defaults to 100, and a higher value is treated as the maximum.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				"Single field to sort by, prefixed with `-` for descending. For example, `-created_date` returns newest first. Defaults to `-created_date`. Sort by a field every record carries, such as `created_date`, or by one the entity's schema declares as a string, number, integer, or boolean.",
			),
		fields: z
			.string()
			.optional()
			.describe(
				'Comma-separated list of fields to return, which reduces the response size on a wide entity. Reach a field inside an object with dots, as in `customer.email`. Each record still carries its `id` whether you ask for it or not.',
			),
		cursor: z
			.string()
			.optional()
			.describe(
				'Pagination cursor from previous response. Leave it out for the first page.',
			),
		distinct: z
			.string()
			.optional()
			.describe(
				'Field whose distinct values to return instead of records, in ascending order.',
			),
	}),
	'records.count': z.strictObject({
		entity_name: entityName,
		app_id: segment.describe('App ID.'),
		q: z
			.string()
			.optional()
			.describe(
				'Optional filter, a JSON object in the same form as `q` on List entity records.',
			),
	}),
	'records.get': z.strictObject({
		entity_id: segment.describe(
			'ID of the record, as `id` in the response of List entity records.',
		),
		app_id: segment.describe('App ID.'),
		entity_name: entityName,
	}),
	'records.aggregate': z.strictObject({
		app_id: segment.describe('App ID.'),
		entity_name: entityName,
		body: z.strictObject({
			query: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Filter selecting the records to aggregate, in the same form as `q` on List entity records. Leave it out to aggregate every record you can read.',
				),
			group_by: z
				.array(z.string())
				.optional()
				.describe(
					'Up to 4 fields to group by, as a list or a single field name. Each row holds one combination of their values. Leave it out, along with `date_bucket`, for one row over all matching records.',
				),
			date_bucket: z
				.strictObject({
					field: z
						.string()
						.describe(
							"Date field to bucket by: `created_date`, `updated_date`, or a field the entity's schema declares as a string with format `date` or `date-time`.",
						),
					unit: z
						.enum(['day', 'week', 'month', 'year'])
						.optional()
						.describe(
							'Length of each period. `week` works only on `created_date` and `updated_date`, where weeks start on Sunday.',
						),
				})
				.nullable()
				.optional()
				.describe(
					'Also groups by the period a date falls in, such as the day or month a record was created.',
				),
			count: z
				.boolean()
				.optional()
				.describe(
					'Whether each row includes `count`, the number of records in the group.',
				),
			sum: z
				.array(z.string())
				.optional()
				.describe(
					'Number fields to total, as a list or a single field name. Each adds `sum_` to the rows.',
				),
			avg: z
				.array(z.string())
				.optional()
				.describe(
					'Number fields to average, as a list or a single field name. Each adds `avg_` to the rows.',
				),
			min: z
				.array(z.string())
				.optional()
				.describe(
					'Fields whose smallest value to return, as a list or a single field name. Each adds `min_` to the rows.',
				),
			max: z
				.array(z.string())
				.optional()
				.describe(
					'Fields whose largest value to return, as a list or a single field name. Each adds `max_` to the rows.',
				),
			count_distinct: z
				.string()
				.nullable()
				.optional()
				.describe(
					'One field whose distinct values to count, leaving out `null`. Adds `count_distinct_` to the rows.',
				),
			having: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Filter on the computed values, applied after grouping. Name `count` or a computed field such as `sum_amount`, with a value to match or with `$eq`, `$ne`, `$gt`, `$gte`, `$lt`, `$lte`, `$in` or `$nin`.',
				),
			sort: z
				.string()
				.nullable()
				.optional()
				.describe(
					"Group field or computed field to sort the rows by, prefixed with `-` for descending. Without it, the order of the rows isn't defined.",
				),
			limit: z
				.number()
				.int()
				.min(1.0)
				.max(1000.0)
				.optional()
				.describe('Maximum number of rows to return, from 1 to 1000.'),
		}),
	}),
	'records.create': z.strictObject({
		app_id: segment.describe('App ID.'),
		entity_name: entityName,
		body: z
			.record(z.string(), z.json())
			.describe('Field names and values, as entities.get describes them.'),
	}),
	'records.createMany': z.strictObject({
		app_id: segment.describe('App ID.'),
		entity_name: entityName,
		body: z.array(z.record(z.string(), z.json())).min(1),
	}),
	'records.upsert': z.strictObject({
		app_id: segment.describe('App ID.'),
		entity_name: entityName,
		body: z.strictObject({
			records: z
				.array(z.record(z.string(), z.json()))
				.min(1)
				.describe(
					"The records to create or update, up to 500, each a flat JSON object of the fields the entity's schema declares. Every record needs a value for each `key` field.",
				),
			key: z
				.union([z.string(), z.array(z.string())])
				.describe(
					'Field, or list of fields, that identifies a record. A stored record whose values in these fields match a record you send is updated, and otherwise a new record is created.',
				),
		}),
	}),
	'records.importCsv': z.strictObject({
		app_id: segment.describe('App ID.'),
		entity_name: entityName,
		body: z.strictObject({
			file: FileInputSchema.describe(
				'The file, as a public link, a Corsair file ID or base64.',
			),
		}),
	}),
	'records.update': z.strictObject({
		entity_id: segment.describe(
			'ID of the record, as `id` in the response of List entity records.',
		),
		app_id: segment.describe('App ID.'),
		entity_name: entityName,
		body: z
			.record(z.string(), z.json())
			.refine((v) => Object.keys(v).length > 0)
			.describe('The fields to change.'),
	}),
	'records.updateMany': z.strictObject({
		app_id: segment.describe('App ID.'),
		entity_name: entityName,
		body: z
			.array(z.looseObject({ id: z.string().min(1) }))
			.min(1)
			.describe('Each with its id and the fields to change.'),
	}),
	'records.updateWhere': z.strictObject({
		app_id: segment.describe('App ID.'),
		entity_name: entityName,
		body: z.strictObject({
			query: z
				.record(z.string(), z.json())
				.refine(
					(v) => narrows(v),
					'An empty filter or condition can mean every record, so it is refused',
				)
				.describe('Records to change, such as {"status":"open"}.'),
			data: z
				.record(z.string(), z.json())
				.refine((v) => Object.keys(v).length > 0)
				.describe('Fields to set.'),
		}),
	}),
	'records.remove': z.strictObject({
		entity_id: segment.describe(
			'ID of the record, as `id` in the response of List entity records.',
		),
		app_id: segment.describe('App ID.'),
		entity_name: entityName,
	}),
	'records.removeWhere': z.strictObject({
		app_id: segment.describe('App ID.'),
		entity_name: entityName,
		body: z
			.record(z.string(), z.json())
			.refine(
				(v) => narrows(v),
				'An empty filter or condition can mean every record, so it is refused',
			)
			.describe('Records to delete, such as {"status":"draft"}.'),
	}),
	'records.listDeleted': z.strictObject({
		app_id: segment.describe('App ID.'),
		entity_name: entityName,
		q: z
			.string()
			.optional()
			.describe(
				'Filter as a JSON object of field names and values, for example `{"status": "paid"}` for an exact match, or using an operator such as `$gt` for a comparison. See Filtering, sorting, and paging for a full list of operators.',
			),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'Maximum number of deleted records to return, from 1 to 10000. Leave it out to get every matching deleted record in one response.',
			),
		skip: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of deleted records to skip before the ones you get back, 0 or more. Defaults to 0. Use it with `limit` to page through a long list.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				"Single field to sort by, prefixed with `-` for descending. For example, `-created_date` returns newest first. Sorting by more than one field isn't supported.",
			),
		fields: z
			.string()
			.optional()
			.describe(
				'Comma-separated list of fields to return, which reduces the response size on a wide entity. Reach a field inside an object with dots, as in `customer.email`. Each record still carries its `id` whether you ask for it or not.',
			),
	}),
	'records.restore': z.strictObject({
		entity_id: segment.describe(
			'ID of the deleted record, as `id` in the response of List deleted entity records.',
		),
		app_id: segment.describe('App ID.'),
		entity_name: entityName,
	}),
	'records.purge': z.strictObject({
		entity_id: segment.describe(
			'ID of the deleted record, as `id` in the response of List deleted entity records.',
		),
		app_id: segment.describe('App ID.'),
		entity_name: entityName,
	}),
	'dataHistory.getStatus': z.strictObject({
		app_id: segment.describe('App ID.'),
	}),
	'dataHistory.list': z.strictObject({
		app_id: segment.describe('App ID.'),
		entity_name: z
			.array(z.string())
			.optional()
			.describe(
				"Entity to list checkpoints for. Repeat it to list several, as in `?entity_name=Invoice&entity_name=Customer`, up to 200. Leave it out to list every entity's checkpoints. A name the app has no entity for matches nothing rather than failing.",
			),
		cursor: z
			.string()
			.optional()
			.describe('Pagination cursor from previous response.'),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'Items per page. Max 200. Defaults to 50, and a larger value is treated as 200.',
			),
		from: z
			.string()
			.optional()
			.describe(
				'Earliest `data_as_of` to include, as an ISO 8601 timestamp such as `2026-06-01T00:00:00Z`. A timestamp with no offset is read as UTC.',
			),
		to: z
			.string()
			.optional()
			.describe(
				'Only include checkpoints whose `data_as_of` is before this moment, as an ISO 8601 timestamp such as `2026-06-08T00:00:00Z`. A timestamp with no offset is read as UTC.',
			),
	}),
	'dataHistory.getSnapshot': z.strictObject({
		checkpoint_id: segment.describe(
			'ID of the checkpoint, as `checkpoint_id` from List data checkpoints.',
		),
		app_id: segment.describe('App ID.'),
		entity_name: entityName,
	}),
	'dataHistory.restore': z.strictObject({
		checkpoint_id: segment.describe(
			'ID of the checkpoint, as `checkpoint_id` from List data checkpoints.',
		),
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			entity_names: z
				.array(z.string())
				.min(1)
				.describe(
					"Entities to restore, as List entity schemas reports them. Name at least one and at most 300. They don't have to include the entity the checkpoint belongs to.",
				),
			account_id: identifier
				.nullable()
				.optional()
				.describe(
					"ID of the account whose records to restore, in an app with accounts. Records of other accounts aren't touched. Leave it out to restore the account you're in. A person with editor access can name any account of the app, also one they aren't a member of. The app's own code, such as a backend function, can name only the account its token carries. An app without accounts refuses it.",
				),
		}),
	}),
	'dataHistory.getRestore': z.strictObject({
		batch_id: segment.describe(
			'ID of the restore, as `batch_id` from Restore data to checkpoint.',
		),
		app_id: segment.describe('App ID.'),
	}),
	'users.list': z.strictObject({
		app_id: segment.describe('App ID.'),
		q: z
			.string()
			.optional()
			.describe(
				'Filter as a JSON object of field names and values, for example `{"status": "paid"}` for an exact match, or using an operator such as `$gt` for a comparison. See Filtering, sorting, and paging for a full list of operators.',
			),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'Maximum number of users to return, from 1 to 10000. Leave it out to get every matching user in one response.',
			),
		skip: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of users to skip before the ones you get back, 0 or more. Defaults to 0. Use it with `limit` to page through a long list.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				"Single field to sort by, prefixed with `-` for descending. For example, `-created_date` returns newest first. Sorting by more than one field isn't supported.",
			),
		fields: z
			.string()
			.optional()
			.describe(
				'Comma-separated list of fields to return, which reduces the response size on a wide entity. Reach a field inside an object with dots, as in `customer.email`. Each record still carries its `id` whether you ask for it or not.',
			),
	}),
	'users.count': z.strictObject({
		app_id: segment.describe('App ID.'),
		created_after: z
			.string()
			.optional()
			.describe(
				'Count only users who joined at or after this time, as an ISO 8601 UTC timestamp.',
			),
		created_before: z
			.string()
			.optional()
			.describe(
				'Count only users who joined before this time, as an ISO 8601 UTC timestamp.',
			),
	}),
	'users.get': z.strictObject({
		user_id: segment.describe(
			'ID of the user, as `id` in the response of List app users, or `me` for your own record.',
		),
		app_id: segment.describe('App ID.'),
	}),
	'users.setRole': z.strictObject({
		user_id: segment.describe(
			'ID of the user, as `id` in the response of List app users.',
		),
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			role: z.string().min(1).describe('Such as admin or user.'),
		}),
	}),
	'users.remove': z.strictObject({
		user_id: segment.describe(
			'ID of the user, as `id` in the response of List app users.',
		),
		app_id: segment.describe('App ID.'),
	}),
	'users.invite': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			approve_external_recipients: z
				.boolean()
				.optional()
				.describe(
					"Set to true to approve the recipients in this request who are outside verified school domains. Requires active owner or admin membership in the app's FERPA workspace.",
				),
			user_emails: z
				.array(z.string())
				.min(1)
				.max(50)
				.describe('Email addresses to invite, up to 50 per call.'),
			role: z
				.string()
				.nullable()
				.optional()
				.describe(
					"Role the invited people get in the app, such as `user` or `admin`. It isn't checked against the roles the app defines.",
				),
			collaborator_role: z
				.enum(['editor'])
				.optional()
				.describe('Set to `editor` to also let them edit the app in Base44.'),
			add_as_guest: z
				.boolean()
				.optional()
				.describe(
					"With `collaborator_role` set to `editor`, adds anyone outside the app's workspace to it as a guest instead of failing their invitation.",
				),
		}),
	}),
	'users.provision': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			email: z
				.string()
				.describe("The app user's email — their identity in this app"),
			role: z
				.string()
				.describe('Application-level role for in-app permissions'),
			full_name: z
				.string()
				.max(256)
				.nullable()
				.optional()
				.describe("The app user's full name, saved with their access."),
		}),
	}),
	'users.deprovision': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			email: z.string().describe("The app user's email"),
		}),
	}),
	'collaborators.list': z.strictObject({ app_id: segment.describe('App ID.') }),
	'collaborators.remove': z.strictObject({
		collaborator_id: segment.describe(
			'ID of the collaborator, as returned by List collaborators.',
		),
		app_id: segment.describe('App ID.'),
		also_remove_from_app: z
			.boolean()
			.optional()
			.describe(
				"Set to `true` to also remove the person from the app's users, not just its collaborators.",
			),
	}),
	'accessRequests.list': z.strictObject({
		app_id: segment.describe('App ID.'),
		role: z
			.string()
			.optional()
			.describe(
				'List only entries with this app role. `all`, or leaving it out, lists every role.',
			),
	}),
	'accessRequests.decide': z.strictObject({
		request_id: segment.describe(
			'ID of the access request, as `id` in the response of List access requests.',
		),
		action: z
			.enum(['approve', 'deny'])
			.describe(
				'`approve` to let the person in, or `deny` to delete the request.',
			),
		app_id: segment.describe('App ID.'),
	}),
	'groupShares.list': z.strictObject({ app_id: segment.describe('App ID.') }),
	'groupShares.create': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			group_ids: z
				.array(z.string())
				.min(1)
				.max(50)
				.describe(
					'IDs of the workspace groups to share the app with, 1 to 50. A repeated ID counts once.',
				),
			role: z
				.string()
				.nullable()
				.optional()
				.describe(
					"App role every member of these groups gets, one of the roles defined on the app's User entity. Leave it out, or send `null`, to assign no role, so members get the default `user` role.",
				),
		}),
	}),
	'groupShares.update': z.strictObject({
		app_id: segment.describe('App ID.'),
		share_id: segment.describe(
			'ID of the share, as `id` in the response of List group shares.',
		),
		body: z.strictObject({
			role: z
				.string()
				.nullable()
				.optional()
				.describe(
					"App role the group's members get, one of the roles defined on the app's User entity. Send `null`, or leave `role` out, to stop assigning a role, so members get the default `user` role.",
				),
		}),
	}),
	'groupShares.remove': z.strictObject({
		app_id: segment.describe('App ID.'),
		share_id: segment.describe(
			'ID of the share, as `id` in the response of List group shares.',
		),
	}),
	'ownership.getPending': z.strictObject({
		app_id: segment.describe('App ID.'),
	}),
	'ownership.check': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			new_owner_email: z
				.string()
				.describe(
					'Email address of the new owner. An invalid address comes back as a blocker.',
				),
			destination: z
				.enum(['same_workspace', 'external_email'])
				.nullable()
				.optional()
				.describe(
					"Either `same_workspace`, to invite an owner, admin, editor, or member of the app's workspace, or `external_email`, to invite anyone. Defaults to `external_email`. For workflow projects, set `destination` to `same_workspace`.",
				),
		}),
	}),
	'ownership.start': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			new_owner_email: z
				.string()
				.describe(
					'Email address of the new owner. The invitation goes there, and they need a Base44 account with this email to accept it.',
				),
			destination: z
				.enum(['same_workspace', 'external_email'])
				.nullable()
				.optional()
				.describe(
					"Either `same_workspace`, to invite an owner, admin, editor, or member of the app's workspace, or `external_email`, to invite anyone. Defaults to `external_email`. For workflow projects, set `destination` to `same_workspace`.",
				),
			disconnect_integrations: z
				.boolean()
				.optional()
				.describe(
					"Whether to disconnect all of the app's integrations when the recipient accepts into another workspace (`true`) or keep them connected (`false`). It's used only when you send neither `integration_decisions` nor `secret_decisions`, and has no effect when the recipient accepts into the app's current workspace. To disconnect integrations in that case, send `integration_decisions`. Defaults to `true`.",
				),
			integration_decisions: z
				.array(
					z.strictObject({
						integration_type: z
							.string()
							.describe(
								'Integration type, from `transfer_package.integrations` in the preflight result.',
							),
						action: z
							.enum(['keep_connected', 'disconnect'])
							.describe(
								'Either `keep_connected`, to leave the integration connected for the new owner, or `disconnect`.',
							),
					}),
				)
				.nullable()
				.optional()
				.describe(
					"What happens to each of the app's integrations when the recipient accepts. An integration you leave out is disconnected, and so is one whose `can_keep_connected` is `false`, whatever you choose. If you send `secret_decisions` without this, it counts as empty, which is rejected when the app has integrations.",
				),
			secret_decisions: z
				.array(
					z.strictObject({
						secret_name: z
							.string()
							.describe(
								'Name of the secret, from `transfer_package.secrets` in the preflight result.',
							),
						action: z
							.enum(['transfer_value', 'require_new_value'])
							.describe(
								"Either `transfer_value`, to copy the secret's value to the new owner, or `require_new_value`, to clear it so the new owner sets their own.",
							),
					}),
				)
				.nullable()
				.optional()
				.describe(
					"What happens to each of the app's secrets when the recipient accepts. A secret you leave out needs a new value. Values never go in the request, and are copied on the server. If you send `integration_decisions` without this, it counts as empty, which is rejected when the app has secrets. When you send neither list, every secret keeps its value.",
				),
			keep_sender_as_collaborator: z
				.boolean()
				.optional()
				.describe(
					"Whether the app's current owner keeps editor access to the app after the transfer (`true`) or loses their direct access to it (`false`). An owner or admin of the workspace the app ends up in keeps access through that workspace either way. Defaults to `false`.",
				),
		}),
	}),
	'ownership.transferToMember': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			new_owner_user_id: identifier.describe(
				"ID of the Base44 user who becomes the owner. They have to be an owner, admin, editor, or member of the app's workspace.",
			),
			keep_sender_as_collaborator: z
				.boolean()
				.optional()
				.describe(
					"Whether the app's current owner keeps editor access to the app after the transfer (`true`) or loses their direct access to it (`false`). An owner or admin of the workspace the app ends up in keeps access through that workspace either way. Defaults to `false`.",
				),
		}),
	}),
	'ownership.cancel': z.strictObject({ app_id: segment.describe('App ID.') }),
	'workflows.list': z.strictObject({
		app_id: segment.describe('App ID.'),
		include_archived: z
			.boolean()
			.optional()
			.describe('Include archived workflows in the results.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Most workflows to return.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many workflows to skip, for paging.'),
		file_keys: z
			.array(z.string())
			.optional()
			.describe(
				'Look workflows up by their file name instead of paging. Repeat the parameter for several. At most 50, each at most 256 characters and free of path separators.',
			),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'workflows.get': z.strictObject({
		app_id: segment.describe('App ID.'),
		workflow_id: segment.describe(
			'ID of the workflow, as returned in `id` by List workflows.',
		),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'workflows.validate': z.strictObject({
		app_id: segment.describe('App ID.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
		body: z.strictObject({
			definition: z
				.record(z.string(), z.json())
				.describe('The CNCF Serverless Workflow v1.0 document to check.'),
			trigger_type: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The trigger type the definition will run under, so the save rules that depend on it are checked too. Ignored when `trigger` is sent, which carries its own `config.trigger_type`.',
				),
			trigger: z
				.record(z.string(), z.json())
				.nullable()
				.optional()
				.describe(
					'The trigger you plan to create the workflow with, in the same shape as `trigger` on Create workflow. When sent, the trigger and its `condition` are checked with the rules create applies to a new workflow, and a refusal comes back in `errors` with the code and message create would return. Leave it out to check only the definition.',
				),
		}),
	}),
	'workflows.create': z.strictObject({
		app_id: segment.describe('App ID.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
		body: z.strictObject({
			name: z
				.string()
				.describe(
					"Name for the workflow. Must be unique among the app's workflows that are not archived.",
				),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('What the workflow is for, in your own words.'),
			definition: z
				.record(z.string(), z.json())
				.describe(
					'The steps to run, as a CNCF Serverless Workflow v1.0 document. Check it with Validate a workflow definition first.',
				),
			trigger: z
				.record(z.string(), z.json())
				.describe(
					'What starts the workflow. The trigger goes inside `config`, whose `trigger_type` picks the kind and whose remaining fields configure it. Add a top-level `condition` to skip a dispatch unless a jq expression over the payload is truthy.',
				),
			change_summary: z
				.string()
				.nullable()
				.optional()
				.describe(
					"Note describing this version, kept in the workflow's version history.",
				),
		}),
	}),
	'workflows.update': z.strictObject({
		app_id: segment.describe('App ID.'),
		workflow_id: segment.describe(
			'ID of the workflow, as returned in `id` by List workflows.',
		),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
		body: z.strictObject({
			name: z
				.string()
				.nullable()
				.optional()
				.describe(
					"New name. Leave it out to keep the current one. Must be unique among the app's workflows that are not archived, so renaming to one another live workflow already uses is rejected.",
				),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('New description. Leave it out to keep the current one.'),
			definition: z
				.record(z.string(), z.json())
				.nullable()
				.optional()
				.describe(
					'New definition. Leave it out to keep the current one. One that differs from the current definition is saved as a new immutable version, and the workflow runs it from then on. An invalid definition is rejected with the validation errors, and nothing is saved.',
				),
			trigger: z
				.record(z.string(), z.json())
				.nullable()
				.optional()
				.describe(
					'New trigger. Leave it out to keep the current one. See Triggers for its shape.',
				),
			change_summary: z
				.string()
				.nullable()
				.optional()
				.describe(
					"Note describing this change, kept in the version history. This is only recorded when `definition` actually changes, since that's what creates the version it's attached to.",
				),
			base_version_id: identifier
				.nullable()
				.optional()
				.describe(
					"The version this change was made from: the workflow's `content_revision` when it has one (its content is managed elsewhere in Base44), else its `current_version_id`. When sent and the workflow has changed since, the update is refused with `workflow_version_conflict` and nothing is saved, so a change made in the meantime isn't overwritten. Leave it out to save regardless.",
				),
		}),
	}),
	'workflows.archive': z.strictObject({
		app_id: segment.describe('App ID.'),
		workflow_id: segment.describe(
			'ID of the workflow, as returned in `id` by List workflows.',
		),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'workflows.restore': z.strictObject({
		app_id: segment.describe('App ID.'),
		workflow_id: segment.describe(
			'ID of the workflow, as returned in `id` by List workflows.',
		),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'workflows.setStatus': z.strictObject({
		app_id: segment.describe('App ID.'),
		workflow_id: segment.describe(
			'ID of the workflow, as returned in `id` by List workflows.',
		),
		status: z.enum(['active', 'inactive']),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'workflows.run': z.strictObject({
		app_id: segment.describe('App ID.'),
		workflow_id: segment.describe(
			'ID of the workflow, as returned in `id` by List workflows.',
		),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
		body: z.strictObject({
			replay_from_run_id: identifier
				.nullable()
				.optional()
				.describe(
					'Run whose trigger payload to reuse for this run. Required when Get workflow run-now options reports `requires_previous_run`, unless you send `trigger_payload`. Leave it out otherwise.',
				),
			trigger_payload: z
				.record(z.string(), z.json())
				.nullable()
				.optional()
				.describe(
					"The trigger's data to run with. When `manual_run_config.builds_sample`, the `.trigger.data` its steps read, as Prepare a workflow test case returns it; sent neither this nor `replay_from_run_id`, the workflow runs with a sample of real data. For any other trigger, data that fits it, in place of a previous run's. Send this or `replay_from_run_id`, not both.",
				),
		}),
	}),
	'workflows.listAllRuns': z.strictObject({
		app_id: segment.describe('App ID.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Most runs to return.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many runs to skip, for paging.'),
		status: z
			.string()
			.optional()
			.describe('Keep only runs in this state, for example `failed`.'),
		since: z
			.string()
			.optional()
			.describe(
				'Keep only runs that started at or after this ISO 8601 datetime.',
			),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'workflows.listRuns': z.strictObject({
		app_id: segment.describe('App ID.'),
		workflow_id: segment.describe(
			'ID of the workflow, as returned in `id` by List workflows.',
		),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Most runs to return.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many runs to skip, for paging.'),
		status: z
			.string()
			.optional()
			.describe('Keep only runs in this state, for example `failed`.'),
		since: z
			.string()
			.optional()
			.describe(
				'Keep only runs that started at or after this ISO 8601 datetime.',
			),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'workflows.getRun': z.strictObject({
		app_id: segment.describe('App ID.'),
		workflow_id: segment.describe(
			'ID of the workflow, as returned in `id` by List workflows.',
		),
		run_id: segment.describe(
			'ID of the run, as returned in `run_id` by List runs for a workflow.',
		),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'workflows.cancelRun': z.strictObject({
		app_id: segment.describe('App ID.'),
		workflow_id: segment.describe(
			'ID of the workflow, as returned in `id` by List workflows.',
		),
		run_id: segment.describe(
			'ID of the run, as returned in `run_id` by List runs for a workflow.',
		),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'workflows.getStats': z.strictObject({
		app_id: segment.describe('App ID.'),
		since: z
			.string()
			.optional()
			.describe(
				'Start of the window, as an ISO 8601 datetime. Defaults to 24 hours ago.',
			),
		until: z
			.string()
			.optional()
			.describe('End of the window, as an ISO 8601 datetime. Defaults to now.'),
		execution_product: z
			.enum(['workflows', 'hooks'])
			.optional()
			.describe('Filter to workflows or hooks. Omit to include both.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'workflows.listVersions': z.strictObject({
		app_id: segment.describe('App ID.'),
		workflow_id: segment.describe(
			'ID of the workflow, as returned in `id` by List workflows.',
		),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Most versions to return.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'workflows.getVersion': z.strictObject({
		app_id: segment.describe('App ID.'),
		workflow_id: segment.describe(
			'ID of the workflow, as returned in `id` by List workflows.',
		),
		version_id: segment.describe(
			'ID of the version, as returned in `version_id` by List workflow versions. It is the SHA-256 hash of the definition, not a Base44 object ID.',
		),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'domains.list': z.strictObject({
		app_id: segment.describe('App ID.'),
		include_grow_landing: z
			.boolean()
			.optional()
			.describe(
				"Also return the subdomains Base Grow created for this app's landing pages.",
			),
		include_company_address: z
			.boolean()
			.optional()
			.describe(
				"Also return the app's address under its workspace's app domain, which Base44 manages.",
			),
	}),
	'domains.get': z.strictObject({
		app_id: segment.describe('App ID.'),
		domain_id: segment.describe(
			'ID of the custom domain. Get this from List custom domains.',
		),
	}),
	'domains.checkAvailability': z.strictObject({
		app_id: segment.describe('App ID.'),
		domain: z.string().describe('Domain to check, such as `example.com`.'),
	}),
	'domains.listDnsRecords': z.strictObject({
		app_id: segment.describe('App ID.'),
		domain_id: segment.describe(
			'ID of the custom domain. Get this from List custom domains.',
		),
		is_subdomain: z
			.boolean()
			.optional()
			.describe(
				"Whether the domain is a subdomain such as `shop.example.com` (`true`) or a root domain such as `example.com` (`false`). Leave it out to go by the domain's own name.",
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Items per page. Max 50.'),
		cursor: z
			.string()
			.optional()
			.describe('Pagination cursor from previous response.'),
	}),
	'domains.add': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			domain: z
				.string()
				.describe(
					"The domain to add. A scheme, a trailing slash, and a leading `www.` are removed, and it's stored in lower case.",
				),
		}),
	}),
	'domains.link': z.strictObject({
		app_id: segment.describe('App ID.'),
		domain_id: segment.describe(
			'ID of the custom domain. Get this from List custom domains.',
		),
	}),
	'domains.refreshStatus': z.strictObject({
		app_id: segment.describe('App ID.'),
		domain_id: segment.describe(
			'ID of the custom domain. Get this from List custom domains.',
		),
	}),
	'domains.unlink': z.strictObject({
		app_id: segment.describe('App ID.'),
		domain_id: segment.describe(
			'ID of the custom domain. Get this from List custom domains.',
		),
	}),
	'domains.setRedirect': z.strictObject({
		app_id: segment.describe('App ID.'),
		domain_id: segment.describe(
			'ID of the custom domain. Get this from List custom domains.',
		),
		body: z.strictObject({
			target_domain: z
				.string()
				.min(1)
				.nullable()
				.describe(
					'Another verified domain of the same app. null stops the redirect.',
				),
		}),
	}),
	'domains.remove': z.strictObject({
		app_id: segment.describe('App ID.'),
		domain_id: segment.describe(
			'ID of the custom domain. Get this from List custom domains.',
		),
	}),
	'domains.listRegistrations': z.strictObject({
		app_id: segment.describe('App ID.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Items per page. Max 50.'),
		cursor: z
			.string()
			.optional()
			.describe('Pagination cursor from previous response.'),
	}),
	'domains.setAutoRenew': z.strictObject({
		app_id: segment.describe('App ID.'),
		domain_id: segment.describe(
			'ID of the custom domain. Get this from List custom domains.',
		),
		body: z.strictObject({
			auto_renew: z
				.boolean()
				.describe(
					'Whether the registration renews automatically (`true`) or lapses at the end of its current period (`false`).',
				),
		}),
	}),
	'redirects.list': z.strictObject({ app_id: segment.describe('App ID.') }),
	'redirects.create': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			source_path: z
				.string()
				.max(512)
				.describe(
					'Path visitors request, starting with `/` and carrying no query string or fragment. Base44 strips a trailing slash and decodes percent-escapes before storing it, so `/old/` and `/%6Fld` are the same rule.',
				),
			target_path: z
				.string()
				.max(512)
				.describe(
					"Where to send the visitor. Either an internal path starting with `/`, normalized the same way as `source_path`, or an absolute `https://` URL on another site, kept as you sent it. Send it without a query string or fragment. The visitor's own query string is carried over to the destination, so `/old?utm=x` lands on `/new?utm=x`.",
				),
			match_type: z
				.enum(['single', 'prefix'])
				.optional()
				.describe(
					'Use `single` to redirect that exact path, or `prefix` to redirect it and everything under it, keeping the remainder of the path. Defaults to `single`, so omitting it on an update turns an existing `prefix` rule into a `single` one and its child paths stop redirecting.',
				),
		}),
	}),
	'redirects.update': z.strictObject({
		app_id: segment.describe('App ID.'),
		redirect_id: segment.describe(
			'ID of the redirect. Get this from List URL redirects.',
		),
		body: z.strictObject({
			source_path: z
				.string()
				.max(512)
				.describe(
					'Path visitors request, starting with `/` and carrying no query string or fragment. Base44 strips a trailing slash and decodes percent-escapes before storing it, so `/old/` and `/%6Fld` are the same rule.',
				),
			target_path: z
				.string()
				.max(512)
				.describe(
					"Where to send the visitor. Either an internal path starting with `/`, normalized the same way as `source_path`, or an absolute `https://` URL on another site, kept as you sent it. Send it without a query string or fragment. The visitor's own query string is carried over to the destination, so `/old?utm=x` lands on `/new?utm=x`.",
				),
			match_type: z
				.enum(['single', 'prefix'])
				.optional()
				.describe(
					'Use `single` to redirect that exact path, or `prefix` to redirect it and everything under it, keeping the remainder of the path. Defaults to `single`, so omitting it on an update turns an existing `prefix` rule into a `single` one and its child paths stop redirecting.',
				),
		}),
	}),
	'redirects.remove': z.strictObject({
		app_id: segment.describe('App ID.'),
		redirect_id: segment.describe(
			'ID of the redirect. Get this from List URL redirects.',
		),
	}),
	'emailDomains.list': z.strictObject({ app_id: segment.describe('App ID.') }),
	'emailDomains.enable': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			domain: z
				.string()
				.describe(
					'Domain to send mail from. It has to already be connected to this app.',
				),
			sender_name: z.string().describe('Name recipients see in the From line.'),
			from_email: z
				.string()
				.describe(
					"Address mail is sent from. Its domain has to be the `domain` you're enabling.",
				),
		}),
	}),
	'emailDomains.update': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			sender_name: z
				.string()
				.describe(
					'Name recipients see in the From line. Required, so resend the current value to keep it.',
				),
			from_email: z
				.string()
				.describe(
					'Address mail is sent from. Its domain has to be one the app already has set up for email. Required, so resend the current value to keep it.',
				),
		}),
	}),
	'emailDomains.replace': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			domain: z
				.string()
				.describe(
					'Domain to move to. It has to be connected to this app and different from the current one.',
				),
			sender_name: z.string().describe('Name recipients see in the From line.'),
			from_email: z
				.string()
				.describe('Address mail is sent from once the new domain verifies.'),
		}),
	}),
	'emailDomains.retry': z.strictObject({
		app_id: segment.describe('App ID.'),
		domain: z
			.string()
			.optional()
			.describe('Domain to configure. Required when multiple domains exist.'),
	}),
	'emailDomains.disable': z.strictObject({
		app_id: segment.describe('App ID.'),
		domain: z
			.string()
			.optional()
			.describe('Domain to delete. Required when multiple domains exist.'),
	}),
	'emails.list': z.strictObject({
		app_id: segment.describe('App ID.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe(
				'Maximum number of templates to return, from 1 to 200. Defaults to 30.',
			),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'emails.get': z.strictObject({
		app_id: segment.describe('App ID.'),
		template_id: segment.describe(
			'ID of the email template to get. Get it from `id` in List email templates.',
		),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'emails.getStats': z.strictObject({
		app_id: segment.describe('App ID.'),
		days: z
			.number()
			.int()
			.min(1)
			.max(90)
			.optional()
			.describe(
				'Number of days to count, from 1 to 90, ending today in UTC. Defaults to 30. The previous totals cover the same number of days just before.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe(
				'Maximum number of entries in `templates` per page, from 1 to 200. Defaults to 50.',
			),
		cursor: z
			.string()
			.optional()
			.describe(
				'`next_cursor` from the previous page. Send the same `days` and `limit` with it. A cursor expires after 24 hours.',
			),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'emails.previewSystem': z.strictObject({
		app_id: segment.describe('App ID.'),
		email_type: segment.describe(
			'The application email: `password_reset`, `email_verification`, `user_invite`, or `access_approved`.',
		),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'emails.customizeSystem': z.strictObject({
		app_id: segment.describe('App ID.'),
		email_type: segment.describe(
			'The application email: `password_reset`, `email_verification`, `user_invite`, or `access_approved`.',
		),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'emails.sendTest': z.strictObject({
		app_id: segment.describe('App ID.'),
		template_id: segment.describe(
			'ID of the email template to send. Get it from `id` in List email templates.',
		),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'emails.remove': z.strictObject({
		app_id: segment.describe('App ID.'),
		template_id: segment.describe(
			'ID of the email template to delete. Get it from `id` in List email templates.',
		),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'analytics.listEvents': z.strictObject({
		app_id: segment.describe('App ID.'),
	}),
	'analytics.listProperties': z.strictObject({
		event_name: segment.describe(
			'Name of the event whose property keys to return, exactly as the app tracked it. An event the app never tracked returns an empty list.',
		),
		app_id: segment.describe('App ID.'),
	}),
	'analytics.query': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			event_name: z
				.string()
				.describe('Name of the event to query, exactly as the app tracked it.'),
			q: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Filter expression, as a JSON object serialized to a string (send the string, not the object). Operators have no `$` prefix. Omit to return every event with this name in the time range.',
				),
			offset: z
				.number()
				.int()
				.min(0.0)
				.optional()
				.describe(
					'Number of events to skip before the page starts. Pass the `next_offset` from the previous response to get the next page.',
				),
			limit: z
				.number()
				.int()
				.min(1.0)
				.max(1000.0)
				.optional()
				.describe('Maximum number of events to return, between 1 and 1000.'),
		}),
	}),
	'analytics.getTimeseries': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			event_name: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Name of the event to aggregate. Omit to aggregate every event the app tracks.',
				),
			q: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Filter expression, as a JSON object serialized to a string (send the string, not the object). Same syntax as Query analytics events.',
				),
			start_time: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Start of the time range, as a UTC timestamp in ISO 8601 format. Defaults to 30 days ago.',
				),
			end_time: z
				.string()
				.nullable()
				.optional()
				.describe(
					'End of the time range, as a UTC timestamp in ISO 8601 format. Defaults to now.',
				),
			bucket_size_ms: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'Requested bucket size in milliseconds. Base44 rounds it down to the nearest supported interval, and up to one hour when you ask for anything finer than that. Omit to pick the finest interval that fits `max_buckets`.',
				),
			max_buckets: z
				.number()
				.int()
				.min(10.0)
				.max(1000.0)
				.optional()
				.describe(
					'Maximum number of buckets to return, between 10 and 1000. Drives the interval when `bucket_size_ms` is omitted.',
				),
			exclude_builder_traffic: z
				.boolean()
				.optional()
				.describe(
					"`true` leaves out events sent from the app's preview, a sandbox or a share link and, on a public app, page visits by the app's owner and editors. Events recorded before November 30, 2026 carry no such marks and are always counted. Defaults to `false`.",
				),
			exclude_bot_traffic: z
				.boolean()
				.optional()
				.describe(
					'`true` leaves out events sent by crawlers and headless browsers. Older events carry no such mark and are always counted. Defaults to `false`.',
				),
			metrics: z
				.array(
					z.strictObject({
						name: z
							.string()
							.max(64)
							.describe(
								'Name to report this metric under. It becomes a key in `metrics` and `totals` in the response.',
							),
						function: z
							.enum([
								'count',
								'count_unique',
								'sum',
								'avg',
								'min',
								'max',
								'p50',
								'p90',
								'p95',
								'p99',
							])
							.describe(
								"How to aggregate the field. A `count` counts events, `count_unique` counts distinct values, and the rest compute over the field's numeric values.",
							),
						field: z
							.string()
							.max(128)
							.nullable()
							.optional()
							.describe(
								'Field to aggregate. Required for every function except `count`. Top-level fields are `user_id`, `session_id`, `event_id`, `event_name`, and `page_url`. Prefix a key with `metadata.` for the device information Base44 captures itself: `metadata.device_type`, `metadata.os`, and `metadata.country`. Any other name reads as an event property, so `amount` and `properties.amount` mean the same thing.',
							),
					}),
				)
				.min(1)
				.max(10)
				.optional()
				.describe(
					'Between 1 and 10 metrics to compute per bucket. Defaults to an event count named `event_count` and a distinct-user count named `unique_users`.',
				),
		}),
	}),
	'analytics.getBreakdown': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			event_name: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Name of the event to aggregate. Omit to aggregate every event the app tracks.',
				),
			start_time: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Start of the time range, as a UTC timestamp in ISO 8601 format. Defaults to 30 days ago.',
				),
			end_time: z
				.string()
				.nullable()
				.optional()
				.describe(
					'End of the time range, as a UTC timestamp in ISO 8601 format. Defaults to now.',
				),
			max_groups: z
				.number()
				.int()
				.min(1.0)
				.max(1000.0)
				.optional()
				.describe(
					'Maximum number of groups to return per metric, between 1 and 1000. The largest groups are kept.',
				),
			exclude_builder_traffic: z
				.boolean()
				.optional()
				.describe(
					"`true` leaves out events sent from the app's preview, a sandbox or a share link and, on a public app, page visits by the app's owner and editors. Events recorded before November 30, 2026 carry no such marks and are always counted. Defaults to `false`.",
				),
			exclude_bot_traffic: z
				.boolean()
				.optional()
				.describe(
					'`true` leaves out events sent by crawlers and headless browsers. Older events carry no such mark and are always counted. Defaults to `false`.',
				),
			metrics: z
				.array(
					z.strictObject({
						name: z
							.string()
							.max(64)
							.describe(
								'Name to report this metric under. It becomes a key in `metrics` and `totals` in the response.',
							),
						function: z
							.enum([
								'count',
								'count_unique',
								'sum',
								'avg',
								'min',
								'max',
								'p50',
								'p90',
								'p95',
								'p99',
							])
							.describe(
								"How to aggregate the field. A `count` counts events, `count_unique` counts distinct values, and the rest compute over the field's numeric values.",
							),
						field: z
							.string()
							.max(128)
							.nullable()
							.optional()
							.describe(
								'Field to aggregate. Required for every function except `count`. Top-level fields are `user_id`, `session_id`, `event_id`, `event_name`, and `page_url`. Prefix a key with `metadata.` for the device information Base44 captures itself: `metadata.device_type`, `metadata.os`, and `metadata.country`. Any other name reads as an event property, so `amount` and `properties.amount` mean the same thing.',
							),
					}),
				)
				.min(1)
				.max(10)
				.optional()
				.describe(
					'Between 1 and 10 metrics to compute. Each one must set `field`, which is the field it groups by. Defaults to an event count per event name, named `event_count`.',
				),
		}),
	}),
	'analytics.getUserStats': z.strictObject({
		app_id: segment.describe('App ID.'),
	}),
	'seo.getSettings': z.strictObject({ app_id: segment.describe('App ID.') }),
	'seo.getScore': z.strictObject({ app_id: segment.describe('App ID.') }),
	'seo.getLastScan': z.strictObject({ app_id: segment.describe('App ID.') }),
	'seo.scan': z.strictObject({
		app_id: segment.describe('App ID.'),
		include_ai_visibility: z
			.boolean()
			.optional()
			.describe(
				"Whether to also check how AI assistants answer questions about the app, and add the results to the checklist as their own `ai_visibility` section. The section never changes the score. Send `true` to run it and `false` to skip it. Running it adds page fetches and AI calls, so the scan takes longer. The section isn't available to every app, and the scan of an app without it is the same either way.",
			),
	}),
	'seo.fix': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			fix_type: z
				.enum([
					'enable_llms_txt',
					'enable_ai_crawlers',
					'generate_json_ld',
					'generate_page_meta',
					'generate_website_schema',
					'generate_organization_schema',
					'generate_faq_schema',
					'generate_breadcrumb_schema',
					'generate_canonical',
					'generate_description',
					'suggest_shorter_title',
					'set_app_title',
					'edit_app_description',
					'edit_public_access',
					'open_seo_advanced',
					'set_og_image',
					'connect_domain',
					'edit_slug',
					'enable_https',
					'publish_app',
					'fix_with_ai',
				])
				.describe(
					"Action to apply, the `type` of a check's `fix_action` in Run SEO scan or Get last SEO scan. See Fix actions for what each one does.",
				),
			params: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Arguments for the action, the `params` of the same `fix_action`, sent as they are. Defaults to an empty object.',
				),
		}),
	}),
	'seo.updateSettings': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			settings: z
				.strictObject({
					seo_disabled: z
						.boolean()
						.optional()
						.describe(
							'Whether you run your own SEO. When `true`, Base44 stops injecting titles, descriptions, Open Graph and Twitter tags, canonical URLs, JSON-LD and prerender snapshots, and serves your own `public/robots.txt` when you ship one. A new app starts with it set to `true`, so Base44 adds no SEO until you set it to `false`. An older app that never saved the key reads it as `false`.',
						),
					platform_meta_injection_enabled: z
						.boolean()
						.optional()
						.describe(
							'Whether Base44 injects the title, description, Open Graph and Twitter tag block. Set it to `false` when your deployed `index.html` already carries a complete set. Narrower than `seo_disabled`, which also turns off canonical URLs, JSON-LD and snapshots. Defaults to `true` while the key is absent.',
						),
					platform_jsonld_injection_enabled: z
						.boolean()
						.optional()
						.describe(
							'Whether Base44 injects its own WebSite, Organization, BreadcrumbList and FAQPage JSON-LD. Set it to `false` when your app ships its own structured data. Defaults to `true` while the key is absent.',
						),
					pages: z
						.record(
							z.string(),
							z.strictObject({
								title: z
									.string()
									.nullable()
									.optional()
									.describe(
										'Title tag for this page. The key is absent while the page overrides no title.',
									),
								description: z
									.string()
									.nullable()
									.optional()
									.describe(
										'Meta description for this page. The key is absent while the page overrides no description.',
									),
								og_image: z
									.string()
									.max(2048)
									.nullable()
									.optional()
									.describe(
										'Image URL for the `og:image` and `twitter:image` tags on this page. It must be an `https://` URL with a host and no backslashes, and it cannot exceed 2048 characters. Send an empty string to stop overriding the image.',
									),
								noindex: z
									.boolean()
									.optional()
									.describe(
										'Whether the page is hidden from search engines. When `true`, Base44 serves the page with a `noindex, nofollow` robots directive and leaves it out of the `sitemap.xml` it generates. This applies only while the app is search-eligible and `seo_disabled` is `false`. Defaults to `false` while the key is absent.',
									),
							}),
						)
						.optional()
						.describe(
							"Per-page tag overrides, keyed by the page's component name as it appears in the app's code. The key is absent while no page overrides anything.",
						),
					custom_json_ld: z
						.array(z.record(z.string(), z.json()))
						.nullable()
						.optional()
						.describe(
							'Extra JSON-LD entries Base44 injects alongside its own. Each entry needs a `json_ld_template` key holding the markup object to inject, matching the shape Preview JSON-LD returns. The key is absent while you have added none.',
						),
					llms_txt_enabled: z
						.boolean()
						.optional()
						.describe(
							'Whether Base44 serves a generated `/llms.txt` describing the app to AI crawlers. A shipped `public/llms.txt` always wins. Defaults to `false` while the key is absent.',
						),
					robots_txt_enabled: z
						.boolean()
						.optional()
						.describe(
							'Whether Base44 generates `/robots.txt`. When `false`, your deployed `public/robots.txt` is served instead, and the path returns 404 when you ship none. Defaults to `true` while the key is absent.',
						),
					sitemap_xml_enabled: z
						.boolean()
						.optional()
						.describe(
							'Whether Base44 generates `/sitemap.xml`. When `false`, your deployed `public/sitemap.xml` is served instead, and the path returns 404 when you ship none. Defaults to `true` while the key is absent.',
						),
					ai_crawlers_enabled: z
						.boolean()
						.optional()
						.describe(
							'Whether known AI crawlers are allowed in the generated `robots.txt`. Defaults to `true` while the key is absent.',
						),
					website_schema: z
						.record(z.string(), z.json())
						.nullable()
						.optional()
						.describe(
							'Saved WebSite JSON-LD object. The key is absent while none is saved.',
						),
					breadcrumb_schema: z
						.record(z.string(), z.json())
						.nullable()
						.optional()
						.describe(
							'Saved BreadcrumbList JSON-LD object. It is served only while `synthesized_breadcrumb_enabled` is `false`. The key is absent while none is saved.',
						),
					synthesized_breadcrumb_enabled: z
						.boolean()
						.optional()
						.describe(
							'Whether Base44 builds a BreadcrumbList for each request path at render time. Set it to `false` to serve the saved `breadcrumb_schema` instead, which is what keeps a hand-written breadcrumb intact. Defaults to `true` while the key is absent.',
						),
					canonical_url: z
						.string()
						.nullable()
						.optional()
						.describe(
							"Base URL Base44 builds canonical tags from. The app's own published URL is used while the key is absent.",
						),
					home_title: z
						.string()
						.nullable()
						.optional()
						.describe(
							"Title tag for the home page. While the key is absent or empty the home page's title is the app's name. A `title` on the home page's entry in `pages` is ignored, so set the home title here. Send an empty string to go back to the app's name.",
						),
					home_description: z
						.string()
						.nullable()
						.optional()
						.describe(
							"Meta description for the home page. While the key is absent or empty it is the app's description. A `description` on the home page's entry in `pages` is ignored, so set it here. Send an empty string to go back to the app's description.",
						),
					organization_schema: z
						.record(z.string(), z.json())
						.nullable()
						.optional()
						.describe(
							'Saved Organization JSON-LD object. The key is absent while none is saved.',
						),
					faq_schema: z
						.record(z.string(), z.json())
						.nullable()
						.optional()
						.describe(
							'Saved FAQPage JSON-LD object. The key is absent while none is saved.',
						),
					content_query_params: z
						.array(z.string())
						.max(25)
						.optional()
						.describe(
							"Query-string parameter names whose values serve distinct content, such as `article` for `/guides?article=slug`. Naming one opts its URL variants into prerender warming, which otherwise only covers paths. Send at most 25 names, counted before the list is cleaned up, and match each name's casing exactly.",
						),
				})
				.describe(
					'The settings to save. Send only the keys you want to change.',
				),
		}),
	}),
	'seo.updatePage': z.strictObject({
		page_name: pagePath.describe(
			'Page name, with a slash for a page inside another, such as services/HouseWashing.',
		),
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			noindex: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					"Set to `true` to hide the page from search engines, or `false` to make it visible again. Leaving it out or sending `null` keeps the saved value and returns the page's current settings.",
				),
			ignore_parent_noindex: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					"Set to `true` to keep this page visible to search engines when a parent page is hidden (e.g. `/units/:id` while `Units` is hidden). It never overrides the page's own `noindex`.",
				),
		}),
	}),
	'seo.getSearchPerformance': z.strictObject({
		app_id: segment.describe('App ID.'),
		days: z
			.number()
			.int()
			.optional()
			.describe('Window in days, one of [7, 28, 90]. Default 28.'),
	}),
	'seo.getKeywordIdeas': z.strictObject({
		app_id: segment.describe('App ID.'),
		seed: z.string().describe('The seed keyword.'),
		locale: z
			.string()
			.optional()
			.describe(
				'Site language and market, e.g. en-US, es-MX, de. Default en-US.',
			),
	}),
	'seo.getCompetitorGap': z.strictObject({
		app_id: segment.describe('App ID.'),
		rival: z.string().describe('Competitor domain, e.g. example.com.'),
		locale: z
			.string()
			.optional()
			.describe(
				'Site language and market, e.g. en-US, es-MX, de. Default en-US.',
			),
		limit: z.number().int().min(1).max(50).optional().describe('Max rows.'),
	}),
	'seo.getTopResults': z.strictObject({
		app_id: segment.describe('App ID.'),
		keyword: z.string().describe('The keyword to look up.'),
		locale: z
			.string()
			.optional()
			.describe(
				'Site language and market, e.g. en-US, es-MX, de. Default en-US.',
			),
	}),
	'security.getScan': z.strictObject({
		app_id: segment.describe('App ID.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'security.scan': z.strictObject({
		app_id: segment.describe('App ID.'),
		language: z
			.enum(['en', 'ja', 'de', 'es', 'fr', 'pt', 'hu', 'pl'])
			.optional()
			.describe(
				'Language to return generated text in, as a lowercase two-letter code. An unsupported value is rejected with a 422.',
			),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'security.ignoreFinding': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			fingerprint: z
				.string()
				.max(128)
				.describe(
					"The finding's fingerprint, as returned by Get security scan. Up to 128 characters.",
				),
			finding_type: z
				.string()
				.max(64)
				.describe(
					"The finding's type, which matches the group it came from in Get security scan. Any other value is accepted and nothing is recorded.",
				),
			file_path: z
				.string()
				.max(1024)
				.optional()
				.describe(
					'Path of the file the finding points at, kept with the ignore as a record of what was ignored. Up to 1,024 characters. Defaults to an empty string.',
				),
			title: z
				.string()
				.max(2000)
				.optional()
				.describe(
					'Short name for the finding, kept with the ignore as a record of what was ignored. Up to 2,000 characters. Defaults to an empty string.',
				),
		}),
	}),
	'security.restoreFinding': z.strictObject({
		fingerprint: segment.describe(
			'The fingerprint of the ignored finding, as listed in `ignored_fingerprints` by Get security scan. Up to 128 characters.',
		),
		app_id: segment.describe('App ID.'),
	}),
	'security.fixAccessRules': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			entity_names: z
				.array(z.string())
				.min(1)
				.max(100)
				.describe(
					'Entities to fix, as returned in `rls_recommendations` by Get security scan. Name at least one and at most 100. A name listed twice is applied once.',
				),
			record_security_fix_chat: z
				.boolean()
				.optional()
				.describe(
					"Whether to add the fix to the app's AI chat and save a checkpoint of the app first. Set `true` to do both and `false` to apply the fix with neither. Defaults to `true`.",
				),
			security_fix_total_count: z
				.number()
				.int()
				.min(1.0)
				.nullable()
				.optional()
				.describe(
					"When you split one fix across several calls, the total number of entities across all of them. It's used only in the chat message, and ignored unless it's larger than the number of names in `entity_names`.",
				),
		}),
	}),
	'security.getHeaders': z.strictObject({
		app_id: segment.describe('App ID.'),
	}),
	'security.updateHeaders': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			prevent_iframe_embedding: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					"Set `true` to stop every site from showing the published app in a frame. Set `false` to lift that block, so framing follows the app's other settings and its workspace's policy again.",
				),
			restrict_browser_features: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'Set `true` to make the published app send a restrictive `Permissions-Policy` header, or `false` to stop sending it.',
				),
		}),
	}),
	'sso.get': z.strictObject({ app_id: segment.describe('App ID.') }),
	'sso.update': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			name: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Name of the SSO provider. Use `google`, `microsoft`, `github`, or `okta` for those providers, or a name of your choice for any other OpenID Connect or OAuth provider. Required unless the app already has a provider.',
				),
			client_id: identifier
				.nullable()
				.optional()
				.describe('OAuth client ID from the identity provider.'),
			client_secret: z
				.string()
				.nullable()
				.optional()
				.describe(
					'OAuth client secret from the identity provider. Leave it out to keep the stored one.',
				),
			discovery_url: z
				.string()
				.nullable()
				.optional()
				.describe(
					'OpenID Connect discovery URL. It must be an absolute `http` or `https` URL on a public address.',
				),
			scope: z
				.string()
				.nullable()
				.optional()
				.describe('Scopes to request at sign-in, separated by spaces.'),
			auth_endpoint: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Authorization endpoint, for a provider without a discovery URL.',
				),
			token_endpoint: z
				.string()
				.nullable()
				.optional()
				.describe('Token endpoint, for a provider without a discovery URL.'),
			userinfo_endpoint: z
				.string()
				.nullable()
				.optional()
				.describe(
					'User info endpoint, for a provider without a discovery URL.',
				),
			jwks_uri: z
				.string()
				.nullable()
				.optional()
				.describe("URL of the provider's signing keys, for a custom provider."),
			tenant_id: identifier
				.nullable()
				.optional()
				.describe('Microsoft Entra tenant ID, for the `microsoft` provider.'),
			okta_domain: z
				.string()
				.nullable()
				.optional()
				.describe('Okta domain, for the `okta` provider.'),
		}),
	}),
	'assets.list': z.strictObject({
		app_id: segment.describe('App ID.'),
		search: z
			.string()
			.optional()
			.describe(
				'Text to match, ignoring case, anywhere in the file name. For example, `logo` matches `Logo-dark.png`.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Order of the list. Either `newest`, `oldest`, or `a-z` for file name order, where uppercase letters come before lowercase ones. Defaults to `newest`, and any other value also sorts newest first.',
			),
		source_type: z
			.string()
			.optional()
			.describe(
				'Keep only files with this `source_type`, either `upload` or `generated`.',
			),
		file_type: z
			.string()
			.optional()
			.describe(
				'Keep only files with this `file_type`, matched exactly. For example, `png`.',
			),
	}),
	'assets.create': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			file_name: z
				.string()
				.describe(
					'Name of the file. Characters other than letters, digits, `_`, `.` and `-` become `_`, anything up to the last `/` is dropped, and an empty name becomes `untitled`.',
				),
			file_url: z
				.string()
				.describe(
					"Public `http` or `https` URL of the file. Base44 doesn't download or copy it, so the asset stays a link to this URL. Addresses on private networks and Base44's own hosts, other than its media CDN, are refused.",
				),
			source_type: z
				.enum(['upload', 'generated'])
				.optional()
				.describe(
					'How the file got into the library, `upload` or `generated`. Defaults to `upload`.',
				),
			file_type: z
				.string()
				.nullable()
				.optional()
				.describe(
					'File extension without the dot, such as `png`. Stored as you send it, and used by the `file_type` filter in List assets. Leave it out to store `null`.',
				),
		}),
		idempotencyKey: z
			.string()
			.min(1)
			.max(128)
			.optional()
			.describe(
				'Your own text for this request. Send the same one when you retry, so it runs and is charged once.',
			),
	}),
	'assets.upload': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			file: FileInputSchema.describe(
				'The file, as a public link, a Corsair file ID or base64.',
			),
		}),
		idempotencyKey: z
			.string()
			.min(1)
			.max(128)
			.optional()
			.describe(
				'Your own text for this request. Send the same one when you retry, so it runs and is charged once.',
			),
	}),
	'assets.import': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			url: z
				.string()
				.describe(
					"Public `https` URL that downloads the file for anyone, with no sign-in or session token. Base44 downloads it once and stores a copy. Addresses on private networks and Base44's own hosts, other than its media CDN, are refused, and an app's preview address can't be downloaded.",
				),
			file_name: z
				.string()
				.nullable()
				.optional()
				.describe(
					"Name of the file, with its extension. Defaults to the end of the URL's path. Characters other than letters, digits, `_`, `.` and `-` become `_`, anything up to the last `/` is dropped, and an empty name becomes `untitled`.",
				),
		}),
		idempotencyKey: z
			.string()
			.min(1)
			.max(128)
			.optional()
			.describe(
				'Your own text for this request. Send the same one when you retry, so it runs and is charged once.',
			),
	}),
	'assets.rename': z.strictObject({
		asset_id: segment.describe(
			'ID of the asset to rename. Get it from `id` in List assets.',
		),
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			file_name: z
				.string()
				.describe(
					'New name of the file. Characters other than letters, digits, `_`, `.` and `-` become `_`, anything up to the last `/` is dropped, and an empty name becomes `untitled`.',
				),
		}),
	}),
	'assets.remove': z.strictObject({
		asset_id: segment.describe(
			'ID of the asset to delete. Get it from `id` in List assets.',
		),
		app_id: segment.describe('App ID.'),
	}),
	'media.listModels': z.strictObject({
		app_id: segment.describe('App ID.'),
		type: z
			.enum(['image', 'video', 'speech', 'music'])
			.optional()
			.describe(
				'Only list models of this type: image, video, speech or music.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Models per page, 1 to 100.'),
		cursor: z
			.string()
			.optional()
			.describe(
				'`next_cursor` from the previous page. It carries `type`, so sending `type` beside it returns a `400`.',
			),
	}),
	'media.generateImages': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			dry_run: z
				.boolean()
				.optional()
				.describe(
					'`true` returns a credit estimate without generating or charging; omit or `false` to generate',
				),
			model: z
				.string()
				.max(100)
				.nullable()
				.optional()
				.describe(
					'prefer `"automatic"`, which selects a model that supports every requested control together',
				),
			prompt: z.string().max(32000).describe('required; image instructions'),
			reference_image_urls: z
				.array(z.string())
				.max(16)
				.optional()
				.describe(
					"Public HTTPS image URLs, or this app's own files, that guide the output.",
				),
			aspect_ratio: z
				.string()
				.max(20)
				.nullable()
				.optional()
				.describe('output proportions, such as `16:9`'),
			resolution: z
				.string()
				.max(20)
				.nullable()
				.optional()
				.describe('output pixel scale, such as `1K`'),
			size: z
				.string()
				.max(20)
				.nullable()
				.optional()
				.describe(
					'OpenAI pixel size such as `1024x1024`; prefer `aspect_ratio` and `resolution`',
				),
			n: z
				.number()
				.int()
				.min(1.0)
				.max(4.0)
				.nullable()
				.optional()
				.describe('output count'),
			quality: z
				.string()
				.max(20)
				.nullable()
				.optional()
				.describe('rendering quality'),
			output_format: z
				.string()
				.max(20)
				.nullable()
				.optional()
				.describe('image file encoding'),
			background: z
				.string()
				.max(20)
				.nullable()
				.optional()
				.describe('`transparent` or `opaque` output background'),
		}),
		idempotencyKey: z
			.string()
			.min(1)
			.max(128)
			.optional()
			.describe(
				'Your own text for this request. Send the same one when you retry, so it runs and is charged once.',
			),
	}),
	'media.generateVideo': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			dry_run: z
				.boolean()
				.optional()
				.describe(
					'`true` returns a credit estimate without generating or charging; omit or `false` to generate',
				),
			model: z
				.string()
				.max(100)
				.describe(
					'required; a video model id from List models (`type=video`), with values its capabilities allow',
				),
			prompt: z.string().max(10000).describe('required; what the clip shows'),
			seconds: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					"Clip length in seconds, within the model's `durations` from List models. Ask for the length the result needs, since a short clip can't be extended afterward. Omitted, the model's default applies.",
				),
			aspect_ratio: z
				.string()
				.max(20)
				.nullable()
				.optional()
				.describe('output proportions, such as `16:9`'),
			resolution: z
				.string()
				.max(20)
				.nullable()
				.optional()
				.describe('output pixel scale, such as `720p`'),
			reference_image_urls: z
				.array(z.string())
				.max(8)
				.optional()
				.describe(
					"Public HTTPS image URLs, or this app's own files, that guide the output.",
				),
		}),
		idempotencyKey: z
			.string()
			.min(1)
			.max(128)
			.optional()
			.describe(
				'Your own text for this request. Send the same one when you retry, so it runs and is charged once.',
			),
	}),
	'media.getVideo': z.strictObject({
		video_id: segment.describe(
			"The video's ID, as Create a video returned it.",
		),
		app_id: segment.describe('App ID.'),
	}),
	'media.generateSpeech': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			dry_run: z
				.boolean()
				.optional()
				.describe(
					'`true` returns a credit estimate without generating or charging; omit or `false` to generate',
				),
			model: z
				.string()
				.max(100)
				.nullable()
				.optional()
				.describe(
					'model alias or vendor ID; omitted or `"automatic"` selects a fixed default, not a model chosen to satisfy requested controls',
				),
			input: z
				.string()
				.max(10000)
				.describe('required; the spoken text, not `text` or `prompt`'),
			voice: z
				.string()
				.max(100)
				.nullable()
				.optional()
				.describe(
					"model-specific, case-sensitive name; omitted uses the model's default",
				),
			response_format: z
				.string()
				.max(20)
				.nullable()
				.optional()
				.describe(
					'audio encoding, not `"url"` or `"b64_json"`; omitted uses the model\'s default',
				),
			speed: z
				.number()
				.nullable()
				.optional()
				.describe('model-specific range; omit or use 1 for normal speed'),
			instructions: z
				.string()
				.max(4000)
				.nullable()
				.optional()
				.describe(
					'delivery and style guidance, supporting models only; keep it out of the spoken `input`',
				),
			language: z
				.string()
				.max(20)
				.nullable()
				.optional()
				.describe(
					'model-specific ISO-639 code; omit for automatic language handling',
				),
		}),
		idempotencyKey: z
			.string()
			.min(1)
			.max(128)
			.optional()
			.describe(
				'Your own text for this request. Send the same one when you retry, so it runs and is charged once.',
			),
	}),
	'media.generateMusic': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			dry_run: z
				.boolean()
				.optional()
				.describe(
					'`true` returns a credit estimate without generating or charging; omit or `false` to generate',
				),
			model: z
				.string()
				.max(100)
				.nullable()
				.optional()
				.describe(
					'model alias or vendor ID; prefer `"automatic"` (or omit it), which selects a fixed default',
				),
			prompt: z
				.string()
				.max(10000)
				.describe(
					'required; style, mood and optional lyrics, with sections marked by tags such as `[Verse]` and `[Chorus]`. Never name a real artist or use copyrighted lyrics, which the provider refuses',
				),
			duration_seconds: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					"whole seconds within the model's range; omitted uses the default. An `approximate` model treats it as a target and may run longer",
				),
			instrumental: z
				.boolean()
				.optional()
				.describe(
					'true asks for a track without vocals (a `best effort` model may still sing, so keep lyrics out of an instrumental prompt)',
				),
			response_format: z
				.string()
				.max(20)
				.nullable()
				.optional()
				.describe('only `"mp3"`'),
		}),
		idempotencyKey: z
			.string()
			.min(1)
			.max(128)
			.optional()
			.describe(
				'Your own text for this request. Send the same one when you retry, so it runs and is charged once.',
			),
	}),
	'comments.list': z.strictObject({
		app_id: segment.describe('App ID.'),
		include_resolved: z
			.boolean()
			.optional()
			.describe(
				'Set to `true` to include resolved threads. Defaults to `false`.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('Threads per page, 1 to 500. Defaults to 500.'),
		cursor: z
			.string()
			.optional()
			.describe(
				'`next_cursor` from the previous page. Send it on its own: it carries `include_resolved` and `limit`, so sending either beside it returns a `400`.',
			),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'comments.create': z.strictObject({
		app_id: segment.describe('App ID.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
		body: z.strictObject({
			content: z
				.string()
				.max(5000)
				.describe('Text of the comment, 1 to 5000 characters.'),
			page_path: z
				.string()
				.max(512)
				.optional()
				.describe(
					'Path of the app page the comment is about. Defaults to `/`.',
				),
			anchor: z
				.strictObject({
					source_location: z
						.string()
						.max(512)
						.nullable()
						.optional()
						.describe(
							"Position of the element's tag in the app's code, as `file:line:column`, exactly as the element's `data-source-location` attribute in the preview. The pin shows only on an element with this value. `null` for a thread with no pin.",
						),
					element_tag: z
						.string()
						.max(64)
						.nullable()
						.optional()
						.describe('HTML tag of the element, such as `button`.'),
					instance_index: z
						.number()
						.int()
						.min(0.0)
						.nullable()
						.optional()
						.describe(
							'Which of the elements sharing `source_location` the pin is on, counting from `0` in page order, for an element repeated in a list. `null` means the first.',
						),
					point: z
						.strictObject({
							x: z
								.number()
								.min(0.0)
								.max(1.0)
								.describe(
									"Horizontal position, as a fraction of the element's width.",
								),
							y: z
								.number()
								.min(0.0)
								.max(1.0)
								.describe(
									"Vertical position, as a fraction of the element's height.",
								),
						})
						.nullable()
						.optional()
						.describe(
							'Where on the element the pin sits. `null` puts it at the middle of the top edge.',
						),
					crop: z
						.strictObject({
							x: z.number().describe('Left edge, in page pixels.'),
							y: z
								.number()
								.describe('Top edge, in page pixels, scroll included.'),
							width: z.number().describe('Width, in pixels.'),
							height: z.number().describe('Height, in pixels.'),
						})
						.nullable()
						.optional()
						.describe(
							'Area of the page the screenshot shows, used to redraw the crop box in the builder.',
						),
					region: z
						.strictObject({
							x: z
								.number()
								.min(0.0)
								.max(1.0)
								.describe("Left edge, as a fraction of the preview's width."),
							y: z
								.number()
								.min(0.0)
								.max(1.0)
								.describe("Top edge, as a fraction of the preview's height."),
							width: z
								.number()
								.min(0.0)
								.max(1.0)
								.describe("Width, as a fraction of the preview's width."),
							height: z
								.number()
								.min(0.0)
								.max(1.0)
								.describe("Height, as a fraction of the preview's height."),
						})
						.nullable()
						.optional()
						.describe(
							'Area of the visible preview the screenshot shows when it was taken.',
						),
					viewport_size: z
						.strictObject({
							width: z
								.number()
								.int()
								.min(1.0)
								.describe('Width of the preview, in pixels.'),
							height: z
								.number()
								.int()
								.min(1.0)
								.describe('Height of the preview, in pixels.'),
						})
						.nullable()
						.optional()
						.describe('Size of the preview when the screenshot was taken.'),
				})
				.optional()
				.describe(
					"Where to pin the thread in the app's preview. Leave it out for a thread with no pin.",
				),
			screenshot_file_uri: z
				.string()
				.max(2000)
				.nullable()
				.optional()
				.describe(
					"`file_uri` of a screenshot uploaded to this app with Upload app file and `visibility` set to `private`. Starts with `mp/private/` followed by the app's ID.",
				),
			mentioned_emails: z
				.array(z.string())
				.max(50)
				.optional()
				.describe(
					'Emails of up to 50 people the comment mentions. Mentions send no notification.',
				),
		}),
		idempotencyKey: z
			.string()
			.min(1)
			.max(128)
			.optional()
			.describe(
				'Your own text for this request. Send the same one when you retry, so it runs and is charged once.',
			),
	}),
	'comments.reply': z.strictObject({
		app_id: segment.describe('App ID.'),
		thread_id: segment.describe(
			'ID of the comment thread, from `thread.id` in List comments called with the same `branch_id`.',
		),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
		body: z.strictObject({
			content: z
				.string()
				.max(5000)
				.describe('Text of the comment, 1 to 5000 characters.'),
			mentioned_emails: z
				.array(z.string())
				.max(50)
				.optional()
				.describe(
					'Emails of up to 50 people the comment mentions. Mentions send no notification.',
				),
		}),
		idempotencyKey: z
			.string()
			.min(1)
			.max(128)
			.optional()
			.describe(
				'Your own text for this request. Send the same one when you retry, so it runs and is charged once.',
			),
	}),
	'comments.resolve': z.strictObject({
		app_id: segment.describe('App ID.'),
		thread_id: segment.describe(
			'ID of the comment thread, from `thread.id` in List comments called with the same `branch_id`.',
		),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'comments.reopen': z.strictObject({
		app_id: segment.describe('App ID.'),
		thread_id: segment.describe(
			'ID of the comment thread, from `thread.id` in List comments called with the same `branch_id`.',
		),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'comments.update': z.strictObject({
		app_id: segment.describe('App ID.'),
		thread_id: segment.describe(
			'ID of the comment thread, from `thread.id` in List comments called with the same `branch_id`.',
		),
		message_id: segment.describe(
			'ID of a comment in the thread: `comment.id` for the first comment or a `replies[].id`, from List comments.',
		),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
		body: z.strictObject({
			content: z
				.string()
				.max(5000)
				.describe('Text of the comment, 1 to 5000 characters.'),
			mentioned_emails: z
				.array(z.string())
				.max(50)
				.optional()
				.describe(
					'Emails of up to 50 people the comment mentions. Mentions send no notification.',
				),
		}),
	}),
	'comments.removeReply': z.strictObject({
		app_id: segment.describe('App ID.'),
		thread_id: segment.describe(
			'ID of the comment thread, from `thread.id` in List comments called with the same `branch_id`.',
		),
		message_id: segment.describe(
			'ID of a comment in the thread: `comment.id` for the first comment or a `replies[].id`, from List comments.',
		),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'comments.removeThread': z.strictObject({
		app_id: segment.describe('App ID.'),
		thread_id: segment.describe(
			'ID of the comment thread, from `thread.id` in List comments called with the same `branch_id`.',
		),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'github.getConnection': z.strictObject({
		app_id: segment.describe('App ID.'),
	}),
	'github.listOrganizations': z.strictObject({
		app_id: segment.describe('App ID.'),
	}),
	'github.connect': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			org_name: z
				.string()
				.describe(
					'GitHub username or organization to create the repository under, as returned in `login` by List GitHub organizations.',
				),
			repo_name: z
				.string()
				.describe(
					'Name for the new repository. 1 to 100 characters made of letters, digits, hyphens, underscores or periods, starting and ending with a letter or digit, and it must not already exist on the account.',
				),
			installation_id: identifier
				.nullable()
				.optional()
				.describe(
					'ID of the Base44 GitHub App installation on that account, as returned in `installation_id` by List GitHub organizations. Provide either this or `workspace_installation_id`.',
				),
			workspace_installation_id: identifier
				.nullable()
				.optional()
				.describe(
					"ID of a GitHub installation connected to the app's workspace, as `id` in List workspace GitHub installations. Provide either this or `installation_id`.",
				),
			description: z
				.string()
				.nullable()
				.optional()
				.describe(
					"Description for the new repository. Defaults to the app's name.",
				),
		}),
	}),
	'github.disconnect': z.strictObject({ app_id: segment.describe('App ID.') }),
	'github.pull': z.strictObject({
		app_id: segment.describe('App ID.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'github.push': z.strictObject({ app_id: segment.describe('App ID.') }),
	'github.resolveConflicts': z.strictObject({
		app_id: segment.describe('App ID.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'github.setAutoSync': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			enabled: z
				.boolean()
				.describe(
					'Whether to turn automatic sync on or off. Send `true` to turn it on and `false` to turn it off.',
				),
		}),
	}),
	'connectors.list': z.strictObject({ app_id: segment.describe('App ID.') }),
	'connectors.getStatus': z.strictObject({
		app_id: segment.describe('App ID.'),
		integration_type: z
			.union([
				z.enum([
					'googlecalendar',
					'google_classroom',
					'googledrive',
					'gmail',
					'googlesheets',
					'googledocs',
					'googleslides',
					'googlebigquery',
					'googlemeet',
					'googletasks',
					'googleads',
					'google_analytics',
					'google_search_console',
					'slack',
					'notion',
					'salesforce',
					'hubspot',
					'linkedin',
					'tiktok',
					'instagram',
					'discord',
					'slackbot',
					'wix',
					'github',
					'gitlab',
					'bamboohr',
					'dropbox',
					'clickup',
					'wrike',
					'box',
					'outlook',
					'linear',
					'airtable',
					'microsoft_teams',
					'share_point',
					'one_drive',
					'typeform',
					'splitwise',
					'hugging_face',
					'calendly',
					'contentful',
					'supabase',
					'snowflake',
					'databricks',
					'quickbooks',
					'square',
				]),
				z.string().max(80),
			])
			.describe('Connector the authorization is for.'),
		connection_id: identifier.describe(
			'`connection_id` returned by Start connector connection.',
		),
	}),
	'connectors.getFields': z.strictObject({
		integration_type: segment.describe(
			'ID of the connector, from `integration_type` in List connectors.',
		),
		app_id: segment.describe('App ID.'),
	}),
	'connectors.start': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			integration_type: z
				.union([
					z.enum([
						'googlecalendar',
						'google_classroom',
						'googledrive',
						'gmail',
						'googlesheets',
						'googledocs',
						'googleslides',
						'googlebigquery',
						'googlemeet',
						'googletasks',
						'googleads',
						'google_analytics',
						'google_search_console',
						'slack',
						'notion',
						'salesforce',
						'hubspot',
						'linkedin',
						'tiktok',
						'instagram',
						'discord',
						'slackbot',
						'wix',
						'github',
						'gitlab',
						'bamboohr',
						'dropbox',
						'clickup',
						'wrike',
						'box',
						'outlook',
						'linear',
						'airtable',
						'microsoft_teams',
						'share_point',
						'one_drive',
						'typeform',
						'splitwise',
						'hugging_face',
						'calendly',
						'contentful',
						'supabase',
						'snowflake',
						'databricks',
						'quickbooks',
						'square',
					]),
					z.string().max(80),
				])
				.nullable()
				.optional()
				.describe(
					"Connector to connect through Base44's OAuth app, from `integration_type` in List connectors. Send this or `connector_id`, not both.",
				),
			scopes: z
				.array(z.string())
				.nullable()
				.optional()
				.describe(
					"OAuth scopes to ask the provider for. Scopes the app's current connection already has are kept unless `force_reconnect` is `true`. Defaults to an empty list, which asks for the connector's default scopes.",
				),
			add_account: z
				.boolean()
				.optional()
				.describe(
					"Connect another shared OAuth account without replacing this app's default account.",
				),
			force_reconnect: z
				.boolean()
				.optional()
				.describe(
					'Whether to start a new authorization even when the app already has a working connection that covers the scopes. Send `true` to switch to another account. Defaults to `false`.',
				),
			connection_config: z
				.record(z.string(), z.string())
				.nullable()
				.optional()
				.describe(
					'Values the connector needs before authorization, keyed by the `name` of each field from Get connector connection fields. Leave it out for connectors that have no fields.',
				),
			connector_id: identifier
				.nullable()
				.optional()
				.describe(
					"ID of a workspace connector that uses the workspace's own OAuth app, set up in the workspace settings. Send this or `integration_type`, not both.",
				),
			notify_chat_on_success: z
				.boolean()
				.optional()
				.describe(
					"Whether a successful connection adds a message to the app's AI chat so the AI picks up wiring the connector into the app. Applies only with `integration_type`. Defaults to `false`.",
				),
			api_consent_connection_id: identifier
				.nullable()
				.optional()
				.describe(
					'ID of your own connection that is connected for agent tools only, to allow API access on in place instead of creating a second connection. It names the account, so `force_reconnect` is ignored when it is sent. Send it with `integration_type`.',
				),
			purpose: z
				.enum(['agent_tools', 'app_code'])
				.nullable()
				.optional()
				.describe(
					"What the connection is for, when the caller knows better than the kind of app it connects for: `agent_tools` so an AI agent can use the account in a conversation, or `app_code` so the app's code can call the provider. For a connector that asks for the two separately, it decides which authorization the user is asked for. Leave it out to let the kind of app decide.",
				),
			purpose_source: z
				.enum(['tool', 'turn'])
				.nullable()
				.optional()
				.describe(
					"Who decided `purpose`, for reporting only: `tool` when the AI chose it by the tool it called, `turn` when the conversation's kind did. It changes nothing about the authorization. Send it as it was given with `purpose`, or leave it out.",
				),
		}),
	}),
	'connectors.disconnect': z.strictObject({
		integration_type: segment.describe(
			'ID of the connector, from `integration_type` in List connectors.',
		),
		app_id: segment.describe('App ID.'),
		connection_id: identifier
			.optional()
			.describe(
				'Detach only this shared account. Omit to disconnect the default.',
			),
	}),
	'payments.getStripeStatus': z.strictObject({
		app_id: segment.describe('App ID.'),
		check_transactions: z
			.boolean()
			.optional()
			.describe(
				'Whether to look for any checkout session in sandbox mode. Defaults to `false`.',
			),
	}),
	'payments.installStripe': z.strictObject({
		app_id: segment.describe('App ID.'),
	}),
	'payments.removeStripe': z.strictObject({
		app_id: segment.describe('App ID.'),
	}),
	'payments.listProducts': z.strictObject({
		app_id: segment.describe('App ID.'),
		active: z
			.boolean()
			.optional()
			.describe(
				'Filter by active status. Omit to include both active and inactive records.',
			),
		limit: z
			.number()
			.int()
			.max(100)
			.optional()
			.describe(
				'Maximum number of products in this batch. Use 1 through 100. Defaults to 100. There is no cursor for another batch.',
			),
	}),
	'payments.getProduct': z.strictObject({
		product_id: segment.describe(
			'Stripe product ID in the configured account.',
		),
		app_id: segment.describe('App ID.'),
	}),
	'payments.createProduct': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			name: z.string().describe('Product name.'),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('Product description. Defaults to `null`.'),
			metadata: z
				.record(z.string(), z.json())
				.nullable()
				.optional()
				.describe(
					"Metadata to store, as string key-value pairs. Stripe's metadata rules limit it to 50 keys, 40 characters per key, and 500 characters per value. Defaults to `null`.",
				),
		}),
	}),
	'payments.updateProduct': z.strictObject({
		product_id: segment.describe(
			'Stripe product ID in the configured account.',
		),
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			name: z
				.string()
				.nullable()
				.optional()
				.describe(
					'New product name. Leave it out to keep the current value. Sending `null` has the same effect. Defaults to `null`.',
				),
			description: z
				.string()
				.nullable()
				.optional()
				.describe(
					'New product description. Leave it out to keep the current value. Sending `null` has the same effect. Defaults to `null`.',
				),
			metadata: z
				.record(z.string(), z.json())
				.nullable()
				.optional()
				.describe(
					"Metadata to store, as string key-value pairs. Stripe's metadata rules limit it to 50 keys, 40 characters per key, and 500 characters per value. Defaults to `null`. Leave it out to keep the current value. Sending `null` has the same effect.",
				),
			active: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'Whether the product is active. Leave it out to keep the current value. Sending `null` has the same effect. Defaults to `null`.',
				),
		}),
	}),
	'payments.listPrices': z.strictObject({
		app_id: segment.describe('App ID.'),
		product_id: identifier
			.optional()
			.describe(
				'Stripe product ID to filter by. Defaults to no product filter.',
			),
		active: z
			.boolean()
			.optional()
			.describe(
				'Filter by active status. Stripe defaults to active-only prices when this is omitted. Pass `false` to list inactive prices instead.',
			),
		limit: z
			.number()
			.int()
			.max(100)
			.optional()
			.describe(
				'Maximum number of prices in this batch. Use 1 through 100. Defaults to 100. There is no cursor for another batch.',
			),
	}),
	'payments.createPrice': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			product_id: identifier.describe('Stripe product ID to price.'),
			unit_amount: z
				.number()
				.int()
				.describe(
					"Amount in the currency's smallest unit. For USD, `2500` represents $25.00.",
				),
			currency: z
				.string()
				.optional()
				.describe(
					'Three-letter ISO 4217 currency code. Converted to lowercase before sending to Stripe. Defaults to `usd`.',
				),
			recurring_interval: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Billing interval. Use `day`, `week`, `month`, or `year`. Omit it or send `null` for a one-time price. Defaults to `null`.',
				),
			recurring_interval_count: z
				.number()
				.int()
				.optional()
				.describe(
					'Number of billing intervals between charges. Used only when a recurring interval is supplied. Defaults to 1.',
				),
			metadata: z
				.record(z.string(), z.json())
				.nullable()
				.optional()
				.describe(
					"Metadata to store, as string key-value pairs. Stripe's metadata rules limit it to 50 keys, 40 characters per key, and 500 characters per value. Defaults to `null`.",
				),
		}),
	}),
	'payments.updatePrice': z.strictObject({
		price_id: segment.describe('Stripe price ID in the configured account.'),
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			active: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'Whether the price is active. Leave it out to keep the current value. Sending `null` has the same effect. Defaults to `null`.',
				),
			metadata: z
				.record(z.string(), z.json())
				.nullable()
				.optional()
				.describe(
					"Metadata to store, as string key-value pairs. Stripe's metadata rules limit it to 50 keys, 40 characters per key, and 500 characters per value. Defaults to `null`. Leave it out to keep the current value. Sending `null` has the same effect.",
				),
			nickname: z
				.string()
				.nullable()
				.optional()
				.describe(
					'New internal price label. Leave it out to keep the current value. Sending `null` has the same effect. Defaults to `null`.',
				),
		}),
	}),
	'payments.getAnalytics': z.strictObject({
		app_id: segment.describe('App ID.'),
		start_date: z
			.string()
			.optional()
			.describe(
				'First moment of the window, as an ISO 8601 timestamp. Send it together with `end_date`, because sending only one falls back to `period` and ignores the one you sent.',
			),
		end_date: z
			.string()
			.optional()
			.describe(
				'Last moment of the window, as an ISO 8601 timestamp. Send it together with `start_date`.',
			),
		period: z
			.enum(['7d', '30d', '90d'])
			.optional()
			.describe(
				'Window to use when you send no dates, counted back over whole UTC days including today. Either `7d`, `30d` or `90d`.',
			),
		currencies: z
			.string()
			.optional()
			.describe(
				'Narrow the totals to these currencies, as a comma-separated list of three-letter ISO 4217 codes. Case does not matter. For example, `usd,eur` reports only those two. Take the values from `available_currencies`.',
			),
		mode: z
			.enum(['live', 'test'])
			.optional()
			.describe(
				'Which payments to list. Either `live` for real payments or `test` for test payments. Defaults to one mode per provider, as the endpoint description explains.',
			),
	}),
	'payments.listTopCustomers': z.strictObject({
		app_id: segment.describe('App ID.'),
		start_date: z
			.string()
			.optional()
			.describe(
				'Start of the window as an ISO 8601 timestamp. Send with end_date. Defaults to the period window.',
			),
		end_date: z
			.string()
			.optional()
			.describe(
				'End of the window as an ISO 8601 timestamp. Send with start_date. Defaults to now when using period.',
			),
		period: z
			.enum(['7d', '30d', '90d'])
			.optional()
			.describe(
				'Fallback window. Either `7d`, `30d`, or `90d`. Defaults to `30d`. Used unless both dates are supplied.',
			),
		order_by: z
			.enum(['amount', 'transactions'])
			.optional()
			.describe(
				'Ranking metric. Either `amount` or `transactions`. Defaults to `amount`. Highest values come first.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(10)
			.optional()
			.describe(
				'Maximum customers to return, from 1 through 10. Defaults to 5.',
			),
		currencies: z
			.string()
			.optional()
			.describe(
				'Comma-separated currency codes, for example `usd,eur`. Defaults to no currency filter. Use one currency when comparing amounts.',
			),
	}),
	'payments.listTransactions': z.strictObject({
		app_id: segment.describe('App ID.'),
		start_date: z
			.string()
			.optional()
			.describe(
				'Start of the window as an ISO 8601 timestamp. Send it with `end_date`, because a date sent on its own is ignored.',
			),
		end_date: z
			.string()
			.optional()
			.describe(
				'End of the window as an ISO 8601 timestamp. Send it with `start_date`.',
			),
		period: z
			.enum(['7d', '30d', '90d'])
			.optional()
			.describe(
				"Window to use when you don't send both dates, counted back over whole UTC days including today. Either `7d`, `30d`, or `90d`. Defaults to no window, which covers the app's whole history.",
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				"Number of rows to skip, which is the number you've already read. Defaults to 0.",
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Items per page. Max 100. Defaults to 50.'),
		currencies: z
			.string()
			.optional()
			.describe(
				'Comma-separated currency codes, for example `usd,eur`. Defaults to no currency filter.',
			),
		provider: z
			.enum(['stripe', 'wix'])
			.describe(
				"Payment provider whose transactions to use. Either `stripe` or `wix`. `stripe` covers payments taken through the app's Stripe integration, and `wix` covers payments taken through Wix Payments (Base44 Payments). The provider has to be connected to the app.",
			),
		mode: z
			.enum(['live', 'test'])
			.optional()
			.describe(
				'Which payments to list. Either `live` for real payments or `test` for test payments. Defaults to one mode per provider, as the endpoint description explains.',
			),
		include_details: z
			.boolean()
			.optional()
			.describe(
				'Set to `true` to add `payment_type`, `refunded_amount` and `items` to each payment on the page, read from the payment provider. The page then holds at most 25 transactions, whatever `limit` says. Defaults to `false`.',
			),
	}),
	'payments.getTransaction': z.strictObject({
		app_id: segment.describe('App ID.'),
		transaction_id: segment.describe(
			'ID of the transaction, taken from `transaction_id` on a row from List payment transactions.',
		),
		provider: z
			.enum(['stripe', 'wix'])
			.describe(
				"Payment provider whose transactions to use. Either `stripe` or `wix`. `stripe` covers payments taken through the app's Stripe integration, and `wix` covers payments taken through Wix Payments (Base44 Payments). The provider has to be connected to the app.",
			),
		timestamp: z
			.string()
			.optional()
			.describe(
				"The row's own `timestamp` from List payment transactions, which makes the lookup faster. Leave it out rather than guess, since a wrong value can make the transaction look like it isn't the app's.",
			),
		action: z
			.enum(['payment', 'refund'])
			.optional()
			.describe(
				"The row's own `action` from the transactions list. Either `payment` or `refund`. Send `refund` for a refund row so the payment it refunded is returned. Defaults to `payment`.",
			),
		mode: z
			.enum(['live', 'test'])
			.optional()
			.describe(
				'Which payments to list. Either `live` for real payments or `test` for test payments. Defaults to one mode per provider, as the endpoint description explains.',
			),
	}),
	'payments.exportTransactions': z.strictObject({
		app_id: segment.describe('App ID.'),
		start_date: z
			.string()
			.optional()
			.describe(
				'Start of the window as an ISO 8601 timestamp. Send it with `end_date`, because a date sent on its own is ignored.',
			),
		end_date: z
			.string()
			.optional()
			.describe(
				'End of the window as an ISO 8601 timestamp. Send it with `start_date`.',
			),
		period: z
			.enum(['7d', '30d', '90d'])
			.optional()
			.describe(
				"Window to use when you don't send both dates, counted back over whole UTC days including today. Either `7d`, `30d`, or `90d`. Defaults to no window, which covers the app's whole history.",
			),
		currencies: z
			.string()
			.optional()
			.describe(
				'Comma-separated currency codes, for example `usd,eur`. Defaults to no currency filter.',
			),
		provider: z
			.enum(['stripe', 'wix'])
			.describe(
				"Payment provider whose transactions to use. Either `stripe` or `wix`. `stripe` covers payments taken through the app's Stripe integration, and `wix` covers payments taken through Wix Payments (Base44 Payments). The provider has to be connected to the app.",
			),
		status: z
			.string()
			.optional()
			.describe(
				'Comma-separated statuses to include, from `succeeded`, `refunded`, and `failed`. For example, `succeeded,refunded` leaves out lost disputes. Defaults to every status.',
			),
		mode: z
			.enum(['live', 'test'])
			.optional()
			.describe(
				'Which payments to list. Either `live` for real payments or `test` for test payments. Defaults to one mode per provider, as the endpoint description explains.',
			),
	}),
	'payments.refund': z.strictObject({
		app_id: segment.describe('App ID.'),
		transaction_id: segment.describe(
			'ID of the transaction, taken from `transaction_id` on a row from List payment transactions.',
		),
		provider: z
			.enum(['stripe', 'wix'])
			.describe(
				"Payment provider whose transactions to use. Either `stripe` or `wix`. `stripe` covers payments taken through the app's Stripe integration, and `wix` covers payments taken through Wix Payments (Base44 Payments). The provider has to be connected to the app.",
			),
		timestamp: z
			.string()
			.optional()
			.describe(
				"The row's own `timestamp` from List payment transactions, which makes the lookup faster. Leave it out rather than guess, since a wrong value can make the transaction look like it isn't the app's.",
			),
		mode: z
			.enum(['live', 'test'])
			.optional()
			.describe(
				'Which payments to list. Either `live` for real payments or `test` for test payments. Defaults to one mode per provider, as the endpoint description explains.',
			),
		body: z.strictObject({
			amount: z
				.number()
				.int()
				.describe(
					"Amount to refund, in the smallest unit of the payment's own currency, so `1000` is $10.00 for a USD payment. Must be above `0`.",
				),
			note: z
				.string()
				.max(500)
				.nullable()
				.optional()
				.describe(
					'Private note stored with the refund, up to 500 characters. Defaults to `null`.',
				),
			idempotency_key: z
				.string()
				.max(100)
				.nullable()
				.optional()
				.describe(
					'Key you generate for this refund attempt, up to 100 characters. Keep it the same across retries of one attempt, and use a new one for each new refund. Required unless you send it in the `Idempotency-Key` header instead.',
				),
		}),
		idempotencyKey: z
			.string()
			.min(1)
			.max(128)
			.optional()
			.describe(
				'Your own text for this request. Send the same one when you retry, so it runs and is charged once.',
			),
	}),
	'payments.getWixStatus': z.strictObject({
		app_id: segment.describe('App ID.'),
	}),
	'payments.listWixPayouts': z.strictObject({
		app_id: segment.describe('App ID.'),
		cursor: z
			.string()
			.optional()
			.describe(
				'`next_cursor` from the previous page. Leave it out to get the first page.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Payouts per page, from 1 to 100. Defaults to 20. Send it only on the first page.',
			),
	}),
	'payments.getWixPayout': z.strictObject({
		payout_id: segment.describe(
			'ID of the payout, taken from `id` on a payout from List Wix Payments payouts.',
		),
		app_id: segment.describe('App ID.'),
		cursor: z
			.string()
			.optional()
			.describe(
				'`next_cursor` from the previous page of records. Leave it out to get the first page.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Balance records per page, from 1 to 100. Defaults to 50. Send it only on the first page.',
			),
	}),
	'payments.setWixTestMode': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			test_mode: z
				.boolean()
				.describe(
					'Whether to switch the checkout to test mode (`true`) or live (`false`).',
				),
		}),
	}),
	'agents.list': z.strictObject({
		app_id: segment.describe('App ID.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'How many agents to return, from 1 to 100. Ignored when you send `cursor`.',
			),
		cursor: z
			.string()
			.optional()
			.describe(
				"The `next_cursor` from the previous page. It keeps that page's `limit`, and expires after 24 hours.",
			),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'agents.get': z.strictObject({
		name: segment.describe('Name of the agent.'),
		app_id: segment.describe('App ID.'),
		branch_id: z
			.string()
			.optional()
			.describe('Branch to use. Leave it out for main.'),
	}),
	'agents.create': z.strictObject({
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			description: z
				.string()
				.describe(
					"This is the system prompt that defines the agent's behavior",
				),
			instructions: z
				.string()
				.describe('Specific guidelines and rules the agent should follow'),
			tool_configs: z
				.array(
					z.union([
						z.strictObject({
							entity_name: z
								.string()
								.describe('The name of the entity to operate on'),
							allowed_operations: z
								.array(z.enum(['create', 'update', 'delete', 'read']))
								.optional()
								.describe(
									"Operations the agent can run on the entity's records: create, read, update and delete",
								),
						}),
						z.strictObject({
							function_name: z
								.string()
								.describe(
									"Name of the app's backend function the agent can call",
								),
							description: z
								.string()
								.optional()
								.describe('The description of the function and when to use it'),
						}),
						z.strictObject({
							tool_name: z
								.string()
								.describe('Name the agent calls the tool by'),
							route_path: z
								.string()
								.describe(
									'App-relative server route path, e.g. /api/orders/summary',
								),
							method: z
								.enum(['get', 'post', 'put', 'patch', 'delete'])
								.optional()
								.describe('HTTP method the agent calls the route with'),
							description: z
								.string()
								.optional()
								.describe(
									'What the route does, when to use it, and the input it expects',
								),
						}),
					]),
				)
				.optional()
				.describe('Configure what tools and data this agent can access'),
			context_files: z
				.array(
					z.strictObject({
						asset_id: identifier.describe(
							'Asset library ID for this context file',
						),
						file_name: z
							.string()
							.describe('Display name of the selected asset'),
						file_url: z.string().describe('Storage URL for the selected asset'),
						file_type: z
							.string()
							.nullable()
							.optional()
							.describe('Lowercase file extension, without the leading dot'),
					}),
				)
				.max(10)
				.optional()
				.describe(
					'App library files available to this agent as readable context',
				),
			app_user_connector_configs: z
				.array(
					z.strictObject({
						connector_id: identifier.describe(
							'ID of a workspace connector the agent can offer app users to connect',
						),
						enabled: z
							.boolean()
							.optional()
							.describe(
								'Whether this agent is aware of this app-user connector',
							),
					}),
				)
				.optional()
				.describe(
					'App-user OAuth connectors this agent can mention to app users',
				),
			selected_skill_names: z
				.array(z.string())
				.optional()
				.describe('Names of app-level skills selected for this agent'),
			selected_workspace_skill_ids: z
				.array(z.string())
				.optional()
				.describe('Workspace skill IDs selected for this agent'),
			model: z
				.string()
				.optional()
				.describe(
					'Model to use. Options: automatic, gemini_3_8_flash, gpt_6_luna, claude-sonnet-5, claude_opus_5_5, gpt_6_sol, claude_fable_5_1, glm_5_2, gpt_6_3_astra',
				),
			whatsapp_greeting: z
				.string()
				.nullable()
				.optional()
				.describe('WhatsApp welcome message'),
			telegram_greeting: z
				.string()
				.nullable()
				.optional()
				.describe('Telegram welcome message'),
			line_greeting: z
				.string()
				.nullable()
				.optional()
				.describe('LINE welcome message'),
			memory_config: z
				.strictObject({
					enabled: z
						.boolean()
						.optional()
						.describe('Whether memory is enabled for this agent'),
					scope: z
						.enum(['global', 'user', 'both'])
						.optional()
						.describe('Whether memory is per-user, global, or both'),
					include_other_conversation_context: z
						.boolean()
						.optional()
						.describe(
							'Whether prompts may include memory, facts, and sessions from other conversations',
						),
					instructions: z
						.string()
						.nullable()
						.optional()
						.describe(
							'Optional instructions for when to save memories and what to include',
						),
				})
				.optional()
				.describe('Memory configuration for this agent'),
			voice_config: z
				.strictObject({
					voice_id: identifier
						.nullable()
						.optional()
						.describe('Voice ID to use for TTS. None means platform default.'),
				})
				.optional()
				.describe('Voice configuration for TTS'),
			definition_version: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'`1` for an agent in the newer format, which keeps its settings in `access`, `capabilities` and `channels` instead of `tool_configs`, `allow_anonymous_access` and the other older settings. Left out for an agent in the older format. Send it to create an agent in the newer format',
				),
			name: z.string().max(100).describe('Unique name for the agent'),
		}),
		idempotencyKey: z
			.string()
			.min(1)
			.max(128)
			.optional()
			.describe(
				'Your own text for this request. Send the same one when you retry, so it runs and is charged once.',
			),
	}),
	'agents.replace': z.strictObject({
		name: segment.describe('Name of the agent.'),
		app_id: segment.describe('App ID.'),
		body: z.strictObject({
			description: z
				.string()
				.nullable()
				.describe(
					"This is the system prompt that defines the agent's behavior",
				),
			instructions: z
				.string()
				.nullable()
				.describe('Specific guidelines and rules the agent should follow'),
			tool_configs: z
				.array(
					z.union([
						z.strictObject({
							entity_name: z
								.string()
								.describe('The name of the entity to operate on'),
							allowed_operations: z
								.array(z.enum(['create', 'update', 'delete', 'read']))
								.optional()
								.describe(
									"Operations the agent can run on the entity's records: create, read, update and delete",
								),
						}),
						z.strictObject({
							function_name: z
								.string()
								.describe(
									"Name of the app's backend function the agent can call",
								),
							description: z
								.string()
								.optional()
								.describe('The description of the function and when to use it'),
						}),
						z.strictObject({
							tool_name: z
								.string()
								.describe('Name the agent calls the tool by'),
							route_path: z
								.string()
								.describe(
									'App-relative server route path, e.g. /api/orders/summary',
								),
							method: z
								.enum(['get', 'post', 'put', 'patch', 'delete'])
								.optional()
								.describe('HTTP method the agent calls the route with'),
							description: z
								.string()
								.optional()
								.describe(
									'What the route does, when to use it, and the input it expects',
								),
						}),
					]),
				)
				.nullable()
				.optional()
				.describe('Configure what tools and data this agent can access'),
			context_files: z
				.array(
					z.strictObject({
						asset_id: identifier
							.nullable()
							.describe('Asset library ID for this context file'),
						file_name: z
							.string()
							.nullable()
							.describe('Display name of the selected asset'),
						file_url: z
							.string()
							.nullable()
							.describe('Storage URL for the selected asset'),
						file_type: z
							.string()
							.nullable()
							.optional()
							.describe('Lowercase file extension, without the leading dot'),
					}),
				)
				.max(10)
				.nullable()
				.optional()
				.describe(
					'App library files available to this agent as readable context',
				),
			app_user_connector_configs: z
				.array(
					z.strictObject({
						connector_id: identifier
							.nullable()
							.describe(
								'ID of a workspace connector the agent can offer app users to connect',
							),
						enabled: z
							.boolean()
							.nullable()
							.optional()
							.describe(
								'Whether this agent is aware of this app-user connector',
							),
					}),
				)
				.nullable()
				.optional()
				.describe(
					'App-user OAuth connectors this agent can mention to app users',
				),
			selected_skill_names: z
				.array(z.string())
				.nullable()
				.optional()
				.describe('Names of app-level skills selected for this agent'),
			selected_workspace_skill_ids: z
				.array(z.string())
				.nullable()
				.optional()
				.describe('Workspace skill IDs selected for this agent'),
			workspace_skill_attachments: z
				.record(z.string(), z.json())
				.nullable()
				.optional()
				.describe(
					'Agent Builder only. Maps workspace skill IDs to editors, signed_in or everyone. Grants that audience the published instructions and all files, including future updates, independently of the workspace default. Use an empty object to remove all grants. Republish the app for changes to reach its deployed agent.',
				),
			model: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Model to use. Options: automatic, gemini_3_8_flash, gpt_6_luna, claude-sonnet-5, claude_opus_5_5, gpt_6_sol, claude_fable_5_1, glm_5_2, gpt_6_3_astra',
				),
			whatsapp_greeting: z
				.string()
				.nullable()
				.optional()
				.describe('WhatsApp welcome message'),
			telegram_greeting: z
				.string()
				.nullable()
				.optional()
				.describe('Telegram welcome message'),
			line_greeting: z
				.string()
				.nullable()
				.optional()
				.describe('LINE welcome message'),
			memory_config: z
				.strictObject({
					enabled: z
						.boolean()
						.nullable()
						.optional()
						.describe('Whether memory is enabled for this agent'),
					scope: z
						.enum(['global', 'user', 'both'])
						.nullable()
						.optional()
						.describe('Whether memory is per-user, global, or both'),
					include_other_conversation_context: z
						.boolean()
						.nullable()
						.optional()
						.describe(
							'Whether prompts may include memory, facts, and sessions from other conversations',
						),
					instructions: z
						.string()
						.nullable()
						.optional()
						.describe(
							'Optional instructions for when to save memories and what to include',
						),
				})
				.nullable()
				.optional()
				.describe('Memory configuration for this agent'),
			voice_config: z
				.strictObject({
					voice_id: identifier
						.nullable()
						.optional()
						.describe('Voice ID to use for TTS. None means platform default.'),
				})
				.nullable()
				.optional()
				.describe('Voice configuration for TTS'),
			allow_anonymous_access: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'Allow unauthenticated visitors to chat with this agent (web + 1:1 channels)',
				),
			definition_version: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'`1` for an agent in the newer format, which keeps its settings in `access`, `capabilities` and `channels` instead of `tool_configs`, `allow_anonymous_access` and the other older settings. Left out for an agent in the older format. Send it to create an agent in the newer format',
				),
			access: z
				.strictObject({
					visitors: z
						.boolean()
						.nullable()
						.optional()
						.describe(
							"Whether visitors who aren't signed in may chat with the agent",
						),
					app_roles: z
						.array(z.string())
						.nullable()
						.optional()
						.describe(
							'App user roles that may chat with the agent. Null or empty lets every signed-in app user in',
						),
				})
				.nullable()
				.optional()
				.describe(
					"Newer format only: who of the app's own people may chat with the agent",
				),
			name: fromRead,
		}),
	}),
	'agents.remove': z.strictObject({
		name: segment.describe('Name of the agent.'),
		app_id: segment.describe('App ID.'),
	}),
	'agents.listConversations': z.strictObject({
		app_id: segment.describe('App ID.'),
		search: z
			.string()
			.optional()
			.describe(
				"Text to match, ignoring case, against the app user's email or full name, the agent's name, or a WhatsApp phone number. Only the first 200 characters are used.",
			),
		owner_filter: z
			.string()
			.optional()
			.describe(
				"Whose conversations to include. Either `all`, `mine` for only the ones you started as a user of the app, or `others` for everyone else's. Defaults to `all`.",
			),
		agent_filter: z
			.string()
			.optional()
			.describe(
				'Names of the agents to include, as a comma-separated list or a JSON array. For example, `support_agent,sales_agent`. Leave it out for every agent.',
			),
		time_filter: z
			.string()
			.optional()
			.describe(
				'Keep only conversations updated since midnight UTC (`today`), in the last 7 days (`7d`), or in the last 30 days (`30d`). Defaults to `all`.',
			),
		role_filter: z
			.string()
			.optional()
			.describe(
				'App roles to include, as a comma-separated list or a JSON array of `user`, `admin`, and `editor`. For example, `user,admin`. Anonymous visitors are left out when you set it. Defaults to `all`.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Single field to sort users by, prefixed with `-` for descending. Either `last_message_time`, `created_date`, `updated_date`, `agent_count`, `conversation_count`, `credit_count`, or `unified_credit_count`. For example, `-conversation_count` puts the most active users first. Defaults to `-last_message_time`, and any other field sorts by `last_message_time`.',
			),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'Items per page. Max 100. Defaults to 20, and `0` also means 20.',
			),
		skip: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of users to skip before the page starts. Defaults to 0.',
			),
	}),
	'agents.getConversation': z.strictObject({
		conversation_id: segment.describe(
			'ID of the conversation. Get this from List agent conversation users.',
		),
		app_id: segment.describe('App ID.'),
	}),
	'agents.getUsage': z.strictObject({ app_id: segment.describe('App ID.') }),
	'agents.listMemories': z.strictObject({
		name: segment.describe('Name of the agent.'),
		app_id: segment.describe('App ID.'),
	}),
	'superagents.create': z.strictObject({
		body: z.strictObject({
			name: z
				.string()
				.max(100)
				.describe(
					'Name of the agent. Leading and trailing spaces are removed.',
				),
			description: z
				.string()
				.max(2000)
				.nullable()
				.optional()
				.describe('Short description of what the agent is for.'),
			logo_url: z
				.string()
				.max(2000)
				.nullable()
				.optional()
				.describe("URL of the agent's logo image."),
		}),
		idempotencyKey: z
			.string()
			.min(1)
			.max(128)
			.optional()
			.describe(
				'Your own text for this request. Send the same one when you retry, so it runs and is charged once.',
			),
	}),
	'superagents.listConversations': z.strictObject({
		agent_id: segment.describe(
			"ID of the Superagent. It's the agent's app ID, shown in the agent's developer settings.",
		),
	}),
	'superagents.openConversation': z.strictObject({
		agent_id: segment.describe(
			"ID of the Superagent. It's the agent's app ID, shown in the agent's developer settings.",
		),
		body: z.strictObject({
			metadata: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Metadata to store on the conversation when this call creates it. Ignored when you already have a conversation with the agent.',
				),
		}),
	}),
	'superagents.getConversation': z.strictObject({
		conversation_id: segment.describe(
			'ID of the conversation to read. Get it from Create Superagent conversation or List Superagent conversations.',
		),
		agent_id: segment.describe(
			"ID of the Superagent. It's the agent's app ID, shown in the agent's developer settings.",
		),
	}),
	'superagents.send': z.strictObject({
		conversation_id: segment.describe(
			'ID of the conversation to send the message to. Get it from Create Superagent conversation or List Superagent conversations.',
		),
		agent_id: segment.describe(
			"ID of the Superagent. It's the agent's app ID, shown in the agent's developer settings.",
		),
		body: z.strictObject({
			content: z
				.string()
				.max(100000)
				.optional()
				.describe(
					'Text of your message to the agent. Required unless you send `file_urls`.',
				),
			file_urls: z
				.array(z.string())
				.nullable()
				.optional()
				.describe(
					'URLs of files to attach to the message, such as a spreadsheet for the agent to read.',
				),
		}),
	}),
	'superagents.listMemories': z.strictObject({
		agent_id: segment.describe(
			"ID of the Superagent. It's the agent's app ID, shown in the agent's developer settings.",
		),
	}),
	'superagents.removeMemory': z.strictObject({
		memory_id: segment.describe(
			'ID of the memory to delete. Get it from List Superagent memories.',
		),
		agent_id: segment.describe(
			"ID of the Superagent. It's the agent's app ID, shown in the agent's developer settings.",
		),
	}),
	'members.list': z.strictObject({
		workspace_id: identifier
			.optional()
			.describe(
				"ID of the workspace. With a personal access token, use the token's workspace, which is also the default. From a signed-in session it defaults to your active workspace. Get it from `organization_id` in Get app.",
			),
		body: z.strictObject({
			search: z
				.string()
				.max(256)
				.nullable()
				.optional()
				.describe(
					"Text to match, ignoring case, anywhere in a member's email, name, role, or status.",
				),
			search_terms: z
				.array(z.string().max(256))
				.max(200)
				.nullable()
				.optional()
				.describe(
					'More text to match the same way as `search`, up to 200 terms. A member matches when any term does.',
				),
			sort_by: z
				.enum(['member', 'credits', 'apps', 'agents', 'last_active', 'role'])
				.nullable()
				.optional()
				.describe(
					"Column to sort by: `member` (name, or email when there's no name), `credits` (`credits_used`), `apps` and `agents` (owned plus shared), `last_active`, or `role` (owner, admin, editor, viewer, guest). Needs `sort_dir`.",
				),
			sort_dir: z
				.enum(['asc', 'desc'])
				.nullable()
				.optional()
				.describe('Sort direction. Needs `sort_by`.'),
			roles: z
				.array(z.string())
				.max(20)
				.nullable()
				.optional()
				.describe(
					'Only members with one of these roles: `owner`, `admin`, `editor`, `viewer`, or `guest`.',
				),
			invite_statuses: z
				.array(z.enum(['joined', 'pending', 'expired']))
				.max(3)
				.nullable()
				.optional()
				.describe(
					'Only people in one of these states: `joined`, `pending` (invited and not yet joined), or `expired` (the invitation lapsed).',
				),
			credit_limit_set: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'`true` for only members with their own credit limit, `false` for only members without one. A member on the workspace default counts as not having their own.',
				),
			apps_owned: z
				.strictObject({
					gte: z
						.number()
						.nullable()
						.optional()
						.describe('Lowest count to include.'),
					lte: z
						.number()
						.nullable()
						.optional()
						.describe('Highest count to include.'),
				})
				.nullable()
				.optional()
				.describe(
					'Only members whose `apps_owned` plus `apps_shared` is in this range.',
				),
			agents_owned: z
				.strictObject({
					gte: z
						.number()
						.nullable()
						.optional()
						.describe('Lowest count to include.'),
					lte: z
						.number()
						.nullable()
						.optional()
						.describe('Highest count to include.'),
				})
				.nullable()
				.optional()
				.describe(
					'Only members whose `agents_owned` plus `agents_shared` is in this range.',
				),
			last_active: z
				.strictObject({
					gte: z
						.string()
						.nullable()
						.optional()
						.describe('Earliest time to include, in ISO 8601.'),
					lte: z
						.string()
						.nullable()
						.optional()
						.describe('Latest time to include, in ISO 8601.'),
				})
				.nullable()
				.optional()
				.describe(
					"Only members whose `last_active` is in this range. Members who never used credits don't match.",
				),
			cursor: z
				.string()
				.max(256)
				.nullable()
				.optional()
				.describe(
					'`next_cursor` from the previous page. Leave it out for the first page.',
				),
			page_size: z
				.number()
				.int()
				.min(1.0)
				.max(100.0)
				.optional()
				.describe('How many people to return, 1 to 100. Defaults to 50.'),
		}),
	}),
	'members.setRole': z.strictObject({
		email: segment.describe(
			'Email of the member whose role to change, exactly as `email` in List workspace members returns it. Matching is exact, including case.',
		),
		workspace_id: identifier.describe(
			'Workspace ID. apps.get returns it as organization_id.',
		),
		body: z.strictObject({
			role: z
				.enum(['admin', 'editor', 'viewer'])
				.describe(
					"The member's new role. `admin` needs the Business plan or higher.",
				),
		}),
	}),
	'members.setCreditLimit': z.strictObject({
		email: segment.describe(
			'Email of the member whose limit to set, exactly as `email` in List workspace members returns it. Matching is exact, including case.',
		),
		workspace_id: identifier.describe(
			'Workspace ID. apps.get returns it as organization_id.',
		),
		body: z.strictObject({
			credit_limit: z
				.number()
				.int()
				.min(1.0)
				.nullable()
				.optional()
				.describe(
					'Most credits the member can use in the workspace each month, at least 1. `null`, or leaving it out, removes their own limit, so the workspace default applies.',
				),
		}),
	}),
	'members.setDefaultCreditLimit': z.strictObject({
		workspace_id: identifier.describe(
			'Workspace ID. apps.get returns it as organization_id.',
		),
		body: z.strictObject({
			default_credit_limit: z
				.number()
				.int()
				.min(1.0)
				.nullable()
				.optional()
				.describe(
					'Most credits each member without their own limit can use in the workspace each month, at least 1. `null`, or leaving it out, removes the default.',
				),
		}),
	}),
	'members.remove': z.strictObject({
		email: segment.describe(
			'Email of the member to remove, exactly as `email` in List workspace members returns it. Matching is exact, including case.',
		),
		workspace_id: identifier.describe(
			'Workspace ID. apps.get returns it as organization_id.',
		),
	}),
	'members.invite': z.strictObject({
		workspace_id: identifier.describe(
			'Workspace ID. apps.get returns it as organization_id.',
		),
		body: z.strictObject({
			approve_external_recipient: z
				.boolean()
				.optional()
				.describe(
					'Explicit school owner/admin approval for this recipient outside verified FERPA school domains.',
				),
			email: z.string().max(254).describe('Email of the person to invite.'),
			role: z
				.enum(['admin', 'editor', 'viewer'])
				.optional()
				.describe(
					'Role the invitee gets when they accept. Defaults to `viewer`. `admin` needs the Business plan or higher.',
				),
			group_id: identifier
				.nullable()
				.optional()
				.describe(
					'ID of a custom group to add the invitee to when they accept. Get it from List workspace groups. Needs a plan that includes groups.',
				),
		}),
	}),
	'members.resendInvitation': z.strictObject({
		workspace_id: identifier.describe(
			'Workspace ID. apps.get returns it as organization_id.',
		),
		body: z.strictObject({
			email: z
				.string()
				.max(254)
				.describe('Email the pending invitation was sent to.'),
		}),
	}),
	'groups.list': z.strictObject({
		workspace_id: identifier.describe(
			'Workspace ID. apps.get returns it as organization_id.',
		),
	}),
	'groups.create': z.strictObject({
		workspace_id: identifier.describe(
			'Workspace ID. apps.get returns it as organization_id.',
		),
		body: z.strictObject({
			name: z
				.string()
				.max(100)
				.describe(
					"Name of the group, up to 100 characters. Must be unique among the workspace's custom groups, ignoring case.",
				),
			description: z
				.string()
				.max(500)
				.nullable()
				.optional()
				.describe(
					"Short description of the group's purpose, up to 500 characters.",
				),
			role: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Role every member gets: `admin`, `editor`, `viewer`, or `no_access` to block members who get their role only from this group. Leave it out, or send `null`, for a group that grants no role.',
				),
			member_emails: z
				.array(z.string())
				.max(200)
				.optional()
				.describe('Emails of active workspace members to add, up to 200.'),
		}),
	}),
	'groups.update': z.strictObject({
		group_id: segment.describe(
			'ID of the group to update. Get it from `id` in List workspace groups.',
		),
		workspace_id: identifier.describe(
			'Workspace ID. apps.get returns it as organization_id.',
		),
		body: z.strictObject({
			name: z
				.string()
				.max(100)
				.nullable()
				.optional()
				.describe(
					"New name, up to 100 characters. An identity-provider group's name can't change.",
				),
			description: z
				.string()
				.max(500)
				.nullable()
				.optional()
				.describe(
					'New description, up to 500 characters. An empty string clears it.',
				),
			role: z
				.string()
				.nullable()
				.optional()
				.describe(
					'New role: `admin`, `editor`, `viewer`, or `no_access`. Send `null` to clear it so the group grants no role, or leave it out to keep it.',
				),
		}),
	}),
	'groups.remove': z.strictObject({
		group_id: segment.describe(
			'ID of the group to delete. Get it from `id` in List workspace groups.',
		),
		workspace_id: identifier.describe(
			'Workspace ID. apps.get returns it as organization_id.',
		),
	}),
	'groups.listMembers': z.strictObject({
		group_id: segment.describe(
			'ID of the group whose members to list. Get it from `id` in List workspace groups.',
		),
		workspace_id: identifier.describe(
			'Workspace ID. apps.get returns it as organization_id.',
		),
		search: z
			.string()
			.max(254)
			.optional()
			.describe(
				'Only return members whose email or name contains this text, ignoring case. Up to 254 characters.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of members to skip. Defaults to 0.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Number of members to return, from 1 to 200. Defaults to 50.'),
	}),
	'groups.addMembers': z.strictObject({
		group_id: segment.describe(
			'ID of the group to add members to. Get it from `id` in List workspace groups.',
		),
		workspace_id: identifier.describe(
			'Workspace ID. apps.get returns it as organization_id.',
		),
		body: z.strictObject({
			emails: z
				.array(z.string())
				.min(1)
				.max(200)
				.describe('Emails of the members, 1 to 200.'),
		}),
	}),
	'groups.removeMembers': z.strictObject({
		group_id: segment.describe(
			'ID of the group to remove members from. Get it from `id` in List workspace groups.',
		),
		workspace_id: identifier.describe(
			'Workspace ID. apps.get returns it as organization_id.',
		),
		body: z.strictObject({
			emails: z
				.array(z.string())
				.min(1)
				.max(200)
				.describe('Emails of the members, 1 to 200.'),
		}),
	}),
	'skills.list': z.strictObject({}),
	'skills.get': z.strictObject({
		skill_id: segment.describe(
			'ID of the skill to get. Get it from `id` in List workspace skills.',
		),
	}),
	'skills.create': z.strictObject({
		body: z.strictObject({
			name: z
				.string()
				.max(64)
				.describe(
					'Name of the skill, up to 64 characters: lowercase letters and digits in words joined by single hyphens, such as `code-review`. Unique within the workspace.',
				),
			description: z
				.string()
				.max(1024)
				.describe(
					'When the skill applies, up to 1024 characters. The AI reads it to decide when to load the skill, so say what the skill is for.',
				),
			body: z
				.string()
				.max(50000)
				.describe(
					'The instructions the AI follows once it loads the skill, up to 50000 characters.',
				),
		}),
	}),
	'skills.update': z.strictObject({
		skill_id: segment.describe(
			'ID of the skill to update. Get it from `id` in List workspace skills.',
		),
		body: z.strictObject({
			name: z
				.string()
				.max(64)
				.nullable()
				.optional()
				.describe(
					'New name. Name of the skill, up to 64 characters: lowercase letters and digits in words joined by single hyphens, such as `code-review`. Unique within the workspace.',
				),
			description: z
				.string()
				.max(1024)
				.nullable()
				.optional()
				.describe(
					'New description. When the skill applies, up to 1024 characters. The AI reads it to decide when to load the skill, so say what the skill is for.',
				),
			body: z
				.string()
				.max(50000)
				.nullable()
				.optional()
				.describe(
					'New instructions. The instructions the AI follows once it loads the skill, up to 50000 characters.',
				),
			enabled: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'`true` lets the AI builder use the skill, and `false` stops it.',
				),
		}),
	}),
	'skills.remove': z.strictObject({
		skill_id: segment.describe(
			'ID of the skill to delete. Get it from `id` in List workspace skills.',
		),
	}),
	'brands.list': z.strictObject({
		workspace_id: segment.describe(
			'Workspace ID. apps.get returns it as organization_id.',
		),
	}),
	'brands.get': z.strictObject({
		workspace_id: segment.describe(
			'Workspace ID. apps.get returns it as organization_id.',
		),
		brand_id: segment.describe(
			'ID of the brand to get. Get it from `id` in List workspace brands.',
		),
	}),
	'brands.replace': z.strictObject({
		workspace_id: segment.describe(
			'Workspace ID. apps.get returns it as organization_id.',
		),
		brand_id: segment.describe(
			'ID of the brand to update. Get it from `id` in List workspace brands.',
		),
		body: z.strictObject({
			kit: z
				.record(z.string(), z.json())
				.nullable()
				.describe(
					"The brand's identity. It needs a non-empty `title`, which becomes the brand's title, and a `description`. Brands Base44 generates also carry `tagLine`, `values`, `toneOfVoice`, `designGuidelines`, `componentStyle`, and a `logo` with its `url`: the primary logo, one of the brand's logos (see the design system's `logos`). Nothing else in it is checked.",
				),
			design_system: z
				.record(z.string(), z.json())
				.nullable()
				.optional()
				.describe(
					"The brand's design system: its `tokens`, such as `colors` and `fonts`, its component sections, and `logos`, the brand's logos as a list of `{name, url}`. The editor shows them with `kit.logo`, the primary, first: to add a logo, append it here and keep `kit.logo`. It's stored as you send it. When you include `tokens`, send it as an object. Defaults to an empty object.",
				),
			id: fromRead,
			title: fromRead,
			status: fromRead,
			generation_step: fromRead,
			failure_message: fromRead,
			preview: fromRead,
		}),
	}),
	'brands.remove': z.strictObject({
		workspace_id: segment.describe(
			'Workspace ID. apps.get returns it as organization_id.',
		),
		brand_id: segment.describe(
			'ID of the brand to delete. Get it from `id` in List workspace brands.',
		),
	}),
	'brands.setDefault': z.strictObject({
		workspace_id: segment.describe(
			'Workspace ID. apps.get returns it as organization_id.',
		),
		brand_id: segment.describe(
			'ID of the brand to make the default. Get it from `id` in List workspace brands.',
		),
	}),
	'billing.get': z.strictObject({
		include_all_provider_invoices: z
			.boolean()
			.optional()
			.describe(
				'`true` adds the invoices from every other billing provider the workspace has used, except drafts and voided invoices. Defaults to `false`.',
			),
	}),
	'billing.listPlans': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Plans per page, 1 to 100. Defaults to 100, which fits every plan.',
			),
		cursor: z
			.string()
			.optional()
			.describe('`next_cursor` from the previous page. Send it alone.'),
	}),
};
export const base44EndpointOutputSchemas = {
	'apps.list': z.array(
		z.object({
			folder_ids: z.array(z.string()).nullish(),
			id: replyId.nullish(),
			created_date: z.string().nullish(),
			updated_date: z.string().nullish(),
			created_by: z.string().nullable().nullish(),
			organization_id: replyId.nullable().nullish(),
			app_type: z.string().nullish(),
			name: z.string().nullish(),
			user_description: z.string().nullable().nullish(),
			logo_url: z.string().nullable().nullish(),
			social_image_url: z.string().nullable().nullish(),
			public_settings: z.string().nullish(),
			auth_config: z
				.object({
					mfa_policy: z.string().nullish(),
					enable_username_password: z.boolean().nullish(),
					enable_email_code_login: z.boolean().nullish(),
					enable_google_login: z.boolean().nullish(),
					enable_microsoft_login: z.boolean().nullish(),
					enable_facebook_login: z.boolean().nullish(),
					enable_apple_login: z.boolean().nullish(),
				})
				.nullish(),
			hide_entity_created_by: z.boolean().nullish(),
			imported_project_kind: z.string().nullable().nullish(),
			last_restore: z
				.object({
					hash: z.string().nullish(),
					restored_hash: z.string().nullish(),
				})
				.nullable()
				.nullish(),
			is_remixable: z.boolean().nullish(),
			main_branch_protected: z.boolean().nullish(),
			slug: z.string().nullable().nullish(),
			is_unpublished: z.boolean().nullish(),
			last_deployed_at: z.string().nullable().nullish(),
			last_deployed_restore: z
				.object({
					hash: z.string().nullish(),
					restored_hash: z.string().nullish(),
				})
				.nullable()
				.nullish(),
			screenshot_url: z.string().nullable().nullish(),
			preview_screenshot_url: z.string().nullable().nullish(),
			cover_url: z.string().nullable().nullish(),
			owner_id: replyId.nullable().nullish(),
			status: z
				.object({
					state: z.string().nullish(),
					details: z.string().nullable().nullish(),
					request_id: replyId.nullable().nullish(),
					last_updated_date: z.string().nullable().nullish(),
					error_source: z.string().nullable().nullish(),
					paywall_context: z
						.object({
							billing_organization_id: replyId.nullish(),
							user_id: replyId.nullish(),
							evaluated_at: z.string().nullish(),
						})
						.nullable()
						.nullish(),
				})
				.nullish(),
			dev_environment_enabled: z.boolean().nullish(),
		}),
	),
	'apps.get': z.object({
		id: identifier,
		created_date: z.string().nullish(),
		updated_date: z.string().nullish(),
		created_by: z.string().nullable().nullish(),
		organization_id: replyId.nullable().nullish(),
		app_type: z.string().nullish(),
		name: z.string().nullish(),
		user_description: z.string().nullable().nullish(),
		logo_url: z.string().nullable().nullish(),
		social_image_url: z.string().nullable().nullish(),
		public_settings: z.string().nullish(),
		auth_config: z
			.object({
				mfa_policy: z.string().nullish(),
				enable_username_password: z.boolean().nullish(),
				enable_email_code_login: z.boolean().nullish(),
				enable_google_login: z.boolean().nullish(),
				enable_microsoft_login: z.boolean().nullish(),
				enable_facebook_login: z.boolean().nullish(),
				enable_apple_login: z.boolean().nullish(),
			})
			.nullish(),
		hide_entity_created_by: z.boolean().nullish(),
		imported_project_kind: z.string().nullable().nullish(),
		last_restore: z
			.object({
				hash: z.string().nullish(),
				restored_hash: z.string().nullish(),
			})
			.nullable()
			.nullish(),
		is_remixable: z.boolean().nullish(),
		main_branch_protected: z.boolean().nullish(),
		slug: z.string().nullable().nullish(),
		is_unpublished: z.boolean().nullish(),
		last_deployed_at: z.string().nullable().nullish(),
		last_deployed_restore: z
			.object({
				hash: z.string().nullish(),
				restored_hash: z.string().nullish(),
			})
			.nullable()
			.nullish(),
		screenshot_url: z.string().nullable().nullish(),
		preview_screenshot_url: z.string().nullable().nullish(),
		cover_url: z.string().nullable().nullish(),
		owner_id: replyId.nullable().nullish(),
		status: z
			.object({
				state: z.string().nullish(),
				details: z.string().nullable().nullish(),
				request_id: replyId.nullable().nullish(),
				last_updated_date: z.string().nullable().nullish(),
				error_source: z.string().nullable().nullish(),
				paywall_context: z
					.object({
						billing_organization_id: replyId.nullish(),
						user_id: replyId.nullish(),
						evaluated_at: z.string().nullish(),
					})
					.nullable()
					.nullish(),
			})
			.nullish(),
		dev_environment_enabled: z.boolean().nullish(),
	}),
	'apps.create': z.object({
		id: identifier,
		created_date: z.string().nullish(),
		updated_date: z.string().nullish(),
		created_by: z.string().nullable().nullish(),
		organization_id: replyId.nullable().nullish(),
		app_type: z.string().nullish(),
		name: z.string().nullish(),
		user_description: z.string().nullable().nullish(),
		logo_url: z.string().nullable().nullish(),
		social_image_url: z.string().nullable().nullish(),
		public_settings: z.string().nullish(),
		auth_config: z
			.object({
				mfa_policy: z.string().nullish(),
				enable_username_password: z.boolean().nullish(),
				enable_email_code_login: z.boolean().nullish(),
				enable_google_login: z.boolean().nullish(),
				enable_microsoft_login: z.boolean().nullish(),
				enable_facebook_login: z.boolean().nullish(),
				enable_apple_login: z.boolean().nullish(),
			})
			.nullish(),
		hide_entity_created_by: z.boolean().nullish(),
		imported_project_kind: z.string().nullable().nullish(),
		last_restore: z
			.object({
				hash: z.string().nullish(),
				restored_hash: z.string().nullish(),
			})
			.nullable()
			.nullish(),
		is_remixable: z.boolean().nullish(),
		main_branch_protected: z.boolean().nullish(),
		slug: z.string().nullable().nullish(),
		is_unpublished: z.boolean().nullish(),
		last_deployed_at: z.string().nullable().nullish(),
		last_deployed_restore: z
			.object({
				hash: z.string().nullish(),
				restored_hash: z.string().nullish(),
			})
			.nullable()
			.nullish(),
		screenshot_url: z.string().nullable().nullish(),
		preview_screenshot_url: z.string().nullable().nullish(),
		cover_url: z.string().nullable().nullish(),
		owner_id: replyId.nullable().nullish(),
		status: z
			.object({
				state: z.string().nullish(),
				details: z.string().nullable().nullish(),
				request_id: replyId.nullable().nullish(),
				last_updated_date: z.string().nullable().nullish(),
				error_source: z.string().nullable().nullish(),
				paywall_context: z
					.object({
						billing_organization_id: replyId.nullish(),
						user_id: replyId.nullish(),
						evaluated_at: z.string().nullish(),
					})
					.nullable()
					.nullish(),
			})
			.nullish(),
		dev_environment_enabled: z.boolean().nullish(),
	}),
	'apps.build': z.object({
		id: identifier,
		created_date: z.string().nullish(),
		updated_date: z.string().nullish(),
		created_by: z.string().nullable().nullish(),
		organization_id: replyId.nullable().nullish(),
		app_type: z.string().nullish(),
		name: z.string().nullish(),
		user_description: z.string().nullable().nullish(),
		logo_url: z.string().nullable().nullish(),
		social_image_url: z.string().nullable().nullish(),
		public_settings: z.string().nullish(),
		auth_config: z
			.object({
				mfa_policy: z.string().nullish(),
				enable_username_password: z.boolean().nullish(),
				enable_email_code_login: z.boolean().nullish(),
				enable_google_login: z.boolean().nullish(),
				enable_microsoft_login: z.boolean().nullish(),
				enable_facebook_login: z.boolean().nullish(),
				enable_apple_login: z.boolean().nullish(),
			})
			.nullish(),
		hide_entity_created_by: z.boolean().nullish(),
		imported_project_kind: z.string().nullable().nullish(),
		last_restore: z
			.object({
				hash: z.string().nullish(),
				restored_hash: z.string().nullish(),
			})
			.nullable()
			.nullish(),
		is_remixable: z.boolean().nullish(),
		main_branch_protected: z.boolean().nullish(),
		slug: z.string().nullable().nullish(),
		is_unpublished: z.boolean().nullish(),
		last_deployed_at: z.string().nullable().nullish(),
		last_deployed_restore: z
			.object({
				hash: z.string().nullish(),
				restored_hash: z.string().nullish(),
			})
			.nullable()
			.nullish(),
		screenshot_url: z.string().nullable().nullish(),
		preview_screenshot_url: z.string().nullable().nullish(),
		cover_url: z.string().nullable().nullish(),
		owner_id: replyId.nullable().nullish(),
		status: z
			.object({
				state: z.string().nullish(),
				details: z.string().nullable().nullish(),
				request_id: replyId.nullable().nullish(),
				last_updated_date: z.string().nullable().nullish(),
				error_source: z.string().nullable().nullish(),
				paywall_context: z
					.object({
						billing_organization_id: replyId.nullish(),
						user_id: replyId.nullish(),
						evaluated_at: z.string().nullish(),
					})
					.nullable()
					.nullish(),
			})
			.nullish(),
		dev_environment_enabled: z.boolean().nullish(),
	}),
	'apps.update': z.object({
		id: identifier,
		created_date: z.string().nullish(),
		updated_date: z.string().nullish(),
		created_by: z.string().nullable().nullish(),
		organization_id: replyId.nullable().nullish(),
		app_type: z.string().nullish(),
		name: z.string().nullish(),
		user_description: z.string().nullable().nullish(),
		logo_url: z.string().nullable().nullish(),
		social_image_url: z.string().nullable().nullish(),
		public_settings: z.string().nullish(),
		auth_config: z
			.object({
				mfa_policy: z.string().nullish(),
				enable_username_password: z.boolean().nullish(),
				enable_email_code_login: z.boolean().nullish(),
				enable_google_login: z.boolean().nullish(),
				enable_microsoft_login: z.boolean().nullish(),
				enable_facebook_login: z.boolean().nullish(),
				enable_apple_login: z.boolean().nullish(),
			})
			.nullish(),
		hide_entity_created_by: z.boolean().nullish(),
		imported_project_kind: z.string().nullable().nullish(),
		last_restore: z
			.object({
				hash: z.string().nullish(),
				restored_hash: z.string().nullish(),
			})
			.nullable()
			.nullish(),
		is_remixable: z.boolean().nullish(),
		main_branch_protected: z.boolean().nullish(),
		slug: z.string().nullable().nullish(),
		is_unpublished: z.boolean().nullish(),
		last_deployed_at: z.string().nullable().nullish(),
		last_deployed_restore: z
			.object({
				hash: z.string().nullish(),
				restored_hash: z.string().nullish(),
			})
			.nullable()
			.nullish(),
		screenshot_url: z.string().nullable().nullish(),
		preview_screenshot_url: z.string().nullable().nullish(),
		cover_url: z.string().nullable().nullish(),
		owner_id: replyId.nullable().nullish(),
		status: z
			.object({
				state: z.string().nullish(),
				details: z.string().nullable().nullish(),
				request_id: replyId.nullable().nullish(),
				last_updated_date: z.string().nullable().nullish(),
				error_source: z.string().nullable().nullish(),
				paywall_context: z
					.object({
						billing_organization_id: replyId.nullish(),
						user_id: replyId.nullish(),
						evaluated_at: z.string().nullish(),
					})
					.nullable()
					.nullish(),
			})
			.nullish(),
		dev_environment_enabled: z.boolean().nullish(),
	}),
	'apps.updateAccess': z.object({
		id: identifier,
		created_date: z.string().nullish(),
		updated_date: z.string().nullish(),
		created_by: z.string().nullable().nullish(),
		organization_id: replyId.nullable().nullish(),
		app_type: z.string().nullish(),
		name: z.string().nullish(),
		user_description: z.string().nullable().nullish(),
		logo_url: z.string().nullable().nullish(),
		social_image_url: z.string().nullable().nullish(),
		public_settings: z.string().nullish(),
		auth_config: z
			.object({
				mfa_policy: z.string().nullish(),
				enable_username_password: z.boolean().nullish(),
				enable_email_code_login: z.boolean().nullish(),
				enable_google_login: z.boolean().nullish(),
				enable_microsoft_login: z.boolean().nullish(),
				enable_facebook_login: z.boolean().nullish(),
				enable_apple_login: z.boolean().nullish(),
			})
			.nullish(),
		hide_entity_created_by: z.boolean().nullish(),
		imported_project_kind: z.string().nullable().nullish(),
		last_restore: z
			.object({
				hash: z.string().nullish(),
				restored_hash: z.string().nullish(),
			})
			.nullable()
			.nullish(),
		is_remixable: z.boolean().nullish(),
		main_branch_protected: z.boolean().nullish(),
		slug: z.string().nullable().nullish(),
		is_unpublished: z.boolean().nullish(),
		last_deployed_at: z.string().nullable().nullish(),
		last_deployed_restore: z
			.object({
				hash: z.string().nullish(),
				restored_hash: z.string().nullish(),
			})
			.nullable()
			.nullish(),
		screenshot_url: z.string().nullable().nullish(),
		preview_screenshot_url: z.string().nullable().nullish(),
		cover_url: z.string().nullable().nullish(),
		owner_id: replyId.nullable().nullish(),
		status: z
			.object({
				state: z.string().nullish(),
				details: z.string().nullable().nullish(),
				request_id: replyId.nullable().nullish(),
				last_updated_date: z.string().nullable().nullish(),
				error_source: z.string().nullable().nullish(),
				paywall_context: z
					.object({
						billing_organization_id: replyId.nullish(),
						user_id: replyId.nullish(),
						evaluated_at: z.string().nullish(),
					})
					.nullable()
					.nullish(),
			})
			.nullish(),
		dev_environment_enabled: z.boolean().nullish(),
	}),
	'apps.checkDelete': z.object({
		has_dependent_templates: z.boolean().nullish(),
		catalog_items: z
			.array(
				z.object({
					id: replyId.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
					type: z.string().nullish(),
				}),
			)
			.nullish(),
		has_connected_domains: z.boolean().nullish(),
		connected_domains: z
			.array(
				z.object({
					id: replyId.nullish(),
					domain: z.string().nullish(),
					disabled: z.boolean().nullish(),
				}),
			)
			.nullish(),
		app_users_count: z.union([z.number(), z.string()]).nullish(),
		active_google_ads_campaigns: z.array(z.string().nullable()).nullish(),
	}),
	'apps.remove': z.object({
		id: identifier,
		name: z.string().nullish(),
		is_deleted: z.boolean().nullish(),
		deleted_date: z.string().nullish(),
		deleted_resources: z.array(z.string().nullable()).nullish(),
	}),
	'apps.restore': z.object({
		app_id: replyId.nullish(),
		entities_undeleted: z.union([z.number(), z.string()]).nullish(),
		new_slug: z.string().nullable().nullish(),
		functions_redeployed: z.boolean().nullish(),
		reconnect_needed: z.array(z.string().nullable()).nullish(),
	}),
	'apps.remix': z.object({
		id: identifier,
		created_date: z.string().nullish(),
		updated_date: z.string().nullish(),
		created_by: z.string().nullable().nullish(),
		organization_id: replyId.nullable().nullish(),
		app_type: z.string().nullish(),
		name: z.string().nullish(),
		user_description: z.string().nullable().nullish(),
		logo_url: z.string().nullable().nullish(),
		social_image_url: z.string().nullable().nullish(),
		public_settings: z.string().nullish(),
		auth_config: z
			.object({
				mfa_policy: z.string().nullish(),
				enable_username_password: z.boolean().nullish(),
				enable_email_code_login: z.boolean().nullish(),
				enable_google_login: z.boolean().nullish(),
				enable_microsoft_login: z.boolean().nullish(),
				enable_facebook_login: z.boolean().nullish(),
				enable_apple_login: z.boolean().nullish(),
			})
			.nullish(),
		hide_entity_created_by: z.boolean().nullish(),
		imported_project_kind: z.string().nullable().nullish(),
		last_restore: z
			.object({
				hash: z.string().nullish(),
				restored_hash: z.string().nullish(),
			})
			.nullable()
			.nullish(),
		is_remixable: z.boolean().nullish(),
		main_branch_protected: z.boolean().nullish(),
		slug: z.string().nullable().nullish(),
		is_unpublished: z.boolean().nullish(),
		last_deployed_at: z.string().nullable().nullish(),
		last_deployed_restore: z
			.object({
				hash: z.string().nullish(),
				restored_hash: z.string().nullish(),
			})
			.nullable()
			.nullish(),
		screenshot_url: z.string().nullable().nullish(),
		preview_screenshot_url: z.string().nullable().nullish(),
		cover_url: z.string().nullable().nullish(),
		owner_id: replyId.nullable().nullish(),
		status: z
			.object({
				state: z.string().nullish(),
				details: z.string().nullable().nullish(),
				request_id: replyId.nullable().nullish(),
				last_updated_date: z.string().nullable().nullish(),
				error_source: z.string().nullable().nullish(),
				paywall_context: z
					.object({
						billing_organization_id: replyId.nullish(),
						user_id: replyId.nullish(),
						evaluated_at: z.string().nullish(),
					})
					.nullable()
					.nullish(),
			})
			.nullish(),
		dev_environment_enabled: z.boolean().nullish(),
	}),
	'apps.getRemixRequirements': z.object({
		name: z.string().nullish(),
		app_type: z.string().nullish(),
		user_description: z.string().nullable().nullish(),
		requires_backend_functions: z.boolean().nullish(),
		app_secret_names: z.array(z.string().nullable()).nullish(),
		shared_secrets: z.array(z.string().nullable()).nullish(),
		is_admin: z.boolean().nullish(),
		can_clone_secrets: z.boolean().nullish(),
	}),
	'apps.deploy': z.object({
		app_id: replyId.nullish(),
		checkpoint_id: replyId.nullable().nullish(),
		git_commit_hash: z.string().nullish(),
		deployed_at: z.string().nullish(),
		app_url: z.string().nullable().nullish(),
		share_url: z.string().nullable().nullish(),
		checkout_update: z
			.object({ status: z.string().nullish(), message: z.string().nullish() })
			.nullable()
			.nullish(),
	}),
	'apps.unpublish': z.object({
		id: identifier,
		name: z.string().nullish(),
		is_unpublished: z.boolean().nullish(),
		last_deployed_at: z.string().nullish(),
	}),
	'apps.requestDeploy': z.object({
		recipients_notified: z.union([z.number(), z.string()]).nullish(),
		deduped: z.boolean().nullish(),
	}),
	'apps.deployBuiltSite': z.object({
		deployed_at: z.string().nullish(),
		app_url: z.string().nullish(),
	}),
	'apps.getPreviewUrl': z.object({
		preview_url: z.string().nullish(),
		sandbox_info: z
			.object({
				cold_start: z.boolean().nullish(),
				restored_from_snapshot: z.boolean().nullish(),
				timeout_timestamp: z.string().nullable().nullish(),
			})
			.nullish(),
		bridge_injected: z.boolean().nullish(),
	}),
	'apps.exportCode': FileOutputSchema,
	'apps.getApiReference': z.object({
		openapi: z.string().nullish(),
		info: z.record(z.string(), z.json()).nullish(),
		servers: z.array(z.record(z.string(), z.json())).nullish(),
		paths: z.record(z.string(), z.json()).nullish(),
		components: z.record(z.string(), z.json()).nullish(),
	}),
	'apps.setLogo': z.object({ id: identifier, logo_url: z.string().nullish() }),
	'apps.generateLogo': z.object({ logo_url: z.string().nullish() }),
	'apps.setSocialImage': z.object({
		id: identifier,
		social_image_url: z.string().nullable().nullish(),
	}),
	'apps.setSlug': z.object({
		id: identifier,
		created_date: z.string().nullish(),
		updated_date: z.string().nullish(),
		created_by: z.string().nullable().nullish(),
		organization_id: replyId.nullable().nullish(),
		app_type: z.string().nullish(),
		name: z.string().nullish(),
		user_description: z.string().nullable().nullish(),
		logo_url: z.string().nullable().nullish(),
		social_image_url: z.string().nullable().nullish(),
		public_settings: z.string().nullish(),
		auth_config: z
			.object({
				mfa_policy: z.string().nullish(),
				enable_username_password: z.boolean().nullish(),
				enable_email_code_login: z.boolean().nullish(),
				enable_google_login: z.boolean().nullish(),
				enable_microsoft_login: z.boolean().nullish(),
				enable_facebook_login: z.boolean().nullish(),
				enable_apple_login: z.boolean().nullish(),
			})
			.nullish(),
		hide_entity_created_by: z.boolean().nullish(),
		imported_project_kind: z.string().nullable().nullish(),
		last_restore: z
			.object({
				hash: z.string().nullish(),
				restored_hash: z.string().nullish(),
			})
			.nullable()
			.nullish(),
		is_remixable: z.boolean().nullish(),
		main_branch_protected: z.boolean().nullish(),
		slug: z.string().nullable().nullish(),
		is_unpublished: z.boolean().nullish(),
		last_deployed_at: z.string().nullable().nullish(),
		last_deployed_restore: z
			.object({
				hash: z.string().nullish(),
				restored_hash: z.string().nullish(),
			})
			.nullable()
			.nullish(),
		screenshot_url: z.string().nullable().nullish(),
		preview_screenshot_url: z.string().nullable().nullish(),
		cover_url: z.string().nullable().nullish(),
		owner_id: replyId.nullable().nullish(),
		status: z
			.object({
				state: z.string().nullish(),
				details: z.string().nullable().nullish(),
				request_id: replyId.nullable().nullish(),
				last_updated_date: z.string().nullable().nullish(),
				error_source: z.string().nullable().nullish(),
				paywall_context: z
					.object({
						billing_organization_id: replyId.nullish(),
						user_id: replyId.nullish(),
						evaluated_at: z.string().nullish(),
					})
					.nullable()
					.nullish(),
			})
			.nullish(),
		dev_environment_enabled: z.boolean().nullish(),
	}),
	'folders.list': z.looseObject({
		workspace_folders: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					name: z.string().nullish(),
					parent_folder_id: replyId.nullable().nullish(),
					scope: z.string().nullish(),
					position: z.union([z.number(), z.string()]).nullish(),
					color: z.string().nullable().nullish(),
					icon: z.string().nullable().nullish(),
					app_type: z.string().nullable().nullish(),
					created_date: z.string().nullish(),
				}),
			)
			.nullish(),
		personal_folders: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					name: z.string().nullish(),
					parent_folder_id: replyId.nullable().nullish(),
					scope: z.string().nullish(),
					position: z.union([z.number(), z.string()]).nullish(),
					color: z.string().nullable().nullish(),
					icon: z.string().nullable().nullish(),
					app_type: z.string().nullable().nullish(),
					created_date: z.string().nullish(),
				}),
			)
			.nullish(),
		favorite_folder_ids: z.array(z.string().nullable()).nullish(),
	}),
	'folders.create': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		parent_folder_id: replyId.nullable().nullish(),
		scope: z.string().nullish(),
		position: z.union([z.number(), z.string()]).nullish(),
		color: z.string().nullable().nullish(),
		icon: z.string().nullable().nullish(),
		app_type: z.string().nullable().nullish(),
		created_date: z.string().nullish(),
	}),
	'folders.update': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		parent_folder_id: replyId.nullable().nullish(),
		scope: z.string().nullish(),
		position: z.union([z.number(), z.string()]).nullish(),
		color: z.string().nullable().nullish(),
		icon: z.string().nullable().nullish(),
		app_type: z.string().nullable().nullish(),
		created_date: z.string().nullish(),
	}),
	'folders.remove': z.looseObject({
		deleted: z.boolean().nullish(),
		mode: z.string().nullish(),
	}),
	'folders.addApps': z.looseObject({
		linked_count: z.union([z.number(), z.string()]).nullish(),
		skipped_count: z.union([z.number(), z.string()]).nullish(),
		folder_id: replyId.nullish(),
	}),
	'folders.removeApp': z.looseObject({
		unlinked: z.boolean().nullish(),
		folder_id: replyId.nullish(),
		app_id: replyId.nullish(),
	}),
	'chat.send': z.looseObject({
		id: identifier,
		name: z.string().nullable().nullish(),
		status: z
			.looseObject({
				state: z.string().nullish(),
				details: z.string().nullable().nullish(),
				request_id: replyId.nullable().nullish(),
				last_updated_date: z.string().nullable().nullish(),
				error_source: z.string().nullable().nullish(),
				paywall_context: z
					.looseObject({
						billing_organization_id: replyId.nullish(),
						user_id: replyId.nullish(),
						evaluated_at: z.string().nullish(),
					})
					.nullable()
					.nullish(),
			})
			.nullish(),
		conversation: z
			.looseObject({
				id: replyId.nullable().nullish(),
				messages: z
					.array(
						z.looseObject({
							id: replyId.nullable().nullish(),
							role: z.string().nullable().nullish(),
							content: z.string().nullable().nullish(),
							file_urls: z.array(z.json().nullable()).nullish(),
							hidden: z.boolean().nullable().nullish(),
							checkpoint_id: replyId.nullable().nullish(),
							tool_calls: z.array(z.json()).nullable().nullish(),
							usage: z
								.looseObject({
									prompt_tokens: z.json().nullish(),
									completion_tokens: z.json().nullish(),
									credits_charged: z.json().nullish(),
								})
								.nullable()
								.nullish(),
							metadata: z
								.looseObject({
									created_date: z.json().nullish(),
									created_by_email: z.json().nullish(),
									created_by_id: z.json().nullish(),
								})
								.nullable()
								.nullish(),
							next_message_suggestion: z.string().nullable().nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		queued: z.boolean().nullable().nullish(),
		queue_state: z
			.looseObject({
				items: z
					.array(
						z.looseObject({
							id: replyId.nullish(),
							content: z.string().nullish(),
							branch_id: replyId.nullable().nullish(),
							target_mode: z.string().nullable().nullish(),
							is_continuation: z.boolean().nullable().nullish(),
							steer_blocked_reason: z.string().nullable().nullish(),
							created_at: z.string().nullish(),
						}),
					)
					.nullish(),
				is_paused: z.boolean().nullish(),
				session_id: replyId.nullable().nullish(),
				turn_running: z.boolean().nullable().nullish(),
			})
			.nullish(),
	}),
	'chat.answer': z.looseObject({
		id: identifier,
		name: z.string().nullable().nullish(),
		status: z
			.looseObject({
				state: z.string().nullish(),
				details: z.string().nullable().nullish(),
				request_id: replyId.nullable().nullish(),
				last_updated_date: z.string().nullable().nullish(),
				error_source: z.string().nullable().nullish(),
				paywall_context: z
					.looseObject({
						billing_organization_id: replyId.nullish(),
						user_id: replyId.nullish(),
						evaluated_at: z.string().nullish(),
					})
					.nullable()
					.nullish(),
			})
			.nullish(),
		conversation: z
			.looseObject({
				id: replyId.nullable().nullish(),
				messages: z
					.array(
						z.looseObject({
							id: replyId.nullable().nullish(),
							role: z.string().nullable().nullish(),
							content: z.string().nullable().nullish(),
							file_urls: z.array(z.json().nullable()).nullish(),
							hidden: z.boolean().nullable().nullish(),
							checkpoint_id: replyId.nullable().nullish(),
							tool_calls: z.array(z.json()).nullable().nullish(),
							usage: z
								.looseObject({
									prompt_tokens: z.json().nullish(),
									completion_tokens: z.json().nullish(),
									credits_charged: z.json().nullish(),
								})
								.nullable()
								.nullish(),
							metadata: z
								.looseObject({
									created_date: z.json().nullish(),
									created_by_email: z.json().nullish(),
									created_by_id: z.json().nullish(),
								})
								.nullable()
								.nullish(),
							next_message_suggestion: z.string().nullable().nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
	}),
	'chat.list': z.looseObject({
		id: identifier,
		messages: z
			.array(
				z.looseObject({
					id: replyId.nullable().nullish(),
					role: z.string().nullable().nullish(),
					content: z.string().nullable().nullish(),
					file_urls: z.array(z.string().nullable()).nullish(),
					hidden: z.boolean().nullable().nullish(),
					checkpoint_id: replyId.nullable().nullish(),
					tool_calls: z
						.array(
							z.looseObject({
								id: z.json().nullable().nullish(),
								name: z.json().nullable().nullish(),
								status: z.json().nullable().nullish(),
								requires_user_input: z.json().nullable().nullish(),
								offers_always_allow: z.json().nullable().nullish(),
								offers_connection_allow: z.json().nullable().nullish(),
								arguments_string: z.json().nullable().nullish(),
							}),
						)
						.nullish(),
					usage: z
						.looseObject({
							prompt_tokens: z
								.union([z.number(), z.string()])
								.nullable()
								.nullish(),
							completion_tokens: z
								.union([z.number(), z.string()])
								.nullable()
								.nullish(),
							credits_charged: z
								.union([z.number(), z.string()])
								.nullable()
								.nullish(),
						})
						.nullish(),
					metadata: z
						.looseObject({
							created_date: z.string().nullable().nullish(),
							created_by_email: z.string().nullable().nullish(),
							created_by_id: replyId.nullable().nullish(),
						})
						.nullish(),
					next_message_suggestion: z.string().nullable().nullish(),
				}),
			)
			.nullish(),
		next_cursor: z.string().nullable().nullish(),
		archived_before: z.string().nullable().nullish(),
	}),
	'chat.stop': z.looseObject({
		id: identifier,
		name: z.string().nullable().nullish(),
		status: z
			.looseObject({
				state: z.string().nullish(),
				details: z.string().nullable().nullish(),
				request_id: replyId.nullable().nullish(),
				last_updated_date: z.string().nullable().nullish(),
				error_source: z.string().nullable().nullish(),
				paywall_context: z
					.looseObject({
						billing_organization_id: replyId.nullish(),
						user_id: replyId.nullish(),
						evaluated_at: z.string().nullish(),
					})
					.nullable()
					.nullish(),
			})
			.nullish(),
		conversation: z
			.looseObject({
				id: replyId.nullable().nullish(),
				messages: z
					.array(
						z.looseObject({
							id: replyId.nullable().nullish(),
							role: z.string().nullable().nullish(),
							content: z.string().nullable().nullish(),
							file_urls: z.array(z.json().nullable()).nullish(),
							hidden: z.boolean().nullable().nullish(),
							checkpoint_id: replyId.nullable().nullish(),
							tool_calls: z.array(z.json()).nullable().nullish(),
							usage: z
								.looseObject({
									prompt_tokens: z.json().nullish(),
									completion_tokens: z.json().nullish(),
									credits_charged: z.json().nullish(),
								})
								.nullable()
								.nullish(),
							metadata: z
								.looseObject({
									created_date: z.json().nullish(),
									created_by_email: z.json().nullish(),
									created_by_id: z.json().nullish(),
								})
								.nullable()
								.nullish(),
							next_message_suggestion: z.string().nullable().nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		stopped_client_id: replyId.nullable().nullish(),
		stopped_request_id: replyId.nullable().nullish(),
	}),
	'chat.undo': z.looseObject({
		id: identifier,
		name: z.string().nullable().nullish(),
		status: z
			.looseObject({
				state: z.string().nullish(),
				details: z.string().nullable().nullish(),
				request_id: replyId.nullable().nullish(),
				last_updated_date: z.string().nullable().nullish(),
				error_source: z.string().nullable().nullish(),
				paywall_context: z
					.looseObject({
						billing_organization_id: replyId.nullish(),
						user_id: replyId.nullish(),
						evaluated_at: z.string().nullish(),
					})
					.nullable()
					.nullish(),
			})
			.nullish(),
		conversation: z
			.looseObject({
				id: replyId.nullable().nullish(),
				messages: z
					.array(
						z.looseObject({
							id: replyId.nullable().nullish(),
							role: z.string().nullable().nullish(),
							content: z.string().nullable().nullish(),
							file_urls: z.array(z.json().nullable()).nullish(),
							hidden: z.boolean().nullable().nullish(),
							checkpoint_id: replyId.nullable().nullish(),
							tool_calls: z.array(z.json()).nullable().nullish(),
							usage: z
								.looseObject({
									prompt_tokens: z.json().nullish(),
									completion_tokens: z.json().nullish(),
									credits_charged: z.json().nullish(),
								})
								.nullable()
								.nullish(),
							metadata: z
								.looseObject({
									created_date: z.json().nullish(),
									created_by_email: z.json().nullish(),
									created_by_id: z.json().nullish(),
								})
								.nullable()
								.nullish(),
							next_message_suggestion: z.string().nullable().nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		undo_completed: z.boolean().nullish(),
	}),
	'chat.editAndResend': z.looseObject({
		id: identifier,
		name: z.string().nullable().nullish(),
		status: z
			.looseObject({
				state: z.string().nullish(),
				details: z.string().nullable().nullish(),
				request_id: replyId.nullable().nullish(),
				last_updated_date: z.string().nullable().nullish(),
				error_source: z.string().nullable().nullish(),
				paywall_context: z
					.looseObject({
						billing_organization_id: replyId.nullish(),
						user_id: replyId.nullish(),
						evaluated_at: z.string().nullish(),
					})
					.nullable()
					.nullish(),
			})
			.nullish(),
		conversation: z
			.looseObject({
				id: replyId.nullable().nullish(),
				messages: z
					.array(
						z.looseObject({
							id: replyId.nullable().nullish(),
							role: z.string().nullable().nullish(),
							content: z.string().nullable().nullish(),
							file_urls: z.array(z.json().nullable()).nullish(),
							hidden: z.boolean().nullable().nullish(),
							checkpoint_id: replyId.nullable().nullish(),
							tool_calls: z.array(z.json()).nullable().nullish(),
							usage: z
								.looseObject({
									prompt_tokens: z.json().nullish(),
									completion_tokens: z.json().nullish(),
									credits_charged: z.json().nullish(),
								})
								.nullable()
								.nullish(),
							metadata: z
								.looseObject({
									created_date: z.json().nullish(),
									created_by_email: z.json().nullish(),
									created_by_id: z.json().nullish(),
								})
								.nullable()
								.nullish(),
							next_message_suggestion: z.string().nullable().nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		undo_completed: z.boolean().nullable().nullish(),
	}),
	'chat.getQueue': z.looseObject({
		items: z.array(
			z.looseObject({
				id: replyId.nullish(),
				content: z.string().nullish(),
				branch_id: replyId.nullable().nullish(),
				target_mode: z.string().nullable().nullish(),
				is_continuation: z.boolean().nullable().nullish(),
				steer_blocked_reason: z.string().nullable().nullish(),
				created_at: z.string().nullish(),
			}),
		),
		is_paused: z.boolean().nullish(),
		session_id: replyId.nullable().nullish(),
		turn_running: z.boolean().nullable().nullish(),
	}),
	'chat.updateQueued': z.looseObject({
		items: z.array(
			z.looseObject({
				id: replyId.nullish(),
				content: z.string().nullish(),
				branch_id: replyId.nullable().nullish(),
				target_mode: z.string().nullable().nullish(),
				is_continuation: z.boolean().nullable().nullish(),
				steer_blocked_reason: z.string().nullable().nullish(),
				created_at: z.string().nullish(),
			}),
		),
		is_paused: z.boolean().nullish(),
		session_id: replyId.nullable().nullish(),
		turn_running: z.boolean().nullable().nullish(),
	}),
	'chat.removeQueued': z.looseObject({
		items: z.array(
			z.looseObject({
				id: replyId.nullish(),
				content: z.string().nullish(),
				branch_id: replyId.nullable().nullish(),
				target_mode: z.string().nullable().nullish(),
				is_continuation: z.boolean().nullable().nullish(),
				steer_blocked_reason: z.string().nullable().nullish(),
				created_at: z.string().nullish(),
			}),
		),
		is_paused: z.boolean().nullish(),
		session_id: replyId.nullable().nullish(),
		turn_running: z.boolean().nullable().nullish(),
	}),
	'chat.clearQueue': z.looseObject({
		items: z.array(
			z.looseObject({
				id: replyId.nullish(),
				content: z.string().nullish(),
				branch_id: replyId.nullable().nullish(),
				target_mode: z.string().nullable().nullish(),
				is_continuation: z.boolean().nullable().nullish(),
				steer_blocked_reason: z.string().nullable().nullish(),
				created_at: z.string().nullish(),
			}),
		),
		is_paused: z.boolean().nullish(),
		session_id: replyId.nullable().nullish(),
		turn_running: z.boolean().nullable().nullish(),
	}),
	'chat.reorderQueue': z.looseObject({
		items: z.array(
			z.looseObject({
				id: replyId.nullish(),
				content: z.string().nullish(),
				branch_id: replyId.nullable().nullish(),
				target_mode: z.string().nullable().nullish(),
				is_continuation: z.boolean().nullable().nullish(),
				steer_blocked_reason: z.string().nullable().nullish(),
				created_at: z.string().nullish(),
			}),
		),
		is_paused: z.boolean().nullish(),
		session_id: replyId.nullable().nullish(),
		turn_running: z.boolean().nullable().nullish(),
	}),
	'chat.pauseQueue': z.looseObject({
		items: z.array(
			z.looseObject({
				id: replyId.nullish(),
				content: z.string().nullish(),
				branch_id: replyId.nullable().nullish(),
				target_mode: z.string().nullable().nullish(),
				is_continuation: z.boolean().nullable().nullish(),
				steer_blocked_reason: z.string().nullable().nullish(),
				created_at: z.string().nullish(),
			}),
		),
		is_paused: z.boolean().nullish(),
		session_id: replyId.nullable().nullish(),
		turn_running: z.boolean().nullable().nullish(),
	}),
	'chat.resumeQueue': z.looseObject({
		items: z.array(
			z.looseObject({
				id: replyId.nullish(),
				content: z.string().nullish(),
				branch_id: replyId.nullable().nullish(),
				target_mode: z.string().nullable().nullish(),
				is_continuation: z.boolean().nullable().nullish(),
				steer_blocked_reason: z.string().nullable().nullish(),
				created_at: z.string().nullish(),
			}),
		),
		is_paused: z.boolean().nullish(),
		session_id: replyId.nullable().nullish(),
		turn_running: z.boolean().nullable().nullish(),
	}),
	'checkpoints.list': z.array(
		z.looseObject({
			id: replyId.nullable().nullish(),
			name: z.string().nullable().nullish(),
			changes: z.string().nullable().nullish(),
			preview_status: z.string().nullable().nullish(),
			build_error: z
				.looseObject({
					message: z.string().nullish(),
					in_app_code: z.boolean().nullable().nullish(),
				})
				.nullish(),
			created_by: z.string().nullable().nullish(),
			created_date: z.string().nullable().nullish(),
			last_deployed_at: z.string().nullable().nullish(),
			git_commit_hash: z.string().nullable().nullish(),
			preview_url: z.string().nullable().nullish(),
			is_github_sync: z.boolean().nullable().nullish(),
			archived_before: z.string().nullable().nullish(),
		}),
	),
	'checkpoints.getFiles': z.looseObject({
		files: z
			.record(z.string(), z.union([z.string(), z.record(z.string(), z.json())]))
			.nullish(),
	}),
	'checkpoints.create': z.looseObject({
		created: z.boolean().nullish(),
		checkpoint_id: replyId.nullable().nullish(),
		reason: z.string().nullable().nullish(),
	}),
	'checkpoints.restore': z.looseObject({
		id: identifier,
		created_date: z.string().nullish(),
		updated_date: z.string().nullish(),
		created_by: z.string().nullable().nullish(),
		organization_id: replyId.nullable().nullish(),
		app_type: z.string().nullish(),
		name: z.string().nullish(),
		user_description: z.string().nullable().nullish(),
		logo_url: z.string().nullable().nullish(),
		social_image_url: z.string().nullable().nullish(),
		public_settings: z.string().nullish(),
		auth_config: z
			.looseObject({
				mfa_policy: z.string().nullish(),
				enable_username_password: z.boolean().nullish(),
				enable_email_code_login: z.boolean().nullish(),
				enable_google_login: z.boolean().nullish(),
				enable_microsoft_login: z.boolean().nullish(),
				enable_facebook_login: z.boolean().nullish(),
				enable_apple_login: z.boolean().nullish(),
			})
			.nullish(),
		hide_entity_created_by: z.boolean().nullish(),
		imported_project_kind: z.string().nullable().nullish(),
		last_restore: z
			.looseObject({
				hash: z.string().nullish(),
				restored_hash: z.string().nullish(),
			})
			.nullable()
			.nullish(),
		is_remixable: z.boolean().nullish(),
		main_branch_protected: z.boolean().nullish(),
		slug: z.string().nullable().nullish(),
		is_unpublished: z.boolean().nullish(),
		last_deployed_at: z.string().nullable().nullish(),
		last_deployed_restore: z
			.looseObject({
				hash: z.string().nullish(),
				restored_hash: z.string().nullish(),
			})
			.nullable()
			.nullish(),
		screenshot_url: z.string().nullable().nullish(),
		preview_screenshot_url: z.string().nullable().nullish(),
		cover_url: z.string().nullable().nullish(),
		owner_id: replyId.nullable().nullish(),
		status: z
			.looseObject({
				state: z.string().nullish(),
				details: z.string().nullable().nullish(),
				request_id: replyId.nullable().nullish(),
				last_updated_date: z.string().nullable().nullish(),
				error_source: z.string().nullable().nullish(),
				paywall_context: z
					.looseObject({
						billing_organization_id: replyId.nullish(),
						user_id: replyId.nullish(),
						evaluated_at: z.string().nullish(),
					})
					.nullable()
					.nullish(),
			})
			.nullish(),
		dev_environment_enabled: z.boolean().nullish(),
	}),
	'checkpoints.retryBuild': z.looseObject({
		status: z.string().nullish(),
		git_commit_hash: z.string().nullish(),
	}),
	'branches.list': z.array(
		z.looseObject({
			id: replyId.nullish(),
			app_id: replyId.nullish(),
			branch_name: z.string().nullish(),
			status: z.string().nullish(),
			run_state: z
				.looseObject({
					state: z.string().nullish(),
					details: z.string().nullable().nullish(),
					last_updated_date: z.string().nullish(),
				})
				.nullish(),
			code_state: z.string().nullish(),
			base_checkpoint_id: replyId.nullable().nullish(),
			last_restore: z
				.looseObject({
					hash: z.string().nullish(),
					restored_hash: z.string().nullish(),
				})
				.nullable()
				.nullish(),
			session_id: replyId.nullable().nullish(),
			session_sandbox: z.boolean().nullish(),
			created_by_id: replyId.nullish(),
			created_by_name: z.string().nullable().nullish(),
			created_date: z.string().nullish(),
			merged_at: z.string().nullable().nullish(),
			merged_by_id: replyId.nullable().nullish(),
			static_preview_url: z.string().nullish(),
		}),
	),
	'branches.get': z.looseObject({
		id: identifier,
		app_id: replyId.nullish(),
		branch_name: z.string().nullish(),
		status: z.string().nullish(),
		run_state: z
			.looseObject({
				state: z.string().nullish(),
				details: z.string().nullable().nullish(),
				last_updated_date: z.string().nullish(),
			})
			.nullish(),
		code_state: z.string().nullish(),
		base_checkpoint_id: replyId.nullable().nullish(),
		last_restore: z
			.looseObject({
				hash: z.string().nullish(),
				restored_hash: z.string().nullish(),
			})
			.nullable()
			.nullish(),
		session_id: replyId.nullable().nullish(),
		session_sandbox: z.boolean().nullish(),
		created_by_id: replyId.nullish(),
		created_by_name: z.string().nullable().nullish(),
		created_date: z.string().nullish(),
		merged_at: z.string().nullable().nullish(),
		merged_by_id: replyId.nullable().nullish(),
		static_preview_url: z.string().nullish(),
	}),
	'branches.getSyncStatus': z.looseObject({
		new_main_message_count: z.union([z.number(), z.string()]).nullish(),
		main_code_changed: z.boolean().nullish(),
		conflict_state: z.string().nullish(),
		sync_state: z.string().nullish(),
		blocked_reason: z.string().nullable().nullish(),
	}),
	'branches.create': z.looseObject({
		id: identifier,
		app_id: replyId.nullish(),
		branch_name: z.string().nullish(),
		status: z.string().nullish(),
		run_state: z
			.looseObject({
				state: z.string().nullish(),
				details: z.string().nullable().nullish(),
				last_updated_date: z.string().nullish(),
			})
			.nullish(),
		code_state: z.string().nullish(),
		base_checkpoint_id: replyId.nullable().nullish(),
		last_restore: z
			.looseObject({
				hash: z.string().nullish(),
				restored_hash: z.string().nullish(),
			})
			.nullable()
			.nullish(),
		session_id: replyId.nullable().nullish(),
		session_sandbox: z.boolean().nullish(),
		created_by_id: replyId.nullish(),
		created_by_name: z.string().nullable().nullish(),
		created_date: z.string().nullish(),
		merged_at: z.string().nullable().nullish(),
		merged_by_id: replyId.nullable().nullish(),
		static_preview_url: z.string().nullish(),
	}),
	'branches.updateFromMain': z.looseObject({
		branch: z
			.looseObject({
				id: replyId.nullish(),
				app_id: replyId.nullish(),
				branch_name: z.string().nullish(),
				status: z.string().nullish(),
				run_state: z
					.looseObject({
						state: z.string().nullish(),
						details: z.string().nullable().nullish(),
						last_updated_date: z.string().nullish(),
					})
					.nullish(),
				code_state: z.string().nullish(),
				base_checkpoint_id: replyId.nullable().nullish(),
				last_restore: z
					.looseObject({
						hash: z.string().nullish(),
						restored_hash: z.string().nullish(),
					})
					.nullable()
					.nullish(),
				session_id: replyId.nullable().nullish(),
				session_sandbox: z.boolean().nullish(),
				created_by_id: replyId.nullish(),
				created_by_name: z.string().nullable().nullish(),
				created_date: z.string().nullish(),
				merged_at: z.string().nullable().nullish(),
				merged_by_id: replyId.nullable().nullish(),
				static_preview_url: z.string().nullish(),
			})
			.nullish(),
		sync_status: z
			.looseObject({
				new_main_message_count: z.union([z.number(), z.string()]).nullish(),
				main_code_changed: z.boolean().nullish(),
				conflict_state: z.string().nullish(),
				sync_state: z.string().nullish(),
				blocked_reason: z.string().nullable().nullish(),
			})
			.nullish(),
		updated: z.boolean().nullish(),
	}),
	'branches.merge': z.looseObject({
		branch: z
			.looseObject({
				id: replyId.nullish(),
				app_id: replyId.nullish(),
				branch_name: z.string().nullish(),
				status: z.string().nullish(),
				run_state: z
					.looseObject({
						state: z.string().nullish(),
						details: z.string().nullable().nullish(),
						last_updated_date: z.string().nullish(),
					})
					.nullish(),
				code_state: z.string().nullish(),
				base_checkpoint_id: replyId.nullable().nullish(),
				last_restore: z
					.looseObject({
						hash: z.string().nullish(),
						restored_hash: z.string().nullish(),
					})
					.nullable()
					.nullish(),
				session_id: replyId.nullable().nullish(),
				session_sandbox: z.boolean().nullish(),
				created_by_id: replyId.nullish(),
				created_by_name: z.string().nullable().nullish(),
				created_date: z.string().nullish(),
				merged_at: z.string().nullable().nullish(),
				merged_by_id: replyId.nullable().nullish(),
				static_preview_url: z.string().nullish(),
			})
			.nullish(),
		merge_message_id: replyId.nullish(),
	}),
	'branches.remove': z.looseObject({ success: z.boolean().nullish() }),
	'branches.setMainProtection': z.looseObject({
		protected: z.boolean().nullish(),
	}),
	'code.listFiles': z.looseObject({
		paths: z.array(z.string().nullable()).nullish(),
	}),
	'code.getFile': z.looseObject({
		path: z.string().nullish(),
		content: z.string().nullish(),
	}),
	'code.getFiles': z.looseObject({
		files: z
			.record(
				z.string(),
				z.looseObject({
					content: z.string().nullable().nullish(),
					error: z.string().nullable().nullish(),
				}),
			)
			.nullish(),
	}),
	'code.search': z.looseObject({
		files: z
			.array(
				z.looseObject({
					path: z.string().nullish(),
					matches: z
						.array(
							z.looseObject({
								line_number: z.union([z.number(), z.string()]).nullish(),
								preview: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		truncated: z.boolean().nullish(),
		skipped_files: z.union([z.number(), z.string()]).nullish(),
	}),
	'code.saveFile': z.looseObject({
		id: identifier,
		created_date: z.string().nullish(),
		updated_date: z.string().nullish(),
		created_by: z.string().nullable().nullish(),
		organization_id: replyId.nullable().nullish(),
		app_type: z.string().nullish(),
		name: z.string().nullish(),
		user_description: z.string().nullable().nullish(),
		logo_url: z.string().nullable().nullish(),
		social_image_url: z.string().nullable().nullish(),
		public_settings: z.string().nullish(),
		auth_config: z
			.looseObject({
				mfa_policy: z.string().nullish(),
				enable_username_password: z.boolean().nullish(),
				enable_email_code_login: z.boolean().nullish(),
				enable_google_login: z.boolean().nullish(),
				enable_microsoft_login: z.boolean().nullish(),
				enable_facebook_login: z.boolean().nullish(),
				enable_apple_login: z.boolean().nullish(),
			})
			.nullish(),
		hide_entity_created_by: z.boolean().nullish(),
		imported_project_kind: z.string().nullable().nullish(),
		last_restore: z
			.looseObject({
				hash: z.string().nullish(),
				restored_hash: z.string().nullish(),
			})
			.nullable()
			.nullish(),
		is_remixable: z.boolean().nullish(),
		main_branch_protected: z.boolean().nullish(),
		slug: z.string().nullable().nullish(),
		is_unpublished: z.boolean().nullish(),
		last_deployed_at: z.string().nullable().nullish(),
		last_deployed_restore: z
			.looseObject({
				hash: z.string().nullish(),
				restored_hash: z.string().nullish(),
			})
			.nullable()
			.nullish(),
		screenshot_url: z.string().nullable().nullish(),
		preview_screenshot_url: z.string().nullable().nullish(),
		cover_url: z.string().nullable().nullish(),
		owner_id: replyId.nullable().nullish(),
		status: z
			.looseObject({
				state: z.string().nullish(),
				details: z.string().nullable().nullish(),
				request_id: replyId.nullable().nullish(),
				last_updated_date: z.string().nullable().nullish(),
				error_source: z.string().nullable().nullish(),
				paywall_context: z
					.looseObject({
						billing_organization_id: replyId.nullish(),
						user_id: replyId.nullish(),
						evaluated_at: z.string().nullish(),
					})
					.nullable()
					.nullish(),
			})
			.nullish(),
		dev_environment_enabled: z.boolean().nullish(),
	}),
	'code.removeFile': z.looseObject({
		id: identifier,
		created_date: z.string().nullish(),
		updated_date: z.string().nullish(),
		created_by: z.string().nullable().nullish(),
		organization_id: replyId.nullable().nullish(),
		app_type: z.string().nullish(),
		name: z.string().nullish(),
		user_description: z.string().nullable().nullish(),
		logo_url: z.string().nullable().nullish(),
		social_image_url: z.string().nullable().nullish(),
		public_settings: z.string().nullish(),
		auth_config: z
			.looseObject({
				mfa_policy: z.string().nullish(),
				enable_username_password: z.boolean().nullish(),
				enable_email_code_login: z.boolean().nullish(),
				enable_google_login: z.boolean().nullish(),
				enable_microsoft_login: z.boolean().nullish(),
				enable_facebook_login: z.boolean().nullish(),
				enable_apple_login: z.boolean().nullish(),
			})
			.nullish(),
		hide_entity_created_by: z.boolean().nullish(),
		imported_project_kind: z.string().nullable().nullish(),
		last_restore: z
			.looseObject({
				hash: z.string().nullish(),
				restored_hash: z.string().nullish(),
			})
			.nullable()
			.nullish(),
		is_remixable: z.boolean().nullish(),
		main_branch_protected: z.boolean().nullish(),
		slug: z.string().nullable().nullish(),
		is_unpublished: z.boolean().nullish(),
		last_deployed_at: z.string().nullable().nullish(),
		last_deployed_restore: z
			.looseObject({
				hash: z.string().nullish(),
				restored_hash: z.string().nullish(),
			})
			.nullable()
			.nullish(),
		screenshot_url: z.string().nullable().nullish(),
		preview_screenshot_url: z.string().nullable().nullish(),
		cover_url: z.string().nullable().nullish(),
		owner_id: replyId.nullable().nullish(),
		status: z
			.looseObject({
				state: z.string().nullish(),
				details: z.string().nullable().nullish(),
				request_id: replyId.nullable().nullish(),
				last_updated_date: z.string().nullable().nullish(),
				error_source: z.string().nullable().nullish(),
				paywall_context: z
					.looseObject({
						billing_organization_id: replyId.nullish(),
						user_id: replyId.nullish(),
						evaluated_at: z.string().nullish(),
					})
					.nullable()
					.nullish(),
			})
			.nullish(),
		dev_environment_enabled: z.boolean().nullish(),
	}),
	'code.editFile': z.looseObject({
		path: z.string().nullish(),
		diff: z.string().nullish(),
		applied: z.boolean().nullish(),
		warnings: z.array(z.string().nullable()).nullish(),
	}),
	'code.runCommand': z.looseObject({
		stdout: z.string().nullish(),
		stderr: z.string().nullish(),
		exit_code: z.union([z.number(), z.string()]).nullish(),
		truncated: z.boolean().nullish(),
		duration_ms: z.union([z.number(), z.string()]).nullish(),
		unsaved_large_files: z
			.array(
				z.looseObject({
					path: z.string().nullish(),
					size_bytes: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
	}),
	'functions.list': z.looseObject({
		functions: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					entry: z.string().nullish(),
					files: z
						.array(
							z.looseObject({
								path: z.string().nullish(),
								content: z.string().nullish(),
							}),
						)
						.nullish(),
					automations: z
						.array(
							z.looseObject({
								name: z.string().nullish(),
								type: z.string().nullish(),
								description: z.string().nullable().nullish(),
								function_args: z
									.record(z.string(), z.json())
									.nullable()
									.nullish(),
								is_active: z.boolean().nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'functions.getLogs': z.array(
		z.looseObject({
			time: z.string().nullish(),
			level: z.string().nullish(),
			message: z.string().nullish(),
		}),
	),
	'functions.deploy': z.looseObject({
		id: identifier,
		created_date: z.string().nullish(),
		updated_date: z.string().nullish(),
		created_by: z.string().nullable().nullish(),
		organization_id: replyId.nullable().nullish(),
		app_type: z.string().nullish(),
		name: z.string().nullish(),
		user_description: z.string().nullable().nullish(),
		logo_url: z.string().nullable().nullish(),
		social_image_url: z.string().nullable().nullish(),
		public_settings: z.string().nullish(),
		auth_config: z
			.looseObject({
				mfa_policy: z.string().nullish(),
				enable_username_password: z.boolean().nullish(),
				enable_email_code_login: z.boolean().nullish(),
				enable_google_login: z.boolean().nullish(),
				enable_microsoft_login: z.boolean().nullish(),
				enable_facebook_login: z.boolean().nullish(),
				enable_apple_login: z.boolean().nullish(),
			})
			.nullish(),
		hide_entity_created_by: z.boolean().nullish(),
		imported_project_kind: z.string().nullable().nullish(),
		last_restore: z
			.looseObject({
				hash: z.string().nullish(),
				restored_hash: z.string().nullish(),
			})
			.nullable()
			.nullish(),
		is_remixable: z.boolean().nullish(),
		main_branch_protected: z.boolean().nullish(),
		slug: z.string().nullable().nullish(),
		is_unpublished: z.boolean().nullish(),
		last_deployed_at: z.string().nullable().nullish(),
		last_deployed_restore: z
			.looseObject({
				hash: z.string().nullish(),
				restored_hash: z.string().nullish(),
			})
			.nullable()
			.nullish(),
		screenshot_url: z.string().nullable().nullish(),
		preview_screenshot_url: z.string().nullable().nullish(),
		cover_url: z.string().nullable().nullish(),
		owner_id: replyId.nullable().nullish(),
		status: z
			.looseObject({
				state: z.string().nullish(),
				details: z.string().nullable().nullish(),
				request_id: replyId.nullable().nullish(),
				last_updated_date: z.string().nullable().nullish(),
				error_source: z.string().nullable().nullish(),
				paywall_context: z
					.looseObject({
						billing_organization_id: replyId.nullish(),
						user_id: replyId.nullish(),
						evaluated_at: z.string().nullish(),
					})
					.nullable()
					.nullish(),
			})
			.nullish(),
		dev_environment_enabled: z.boolean().nullish(),
	}),
	'functions.remove': z.null(),
	'secrets.list': z.record(z.string(), z.string()),
	'secrets.set': z.looseObject({ success: z.boolean().nullish() }),
	'secrets.remove': z.looseObject({ success: z.boolean().nullish() }),
	'entities.list': z.looseObject({
		schemas: z
			.array(
				z.looseObject({
					entity_name: z.string().nullish(),
					entity_schema: z.record(z.string(), z.json()).nullish(),
				}),
			)
			.nullish(),
		total: z.union([z.number(), z.string()]).nullish(),
	}),
	'entities.get': z.record(z.string(), z.json()),
	'entities.create': z.looseObject({
		entity_name: z.string().nullish(),
		entity_schema: z.record(z.string(), z.json()).nullish(),
	}),
	'entities.replace': z.looseObject({
		entity_name: z.string().nullish(),
		entity_schema: z.record(z.string(), z.json()).nullish(),
	}),
	'entities.remove': z.looseObject({ success: z.boolean().nullish() }),
	'records.list': z.looseObject({
		items: z.array(
			z.union([
				z.looseObject({
					id: replyId.nullable().nullish(),
					created_date: z.string().nullable().nullish(),
					updated_date: z.string().nullable().nullish(),
					created_by: z.string().nullable().nullish(),
					created_by_id: replyId.nullable().nullish(),
					is_sample: z.boolean().nullable().nullish(),
					_file_links: z
						.union([
							z.looseObject({
								metadata: z
									.record(
										z.string(),
										z.looseObject({
											name: z.json().nullish(),
											content_type: z.json().nullish(),
										}),
									)
									.nullish(),
								expires_at: z.string().nullish(),
								fields: z.record(z.string(), z.json()).nullish(),
							}),
							z.json(),
						])
						.nullish(),
				}),
				z.string(),
				z.union([z.number(), z.string()]),
				z.boolean(),
			]),
		),
		next_cursor: z.string().nullable().nullish(),
		has_more: z.boolean().nullish(),
	}),
	'records.count': z.looseObject({
		count: z.union([z.number(), z.string()]).nullish(),
	}),
	'records.get': z.looseObject({
		id: identifier,
		created_date: z.string().nullable().nullish(),
		updated_date: z.string().nullable().nullish(),
		created_by: z.string().nullable().nullish(),
		created_by_id: replyId.nullable().nullish(),
		is_sample: z.boolean().nullable().nullish(),
		_file_links: z
			.union([
				z.looseObject({
					metadata: z
						.record(
							z.string(),
							z.looseObject({
								name: z.string().nullish(),
								content_type: z.string().nullish(),
							}),
						)
						.nullish(),
					expires_at: z.string().nullish(),
					fields: z
						.record(z.string(), z.union([z.string(), z.array(z.string())]))
						.nullish(),
				}),
				z.json(),
			])
			.nullish(),
	}),
	'records.aggregate': z.looseObject({
		rows: z.array(z.record(z.string(), z.json())).nullish(),
		truncated: z.boolean().nullish(),
	}),
	'records.create': z.looseObject({
		id: identifier,
		created_date: z.string().nullable().nullish(),
		updated_date: z.string().nullable().nullish(),
		created_by: z.string().nullable().nullish(),
		created_by_id: replyId.nullable().nullish(),
		is_sample: z.boolean().nullable().nullish(),
		_file_links: z
			.union([
				z.looseObject({
					metadata: z
						.record(
							z.string(),
							z.looseObject({
								name: z.string().nullish(),
								content_type: z.string().nullish(),
							}),
						)
						.nullish(),
					expires_at: z.string().nullish(),
					fields: z
						.record(z.string(), z.union([z.string(), z.array(z.string())]))
						.nullish(),
				}),
				z.json(),
			])
			.nullish(),
	}),
	'records.createMany': z.array(
		z.looseObject({
			id: replyId.nullable().nullish(),
			created_date: z.string().nullable().nullish(),
			updated_date: z.string().nullable().nullish(),
			created_by: z.string().nullable().nullish(),
			created_by_id: replyId.nullable().nullish(),
			is_sample: z.boolean().nullable().nullish(),
			_file_links: z
				.union([
					z.looseObject({
						metadata: z
							.record(
								z.string(),
								z.looseObject({
									name: z.string().nullish(),
									content_type: z.string().nullish(),
								}),
							)
							.nullish(),
						expires_at: z.string().nullish(),
						fields: z
							.record(z.string(), z.union([z.string(), z.array(z.string())]))
							.nullish(),
					}),
					z.json(),
				])
				.nullish(),
		}),
	),
	'records.upsert': z.looseObject({
		created: z.union([z.number(), z.string()]).nullish(),
		updated: z.union([z.number(), z.string()]).nullish(),
		records: z.array(
			z.looseObject({
				id: replyId.nullable().nullish(),
				created_date: z.string().nullable().nullish(),
				updated_date: z.string().nullable().nullish(),
				created_by: z.string().nullable().nullish(),
				created_by_id: replyId.nullable().nullish(),
				is_sample: z.boolean().nullable().nullish(),
				_file_links: z
					.union([
						z.looseObject({
							metadata: z
								.record(
									z.string(),
									z.looseObject({
										name: z.string().nullish(),
										content_type: z.string().nullish(),
									}),
								)
								.nullish(),
							expires_at: z.string().nullish(),
							fields: z
								.record(z.string(), z.union([z.string(), z.array(z.json())]))
								.nullish(),
						}),
						z.json(),
					])
					.nullish(),
			}),
		),
	}),
	'records.importCsv': z.looseObject({
		status: z.string().nullish(),
		details: z.string().nullable().nullish(),
		output: z
			.array(
				z.looseObject({
					id: replyId.nullable().nullish(),
					created_date: z.string().nullable().nullish(),
					updated_date: z.string().nullable().nullish(),
					created_by: z.string().nullable().nullish(),
					created_by_id: replyId.nullable().nullish(),
					is_sample: z.boolean().nullable().nullish(),
					_file_links: z
						.union([
							z.looseObject({
								metadata: z
									.record(
										z.string(),
										z.looseObject({
											name: z.json().nullish(),
											content_type: z.json().nullish(),
										}),
									)
									.nullish(),
								expires_at: z.string().nullish(),
								fields: z.record(z.string(), z.json()).nullish(),
							}),
							z.json(),
						])
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'records.update': z.looseObject({
		id: identifier,
		created_date: z.string().nullable().nullish(),
		updated_date: z.string().nullable().nullish(),
		created_by: z.string().nullable().nullish(),
		created_by_id: replyId.nullable().nullish(),
		is_sample: z.boolean().nullable().nullish(),
		_file_links: z
			.union([
				z.looseObject({
					metadata: z
						.record(
							z.string(),
							z.looseObject({
								name: z.string().nullish(),
								content_type: z.string().nullish(),
							}),
						)
						.nullish(),
					expires_at: z.string().nullish(),
					fields: z
						.record(z.string(), z.union([z.string(), z.array(z.string())]))
						.nullish(),
				}),
				z.json(),
			])
			.nullish(),
	}),
	'records.updateMany': z.array(
		z.looseObject({
			id: replyId.nullable().nullish(),
			created_date: z.string().nullable().nullish(),
			updated_date: z.string().nullable().nullish(),
			created_by: z.string().nullable().nullish(),
			created_by_id: replyId.nullable().nullish(),
			is_sample: z.boolean().nullable().nullish(),
			_file_links: z
				.union([
					z.looseObject({
						metadata: z
							.record(
								z.string(),
								z.looseObject({
									name: z.string().nullish(),
									content_type: z.string().nullish(),
								}),
							)
							.nullish(),
						expires_at: z.string().nullish(),
						fields: z
							.record(z.string(), z.union([z.string(), z.array(z.string())]))
							.nullish(),
					}),
					z.json(),
				])
				.nullish(),
		}),
	),
	'records.updateWhere': z.looseObject({
		success: z.boolean().nullish(),
		updated: z.union([z.number(), z.string()]).nullish(),
		has_more: z.boolean().nullish(),
	}),
	'records.remove': z.looseObject({ success: z.boolean().nullish() }),
	'records.removeWhere': z.looseObject({
		success: z.boolean().nullish(),
		deleted: z.union([z.number(), z.string()]).nullish(),
	}),
	'records.listDeleted': z.array(
		z.looseObject({
			id: replyId.nullable().nullish(),
			created_date: z.string().nullable().nullish(),
			updated_date: z.string().nullable().nullish(),
			created_by: z.string().nullable().nullish(),
			created_by_id: replyId.nullable().nullish(),
			is_sample: z.boolean().nullable().nullish(),
			_file_links: z
				.union([
					z.looseObject({
						metadata: z
							.record(
								z.string(),
								z.looseObject({
									name: z.string().nullish(),
									content_type: z.string().nullish(),
								}),
							)
							.nullish(),
						expires_at: z.string().nullish(),
						fields: z
							.record(z.string(), z.union([z.string(), z.array(z.string())]))
							.nullish(),
					}),
					z.json(),
				])
				.nullish(),
			deleted_date: z.string().nullable().nullish(),
		}),
	),
	'records.restore': z.looseObject({
		id: identifier,
		created_date: z.string().nullable().nullish(),
		updated_date: z.string().nullable().nullish(),
		created_by: z.string().nullable().nullish(),
		created_by_id: replyId.nullable().nullish(),
		is_sample: z.boolean().nullable().nullish(),
		_file_links: z
			.union([
				z.looseObject({
					metadata: z
						.record(
							z.string(),
							z.looseObject({
								name: z.string().nullish(),
								content_type: z.string().nullish(),
							}),
						)
						.nullish(),
					expires_at: z.string().nullish(),
					fields: z
						.record(z.string(), z.union([z.string(), z.array(z.string())]))
						.nullish(),
				}),
				z.json(),
			])
			.nullish(),
	}),
	'records.purge': z.looseObject({ success: z.boolean().nullish() }),
	'dataHistory.getStatus': z.looseObject({
		state: z.string().nullish(),
		retention_days: z.union([z.number(), z.string()]).nullable().nullish(),
		history_available_since: z.string().nullable().nullish(),
	}),
	'dataHistory.list': z.looseObject({
		items: z.array(
			z.looseObject({
				checkpoint_id: replyId.nullish(),
				entity_name: z.string().nullish(),
				data_as_of: z.string().nullish(),
				trigger_type: z.string().nullish(),
				restore_batch_id: replyId.nullable().nullish(),
			}),
		),
		next_cursor: z.string().nullable().nullish(),
	}),
	'dataHistory.getSnapshot': z.looseObject({
		fields: z.array(z.string().nullable()).nullish(),
		records: z.array(z.record(z.string(), z.json())),
	}),
	'dataHistory.restore': z.looseObject({
		batch_id: replyId.nullish(),
		launched: z
			.array(
				z.looseObject({
					entity_name: z.string().nullish(),
					operation_id: replyId.nullish(),
				}),
			)
			.nullish(),
		skipped_entities: z.array(z.string().nullable()).nullish(),
	}),
	'dataHistory.getRestore': z.looseObject({
		operations: z
			.array(
				z.looseObject({
					operation_id: replyId.nullish(),
					entity_name: z.string().nullish(),
					status: z.string().nullish(),
					counts: z
						.looseObject({
							reverted: z.union([z.number(), z.string()]).nullish(),
							deleted: z.union([z.number(), z.string()]).nullish(),
							reinserted: z.union([z.number(), z.string()]).nullish(),
						})
						.nullish(),
					pre_restore_checkpoint_id: replyId.nullable().nullish(),
					error: z.string().nullable().nullish(),
				}),
			)
			.nullish(),
		restore_to: z.string().nullable().nullish(),
		undo_checkpoint_id: replyId.nullable().nullish(),
		account_id: replyId.nullable().nullish(),
	}),
	'users.list': z.array(
		z.looseObject({
			id: replyId.nullable().nullish(),
			email: z.string().nullable().nullish(),
			full_name: z.string().nullable().nullish(),
			role: z.string().nullable().nullish(),
			collaborator_role: z.string().nullable().nullish(),
			created_date: z.string().nullable().nullish(),
			updated_date: z.string().nullable().nullish(),
			_file_links: z
				.union([
					z.looseObject({
						metadata: z
							.record(
								z.string(),
								z.looseObject({
									name: z.string().nullish(),
									content_type: z.string().nullish(),
								}),
							)
							.nullish(),
						expires_at: z.string().nullish(),
						fields: z
							.record(z.string(), z.union([z.string(), z.array(z.string())]))
							.nullish(),
					}),
					z.json(),
				])
				.nullish(),
		}),
	),
	'users.count': z.looseObject({
		count: z.union([z.number(), z.string()]).nullish(),
	}),
	'users.get': z.looseObject({
		id: identifier,
		email: z.string().nullable().nullish(),
		full_name: z.string().nullable().nullish(),
		role: z.string().nullable().nullish(),
		collaborator_role: z.string().nullable().nullish(),
		created_date: z.string().nullable().nullish(),
		updated_date: z.string().nullable().nullish(),
		_file_links: z
			.union([
				z.looseObject({
					metadata: z
						.record(
							z.string(),
							z.looseObject({
								name: z.string().nullish(),
								content_type: z.string().nullish(),
							}),
						)
						.nullish(),
					expires_at: z.string().nullish(),
					fields: z
						.record(z.string(), z.union([z.string(), z.array(z.string())]))
						.nullish(),
				}),
				z.json(),
			])
			.nullish(),
	}),
	'users.setRole': z.looseObject({
		id: identifier,
		email: z.string().nullable().nullish(),
		full_name: z.string().nullable().nullish(),
		role: z.string().nullable().nullish(),
		collaborator_role: z.string().nullable().nullish(),
		created_date: z.string().nullable().nullish(),
		updated_date: z.string().nullable().nullish(),
		_file_links: z
			.union([
				z.looseObject({
					metadata: z
						.record(
							z.string(),
							z.looseObject({
								name: z.string().nullish(),
								content_type: z.string().nullish(),
							}),
						)
						.nullish(),
					expires_at: z.string().nullish(),
					fields: z
						.record(z.string(), z.union([z.string(), z.array(z.string())]))
						.nullish(),
				}),
				z.json(),
			])
			.nullish(),
	}),
	'users.remove': z.looseObject({ success: z.boolean().nullish() }),
	'users.invite': z.looseObject({
		results: z.array(
			z.looseObject({
				email: z.string().nullish(),
				success: z.boolean().nullish(),
				error: z.string().nullable().nullish(),
				error_code: z.string().nullable().nullish(),
				has_pending_invitation: z.boolean().nullable().nullish(),
				email_resent: z.boolean().nullable().nullish(),
			}),
		),
	}),
	'users.provision': z.looseObject({
		status: z.string().nullish(),
		email: z.string().nullish(),
		role: z.string().nullish(),
	}),
	'users.deprovision': z.looseObject({
		status: z.string().nullish(),
		email: z.string().nullish(),
	}),
	'collaborators.list': z.array(
		z.looseObject({
			id: replyId.nullish(),
			email: z.string().nullish(),
			full_name: z.string().nullable().nullish(),
			profile_image_url: z.string().nullable().nullish(),
			profile_slug: z.string().nullable().nullish(),
			is_owner: z.boolean().nullish(),
			is_pending: z.boolean().nullish(),
			is_guest: z.boolean().nullish(),
			collaborator_source: z.string().nullable().nullish(),
		}),
	),
	'collaborators.remove': z.looseObject({ success: z.boolean().nullish() }),
	'accessRequests.list': z.array(
		z.looseObject({
			id: replyId.nullish(),
			app_id: replyId.nullish(),
			email: z.string().nullish(),
			full_name: z.string().nullable().nullish(),
			role: z.string().nullish(),
			status: z.string().nullish(),
			requested_at: z.string().nullish(),
			reviewed_at: z.string().nullable().nullish(),
			data: z.record(z.string(), z.json()).nullish(),
		}),
	),
	'accessRequests.decide': z.looseObject({
		success: z.boolean().nullish(),
		message: z.string().nullish(),
		access_request: z
			.looseObject({
				id: replyId.nullish(),
				app_id: replyId.nullish(),
				email: z.string().nullish(),
				status: z.string().nullish(),
			})
			.nullish(),
	}),
	'groupShares.list': z.looseObject({
		shares: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					group_id: replyId.nullish(),
					group_name: z.string().nullable().nullish(),
					group_source: z.string().nullable().nullish(),
					member_count: z.union([z.number(), z.string()]).nullish(),
					unresolved_count: z.union([z.number(), z.string()]).nullish(),
					role: z.string().nullable().nullish(),
					created_by: z.string().nullable().nullish(),
					created_date: z.string().nullable().nullish(),
				}),
			)
			.nullish(),
	}),
	'groupShares.create': z.looseObject({
		results: z.array(
			z.looseObject({
				group_id: replyId.nullish(),
				success: z.boolean().nullish(),
				error: z.string().nullable().nullish(),
			}),
		),
	}),
	'groupShares.update': z.looseObject({
		id: identifier,
		role: z.string().nullable().nullish(),
	}),
	'groupShares.remove': z.looseObject({ success: z.boolean().nullish() }),
	'ownership.getPending': z.looseObject({
		transfer: z
			.looseObject({
				id: replyId.nullish(),
				app_id: replyId.nullish(),
				new_owner_email: z.string().nullish(),
				status: z.string().nullish(),
				expires_at: z.string().nullish(),
			})
			.nullable()
			.nullish(),
	}),
	'ownership.check': z.looseObject({
		can_send: z.boolean().nullish(),
		recipient_status: z.string().nullish(),
		blockers: z
			.array(
				z.looseObject({
					code: z.string().nullish(),
					severity: z.string().nullish(),
					message: z.string().nullish(),
					field: z.string().nullable().nullish(),
					details: z.record(z.string(), z.json()).nullish(),
				}),
			)
			.nullish(),
		warnings: z
			.array(
				z.looseObject({
					code: z.string().nullish(),
					severity: z.string().nullish(),
					message: z.string().nullish(),
					field: z.string().nullable().nullish(),
					details: z.record(z.string(), z.json()).nullish(),
				}),
			)
			.nullish(),
		transfer_package: z
			.looseObject({
				mode: z.string().nullish(),
				app: z
					.looseObject({
						id: replyId.nullish(),
						name: z.string().nullish(),
						source_workspace_id: replyId.nullable().nullish(),
						source_owner_id: replyId.nullish(),
					})
					.nullish(),
				recipient_email: z.string().nullish(),
				existing_account_required: z.boolean().nullish(),
				target_workspace: z.string().nullish(),
				active_integration_count: z.union([z.number(), z.string()]).nullish(),
				integrations: z
					.array(
						z.looseObject({
							integration_type: z.string().nullish(),
							display_name: z.string().nullish(),
							status: z.string().nullish(),
							can_keep_connected: z.boolean().nullish(),
						}),
					)
					.nullish(),
				secrets: z
					.array(
						z.looseObject({
							secret_name: z.string().nullish(),
							has_value: z.boolean().nullish(),
						}),
					)
					.nullish(),
				has_google_ads_account: z.boolean().nullish(),
			})
			.nullish(),
		instant_transfer_allowed: z.boolean().nullish(),
	}),
	'ownership.start': z.looseObject({
		id: identifier,
		app_id: replyId.nullish(),
		new_owner_email: z.string().nullish(),
		status: z.string().nullish(),
		expires_at: z.string().nullish(),
	}),
	'ownership.transferToMember': z.looseObject({
		app_id: replyId.nullish(),
		app_name: z.string().nullish(),
		app_type: z.string().nullable().nullish(),
		new_owner_id: replyId.nullish(),
		target_workspace_id: replyId.nullable().nullish(),
	}),
	'ownership.cancel': z.looseObject({
		id: identifier,
		status: z.string().nullish(),
	}),
	'workflows.list': z.array(
		z.looseObject({
			run_accounting_available: z.boolean().nullish(),
			social_post: z
				.looseObject({
					platform: z.string().nullish(),
					title: z.string().nullish(),
					body: z.string().nullish(),
					hashtags: z.array(z.string().nullable()).nullish(),
				})
				.nullish(),
			id: replyId.nullish(),
			app_id: replyId.nullish(),
			file_key: z.string().nullable().nullish(),
			name: z.string().nullish(),
			description: z.string().nullable().nullish(),
			status: z.string().nullish(),
			status_reason: z.string().nullable().nullish(),
			trigger: z.record(z.string(), z.json()).nullish(),
			trigger_missing: z.boolean().nullish(),
			total_runs: z.union([z.number(), z.string()]).nullish(),
			consecutive_failures: z.union([z.number(), z.string()]).nullish(),
			last_run_at: z.string().nullable().nullish(),
			last_run_status: z.string().nullable().nullish(),
			content_state: z.string().nullable().nullish(),
			content_state_detail: z.string().nullable().nullish(),
			content_revision: z.string().nullable().nullish(),
			runtime_available: z.boolean().nullish(),
			created_date: z.string().nullable().nullish(),
			updated_date: z.string().nullable().nullish(),
		}),
	),
	'workflows.get': z.looseObject({
		setup_status: z
			.looseObject({
				missing_connectors: z.array(z.string().nullable()).nullish(),
				missing_secret_names: z.array(z.string().nullable()).nullish(),
				missing_workspace_app_access: z.boolean().nullish(),
				setup_check_failed: z.boolean().nullish(),
				setup_check_blocker: z.string().nullable().nullish(),
			})
			.nullish(),
		run_accounting_available: z.boolean().nullish(),
		social_post: z
			.looseObject({
				platform: z.string().nullish(),
				title: z.string().nullish(),
				body: z.string().nullish(),
				hashtags: z.array(z.string().nullable()).nullish(),
			})
			.nullish(),
		id: identifier,
		app_id: replyId.nullish(),
		file_key: z.string().nullable().nullish(),
		name: z.string().nullish(),
		description: z.string().nullable().nullish(),
		status: z.string().nullish(),
		status_reason: z.string().nullable().nullish(),
		current_version_id: replyId.nullable().nullish(),
		trigger: z.record(z.string(), z.json()).nullish(),
		trigger_missing: z.boolean().nullish(),
		app_type_context: z.record(z.string(), z.json()).nullable().nullish(),
		last_run_at: z.string().nullable().nullish(),
		last_run_status: z.string().nullable().nullish(),
		consecutive_failures: z.union([z.number(), z.string()]).nullish(),
		total_runs: z.union([z.number(), z.string()]).nullish(),
		successful_runs: z.union([z.number(), z.string()]).nullish(),
		failed_runs: z.union([z.number(), z.string()]).nullish(),
		created_date: z.string().nullable().nullish(),
		updated_date: z.string().nullable().nullish(),
		created_by: z.string().nullable().nullish(),
		content_state: z.string().nullable().nullish(),
		content_state_detail: z.string().nullable().nullish(),
		content_revision: z.string().nullable().nullish(),
		runtime_available: z.boolean().nullish(),
		definition: z.record(z.string(), z.json()).nullable().nullish(),
	}),
	'workflows.validate': z.looseObject({
		valid: z.boolean().nullish(),
		warnings: z.array(z.record(z.string(), z.json())).nullish(),
		errors: z.array(z.record(z.string(), z.json())).nullish(),
		supported_task_types: z.array(z.string().nullable()).nullish(),
		available_activities: z.array(z.string().nullable()).nullish(),
	}),
	'workflows.create': z.looseObject({
		setup_status: z
			.looseObject({
				missing_connectors: z.array(z.string().nullable()).nullish(),
				missing_secret_names: z.array(z.string().nullable()).nullish(),
				missing_workspace_app_access: z.boolean().nullish(),
				setup_check_failed: z.boolean().nullish(),
				setup_check_blocker: z.string().nullable().nullish(),
			})
			.nullish(),
		run_accounting_available: z.boolean().nullish(),
		social_post: z
			.looseObject({
				platform: z.string().nullish(),
				title: z.string().nullish(),
				body: z.string().nullish(),
				hashtags: z.array(z.string().nullable()).nullish(),
			})
			.nullish(),
		id: identifier,
		app_id: replyId.nullish(),
		file_key: z.string().nullable().nullish(),
		name: z.string().nullish(),
		description: z.string().nullable().nullish(),
		status: z.string().nullish(),
		status_reason: z.string().nullable().nullish(),
		current_version_id: replyId.nullable().nullish(),
		trigger: z.record(z.string(), z.json()).nullish(),
		trigger_missing: z.boolean().nullish(),
		app_type_context: z.record(z.string(), z.json()).nullable().nullish(),
		last_run_at: z.string().nullable().nullish(),
		last_run_status: z.string().nullable().nullish(),
		consecutive_failures: z.union([z.number(), z.string()]).nullish(),
		total_runs: z.union([z.number(), z.string()]).nullish(),
		successful_runs: z.union([z.number(), z.string()]).nullish(),
		failed_runs: z.union([z.number(), z.string()]).nullish(),
		created_date: z.string().nullable().nullish(),
		updated_date: z.string().nullable().nullish(),
		created_by: z.string().nullable().nullish(),
		content_state: z.string().nullable().nullish(),
		content_state_detail: z.string().nullable().nullish(),
		content_revision: z.string().nullable().nullish(),
		runtime_available: z.boolean().nullish(),
		definition: z.record(z.string(), z.json()).nullable().nullish(),
	}),
	'workflows.update': z.looseObject({
		setup_status: z
			.looseObject({
				missing_connectors: z.array(z.string().nullable()).nullish(),
				missing_secret_names: z.array(z.string().nullable()).nullish(),
				missing_workspace_app_access: z.boolean().nullish(),
				setup_check_failed: z.boolean().nullish(),
				setup_check_blocker: z.string().nullable().nullish(),
			})
			.nullish(),
		run_accounting_available: z.boolean().nullish(),
		social_post: z
			.looseObject({
				platform: z.string().nullish(),
				title: z.string().nullish(),
				body: z.string().nullish(),
				hashtags: z.array(z.string().nullable()).nullish(),
			})
			.nullish(),
		id: identifier,
		app_id: replyId.nullish(),
		file_key: z.string().nullable().nullish(),
		name: z.string().nullish(),
		description: z.string().nullable().nullish(),
		status: z.string().nullish(),
		status_reason: z.string().nullable().nullish(),
		current_version_id: replyId.nullable().nullish(),
		trigger: z.record(z.string(), z.json()).nullish(),
		trigger_missing: z.boolean().nullish(),
		app_type_context: z.record(z.string(), z.json()).nullable().nullish(),
		last_run_at: z.string().nullable().nullish(),
		last_run_status: z.string().nullable().nullish(),
		consecutive_failures: z.union([z.number(), z.string()]).nullish(),
		total_runs: z.union([z.number(), z.string()]).nullish(),
		successful_runs: z.union([z.number(), z.string()]).nullish(),
		failed_runs: z.union([z.number(), z.string()]).nullish(),
		created_date: z.string().nullable().nullish(),
		updated_date: z.string().nullable().nullish(),
		created_by: z.string().nullable().nullish(),
		content_state: z.string().nullable().nullish(),
		content_state_detail: z.string().nullable().nullish(),
		content_revision: z.string().nullable().nullish(),
		runtime_available: z.boolean().nullish(),
		definition: z.record(z.string(), z.json()).nullable().nullish(),
	}),
	'workflows.archive': z.looseObject({
		status: z.string().nullish(),
		workflow_id: replyId.nullish(),
	}),
	'workflows.restore': z.looseObject({
		workflow_id: replyId.nullish(),
		status: z.string().nullish(),
		message: z.string().nullable().nullish(),
	}),
	'workflows.setStatus': z.looseObject({
		workflow_id: replyId.nullish(),
		status: z.string().nullish(),
		message: z.string().nullable().nullish(),
	}),
	'workflows.run': z.looseObject({
		status: z.string().nullish(),
		message: z.string().nullish(),
		run_id: replyId.nullable().nullish(),
	}),
	'workflows.listAllRuns': z.array(
		z.looseObject({
			run_id: replyId.nullish(),
			workflow_id: replyId.nullish(),
			workflow_name: z.string().nullish(),
			trigger_type: z.string().nullish(),
			status: z.string().nullish(),
			started_at: z.string().nullable().nullish(),
			completed_at: z.string().nullable().nullish(),
			duration_ms: z.union([z.number(), z.string()]).nullish(),
			steps_count: z.union([z.number(), z.string()]).nullish(),
			error_message: z.string().nullable().nullish(),
			is_test_run: z.boolean().nullish(),
			credits_consumed: z.union([z.number(), z.string()]).nullish(),
			status_reason: z.string().nullish(),
			decision: z.string().nullish(),
		}),
	),
	'workflows.listRuns': z.array(
		z.looseObject({
			run_id: replyId.nullish(),
			workflow_id: replyId.nullish(),
			workflow_name: z.string().nullish(),
			trigger_type: z.string().nullish(),
			status: z.string().nullish(),
			started_at: z.string().nullable().nullish(),
			completed_at: z.string().nullable().nullish(),
			duration_ms: z.union([z.number(), z.string()]).nullish(),
			steps_count: z.union([z.number(), z.string()]).nullish(),
			error_message: z.string().nullable().nullish(),
			is_test_run: z.boolean().nullish(),
			credits_consumed: z.union([z.number(), z.string()]).nullish(),
			status_reason: z.string().nullish(),
			decision: z.string().nullish(),
		}),
	),
	'workflows.getRun': z.looseObject({
		run_id: replyId.nullish(),
		workflow_id: replyId.nullish(),
		workflow_name: z.string().nullish(),
		trigger_type: z.string().nullish(),
		status: z.string().nullish(),
		started_at: z.string().nullable().nullish(),
		completed_at: z.string().nullable().nullish(),
		duration_ms: z.union([z.number(), z.string()]).nullish(),
		steps_count: z.union([z.number(), z.string()]).nullish(),
		error_message: z.string().nullable().nullish(),
		is_test_run: z.boolean().nullish(),
		ai_analysis: z.string().nullable().nullish(),
		steps: z.array(z.record(z.string(), z.json())).nullish(),
		credits_consumed: z.union([z.number(), z.string()]).nullish(),
		status_reason: z.string().nullish(),
		decision: z.string().nullish(),
		definition_version_id: replyId.nullish(),
		approved_by_name: z.string().nullable().nullish(),
	}),
	'workflows.cancelRun': z.looseObject({
		status: z.string().nullish(),
		run_id: replyId.nullish(),
	}),
	'workflows.getStats': z.array(
		z.looseObject({
			workflow_id: replyId.nullish(),
			total: z.union([z.number(), z.string()]).nullish(),
			completed: z.union([z.number(), z.string()]).nullish(),
			failed: z.union([z.number(), z.string()]).nullish(),
			cancelled: z.union([z.number(), z.string()]).nullish(),
			avg_duration_ms: z.union([z.number(), z.string()]).nullish(),
			last_run_at: z.string().nullable().nullish(),
			last_run_status: z.string().nullish(),
		}),
	),
	'workflows.listVersions': z.array(
		z.looseObject({
			version_id: replyId.nullish(),
			workflow_id: replyId.nullish(),
			created_by: z.string().nullable().nullish(),
			change_summary: z.string().nullable().nullish(),
			created_date: z.string().nullable().nullish(),
		}),
	),
	'workflows.getVersion': z.looseObject({
		version_id: replyId.nullish(),
		definition: z.record(z.string(), z.json()).nullish(),
	}),
	'domains.list': z.array(
		z.looseObject({
			id: replyId.nullish(),
			domain: z.string().nullish(),
			app_id: replyId.nullish(),
			disabled: z.boolean().nullish(),
			last_status_check: z.string().nullable().nullish(),
			last_status_payload: z
				.looseObject({ verificationStatus: z.string().nullable().nullish() })
				.nullish(),
			last_dns_check: z
				.looseObject({
					verdict: z.string().nullish(),
					record_to_add: z.record(z.string(), z.json()).nullable().nullish(),
					taken_by_another_platform: z.boolean().nullish(),
					checked_at: z.string().nullish(),
				})
				.nullish(),
			redirect_target_domain: z.string().nullable().nullish(),
			provider_id: replyId.nullable().nullish(),
			dns_verified: z.boolean().nullish(),
		}),
	),
	'domains.get': z.looseObject({
		id: identifier,
		domain: z.string().nullish(),
		app_id: replyId.nullish(),
		disabled: z.boolean().nullish(),
		last_status_check: z.string().nullable().nullish(),
		last_status_payload: z
			.looseObject({ verificationStatus: z.string().nullable().nullish() })
			.nullish(),
		last_dns_check: z
			.looseObject({
				verdict: z.string().nullish(),
				record_to_add: z.record(z.string(), z.json()).nullable().nullish(),
				taken_by_another_platform: z.boolean().nullish(),
				checked_at: z.string().nullish(),
			})
			.nullish(),
		redirect_target_domain: z.string().nullable().nullish(),
		provider_id: replyId.nullable().nullish(),
	}),
	'domains.checkAvailability': z.looseObject({
		query: z.string().nullish(),
		results: z.array(
			z.looseObject({
				domain: z.string().nullish(),
				available: z.boolean().nullish(),
				reason: z.string().nullable().nullish(),
			}),
		),
	}),
	'domains.listDnsRecords': z.looseObject({
		records: z.array(
			z.looseObject({
				type: z.string().nullish(),
				name: z.string().nullish(),
				value: z.string().nullish(),
				ttl: z.union([z.number(), z.string()]).nullish(),
			}),
		),
		pagination: z
			.looseObject({
				total: z.union([z.number(), z.string()]).nullish(),
				next_cursor: z.string().nullable().nullish(),
				has_more: z.boolean().nullish(),
			})
			.nullish(),
	}),
	'domains.add': z.looseObject({
		id: identifier,
		domain: z.string().nullish(),
		app_id: replyId.nullish(),
		disabled: z.boolean().nullish(),
		last_status_check: z.string().nullable().nullish(),
		last_status_payload: z
			.looseObject({ verificationStatus: z.string().nullable().nullish() })
			.nullish(),
		last_dns_check: z
			.looseObject({
				verdict: z.string().nullish(),
				record_to_add: z.record(z.string(), z.json()).nullable().nullish(),
				taken_by_another_platform: z.boolean().nullish(),
				checked_at: z.string().nullish(),
			})
			.nullish(),
		redirect_target_domain: z.string().nullable().nullish(),
		provider_id: replyId.nullable().nullish(),
	}),
	'domains.link': z.json(),
	'domains.refreshStatus': z.looseObject({
		id: identifier,
		domain: z.string().nullish(),
		app_id: replyId.nullish(),
		disabled: z.boolean().nullish(),
		last_status_check: z.string().nullable().nullish(),
		last_status_payload: z
			.looseObject({ verificationStatus: z.string().nullable().nullish() })
			.nullish(),
		last_dns_check: z
			.looseObject({
				verdict: z.string().nullish(),
				record_to_add: z.record(z.string(), z.json()).nullable().nullish(),
				taken_by_another_platform: z.boolean().nullish(),
				checked_at: z.string().nullish(),
			})
			.nullish(),
		redirect_target_domain: z.string().nullable().nullish(),
		provider_id: replyId.nullable().nullish(),
	}),
	'domains.unlink': z.looseObject({ message: z.string().nullish() }),
	'domains.setRedirect': z.looseObject({
		id: identifier,
		domain: z.string().nullish(),
		app_id: replyId.nullish(),
		disabled: z.boolean().nullish(),
		last_status_check: z.string().nullable().nullish(),
		last_status_payload: z
			.looseObject({ verificationStatus: z.string().nullable().nullish() })
			.nullish(),
		last_dns_check: z
			.looseObject({
				verdict: z.string().nullish(),
				record_to_add: z.record(z.string(), z.json()).nullable().nullish(),
				taken_by_another_platform: z.boolean().nullish(),
				checked_at: z.string().nullish(),
			})
			.nullish(),
		redirect_target_domain: z.string().nullable().nullish(),
		provider_id: replyId.nullable().nullish(),
	}),
	'domains.remove': z.looseObject({ message: z.string().nullish() }),
	'domains.listRegistrations': z.looseObject({
		registrations: z
			.array(
				z.looseObject({
					domain_id: replyId.nullish(),
					domain: z.string().nullish(),
					can_manage: z.boolean().nullable().nullish(),
					expires_at: z.string().nullable().nullish(),
					auto_renew: z.boolean().nullable().nullish(),
				}),
			)
			.nullish(),
		pagination: z
			.looseObject({
				total: z.union([z.number(), z.string()]).nullish(),
				next_cursor: z.string().nullable().nullish(),
				has_more: z.boolean().nullish(),
			})
			.nullish(),
	}),
	'domains.setAutoRenew': z.null(),
	'redirects.list': z.array(
		z.looseObject({
			id: replyId.nullish(),
			source_path: z.string().nullish(),
			target_path: z.string().nullish(),
			match_type: z.string().nullish(),
		}),
	),
	'redirects.create': z.looseObject({
		id: identifier,
		source_path: z.string().nullish(),
		target_path: z.string().nullish(),
		match_type: z.string().nullish(),
	}),
	'redirects.update': z.looseObject({
		id: identifier,
		source_path: z.string().nullish(),
		target_path: z.string().nullish(),
		match_type: z.string().nullish(),
	}),
	'redirects.remove': z.null(),
	'emailDomains.list': z.looseObject({
		email_domains: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					domain: z.string().nullish(),
					sender_name: z.string().nullish(),
					from_email: z.string().nullish(),
					configuration_status: z.string().nullish(),
					enabled_at: z.string().nullable().nullish(),
					suspended_reason: z.string().nullable().nullish(),
					external: z.boolean().nullish(),
					dns_records: z
						.array(
							z.looseObject({
								type: z.string().nullish(),
								name: z.string().nullish(),
								value: z.string().nullish(),
								ttl: z.union([z.number(), z.string()]).nullish(),
								status: z.string().nullable().nullish(),
							}),
						)
						.nullish(),
					provider_id: replyId.nullable().nullish(),
				}),
			)
			.nullish(),
	}),
	'emailDomains.enable': z.looseObject({
		domain: z.string().nullish(),
		status: z.string().nullish(),
		email_domain_id: replyId.nullish(),
		external: z.boolean().nullish(),
		dns_records: z
			.array(
				z.looseObject({
					type: z.string().nullish(),
					name: z.string().nullish(),
					value: z.string().nullish(),
					ttl: z.union([z.number(), z.string()]).nullish(),
					status: z.string().nullable().nullish(),
				}),
			)
			.nullish(),
		provider_id: replyId.nullable().nullish(),
	}),
	'emailDomains.update': z.looseObject({
		sender_name: z.string().nullish(),
		from_email: z.string().nullish(),
		domain: z.string().nullish(),
		configuration_status: z.string().nullish(),
	}),
	'emailDomains.replace': z.looseObject({
		domain: z.string().nullish(),
		status: z.string().nullish(),
		email_domain_id: replyId.nullish(),
		external: z.boolean().nullish(),
		dns_records: z
			.array(
				z.looseObject({
					type: z.string().nullish(),
					name: z.string().nullish(),
					value: z.string().nullish(),
					ttl: z.union([z.number(), z.string()]).nullish(),
					status: z.string().nullable().nullish(),
				}),
			)
			.nullish(),
	}),
	'emailDomains.retry': z.looseObject({
		domain: z.string().nullish(),
		configuration_status: z.string().nullish(),
		last_check: z.string().nullable().nullish(),
	}),
	'emailDomains.disable': z.record(z.string(), z.json()),
	'emails.list': z.array(
		z.looseObject({
			id: replyId.nullish(),
			app_id: replyId.nullish(),
			name: z.string().nullish(),
			created_date: z.string().nullish(),
			updated_date: z.string().nullish(),
		}),
	),
	'emails.get': z.looseObject({
		id: identifier,
		app_id: replyId.nullish(),
		name: z.string().nullish(),
		created_date: z.string().nullish(),
		updated_date: z.string().nullish(),
		html: z.string().nullish(),
	}),
	'emails.getStats': z.looseObject({
		days: z.union([z.number(), z.string()]).nullish(),
		templates: z
			.array(
				z.looseObject({
					template_key: z.string().nullish(),
					totals: z
						.looseObject({
							sent: z.union([z.number(), z.string()]).nullish(),
							delivered: z.union([z.number(), z.string()]).nullish(),
							opened: z.union([z.number(), z.string()]).nullish(),
							clicked: z.union([z.number(), z.string()]).nullish(),
							bounced: z.union([z.number(), z.string()]).nullish(),
							spam: z.union([z.number(), z.string()]).nullish(),
							unsubscribed: z.union([z.number(), z.string()]).nullish(),
							delivered_rate: z
								.union([z.number(), z.string()])
								.nullable()
								.nullish(),
							bounce_rate: z
								.union([z.number(), z.string()])
								.nullable()
								.nullish(),
						})
						.nullish(),
					previous_totals: z
						.looseObject({
							sent: z.union([z.number(), z.string()]).nullish(),
							delivered: z.union([z.number(), z.string()]).nullish(),
							opened: z.union([z.number(), z.string()]).nullish(),
							clicked: z.union([z.number(), z.string()]).nullish(),
							bounced: z.union([z.number(), z.string()]).nullish(),
							spam: z.union([z.number(), z.string()]).nullish(),
							unsubscribed: z.union([z.number(), z.string()]).nullish(),
							delivered_rate: z
								.union([z.number(), z.string()])
								.nullable()
								.nullish(),
							bounce_rate: z
								.union([z.number(), z.string()])
								.nullable()
								.nullish(),
						})
						.nullish(),
					daily: z
						.array(
							z.looseObject({
								sent: z.union([z.number(), z.string()]).nullish(),
								delivered: z.union([z.number(), z.string()]).nullish(),
								opened: z.union([z.number(), z.string()]).nullish(),
								clicked: z.union([z.number(), z.string()]).nullish(),
								bounced: z.union([z.number(), z.string()]).nullish(),
								spam: z.union([z.number(), z.string()]).nullish(),
								unsubscribed: z.union([z.number(), z.string()]).nullish(),
								day: z.string().nullish(),
							}),
						)
						.nullish(),
					tracked: z.boolean().nullish(),
				}),
			)
			.nullish(),
		totals: z
			.looseObject({
				sent: z.union([z.number(), z.string()]).nullish(),
				delivered: z.union([z.number(), z.string()]).nullish(),
				opened: z.union([z.number(), z.string()]).nullish(),
				clicked: z.union([z.number(), z.string()]).nullish(),
				bounced: z.union([z.number(), z.string()]).nullish(),
				spam: z.union([z.number(), z.string()]).nullish(),
				unsubscribed: z.union([z.number(), z.string()]).nullish(),
				delivered_rate: z.union([z.number(), z.string()]).nullable().nullish(),
				bounce_rate: z.union([z.number(), z.string()]).nullable().nullish(),
			})
			.nullish(),
		previous_totals: z
			.looseObject({
				sent: z.union([z.number(), z.string()]).nullish(),
				delivered: z.union([z.number(), z.string()]).nullish(),
				opened: z.union([z.number(), z.string()]).nullish(),
				clicked: z.union([z.number(), z.string()]).nullish(),
				bounced: z.union([z.number(), z.string()]).nullish(),
				spam: z.union([z.number(), z.string()]).nullish(),
				unsubscribed: z.union([z.number(), z.string()]).nullish(),
				delivered_rate: z.union([z.number(), z.string()]).nullable().nullish(),
				bounce_rate: z.union([z.number(), z.string()]).nullable().nullish(),
			})
			.nullish(),
		daily: z
			.array(
				z.looseObject({
					sent: z.union([z.number(), z.string()]).nullish(),
					delivered: z.union([z.number(), z.string()]).nullish(),
					opened: z.union([z.number(), z.string()]).nullish(),
					clicked: z.union([z.number(), z.string()]).nullish(),
					bounced: z.union([z.number(), z.string()]).nullish(),
					spam: z.union([z.number(), z.string()]).nullish(),
					unsubscribed: z.union([z.number(), z.string()]).nullish(),
					day: z.string().nullish(),
				}),
			)
			.nullish(),
		next_cursor: z.string().nullable().nullish(),
	}),
	'emails.previewSystem': z.looseObject({
		type: z.string().nullish(),
		subject: z.string().nullish(),
		html: z.string().nullish(),
		authored_template_id: replyId.nullable().nullish(),
		authored_status: z.string().nullable().nullish(),
	}),
	'emails.customizeSystem': z.looseObject({
		template_id: replyId.nullish(),
		name: z.string().nullish(),
		created: z.boolean().nullish(),
	}),
	'emails.sendTest': z.looseObject({ sent_to: z.string().nullish() }),
	'emails.remove': z.looseObject({ deleted: z.string().nullish() }),
	'analytics.listEvents': z.looseObject({
		event_names: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					count: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
	}),
	'analytics.listProperties': z.looseObject({
		event_name: z.string().nullish(),
		property_keys: z.array(z.string().nullable()).nullish(),
	}),
	'analytics.query': z.looseObject({
		total: z.union([z.number(), z.string()]).nullish(),
		events: z
			.array(
				z.looseObject({
					event_id: replyId.nullish(),
					event_name: z.string().nullish(),
					timestamp: z.string().nullish(),
					user_id: replyId.nullable().nullish(),
					session_id: replyId.nullable().nullish(),
					page_url: z.string().nullable().nullish(),
					properties: z.record(z.string(), z.json()).nullish(),
					metadata: z
						.looseObject({
							device_type: z.string().nullable().nullish(),
							os: z.string().nullable().nullish(),
							country: z.string().nullable().nullish(),
							is_preview: z.boolean().nullable().nullish(),
							is_builder: z.boolean().nullable().nullish(),
							is_bot: z.boolean().nullable().nullish(),
							host: z.string().nullable().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		has_more: z.boolean().nullish(),
		next_offset: z.union([z.number(), z.string()]).nullable().nullish(),
	}),
	'analytics.getTimeseries': z.looseObject({
		event_name: z.string().nullable().nullish(),
		bucket_interval: z.union([z.number(), z.string()]).nullish(),
		bucket_count: z.union([z.number(), z.string()]).nullish(),
		totals: z.record(z.string(), z.union([z.number(), z.string()])).nullish(),
		buckets: z
			.array(
				z.looseObject({
					bucket: z.string().nullish(),
					metrics: z
						.record(z.string(), z.union([z.number(), z.string()]))
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'analytics.getBreakdown': z.looseObject({
		event_name: z.string().nullable().nullish(),
		group_count: z.union([z.number(), z.string()]).nullish(),
		totals: z.record(z.string(), z.union([z.number(), z.string()])).nullish(),
		groups: z
			.array(
				z.looseObject({
					group: z.string().nullable().nullish(),
					metrics: z
						.record(z.string(), z.union([z.number(), z.string()]))
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'analytics.getUserStats': z.looseObject({
		active_users: z.union([z.number(), z.string()]).nullish(),
		live_users: z.union([z.number(), z.string()]).nullish(),
		inactive_7d: z.union([z.number(), z.string()]).nullish(),
		inactive_30d: z.union([z.number(), z.string()]).nullish(),
	}),
	'seo.getSettings': z.looseObject({
		result: z
			.looseObject({
				seo_disabled: z.boolean().nullish(),
				platform_meta_injection_enabled: z.boolean().nullish(),
				platform_jsonld_injection_enabled: z.boolean().nullish(),
				robots_txt_enabled: z.boolean().nullish(),
				sitemap_xml_enabled: z.boolean().nullish(),
				llms_txt_enabled: z.boolean().nullish(),
				ai_crawlers_enabled: z.boolean().nullish(),
				synthesized_breadcrumb_enabled: z.boolean().nullish(),
				canonical_url: z.string().nullable().nullish(),
				home_title: z.string().nullable().nullish(),
				home_description: z.string().nullable().nullish(),
				content_query_params: z.array(z.string().nullable()).nullish(),
				custom_json_ld: z
					.array(z.record(z.string(), z.json()))
					.nullable()
					.nullish(),
				website_schema: z.record(z.string(), z.json()).nullable().nullish(),
				organization_schema: z
					.record(z.string(), z.json())
					.nullable()
					.nullish(),
				breadcrumb_schema: z.record(z.string(), z.json()).nullable().nullish(),
				faq_schema: z.record(z.string(), z.json()).nullable().nullish(),
				pages: z
					.record(
						z.string(),
						z.looseObject({
							title: z.string().nullable().nullish(),
							description: z.string().nullable().nullish(),
							og_image: z.string().nullable().nullish(),
							noindex: z.boolean().nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		page_names: z.array(z.string().nullable()).nullish(),
	}),
	'seo.getScore': z.looseObject({
		result: z
			.looseObject({
				overall: z.union([z.number(), z.string()]).nullish(),
				grade: z.string().nullish(),
				failures: z.union([z.number(), z.string()]).nullish(),
				warnings: z.union([z.number(), z.string()]).nullish(),
				scanned_at: z.string().nullish(),
			})
			.nullable()
			.nullish(),
	}),
	'seo.getLastScan': z.looseObject({
		result: z
			.looseObject({
				score: z
					.looseObject({
						overall: z.union([z.number(), z.string()]).nullish(),
						grade: z.string().nullish(),
						categories: z
							.record(
								z.string(),
								z.looseObject({
									score: z.union([z.number(), z.string()]).nullish(),
									passed: z.union([z.number(), z.string()]).nullish(),
									warnings: z.union([z.number(), z.string()]).nullish(),
									failures: z.union([z.number(), z.string()]).nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				checks: z
					.array(
						z.looseObject({
							id: replyId.nullish(),
							category: z.string().nullish(),
							title: z.string().nullish(),
							status: z.string().nullish(),
							description: z.string().nullish(),
							details: z
								.array(
									z.looseObject({
										issue: z.string().nullish(),
										page: z.string().nullish(),
									}),
								)
								.nullish(),
							fix_action: z
								.looseObject({
									type: z.string().nullish(),
									label: z.string().nullish(),
									params: z.record(z.string(), z.json()).nullish(),
								})
								.nullable()
								.nullish(),
							info_only: z.boolean().nullish(),
						}),
					)
					.nullish(),
				scanned_at: z.string().nullish(),
			})
			.nullish(),
	}),
	'seo.scan': z.looseObject({
		result: z
			.looseObject({
				score: z
					.looseObject({
						overall: z.union([z.number(), z.string()]).nullish(),
						grade: z.string().nullish(),
						categories: z
							.record(
								z.string(),
								z.looseObject({
									score: z.union([z.number(), z.string()]).nullish(),
									passed: z.union([z.number(), z.string()]).nullish(),
									warnings: z.union([z.number(), z.string()]).nullish(),
									failures: z.union([z.number(), z.string()]).nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				checks: z
					.array(
						z.looseObject({
							id: replyId.nullish(),
							category: z.string().nullish(),
							title: z.string().nullish(),
							status: z.string().nullish(),
							description: z.string().nullish(),
							details: z
								.array(
									z.looseObject({
										issue: z.string().nullish(),
										page: z.string().nullish(),
									}),
								)
								.nullish(),
							fix_action: z
								.looseObject({
									type: z.string().nullish(),
									label: z.string().nullish(),
									params: z.record(z.string(), z.json()).nullish(),
								})
								.nullable()
								.nullish(),
							info_only: z.boolean().nullish(),
						}),
					)
					.nullish(),
				scanned_at: z.string().nullish(),
			})
			.nullish(),
	}),
	'seo.fix': z.looseObject({
		result: z
			.looseObject({
				success: z.boolean().nullish(),
				message: z.string().nullish(),
				redirect: z.string().nullable().nullish(),
			})
			.nullish(),
	}),
	'seo.updateSettings': z.looseObject({
		result: z
			.looseObject({
				seo_disabled: z.boolean().nullish(),
				platform_meta_injection_enabled: z.boolean().nullish(),
				platform_jsonld_injection_enabled: z.boolean().nullish(),
				robots_txt_enabled: z.boolean().nullish(),
				sitemap_xml_enabled: z.boolean().nullish(),
				llms_txt_enabled: z.boolean().nullish(),
				ai_crawlers_enabled: z.boolean().nullish(),
				synthesized_breadcrumb_enabled: z.boolean().nullish(),
				canonical_url: z.string().nullable().nullish(),
				home_title: z.string().nullable().nullish(),
				home_description: z.string().nullable().nullish(),
				content_query_params: z.array(z.string().nullable()).nullish(),
				custom_json_ld: z
					.array(z.record(z.string(), z.json()))
					.nullable()
					.nullish(),
				website_schema: z.record(z.string(), z.json()).nullable().nullish(),
				organization_schema: z
					.record(z.string(), z.json())
					.nullable()
					.nullish(),
				breadcrumb_schema: z.record(z.string(), z.json()).nullable().nullish(),
				faq_schema: z.record(z.string(), z.json()).nullable().nullish(),
				pages: z
					.record(
						z.string(),
						z.looseObject({
							title: z.string().nullable().nullish(),
							description: z.string().nullable().nullish(),
							og_image: z.string().nullable().nullish(),
							noindex: z.boolean().nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
	}),
	'seo.updatePage': z.looseObject({
		result: z
			.looseObject({
				title: z.string().nullable().nullish(),
				description: z.string().nullable().nullish(),
				og_image: z.string().nullable().nullish(),
				noindex: z.boolean().nullish(),
			})
			.nullish(),
	}),
	'seo.getSearchPerformance': z.looseObject({
		source: z.string().nullish(),
		days: z.union([z.number(), z.string()]).nullable().nullish(),
		totals: z
			.looseObject({
				clicks: z.union([z.number(), z.string()]).nullish(),
				impressions: z.union([z.number(), z.string()]).nullish(),
				ctr: z.union([z.number(), z.string()]).nullish(),
				position: z.union([z.number(), z.string()]).nullish(),
			})
			.nullable()
			.nullish(),
		previous_totals: z
			.looseObject({
				clicks: z.union([z.number(), z.string()]).nullish(),
				impressions: z.union([z.number(), z.string()]).nullish(),
				ctr: z.union([z.number(), z.string()]).nullish(),
				position: z.union([z.number(), z.string()]).nullish(),
			})
			.nullable()
			.nullish(),
		top_queries: z
			.array(
				z.looseObject({
					clicks: z.union([z.number(), z.string()]).nullish(),
					impressions: z.union([z.number(), z.string()]).nullish(),
					ctr: z.union([z.number(), z.string()]).nullish(),
					position: z.union([z.number(), z.string()]).nullish(),
					query: z.string().nullish(),
					is_new: z.boolean().nullable().nullish(),
				}),
			)
			.nullish(),
		top_pages: z
			.array(
				z.looseObject({
					clicks: z.union([z.number(), z.string()]).nullish(),
					impressions: z.union([z.number(), z.string()]).nullish(),
					ctr: z.union([z.number(), z.string()]).nullish(),
					position: z.union([z.number(), z.string()]).nullish(),
					page: z.string().nullish(),
				}),
			)
			.nullable()
			.nullish(),
		note: z.string().nullable().nullish(),
		ranked_keywords: z.union([z.number(), z.string()]).nullable().nullish(),
		page1_in_sample: z.union([z.number(), z.string()]).nullable().nullish(),
		top: z
			.array(
				z.looseObject({
					keyword: z.string().nullish(),
					volume: z.union([z.number(), z.string()]).nullable().nullish(),
					difficulty: z.union([z.number(), z.string()]).nullable().nullish(),
					intent: z.string().nullable().nullish(),
					competition: z.string().nullable().nullish(),
					position: z.union([z.number(), z.string()]).nullable().nullish(),
					url: z.string().nullable().nullish(),
					etv: z.union([z.number(), z.string()]).nullable().nullish(),
				}),
			)
			.nullish(),
		cost_usd: z.union([z.number(), z.string()]).nullable().nullish(),
	}),
	'seo.getKeywordIdeas': z.looseObject({
		seed: z.string().nullish(),
		ideas: z
			.array(
				z.looseObject({
					keyword: z.string().nullish(),
					volume: z.union([z.number(), z.string()]).nullable().nullish(),
					difficulty: z.union([z.number(), z.string()]).nullable().nullish(),
					intent: z.string().nullable().nullish(),
					competition: z.string().nullable().nullish(),
				}),
			)
			.nullish(),
		cost_usd: z.union([z.number(), z.string()]).nullish(),
	}),
	'seo.getCompetitorGap': z.looseObject({
		you: z.string().nullish(),
		rival: z.string().nullish(),
		keywords: z
			.array(
				z.looseObject({
					keyword: z.string().nullish(),
					volume: z.union([z.number(), z.string()]).nullable().nullish(),
					difficulty: z.union([z.number(), z.string()]).nullable().nullish(),
					intent: z.string().nullable().nullish(),
					competition: z.string().nullable().nullish(),
					competitor_position: z.union([z.number(), z.string()]).nullish(),
					competitor_url: z.string().nullable().nullish(),
				}),
			)
			.nullish(),
		cost_usd: z.union([z.number(), z.string()]).nullish(),
	}),
	'seo.getTopResults': z.looseObject({
		keyword: z.string().nullish(),
		top10: z
			.array(
				z.looseObject({
					type: z.string().nullable().nullish(),
					position: z.union([z.number(), z.string()]).nullable().nullish(),
					domain: z.string().nullable().nullish(),
					title: z.string().nullable().nullish(),
					url: z.string().nullable().nullish(),
				}),
			)
			.nullish(),
		cost_usd: z.union([z.number(), z.string()]).nullish(),
	}),
	'security.getScan': z.looseObject({
		status: z.string().nullish(),
		result: z
			.looseObject({
				analysis_summary: z.string().nullish(),
				rls_recommendations: z
					.array(
						z.looseObject({
							entity_name: z.string().nullish(),
							description: z.string().nullish(),
							create_rule: z
								.union([z.record(z.string(), z.json()), z.boolean()])
								.nullable()
								.nullish(),
							read_rule: z
								.union([z.record(z.string(), z.json()), z.boolean()])
								.nullable()
								.nullish(),
							update_rule: z
								.union([z.record(z.string(), z.json()), z.boolean()])
								.nullable()
								.nullish(),
							delete_rule: z
								.union([z.record(z.string(), z.json()), z.boolean()])
								.nullable()
								.nullish(),
							file_fields: z.array(z.string().nullable()).nullish(),
							lock_file_fields: z.boolean().nullish(),
							fingerprint: z.string().nullish(),
						}),
					)
					.nullish(),
				hardcoded_secrets: z
					.array(
						z.looseObject({
							file_path: z.string().nullish(),
							description: z.string().nullish(),
							fingerprint: z.string().nullish(),
							kind: z.string().nullable().nullish(),
							severity: z.string().nullable().nullish(),
						}),
					)
					.nullish(),
				backend_functions: z
					.array(
						z.looseObject({
							file_path: z.string().nullish(),
							description: z.string().nullish(),
							fingerprint: z.string().nullish(),
						}),
					)
					.nullish(),
				open_backend_functions: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							file_path: z.string().nullish(),
							service_role: z.boolean().nullish(),
							writes_data: z.boolean().nullish(),
							sends_messages: z.boolean().nullish(),
							uses_ai: z.boolean().nullish(),
							calls_external: z.boolean().nullish(),
							secret_names: z.array(z.string().nullable()).nullish(),
							has_caller_check: z.boolean().nullish(),
							caller_count: z.union([z.number(), z.string()]).nullish(),
							caller_paths: z.array(z.string().nullable()).nullish(),
							severity: z.string().nullable().nullish(),
							findings: z.array(z.json().nullable()).nullish(),
							fingerprint: z.string().nullish(),
						}),
					)
					.nullish(),
				open_public_routes: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							file_path: z.string().nullish(),
							service_role: z.boolean().nullish(),
							writes_data: z.boolean().nullish(),
							sends_messages: z.boolean().nullish(),
							uses_ai: z.boolean().nullish(),
							calls_external: z.boolean().nullish(),
							secret_names: z.array(z.string().nullable()).nullish(),
							has_caller_check: z.boolean().nullish(),
							caller_count: z.union([z.number(), z.string()]).nullish(),
							caller_paths: z.array(z.string().nullable()).nullish(),
							severity: z.string().nullish(),
							fingerprint: z.string().nullish(),
						}),
					)
					.nullish(),
				unlocked_user_fields: z
					.array(
						z.looseObject({
							field: z.string().nullish(),
							declared: z.boolean().nullish(),
							trusted_by: z
								.array(
									z.looseObject({
										entity: z.json().nullish(),
										uses: z.json().nullish(),
									}),
								)
								.nullish(),
							severity: z.string().nullish(),
							self_writes: z.array(z.string().nullable()).nullish(),
							fingerprint: z.string().nullish(),
						}),
					)
					.nullish(),
				exposed_fields: z
					.array(
						z.looseObject({
							entity: z.string().nullish(),
							field: z.string().nullish(),
							reason: z.string().nullish(),
							category: z.string().nullable().nullish(),
							severity: z.string().nullable().nullish(),
							fingerprint: z.string().nullish(),
						}),
					)
					.nullish(),
				dependency_vulnerabilities: z
					.array(
						z.looseObject({
							package_name: z.string().nullish(),
							current_version: z.string().nullish(),
							vulnerable_range: z.string().nullable().nullish(),
							fixed_version: z.string().nullable().nullish(),
							safe_fixed_version: z.string().nullable().nullish(),
							upgrade_candidate: z.string().nullable().nullish(),
							fix_unavailable_reason: z.string().nullable().nullish(),
							vuln_id: replyId.nullish(),
							severity: z.string().nullish(),
							summary: z.string().nullish(),
							advisory_url: z.string().nullish(),
							fingerprint: z.string().nullish(),
						}),
					)
					.nullish(),
				static_code_findings: z
					.array(
						z.looseObject({
							title: z.string().nullish(),
							severity: z.string().nullish(),
							confidence: z.string().nullish(),
							category: z.string().nullish(),
							file_path: z.string().nullish(),
							line_number: z
								.union([z.number(), z.string()])
								.nullable()
								.nullish(),
							evidence: z.string().nullish(),
							attack_scenario: z.string().nullish(),
							impact: z.string().nullish(),
							recommendation: z.string().nullish(),
							standards: z
								.array(
									z.looseObject({
										framework: z.json().nullish(),
										id: z.json().nullish(),
										name: z.json().nullish(),
									}),
								)
								.nullable()
								.nullish(),
							fingerprint: z.string().nullish(),
						}),
					)
					.nullish(),
				header_recommendations: z
					.array(
						z.looseObject({
							flag: z.string().nullish(),
							severity: z.string().nullish(),
							reason_key: z.string().nullish(),
						}),
					)
					.nullish(),
				public_upload_finding: z
					.looseObject({
						files: z.array(z.string().nullable()).nullish(),
						severity: z.string().nullish(),
						state: z.string().nullish(),
						fingerprint: z.string().nullish(),
					})
					.nullish(),
				core_integration_recommendation: z.string().nullable().nullish(),
				creator_email_exposure: z
					.looseObject({
						state: z.string().nullish(),
						severity: z.string().nullish(),
						reads: z
							.array(
								z.looseObject({
									file_path: z.string().nullish(),
									line: z.union([z.number(), z.string()]).nullish(),
								}),
							)
							.nullish(),
					})
					.nullable()
					.nullish(),
				ignored_fingerprints: z.array(z.string().nullable()).nullish(),
				scanned_at: z.string().nullable().nullish(),
			})
			.nullish(),
		static_code_enabled: z.boolean().nullish(),
		stream: z
			.looseObject({
				result: z
					.looseObject({
						analysis_summary: z.string().nullish(),
						rls_recommendations: z
							.array(
								z.looseObject({
									entity_name: z.string().nullish(),
									description: z.string().nullish(),
									create_rule: z
										.union([z.record(z.string(), z.json()), z.boolean()])
										.nullable()
										.nullish(),
									read_rule: z
										.union([z.record(z.string(), z.json()), z.boolean()])
										.nullable()
										.nullish(),
									update_rule: z
										.union([z.record(z.string(), z.json()), z.boolean()])
										.nullable()
										.nullish(),
									delete_rule: z
										.union([z.record(z.string(), z.json()), z.boolean()])
										.nullable()
										.nullish(),
									file_fields: z.array(z.string().nullable()).nullish(),
									lock_file_fields: z.boolean().nullish(),
									fingerprint: z.string().nullish(),
								}),
							)
							.nullish(),
						hardcoded_secrets: z
							.array(
								z.looseObject({
									file_path: z.string().nullish(),
									description: z.string().nullish(),
									fingerprint: z.string().nullish(),
									kind: z.string().nullable().nullish(),
									severity: z.string().nullable().nullish(),
								}),
							)
							.nullish(),
						backend_functions: z
							.array(
								z.looseObject({
									file_path: z.string().nullish(),
									description: z.string().nullish(),
									fingerprint: z.string().nullish(),
								}),
							)
							.nullish(),
						open_backend_functions: z
							.array(
								z.looseObject({
									name: z.string().nullish(),
									file_path: z.string().nullish(),
									service_role: z.boolean().nullish(),
									writes_data: z.boolean().nullish(),
									sends_messages: z.boolean().nullish(),
									uses_ai: z.boolean().nullish(),
									calls_external: z.boolean().nullish(),
									secret_names: z.array(z.json().nullable()).nullish(),
									has_caller_check: z.boolean().nullish(),
									caller_count: z.union([z.number(), z.string()]).nullish(),
									caller_paths: z.array(z.json().nullable()).nullish(),
									severity: z.json().nullable().nullish(),
									findings: z.json().nullable().nullish(),
									fingerprint: z.string().nullish(),
								}),
							)
							.nullish(),
						open_public_routes: z
							.array(
								z.looseObject({
									name: z.string().nullish(),
									file_path: z.string().nullish(),
									service_role: z.boolean().nullish(),
									writes_data: z.boolean().nullish(),
									sends_messages: z.boolean().nullish(),
									uses_ai: z.boolean().nullish(),
									calls_external: z.boolean().nullish(),
									secret_names: z.array(z.json().nullable()).nullish(),
									has_caller_check: z.boolean().nullish(),
									caller_count: z.union([z.number(), z.string()]).nullish(),
									caller_paths: z.array(z.json().nullable()).nullish(),
									severity: z.string().nullish(),
									fingerprint: z.string().nullish(),
								}),
							)
							.nullish(),
						unlocked_user_fields: z
							.array(
								z.looseObject({
									field: z.string().nullish(),
									declared: z.boolean().nullish(),
									trusted_by: z.array(z.json()).nullish(),
									severity: z.string().nullish(),
									self_writes: z.array(z.json().nullable()).nullish(),
									fingerprint: z.string().nullish(),
								}),
							)
							.nullish(),
						exposed_fields: z
							.array(
								z.looseObject({
									entity: z.string().nullish(),
									field: z.string().nullish(),
									reason: z.string().nullish(),
									category: z.json().nullable().nullish(),
									severity: z.json().nullable().nullish(),
									fingerprint: z.string().nullish(),
								}),
							)
							.nullish(),
						dependency_vulnerabilities: z
							.array(
								z.looseObject({
									package_name: z.string().nullish(),
									current_version: z.string().nullish(),
									vulnerable_range: z.string().nullable().nullish(),
									fixed_version: z.string().nullable().nullish(),
									safe_fixed_version: z.string().nullable().nullish(),
									upgrade_candidate: z.string().nullable().nullish(),
									fix_unavailable_reason: z.string().nullable().nullish(),
									vuln_id: replyId.nullish(),
									severity: z.string().nullish(),
									summary: z.string().nullish(),
									advisory_url: z.string().nullish(),
									fingerprint: z.string().nullish(),
								}),
							)
							.nullish(),
						static_code_findings: z
							.array(
								z.looseObject({
									title: z.string().nullish(),
									severity: z.string().nullish(),
									confidence: z.string().nullish(),
									category: z.string().nullish(),
									file_path: z.string().nullish(),
									line_number: z
										.union([z.number(), z.string()])
										.nullable()
										.nullish(),
									evidence: z.string().nullish(),
									attack_scenario: z.string().nullish(),
									impact: z.string().nullish(),
									recommendation: z.string().nullish(),
									standards: z.array(z.json()).nullable().nullish(),
									fingerprint: z.string().nullish(),
								}),
							)
							.nullish(),
						header_recommendations: z
							.array(
								z.looseObject({
									flag: z.string().nullish(),
									severity: z.string().nullish(),
									reason_key: z.string().nullish(),
								}),
							)
							.nullish(),
						public_upload_finding: z
							.looseObject({
								files: z.array(z.string().nullable()).nullish(),
								severity: z.string().nullish(),
								state: z.string().nullish(),
								fingerprint: z.string().nullish(),
							})
							.nullish(),
						core_integration_recommendation: z.string().nullable().nullish(),
						creator_email_exposure: z
							.looseObject({
								state: z.string().nullish(),
								severity: z.string().nullish(),
								reads: z
									.array(
										z.looseObject({
											file_path: z.json().nullish(),
											line: z.json().nullish(),
										}),
									)
									.nullish(),
							})
							.nullable()
							.nullish(),
						ignored_fingerprints: z.array(z.string().nullable()).nullish(),
						scanned_at: z.string().nullable().nullish(),
					})
					.nullish(),
				sections: z.record(z.string(), z.string()).nullish(),
			})
			.nullish(),
		worst_finding: z.string().nullable().nullish(),
	}),
	'security.scan': z.looseObject({
		status: z.string().nullish(),
		result: z
			.looseObject({
				analysis_summary: z.string().nullish(),
				rls_recommendations: z
					.array(
						z.looseObject({
							entity_name: z.string().nullish(),
							description: z.string().nullish(),
							create_rule: z
								.union([z.record(z.string(), z.json()), z.boolean()])
								.nullable()
								.nullish(),
							read_rule: z
								.union([z.record(z.string(), z.json()), z.boolean()])
								.nullable()
								.nullish(),
							update_rule: z
								.union([z.record(z.string(), z.json()), z.boolean()])
								.nullable()
								.nullish(),
							delete_rule: z
								.union([z.record(z.string(), z.json()), z.boolean()])
								.nullable()
								.nullish(),
							file_fields: z.array(z.string().nullable()).nullish(),
							lock_file_fields: z.boolean().nullish(),
							fingerprint: z.string().nullish(),
						}),
					)
					.nullish(),
				hardcoded_secrets: z
					.array(
						z.looseObject({
							file_path: z.string().nullish(),
							description: z.string().nullish(),
							fingerprint: z.string().nullish(),
							kind: z.string().nullable().nullish(),
							severity: z.string().nullable().nullish(),
						}),
					)
					.nullish(),
				backend_functions: z
					.array(
						z.looseObject({
							file_path: z.string().nullish(),
							description: z.string().nullish(),
							fingerprint: z.string().nullish(),
						}),
					)
					.nullish(),
				open_backend_functions: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							file_path: z.string().nullish(),
							service_role: z.boolean().nullish(),
							writes_data: z.boolean().nullish(),
							sends_messages: z.boolean().nullish(),
							uses_ai: z.boolean().nullish(),
							calls_external: z.boolean().nullish(),
							secret_names: z.array(z.string().nullable()).nullish(),
							has_caller_check: z.boolean().nullish(),
							caller_count: z.union([z.number(), z.string()]).nullish(),
							caller_paths: z.array(z.string().nullable()).nullish(),
							severity: z.string().nullable().nullish(),
							findings: z.array(z.json().nullable()).nullish(),
							fingerprint: z.string().nullish(),
						}),
					)
					.nullish(),
				open_public_routes: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							file_path: z.string().nullish(),
							service_role: z.boolean().nullish(),
							writes_data: z.boolean().nullish(),
							sends_messages: z.boolean().nullish(),
							uses_ai: z.boolean().nullish(),
							calls_external: z.boolean().nullish(),
							secret_names: z.array(z.string().nullable()).nullish(),
							has_caller_check: z.boolean().nullish(),
							caller_count: z.union([z.number(), z.string()]).nullish(),
							caller_paths: z.array(z.string().nullable()).nullish(),
							severity: z.string().nullish(),
							fingerprint: z.string().nullish(),
						}),
					)
					.nullish(),
				unlocked_user_fields: z
					.array(
						z.looseObject({
							field: z.string().nullish(),
							declared: z.boolean().nullish(),
							trusted_by: z
								.array(
									z.looseObject({
										entity: z.json().nullish(),
										uses: z.json().nullish(),
									}),
								)
								.nullish(),
							severity: z.string().nullish(),
							self_writes: z.array(z.string().nullable()).nullish(),
							fingerprint: z.string().nullish(),
						}),
					)
					.nullish(),
				exposed_fields: z
					.array(
						z.looseObject({
							entity: z.string().nullish(),
							field: z.string().nullish(),
							reason: z.string().nullish(),
							category: z.string().nullable().nullish(),
							severity: z.string().nullable().nullish(),
							fingerprint: z.string().nullish(),
						}),
					)
					.nullish(),
				dependency_vulnerabilities: z
					.array(
						z.looseObject({
							package_name: z.string().nullish(),
							current_version: z.string().nullish(),
							vulnerable_range: z.string().nullable().nullish(),
							fixed_version: z.string().nullable().nullish(),
							safe_fixed_version: z.string().nullable().nullish(),
							upgrade_candidate: z.string().nullable().nullish(),
							fix_unavailable_reason: z.string().nullable().nullish(),
							vuln_id: replyId.nullish(),
							severity: z.string().nullish(),
							summary: z.string().nullish(),
							advisory_url: z.string().nullish(),
							fingerprint: z.string().nullish(),
						}),
					)
					.nullish(),
				static_code_findings: z
					.array(
						z.looseObject({
							title: z.string().nullish(),
							severity: z.string().nullish(),
							confidence: z.string().nullish(),
							category: z.string().nullish(),
							file_path: z.string().nullish(),
							line_number: z
								.union([z.number(), z.string()])
								.nullable()
								.nullish(),
							evidence: z.string().nullish(),
							attack_scenario: z.string().nullish(),
							impact: z.string().nullish(),
							recommendation: z.string().nullish(),
							standards: z
								.array(
									z.looseObject({
										framework: z.json().nullish(),
										id: z.json().nullish(),
										name: z.json().nullish(),
									}),
								)
								.nullable()
								.nullish(),
							fingerprint: z.string().nullish(),
						}),
					)
					.nullish(),
				header_recommendations: z
					.array(
						z.looseObject({
							flag: z.string().nullish(),
							severity: z.string().nullish(),
							reason_key: z.string().nullish(),
						}),
					)
					.nullish(),
				public_upload_finding: z
					.looseObject({
						files: z.array(z.string().nullable()).nullish(),
						severity: z.string().nullish(),
						state: z.string().nullish(),
						fingerprint: z.string().nullish(),
					})
					.nullish(),
				core_integration_recommendation: z.string().nullable().nullish(),
				creator_email_exposure: z
					.looseObject({
						state: z.string().nullish(),
						severity: z.string().nullish(),
						reads: z
							.array(
								z.looseObject({
									file_path: z.string().nullish(),
									line: z.union([z.number(), z.string()]).nullish(),
								}),
							)
							.nullish(),
					})
					.nullable()
					.nullish(),
				ignored_fingerprints: z.array(z.string().nullable()).nullish(),
				scanned_at: z.string().nullable().nullish(),
			})
			.nullish(),
		static_code_enabled: z.boolean().nullish(),
		stream: z
			.looseObject({
				result: z
					.looseObject({
						analysis_summary: z.string().nullish(),
						rls_recommendations: z
							.array(
								z.looseObject({
									entity_name: z.string().nullish(),
									description: z.string().nullish(),
									create_rule: z
										.union([z.record(z.string(), z.json()), z.boolean()])
										.nullable()
										.nullish(),
									read_rule: z
										.union([z.record(z.string(), z.json()), z.boolean()])
										.nullable()
										.nullish(),
									update_rule: z
										.union([z.record(z.string(), z.json()), z.boolean()])
										.nullable()
										.nullish(),
									delete_rule: z
										.union([z.record(z.string(), z.json()), z.boolean()])
										.nullable()
										.nullish(),
									file_fields: z.array(z.string().nullable()).nullish(),
									lock_file_fields: z.boolean().nullish(),
									fingerprint: z.string().nullish(),
								}),
							)
							.nullish(),
						hardcoded_secrets: z
							.array(
								z.looseObject({
									file_path: z.string().nullish(),
									description: z.string().nullish(),
									fingerprint: z.string().nullish(),
									kind: z.string().nullable().nullish(),
									severity: z.string().nullable().nullish(),
								}),
							)
							.nullish(),
						backend_functions: z
							.array(
								z.looseObject({
									file_path: z.string().nullish(),
									description: z.string().nullish(),
									fingerprint: z.string().nullish(),
								}),
							)
							.nullish(),
						open_backend_functions: z
							.array(
								z.looseObject({
									name: z.string().nullish(),
									file_path: z.string().nullish(),
									service_role: z.boolean().nullish(),
									writes_data: z.boolean().nullish(),
									sends_messages: z.boolean().nullish(),
									uses_ai: z.boolean().nullish(),
									calls_external: z.boolean().nullish(),
									secret_names: z.array(z.json().nullable()).nullish(),
									has_caller_check: z.boolean().nullish(),
									caller_count: z.union([z.number(), z.string()]).nullish(),
									caller_paths: z.array(z.json().nullable()).nullish(),
									severity: z.json().nullable().nullish(),
									findings: z.json().nullable().nullish(),
									fingerprint: z.string().nullish(),
								}),
							)
							.nullish(),
						open_public_routes: z
							.array(
								z.looseObject({
									name: z.string().nullish(),
									file_path: z.string().nullish(),
									service_role: z.boolean().nullish(),
									writes_data: z.boolean().nullish(),
									sends_messages: z.boolean().nullish(),
									uses_ai: z.boolean().nullish(),
									calls_external: z.boolean().nullish(),
									secret_names: z.array(z.json().nullable()).nullish(),
									has_caller_check: z.boolean().nullish(),
									caller_count: z.union([z.number(), z.string()]).nullish(),
									caller_paths: z.array(z.json().nullable()).nullish(),
									severity: z.string().nullish(),
									fingerprint: z.string().nullish(),
								}),
							)
							.nullish(),
						unlocked_user_fields: z
							.array(
								z.looseObject({
									field: z.string().nullish(),
									declared: z.boolean().nullish(),
									trusted_by: z.array(z.json()).nullish(),
									severity: z.string().nullish(),
									self_writes: z.array(z.json().nullable()).nullish(),
									fingerprint: z.string().nullish(),
								}),
							)
							.nullish(),
						exposed_fields: z
							.array(
								z.looseObject({
									entity: z.string().nullish(),
									field: z.string().nullish(),
									reason: z.string().nullish(),
									category: z.json().nullable().nullish(),
									severity: z.json().nullable().nullish(),
									fingerprint: z.string().nullish(),
								}),
							)
							.nullish(),
						dependency_vulnerabilities: z
							.array(
								z.looseObject({
									package_name: z.string().nullish(),
									current_version: z.string().nullish(),
									vulnerable_range: z.string().nullable().nullish(),
									fixed_version: z.string().nullable().nullish(),
									safe_fixed_version: z.string().nullable().nullish(),
									upgrade_candidate: z.string().nullable().nullish(),
									fix_unavailable_reason: z.string().nullable().nullish(),
									vuln_id: replyId.nullish(),
									severity: z.string().nullish(),
									summary: z.string().nullish(),
									advisory_url: z.string().nullish(),
									fingerprint: z.string().nullish(),
								}),
							)
							.nullish(),
						static_code_findings: z
							.array(
								z.looseObject({
									title: z.string().nullish(),
									severity: z.string().nullish(),
									confidence: z.string().nullish(),
									category: z.string().nullish(),
									file_path: z.string().nullish(),
									line_number: z
										.union([z.number(), z.string()])
										.nullable()
										.nullish(),
									evidence: z.string().nullish(),
									attack_scenario: z.string().nullish(),
									impact: z.string().nullish(),
									recommendation: z.string().nullish(),
									standards: z.array(z.json()).nullable().nullish(),
									fingerprint: z.string().nullish(),
								}),
							)
							.nullish(),
						header_recommendations: z
							.array(
								z.looseObject({
									flag: z.string().nullish(),
									severity: z.string().nullish(),
									reason_key: z.string().nullish(),
								}),
							)
							.nullish(),
						public_upload_finding: z
							.looseObject({
								files: z.array(z.string().nullable()).nullish(),
								severity: z.string().nullish(),
								state: z.string().nullish(),
								fingerprint: z.string().nullish(),
							})
							.nullish(),
						core_integration_recommendation: z.string().nullable().nullish(),
						creator_email_exposure: z
							.looseObject({
								state: z.string().nullish(),
								severity: z.string().nullish(),
								reads: z
									.array(
										z.looseObject({
											file_path: z.json().nullish(),
											line: z.json().nullish(),
										}),
									)
									.nullish(),
							})
							.nullable()
							.nullish(),
						ignored_fingerprints: z.array(z.string().nullable()).nullish(),
						scanned_at: z.string().nullable().nullish(),
					})
					.nullish(),
				sections: z.record(z.string(), z.string()).nullish(),
			})
			.nullish(),
		worst_finding: z.string().nullable().nullish(),
	}),
	'security.ignoreFinding': z.looseObject({ status: z.string().nullish() }),
	'security.restoreFinding': z.looseObject({ status: z.string().nullish() }),
	'security.fixAccessRules': z.looseObject({
		fixed: z.array(z.string().nullable()).nullish(),
		failed: z
			.array(
				z.looseObject({
					entity_name: z.string().nullish(),
					reason: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'security.getHeaders': z.looseObject({
		result: z
			.looseObject({
				prevent_iframe_embedding: z.boolean().nullish(),
				restrict_browser_features: z.boolean().nullish(),
				embedding_origins: z.array(z.string().nullable()).nullish(),
				org_embedding_origins: z.array(z.string().nullable()).nullish(),
				org_prevent_iframe_embedding: z.boolean().nullish(),
				app_policy: z
					.looseObject({
						mode: z.string().nullish(),
						origins: z.array(z.string().nullable()).nullish(),
					})
					.nullish(),
				effective_policy: z
					.looseObject({
						mode: z.string().nullish(),
						source: z.string().nullish(),
						origins: z.array(z.string().nullable()).nullish(),
					})
					.nullish(),
				app_allowlist_locked_by_workspace: z.boolean().nullish(),
			})
			.nullish(),
	}),
	'security.updateHeaders': z.looseObject({
		result: z
			.looseObject({
				prevent_iframe_embedding: z.boolean().nullish(),
				restrict_browser_features: z.boolean().nullish(),
				embedding_origins: z.array(z.string().nullable()).nullish(),
				org_embedding_origins: z.array(z.string().nullable()).nullish(),
				org_prevent_iframe_embedding: z.boolean().nullish(),
				app_policy: z
					.looseObject({
						mode: z.string().nullish(),
						origins: z.array(z.string().nullable()).nullish(),
					})
					.nullish(),
				effective_policy: z
					.looseObject({
						mode: z.string().nullish(),
						source: z.string().nullish(),
						origins: z.array(z.string().nullable()).nullish(),
					})
					.nullish(),
				app_allowlist_locked_by_workspace: z.boolean().nullish(),
			})
			.nullish(),
	}),
	'sso.get': z.looseObject({
		settings: z
			.looseObject({
				name: z.string().nullish(),
				client_id: replyId.nullish(),
				client_secret: z.string().nullish(),
				discovery_url: z.string().nullish(),
				scope: z.string().nullish(),
				auth_endpoint: z.string().nullish(),
				token_endpoint: z.string().nullish(),
				userinfo_endpoint: z.string().nullish(),
				jwks_uri: z.string().nullish(),
				tenant_id: replyId.nullish(),
				okta_domain: z.string().nullish(),
			})
			.nullish(),
	}),
	'sso.update': z.looseObject({
		status: z.string().nullish(),
		auth_config: z.record(z.string(), z.json()).nullish(),
		warning: z.string().nullable().nullish(),
	}),
	'assets.list': z.array(
		z.looseObject({
			id: replyId.nullish(),
			app_id: replyId.nullish(),
			file_name: z.string().nullish(),
			file_url: z.string().nullish(),
			source_type: z.string().nullish(),
			file_type: z.string().nullable().nullish(),
			created_date: z.string().nullish(),
			updated_date: z.string().nullish(),
		}),
	),
	'assets.create': z.looseObject({
		id: identifier,
		app_id: replyId.nullish(),
		file_name: z.string().nullish(),
		file_url: z.string().nullish(),
		source_type: z.string().nullish(),
		file_type: z.string().nullable().nullish(),
		created_date: z.string().nullish(),
		updated_date: z.string().nullish(),
	}),
	'assets.upload': z.looseObject({
		id: identifier,
		app_id: replyId.nullish(),
		file_name: z.string().nullish(),
		file_url: z.string().nullish(),
		source_type: z.string().nullish(),
		file_type: z.string().nullable().nullish(),
		created_date: z.string().nullish(),
		updated_date: z.string().nullish(),
	}),
	'assets.import': z.looseObject({
		id: identifier,
		app_id: replyId.nullish(),
		file_name: z.string().nullish(),
		file_url: z.string().nullish(),
		source_type: z.string().nullish(),
		file_type: z.string().nullable().nullish(),
		created_date: z.string().nullish(),
		updated_date: z.string().nullish(),
	}),
	'assets.rename': z.looseObject({
		id: identifier,
		app_id: replyId.nullish(),
		file_name: z.string().nullish(),
		file_url: z.string().nullish(),
		source_type: z.string().nullish(),
		file_type: z.string().nullable().nullish(),
		created_date: z.string().nullish(),
		updated_date: z.string().nullish(),
	}),
	'assets.remove': z.looseObject({ success: z.boolean().nullish() }),
	'media.listModels': z.looseObject({
		models: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					type: z.string().nullish(),
					owned_by: z.string().nullish(),
					capabilities: z.record(z.string(), z.json()).nullable().nullish(),
				}),
			)
			.nullish(),
		next_cursor: z.string().nullable().nullish(),
	}),
	'media.generateImages': z.union([
		z.looseObject({
			images: z.array(z.looseObject({ url: z.string().nullish() })).nullish(),
			usage: z
				.looseObject({ credits: z.union([z.number(), z.string()]).nullish() })
				.nullish(),
		}),
		z.looseObject({
			dry_run: z.boolean().nullish(),
			model: z.string().nullish(),
			usage: z
				.looseObject({ credits: z.union([z.number(), z.string()]).nullish() })
				.nullish(),
		}),
	]),
	'media.generateVideo': z.union([
		z.looseObject({
			id: replyId.nullish(),
			status: z.string().nullish(),
			model: z.string().nullish(),
			requested_model: z.string().nullable().nullish(),
			seconds: z.string().nullable().nullish(),
			created_at: z.string().nullish(),
			completed_at: z.string().nullable().nullish(),
			url: z.string().nullable().nullish(),
			error: z
				.looseObject({
					code: z.string().nullish(),
					message: z.string().nullish(),
				})
				.nullable()
				.nullish(),
			usage: z
				.looseObject({ credits: z.union([z.number(), z.string()]).nullish() })
				.nullable()
				.nullish(),
		}),
		z.looseObject({
			dry_run: z.boolean().nullish(),
			model: z.string().nullish(),
			usage: z
				.looseObject({ credits: z.union([z.number(), z.string()]).nullish() })
				.nullish(),
		}),
	]),
	'media.getVideo': z.looseObject({
		id: identifier,
		status: z.string().nullish(),
		model: z.string().nullish(),
		requested_model: z.string().nullable().nullish(),
		seconds: z.string().nullable().nullish(),
		created_at: z.string().nullish(),
		completed_at: z.string().nullable().nullish(),
		url: z.string().nullable().nullish(),
		error: z
			.looseObject({
				code: z.string().nullish(),
				message: z.string().nullish(),
			})
			.nullable()
			.nullish(),
		usage: z
			.looseObject({ credits: z.union([z.number(), z.string()]).nullish() })
			.nullable()
			.nullish(),
	}),
	'media.generateSpeech': z.union([
		z.looseObject({
			url: z.string().nullish(),
			media_type: z.string().nullish(),
			usage: z
				.looseObject({ credits: z.union([z.number(), z.string()]).nullish() })
				.nullish(),
		}),
		z.looseObject({
			dry_run: z.boolean().nullish(),
			model: z.string().nullish(),
			usage: z
				.looseObject({ credits: z.union([z.number(), z.string()]).nullish() })
				.nullish(),
		}),
	]),
	'media.generateMusic': z.union([
		z.looseObject({
			url: z.string().nullish(),
			model: z.string().nullish(),
			duration_seconds: z.union([z.number(), z.string()]).nullish(),
			usage: z
				.looseObject({ credits: z.union([z.number(), z.string()]).nullish() })
				.nullish(),
		}),
		z.looseObject({
			dry_run: z.boolean().nullish(),
			model: z.string().nullish(),
			usage: z
				.looseObject({ credits: z.union([z.number(), z.string()]).nullish() })
				.nullish(),
		}),
	]),
	'comments.list': z.looseObject({
		items: z.array(
			z.looseObject({
				thread: z
					.looseObject({
						id: replyId.nullish(),
						page_path: z.string().nullish(),
						anchor: z
							.looseObject({
								source_location: z.string().nullable().nullish(),
								element_tag: z.string().nullable().nullish(),
								instance_index: z
									.union([z.number(), z.string()])
									.nullable()
									.nullish(),
								point: z
									.looseObject({
										x: z.union([z.number(), z.string()]).nullish(),
										y: z.union([z.number(), z.string()]).nullish(),
									})
									.nullable()
									.nullish(),
								crop: z
									.looseObject({
										x: z.union([z.number(), z.string()]).nullish(),
										y: z.union([z.number(), z.string()]).nullish(),
										width: z.union([z.number(), z.string()]).nullish(),
										height: z.union([z.number(), z.string()]).nullish(),
									})
									.nullable()
									.nullish(),
								region: z
									.looseObject({
										x: z.union([z.number(), z.string()]).nullish(),
										y: z.union([z.number(), z.string()]).nullish(),
										width: z.union([z.number(), z.string()]).nullish(),
										height: z.union([z.number(), z.string()]).nullish(),
									})
									.nullable()
									.nullish(),
								viewport_size: z
									.looseObject({
										width: z.union([z.number(), z.string()]).nullish(),
										height: z.union([z.number(), z.string()]).nullish(),
									})
									.nullable()
									.nullish(),
							})
							.nullish(),
						screenshot_url: z.string().nullable().nullish(),
						resolved_at: z.string().nullable().nullish(),
						message_count: z.union([z.number(), z.string()]).nullish(),
						last_activity_at: z.string().nullable().nullish(),
						created_date: z.string().nullish(),
						agent_working_since: z.string().nullable().nullish(),
						unread: z.boolean().nullish(),
					})
					.nullish(),
				comment: z
					.looseObject({
						id: replyId.nullish(),
						content: z.string().nullish(),
						sender_id: replyId.nullish(),
						sender_name: z.string().nullish(),
						sender_avatar_url: z.string().nullable().nullish(),
						created_date: z.string().nullish(),
						edited_at: z.string().nullable().nullish(),
						reactions: z
							.record(z.string(), z.array(z.string().nullable()))
							.nullish(),
					})
					.nullish(),
				replies: z
					.array(
						z.looseObject({
							id: replyId.nullish(),
							content: z.string().nullish(),
							sender_id: replyId.nullish(),
							sender_name: z.string().nullish(),
							sender_avatar_url: z.string().nullable().nullish(),
							created_date: z.string().nullish(),
							edited_at: z.string().nullable().nullish(),
							reactions: z
								.record(z.string(), z.array(z.string().nullable()))
								.nullish(),
						}),
					)
					.nullish(),
				reactor_names: z.record(z.string(), z.string()).nullish(),
			}),
		),
		has_more: z.boolean().nullish(),
		next_cursor: z.string().nullable().nullish(),
	}),
	'comments.create': z.looseObject({
		thread: z
			.looseObject({
				id: replyId.nullish(),
				page_path: z.string().nullish(),
				anchor: z
					.looseObject({
						source_location: z.string().nullable().nullish(),
						element_tag: z.string().nullable().nullish(),
						instance_index: z
							.union([z.number(), z.string()])
							.nullable()
							.nullish(),
						point: z
							.looseObject({
								x: z.union([z.number(), z.string()]).nullish(),
								y: z.union([z.number(), z.string()]).nullish(),
							})
							.nullable()
							.nullish(),
						crop: z
							.looseObject({
								x: z.union([z.number(), z.string()]).nullish(),
								y: z.union([z.number(), z.string()]).nullish(),
								width: z.union([z.number(), z.string()]).nullish(),
								height: z.union([z.number(), z.string()]).nullish(),
							})
							.nullable()
							.nullish(),
						region: z
							.looseObject({
								x: z.union([z.number(), z.string()]).nullish(),
								y: z.union([z.number(), z.string()]).nullish(),
								width: z.union([z.number(), z.string()]).nullish(),
								height: z.union([z.number(), z.string()]).nullish(),
							})
							.nullable()
							.nullish(),
						viewport_size: z
							.looseObject({
								width: z.union([z.number(), z.string()]).nullish(),
								height: z.union([z.number(), z.string()]).nullish(),
							})
							.nullable()
							.nullish(),
					})
					.nullish(),
				screenshot_url: z.string().nullable().nullish(),
				resolved_at: z.string().nullable().nullish(),
				message_count: z.union([z.number(), z.string()]).nullish(),
				last_activity_at: z.string().nullable().nullish(),
				created_date: z.string().nullish(),
				agent_working_since: z.string().nullable().nullish(),
				unread: z.boolean().nullish(),
			})
			.nullish(),
		comment: z
			.looseObject({
				id: replyId.nullish(),
				content: z.string().nullish(),
				sender_id: replyId.nullish(),
				sender_name: z.string().nullish(),
				sender_avatar_url: z.string().nullable().nullish(),
				created_date: z.string().nullish(),
				edited_at: z.string().nullable().nullish(),
				reactions: z
					.record(z.string(), z.array(z.string().nullable()))
					.nullish(),
			})
			.nullish(),
		replies: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					content: z.string().nullish(),
					sender_id: replyId.nullish(),
					sender_name: z.string().nullish(),
					sender_avatar_url: z.string().nullable().nullish(),
					created_date: z.string().nullish(),
					edited_at: z.string().nullable().nullish(),
					reactions: z
						.record(z.string(), z.array(z.string().nullable()))
						.nullish(),
				}),
			)
			.nullish(),
		reactor_names: z.record(z.string(), z.string()).nullish(),
	}),
	'comments.reply': z.looseObject({
		id: identifier,
		content: z.string().nullish(),
		sender_id: replyId.nullish(),
		sender_name: z.string().nullish(),
		sender_avatar_url: z.string().nullable().nullish(),
		created_date: z.string().nullish(),
		edited_at: z.string().nullable().nullish(),
		reactions: z.record(z.string(), z.array(z.string().nullable())).nullish(),
	}),
	'comments.resolve': z.looseObject({ resolved_at: z.string().nullish() }),
	'comments.reopen': z.looseObject({ resolved_at: z.json().nullish() }),
	'comments.update': z.looseObject({
		id: identifier,
		content: z.string().nullish(),
		sender_id: replyId.nullish(),
		sender_name: z.string().nullish(),
		sender_avatar_url: z.string().nullable().nullish(),
		created_date: z.string().nullish(),
		edited_at: z.string().nullable().nullish(),
		reactions: z.record(z.string(), z.array(z.string().nullable())).nullish(),
	}),
	'comments.removeReply': z.looseObject({ deleted: z.boolean().nullish() }),
	'comments.removeThread': z.looseObject({ deleted: z.boolean().nullish() }),
	'github.getConnection': z.looseObject({
		connection_mode: z.string().nullable().nullish(),
		user_github_connected: z.boolean().nullable().nullish(),
		can_push: z.boolean().nullish(),
		sso_url: z.string().nullable().nullish(),
		connected: z.boolean().nullish(),
		repo_full_name: z.string().nullable().nullish(),
		repo_url: z.string().nullable().nullish(),
		clone_urls: z
			.looseObject({
				https: z.string().nullish(),
				ssh: z.string().nullish(),
				gh_cli: z.string().nullish(),
			})
			.nullable()
			.nullish(),
		org_name: z.string().nullable().nullish(),
		status: z.string().nullable().nullish(),
		installation_id: replyId.nullable().nullish(),
		webhook_active: z.boolean().nullish(),
		connected_by_user_id: replyId.nullable().nullish(),
		provider: z.string().nullable().nullish(),
		workspace_connection_id: replyId.nullable().nullish(),
		previous_repository: z
			.looseObject({
				repo_full_name: z.string().nullish(),
				repo_url: z.string().nullish(),
				org_name: z.string().nullish(),
			})
			.nullable()
			.nullish(),
	}),
	'github.listOrganizations': z.array(
		z.looseObject({
			id: replyId.nullish(),
			login: z.string().nullish(),
			avatar_url: z.string().nullish(),
			installation_id: replyId.nullish(),
			type: z.string().nullish(),
			repository_selection: z.string().nullish(),
			missing_pr_automation_permissions: z
				.array(z.string().nullable())
				.nullish(),
			missing_pr_automation_events: z.array(z.string().nullable()).nullish(),
		}),
	),
	'github.connect': z.looseObject({
		connection_id: replyId.nullish(),
		repo_url: z.string().nullish(),
		repo_full_name: z.string().nullish(),
		clone_urls: z
			.looseObject({
				https: z.string().nullish(),
				ssh: z.string().nullish(),
				gh_cli: z.string().nullish(),
			})
			.nullish(),
		default_branch: z.string().nullish(),
	}),
	'github.disconnect': z.looseObject({ success: z.boolean().nullish() }),
	'github.pull': z.looseObject({
		synced: z.boolean().nullish(),
		already_up_to_date: z.boolean().nullish(),
		commits_pulled: z.union([z.number(), z.string()]).nullish(),
		latest_commit_hash: z.string().nullable().nullish(),
		commits: z
			.array(
				z.looseObject({
					sha: z.string().nullish(),
					short_sha: z.string().nullish(),
					message: z.string().nullish(),
					author_name: z.string().nullish(),
					author_email: z.string().nullable().nullish(),
					timestamp: z.string().nullish(),
					url: z.string().nullish(),
				}),
			)
			.nullish(),
		files_summary: z
			.looseObject({
				total_files: z.union([z.number(), z.string()]).nullish(),
				files_with_content: z.union([z.number(), z.string()]).nullish(),
				files_metadata_only: z.union([z.number(), z.string()]).nullish(),
				files_deleted: z.union([z.number(), z.string()]).nullish(),
				total_additions: z.union([z.number(), z.string()]).nullish(),
				total_deletions: z.union([z.number(), z.string()]).nullish(),
			})
			.nullable()
			.nullish(),
		error: z.string().nullable().nullish(),
		error_message: z.string().nullable().nullish(),
		duration_ms: z.union([z.number(), z.string()]).nullable().nullish(),
		build_check_started: z.boolean().nullish(),
	}),
	'github.push': z.looseObject({
		success: z.boolean().nullish(),
		commit_hash: z.string().nullable().nullish(),
		commits_pushed: z.boolean().nullish(),
		skipped: z.boolean().nullish(),
		error: z.string().nullable().nullish(),
		duration_ms: z.union([z.number(), z.string()]).nullable().nullish(),
	}),
	'github.resolveConflicts': z.looseObject({ status: z.string().nullish() }),
	'github.setAutoSync': z.looseObject({
		success: z.boolean().nullish(),
		sync_enabled: z.boolean().nullish(),
	}),
	'connectors.list': z.looseObject({
		integrations: z
			.array(
				z.looseObject({
					is_default: z.boolean().nullable().nullish(),
					alias: z.string().nullable().nullish(),
					runtime_key: z.string().nullable().nullish(),
					integration_type: z.string().nullish(),
					auth_method: z.string().nullish(),
					user_email: z.string().nullable().nullish(),
					integration_account_identifier: z.string().nullable().nullish(),
					status: z.string().nullish(),
					created_at: z.string().nullable().nullish(),
					scopes: z.array(z.string().nullable()).nullish(),
					requires_connection_config: z.boolean().nullish(),
					connected_by_me: z.boolean().nullish(),
					connection_id: replyId.nullable().nullish(),
					connection_ownership: z.string().nullable().nullish(),
					mcp: z
						.looseObject({
							status: z.string().nullish(),
							tool_count: z.union([z.number(), z.string()]).nullish(),
							review_count: z.union([z.number(), z.string()]).nullish(),
							catalog_ready: z.boolean().nullish(),
							authorization_url: z.string().nullable().nullish(),
							reason: z.string().nullable().nullish(),
							disabled_reason: z.string().nullable().nullish(),
						})
						.nullish(),
					additional_connections: z
						.array(
							z.looseObject({
								is_default: z.boolean().nullable().nullish(),
								alias: z.string().nullable().nullish(),
								runtime_key: z.string().nullable().nullish(),
								integration_type: z.string().nullish(),
								auth_method: z.string().nullish(),
								user_email: z.string().nullable().nullish(),
								integration_account_identifier: z.string().nullable().nullish(),
								status: z.string().nullish(),
								created_at: z.string().nullable().nullish(),
								scopes: z.array(z.string().nullable()).nullish(),
								requires_connection_config: z.boolean().nullish(),
								connected_by_me: z.boolean().nullish(),
								connection_id: replyId.nullable().nullish(),
								connection_ownership: z.string().nullable().nullish(),
								mcp: z
									.looseObject({
										status: z.string().nullish(),
										tool_count: z.union([z.number(), z.string()]).nullish(),
										review_count: z.union([z.number(), z.string()]).nullish(),
										catalog_ready: z.boolean().nullish(),
										authorization_url: z.json().nullable().nullish(),
										reason: z.json().nullable().nullish(),
										disabled_reason: z.json().nullable().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		school_blocked_connector_types: z.array(z.string().nullable()).nullish(),
	}),
	'connectors.getStatus': z.looseObject({
		status: z.string().nullish(),
		status_reason: z.string().nullable().nullish(),
	}),
	'connectors.getFields': z.looseObject({
		fields: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					display_name: z.string().nullish(),
					description: z.string().nullish(),
					placeholder: z.string().nullish(),
					required: z.boolean().nullish(),
					default_value: z.string().nullable().nullish(),
					validation_pattern: z.string().nullable().nullish(),
					validation_error: z.string().nullable().nullish(),
				}),
			)
			.nullish(),
		connection_config: z.record(z.string(), z.string()).nullish(),
	}),
	'connectors.start': z.looseObject({
		redirect_url: z.string().nullable().nullish(),
		connection_id: replyId.nullable().nullish(),
		integration_type: z.string().nullable().nullish(),
		already_authorized: z.boolean().nullish(),
		error: z.string().nullable().nullish(),
		error_message: z.string().nullable().nullish(),
	}),
	'connectors.disconnect': z.looseObject({
		status: z.string().nullish(),
		integration_type: z.string().nullish(),
	}),
	'payments.getStripeStatus': z.looseObject({
		app_id: replyId.nullish(),
		stripe_mode: z.string().nullable().nullish(),
		sandbox_expired: z.boolean().nullish(),
		sandbox_status: z.string().nullable().nullish(),
		sandbox_is_claimable: z.boolean().nullish(),
		sandbox_claim_url: z.string().nullable().nullish(),
		sandbox_days_until_expiry: z
			.union([z.number(), z.string()])
			.nullable()
			.nullish(),
		sandbox_account_id: replyId.nullable().nullish(),
		test_mode_configured: z.boolean().nullish(),
		live_mode_configured: z.boolean().nullish(),
		live_mode_method: z.string().nullable().nullish(),
		live_keys_configured: z.boolean().nullish(),
		live_account_id: replyId.nullable().nullish(),
		has_tested_payment: z.boolean().nullable().nullish(),
		sandbox_payment_confirmed: z.boolean().nullable().nullish(),
	}),
	'payments.installStripe': z.looseObject({
		already_installed: z.boolean().nullish(),
		claim_url: z.string().nullable().nullish(),
	}),
	'payments.removeStripe': z.looseObject({ success: z.boolean().nullish() }),
	'payments.listProducts': z.array(
		z.looseObject({
			id: replyId.nullish(),
			name: z.string().nullish(),
			description: z.string().nullable().nullish(),
			active: z.boolean().nullish(),
			images: z.array(z.string().nullable()).nullish(),
			metadata: z.record(z.string(), z.json()).nullish(),
			livemode: z.boolean().nullish(),
		}),
	),
	'payments.getProduct': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		description: z.string().nullable().nullish(),
		active: z.boolean().nullish(),
		images: z.array(z.string().nullable()).nullish(),
		metadata: z.record(z.string(), z.json()).nullish(),
		livemode: z.boolean().nullish(),
	}),
	'payments.createProduct': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		description: z.string().nullable().nullish(),
		active: z.boolean().nullish(),
		images: z.array(z.string().nullable()).nullish(),
		metadata: z.record(z.string(), z.json()).nullish(),
		livemode: z.boolean().nullish(),
	}),
	'payments.updateProduct': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		description: z.string().nullable().nullish(),
		active: z.boolean().nullish(),
		images: z.array(z.string().nullable()).nullish(),
		metadata: z.record(z.string(), z.json()).nullish(),
		livemode: z.boolean().nullish(),
	}),
	'payments.listPrices': z.array(
		z.looseObject({
			id: replyId.nullish(),
			product: z.string().nullish(),
			unit_amount: z.union([z.number(), z.string()]).nullable().nullish(),
			currency: z.string().nullish(),
			active: z.boolean().nullish(),
			metadata: z.record(z.string(), z.json()).nullish(),
			recurring: z
				.looseObject({
					interval: z.string().nullish(),
					interval_count: z.union([z.number(), z.string()]).nullish(),
					usage_type: z.string().nullish(),
				})
				.nullable()
				.nullish(),
			livemode: z.boolean().nullish(),
		}),
	),
	'payments.createPrice': z.looseObject({
		id: identifier,
		product: z.string().nullish(),
		unit_amount: z.union([z.number(), z.string()]).nullable().nullish(),
		currency: z.string().nullish(),
		active: z.boolean().nullish(),
		metadata: z.record(z.string(), z.json()).nullish(),
		recurring: z
			.looseObject({
				interval: z.string().nullish(),
				interval_count: z.union([z.number(), z.string()]).nullish(),
				usage_type: z.string().nullish(),
			})
			.nullable()
			.nullish(),
		livemode: z.boolean().nullish(),
	}),
	'payments.updatePrice': z.looseObject({
		id: identifier,
		product: z.string().nullish(),
		unit_amount: z.union([z.number(), z.string()]).nullable().nullish(),
		currency: z.string().nullish(),
		active: z.boolean().nullish(),
		metadata: z.record(z.string(), z.json()).nullish(),
		recurring: z
			.looseObject({
				interval: z.string().nullish(),
				interval_count: z.union([z.number(), z.string()]).nullish(),
				usage_type: z.string().nullish(),
			})
			.nullable()
			.nullish(),
		livemode: z.boolean().nullish(),
	}),
	'payments.getAnalytics': z.looseObject({
		summary: z
			.looseObject({
				gross_revenue: z.union([z.number(), z.string()]).nullish(),
				total_refunds: z.union([z.number(), z.string()]).nullish(),
				total_disputes: z.union([z.number(), z.string()]).nullish(),
				net_revenue: z.union([z.number(), z.string()]).nullish(),
				transaction_count: z.union([z.number(), z.string()]).nullish(),
				refund_count: z.union([z.number(), z.string()]).nullish(),
				dispute_count: z.union([z.number(), z.string()]).nullish(),
				unique_customers: z.union([z.number(), z.string()]).nullish(),
				currency: z.string().nullable().nullish(),
			})
			.nullish(),
		daily: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					payments: z.union([z.number(), z.string()]).nullish(),
					payment_count: z.union([z.number(), z.string()]).nullish(),
					refunds: z.union([z.number(), z.string()]).nullish(),
					refund_count: z.union([z.number(), z.string()]).nullish(),
					disputes: z.union([z.number(), z.string()]).nullish(),
					dispute_count: z.union([z.number(), z.string()]).nullish(),
					unique_customers: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
		available_currencies: z.array(z.string().nullable()).nullish(),
	}),
	'payments.listTopCustomers': z.looseObject({
		customers: z
			.array(
				z.looseObject({
					customer_id: replyId.nullish(),
					name: z.string().nullable().nullish(),
					email: z.string().nullable().nullish(),
					transaction_count: z.union([z.number(), z.string()]).nullish(),
					total_amount: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
	}),
	'payments.listTransactions': z.looseObject({
		transactions: z
			.array(
				z.looseObject({
					timestamp: z.string().nullish(),
					action: z.string().nullish(),
					status: z.string().nullish(),
					amount: z.union([z.number(), z.string()]).nullish(),
					currency: z.string().nullish(),
					customer_id: replyId.nullable().nullish(),
					transaction_id: replyId.nullable().nullish(),
					customer_name: z.string().nullable().nullish(),
					customer_email: z.string().nullable().nullish(),
					is_live: z.boolean().nullish(),
					payment_type: z.string().nullable().nullish(),
					refunded_amount: z
						.union([z.number(), z.string()])
						.nullable()
						.nullish(),
					items: z
						.array(
							z.looseObject({
								name: z.string().nullish(),
								quantity: z.union([z.number(), z.string()]).nullish(),
								amount: z.union([z.number(), z.string()]).nullish(),
							}),
						)
						.nullable()
						.nullish(),
				}),
			)
			.nullish(),
		total: z.union([z.number(), z.string()]).nullish(),
		has_more: z.boolean().nullish(),
	}),
	'payments.getTransaction': z.looseObject({
		transaction_id: replyId.nullish(),
		status: z.string().nullish(),
		payment_type: z.string().nullish(),
		created_date: z.string().nullish(),
		currency: z.string().nullish(),
		amount: z.union([z.number(), z.string()]).nullish(),
		fee: z.union([z.number(), z.string()]).nullable().nullish(),
		net: z.union([z.number(), z.string()]).nullable().nullish(),
		service_fee: z.union([z.number(), z.string()]).nullable().nullish(),
		refunded_amount: z.union([z.number(), z.string()]).nullish(),
		refunds: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					amount: z.union([z.number(), z.string()]).nullish(),
					status: z.string().nullish(),
					arn: z.string().nullable().nullish(),
					note: z.string().nullable().nullish(),
					created_date: z.string().nullish(),
				}),
			)
			.nullish(),
		method_kind: z.string().nullish(),
		method_moto: z.boolean().nullish(),
		card_network: z.string().nullable().nullish(),
		card_masked: z.string().nullable().nullish(),
		card_holder: z.string().nullable().nullish(),
		provider_id: replyId.nullish(),
		merchant_account_id: replyId.nullable().nullish(),
		display_order_id: replyId.nullable().nullish(),
		items: z.array(
			z.looseObject({
				name: z.string().nullish(),
				quantity: z.union([z.number(), z.string()]).nullish(),
				amount: z.union([z.number(), z.string()]).nullish(),
			}),
		),
		custom_fields: z
			.array(
				z.looseObject({
					label: z.string().nullish(),
					value: z.string().nullish(),
				}),
			)
			.nullish(),
		billing: z
			.looseObject({
				name: z.string().nullable().nullish(),
				address: z.string().nullable().nullish(),
				city: z.string().nullable().nullish(),
				state: z.string().nullable().nullish(),
				postal_code: z.string().nullable().nullish(),
				country_code: z.string().nullable().nullish(),
				email: z.string().nullable().nullish(),
				phone: z.string().nullable().nullish(),
			})
			.nullish(),
		shipping: z
			.looseObject({
				name: z.string().nullable().nullish(),
				address: z.string().nullable().nullish(),
				city: z.string().nullable().nullish(),
				state: z.string().nullable().nullish(),
				postal_code: z.string().nullable().nullish(),
				country_code: z.string().nullable().nullish(),
				email: z.string().nullable().nullish(),
				phone: z.string().nullable().nullish(),
			})
			.nullish(),
		disputes: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					state: z.string().nullish(),
					amount: z.union([z.number(), z.string()]).nullish(),
					fee: z.union([z.number(), z.string()]).nullish(),
					chargeback_fee: z.union([z.number(), z.string()]).nullish(),
					deadline: z.string().nullable().nullish(),
					reason: z.string().nullable().nullish(),
					created_date: z.string().nullish(),
				}),
			)
			.nullish(),
		history: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					kind: z.string().nullish(),
					status: z.string().nullish(),
					description: z.string().nullable().nullish(),
					lines: z
						.array(
							z.looseObject({
								label: z.string().nullish(),
								amount: z.union([z.number(), z.string()]).nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		decline_reason: z.string().nullable().nullish(),
	}),
	'payments.exportTransactions': FileOutputSchema,
	'payments.refund': z.looseObject({
		transaction_id: replyId.nullish(),
		status: z.string().nullish(),
		payment_type: z.string().nullish(),
		created_date: z.string().nullish(),
		currency: z.string().nullish(),
		amount: z.union([z.number(), z.string()]).nullish(),
		fee: z.union([z.number(), z.string()]).nullable().nullish(),
		net: z.union([z.number(), z.string()]).nullable().nullish(),
		service_fee: z.union([z.number(), z.string()]).nullable().nullish(),
		refunded_amount: z.union([z.number(), z.string()]).nullish(),
		refunds: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					amount: z.union([z.number(), z.string()]).nullish(),
					status: z.string().nullish(),
					arn: z.string().nullable().nullish(),
					note: z.string().nullable().nullish(),
					created_date: z.string().nullish(),
				}),
			)
			.nullish(),
		method_kind: z.string().nullish(),
		method_moto: z.boolean().nullish(),
		card_network: z.string().nullable().nullish(),
		card_masked: z.string().nullable().nullish(),
		card_holder: z.string().nullable().nullish(),
		provider_id: replyId.nullish(),
		merchant_account_id: replyId.nullable().nullish(),
		display_order_id: replyId.nullable().nullish(),
		items: z.array(
			z.looseObject({
				name: z.string().nullish(),
				quantity: z.union([z.number(), z.string()]).nullish(),
				amount: z.union([z.number(), z.string()]).nullish(),
			}),
		),
		custom_fields: z
			.array(
				z.looseObject({
					label: z.string().nullish(),
					value: z.string().nullish(),
				}),
			)
			.nullish(),
		billing: z
			.looseObject({
				name: z.string().nullable().nullish(),
				address: z.string().nullable().nullish(),
				city: z.string().nullable().nullish(),
				state: z.string().nullable().nullish(),
				postal_code: z.string().nullable().nullish(),
				country_code: z.string().nullable().nullish(),
				email: z.string().nullable().nullish(),
				phone: z.string().nullable().nullish(),
			})
			.nullish(),
		shipping: z
			.looseObject({
				name: z.string().nullable().nullish(),
				address: z.string().nullable().nullish(),
				city: z.string().nullable().nullish(),
				state: z.string().nullable().nullish(),
				postal_code: z.string().nullable().nullish(),
				country_code: z.string().nullable().nullish(),
				email: z.string().nullable().nullish(),
				phone: z.string().nullable().nullish(),
			})
			.nullish(),
		disputes: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					state: z.string().nullish(),
					amount: z.union([z.number(), z.string()]).nullish(),
					fee: z.union([z.number(), z.string()]).nullish(),
					chargeback_fee: z.union([z.number(), z.string()]).nullish(),
					deadline: z.string().nullable().nullish(),
					reason: z.string().nullable().nullish(),
					created_date: z.string().nullish(),
				}),
			)
			.nullish(),
		history: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					kind: z.string().nullish(),
					status: z.string().nullish(),
					description: z.string().nullable().nullish(),
					lines: z
						.array(
							z.looseObject({
								label: z.string().nullish(),
								amount: z.union([z.number(), z.string()]).nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		decline_reason: z.string().nullable().nullish(),
	}),
	'payments.getWixStatus': z.looseObject({
		connected: z.boolean().nullish(),
		test_mode: z.boolean().nullable().nullish(),
		account: z
			.looseObject({
				can_accept_payins: z.boolean().nullish(),
				can_receive_payouts: z.boolean().nullish(),
				status: z.string().nullish(),
				reason: z.string().nullable().nullish(),
				updated_at: z.string().nullish(),
				payment_methods: z
					.array(
						z.looseObject({
							type_id: replyId.nullish(),
							can_accept_payins: z.boolean().nullish(),
							reason: z.string().nullable().nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		can_connect: z.boolean().nullish(),
		connect_blocker: z
			.looseObject({
				code: z.string().nullish(),
				message: z.string().nullish(),
			})
			.nullable()
			.nullish(),
		preview_test_checkout: z.boolean().nullish(),
		payment_provider_settings_available: z.boolean().nullish(),
	}),
	'payments.listWixPayouts': z.looseObject({
		payouts: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					date: z.string().nullish(),
					estimated_arrival: z.string().nullable().nullish(),
					status: z.string().nullish(),
					money: z
						.looseObject({
							amount: z.union([z.number(), z.string()]).nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
					account_profile_id: replyId.nullable().nullish(),
					bank_transfer_reference: z.string().nullable().nullish(),
					failure_reason: z.string().nullable().nullish(),
				}),
			)
			.nullish(),
		scheduled: z
			.looseObject({
				date: z.string().nullable().nullish(),
				money: z
					.looseObject({
						amount: z.union([z.number(), z.string()]).nullish(),
						currency: z.string().nullish(),
					})
					.nullish(),
			})
			.nullish(),
		on_hold: z
			.looseObject({
				amount: z.union([z.number(), z.string()]).nullish(),
				currency: z.string().nullish(),
			})
			.nullable()
			.nullish(),
		negative_balance: z
			.looseObject({
				amount: z.union([z.number(), z.string()]).nullish(),
				currency: z.string().nullish(),
			})
			.nullable()
			.nullish(),
		balance_unavailable: z.boolean().nullish(),
		total: z.union([z.number(), z.string()]).nullish(),
		has_more: z.boolean().nullish(),
		next_cursor: z.string().nullable().nullish(),
	}),
	'payments.getWixPayout': z.looseObject({
		payout: z
			.looseObject({
				id: replyId.nullish(),
				date: z.string().nullish(),
				estimated_arrival: z.string().nullable().nullish(),
				status: z.string().nullish(),
				money: z
					.looseObject({
						amount: z.union([z.number(), z.string()]).nullish(),
						currency: z.string().nullish(),
					})
					.nullish(),
				account_profile_id: replyId.nullable().nullish(),
				bank_transfer_reference: z.string().nullable().nullish(),
				failure_reason: z.string().nullable().nullish(),
			})
			.nullish(),
		records: z.array(
			z.looseObject({
				id: replyId.nullish(),
				type: z.string().nullish(),
				date: z.string().nullish(),
				money: z
					.looseObject({
						amount: z.union([z.number(), z.string()]).nullish(),
						currency: z.string().nullish(),
					})
					.nullish(),
				fee: z.union([z.number(), z.string()]).nullish(),
				net: z.union([z.number(), z.string()]).nullish(),
				transaction_id: replyId.nullable().nullish(),
				transaction_timestamp: z.string().nullable().nullish(),
				payment_method: z.string().nullable().nullish(),
			}),
		),
		summary_items: z
			.array(
				z.looseObject({
					type: z.string().nullish(),
					amount: z
						.looseObject({
							amount: z.union([z.number(), z.string()]).nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
					fees: z
						.looseObject({
							amount: z.union([z.number(), z.string()]).nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
					net: z
						.looseObject({
							amount: z.union([z.number(), z.string()]).nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		records_total: z.union([z.number(), z.string()]).nullish(),
		has_more: z.boolean().nullish(),
		next_cursor: z.string().nullable().nullish(),
	}),
	'payments.setWixTestMode': z.looseObject({
		test_mode: z.boolean().nullish(),
	}),
	'agents.list': z.looseObject({
		items: z.array(
			z.looseObject({
				description: z.string().nullish(),
				instructions: z.string().nullish(),
				tool_configs: z
					.array(
						z.union([
							z.looseObject({
								entity_name: z.string().nullish(),
								allowed_operations: z.array(z.string().nullable()).nullish(),
							}),
							z.looseObject({
								function_name: z.string().nullish(),
								description: z.string().nullish(),
							}),
							z.looseObject({
								tool_name: z.string().nullish(),
								route_path: z.string().nullish(),
								method: z.string().nullish(),
								description: z.string().nullish(),
							}),
						]),
					)
					.nullish(),
				context_files: z
					.array(
						z.looseObject({
							asset_id: replyId.nullish(),
							file_name: z.string().nullish(),
							file_url: z.string().nullish(),
							file_type: z.string().nullable().nullish(),
						}),
					)
					.nullish(),
				app_user_connector_configs: z
					.array(
						z.looseObject({
							connector_id: replyId.nullish(),
							enabled: z.boolean().nullish(),
						}),
					)
					.nullish(),
				selected_skill_names: z.array(z.string().nullable()).nullish(),
				selected_workspace_skill_ids: z.array(z.string().nullable()).nullish(),
				workspace_skill_attachments: z.record(z.string(), z.json()).nullish(),
				model: z.string().nullish(),
				whatsapp_greeting: z.string().nullable().nullish(),
				telegram_greeting: z.string().nullable().nullish(),
				line_greeting: z.string().nullable().nullish(),
				memory_config: z
					.looseObject({
						enabled: z.boolean().nullish(),
						scope: z.string().nullish(),
						include_other_conversation_context: z.boolean().nullish(),
						instructions: z.string().nullable().nullish(),
					})
					.nullish(),
				voice_config: z
					.looseObject({ voice_id: replyId.nullable().nullish() })
					.nullish(),
				allow_anonymous_access: z.boolean().nullish(),
				definition_version: z
					.union([z.number(), z.string()])
					.nullable()
					.nullish(),
				access: z
					.looseObject({
						visitors: z.boolean().nullish(),
						app_roles: z.array(z.string().nullable()).nullish(),
					})
					.nullish(),
				name: z.string().nullish(),
			}),
		),
		total: z.union([z.number(), z.string()]).nullish(),
		next_cursor: z.string().nullable().nullish(),
	}),
	'agents.get': z.looseObject({
		description: z.string().nullish(),
		instructions: z.string().nullish(),
		tool_configs: z
			.array(
				z.union([
					z.looseObject({
						entity_name: z.string().nullish(),
						allowed_operations: z.array(z.string().nullable()).nullish(),
					}),
					z.looseObject({
						function_name: z.string().nullish(),
						description: z.string().nullish(),
					}),
					z.looseObject({
						tool_name: z.string().nullish(),
						route_path: z.string().nullish(),
						method: z.string().nullish(),
						description: z.string().nullish(),
					}),
				]),
			)
			.nullish(),
		context_files: z
			.array(
				z.looseObject({
					asset_id: replyId.nullish(),
					file_name: z.string().nullish(),
					file_url: z.string().nullish(),
					file_type: z.string().nullable().nullish(),
				}),
			)
			.nullish(),
		app_user_connector_configs: z
			.array(
				z.looseObject({
					connector_id: replyId.nullish(),
					enabled: z.boolean().nullish(),
				}),
			)
			.nullish(),
		selected_skill_names: z.array(z.string().nullable()).nullish(),
		selected_workspace_skill_ids: z.array(z.string().nullable()).nullish(),
		workspace_skill_attachments: z.record(z.string(), z.json()).nullish(),
		model: z.string().nullish(),
		whatsapp_greeting: z.string().nullable().nullish(),
		telegram_greeting: z.string().nullable().nullish(),
		line_greeting: z.string().nullable().nullish(),
		memory_config: z
			.looseObject({
				enabled: z.boolean().nullish(),
				scope: z.string().nullish(),
				include_other_conversation_context: z.boolean().nullish(),
				instructions: z.string().nullable().nullish(),
			})
			.nullish(),
		voice_config: z
			.looseObject({ voice_id: replyId.nullable().nullish() })
			.nullish(),
		allow_anonymous_access: z.boolean().nullish(),
		definition_version: z.union([z.number(), z.string()]).nullable().nullish(),
		access: z
			.looseObject({
				visitors: z.boolean().nullish(),
				app_roles: z.array(z.string().nullable()).nullish(),
			})
			.nullish(),
		name: z.string().nullish(),
	}),
	'agents.create': z.looseObject({
		description: z.string().nullish(),
		instructions: z.string().nullish(),
		tool_configs: z
			.array(
				z.union([
					z.looseObject({
						entity_name: z.string().nullish(),
						allowed_operations: z.array(z.string().nullable()).nullish(),
					}),
					z.looseObject({
						function_name: z.string().nullish(),
						description: z.string().nullish(),
					}),
					z.looseObject({
						tool_name: z.string().nullish(),
						route_path: z.string().nullish(),
						method: z.string().nullish(),
						description: z.string().nullish(),
					}),
				]),
			)
			.nullish(),
		context_files: z
			.array(
				z.looseObject({
					asset_id: replyId.nullish(),
					file_name: z.string().nullish(),
					file_url: z.string().nullish(),
					file_type: z.string().nullable().nullish(),
				}),
			)
			.nullish(),
		app_user_connector_configs: z
			.array(
				z.looseObject({
					connector_id: replyId.nullish(),
					enabled: z.boolean().nullish(),
				}),
			)
			.nullish(),
		selected_skill_names: z.array(z.string().nullable()).nullish(),
		selected_workspace_skill_ids: z.array(z.string().nullable()).nullish(),
		workspace_skill_attachments: z.record(z.string(), z.json()).nullish(),
		model: z.string().nullish(),
		whatsapp_greeting: z.string().nullable().nullish(),
		telegram_greeting: z.string().nullable().nullish(),
		line_greeting: z.string().nullable().nullish(),
		memory_config: z
			.looseObject({
				enabled: z.boolean().nullish(),
				scope: z.string().nullish(),
				include_other_conversation_context: z.boolean().nullish(),
				instructions: z.string().nullable().nullish(),
			})
			.nullish(),
		voice_config: z
			.looseObject({ voice_id: replyId.nullable().nullish() })
			.nullish(),
		allow_anonymous_access: z.boolean().nullish(),
		definition_version: z.union([z.number(), z.string()]).nullable().nullish(),
		access: z
			.looseObject({
				visitors: z.boolean().nullish(),
				app_roles: z.array(z.string().nullable()).nullish(),
			})
			.nullish(),
		name: z.string().nullish(),
	}),
	'agents.replace': z.union([
		z.looseObject({
			description: z.string().nullish(),
			instructions: z.string().nullish(),
			tool_configs: z
				.array(
					z.union([
						z.looseObject({
							entity_name: z.string().nullish(),
							allowed_operations: z.array(z.string().nullable()).nullish(),
						}),
						z.looseObject({
							function_name: z.string().nullish(),
							description: z.string().nullish(),
						}),
						z.looseObject({
							tool_name: z.string().nullish(),
							route_path: z.string().nullish(),
							method: z.string().nullish(),
							description: z.string().nullish(),
						}),
					]),
				)
				.nullish(),
			context_files: z
				.array(
					z.looseObject({
						asset_id: replyId.nullish(),
						file_name: z.string().nullish(),
						file_url: z.string().nullish(),
						file_type: z.string().nullable().nullish(),
					}),
				)
				.nullish(),
			app_user_connector_configs: z
				.array(
					z.looseObject({
						connector_id: replyId.nullish(),
						enabled: z.boolean().nullish(),
					}),
				)
				.nullish(),
			selected_skill_names: z.array(z.string().nullable()).nullish(),
			selected_workspace_skill_ids: z.array(z.string().nullable()).nullish(),
			workspace_skill_attachments: z.record(z.string(), z.json()).nullish(),
			model: z.string().nullish(),
			whatsapp_greeting: z.string().nullable().nullish(),
			telegram_greeting: z.string().nullable().nullish(),
			line_greeting: z.string().nullable().nullish(),
			memory_config: z
				.looseObject({
					enabled: z.boolean().nullish(),
					scope: z.string().nullish(),
					include_other_conversation_context: z.boolean().nullish(),
					instructions: z.string().nullable().nullish(),
				})
				.nullish(),
			voice_config: z
				.looseObject({ voice_id: replyId.nullable().nullish() })
				.nullish(),
			allow_anonymous_access: z.boolean().nullish(),
			definition_version: z
				.union([z.number(), z.string()])
				.nullable()
				.nullish(),
			access: z
				.looseObject({
					visitors: z.boolean().nullish(),
					app_roles: z.array(z.string().nullable()).nullish(),
				})
				.nullish(),
			name: z.string().nullish(),
		}),
		z.looseObject({ name: z.string().nullish(), hash: z.string().nullish() }),
	]),
	'agents.remove': z.null(),
	'agents.listConversations': z.looseObject({
		items: z.array(
			z.looseObject({
				user_group_key: z.string().nullable().nullish(),
				created_by_id: replyId.nullable().nullish(),
				created_by_email: z.string().nullable().nullish(),
				created_by_name: z.string().nullable().nullish(),
				role: z.string().nullable().nullish(),
				is_anonymous_user: z.boolean().nullish(),
				anonymous_visitor_id: replyId.nullable().nullish(),
				agent_names: z.array(z.string().nullable()).nullish(),
				agent_count: z.union([z.number(), z.string()]).nullish(),
				conversation_count: z.union([z.number(), z.string()]).nullish(),
				message_count: z.union([z.number(), z.string()]).nullish(),
				credit_count: z.union([z.number(), z.string()]).nullish(),
				unified_credit_count: z
					.union([z.number(), z.string()])
					.nullable()
					.nullish(),
				latest_time: z.string().nullable().nullish(),
				agents: z
					.array(
						z.looseObject({
							agent_name: z.string().nullish(),
							last_message_preview: z.string().nullable().nullish(),
							last_message_time: z.string().nullable().nullish(),
							conversation_count: z.union([z.number(), z.string()]).nullish(),
							message_count: z.union([z.number(), z.string()]).nullish(),
							credit_count: z.union([z.number(), z.string()]).nullish(),
							unified_credit_count: z
								.union([z.number(), z.string()])
								.nullable()
								.nullish(),
							conversations: z
								.array(
									z.looseObject({
										id: replyId.nullish(),
										app_id: replyId.nullish(),
										agent_name: z.string().nullish(),
										title: z.json().nullable().nullish(),
										created_by_id: z.json().nullable().nullish(),
										created_by_email: z.json().nullable().nullish(),
										metadata: z.record(z.string(), z.json()).nullish(),
										created_date: z.json().nullable().nullish(),
										updated_date: z.json().nullable().nullish(),
										message_count: z.union([z.number(), z.string()]).nullish(),
										credit_count: z.union([z.number(), z.string()]).nullish(),
										unified_credit_count: z.json().nullable().nullish(),
										first_message_preview: z.json().nullable().nullish(),
										last_message_preview: z.json().nullable().nullish(),
										last_message_time: z.json().nullable().nullish(),
										answering: z.string().nullish(),
										channel: z.json().nullable().nullish(),
										test_data: z.boolean().nullish(),
									}),
								)
								.nullish(),
							answering: z.string().nullish(),
						}),
					)
					.nullish(),
				conversations: z
					.array(
						z.looseObject({
							id: replyId.nullish(),
							app_id: replyId.nullish(),
							agent_name: z.string().nullish(),
							title: z.string().nullable().nullish(),
							created_by_id: replyId.nullable().nullish(),
							created_by_email: z.string().nullable().nullish(),
							metadata: z.record(z.string(), z.json()).nullish(),
							created_date: z.string().nullable().nullish(),
							updated_date: z.string().nullable().nullish(),
							message_count: z.union([z.number(), z.string()]).nullish(),
							credit_count: z.union([z.number(), z.string()]).nullish(),
							unified_credit_count: z
								.union([z.number(), z.string()])
								.nullable()
								.nullish(),
							first_message_preview: z.string().nullable().nullish(),
							last_message_preview: z.string().nullable().nullish(),
							last_message_time: z.string().nullable().nullish(),
							answering: z.string().nullish(),
							channel: z.string().nullable().nullish(),
							test_data: z.boolean().nullish(),
						}),
					)
					.nullish(),
				answering: z.string().nullish(),
				channels: z.array(z.string().nullable()).nullish(),
			}),
		),
		total: z.union([z.number(), z.string()]).nullish(),
	}),
	'agents.getConversation': z.looseObject({
		id: identifier,
		app_id: replyId.nullish(),
		agent_name: z.string().nullish(),
		created_by_id: replyId.nullable().nullish(),
		created_by_email: z.string().nullable().nullish(),
		metadata: z.record(z.string(), z.json()).nullish(),
		messages: z
			.array(
				z.looseObject({
					content: z.string().nullish(),
					hidden: z.boolean().nullish(),
					id: replyId.nullish(),
					role: z.string().nullish(),
				}),
			)
			.nullish(),
		message_count: z.union([z.number(), z.string()]).nullish(),
		credit_count: z.union([z.number(), z.string()]).nullish(),
		unified_credit_count: z
			.union([z.number(), z.string()])
			.nullable()
			.nullish(),
		answering: z.string().nullish(),
		answering_version: z.union([z.number(), z.string()]).nullish(),
		test_data: z.boolean().nullish(),
		human_until: z.string().nullable().nullish(),
		escalation_summary: z.string().nullable().nullish(),
		created_date: z.string().nullable().nullish(),
		updated_date: z.string().nullable().nullish(),
	}),
	'agents.getUsage': z.looseObject({
		usage_by_agent: z
			.record(z.string(), z.union([z.number(), z.string()]))
			.nullish(),
		unified_credits_wall: z.boolean().nullish(),
		unified_usage_by_agent: z
			.record(z.string(), z.union([z.number(), z.string()]))
			.nullable()
			.nullish(),
	}),
	'agents.listMemories': z.array(
		z.looseObject({
			id: replyId.nullish(),
			app_id: replyId.nullish(),
			agent_name: z.string().nullish(),
			content: z.string().nullish(),
			scope: z.string().nullish(),
			user_id: replyId.nullable().nullish(),
			conversation_id: replyId.nullable().nullish(),
			created_date: z.string().nullish(),
			updated_date: z.string().nullish(),
		}),
	),
	'superagents.create': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		description: z.string().nullable().nullish(),
		logo_url: z.string().nullable().nullish(),
	}),
	'superagents.listConversations': z.array(
		z.looseObject({
			id: replyId.nullish(),
			title: z.string().nullable().nullish(),
			metadata: z.record(z.string(), z.json()).nullish(),
			created_date: z.string().nullish(),
			updated_date: z.string().nullish(),
		}),
	),
	'superagents.openConversation': z.looseObject({
		id: identifier,
		title: z.string().nullable().nullish(),
		metadata: z.record(z.string(), z.json()).nullish(),
		created_date: z.string().nullish(),
		updated_date: z.string().nullish(),
	}),
	'superagents.getConversation': z.looseObject({
		id: identifier,
		title: z.string().nullable().nullish(),
		metadata: z.record(z.string(), z.json()).nullish(),
		created_date: z.string().nullish(),
		updated_date: z.string().nullish(),
		messages: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					role: z.string().nullish(),
					content: z.string().nullable().nullish(),
					file_urls: z.array(z.string().nullable()).nullish(),
					tool_calls: z
						.array(
							z.looseObject({
								id: replyId.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
								requires_user_input: z.boolean().nullish(),
							}),
						)
						.nullable()
						.nullish(),
					metadata: z
						.looseObject({ created_date: z.string().nullish() })
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'superagents.send': z.looseObject({
		id: identifier,
		role: z.string().nullish(),
		content: z.string().nullable().nullish(),
		file_urls: z.array(z.string().nullable()).nullish(),
		tool_calls: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
					requires_user_input: z.boolean().nullish(),
				}),
			)
			.nullable()
			.nullish(),
		metadata: z.looseObject({ created_date: z.string().nullish() }).nullish(),
	}),
	'superagents.listMemories': z.array(
		z.looseObject({
			id: replyId.nullish(),
			content: z.string().nullish(),
			scope: z.string().nullish(),
			user_id: replyId.nullable().nullish(),
			conversation_id: replyId.nullable().nullish(),
			created_date: z.string().nullish(),
			updated_date: z.string().nullish(),
		}),
	),
	'superagents.removeMemory': z.null(),
	'members.list': z.looseObject({
		members: z
			.array(
				z.looseObject({
					email: z.string().nullish(),
					full_name: z.string().nullable().nullish(),
					user_id: replyId.nullable().nullish(),
					role: z.string().nullish(),
					status: z.string().nullish(),
					assigned_via: z.string().nullish(),
					access_state: z.string().nullish(),
					invitation_expires_at: z.string().nullable().nullish(),
					credits_used: z.union([z.number(), z.string()]).nullable().nullish(),
					credit_limit: z.union([z.number(), z.string()]).nullable().nullish(),
					is_default_limit: z.boolean().nullish(),
					apps_owned: z.union([z.number(), z.string()]).nullish(),
					agents_owned: z.union([z.number(), z.string()]).nullish(),
					apps_shared: z.union([z.number(), z.string()]).nullish(),
					agents_shared: z.union([z.number(), z.string()]).nullish(),
					last_active: z.string().nullable().nullish(),
					last_seen: z.string().nullable().nullish(),
				}),
			)
			.nullish(),
		next_cursor: z.string().nullable().nullish(),
		has_more: z.boolean().nullish(),
		total: z.union([z.number(), z.string()]).nullish(),
		monthly_limit: z.union([z.number(), z.string()]).nullable().nullish(),
		default_member_credit_limit: z
			.union([z.number(), z.string()])
			.nullable()
			.nullish(),
	}),
	'members.setRole': z.looseObject({
		status: z.string().nullish(),
		message: z.string().nullish(),
	}),
	'members.setCreditLimit': z.looseObject({
		status: z.string().nullish(),
		message: z.string().nullish(),
	}),
	'members.setDefaultCreditLimit': z.looseObject({
		status: z.string().nullish(),
		message: z.string().nullish(),
	}),
	'members.remove': z.looseObject({
		status: z.string().nullish(),
		message: z.string().nullish(),
	}),
	'members.invite': z.looseObject({ email_sent: z.boolean().nullish() }),
	'members.resendInvitation': z.looseObject({
		email_sent: z.boolean().nullish(),
	}),
	'groups.list': z.looseObject({
		groups: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					name: z.string().nullish(),
					description: z.string().nullable().nullish(),
					source: z.string().nullish(),
					role: z.string().nullable().nullish(),
					member_count: z.union([z.number(), z.string()]).nullish(),
					unresolved_count: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
	}),
	'groups.create': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		description: z.string().nullable().nullish(),
		source: z.string().nullish(),
		role: z.string().nullable().nullish(),
		member_count: z.union([z.number(), z.string()]).nullish(),
		unresolved_count: z.union([z.number(), z.string()]).nullish(),
	}),
	'groups.update': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		description: z.string().nullable().nullish(),
		source: z.string().nullish(),
		role: z.string().nullable().nullish(),
		member_count: z.union([z.number(), z.string()]).nullish(),
		unresolved_count: z.union([z.number(), z.string()]).nullish(),
	}),
	'groups.remove': z.looseObject({
		status: z.string().nullish(),
		message: z.string().nullish(),
	}),
	'groups.listMembers': z.looseObject({
		members: z
			.array(
				z.looseObject({
					email: z.string().nullish(),
					user_id: replyId.nullable().nullish(),
					full_name: z.string().nullable().nullish(),
					profile_image_url: z.string().nullable().nullish(),
				}),
			)
			.nullish(),
		total: z.union([z.number(), z.string()]).nullish(),
		has_more: z.boolean().nullish(),
	}),
	'groups.addMembers': z.looseObject({
		status: z.string().nullish(),
		message: z.string().nullish(),
	}),
	'groups.removeMembers': z.looseObject({
		status: z.string().nullish(),
		message: z.string().nullish(),
	}),
	'skills.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: replyId.nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				enabled: z.boolean().nullish(),
				created_by: z.string().nullish(),
				created_date: z.string().nullish(),
				updated_date: z.string().nullish(),
			}),
		),
		total: z.union([z.number(), z.string()]).nullish(),
	}),
	'skills.get': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		description: z.string().nullish(),
		body: z.string().nullish(),
		enabled: z.boolean().nullish(),
		created_by: z.string().nullish(),
		created_date: z.string().nullish(),
		updated_date: z.string().nullish(),
	}),
	'skills.create': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		description: z.string().nullish(),
		body: z.string().nullish(),
		enabled: z.boolean().nullish(),
		created_by: z.string().nullish(),
		created_date: z.string().nullish(),
		updated_date: z.string().nullish(),
	}),
	'skills.update': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		description: z.string().nullish(),
		body: z.string().nullish(),
		enabled: z.boolean().nullish(),
		created_by: z.string().nullish(),
		created_date: z.string().nullish(),
		updated_date: z.string().nullish(),
	}),
	'skills.remove': z.looseObject({
		status: z.string().nullish(),
		message: z.string().nullish(),
	}),
	'brands.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: replyId.nullish(),
				title: z.string().nullish(),
				logo_url: z.string().nullable().nullish(),
				is_default: z.boolean().nullish(),
				tagline: z.string().nullable().nullish(),
				colors: z.array(z.string().nullable()).nullish(),
				fonts: z.array(z.string().nullable()).nullish(),
				status: z.string().nullish(),
				failure_message: z.string().nullable().nullish(),
			}),
		),
	}),
	'brands.get': z.looseObject({
		id: identifier,
		title: z.string().nullish(),
		kit: z.record(z.string(), z.json()).nullish(),
		design_system: z.record(z.string(), z.json()).nullish(),
		status: z.string().nullish(),
		generation_step: z.string().nullable().nullish(),
		failure_message: z.string().nullable().nullish(),
		preview: z
			.looseObject({
				title: z.string().nullable().nullish(),
				logo_url: z.string().nullable().nullish(),
				mark_url: z.string().nullable().nullish(),
				colors: z.array(z.string().nullable()).nullish(),
				fonts: z.array(z.string().nullable()).nullish(),
			})
			.nullish(),
	}),
	'brands.replace': z.looseObject({
		status: z.string().nullish(),
		message: z.string().nullish(),
	}),
	'brands.remove': z.looseObject({
		status: z.string().nullish(),
		message: z.string().nullish(),
	}),
	'brands.setDefault': z.looseObject({
		status: z.string().nullish(),
		message: z.string().nullish(),
	}),
	'billing.get': z.looseObject({
		invoices: z
			.array(
				z.looseObject({
					id: replyId.nullable().nullish(),
					provider: z.string().nullish(),
					amount: z.union([z.number(), z.string()]).nullable().nullish(),
					currency: z.string().nullish(),
					status: z.string().nullable().nullish(),
					date: z.union([z.number(), z.string()]).nullable().nullish(),
					period_start: z.union([z.number(), z.string()]).nullable().nullish(),
					period_end: z.union([z.number(), z.string()]).nullable().nullish(),
					hosted_invoice_url: z.string().nullable().nullish(),
					invoice_pdf: z.string().nullable().nullish(),
					description: z.string().nullable().nullish(),
					billing_reason: z.string().nullable().nullish(),
					disputed: z.boolean().nullable().nullish(),
					payment_failed: z.boolean().nullable().nullish(),
					app_name: z.string().nullable().nullish(),
				}),
			)
			.nullish(),
		payment_methods: z
			.array(
				z.looseObject({
					id: replyId.nullable().nullish(),
					brand: z.string().nullish(),
					last4: z.string().nullish(),
					exp_month: z.union([z.number(), z.string()]).nullable().nullish(),
					exp_year: z.union([z.number(), z.string()]).nullable().nullish(),
					is_default: z.boolean().nullable().nullish(),
				}),
			)
			.nullish(),
		billing_information: z
			.looseObject({
				name: z.string().nullable().nullish(),
				email: z.string().nullable().nullish(),
				billing_address: z.string().nullable().nullish(),
			})
			.nullish(),
		default_card_payment_method_id: replyId.nullable().nullish(),
	}),
	'billing.listPlans': z.looseObject({
		tiers: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					display_name: z.string().nullish(),
					rank: z.union([z.number(), z.string()]).nullish(),
					hidden: z.boolean().nullish(),
					limits: z
						.looseObject({
							monthly_message_credits: z
								.union([z.number(), z.string()])
								.nullish(),
							monthly_integration_credits: z
								.union([z.number(), z.string()])
								.nullish(),
							daily_message_limit: z
								.union([z.number(), z.string()])
								.nullable()
								.nullish(),
							max_apps: z.union([z.number(), z.string()]).nullable().nullish(),
						})
						.nullish(),
					features: z.array(z.string().nullable()).nullish(),
					pricing: z
						.record(z.string(), z.union([z.number(), z.string()]).nullable())
						.nullish(),
					price_ids: z.record(z.string(), z.string().nullable()).nullish(),
					wix_product_id: replyId.nullable().nullish(),
				}),
			)
			.nullish(),
		hierarchy: z.array(z.string().nullable()).nullish(),
		free_tier: z.string().nullish(),
		recommended_tier: z.string().nullish(),
		currency: z.string().nullish(),
		next_cursor: z.string().nullable().nullish(),
	}),
};
