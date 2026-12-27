import { FileInputSchema } from 'corsair/http';
import { z } from 'zod';

// z.json() stands where the reference gives no shape, or where people choose the
// names of the fields themselves.

// IDs appear as numbers in some replies and as text in others. Take either.
const identifier = z.union([z.number(), z.string().min(1)]);
// The same in replies, where an empty text means that there is none.
const reference = z.union([z.number(), z.string()]);
// One part of a path. Anything that could lead to another route is refused, also
// when it is encoded already. The client encodes the rest once.
const segment = identifier.refine(
	(v) =>
		!/^\.{1,2}$/.test(String(v)) && !/[\\/%?#\s\x00-\x1f\x7f]/.test(String(v)),
);
// Amounts and counts come back as numbers or as decimal text.
const numeric = z.union([z.number(), z.string()]);
// 2026-02-30 would otherwise become March 2.
const exists = (v: string) => {
	const date = new Date(v.slice(0, 10) + 'T00:00:00Z');
	return (
		!Number.isNaN(date.getTime()) &&
		date.toISOString().startsWith(v.slice(0, 10))
	);
};
const day = z
	.string()
	.regex(/^\d{4}-\d\d-\d\d$/)
	.refine(exists, 'Use a date that exists');
const moment = z
	.string()
	.regex(
		/^\d{4}-\d\d-\d\dT([01]\d|2[0-3]):[0-5]\d(:[0-5]\d(\.\d+)?)?(Z|[+-]([01]\d|2[0-3]):?[0-5]\d)$/,
	)
	.refine(
		(v) => exists(v) && !Number.isNaN(Date.parse(v)),
		'Use a date that exists',
	)
	.describe('A time with its offset, such as 2027-01-04T12:00:00Z.');
// A masked address such as a***@***.*** is refused, so it can't be saved back.
const email = z.string().regex(/^[^\s@*]+@[^\s@*.]+(\.[^\s@*.]+)+$/);
const some = <T extends z.ZodType>(schema: T) =>
	schema.refine(
		// An update without a single field would change nothing and still look done.
		(v) => Object.values(v as object).some((x) => x !== undefined),
		'Send at least one field',
	);
// The examples in the docs stand in for words of the person, and are never sent.
const own = (v: string) => !/^\s*<[^<>]*>\s*$/.test(v);
// Titles and search words can hold anything, a slash too. It is encoded on the way out.
const words = z
	.string()
	.min(1)
	.refine((v) => !/^\.{1,2}$/.test(v), 'Cannot be only dots');
const branchName = z
	.string()
	.max(200)
	.regex(
		/^v?(stable|main[A-Za-z0-9.-]*|\d+(\.\d+){0,2}(-[^/_]*)?)(_.*)?$/,
		'Use stable, a version such as 2.0, or a branch such as 2.0_new-guide',
	);
const sectionName = z.string().regex(/^[a-z0-9][a-z0-9_-]{0,29}$/);
const view = z.enum(['public', 'anyone_with_link']);
const switched = z.enum(['enabled', 'disabled']);
const text = z.string().nullable();
const image = z.strictObject({
	uri: z
		.string()
		.regex(
			/^\/images\/[a-f\d]{24}$/,
			'Use the uri of images.list or images.upload',
		)
		.nullable(),
});
const color = z
	.string()
	.regex(/^#[0-9A-Fa-f]{6}$/, 'Use a color such as #0366d6');
const branchOnly = z
	.string()
	.max(200)
	.regex(
		/^v?(main[A-Za-z0-9.-]*|\d+(\.\d+){0,2}(-[^/_]*)?)_.+$/,
		'Use the name of a branch, such as 2.0_new-guide. For a version there is branches.deleteVersion',
	);
const versionOnly = z
	.string()
	.max(200)
	.regex(
		/^v?(main[A-Za-z0-9.-]*|\d+(\.\d+){0,2}(-[^/_]*)?)$/,
		'Use the number of a version, such as 1.0. stable is not taken: name the version you mean',
	);
const oneSource = (v: {
	schema?: z.infer<typeof FileInputSchema>;
	url?: string;
}) => (v.schema === undefined) !== (v.url === undefined);
const branchHasNameOnly = (v: { name?: string }) =>
	!v.name?.includes('_') ||
	Object.entries(v).every(
		([key, value]) => key === 'name' || value === undefined,
	);
// The settings of a project, without the keys and secrets among them.
const projectSettings = z.looseObject({
	ai: z
		.looseObject({
			ai_writer: z
				.looseObject({
					allow_public_changelog_edits: z.boolean().nullish(),
					enabled: z.boolean().nullish(),
				})
				.nullish(),
			chat: z
				.looseObject({
					enabled: z.boolean().nullish(),
					knowledge: z
						.looseObject({ custom_knowledge: z.string().nullish() })
						.nullish(),
					models: z
						.array(
							z.looseObject({
								enabled: z.boolean().nullish(),
								id: reference.nullish(),
								provider: z.string().nullish(),
								name: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			discovery: z
				.looseObject({
					content_signal: z
						.looseObject({
							ai_train: z.boolean().nullish(),
							search: z.boolean().nullish(),
							ai_input: z.boolean().nullish(),
						})
						.nullish(),
					link_headers: z.boolean().nullish(),
					markdown_negotiation: z.boolean().nullish(),
					agent_hint_banner: z.boolean().nullish(),
					agent_instructions: z.string().nullish(),
					agent_instructions_enabled: z.boolean().nullish(),
					show_sub_pages: z.boolean().nullish(),
					show_sibling_pages: z.boolean().nullish(),
					show_whats_next: z.boolean().nullish(),
					api_catalog: z.boolean().nullish(),
					agent_skills_index: z.boolean().nullish(),
					mcp_server_card: z.boolean().nullish(),
					custom_mcp_server_card: z
						.looseObject({
							enabled: z.boolean().nullish(),
							name: z.string().nullish(),
							title: z.string().nullish(),
							description: z.string().nullish(),
							version: z.string().nullish(),
							urls: z.array(z.string()).nullish(),
							extra: z.string().nullish(),
						})
						.nullish(),
					webmcp: z.boolean().nullish(),
					oauth: z
						.looseObject({
							type: z.string().nullish(),
							issuer_url: z.string().nullish(),
							authorization_servers: z.array(z.string()).nullish(),
							resource_identifier: z.string().nullish(),
							scopes_supported: z.array(z.string()).nullish(),
						})
						.nullish(),
				})
				.nullish(),
			docs_audit: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
			hidden: z.boolean().nullish(),
			inline_editor: z
				.looseObject({ enabled: z.boolean().nullish() })
				.nullish(),
			linter: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
			readiness: z
				.looseObject({
					status: z.string().nullish(),
					score: numeric.nullish(),
					grade: z.string().nullish(),
					category_scores: z
						.record(
							z.string(),
							z.looseObject({
								score: numeric.nullish(),
								grade: z.string().nullish(),
							}),
						)
						.nullish(),
					pages: z.array(z.string()).nullish(),
					summary: z
						.looseObject({
							total: numeric.nullish(),
							pass: numeric.nullish(),
							warn: numeric.nullish(),
							fail: numeric.nullish(),
							skip: numeric.nullish(),
							error: numeric.nullish(),
						})
						.nullish(),
					results: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								category: z.string().nullish(),
								status: z.string().nullish(),
								message: z.string().nullish(),
							}),
						)
						.nullish(),
					resolutions: z.record(z.string(), z.string()).nullish(),
					cap: z
						.looseObject({
							cap: numeric.nullish(),
							check_id: reference.nullish(),
							reason: z.string().nullish(),
						})
						.nullish(),
					last_checked_at: z.string().nullish(),
					error_message: z.string().nullish(),
				})
				.nullish(),
			owlbot: z
				.looseObject({
					enabled: z.boolean().nullish(),
					new_experience: z.boolean().nullish(),
					placements: z.array(z.string()).nullish(),
					visibility: z.string().nullish(),
					is_paying: z.boolean().nullish(),
					trial: z.looseObject({ is_paying: z.boolean().nullish() }).nullish(),
					customization: z
						.looseObject({
							advanced_instruction: z.string().nullish(),
							advanced_mode_enabled: z.boolean().nullish(),
							ai_disclaimer_text: z.string().nullish(),
							answer_length: z.string().nullish(),
							custom_tone: z.string().nullish(),
							default_answer: z.string().nullish(),
							forbidden_words: z.string().nullish(),
							show_ai_disclaimer: z.boolean().nullish(),
							show_in_search: z.boolean().nullish(),
							tone: z.string().nullish(),
						})
						.nullish(),
					example_questions: z
						.looseObject({
							question1: z.string().nullish(),
							question2: z.string().nullish(),
							question3: z.string().nullish(),
						})
						.nullish(),
					knowledge: z.string().nullish(),
					llm_options: z
						.looseObject({
							model: z.looseObject({ model_id: reference.nullish() }).nullish(),
						})
						.nullish(),
					project_scoped_knowledge: z.boolean().nullish(),
					cross_version: z
						.looseObject({ enabled: z.boolean().nullish() })
						.nullish(),
				})
				.nullish(),
			github: z
				.looseObject({
					writer: z
						.looseObject({
							delete_docs_branch: z.string().nullish(),
							merge_docs_branch: z.string().nullish(),
							open_docs_pr: z.boolean().nullish(),
							rerun_on_new_commits: z.boolean().nullish(),
							status_check: z.boolean().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			slack: z
				.looseObject({
					writer: z
						.looseObject({
							allow_branch_deletion: z.boolean().nullish(),
							allow_branch_merge: z.boolean().nullish(),
						})
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	allow_crawlers: z.string().nullish(),
	api_designer: z
		.looseObject({ allow_editing: z.string().nullish() })
		.nullish(),
	appearance: z
		.looseObject({
			border_radius: z.string().nullish(),
			brand: z
				.looseObject({
					primary_color: z.string().nullish(),
					primary_color_dark: z.string().nullish(),
					link_color: z.string().nullish(),
					link_color_dark: z.string().nullish(),
					theme: z.string().nullish(),
					theme_preset: z.string().nullish(),
					background: z
						.looseObject({
							color: z.string().nullish(),
							color_dark: z.string().nullish(),
							tint: z.string().nullish(),
							tint_dark: z.string().nullish(),
						})
						.nullish(),
					border: z
						.looseObject({
							color: z.string().nullish(),
							color_dark: z.string().nullish(),
						})
						.nullish(),
					breadcrumbs: z
						.looseObject({
							color: z.string().nullish(),
							color_dark: z.string().nullish(),
						})
						.nullish(),
					content_link: z
						.looseObject({
							color: z.string().nullish(),
							color_dark: z.string().nullish(),
							underline: z.string().nullish(),
							underline_dark: z.string().nullish(),
						})
						.nullish(),
					header: z
						.looseObject({
							color: z.string().nullish(),
							color_dark: z.string().nullish(),
						})
						.nullish(),
					sidebar: z
						.looseObject({
							border: z.string().nullish(),
							border_dark: z.string().nullish(),
						})
						.nullish(),
					askai: z
						.looseObject({
							color: z.string().nullish(),
							color_dark: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			changelog: z
				.looseObject({
					layout: z.string().nullish(),
					show_author: z.boolean().nullish(),
					show_exact_date: z.boolean().nullish(),
				})
				.nullish(),
			custom_code: z
				.looseObject({
					css: z.string().nullish(),
					js: z.string().nullish(),
					html: z
						.looseObject({
							header: z.string().nullish(),
							home_footer: z.string().nullish(),
							page_footer: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			footer: z.looseObject({ readme_logo: z.string().nullish() }).nullish(),
			header: z
				.looseObject({
					type: z.string().nullish(),
					color_scheme_toggle: z.string().nullish(),
					gradient_color: z.string().nullish(),
					link_style: z.string().nullish(),
					overlay: z
						.looseObject({
							image: z
								.looseObject({
									name: z.string().nullish(),
									width: numeric.nullish(),
									height: numeric.nullish(),
									color: z.string().nullish(),
									links: z
										.looseObject({ original_url: z.string().nullish() })
										.nullish(),
									uri: z.string().nullish(),
									url: z.string().nullish(),
								})
								.nullish(),
							type: z.string().nullish(),
							fill: z.string().nullish(),
							position: z.string().nullish(),
						})
						.nullish(),
					subnav: z.looseObject({ alignment: z.string().nullish() }).nullish(),
				})
				.nullish(),
			layout: z
				.looseObject({
					full_width: z.string().nullish(),
					sticky_header: z.boolean().nullish(),
					style: z.string().nullish(),
				})
				.nullish(),
			logo: z
				.looseObject({
					dark_mode: z
						.looseObject({
							name: z.string().nullish(),
							width: numeric.nullish(),
							height: numeric.nullish(),
							color: z.string().nullish(),
							links: z
								.looseObject({ original_url: z.string().nullish() })
								.nullish(),
							uri: z.string().nullish(),
							url: z.string().nullish(),
						})
						.nullish(),
					main: z
						.looseObject({
							name: z.string().nullish(),
							width: numeric.nullish(),
							height: numeric.nullish(),
							color: z.string().nullish(),
							links: z
								.looseObject({ original_url: z.string().nullish() })
								.nullish(),
							uri: z.string().nullish(),
							url: z.string().nullish(),
						})
						.nullish(),
					favicon: z
						.looseObject({
							name: z.string().nullish(),
							width: numeric.nullish(),
							height: numeric.nullish(),
							color: z.string().nullish(),
							links: z
								.looseObject({ original_url: z.string().nullish() })
								.nullish(),
							uri: z.string().nullish(),
							url: z.string().nullish(),
						})
						.nullish(),
					size: z.string().nullish(),
				})
				.nullish(),
			markdown: z
				.looseObject({
					callouts: z
						.looseObject({ icon_font: z.string().nullish() })
						.nullish(),
				})
				.nullish(),
			typography: z
				.looseObject({
					heading_font: z.string().nullish(),
					body_font: z.string().nullish(),
					code_font: z.string().nullish(),
					spacing: z.string().nullish(),
					custom_heading: z
						.looseObject({
							url: z.string().nullish(),
							filename: z.string().nullish(),
							format: z.string().nullish(),
						})
						.nullish(),
					custom_body: z
						.looseObject({
							regular: z
								.looseObject({
									url: z.string().nullish(),
									filename: z.string().nullish(),
									format: z.string().nullish(),
								})
								.nullish(),
							medium: z
								.looseObject({
									url: z.string().nullish(),
									filename: z.string().nullish(),
									format: z.string().nullish(),
								})
								.nullish(),
							semibold: z
								.looseObject({
									url: z.string().nullish(),
									filename: z.string().nullish(),
									format: z.string().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					custom_code: z
						.looseObject({
							url: z.string().nullish(),
							filename: z.string().nullish(),
							format: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			navigation: z
				.looseObject({
					collapsible_categories: z.string().nullish(),
					breadcrumbs: z.string().nullish(),
					first_page: z.string().nullish(),
					left: z
						.array(
							z.looseObject({
								type: z.string().nullish(),
								title: z.string().nullish(),
								url: z.string().nullish(),
								custom_page: z.string().nullish(),
							}),
						)
						.nullish(),
					links: z
						.looseObject({
							changelog: z
								.looseObject({
									label: z.string().nullish(),
									alias: z.string().nullish(),
									visibility: z.string().nullish(),
								})
								.nullish(),
							discussions: z
								.looseObject({
									label: z.string().nullish(),
									alias: z.string().nullish(),
									visibility: z.string().nullish(),
								})
								.nullish(),
							home: z
								.looseObject({
									label: z.string().nullish(),
									visibility: z.string().nullish(),
								})
								.nullish(),
							graphql: z
								.looseObject({
									label: z.string().nullish(),
									visibility: z.string().nullish(),
									schema: z.string().nullish(),
								})
								.nullish(),
							guides: z
								.looseObject({
									label: z.string().nullish(),
									alias: z.string().nullish(),
									visibility: z.string().nullish(),
								})
								.nullish(),
							recipes: z
								.looseObject({
									label: z.string().nullish(),
									alias: z.string().nullish(),
									visibility: z.string().nullish(),
								})
								.nullish(),
							reference: z
								.looseObject({
									label: z.string().nullish(),
									alias: z.string().nullish(),
									visibility: z.string().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					logo_link: z.string().nullish(),
					page_icons: z.string().nullish(),
					right: z
						.array(
							z.looseObject({
								type: z.string().nullish(),
								title: z.string().nullish(),
								url: z.string().nullish(),
								custom_page: z.string().nullish(),
							}),
						)
						.nullish(),
					search_modal: z.string().nullish(),
					sub_nav: z
						.array(
							z.looseObject({
								type: z.string().nullish(),
								title: z.string().nullish(),
								url: z.string().nullish(),
								custom_page: z.string().nullish(),
							}),
						)
						.nullish(),
					subheader_layout: z.string().nullish(),
					version: z.string().nullish(),
				})
				.nullish(),
			print_button: z.string().nullish(),
			table_of_contents: z.string().nullish(),
			toc_variant: z.string().nullish(),
			ai: z
				.looseObject({
					dropdown: z.string().nullish(),
					options: z
						.looseObject({
							ask_ai: z.string().nullish(),
							chatgpt: z.string().nullish(),
							claude: z.string().nullish(),
							clipboard: z.string().nullish(),
							mcp: z
								.looseObject({
									command: z.string().nullish(),
									config: z.string().nullish(),
									cursor: z.string().nullish(),
									vscode: z.string().nullish(),
								})
								.nullish(),
							view_as_markdown: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			landing_page: z
				.looseObject({
					promo: z
						.looseObject({
							title: z.string().nullish(),
							text: z.string().nullish(),
							content_type: z.string().nullish(),
							html: z.string().nullish(),
							button_primary: z.string().nullish(),
							button_secondary: z.string().nullish(),
						})
						.nullish(),
					sections: z
						.array(
							z.looseObject({
								type: z.string().nullish(),
								alignment: z.string().nullish(),
								title: z.string().nullish(),
								text: z.string().nullish(),
								html: z.string().nullish(),
								page_type: z.string().nullish(),
								side: z.string().nullish(),
								media_type: z.string().nullish(),
								media_html: z.string().nullish(),
								media_image: z.string().nullish(),
								media_code: z.string().nullish(),
								group0: z
									.looseObject({
										title: z.string().nullish(),
										text: z.string().nullish(),
									})
									.nullish(),
								group1: z
									.looseObject({
										title: z.string().nullish(),
										text: z.string().nullish(),
									})
									.nullish(),
								group2: z
									.looseObject({
										title: z.string().nullish(),
										text: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			whats_next_label: z.string().nullish(),
		})
		.nullish(),
	canonical_url: z.string().nullish(),
	custom_domain: z
		.looseObject({
			name: z.string().nullish(),
			target: z.string().nullish(),
			validation: z
				.looseObject({
					status: z.string().nullish(),
					code: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	custom_login: z
		.looseObject({
			jwt_expiration_time: numeric.nullish(),
			login_url: z.string().nullish(),
			logout_url: z.string().nullish(),
		})
		.nullish(),
	custom_style_guides: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				style_guide: z.string().nullish(),
				errors: z.string().nullish(),
				warnings: z.string().nullish(),
			}),
		)
		.nullish(),
	default_version: z.looseObject({ name: z.string().nullish() }).nullish(),
	description: z.string().nullish(),
	glossary: z
		.array(
			z.looseObject({
				term: z.string().nullish(),
				definition: z.json().nullish(),
				inherited: z.boolean().nullish(),
			}),
		)
		.nullish(),
	health_check: z
		.looseObject({
			provider: z.string().nullish(),
			settings: z
				.looseObject({
					manual: z
						.looseObject({
							status: z.string().nullish(),
							url: z.string().nullish(),
						})
						.nullish(),
					statuspage: z.looseObject({ id: reference.nullish() }).nullish(),
				})
				.nullish(),
		})
		.nullish(),
	hide_unchanged_branches: z.boolean().nullish(),
	homepage_url: z.string().nullish(),
	i18n: z
		.looseObject({
			defaultLanguage: z.string().nullish(),
			languages: z
				.array(
					z.union([
						z.looseObject({
							code: z.string().nullish(),
							type: z.string().nullish(),
						}),
						z.looseObject({
							code: z.string().nullish(),
							type: z.string().nullish(),
							project_ids: z.array(reference).nullish(),
							nav_names: z
								.looseObject({
									changelog: z.string().nullish(),
									discuss: z.string().nullish(),
									docs: z.string().nullish(),
									recipes: z.string().nullish(),
									reference: z.string().nullish(),
									tutorials: z.string().nullish(),
								})
								.nullish(),
							topnav_labels: z
								.looseObject({
									custom_page: z.record(z.string(), z.string()).nullish(),
									link_url: z.record(z.string(), z.string()).nullish(),
								})
								.nullish(),
							ai_disclaimer_text: z.string().nullish(),
							publish_mode: z.string().nullish(),
						}),
					]),
				)
				.nullish(),
			state: z.string().nullish(),
			do_not_translate_words: z
				.looseObject({
					en: z.array(z.string()).nullish(),
					ar: z.array(z.string()).nullish(),
					cs: z.array(z.string()).nullish(),
					de: z.array(z.string()).nullish(),
					es: z.array(z.string()).nullish(),
					fr: z.array(z.string()).nullish(),
					id: z.array(reference).nullish(),
					it: z.array(z.string()).nullish(),
					ja: z.array(z.string()).nullish(),
					ko: z.array(z.string()).nullish(),
					nl: z.array(z.string()).nullish(),
					pl: z.array(z.string()).nullish(),
					pt: z.array(z.string()).nullish(),
					ru: z.array(z.string()).nullish(),
					sw: z.array(z.string()).nullish(),
					tr: z.array(z.string()).nullish(),
					vi: z.array(z.string()).nullish(),
					zh: z.array(z.string()).nullish(),
					'zh-Hant': z.array(z.string()).nullish(),
				})
				.nullish(),
			custom_contexts: z
				.looseObject({
					en: z.string().nullish(),
					ar: z.string().nullish(),
					cs: z.string().nullish(),
					de: z.string().nullish(),
					es: z.string().nullish(),
					fr: z.string().nullish(),
					id: reference.nullish(),
					it: z.string().nullish(),
					ja: z.string().nullish(),
					ko: z.string().nullish(),
					nl: z.string().nullish(),
					pl: z.string().nullish(),
					pt: z.string().nullish(),
					ru: z.string().nullish(),
					sw: z.string().nullish(),
					tr: z.string().nullish(),
					vi: z.string().nullish(),
					zh: z.string().nullish(),
					'zh-Hant': z.string().nullish(),
				})
				.nullish(),
			llm_options: z
				.looseObject({
					model: z.looseObject({ model_id: reference.nullish() }).nullish(),
				})
				.nullish(),
			ai_unlocked_languages: z.array(z.string()).nullish(),
		})
		.nullish(),
	integrations: z
		.looseObject({
			aws: z
				.looseObject({
					readme_webhook_login: z
						.looseObject({
							external_id: reference.nullish(),
							region: z.string().nullish(),
							role_arn: z.string().nullish(),
							usage_plan_id: reference.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			bing: z.looseObject({ verify: z.string().nullish() }).nullish(),
			google: z
				.looseObject({
					analytics: z.string().nullish(),
					site_verification: z.string().nullish(),
				})
				.nullish(),
			heap: z.looseObject({ id: reference.nullish() }).nullish(),
			intercom: z
				.looseObject({
					app_id: reference.nullish(),
					secure_mode: z
						.looseObject({ email_only: z.boolean().nullish() })
						.nullish(),
				})
				.nullish(),
			postman: z
				.looseObject({
					client_id: reference.nullish(),
					is_connected: z.boolean().nullish(),
				})
				.nullish(),
			koala: z.record(z.string(), z.json()).nullish(),
			localize: z.record(z.string(), z.json()).nullish(),
			recaptcha: z.looseObject({ site_key: z.string().nullish() }).nullish(),
			segment: z.looseObject({ domain: z.string().nullish() }).nullish(),
			speakeasy: z.looseObject({ spec_url: z.string().nullish() }).nullish(),
			typekit: z.record(z.string(), z.json()).nullish(),
			zendesk: z.looseObject({ subdomain: z.string().nullish() }).nullish(),
		})
		.nullish(),
	mcp: z
		.looseObject({
			state: z.string().nullish(),
			custom_tools: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						description: z.string().nullish(),
						body: z.string().nullish(),
					}),
				)
				.nullish(),
			disabled_routes: z.array(z.string()).nullish(),
			explicitly_enabled_routes: z.array(z.string()).nullish(),
			disabled_tools: z.array(z.string()).nullish(),
			has_password: z.boolean().nullish(),
			privacy: z.record(z.string(), z.json()).nullish(),
			oauth_pages: z
				.looseObject({
					auth_url: z.string().nullish(),
					success_url: z.string().nullish(),
					error_url: z.string().nullish(),
				})
				.nullish(),
			init_instructions: z.string().nullish(),
			inherited_init_instructions: z.string().nullish(),
			oauth_callback_url: z.string().nullish(),
			inherit_oauth_credentials: z.boolean().nullish(),
			require_oauth_sign_in: z.boolean().nullish(),
		})
		.nullish(),
	name: z.string().nullish(),
	onboarding_completed: z
		.looseObject({
			api: z.boolean().nullish(),
			appearance: z.boolean().nullish(),
			documentation: z.boolean().nullish(),
			domain: z.boolean().nullish(),
			jwt: z.boolean().nullish(),
			logs: z.boolean().nullish(),
			metricsSDK: z.boolean().nullish(),
			ai_ready: z.boolean().nullish(),
			team: z.boolean().nullish(),
			git_sync: z.boolean().nullish(),
			agent: z.boolean().nullish(),
		})
		.nullish(),
	pages: z
		.looseObject({
			not_found: z.string().nullish(),
			not_found_suggestions: z
				.looseObject({
					show_logo: z.boolean().nullish(),
					suggested_links: z.boolean().nullish(),
				})
				.nullish(),
			default_visibility: z.string().nullish(),
		})
		.nullish(),
	parent: z.string().nullish(),
	owner: z.looseObject({ id: reference.nullish() }).nullish(),
	metrics: z
		.looseObject({
			monthly_purchase_limit: numeric.nullish(),
			monthly_limit: numeric.nullish(),
			pii: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
			voting: z
				.looseObject({
					page_quality: z
						.looseObject({ enabled: z.boolean().nullish() })
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	privacy: z
		.looseObject({
			branches: z.string().nullish(),
			openapi: z.string().nullish(),
			view: z.string().nullish(),
		})
		.nullish(),
	redirects: z
		.array(z.looseObject({ from: z.string(), to: z.string() }))
		.nullish(),
	reference: z
		.looseObject({
			api_sdk_snippets: z.string().nullish(),
			sdk_snippets: z.looseObject({ external: z.string().nullish() }).nullish(),
			defaults: z.string().nullish(),
			show_openapi_download: z.string().nullish(),
			fill_optional_objects_on_expand: z.string().nullish(),
			validate_required_fields: z.string().nullish(),
			json_editor: z.string().nullish(),
			method_badge_style: z.string().nullish(),
			flat_sections: z.string().nullish(),
			param_font: z.string().nullish(),
			credentials: z.string().nullish(),
			param_inputs: z.string().nullish(),
			request_examples: z.string().nullish(),
			request_history: z.string().nullish(),
			oauth_flows: z.string().nullish(),
			oneof_layout: z.string().nullish(),
			response_examples: z.string().nullish(),
			response_schemas: z.string().nullish(),
			show_method_in_sidebar: z.string().nullish(),
			webhook_badge: z.string().nullish(),
		})
		.nullish(),
	seo: z.looseObject({ overwrite_title_tag: z.string().nullish() }).nullish(),
	sitemap: z.string().nullish(),
	llms_txt: z.string().nullish(),
	llms_txt_options: z
		.looseObject({
			split: z
				.looseObject({
					enabled: z.string().nullish(),
					categories: z.string().nullish(),
				})
				.nullish(),
			query: z.looseObject({ enabled: z.string().nullish() }).nullish(),
			custom: z.looseObject({ enabled: z.string().nullish() }).nullish(),
		})
		.nullish(),
	ssl: z.looseObject({ min_tls_version: z.string().nullish() }).nullish(),
	hsts: z.looseObject({ include_subdomains: z.boolean().nullish() }).nullish(),
	subdomain: z.string().nullish(),
	suggested_edits: z.string().nullish(),
	variable_defaults: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				default: z.string().nullish(),
				source: z.string().nullish(),
				type: z.string().nullish(),
				scheme: z.string().nullish(),
			}),
		)
		.nullish(),
	webhooks: z
		.array(
			z.looseObject({
				action: z.string().nullish(),
				timeout: numeric.nullish(),
				url: z.string().nullish(),
			}),
		)
		.nullish(),
	id: reference.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	features: z.looseObject({ mdx: z.string().nullish() }).nullish(),
	feature_rules: z
		.looseObject({
			merge: z
				.looseObject({
					requirements: z.array(z.string()).nullish(),
					allow_override: z.array(z.string()).nullish(),
				})
				.nullish(),
		})
		.nullish(),
	git: z
		.looseObject({
			repository_name: z.string().nullish(),
			connection: z
				.looseObject({
					repository: z
						.looseObject({
							provider_type: z.string().nullish(),
							name: z.string().nullish(),
							full_name: z.string().nullish(),
							privacy: z
								.looseObject({
									private: z.boolean().nullish(),
									visibility: z.string().nullish(),
								})
								.nullish(),
							url: z.string().nullish(),
						})
						.nullish(),
					organization: z
						.looseObject({
							name: z.string().nullish(),
							provider_type: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			remediation_status: z.string().nullish(),
			remediated_at: z.string().nullish(),
			remediation_initiated_by: z.string().nullish(),
			remediation_dry_run: z.boolean().nullish(),
			remediation_job_id: reference.nullish(),
		})
		.nullish(),
	permissions: z
		.looseObject({
			appearance: z
				.looseObject({
					private_label: z.string().nullish(),
					custom_code: z
						.looseObject({
							css: z.string().nullish(),
							html: z.string().nullish(),
							js: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			branches: z
				.looseObject({
					merge: z
						.looseObject({
							admin: z.boolean().nullish(),
							editor: z.boolean().nullish(),
						})
						.nullish(),
					approve: z
						.looseObject({
							admin: z.boolean().nullish(),
							editor: z.boolean().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			comments: z
				.looseObject({
					block: z
						.looseObject({
							admin: z.boolean().nullish(),
							editor: z.boolean().nullish(),
						})
						.nullish(),
					create: z
						.looseObject({
							admin: z.boolean().nullish(),
							editor: z.boolean().nullish(),
							viewer: z.boolean().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			versions: z
				.looseObject({
					edit: z
						.looseObject({
							admin: z.boolean().nullish(),
							editor: z.boolean().nullish(),
						})
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	refactored: z
		.looseObject({
			status: z.string().nullish(),
			migrated: z.string().nullish(),
		})
		.nullish(),
	notification_settings: z.record(z.string(), z.json()).nullish(),
	uri: z.string().nullish(),
});

const pagesGetInput = z.strictObject({
	branch: branchName.describe(
		'The branch or version. stable is what readers see by default.',
	),
	section: sectionName.describe(
		'guides, reference, or a section of your own from search.listSections.',
	),
	slug: segment.describe('A URL-safe representation of the resource.'),
	expand_reusable_content: z
		.boolean()
		.optional()
		.describe(
			'Replace reusable content tags in the page body with the content they point to. Defaults to `false`, which returns the tags as written. On a reference page, `true` always returns a reduced API definition and ignores `reduce`.',
		),
	reduce: z
		.boolean()
		.optional()
		.describe(
			'Reduce the attached API definition to the current operation and its dependencies on reference pages. Defaults to `true`. Editors and above can set this to `false` to request the full definition.',
		),
});
const pagesCreateInput = z.strictObject({
	branch: branchName.describe(
		'The branch or version. stable is what readers see by default.',
	),
	section: sectionName.describe(
		'guides, reference, or a section of your own from search.listSections.',
	),
	body: z.strictObject({
		title: z.string().min(1),
		category: z
			.strictObject({
				uri: z.string().regex(/^\/(branches|versions)\/.+\/categories\/.+/),
			})
			.describe(
				'The uri of categories.list, such as /branches/2.0/categories/guides/Setup.',
			),
		slug: z
			.string()
			.min(1)
			.optional()
			.describe(
				'The last part of the address. ReadMe makes one from the title.',
			),
		type: z
			.enum(['basic', 'link', 'endpoint', 'webhook', 'api_config'])
			.optional()
			.describe(
				'basic is a normal page. link sends the reader to content.link.url.',
			),
		content: z
			.strictObject({
				body: text
					.optional()
					.describe('Markdown (MDX). A new text replaces the whole old one.'),
				excerpt: text.optional().describe('The line under the title.'),
				link: z
					.strictObject({
						url: z.url().nullable().optional(),
						new_tab: z.boolean().nullable().optional(),
					})
					.optional(),
				next: z
					.strictObject({
						description: text.optional(),
						pages: z
							.array(
								z.union([
									z.strictObject({
										type: z.literal('page'),
										uri: z.string().startsWith('/'),
										title: text.optional(),
									}),
									z.strictObject({
										type: z.literal('link'),
										url: z.url(),
										title: text,
									}),
								]),
							)
							.optional(),
					})
					.optional()
					.describe('What to read after this page.'),
			})
			.optional(),
		metadata: z
			.strictObject({
				title: text.optional(),
				description: text.optional(),
				keywords: text.optional(),
				image: image.optional(),
			})
			.optional()
			.describe('For search engines and link previews.'),
		parent: z
			.strictObject({
				uri: z
					.string()
					.regex(/^\/(branches|versions)\/.+/)
					.nullable(),
			})
			.optional()
			.describe('The uri of the page above this one.'),
		privacy: z.strictObject({ view }).optional(),
		state: z.enum(['current', 'deprecated']).optional(),
		allow_crawlers: switched.optional(),
		appearance: z
			.strictObject({
				icon: z
					.strictObject({
						name: text,
						type: z.enum(['icon', 'emoji']).nullable(),
					})
					.optional(),
				table_of_contents: z
					.enum(['default', 'enabled', 'disabled'])
					.optional(),
			})
			.optional(),
		position: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Its place in the category, from 0.'),
		api: z
			.strictObject({
				method: z
					.enum([
						'get',
						'put',
						'post',
						'delete',
						'options',
						'head',
						'patch',
						'trace',
					])
					.optional(),
				path: z.string().optional(),
				uri: z
					.string()
					.regex(/^\/(branches|versions)\/.+/)
					.nullable()
					.optional(),
			})
			.optional()
			.describe(
				'Only for reference pages: the endpoint, and the uri of its API definition. null for the uri takes the page off the definition.',
			),
		connections: z
			.strictObject({
				recipes: z
					.array(z.strictObject({ uri: z.string().startsWith('/') }))
					.nullable(),
			})
			.optional(),
	}),
	prefer: z
		.literal('handling=strict')
		.optional()
		.describe(
			'Refuse a slug that is taken. Without it ReadMe adds a number to the slug.',
		),
});
const pagesUpdateInput = z
	.strictObject({
		branch: branchName.describe(
			'The branch or version. stable is what readers see by default.',
		),
		section: sectionName.describe(
			'guides, reference, or a section of your own from search.listSections.',
		),
		slug: segment.describe('A URL-safe representation of the resource.'),
		body: some(
			z.strictObject({
				title: z.string().min(1).optional(),
				category: z
					.strictObject({
						uri: z.string().regex(/^\/(branches|versions)\/.+\/categories\/.+/),
					})
					.optional()
					.describe(
						'The uri of categories.list, such as /branches/2.0/categories/guides/Setup.',
					),
				slug: z
					.string()
					.min(1)
					.optional()
					.describe(
						'The last part of the address. ReadMe makes one from the title.',
					),
				type: z
					.enum(['basic', 'link', 'endpoint', 'webhook', 'api_config'])
					.optional()
					.describe(
						'basic is a normal page. link sends the reader to content.link.url.',
					),
				content: z
					.strictObject({
						body: text
							.optional()
							.describe(
								'Markdown (MDX). A new text replaces the whole old one.',
							),
						excerpt: text.optional().describe('The line under the title.'),
						link: z
							.strictObject({
								url: z.url().nullable().optional(),
								new_tab: z.boolean().nullable().optional(),
							})
							.optional(),
						next: z
							.strictObject({
								description: text.optional(),
								pages: z
									.array(
										z.union([
											z.strictObject({
												type: z.literal('page'),
												uri: z.string().startsWith('/'),
												title: text.optional(),
											}),
											z.strictObject({
												type: z.literal('link'),
												url: z.url(),
												title: text,
											}),
										]),
									)
									.optional(),
							})
							.optional()
							.describe('What to read after this page.'),
					})
					.optional(),
				metadata: z
					.strictObject({
						title: text.optional(),
						description: text.optional(),
						keywords: text.optional(),
						image: image.optional(),
					})
					.optional()
					.describe('For search engines and link previews.'),
				parent: z
					.strictObject({
						uri: z
							.string()
							.regex(/^\/(branches|versions)\/.+/)
							.nullable(),
					})
					.optional()
					.describe('The uri of the page above this one.'),
				privacy: z.strictObject({ view }).optional(),
				state: z.enum(['current', 'deprecated']).optional(),
				allow_crawlers: switched.optional(),
				appearance: z
					.strictObject({
						icon: z
							.strictObject({
								name: text,
								type: z.enum(['icon', 'emoji']).nullable(),
							})
							.optional(),
						table_of_contents: z
							.enum(['default', 'enabled', 'disabled'])
							.optional(),
					})
					.optional(),
				position: z
					.number()
					.int()
					.min(0)
					.optional()
					.describe('Its place in the category, from 0.'),
				api: z
					.strictObject({
						method: z
							.enum([
								'get',
								'put',
								'post',
								'delete',
								'options',
								'head',
								'patch',
								'trace',
							])
							.optional(),
						path: z.string().optional(),
						uri: z
							.string()
							.regex(/^\/(branches|versions)\/.+/)
							.nullable()
							.optional(),
					})
					.optional()
					.describe(
						'Only for reference pages: the endpoint, and the uri of its API definition. null for the uri takes the page off the definition.',
					),
				connections: z
					.strictObject({
						recipes: z
							.array(z.strictObject({ uri: z.string().startsWith('/') }))
							.nullable(),
					})
					.optional(),
				should_redirect: z
					.boolean()
					.optional()
					.describe(
						'With a new slug: send readers from the old address to the new one. ReadMe does it unless you say false.',
					),
				should_cascade_visibility: z
					.boolean()
					.optional()
					.describe(
						'Needed with privacy.view: true changes the pages below this one too, false leaves them as they are.',
					),
			}),
		).refine(
			(v) =>
				v.privacy?.view === undefined ||
				v.should_cascade_visibility !== undefined,
			{
				path: ['should_cascade_visibility'],
				message:
					'With privacy.view, say whether the pages below this one change too',
			},
		),
		prefer: z
			.literal('handling=strict')
			.optional()
			.describe(
				'Refuse a slug that is taken. Without it ReadMe adds a number to the slug.',
			),
		pages_below: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many pages below this one change with it. Needed when should_cascade_visibility is true.',
			),
	})
	.refine(
		(v) =>
			v.body.privacy?.view === undefined ||
			!v.body.should_cascade_visibility ||
			v.pages_below !== undefined,
		{
			path: ['pages_below'],
			message:
				'Say how many pages are below this one: with should_cascade_visibility true they change too',
		},
	);
const pagesDeleteInput = z.strictObject({
	branch: branchName.describe(
		'The branch or version. stable is what readers see by default.',
	),
	section: sectionName.describe(
		'guides, reference, or a section of your own from search.listSections.',
	),
	slug: segment.describe('A URL-safe representation of the resource.'),
	cleanup_definition: z
		.boolean()
		.describe(
			'On a reference page: also take its endpoint out of the API definition when no other page shows it.',
		)
		.optional(),
});
const pagesListCustomBlocksInput = z.strictObject({
	branch: branchName.describe(
		'The branch or version. stable is what readers see by default.',
	),
	section: sectionName.describe(
		'guides, reference, or a section of your own from search.listSections.',
	),
	slug: segment.describe('A URL-safe representation of the resource.'),
	page: z.number().int().min(1).optional().describe('From 1.'),
	per_page: z.number().int().min(1).max(100).optional(),
});
const categoriesListInput = z.strictObject({
	branch: branchName.describe(
		'The branch or version. stable is what readers see by default.',
	),
	section: sectionName.describe(
		'guides, reference, or a section of your own from search.listSections.',
	),
});
const categoriesGetInput = z.strictObject({
	branch: branchName.describe(
		'The branch or version. stable is what readers see by default.',
	),
	section: sectionName.describe(
		'guides, reference, or a section of your own from search.listSections.',
	),
	title: words.describe("The category's name."),
});
const categoriesListPagesInput = z.strictObject({
	branch: branchName.describe(
		'The branch or version. stable is what readers see by default.',
	),
	section: sectionName.describe(
		'guides, reference, or a section of your own from search.listSections.',
	),
	title: words.describe("The category's name."),
});
const categoriesCreateInput = z.strictObject({
	branch: branchName.describe(
		'The branch or version. stable is what readers see by default.',
	),
	body: z.strictObject({
		title: z.string().min(1).describe("The category's name."),
		section: sectionName
			.describe(
				'guide for the guides, reference, or a section of your own. The default is guide.',
			)
			.optional(),
	}),
});
const categoriesUpdateInput = z.strictObject({
	branch: branchName.describe(
		'The branch or version. stable is what readers see by default.',
	),
	section: sectionName.describe(
		'guides, reference, or a section of your own from search.listSections.',
	),
	title: words.describe("The category's name."),
	body: some(
		z.strictObject({
			title: z.string().min(1).optional().describe("The category's name."),
			position: z
				.number()
				.int()
				.min(0)
				.describe('Its place in the sidebar, from 0.')
				.optional(),
		}),
	),
});
const categoriesDeleteInput = z.strictObject({
	branch: branchName.describe(
		'The branch or version. stable is what readers see by default.',
	),
	section: sectionName.describe(
		'guides, reference, or a section of your own from search.listSections.',
	),
	title: words.describe("The category's name."),
});
const branchesListInput = z
	.strictObject({
		sort_by: z
			.enum(['created', 'review_status', 'semver', 'updated'])
			.optional()
			.describe(
				'The sort that should be used for the returned collection. A paginated branch list (`page` or `per_page`) sorted by `review_status` is returned most recently updated first instead. The default is semver.',
			),
		prefix: z
			.string()
			.optional()
			.describe(
				'An optional prefix in the format of `v2.0` used to list all branches with this prefix.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Used to specify further pages (starts at 1). Only applies alongside `prefix`; omit both `page` and `per_page` to get every branch.',
			),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Number of branches to include per page (up to 100, defaults to 10 when `page` is set).',
			),
		search: z
			.string()
			.max(200)
			.optional()
			.describe(
				'Optional case-insensitive search against branch names, or a review status (`draft`, `ready`, `in review`, `approved`). Only applies alongside `prefix`.',
			),
		changes: z
			.enum(['ahead', 'none'])
			.optional()
			.describe(
				'Pass `ahead` to omit branches that have been merged and fallen behind their version, or `none` to return only branches with no commits ahead of their version. Only applies alongside `prefix`.',
			),
	})
	.refine(
		(v) =>
			v.prefix !== undefined ||
			[v.page, v.per_page, v.search, v.changes].every((x) => x === undefined),
		{
			path: ['prefix'],
			message:
				'page, per_page, search and changes only work together with prefix, such as v2.0',
		},
	);
const branchesGetInput = z.strictObject({
	branch: branchName.describe(
		'The branch or version. stable is what readers see by default.',
	),
});
const branchesCreateInput = z.strictObject({
	body: z
		.strictObject({
			name: branchName.describe(
				'A version such as 2.0, or a branch such as 2.0_new-guide: the version, an underscore and a name.',
			),
			base: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The version to copy. The stable one when left out, null for empty docs.',
				),
			display_name: z.string().optional(),
			privacy: z
				.strictObject({
					view: z
						.enum(['default', 'hidden', 'public'])
						.describe(
							'hidden unless you change it. public shows it to readers, default makes it the stable version everybody lands on.',
						),
				})
				.optional(),
			release_stage: z.enum(['beta', 'release']).optional(),
			state: z.enum(['current', 'deprecated']).optional(),
		})
		.refine(
			branchHasNameOnly,
			'A branch takes a name only. The other fields are for versions',
		),
});
const branchesUpdateInput = z.strictObject({
	branch: branchName.describe(
		'The branch or version. stable is what readers see by default.',
	),
	body: some(
		z
			.strictObject({
				name: branchName
					.describe(
						'A version such as 2.0, or a branch such as 2.0_new-guide: the version, an underscore and a name.',
					)
					.optional(),
				display_name: z.string().optional(),
				privacy: z
					.strictObject({
						view: z
							.enum(['default', 'hidden', 'public'])
							.describe(
								'hidden unless you change it. public shows it to readers, default makes it the stable version everybody lands on.',
							),
					})
					.optional(),
				release_stage: z.enum(['beta', 'release']).optional(),
				state: z.enum(['current', 'deprecated']).optional(),
			})
			.refine(
				branchHasNameOnly,
				'A branch takes a name only. The other fields are for versions',
			),
	),
});
const branchesDeleteInput = z.strictObject({
	branch: branchOnly.describe('A branch, such as 2.0_new-guide.'),
	require_no_changes: z
		.boolean()
		.describe(
			'true: refuse when the branch has changes that are not in its version. false: delete them too.',
		),
});
const branchesDeleteVersionInput = z.strictObject({
	branch: versionOnly.describe('The number of the version, such as 1.0.'),
});
const apiDefinitionsListInput = z.strictObject({
	branch: branchName.describe(
		'The branch or version. stable is what readers see by default.',
	),
});
const apiDefinitionsGetInput = z.strictObject({
	branch: branchName.describe(
		'The branch or version. stable is what readers see by default.',
	),
	filename: z
		.string()
		.regex(/^(?!\.)[^/\\]+\.(json|yaml|yml)$/)
		.describe('The filename of the API definition to retrieve.'),
});
const apiDefinitionsCreateInput = z.strictObject({
	branch: branchName.describe(
		'The branch or version. stable is what readers see by default.',
	),
	body: z
		.strictObject({
			schema: FileInputSchema.optional().describe('The API definition.'),
			url: z
				.url({ protocol: /^https?$/ })
				.describe('Where the definition is on the web, instead of a file.')
				.optional(),
		})
		.refine(oneSource, {
			path: ['schema'],
			message: 'Give a file or a url, not both',
		}),
});
const apiDefinitionsUpdateInput = z.strictObject({
	branch: branchName.describe(
		'The branch or version. stable is what readers see by default.',
	),
	filename: z
		.string()
		.regex(/^(?!\.)[^/\\]+\.(json|yaml|yml)$/)
		.describe('The filename of the API definition to retrieve.'),
	body: some(
		z
			.strictObject({
				schema: FileInputSchema.optional().describe('The API definition.'),
				url: z
					.url({ protocol: /^https?$/ })
					.describe('Where the definition is on the web, instead of a file.')
					.optional(),
			})
			.refine(oneSource, {
				path: ['schema'],
				message: 'Give a file or a url, not both',
			}),
	),
});
const apiDefinitionsDeleteInput = z.strictObject({
	branch: branchName.describe(
		'The branch or version. stable is what readers see by default.',
	),
	filename: z
		.string()
		.regex(/^(?!\.)[^/\\]+\.(json|yaml|yml)$/)
		.describe('The filename of the API definition to retrieve.'),
});
const apiDefinitionsValidateInput = z.strictObject({
	body: z
		.strictObject({
			schema: FileInputSchema.optional().describe('The API definition.'),
			url: z
				.url({ protocol: /^https?$/ })
				.describe('Where the definition is on the web, instead of a file.')
				.optional(),
		})
		.refine(oneSource, {
			path: ['schema'],
			message: 'Give a file or a url, not both',
		}),
});
const recipesListInput = z.strictObject({
	branch: branchName.describe(
		'The branch or version. stable is what readers see by default.',
	),
});
const recipesGetInput = z.strictObject({
	branch: branchName.describe(
		'The branch or version. stable is what readers see by default.',
	),
	slug: segment.describe('A URL-safe representation of the resource.'),
});
const recipesCreateInput = z.strictObject({
	branch: branchName.describe(
		'The branch or version. stable is what readers see by default.',
	),
	body: z.strictObject({
		appearance: z
			.strictObject({
				background_color: color
					.optional()
					.describe('The color of the recipe card. The default is #000000.'),
				emoji: z.string().nullable().optional(),
			})
			.optional(),
		connections: z
			.strictObject({
				references: z
					.array(
						z.strictObject({
							uri: z
								.string()
								.startsWith('/')
								.optional()
								.describe(
									'URI of the API reference page that this recipe will be connected to. The API reference and recipe must exist within the same version.',
								),
						}),
					)
					.nullable()
					.optional(),
			})
			.optional(),
		content: z.strictObject({
			steps: z
				.array(
					z.strictObject({
						title: z.string().optional().describe('Title of the step.'),
						body: z.string().nullable().optional(),
						line_numbers: z
							.array(z.string())
							.optional()
							.describe(
								'Line numbers to highlight in the code snippet. (e.g. `["1-5", "10"]).',
							),
					}),
				)
				.optional(),
			snippet: z
				.strictObject({
					code_options: z
						.array(
							z.strictObject({
								code: z.string().nullable().optional(),
								language: z
									.string()
									.optional()
									.describe('Language of the code snippet.'),
								name: z.string().nullable().optional(),
								highlighted_syntax: z.string().optional(),
							}),
						)
						.optional()
						.describe('Array of code snippets to display in the recipe.'),
				})
				.optional(),
			response: z.string().nullable().optional(),
		}),
		description: z.string().min(1).nullable(),
		privacy: z
			.strictObject({
				view: z
					.enum(['public', 'anyone_with_link'])
					.optional()
					.describe('Who can view the recipe. The default is public.'),
			})
			.optional(),
		title: z.string().min(1),
	}),
});
const recipesUpdateInput = z.strictObject({
	branch: branchName.describe(
		'The branch or version. stable is what readers see by default.',
	),
	slug: segment.describe('A URL-safe representation of the resource.'),
	body: some(
		z.strictObject({
			appearance: z
				.strictObject({
					background_color: color
						.optional()
						.describe('The color of the recipe card. The default is #000000.'),
					emoji: z.string().nullable().optional(),
				})
				.optional(),
			connections: z
				.strictObject({
					references: z
						.array(
							z.strictObject({
								uri: z
									.string()
									.startsWith('/')
									.optional()
									.describe(
										'URI of the API reference page that this recipe will be connected to. The API reference and recipe must exist within the same version.',
									),
							}),
						)
						.nullable()
						.optional(),
				})
				.optional(),
			content: z
				.strictObject({
					steps: z
						.array(
							z.strictObject({
								title: z.string().optional().describe('Title of the step.'),
								body: z.string().nullable().optional(),
								line_numbers: z
									.array(z.string())
									.optional()
									.describe(
										'Line numbers to highlight in the code snippet. (e.g. `["1-5", "10"]).',
									),
							}),
						)
						.optional(),
					snippet: z
						.strictObject({
							code_options: z
								.array(
									z.strictObject({
										code: z.string().nullable().optional(),
										language: z
											.string()
											.optional()
											.describe('Language of the code snippet.'),
										name: z.string().nullable().optional(),
										highlighted_syntax: z.string().optional(),
									}),
								)
								.optional()
								.describe('Array of code snippets to display in the recipe.'),
						})
						.optional(),
					response: z.string().nullable().optional(),
				})
				.optional(),
			description: z.string().nullable().optional(),
			privacy: z
				.strictObject({
					view: z
						.enum(['public', 'anyone_with_link'])
						.optional()
						.describe('Who can view the recipe. The default is public.'),
				})
				.optional(),
			title: z.string().optional(),
			position: z
				.number()
				.optional()
				.describe(
					'The position where this recipe should be displayed on your recipe landing page.',
				),
		}),
	),
});
const recipesDeleteInput = z.strictObject({
	branch: branchName.describe(
		'The branch or version. stable is what readers see by default.',
	),
	slug: segment.describe('A URL-safe representation of the resource.'),
});
const customPagesListInput = z.strictObject({
	branch: branchName.describe(
		'The branch or version. stable is what readers see by default.',
	),
});
const customPagesGetInput = z.strictObject({
	branch: branchName.describe(
		'The branch or version. stable is what readers see by default.',
	),
	slug: segment.describe('A URL-safe representation of the resource.'),
	expand_reusable_content: z
		.boolean()
		.optional()
		.describe(
			'Whether to replace any reusable content tags in the page body with the content of the blocks they point at. Defaults to `false`, which returns the tags as they were authored.',
		),
});
const customPagesCreateInput = z.strictObject({
	branch: branchName.describe(
		'The branch or version. stable is what readers see by default.',
	),
	body: z.strictObject({
		appearance: z
			.strictObject({
				fullscreen: z
					.boolean()
					.optional()
					.describe(
						'Whether a html custom page is fullscreen or not. The default is false.',
					),
			})
			.optional(),
		content: z
			.strictObject({
				body: z.string().nullable().optional(),
				type: z
					.enum(['markdown', 'html'])
					.optional()
					.describe(
						'The type of content contained in this custom page. The default is markdown.',
					),
			})
			.optional(),
		metadata: z
			.strictObject({
				description: z.string().nullable().optional(),
				image: image.optional().optional(),
				keywords: z.string().nullable().optional(),
				title: z.string().nullable().optional(),
			})
			.optional(),
		privacy: z
			.strictObject({
				view: z
					.enum(['public', 'anyone_with_link'])
					.optional()
					.describe(
						'The visibility of this custom page. The default is public.',
					),
			})
			.optional(),
		slug: z.string().optional(),
		title: z.string().min(1).nullable(),
	}),
	prefer: z
		.literal('handling=strict')
		.optional()
		.describe(
			'Refuse a slug that is taken. Without it ReadMe adds a number to the slug.',
		),
});
const customPagesUpdateInput = z.strictObject({
	branch: branchName.describe(
		'The branch or version. stable is what readers see by default.',
	),
	slug: segment.describe('A URL-safe representation of the resource.'),
	body: some(
		z.strictObject({
			appearance: z
				.strictObject({
					fullscreen: z
						.boolean()
						.optional()
						.describe(
							'Whether a html custom page is fullscreen or not. The default is false.',
						),
				})
				.optional(),
			content: z
				.strictObject({
					body: z.string().nullable().optional(),
					type: z
						.enum(['markdown', 'html'])
						.optional()
						.describe(
							'The type of content contained in this custom page. The default is markdown.',
						),
				})
				.optional(),
			metadata: z
				.strictObject({
					description: z.string().nullable().optional(),
					image: image.optional().optional(),
					keywords: z.string().nullable().optional(),
					title: z.string().nullable().optional(),
				})
				.optional(),
			privacy: z
				.strictObject({
					view: z
						.enum(['public', 'anyone_with_link'])
						.optional()
						.describe(
							'The visibility of this custom page. The default is public.',
						),
				})
				.optional(),
			slug: z.string().optional(),
			title: z.string().nullable().optional(),
			should_redirect: z
				.boolean()
				.describe(
					'With a new slug: send readers from the old address to the new one.',
				)
				.optional(),
		}),
	),
	prefer: z
		.literal('handling=strict')
		.optional()
		.describe(
			'Refuse a slug that is taken. Without it ReadMe adds a number to the slug.',
		),
});
const customPagesDeleteInput = z.strictObject({
	branch: branchName.describe(
		'The branch or version. stable is what readers see by default.',
	),
	slug: segment.describe('A URL-safe representation of the resource.'),
});
const customBlocksListInput = z.strictObject({
	branch: branchName.describe(
		'The branch or version. stable is what readers see by default.',
	),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Used to specify further pages (starts at 1). The default is 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'Number of items to include in pagination (up to 100, defaults to 10).',
		),
	type: z
		.enum(['component', 'content', 'all'])
		.optional()
		.describe(
			"Custom block types to retrieve. The default value is 'all' which does not filter returned blocks my type.",
		),
	inherit: z
		.enum(['parent', 'none'])
		.optional()
		.describe(
			"If 'parent', include the parent projects blocks. If 'none', only include the current project's blocks. The default is parent.",
		),
	name: z
		.string()
		.optional()
		.describe('Filter for finding specific content block name.'),
});
const customBlocksGetInput = z.strictObject({
	branch: branchName.describe(
		'The branch or version. stable is what readers see by default.',
	),
	identifier: segment.describe('The ID or the tag of the block.'),
});
const customBlocksCreateInput = z.strictObject({
	branch: branchName.describe(
		'The branch or version. stable is what readers see by default.',
	),
	body: z.strictObject({
		name: z.string().min(1).describe('The name of the custom block.'),
		source: z
			.string()
			.min(1)
			.max(250000)
			.describe('The source of the custom block.'),
		type: z
			.enum(['component', 'content'])
			.describe(
				'The custom block type. Note that the `content` type is only available on certain plans.',
			),
	}),
});
const customBlocksUpdateInput = z.strictObject({
	branch: branchName.describe(
		'The branch or version. stable is what readers see by default.',
	),
	identifier: segment.describe('The ID or the tag of the block.'),
	body: some(
		z.strictObject({
			name: z.string().optional().describe('The name of the custom block.'),
			source: z
				.string()
				.max(250000)
				.optional()
				.describe('The source of the custom block.'),
			type: z
				.enum(['component', 'content'])
				.optional()
				.describe(
					'The custom block type. Note that the `content` type is only available on certain plans.',
				),
		}),
	),
});
const customBlocksDeleteInput = z.strictObject({
	branch: branchName.describe(
		'The branch or version. stable is what readers see by default.',
	),
	identifier: segment.describe('The ID or the tag of the block.'),
});
const customBlocksListPagesInput = z.strictObject({
	branch: branchName.describe(
		'The branch or version. stable is what readers see by default.',
	),
	identifier: segment.describe('The ID or the tag of the block.'),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Used to specify further pages (starts at 1). The default is 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'Number of items to include in pagination (up to 100, defaults to 10).',
		),
});
const customBlocksStartScanInput = z.strictObject({
	branch: branchName.describe(
		'The branch or version. stable is what readers see by default.',
	),
	identifier: segment.describe('The ID or the tag of the block.'),
});
const customBlocksGetScanInput = z.strictObject({
	branch: branchName.describe(
		'The branch or version. stable is what readers see by default.',
	),
	identifier: segment.describe('The ID or the tag of the block.'),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Used to specify further pages (starts at 1). The default is 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'Number of items to include in pagination (up to 100, defaults to 10).',
		),
});
const changelogsListInput = z.strictObject({
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Used to specify further pages (starts at 1). The default is 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'Number of items to include in pagination (up to 100, defaults to 10).',
		),
	visibility: z
		.enum(['public', 'anyone_with_link', 'all'])
		.optional()
		.describe(
			'The visibility setting (`privacy.view`) for the changelog entries you wish to retrieve. Defaults to `all`.',
		),
	include_custom_blocks: z
		.boolean()
		.optional()
		.describe(
			'Return `custom_blocks` alongside the entries: every custom block this page of entries references. Off by default so callers that only want the entries pay nothing for it. Has no effect on projects whose changelogs are not in git.',
		),
});
const changelogsGetInput = z.strictObject({
	identifier: segment.describe('The ID or the slug.'),
});
const changelogsCreateInput = z.strictObject({
	body: z.strictObject({
		allow_crawlers: z
			.enum(['enabled', 'disabled'])
			.optional()
			.describe('Allow indexing by robots. The default is enabled.'),
		author: z.strictObject({ id: identifier.nullable().optional() }).optional(),
		content: z
			.strictObject({ body: z.string().nullable().optional() })
			.optional(),
		created_at: moment
			.optional()
			.describe(
				'An ISO 8601 formatted date for when the changelog was created.',
			),
		metadata: z
			.strictObject({
				description: z.string().nullable().optional(),
				image: image.optional().optional(),
				keywords: z.string().nullable().optional(),
				title: z.string().nullable().optional(),
			})
			.optional(),
		privacy: z
			.strictObject({
				view: z
					.enum(['public', 'anyone_with_link'])
					.optional()
					.describe(
						'The visibility of this changelog. The default is anyone_with_link.',
					),
			})
			.optional(),
		slug: z.string().optional(),
		title: z.string().min(1),
		i18n: z
			.strictObject({
				lang: z
					.enum([
						'en',
						'ar',
						'cs',
						'de',
						'es',
						'fr',
						'id',
						'it',
						'ja',
						'ko',
						'nl',
						'pl',
						'pt',
						'ru',
						'sw',
						'tr',
						'vi',
						'zh',
						'zh-Hant',
					])
					.optional()
					.describe(
						'The language of the changelog. Languages other than `en` are only available to projects that have the language enabled for translations. Git-backed changelogs keep one version that every language shares, so this is ignored for them. The default is en.',
					),
			})
			.optional(),
		type: z
			.enum(['none', 'added', 'fixed', 'improved', 'deprecated', 'removed'])
			.optional()
			.describe('The type of changelog that this is. The default is none.'),
	}),
});
const changelogsUpdateInput = z.strictObject({
	identifier: segment.describe('The ID or the slug.'),
	body: some(
		z.strictObject({
			allow_crawlers: z
				.enum(['enabled', 'disabled'])
				.optional()
				.describe('Allow indexing by robots. The default is enabled.'),
			author: z
				.strictObject({ id: identifier.nullable().optional() })
				.optional(),
			content: z
				.strictObject({ body: z.string().nullable().optional() })
				.optional(),
			created_at: moment
				.optional()
				.describe(
					'An ISO 8601 formatted date for when the changelog was created.',
				),
			metadata: z
				.strictObject({
					description: z.string().nullable().optional(),
					image: image.optional().optional(),
					keywords: z.string().nullable().optional(),
					title: z.string().nullable().optional(),
				})
				.optional(),
			privacy: z
				.strictObject({
					view: z
						.enum(['public', 'anyone_with_link'])
						.optional()
						.describe(
							'The visibility of this changelog. The default is anyone_with_link.',
						),
				})
				.optional(),
			slug: z.string().optional(),
			title: z.string().optional(),
			i18n: z
				.strictObject({
					lang: z
						.enum([
							'en',
							'ar',
							'cs',
							'de',
							'es',
							'fr',
							'id',
							'it',
							'ja',
							'ko',
							'nl',
							'pl',
							'pt',
							'ru',
							'sw',
							'tr',
							'vi',
							'zh',
							'zh-Hant',
						])
						.optional()
						.describe(
							'The language of the changelog. Languages other than `en` are only available to projects that have the language enabled for translations. Git-backed changelogs keep one version that every language shares, so this is ignored for them. The default is en.',
						),
				})
				.optional(),
			type: z
				.enum(['none', 'added', 'fixed', 'improved', 'deprecated', 'removed'])
				.optional()
				.describe('The type of changelog that this is. The default is none.'),
		}),
	),
});
const changelogsDeleteInput = z.strictObject({
	identifier: segment.describe('The ID or the slug.'),
});
const imagesListInput = z.strictObject({
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Used to specify further pages (starts at 1). The default is 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'Number of items to include in pagination (up to 100, defaults to 10).',
		),
});
const imagesGetInput = z.strictObject({
	identifier: segment.describe('A unique identifier for the image.'),
});
const imagesUploadInput = z.strictObject({
	resize_height: z
		.number()
		.int()
		.min(1)
		.max(10000)
		.describe('Make it this many pixels high. A GIF keeps its size.')
		.optional(),
	body: z.strictObject({ file: FileInputSchema }),
});
const fontsUploadInput = z.strictObject({
	slot: z
		.enum(['heading', 'body_regular', 'body_medium', 'body_semibold', 'code'])
		.describe('The font slot to upload to.'),
	body: z.strictObject({ file: FileInputSchema }),
});
const glossaryGetInput = z.strictObject({
	include_group: z
		.boolean()
		.optional()
		.describe(
			"Include glossary terms inherited from the project's Enterprise group in a separate `group_terms` list. Only applicable to projects within an Enterprise group. The default is false.",
		),
});
const glossaryUpdateInput = z.strictObject({
	body: z.strictObject({
		terms: z
			.array(
				z.strictObject({
					term: z.string().trim().min(1).refine(own, 'Put your own words here'),
					definition: z
						.string()
						.trim()
						.min(1)
						.refine(own, 'Put your own words here'),
				}),
			)
			.min(1),
	}),
});
const glossaryReplaceInput = z.strictObject({
	body: z.strictObject({
		terms: z.array(
			z.strictObject({
				term: z.string().trim().min(1).refine(own, 'Put your own words here'),
				definition: z
					.string()
					.trim()
					.min(1)
					.refine(own, 'Put your own words here'),
			}),
		),
	}),
});
const projectGetInput = z.strictObject({});
const projectUpdateInput = z.strictObject({
	body: some(
		z.strictObject({
			allow_crawlers: z
				.enum(['enabled', 'disabled'])
				.optional()
				.describe('Allow indexing by robots. The default is enabled.'),
			appearance: z
				.strictObject({
					brand: z
						.strictObject({
							primary_color: color.optional(),
							primary_color_dark: color.optional(),
							link_color: color.optional(),
							link_color_dark: color.optional(),
							theme: z.enum(['system', 'light', 'dark']).optional(),
						})
						.optional(),
					table_of_contents: switched.optional(),
					print_button: switched.optional(),
				})
				.optional(),
			canonical_url: z.url().nullable().optional(),
			default_version: z
				.strictObject({ name: branchName })
				.describe('The version readers land on.')
				.optional(),
			description: z.string().refine(own, 'Put your own words here').optional(),
			health_check: z
				.strictObject({
					provider: z
						.enum(['manual', 'statuspage', 'none'])
						.optional()
						.describe(
							'The type of provider you wish to use for for managing your APIs health: manually or through Atlassian Statuspage. The default is none.',
						),
					settings: z
						.strictObject({
							manual: z
								.strictObject({
									status: z
										.enum(['up', 'down'])
										.optional()
										.describe(
											'If you are manually managing your APIs health this is a status boolean indicating if your API is up or down. The default is up.',
										),
									url: z.url().nullable().optional(),
								})
								.optional()
								.describe(
									'Settings used when `health_check.provider` is `manual`.',
								),
							statuspage: z
								.strictObject({ id: identifier.nullable().optional() })
								.optional()
								.describe(
									'Settings used when `health_check.provider` is `statuspage`.',
								),
						})
						.optional()
						.describe('Provider-specific health check configuration.'),
				})
				.optional()
				.describe('How this project reports API availability.'),
			hide_unchanged_branches: z
				.boolean()
				.optional()
				.describe(
					'When true, hides branches that have been merged and fallen behind their version from the Branches page and branch menus. The default is true.',
				),
			homepage_url: z.url().nullable().optional(),
			name: z
				.string()
				.min(1)
				.refine(own, 'Put your own words here')
				.optional()
				.describe('The name of the project.'),
			pages: z
				.strictObject({
					not_found: z.string().nullable().optional(),
					not_found_suggestions: z
						.strictObject({
							show_logo: z
								.boolean()
								.optional()
								.describe(
									'Show the project logo on the generic 404. The default is true.',
								),
							suggested_links: z
								.boolean()
								.optional()
								.describe(
									'Show similar pages on the generic 404 when the requested URL is missing. The default is false.',
								),
						})
						.optional()
						.describe(
							'Generic 404 suggestion behavior. Ignored when a custom 404 page is selected.',
						),
					default_visibility: z
						.enum(['public', 'anyone_with_link'])
						.optional()
						.describe(
							'The default visibility for pages when they are initially created.',
						),
				})
				.optional()
				.describe('Default page behavior for the project.'),
			privacy: z
				.strictObject({
					branches: z
						.enum(['disabled', 'enabled'])
						.optional()
						.describe(
							'Controls whether branches in this project may be shared via a private, key-protected link. `enabled` (the default) allows sharing; `disabled` turns it off.',
						),
					openapi: z
						.enum(['public', 'admin'])
						.optional()
						.describe(
							"The visibility your OpenAPI definitions on your project's `/openapi` page. The default is admin.",
						),
					view: z
						.enum(['public', 'admin'])
						.optional()
						.describe(
							'* `public` - Site is available to the public. * `admin` - Site is only available to users that have project permissions. * `password` - Site is gated behind a password authentication system. The default is public.',
						),
				})
				.optional()
				.describe(
					'Who can view the hub, and how branches and OpenAPI definitions are shared.',
				),
			redirects: z
				.array(
					z.strictObject({ from: z.string().min(1), to: z.string().min(1) }),
				)
				.optional()
				.describe(
					'A collection of page redirects that ReadMe will permanently redirect users to when attempting to render a 404. Check out our redirect docs for more information on how they are handled.',
				),
			seo: z
				.strictObject({
					overwrite_title_tag: z
						.enum(['enabled', 'disabled'])
						.optional()
						.describe(
							"Overwrite pages' <title> tag with their custom metadata title (if present). The default is disabled.",
						),
				})
				.optional()
				.describe('Search engine settings'),
			sitemap: z
				.enum(['enabled', 'disabled'])
				.optional()
				.describe(
					'Expose a `sitemap.xml` directory on your project. The default is disabled.',
				),
			llms_txt: z
				.enum(['enabled', 'disabled'])
				.optional()
				.describe(
					'Expose an `llms.txt` file to help AI assistants understand your documentation structure. On an enterprise group parent this also controls the group-level `llms.txt`. A group child inherits the group parent value only while it has none of its own; a value set on the child takes precedence over the group. The default is enabled.',
				),
			suggested_edits: z
				.enum(['enabled', 'disabled'])
				.optional()
				.describe(
					'Allow users to suggest edits to your documentation. The default is enabled.',
				),
		}),
	),
});
const apiKeysListInput = z.strictObject({
	subdomain: segment.describe('From project.get.'),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Used to specify further pages (starts at 1). The default is 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'Number of items to include in pagination (up to 100, defaults to 10).',
		),
});
const apiKeysGetInput = z.strictObject({
	subdomain: segment.describe('From project.get.'),
	api_key_id: segment.describe('The unique identifier for your API key.'),
});
const apiKeysRenameInput = z.strictObject({
	subdomain: segment.describe('From project.get.'),
	api_key_id: segment.describe('The unique identifier for your API key.'),
	body: z.strictObject({ label: z.string().min(1) }),
});
const apiKeysDeleteInput = z.strictObject({
	subdomain: segment.describe('From project.get.'),
	api_key_id: segment.describe('The unique identifier for your API key.'),
});
const accountListOutboundIpsInput = z.strictObject({});
const discussionsGetInput = z.strictObject({
	identifier: segment.describe('A unique identifier for the resource.'),
});
const searchQueryInput = z
	.strictObject({
		query: z
			.string()
			.min(1)
			.describe(
				'The plain text search query used to search across the project.',
			),
		include_breadcrumbs: z
			.boolean()
			.optional()
			.describe(
				'Include category and page titles, and the page icon, for each result when available.',
			),
		section: sectionName
			.describe(
				'guides, reference, or a section of your own from search.listSections.',
			)
			.optional(),
		version: z
			.string()
			.optional()
			.describe(
				'The version to search within. For enterprise, this only applies to the current project.',
			),
		projects: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Limit search to only these projects in an Enterprise group. If omitted, all child projects with the appropriate permissions are searched. This parameter is only applicable to Enterprise projects.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Used to specify further pages (starts at 1). The product of `page` and `per_page` may not exceed 1000. The default is 1.',
			),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe(
				'Number of items to include in pagination (up to 50). The default is 15.',
			),
		include_counts: z
			.boolean()
			.optional()
			.describe(
				'Return `section_hit_counts` alongside the results: how many matches this query has in each section. Cannot be combined with `section`, which narrows the query the counts describe.',
			),
	})
	.refine((v) => v.section === undefined || !v.include_counts, {
		path: ['include_counts'],
		message: 'Counts cover all sections, so leave section out',
	})
	.refine((v) => (v.page ?? 1) * (v.per_page ?? 15) <= 1000, {
		path: ['page'],
		message: 'ReadMe shows the first 1000 results only',
	});
const searchListSectionsInput = z.strictObject({
	version: z
		.string()
		.optional()
		.describe(
			'The version to search within. For enterprise, this only applies to the current project.',
		),
	projects: z
		.array(z.string())
		.min(1)
		.optional()
		.describe(
			'Limit to only these projects in an Enterprise group. If omitted, all child projects with the appropriate permissions are covered. This parameter is only applicable to Enterprise projects.',
		),
});
const searchSuggestPagesInput = z.strictObject({
	pathname: z
		.string()
		.min(1)
		.max(512)
		.describe(
			'The missing Hub path to find similar pages for. Query strings are ignored.',
		),
	version: z
		.string()
		.optional()
		.describe(
			"The version to search within. Defaults to the project's stable version.",
		),
});
const askAiAskInput = z.strictObject({
	body: z.strictObject({
		question: z
			.string()
			.trim()
			.min(1)
			.refine(own, 'Put your own words here')
			.describe('The question being asked to Owlbot.'),
		chat_id: identifier
			.optional()
			.describe('An identifier for the conversation, used for tracing.'),
		message_id: identifier
			.optional()
			.describe(
				'An identifier for the message, used for tracing and to match votes to the logged answer.',
			),
		customization: z
			.strictObject({
				hide_sources: z
					.boolean()
					.optional()
					.describe(
						'If `true`, the "More information"/source links are omitted from the answer text',
					),
				advanced_instruction: z
					.string()
					.max(20000)
					.optional()
					.describe(
						'Add your own custom prompt to control how Ask AI responds',
					),
			})
			.optional()
			.describe('Custom settings for Ask AI'),
	}),
});
const askAiStartExportInput = z.strictObject({
	body: z
		.strictObject({
			range_start: z
				.string()
				.optional()
				.describe(
					'Start of the range: an ISO 8601 datetime with offset (e.g. "2025-01-01T00:00:00-08:00") or a date (e.g. "2025-01-01", the start of that day in `x-timezone`). Defaults to 30 days before `range_end`.',
				),
			range_end: z
				.string()
				.optional()
				.describe(
					'End of the range: an ISO 8601 datetime with offset (e.g. "2025-01-31T23:59:59-08:00") or a date (e.g. "2025-01-31", through the end of that day in `x-timezone`). Defaults to now.',
				),
		})
		.refine(
			(v) =>
				v.range_start === undefined ||
				v.range_end === undefined ||
				Date.parse(v.range_start) <= Date.parse(v.range_end),
			{ path: ['range_end'], message: 'range_end is before range_start' },
		)
		.optional(),
	timezone: z
		.string()
		.regex(/^[A-Za-z]+(\/[\w+-]+)*$/)
		.optional()
		.describe('Such as Europe/Berlin. The default is UTC.'),
});
const askAiGetExportInput = z.strictObject({
	id: segment.describe('The export ID returned by askAi.startExport.'),
});
const metricsGetTotalPageViewsInput = z
	.strictObject({
		rangeLength: z
			.number()
			.int()
			.min(1)
			.max(3650)
			.describe(
				'How many of resolution to look at, up to today, when there are no dates. The default is 30.',
			)
			.optional(),
		resolution: z
			.enum(['hour', 'day', 'week', 'month'])
			.optional()
			.describe('Relative time interval of data buckets. The default is day.'),
		rangeStart: day.describe('First day.').optional(),
		rangeEnd: day.describe('Last day.').optional(),
		timezone: z
			.string()
			.regex(/^[A-Za-z]+(\/[\w+-]+)*$/)
			.optional()
			.describe('Such as Europe/Berlin. The default is UTC.'),
	})
	.refine(
		(v) =>
			v.rangeStart === undefined ||
			v.rangeEnd === undefined ||
			v.rangeStart <= v.rangeEnd,
		{ path: ['rangeEnd'], message: 'rangeEnd is before rangeStart' },
	)
	.refine((v) => (v.rangeStart === undefined) === (v.rangeEnd === undefined), {
		path: ['rangeStart'],
		message: 'Give both dates or none',
	})
	.refine((v) => v.rangeStart === undefined || v.rangeLength === undefined, {
		path: ['rangeLength'],
		message: 'rangeLength does not go with dates',
	});
const metricsGetUniquePageViewsInput = z
	.strictObject({
		rangeLength: z
			.number()
			.int()
			.min(1)
			.max(3650)
			.describe(
				'How many of resolution to look at, up to today, when there are no dates. The default is 30.',
			)
			.optional(),
		resolution: z
			.enum(['hour', 'day', 'week', 'month'])
			.optional()
			.describe('Relative time interval of data buckets. The default is day.'),
		rangeStart: day.describe('First day.').optional(),
		rangeEnd: day.describe('Last day.').optional(),
		timezone: z
			.string()
			.regex(/^[A-Za-z]+(\/[\w+-]+)*$/)
			.optional()
			.describe('Such as Europe/Berlin. The default is UTC.'),
	})
	.refine(
		(v) =>
			v.rangeStart === undefined ||
			v.rangeEnd === undefined ||
			v.rangeStart <= v.rangeEnd,
		{ path: ['rangeEnd'], message: 'rangeEnd is before rangeStart' },
	)
	.refine((v) => (v.rangeStart === undefined) === (v.rangeEnd === undefined), {
		path: ['rangeStart'],
		message: 'Give both dates or none',
	})
	.refine((v) => v.rangeStart === undefined || v.rangeLength === undefined, {
		path: ['rangeLength'],
		message: 'rangeLength does not go with dates',
	});
const metricsGetPageViewChangeInput = z
	.strictObject({
		rangeLength: z
			.number()
			.int()
			.min(1)
			.max(3650)
			.describe(
				'How many of resolution to look at, up to today, when there are no dates. The default is 30.',
			)
			.optional(),
		resolution: z
			.enum(['hour', 'day', 'week', 'month'])
			.optional()
			.describe('Relative time interval of data buckets. The default is day.'),
		rangeStart: day.describe('First day.').optional(),
		rangeEnd: day.describe('Last day.').optional(),
		timezone: z
			.string()
			.regex(/^[A-Za-z]+(\/[\w+-]+)*$/)
			.optional()
			.describe('Such as Europe/Berlin. The default is UTC.'),
	})
	.refine(
		(v) =>
			v.rangeStart === undefined ||
			v.rangeEnd === undefined ||
			v.rangeStart <= v.rangeEnd,
		{ path: ['rangeEnd'], message: 'rangeEnd is before rangeStart' },
	)
	.refine((v) => (v.rangeStart === undefined) === (v.rangeEnd === undefined), {
		path: ['rangeStart'],
		message: 'Give both dates or none',
	})
	.refine((v) => v.rangeStart === undefined || v.rangeLength === undefined, {
		path: ['rangeLength'],
		message: 'rangeLength does not go with dates',
	});
const metricsListPageViewsOverTimeInput = z
	.strictObject({
		rangeStart: day.describe('First day.').optional(),
		rangeEnd: day.describe('Last day.').optional(),
		resolution: z
			.enum(['hour', 'day', 'week', 'month'])
			.optional()
			.describe('Relative time interval of data buckets. The default is day.'),
		rangeLength: z
			.number()
			.int()
			.min(1)
			.max(3650)
			.describe(
				'How many of resolution to look at, up to today, when there are no dates. The default is 30.',
			)
			.optional(),
		timezone: z
			.string()
			.regex(/^[A-Za-z]+(\/[\w+-]+)*$/)
			.optional()
			.describe('Such as Europe/Berlin. The default is UTC.'),
	})
	.refine(
		(v) =>
			v.rangeStart === undefined ||
			v.rangeEnd === undefined ||
			v.rangeStart <= v.rangeEnd,
		{ path: ['rangeEnd'], message: 'rangeEnd is before rangeStart' },
	)
	.refine((v) => (v.rangeStart === undefined) === (v.rangeEnd === undefined), {
		path: ['rangeStart'],
		message: 'Give both dates or none',
	})
	.refine((v) => v.rangeStart === undefined || v.rangeLength === undefined, {
		path: ['rangeLength'],
		message: 'rangeLength does not go with dates',
	});
const metricsListTopPagesInput = z
	.strictObject({
		email: z
			.array(email)
			.min(1)
			.optional()
			.describe("Authenticated user's email."),
		rangeLength: z
			.number()
			.int()
			.min(1)
			.max(3650)
			.describe(
				'How many of resolution to look at, up to today, when there are no dates. The default is 30.',
			)
			.optional(),
		resolution: z
			.enum(['hour', 'day', 'week', 'month'])
			.optional()
			.describe('Relative time interval of data buckets. The default is day.'),
		rangeStart: day.describe('First day.').optional(),
		rangeEnd: day.describe('Last day.').optional(),
		page: z
			.number()
			.int()
			.min(0)
			.describe('From 0. Go on until a page is empty.')
			.optional(),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Number of results per page, capped at 100. To retrieve every result, keep incrementing `page` until the list of results in the response is empty. `/v2/pageview/{path}` and `/v2/thumb/{path}` respond with a 404 instead of an empty list once `page` is past the last page. The default is 30.',
			),
		timezone: z
			.string()
			.regex(/^[A-Za-z]+(\/[\w+-]+)*$/)
			.optional()
			.describe('Such as Europe/Berlin. The default is UTC.'),
	})
	.refine(
		(v) =>
			v.rangeStart === undefined ||
			v.rangeEnd === undefined ||
			v.rangeStart <= v.rangeEnd,
		{ path: ['rangeEnd'], message: 'rangeEnd is before rangeStart' },
	)
	.refine((v) => (v.rangeStart === undefined) === (v.rangeEnd === undefined), {
		path: ['rangeStart'],
		message: 'Give both dates or none',
	})
	.refine((v) => v.rangeStart === undefined || v.rangeLength === undefined, {
		path: ['rangeLength'],
		message: 'rangeLength does not go with dates',
	});
const metricsListTopReadersInput = z
	.strictObject({
		rangeLength: z
			.number()
			.int()
			.min(1)
			.max(3650)
			.describe(
				'How many of resolution to look at, up to today, when there are no dates. The default is 30.',
			)
			.optional(),
		resolution: z
			.enum(['hour', 'day', 'week', 'month'])
			.optional()
			.describe('Relative time interval of data buckets. The default is day.'),
		rangeStart: day.describe('First day.').optional(),
		rangeEnd: day.describe('Last day.').optional(),
		page: z
			.number()
			.int()
			.min(0)
			.describe('From 0. Go on until a page is empty.')
			.optional(),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Number of results per page, capped at 100. To retrieve every result, keep incrementing `page` until the list of results in the response is empty. `/v2/pageview/{path}` and `/v2/thumb/{path}` respond with a 404 instead of an empty list once `page` is past the last page. The default is 30.',
			),
		timezone: z
			.string()
			.regex(/^[A-Za-z]+(\/[\w+-]+)*$/)
			.optional()
			.describe('Such as Europe/Berlin. The default is UTC.'),
	})
	.refine(
		(v) =>
			v.rangeStart === undefined ||
			v.rangeEnd === undefined ||
			v.rangeStart <= v.rangeEnd,
		{ path: ['rangeEnd'], message: 'rangeEnd is before rangeStart' },
	)
	.refine((v) => (v.rangeStart === undefined) === (v.rangeEnd === undefined), {
		path: ['rangeStart'],
		message: 'Give both dates or none',
	})
	.refine((v) => v.rangeStart === undefined || v.rangeLength === undefined, {
		path: ['rangeLength'],
		message: 'rangeLength does not go with dates',
	});
const metricsGetPageReadersInput = z
	.strictObject({
		path: z.string().startsWith('/').describe('Such as /docs/getting-started.'),
		rangeLength: z
			.number()
			.int()
			.min(1)
			.max(3650)
			.describe(
				'How many of resolution to look at, up to today, when there are no dates. The default is 30.',
			)
			.optional(),
		resolution: z
			.enum(['hour', 'day', 'week', 'month'])
			.optional()
			.describe('Relative time interval of data buckets. The default is day.'),
		rangeStart: day.describe('First day.').optional(),
		rangeEnd: day.describe('Last day.').optional(),
		page: z
			.number()
			.int()
			.min(0)
			.describe('From 0. Go on until a page is empty.')
			.optional(),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Number of results per page, capped at 100. To retrieve every result, keep incrementing `page` until the list of results in the response is empty. `/v2/pageview/{path}` and `/v2/thumb/{path}` respond with a 404 instead of an empty list once `page` is past the last page. The default is 30.',
			),
	})
	.refine(
		(v) =>
			v.rangeStart === undefined ||
			v.rangeEnd === undefined ||
			v.rangeStart <= v.rangeEnd,
		{ path: ['rangeEnd'], message: 'rangeEnd is before rangeStart' },
	)
	.refine((v) => (v.rangeStart === undefined) === (v.rangeEnd === undefined), {
		path: ['rangeStart'],
		message: 'Give both dates or none',
	})
	.refine((v) => v.rangeStart === undefined || v.rangeLength === undefined, {
		path: ['rangeLength'],
		message: 'rangeLength does not go with dates',
	});
const metricsListSearchesInput = z
	.strictObject({
		searchTerm: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Term used in a documentation search.'),
		email: z
			.array(email)
			.min(1)
			.optional()
			.describe("Authenticated user's email."),
		rangeLength: z
			.number()
			.int()
			.min(1)
			.max(3650)
			.describe(
				'How many of resolution to look at, up to today, when there are no dates. The default is 30.',
			)
			.optional(),
		resolution: z
			.enum(['hour', 'day', 'week', 'month'])
			.optional()
			.describe('Relative time interval of data buckets. The default is day.'),
		rangeStart: day.describe('First day.').optional(),
		rangeEnd: day.describe('Last day.').optional(),
		page: z
			.number()
			.int()
			.min(0)
			.describe('From 0. Go on until a page is empty.')
			.optional(),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Number of results per page, capped at 100. To retrieve every result, keep incrementing `page` until the list of results in the response is empty. `/v2/pageview/{path}` and `/v2/thumb/{path}` respond with a 404 instead of an empty list once `page` is past the last page. The default is 30.',
			),
		timezone: z
			.string()
			.regex(/^[A-Za-z]+(\/[\w+-]+)*$/)
			.optional()
			.describe('Such as Europe/Berlin. The default is UTC.'),
	})
	.refine(
		(v) =>
			v.rangeStart === undefined ||
			v.rangeEnd === undefined ||
			v.rangeStart <= v.rangeEnd,
		{ path: ['rangeEnd'], message: 'rangeEnd is before rangeStart' },
	)
	.refine((v) => (v.rangeStart === undefined) === (v.rangeEnd === undefined), {
		path: ['rangeStart'],
		message: 'Give both dates or none',
	})
	.refine((v) => v.rangeStart === undefined || v.rangeLength === undefined, {
		path: ['rangeLength'],
		message: 'rangeLength does not go with dates',
	});
const metricsListTopSearchesInput = z
	.strictObject({
		email: z
			.array(email)
			.min(1)
			.optional()
			.describe("Authenticated user's email."),
		rangeLength: z
			.number()
			.int()
			.min(1)
			.max(3650)
			.describe(
				'How many of resolution to look at, up to today, when there are no dates. The default is 30.',
			)
			.optional(),
		resolution: z
			.enum(['hour', 'day', 'week', 'month'])
			.optional()
			.describe('Relative time interval of data buckets. The default is day.'),
		rangeStart: day.describe('First day.').optional(),
		rangeEnd: day.describe('Last day.').optional(),
		page: z
			.number()
			.int()
			.min(0)
			.describe('From 0. Go on until a page is empty.')
			.optional(),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Number of results per page, capped at 100. To retrieve every result, keep incrementing `page` until the list of results in the response is empty. `/v2/pageview/{path}` and `/v2/thumb/{path}` respond with a 404 instead of an empty list once `page` is past the last page. The default is 30.',
			),
		timezone: z
			.string()
			.regex(/^[A-Za-z]+(\/[\w+-]+)*$/)
			.optional()
			.describe('Such as Europe/Berlin. The default is UTC.'),
	})
	.refine(
		(v) =>
			v.rangeStart === undefined ||
			v.rangeEnd === undefined ||
			v.rangeStart <= v.rangeEnd,
		{ path: ['rangeEnd'], message: 'rangeEnd is before rangeStart' },
	)
	.refine((v) => (v.rangeStart === undefined) === (v.rangeEnd === undefined), {
		path: ['rangeStart'],
		message: 'Give both dates or none',
	})
	.refine((v) => v.rangeStart === undefined || v.rangeLength === undefined, {
		path: ['rangeLength'],
		message: 'rangeLength does not go with dates',
	});
const metricsGetSearchTermInput = z
	.strictObject({
		searchTerm: words.describe('Search term'),
		email: z
			.array(email)
			.min(1)
			.optional()
			.describe("Authenticated user's email."),
		rangeLength: z
			.number()
			.int()
			.min(1)
			.max(3650)
			.describe(
				'How many of resolution to look at, up to today, when there are no dates. The default is 30.',
			)
			.optional(),
		resolution: z
			.enum(['hour', 'day', 'week', 'month'])
			.optional()
			.describe('Relative time interval of data buckets. The default is day.'),
		rangeStart: day.describe('First day.').optional(),
		rangeEnd: day.describe('Last day.').optional(),
		page: z
			.number()
			.int()
			.min(0)
			.describe('From 0. Go on until a page is empty.')
			.optional(),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Number of results per page, capped at 100. To retrieve every result, keep incrementing `page` until the list of results in the response is empty. `/v2/pageview/{path}` and `/v2/thumb/{path}` respond with a 404 instead of an empty list once `page` is past the last page. The default is 30.',
			),
		timezone: z
			.string()
			.regex(/^[A-Za-z]+(\/[\w+-]+)*$/)
			.optional()
			.describe('Such as Europe/Berlin. The default is UTC.'),
	})
	.refine(
		(v) =>
			v.rangeStart === undefined ||
			v.rangeEnd === undefined ||
			v.rangeStart <= v.rangeEnd,
		{ path: ['rangeEnd'], message: 'rangeEnd is before rangeStart' },
	)
	.refine((v) => (v.rangeStart === undefined) === (v.rangeEnd === undefined), {
		path: ['rangeStart'],
		message: 'Give both dates or none',
	})
	.refine((v) => v.rangeStart === undefined || v.rangeLength === undefined, {
		path: ['rangeLength'],
		message: 'rangeLength does not go with dates',
	});
const metricsGetPageQualityInput = z
	.strictObject({
		path: z
			.array(z.string().startsWith('/'))
			.min(1)
			.optional()
			.describe('Project documentation or normalized API URL path.'),
		email: z
			.array(email)
			.min(1)
			.optional()
			.describe("Authenticated user's email."),
		rangeLength: z
			.number()
			.int()
			.min(1)
			.max(3650)
			.describe(
				'How many of resolution to look at, up to today, when there are no dates. The default is 30.',
			)
			.optional(),
		resolution: z
			.enum(['hour', 'day', 'week', 'month'])
			.optional()
			.describe('Relative time interval of data buckets. The default is day.'),
		rangeStart: day.describe('First day.').optional(),
		rangeEnd: day.describe('Last day.').optional(),
	})
	.refine(
		(v) =>
			v.rangeStart === undefined ||
			v.rangeEnd === undefined ||
			v.rangeStart <= v.rangeEnd,
		{ path: ['rangeEnd'], message: 'rangeEnd is before rangeStart' },
	)
	.refine((v) => (v.rangeStart === undefined) === (v.rangeEnd === undefined), {
		path: ['rangeStart'],
		message: 'Give both dates or none',
	})
	.refine((v) => v.rangeStart === undefined || v.rangeLength === undefined, {
		path: ['rangeLength'],
		message: 'rangeLength does not go with dates',
	});
const metricsListBestPagesInput = z
	.strictObject({
		path: z
			.array(z.string().startsWith('/'))
			.min(1)
			.optional()
			.describe('Project documentation or normalized API URL path.'),
		email: z
			.array(email)
			.min(1)
			.optional()
			.describe("Authenticated user's email."),
		rangeLength: z
			.number()
			.int()
			.min(1)
			.max(3650)
			.describe(
				'How many of resolution to look at, up to today, when there are no dates. The default is 30.',
			)
			.optional(),
		resolution: z
			.enum(['hour', 'day', 'week', 'month'])
			.optional()
			.describe('Relative time interval of data buckets. The default is day.'),
		rangeStart: day.describe('First day.').optional(),
		rangeEnd: day.describe('Last day.').optional(),
		page: z
			.number()
			.int()
			.min(0)
			.describe('From 0. Go on until a page is empty.')
			.optional(),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Number of results per page, capped at 100. To retrieve every result, keep incrementing `page` until the list of results in the response is empty. `/v2/pageview/{path}` and `/v2/thumb/{path}` respond with a 404 instead of an empty list once `page` is past the last page. The default is 30.',
			),
		timezone: z
			.string()
			.regex(/^[A-Za-z]+(\/[\w+-]+)*$/)
			.optional()
			.describe('Such as Europe/Berlin. The default is UTC.'),
	})
	.refine(
		(v) =>
			v.rangeStart === undefined ||
			v.rangeEnd === undefined ||
			v.rangeStart <= v.rangeEnd,
		{ path: ['rangeEnd'], message: 'rangeEnd is before rangeStart' },
	)
	.refine((v) => (v.rangeStart === undefined) === (v.rangeEnd === undefined), {
		path: ['rangeStart'],
		message: 'Give both dates or none',
	})
	.refine((v) => v.rangeStart === undefined || v.rangeLength === undefined, {
		path: ['rangeLength'],
		message: 'rangeLength does not go with dates',
	});
const metricsListWorstPagesInput = z
	.strictObject({
		path: z
			.array(z.string().startsWith('/'))
			.min(1)
			.optional()
			.describe('Project documentation or normalized API URL path.'),
		email: z
			.array(email)
			.min(1)
			.optional()
			.describe("Authenticated user's email."),
		rangeLength: z
			.number()
			.int()
			.min(1)
			.max(3650)
			.describe(
				'How many of resolution to look at, up to today, when there are no dates. The default is 30.',
			)
			.optional(),
		resolution: z
			.enum(['hour', 'day', 'week', 'month'])
			.optional()
			.describe('Relative time interval of data buckets. The default is day.'),
		rangeStart: day.describe('First day.').optional(),
		rangeEnd: day.describe('Last day.').optional(),
		page: z
			.number()
			.int()
			.min(0)
			.describe('From 0. Go on until a page is empty.')
			.optional(),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Number of results per page, capped at 100. To retrieve every result, keep incrementing `page` until the list of results in the response is empty. `/v2/pageview/{path}` and `/v2/thumb/{path}` respond with a 404 instead of an empty list once `page` is past the last page. The default is 30.',
			),
		timezone: z
			.string()
			.regex(/^[A-Za-z]+(\/[\w+-]+)*$/)
			.optional()
			.describe('Such as Europe/Berlin. The default is UTC.'),
	})
	.refine(
		(v) =>
			v.rangeStart === undefined ||
			v.rangeEnd === undefined ||
			v.rangeStart <= v.rangeEnd,
		{ path: ['rangeEnd'], message: 'rangeEnd is before rangeStart' },
	)
	.refine((v) => (v.rangeStart === undefined) === (v.rangeEnd === undefined), {
		path: ['rangeStart'],
		message: 'Give both dates or none',
	})
	.refine((v) => v.rangeStart === undefined || v.rangeLength === undefined, {
		path: ['rangeLength'],
		message: 'rangeLength does not go with dates',
	});
const metricsListPageCommentsInput = z
	.strictObject({
		path: z
			.array(z.string().startsWith('/'))
			.min(1)
			.optional()
			.describe('Project documentation or normalized API URL path.'),
		email: z
			.array(email)
			.min(1)
			.optional()
			.describe("Authenticated user's email."),
		rangeLength: z
			.number()
			.int()
			.min(1)
			.max(3650)
			.describe(
				'How many of resolution to look at, up to today, when there are no dates. The default is 30.',
			)
			.optional(),
		resolution: z
			.enum(['hour', 'day', 'week', 'month'])
			.optional()
			.describe('Relative time interval of data buckets. The default is day.'),
		rangeStart: day.describe('First day.').optional(),
		rangeEnd: day.describe('Last day.').optional(),
		page: z
			.number()
			.int()
			.min(0)
			.describe('From 0. Go on until a page is empty.')
			.optional(),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Number of results per page, capped at 100. To retrieve every result, keep incrementing `page` until the list of results in the response is empty. `/v2/pageview/{path}` and `/v2/thumb/{path}` respond with a 404 instead of an empty list once `page` is past the last page. The default is 30.',
			),
		timezone: z
			.string()
			.regex(/^[A-Za-z]+(\/[\w+-]+)*$/)
			.optional()
			.describe('Such as Europe/Berlin. The default is UTC.'),
	})
	.refine(
		(v) =>
			v.rangeStart === undefined ||
			v.rangeEnd === undefined ||
			v.rangeStart <= v.rangeEnd,
		{ path: ['rangeEnd'], message: 'rangeEnd is before rangeStart' },
	)
	.refine((v) => (v.rangeStart === undefined) === (v.rangeEnd === undefined), {
		path: ['rangeStart'],
		message: 'Give both dates or none',
	})
	.refine((v) => v.rangeStart === undefined || v.rangeLength === undefined, {
		path: ['rangeLength'],
		message: 'rangeLength does not go with dates',
	});
const metricsGetPageVotesInput = z
	.strictObject({
		path: z.string().startsWith('/').describe('Such as /docs/getting-started.'),
		email: z
			.array(email)
			.min(1)
			.optional()
			.describe("Authenticated user's email."),
		rangeLength: z
			.number()
			.int()
			.min(1)
			.max(3650)
			.describe(
				'How many of resolution to look at, up to today, when there are no dates. The default is 30.',
			)
			.optional(),
		resolution: z
			.enum(['hour', 'day', 'week', 'month'])
			.optional()
			.describe('Relative time interval of data buckets. The default is day.'),
		rangeStart: day.describe('First day.').optional(),
		rangeEnd: day.describe('Last day.').optional(),
		page: z
			.number()
			.int()
			.min(0)
			.describe('From 0. Go on until a page is empty.')
			.optional(),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Number of results per page, capped at 100. To retrieve every result, keep incrementing `page` until the list of results in the response is empty. `/v2/pageview/{path}` and `/v2/thumb/{path}` respond with a 404 instead of an empty list once `page` is past the last page. The default is 30.',
			),
		timezone: z
			.string()
			.regex(/^[A-Za-z]+(\/[\w+-]+)*$/)
			.optional()
			.describe('Such as Europe/Berlin. The default is UTC.'),
	})
	.refine(
		(v) =>
			v.rangeStart === undefined ||
			v.rangeEnd === undefined ||
			v.rangeStart <= v.rangeEnd,
		{ path: ['rangeEnd'], message: 'rangeEnd is before rangeStart' },
	)
	.refine((v) => (v.rangeStart === undefined) === (v.rangeEnd === undefined), {
		path: ['rangeStart'],
		message: 'Give both dates or none',
	})
	.refine((v) => v.rangeStart === undefined || v.rangeLength === undefined, {
		path: ['rangeLength'],
		message: 'rangeLength does not go with dates',
	});
export const readmeEndpointInputSchemas: {
	'pages.get': typeof pagesGetInput;
	'pages.create': typeof pagesCreateInput;
	'pages.update': typeof pagesUpdateInput;
	'pages.delete': typeof pagesDeleteInput;
	'pages.listCustomBlocks': typeof pagesListCustomBlocksInput;
	'categories.list': typeof categoriesListInput;
	'categories.get': typeof categoriesGetInput;
	'categories.listPages': typeof categoriesListPagesInput;
	'categories.create': typeof categoriesCreateInput;
	'categories.update': typeof categoriesUpdateInput;
	'categories.delete': typeof categoriesDeleteInput;
	'branches.list': typeof branchesListInput;
	'branches.get': typeof branchesGetInput;
	'branches.create': typeof branchesCreateInput;
	'branches.update': typeof branchesUpdateInput;
	'branches.delete': typeof branchesDeleteInput;
	'branches.deleteVersion': typeof branchesDeleteVersionInput;
	'apiDefinitions.list': typeof apiDefinitionsListInput;
	'apiDefinitions.get': typeof apiDefinitionsGetInput;
	'apiDefinitions.create': typeof apiDefinitionsCreateInput;
	'apiDefinitions.update': typeof apiDefinitionsUpdateInput;
	'apiDefinitions.delete': typeof apiDefinitionsDeleteInput;
	'apiDefinitions.validate': typeof apiDefinitionsValidateInput;
	'recipes.list': typeof recipesListInput;
	'recipes.get': typeof recipesGetInput;
	'recipes.create': typeof recipesCreateInput;
	'recipes.update': typeof recipesUpdateInput;
	'recipes.delete': typeof recipesDeleteInput;
	'customPages.list': typeof customPagesListInput;
	'customPages.get': typeof customPagesGetInput;
	'customPages.create': typeof customPagesCreateInput;
	'customPages.update': typeof customPagesUpdateInput;
	'customPages.delete': typeof customPagesDeleteInput;
	'customBlocks.list': typeof customBlocksListInput;
	'customBlocks.get': typeof customBlocksGetInput;
	'customBlocks.create': typeof customBlocksCreateInput;
	'customBlocks.update': typeof customBlocksUpdateInput;
	'customBlocks.delete': typeof customBlocksDeleteInput;
	'customBlocks.listPages': typeof customBlocksListPagesInput;
	'customBlocks.startScan': typeof customBlocksStartScanInput;
	'customBlocks.getScan': typeof customBlocksGetScanInput;
	'changelogs.list': typeof changelogsListInput;
	'changelogs.get': typeof changelogsGetInput;
	'changelogs.create': typeof changelogsCreateInput;
	'changelogs.update': typeof changelogsUpdateInput;
	'changelogs.delete': typeof changelogsDeleteInput;
	'images.list': typeof imagesListInput;
	'images.get': typeof imagesGetInput;
	'images.upload': typeof imagesUploadInput;
	'fonts.upload': typeof fontsUploadInput;
	'glossary.get': typeof glossaryGetInput;
	'glossary.update': typeof glossaryUpdateInput;
	'glossary.replace': typeof glossaryReplaceInput;
	'project.get': typeof projectGetInput;
	'project.update': typeof projectUpdateInput;
	'apiKeys.list': typeof apiKeysListInput;
	'apiKeys.get': typeof apiKeysGetInput;
	'apiKeys.rename': typeof apiKeysRenameInput;
	'apiKeys.delete': typeof apiKeysDeleteInput;
	'account.listOutboundIps': typeof accountListOutboundIpsInput;
	'discussions.get': typeof discussionsGetInput;
	'search.query': typeof searchQueryInput;
	'search.listSections': typeof searchListSectionsInput;
	'search.suggestPages': typeof searchSuggestPagesInput;
	'askAi.ask': typeof askAiAskInput;
	'askAi.startExport': typeof askAiStartExportInput;
	'askAi.getExport': typeof askAiGetExportInput;
	'metrics.getTotalPageViews': typeof metricsGetTotalPageViewsInput;
	'metrics.getUniquePageViews': typeof metricsGetUniquePageViewsInput;
	'metrics.getPageViewChange': typeof metricsGetPageViewChangeInput;
	'metrics.listPageViewsOverTime': typeof metricsListPageViewsOverTimeInput;
	'metrics.listTopPages': typeof metricsListTopPagesInput;
	'metrics.listTopReaders': typeof metricsListTopReadersInput;
	'metrics.getPageReaders': typeof metricsGetPageReadersInput;
	'metrics.listSearches': typeof metricsListSearchesInput;
	'metrics.listTopSearches': typeof metricsListTopSearchesInput;
	'metrics.getSearchTerm': typeof metricsGetSearchTermInput;
	'metrics.getPageQuality': typeof metricsGetPageQualityInput;
	'metrics.listBestPages': typeof metricsListBestPagesInput;
	'metrics.listWorstPages': typeof metricsListWorstPagesInput;
	'metrics.listPageComments': typeof metricsListPageCommentsInput;
	'metrics.getPageVotes': typeof metricsGetPageVotesInput;
} = {
	'pages.get': pagesGetInput,
	'pages.create': pagesCreateInput,
	'pages.update': pagesUpdateInput,
	'pages.delete': pagesDeleteInput,
	'pages.listCustomBlocks': pagesListCustomBlocksInput,
	'categories.list': categoriesListInput,
	'categories.get': categoriesGetInput,
	'categories.listPages': categoriesListPagesInput,
	'categories.create': categoriesCreateInput,
	'categories.update': categoriesUpdateInput,
	'categories.delete': categoriesDeleteInput,
	'branches.list': branchesListInput,
	'branches.get': branchesGetInput,
	'branches.create': branchesCreateInput,
	'branches.update': branchesUpdateInput,
	'branches.delete': branchesDeleteInput,
	'branches.deleteVersion': branchesDeleteVersionInput,
	'apiDefinitions.list': apiDefinitionsListInput,
	'apiDefinitions.get': apiDefinitionsGetInput,
	'apiDefinitions.create': apiDefinitionsCreateInput,
	'apiDefinitions.update': apiDefinitionsUpdateInput,
	'apiDefinitions.delete': apiDefinitionsDeleteInput,
	'apiDefinitions.validate': apiDefinitionsValidateInput,
	'recipes.list': recipesListInput,
	'recipes.get': recipesGetInput,
	'recipes.create': recipesCreateInput,
	'recipes.update': recipesUpdateInput,
	'recipes.delete': recipesDeleteInput,
	'customPages.list': customPagesListInput,
	'customPages.get': customPagesGetInput,
	'customPages.create': customPagesCreateInput,
	'customPages.update': customPagesUpdateInput,
	'customPages.delete': customPagesDeleteInput,
	'customBlocks.list': customBlocksListInput,
	'customBlocks.get': customBlocksGetInput,
	'customBlocks.create': customBlocksCreateInput,
	'customBlocks.update': customBlocksUpdateInput,
	'customBlocks.delete': customBlocksDeleteInput,
	'customBlocks.listPages': customBlocksListPagesInput,
	'customBlocks.startScan': customBlocksStartScanInput,
	'customBlocks.getScan': customBlocksGetScanInput,
	'changelogs.list': changelogsListInput,
	'changelogs.get': changelogsGetInput,
	'changelogs.create': changelogsCreateInput,
	'changelogs.update': changelogsUpdateInput,
	'changelogs.delete': changelogsDeleteInput,
	'images.list': imagesListInput,
	'images.get': imagesGetInput,
	'images.upload': imagesUploadInput,
	'fonts.upload': fontsUploadInput,
	'glossary.get': glossaryGetInput,
	'glossary.update': glossaryUpdateInput,
	'glossary.replace': glossaryReplaceInput,
	'project.get': projectGetInput,
	'project.update': projectUpdateInput,
	'apiKeys.list': apiKeysListInput,
	'apiKeys.get': apiKeysGetInput,
	'apiKeys.rename': apiKeysRenameInput,
	'apiKeys.delete': apiKeysDeleteInput,
	'account.listOutboundIps': accountListOutboundIpsInput,
	'discussions.get': discussionsGetInput,
	'search.query': searchQueryInput,
	'search.listSections': searchListSectionsInput,
	'search.suggestPages': searchSuggestPagesInput,
	'askAi.ask': askAiAskInput,
	'askAi.startExport': askAiStartExportInput,
	'askAi.getExport': askAiGetExportInput,
	'metrics.getTotalPageViews': metricsGetTotalPageViewsInput,
	'metrics.getUniquePageViews': metricsGetUniquePageViewsInput,
	'metrics.getPageViewChange': metricsGetPageViewChangeInput,
	'metrics.listPageViewsOverTime': metricsListPageViewsOverTimeInput,
	'metrics.listTopPages': metricsListTopPagesInput,
	'metrics.listTopReaders': metricsListTopReadersInput,
	'metrics.getPageReaders': metricsGetPageReadersInput,
	'metrics.listSearches': metricsListSearchesInput,
	'metrics.listTopSearches': metricsListTopSearchesInput,
	'metrics.getSearchTerm': metricsGetSearchTermInput,
	'metrics.getPageQuality': metricsGetPageQualityInput,
	'metrics.listBestPages': metricsListBestPagesInput,
	'metrics.listWorstPages': metricsListWorstPagesInput,
	'metrics.listPageComments': metricsListPageCommentsInput,
	'metrics.getPageVotes': metricsGetPageVotesInput,
};
const pagesGetOutput = z.union([
	z.looseObject({
		data: z
			.looseObject({
				allow_crawlers: z.string().nullish(),
				appearance: z
					.looseObject({
						icon: z
							.looseObject({
								name: z.string().nullish(),
								type: z.string().nullish(),
							})
							.nullish(),
						table_of_contents: z.string().nullish(),
					})
					.nullish(),
				category: z.looseObject({ uri: z.string().nullish() }).nullish(),
				content: z
					.looseObject({
						body: z.string().nullish(),
						excerpt: z.string().nullish(),
						link: z
							.looseObject({
								url: z.string().nullish(),
								new_tab: z.boolean().nullish(),
							})
							.nullish(),
						next: z
							.looseObject({
								description: z.string().nullish(),
								pages: z
									.array(
										z.union([
											z.looseObject({
												slug: z.string().nullish(),
												title: z.string().nullish(),
												type: z.string().nullish(),
											}),
											z.looseObject({
												uri: z.json().nullish(),
												title: z.string().nullish(),
												type: z.string().nullish(),
											}),
											z.looseObject({
												title: z.string().nullish(),
												type: z.string().nullish(),
												url: z.string().nullish(),
											}),
										]),
									)
									.nullish(),
							})
							.nullish(),
					})
					.nullish(),
				metadata: z
					.looseObject({
						description: z.string().nullish(),
						image: z
							.looseObject({
								uri: z.string().nullish(),
								url: z.string().nullish(),
							})
							.nullish(),
						keywords: z.string().nullish(),
						title: z.string().nullish(),
						x_import: z.string().nullish(),
					})
					.nullish(),
				parent: z.looseObject({ uri: z.string().nullish() }).nullish(),
				privacy: z.looseObject({ view: z.string().nullish() }).nullish(),
				slug: z.string().nullish(),
				state: z.string().nullish(),
				title: z.string().nullish(),
				type: z.string().nullish(),
				api_config: z.string().nullish(),
				api: z
					.looseObject({
						method: z.string().nullish(),
						path: z.string().nullish(),
						schema: z.json().nullish(),
						stats: z
							.looseObject({
								additional_properties: z.boolean().nullish(),
								callbacks: z.boolean().nullish(),
								common_parameters: z.boolean().nullish(),
								discriminators: z.boolean().nullish(),
								links: z.boolean().nullish(),
								polymorphism: z.boolean().nullish(),
								references: z.boolean().nullish(),
								server_variables: z.boolean().nullish(),
								style: z.boolean().nullish(),
								webhooks: z.boolean().nullish(),
								xml_requests: z.boolean().nullish(),
								xml_responses: z.boolean().nullish(),
								xml_schemas: z.boolean().nullish(),
							})
							.nullish(),
						source: z.string().nullish(),
						uri: z.string().nullish(),
						validation: z
							.looseObject({
								status: z.string().nullish(),
								reason: z.string().nullish(),
							})
							.nullish(),
						asyncapi: z.json().nullish(),
					})
					.nullish(),
				connections: z
					.looseObject({
						recipes: z
							.array(
								z.looseObject({
									uri: z.string().nullish(),
									title: z.string().nullish(),
									slug: z.string().nullish(),
									appearance: z
										.looseObject({
											background_color: z.string().nullish(),
											emoji: z.string().nullish(),
										})
										.nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				href: z
					.looseObject({
						dash: z.string().nullish(),
						hub: z.string().nullish(),
						github_url: z.string().nullish(),
					})
					.nullish(),
				links: z.looseObject({ project: z.string().nullish() }).nullish(),
				processing_status: z
					.looseObject({
						operation: z.string().nullish(),
						source: z.string().nullish(),
						status: z.string().nullish(),
						has_older_translation: z.boolean().nullish(),
					})
					.nullish(),
				project: z
					.looseObject({
						name: z.string().nullish(),
						subdomain: z.string().nullish(),
						uri: z.string().nullish(),
					})
					.nullish(),
				renderable: z
					.looseObject({
						status: z.boolean().nullish(),
						error: z.string().nullish(),
						message: z.string().nullish(),
					})
					.nullish(),
				updated_at: z.string().nullish(),
				uri: z.string().nullish(),
			})
			.nullish(),
		kind: z.string().nullish(),
	}),
	z.looseObject({
		data: z
			.looseObject({
				allow_crawlers: z.string().nullish(),
				appearance: z
					.looseObject({
						icon: z
							.looseObject({
								name: z.string().nullish(),
								type: z.string().nullish(),
							})
							.nullish(),
						table_of_contents: z.string().nullish(),
					})
					.nullish(),
				category: z.looseObject({ uri: z.string().nullish() }).nullish(),
				content: z
					.looseObject({
						body: z.string().nullish(),
						excerpt: z.string().nullish(),
						link: z
							.looseObject({
								url: z.string().nullish(),
								new_tab: z.boolean().nullish(),
							})
							.nullish(),
						next: z
							.looseObject({
								description: z.string().nullish(),
								pages: z
									.array(
										z.union([
											z.looseObject({
												slug: z.string().nullish(),
												title: z.string().nullish(),
												type: z.string().nullish(),
											}),
											z.looseObject({
												uri: z.json().nullish(),
												title: z.string().nullish(),
												type: z.string().nullish(),
											}),
											z.looseObject({
												title: z.string().nullish(),
												type: z.string().nullish(),
												url: z.string().nullish(),
											}),
										]),
									)
									.nullish(),
							})
							.nullish(),
					})
					.nullish(),
				metadata: z
					.looseObject({
						description: z.string().nullish(),
						image: z
							.looseObject({
								uri: z.string().nullish(),
								url: z.string().nullish(),
							})
							.nullish(),
						keywords: z.string().nullish(),
						title: z.string().nullish(),
						x_import: z.string().nullish(),
					})
					.nullish(),
				parent: z.looseObject({ uri: z.string().nullish() }).nullish(),
				privacy: z.looseObject({ view: z.string().nullish() }).nullish(),
				slug: z.string().nullish(),
				state: z.string().nullish(),
				title: z.string().nullish(),
				type: z.string().nullish(),
				href: z
					.looseObject({
						dash: z.string().nullish(),
						hub: z.string().nullish(),
						github_url: z.string().nullish(),
					})
					.nullish(),
				links: z.looseObject({ project: z.string().nullish() }).nullish(),
				processing_status: z
					.looseObject({
						operation: z.string().nullish(),
						source: z.string().nullish(),
						status: z.string().nullish(),
						has_older_translation: z.boolean().nullish(),
					})
					.nullish(),
				project: z
					.looseObject({
						name: z.string().nullish(),
						subdomain: z.string().nullish(),
						uri: z.string().nullish(),
					})
					.nullish(),
				renderable: z
					.looseObject({
						status: z.boolean().nullish(),
						error: z.string().nullish(),
						message: z.string().nullish(),
					})
					.nullish(),
				updated_at: z.string().nullish(),
				uri: z.string().nullish(),
			})
			.nullish(),
		kind: z.string().nullish(),
	}),
]);
const pagesCreateOutput = z.union([
	z.looseObject({
		data: z
			.looseObject({
				allow_crawlers: z.string().nullish(),
				appearance: z
					.looseObject({
						icon: z
							.looseObject({
								name: z.string().nullish(),
								type: z.string().nullish(),
							})
							.nullish(),
						table_of_contents: z.string().nullish(),
					})
					.nullish(),
				category: z.looseObject({ uri: z.string().nullish() }).nullish(),
				content: z
					.looseObject({
						body: z.string().nullish(),
						excerpt: z.string().nullish(),
						link: z
							.looseObject({
								url: z.string().nullish(),
								new_tab: z.boolean().nullish(),
							})
							.nullish(),
						next: z
							.looseObject({
								description: z.string().nullish(),
								pages: z
									.array(
										z.union([
											z.looseObject({
												slug: z.string().nullish(),
												title: z.string().nullish(),
												type: z.string().nullish(),
											}),
											z.looseObject({
												uri: z.json().nullish(),
												title: z.string().nullish(),
												type: z.string().nullish(),
											}),
											z.looseObject({
												title: z.string().nullish(),
												type: z.string().nullish(),
												url: z.string().nullish(),
											}),
										]),
									)
									.nullish(),
							})
							.nullish(),
					})
					.nullish(),
				metadata: z
					.looseObject({
						description: z.string().nullish(),
						image: z
							.looseObject({
								uri: z.string().nullish(),
								url: z.string().nullish(),
							})
							.nullish(),
						keywords: z.string().nullish(),
						title: z.string().nullish(),
						x_import: z.string().nullish(),
					})
					.nullish(),
				parent: z.looseObject({ uri: z.string().nullish() }).nullish(),
				privacy: z.looseObject({ view: z.string().nullish() }).nullish(),
				slug: z.string().nullish(),
				state: z.string().nullish(),
				title: z.string().nullish(),
				type: z.string().nullish(),
				api_config: z.string().nullish(),
				api: z
					.looseObject({
						method: z.string().nullish(),
						path: z.string().nullish(),
						schema: z.json().nullish(),
						stats: z
							.looseObject({
								additional_properties: z.boolean().nullish(),
								callbacks: z.boolean().nullish(),
								common_parameters: z.boolean().nullish(),
								discriminators: z.boolean().nullish(),
								links: z.boolean().nullish(),
								polymorphism: z.boolean().nullish(),
								references: z.boolean().nullish(),
								server_variables: z.boolean().nullish(),
								style: z.boolean().nullish(),
								webhooks: z.boolean().nullish(),
								xml_requests: z.boolean().nullish(),
								xml_responses: z.boolean().nullish(),
								xml_schemas: z.boolean().nullish(),
							})
							.nullish(),
						source: z.string().nullish(),
						uri: z.string().nullish(),
						validation: z
							.looseObject({
								status: z.string().nullish(),
								reason: z.string().nullish(),
							})
							.nullish(),
						asyncapi: z.json().nullish(),
					})
					.nullish(),
				connections: z
					.looseObject({
						recipes: z
							.array(
								z.looseObject({
									uri: z.string().nullish(),
									title: z.string().nullish(),
									slug: z.string().nullish(),
									appearance: z
										.looseObject({
											background_color: z.string().nullish(),
											emoji: z.string().nullish(),
										})
										.nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				href: z
					.looseObject({
						dash: z.string().nullish(),
						hub: z.string().nullish(),
						github_url: z.string().nullish(),
					})
					.nullish(),
				links: z.looseObject({ project: z.string().nullish() }).nullish(),
				processing_status: z
					.looseObject({
						operation: z.string().nullish(),
						source: z.string().nullish(),
						status: z.string().nullish(),
						has_older_translation: z.boolean().nullish(),
					})
					.nullish(),
				project: z
					.looseObject({
						name: z.string().nullish(),
						subdomain: z.string().nullish(),
						uri: z.string().nullish(),
					})
					.nullish(),
				renderable: z
					.looseObject({
						status: z.boolean().nullish(),
						error: z.string().nullish(),
						message: z.string().nullish(),
					})
					.nullish(),
				updated_at: z.string().nullish(),
				uri: z.string().nullish(),
			})
			.nullish(),
		kind: z.string().nullish(),
	}),
	z.looseObject({
		data: z
			.looseObject({
				allow_crawlers: z.string().nullish(),
				appearance: z
					.looseObject({
						icon: z
							.looseObject({
								name: z.string().nullish(),
								type: z.string().nullish(),
							})
							.nullish(),
						table_of_contents: z.string().nullish(),
					})
					.nullish(),
				category: z.looseObject({ uri: z.string().nullish() }).nullish(),
				content: z
					.looseObject({
						body: z.string().nullish(),
						excerpt: z.string().nullish(),
						link: z
							.looseObject({
								url: z.string().nullish(),
								new_tab: z.boolean().nullish(),
							})
							.nullish(),
						next: z
							.looseObject({
								description: z.string().nullish(),
								pages: z
									.array(
										z.union([
											z.looseObject({
												slug: z.string().nullish(),
												title: z.string().nullish(),
												type: z.string().nullish(),
											}),
											z.looseObject({
												uri: z.json().nullish(),
												title: z.string().nullish(),
												type: z.string().nullish(),
											}),
											z.looseObject({
												title: z.string().nullish(),
												type: z.string().nullish(),
												url: z.string().nullish(),
											}),
										]),
									)
									.nullish(),
							})
							.nullish(),
					})
					.nullish(),
				metadata: z
					.looseObject({
						description: z.string().nullish(),
						image: z
							.looseObject({
								uri: z.string().nullish(),
								url: z.string().nullish(),
							})
							.nullish(),
						keywords: z.string().nullish(),
						title: z.string().nullish(),
						x_import: z.string().nullish(),
					})
					.nullish(),
				parent: z.looseObject({ uri: z.string().nullish() }).nullish(),
				privacy: z.looseObject({ view: z.string().nullish() }).nullish(),
				slug: z.string().nullish(),
				state: z.string().nullish(),
				title: z.string().nullish(),
				type: z.string().nullish(),
				href: z
					.looseObject({
						dash: z.string().nullish(),
						hub: z.string().nullish(),
						github_url: z.string().nullish(),
					})
					.nullish(),
				links: z.looseObject({ project: z.string().nullish() }).nullish(),
				processing_status: z
					.looseObject({
						operation: z.string().nullish(),
						source: z.string().nullish(),
						status: z.string().nullish(),
						has_older_translation: z.boolean().nullish(),
					})
					.nullish(),
				project: z
					.looseObject({
						name: z.string().nullish(),
						subdomain: z.string().nullish(),
						uri: z.string().nullish(),
					})
					.nullish(),
				renderable: z
					.looseObject({
						status: z.boolean().nullish(),
						error: z.string().nullish(),
						message: z.string().nullish(),
					})
					.nullish(),
				updated_at: z.string().nullish(),
				uri: z.string().nullish(),
			})
			.nullish(),
		kind: z.string().nullish(),
	}),
]);
const pagesUpdateOutput = z
	.union([
		z.looseObject({
			data: z
				.looseObject({
					allow_crawlers: z.string().nullish(),
					appearance: z
						.looseObject({
							icon: z
								.looseObject({
									name: z.string().nullish(),
									type: z.string().nullish(),
								})
								.nullish(),
							table_of_contents: z.string().nullish(),
						})
						.nullish(),
					category: z.looseObject({ uri: z.string().nullish() }).nullish(),
					content: z
						.looseObject({
							body: z.string().nullish(),
							excerpt: z.string().nullish(),
							link: z
								.looseObject({
									url: z.string().nullish(),
									new_tab: z.boolean().nullish(),
								})
								.nullish(),
							next: z
								.looseObject({
									description: z.string().nullish(),
									pages: z
										.array(
											z.union([
												z.looseObject({
													slug: z.string().nullish(),
													title: z.string().nullish(),
													type: z.string().nullish(),
												}),
												z.looseObject({
													uri: z.json().nullish(),
													title: z.string().nullish(),
													type: z.string().nullish(),
												}),
												z.looseObject({
													title: z.string().nullish(),
													type: z.string().nullish(),
													url: z.string().nullish(),
												}),
											]),
										)
										.nullish(),
								})
								.nullish(),
						})
						.nullish(),
					metadata: z
						.looseObject({
							description: z.string().nullish(),
							image: z
								.looseObject({
									uri: z.string().nullish(),
									url: z.string().nullish(),
								})
								.nullish(),
							keywords: z.string().nullish(),
							title: z.string().nullish(),
							x_import: z.string().nullish(),
						})
						.nullish(),
					parent: z.looseObject({ uri: z.string().nullish() }).nullish(),
					privacy: z.looseObject({ view: z.string().nullish() }).nullish(),
					slug: z.string().nullish(),
					state: z.string().nullish(),
					title: z.string().nullish(),
					type: z.string().nullish(),
					api_config: z.string().nullish(),
					api: z
						.looseObject({
							method: z.string().nullish(),
							path: z.string().nullish(),
							schema: z.json().nullish(),
							stats: z
								.looseObject({
									additional_properties: z.boolean().nullish(),
									callbacks: z.boolean().nullish(),
									common_parameters: z.boolean().nullish(),
									discriminators: z.boolean().nullish(),
									links: z.boolean().nullish(),
									polymorphism: z.boolean().nullish(),
									references: z.boolean().nullish(),
									server_variables: z.boolean().nullish(),
									style: z.boolean().nullish(),
									webhooks: z.boolean().nullish(),
									xml_requests: z.boolean().nullish(),
									xml_responses: z.boolean().nullish(),
									xml_schemas: z.boolean().nullish(),
								})
								.nullish(),
							source: z.string().nullish(),
							uri: z.string().nullish(),
							validation: z
								.looseObject({
									status: z.string().nullish(),
									reason: z.string().nullish(),
								})
								.nullish(),
							asyncapi: z.json().nullish(),
						})
						.nullish(),
					connections: z
						.looseObject({
							recipes: z
								.array(
									z.looseObject({
										uri: z.string().nullish(),
										title: z.string().nullish(),
										slug: z.string().nullish(),
										appearance: z
											.looseObject({
												background_color: z.string().nullish(),
												emoji: z.string().nullish(),
											})
											.nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
					href: z
						.looseObject({
							dash: z.string().nullish(),
							hub: z.string().nullish(),
							github_url: z.string().nullish(),
						})
						.nullish(),
					links: z.looseObject({ project: z.string().nullish() }).nullish(),
					processing_status: z
						.looseObject({
							operation: z.string().nullish(),
							source: z.string().nullish(),
							status: z.string().nullish(),
							has_older_translation: z.boolean().nullish(),
						})
						.nullish(),
					project: z
						.looseObject({
							name: z.string().nullish(),
							subdomain: z.string().nullish(),
							uri: z.string().nullish(),
						})
						.nullish(),
					renderable: z
						.looseObject({
							status: z.boolean().nullish(),
							error: z.string().nullish(),
							message: z.string().nullish(),
						})
						.nullish(),
					updated_at: z.string().nullish(),
					uri: z.string().nullish(),
				})
				.nullish(),
			kind: z.string().nullish(),
		}),
		z.looseObject({
			data: z
				.looseObject({
					allow_crawlers: z.string().nullish(),
					appearance: z
						.looseObject({
							icon: z
								.looseObject({
									name: z.string().nullish(),
									type: z.string().nullish(),
								})
								.nullish(),
							table_of_contents: z.string().nullish(),
						})
						.nullish(),
					category: z.looseObject({ uri: z.string().nullish() }).nullish(),
					content: z
						.looseObject({
							body: z.string().nullish(),
							excerpt: z.string().nullish(),
							link: z
								.looseObject({
									url: z.string().nullish(),
									new_tab: z.boolean().nullish(),
								})
								.nullish(),
							next: z
								.looseObject({
									description: z.string().nullish(),
									pages: z
										.array(
											z.union([
												z.looseObject({
													slug: z.string().nullish(),
													title: z.string().nullish(),
													type: z.string().nullish(),
												}),
												z.looseObject({
													uri: z.json().nullish(),
													title: z.string().nullish(),
													type: z.string().nullish(),
												}),
												z.looseObject({
													title: z.string().nullish(),
													type: z.string().nullish(),
													url: z.string().nullish(),
												}),
											]),
										)
										.nullish(),
								})
								.nullish(),
						})
						.nullish(),
					metadata: z
						.looseObject({
							description: z.string().nullish(),
							image: z
								.looseObject({
									uri: z.string().nullish(),
									url: z.string().nullish(),
								})
								.nullish(),
							keywords: z.string().nullish(),
							title: z.string().nullish(),
							x_import: z.string().nullish(),
						})
						.nullish(),
					parent: z.looseObject({ uri: z.string().nullish() }).nullish(),
					privacy: z.looseObject({ view: z.string().nullish() }).nullish(),
					slug: z.string().nullish(),
					state: z.string().nullish(),
					title: z.string().nullish(),
					type: z.string().nullish(),
					href: z
						.looseObject({
							dash: z.string().nullish(),
							hub: z.string().nullish(),
							github_url: z.string().nullish(),
						})
						.nullish(),
					links: z.looseObject({ project: z.string().nullish() }).nullish(),
					processing_status: z
						.looseObject({
							operation: z.string().nullish(),
							source: z.string().nullish(),
							status: z.string().nullish(),
							has_older_translation: z.boolean().nullish(),
						})
						.nullish(),
					project: z
						.looseObject({
							name: z.string().nullish(),
							subdomain: z.string().nullish(),
							uri: z.string().nullish(),
						})
						.nullish(),
					renderable: z
						.looseObject({
							status: z.boolean().nullish(),
							error: z.string().nullish(),
							message: z.string().nullish(),
						})
						.nullish(),
					updated_at: z.string().nullish(),
					uri: z.string().nullish(),
				})
				.nullish(),
			kind: z.string().nullish(),
		}),
	])
	.nullable();
const pagesDeleteOutput = z.null();
const pagesListCustomBlocksOutput = z.looseObject({
	total: numeric.nullish(),
	page: numeric.nullish(),
	per_page: numeric.nullish(),
	paging: z
		.looseObject({
			next: z.string().nullish(),
			previous: z.string().nullish(),
			first: z.string().nullish(),
			last: z.string().nullish(),
		})
		.nullish(),
	data: z.array(
		z.looseObject({
			name: z.string().nullish(),
			source: z.string().nullish(),
			type: z.string().nullish(),
			project: z.string().nullish(),
			links: z.looseObject({ project: z.string().nullish() }).nullish(),
			tag: z.string().nullish(),
			updated_at: z.string().nullish(),
			usage: z
				.looseObject({
					page_count: numeric.nullish(),
					project_count: numeric.nullish(),
				})
				.nullish(),
			processing_status: z
				.looseObject({
					operation: z.string().nullish(),
					source: z.string().nullish(),
					status: z.string().nullish(),
					has_older_translation: z.boolean().nullish(),
				})
				.nullish(),
			renderable: z
				.looseObject({
					status: z.boolean().nullish(),
					error: z.string().nullish(),
					message: z.string().nullish(),
				})
				.nullish(),
			uri: z.string().nullish(),
			branch: z
				.looseObject({ uri: z.string().nullish(), name: z.string().nullish() })
				.nullish(),
		}),
	),
	storage: z.string().nullish(),
});
const categoriesListOutput = z.looseObject({
	total: numeric.nullish(),
	data: z.array(
		z.looseObject({
			title: z.string().nullish(),
			section: z.string().nullish(),
			links: z.looseObject({ project: z.string().nullish() }).nullish(),
			uri: z.string().nullish(),
		}),
	),
});
const categoriesGetOutput = z.looseObject({
	data: z
		.looseObject({
			title: z.string().nullish(),
			section: z.string().nullish(),
			links: z.looseObject({ project: z.string().nullish() }).nullish(),
			uri: z.string().nullish(),
		})
		.nullish(),
});
const categoriesListPagesOutput = z.looseObject({
	total: numeric.nullish(),
	data: z.array(
		z.looseObject({
			category: z.looseObject({ uri: z.string().nullish() }).nullish(),
			parent: z.looseObject({ uri: z.string().nullish() }).nullish(),
			slug: z.string().nullish(),
			title: z.string().nullish(),
			updated_at: z.string().nullish(),
			uri: z.string().nullish(),
		}),
	),
});
const categoriesCreateOutput = z.looseObject({
	data: z
		.looseObject({
			title: z.string().nullish(),
			section: z.string().nullish(),
			links: z.looseObject({ project: z.string().nullish() }).nullish(),
			uri: z.string().nullish(),
		})
		.nullish(),
});
const categoriesUpdateOutput = z.looseObject({
	data: z
		.looseObject({
			title: z.string().nullish(),
			section: z.string().nullish(),
			links: z.looseObject({ project: z.string().nullish() }).nullish(),
			uri: z.string().nullish(),
		})
		.nullish(),
});
const categoriesDeleteOutput = z.null();
const branchesListOutput = z.union([
	z.looseObject({
		total: numeric.nullish(),
		data: z
			.array(
				z.looseObject({
					ai_translation: z
						.looseObject({
							status: z.string().nullish(),
							started_at: z.string().nullish(),
							completed_at: z.string().nullish(),
						})
						.nullish(),
					base: z.string().nullish(),
					display_name: z.string().nullish(),
					i18n: z
						.looseObject({
							lang: z.string().nullish(),
							parsed_version: z.string().nullish(),
						})
						.nullish(),
					name: z.string().nullish(),
					privacy: z.looseObject({ view: z.string().nullish() }).nullish(),
					release_stage: z.string().nullish(),
					sha: z.string().nullish(),
					source: z.string().nullish(),
					state: z.string().nullish(),
					updated_at: z.string().nullish(),
					uri: z.string().nullish(),
				}),
			)
			.nullish(),
		type: z.string().nullish(),
	}),
	z.looseObject({
		total: numeric.nullish(),
		page: numeric.nullish(),
		per_page: numeric.nullish(),
		paging: z
			.looseObject({
				next: z.string().nullish(),
				previous: z.string().nullish(),
				first: z.string().nullish(),
				last: z.string().nullish(),
			})
			.nullish(),
		data: z
			.array(
				z.looseObject({
					base: z
						.looseObject({
							ai_translation: z
								.looseObject({
									status: z.string().nullish(),
									started_at: z.string().nullish(),
									completed_at: z.string().nullish(),
								})
								.nullish(),
							base: z.string().nullish(),
							display_name: z.string().nullish(),
							i18n: z
								.looseObject({
									lang: z.string().nullish(),
									parsed_version: z.string().nullish(),
								})
								.nullish(),
							name: z.string().nullish(),
							privacy: z.looseObject({ view: z.string().nullish() }).nullish(),
							release_stage: z.string().nullish(),
							sha: z.string().nullish(),
							source: z.string().nullish(),
							state: z.string().nullish(),
							updated_at: z.string().nullish(),
							uri: z.string().nullish(),
						})
						.nullish(),
					href: z
						.looseObject({
							external: z
								.looseObject({
									diff: z.string().nullish(),
									view: z.string().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					name: z.string().nullish(),
					sha: z.string().nullish(),
					updated_at: z.string().nullish(),
					uri: z.string().nullish(),
					review: z
						.looseObject({
							branch: z
								.looseObject({
									uri: z.string().nullish(),
									name: z.string().nullish(),
								})
								.nullish(),
							status: z.string().nullish(),
							reviewers: z
								.array(
									z.looseObject({
										user: z
											.looseObject({
												email: z.string().nullish(),
												id: reference.nullish(),
												name: z.string().nullish(),
											})
											.nullish(),
										action: z.string().nullish(),
										is_ai_reviewer: z.boolean().nullish(),
										created_at: z.string().nullish(),
										updated_at: z.string().nullish(),
									}),
								)
								.nullish(),
							ready_at: z.string().nullish(),
							ready_by: z
								.looseObject({
									email: z.string().nullish(),
									name: z.string().nullish(),
								})
								.nullish(),
							created_by: z
								.looseObject({
									email: z.string().nullish(),
									name: z.string().nullish(),
									is_external: z.boolean().nullish(),
								})
								.nullish(),
							merged_at: z.string().nullish(),
							contributors: z
								.array(
									z.looseObject({
										user: z
											.looseObject({
												email: z.string().nullish(),
												name: z.string().nullish(),
											})
											.nullish(),
										updated_at: z.string().nullish(),
									}),
								)
								.nullish(),
							branch_history: z
								.array(
									z.looseObject({
										action: z.string().nullish(),
										is_ai_reviewer: z.boolean().nullish(),
										date: z.string().nullish(),
										user: z
											.looseObject({
												email: z.string().nullish(),
												name: z.string().nullish(),
											})
											.nullish(),
										requested_by: z
											.looseObject({
												email: z.string().nullish(),
												name: z.string().nullish(),
											})
											.nullish(),
									}),
								)
								.nullish(),
							tagged_reviewers: z
								.array(
									z.looseObject({
										user: z
											.looseObject({
												email: z.string().nullish(),
												id: reference.nullish(),
												name: z.string().nullish(),
											})
											.nullish(),
										requested_at: z.string().nullish(),
										requested_by: z
											.looseObject({
												email: z.string().nullish(),
												name: z.string().nullish(),
											})
											.nullish(),
										last_requested_at: z.string().nullish(),
										last_requested_by: z
											.looseObject({
												email: z.string().nullish(),
												name: z.string().nullish(),
											})
											.nullish(),
										has_new_changes: z.boolean().nullish(),
									}),
								)
								.nullish(),
							created_at: z.string().nullish(),
							updated_at: z.string().nullish(),
							report: z.looseObject({ id: reference.nullish() }).nullish(),
							project: z.string().nullish(),
							notification_settings: z
								.looseObject({ branch_topic_key: z.string().nullish() })
								.nullish(),
							summary: z
								.looseObject({
									short: z.string().nullish(),
									medium: z.string().nullish(),
									long: z.string().nullish(),
									updated_at: z.string().nullish(),
								})
								.nullish(),
							source: z.string().nullish(),
						})
						.nullish(),
					share: z.looseObject({ key: z.string().nullish() }).nullish(),
				}),
			)
			.nullish(),
		type: z.string().nullish(),
	}),
]);
const branchesGetOutput = z.union([
	z.looseObject({
		data: z
			.looseObject({
				ai_translation: z
					.looseObject({
						status: z.string().nullish(),
						started_at: z.string().nullish(),
						completed_at: z.string().nullish(),
					})
					.nullish(),
				base: z.string().nullish(),
				display_name: z.string().nullish(),
				i18n: z
					.looseObject({
						lang: z.string().nullish(),
						parsed_version: z.string().nullish(),
					})
					.nullish(),
				name: z.string().nullish(),
				privacy: z.looseObject({ view: z.string().nullish() }).nullish(),
				release_stage: z.string().nullish(),
				sha: z.string().nullish(),
				source: z.string().nullish(),
				state: z.string().nullish(),
				updated_at: z.string().nullish(),
				uri: z.string().nullish(),
			})
			.nullish(),
		type: z.string().nullish(),
	}),
	z.looseObject({
		data: z
			.looseObject({
				base: z
					.looseObject({
						ai_translation: z
							.looseObject({
								status: z.string().nullish(),
								started_at: z.string().nullish(),
								completed_at: z.string().nullish(),
							})
							.nullish(),
						base: z.string().nullish(),
						display_name: z.string().nullish(),
						i18n: z
							.looseObject({
								lang: z.string().nullish(),
								parsed_version: z.string().nullish(),
							})
							.nullish(),
						name: z.string().nullish(),
						privacy: z.looseObject({ view: z.string().nullish() }).nullish(),
						release_stage: z.string().nullish(),
						sha: z.string().nullish(),
						source: z.string().nullish(),
						state: z.string().nullish(),
						updated_at: z.string().nullish(),
						uri: z.string().nullish(),
					})
					.nullish(),
				href: z
					.looseObject({
						external: z
							.looseObject({
								diff: z.string().nullish(),
								view: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				name: z.string().nullish(),
				sha: z.string().nullish(),
				updated_at: z.string().nullish(),
				uri: z.string().nullish(),
				review: z
					.looseObject({
						branch: z
							.looseObject({
								uri: z.string().nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
						status: z.string().nullish(),
						reviewers: z
							.array(
								z.looseObject({
									user: z
										.looseObject({
											email: z.string().nullish(),
											id: reference.nullish(),
											name: z.string().nullish(),
										})
										.nullish(),
									action: z.string().nullish(),
									is_ai_reviewer: z.boolean().nullish(),
									created_at: z.string().nullish(),
									updated_at: z.string().nullish(),
								}),
							)
							.nullish(),
						ready_at: z.string().nullish(),
						ready_by: z
							.looseObject({
								email: z.string().nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
						created_by: z
							.looseObject({
								email: z.string().nullish(),
								name: z.string().nullish(),
								is_external: z.boolean().nullish(),
							})
							.nullish(),
						merged_at: z.string().nullish(),
						contributors: z
							.array(
								z.looseObject({
									user: z
										.looseObject({
											email: z.string().nullish(),
											name: z.string().nullish(),
										})
										.nullish(),
									updated_at: z.string().nullish(),
								}),
							)
							.nullish(),
						branch_history: z
							.array(
								z.looseObject({
									action: z.string().nullish(),
									is_ai_reviewer: z.boolean().nullish(),
									date: z.string().nullish(),
									user: z
										.looseObject({
											email: z.string().nullish(),
											name: z.string().nullish(),
										})
										.nullish(),
									requested_by: z
										.looseObject({
											email: z.string().nullish(),
											name: z.string().nullish(),
										})
										.nullish(),
								}),
							)
							.nullish(),
						tagged_reviewers: z
							.array(
								z.looseObject({
									user: z
										.looseObject({
											email: z.string().nullish(),
											id: reference.nullish(),
											name: z.string().nullish(),
										})
										.nullish(),
									requested_at: z.string().nullish(),
									requested_by: z
										.looseObject({
											email: z.string().nullish(),
											name: z.string().nullish(),
										})
										.nullish(),
									last_requested_at: z.string().nullish(),
									last_requested_by: z
										.looseObject({
											email: z.string().nullish(),
											name: z.string().nullish(),
										})
										.nullish(),
									has_new_changes: z.boolean().nullish(),
								}),
							)
							.nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
						report: z.looseObject({ id: reference.nullish() }).nullish(),
						project: z.string().nullish(),
						notification_settings: z
							.looseObject({ branch_topic_key: z.string().nullish() })
							.nullish(),
						summary: z
							.looseObject({
								short: z.string().nullish(),
								medium: z.string().nullish(),
								long: z.string().nullish(),
								updated_at: z.string().nullish(),
							})
							.nullish(),
						source: z.string().nullish(),
					})
					.nullish(),
				share: z.looseObject({ key: z.string().nullish() }).nullish(),
			})
			.nullish(),
		type: z.string().nullish(),
	}),
]);
const branchesCreateOutput = z.union([
	z.looseObject({
		data: z
			.looseObject({
				ai_translation: z
					.looseObject({
						status: z.string().nullish(),
						started_at: z.string().nullish(),
						completed_at: z.string().nullish(),
					})
					.nullish(),
				base: z.string().nullish(),
				display_name: z.string().nullish(),
				i18n: z
					.looseObject({
						lang: z.string().nullish(),
						parsed_version: z.string().nullish(),
					})
					.nullish(),
				name: z.string().nullish(),
				privacy: z.looseObject({ view: z.string().nullish() }).nullish(),
				release_stage: z.string().nullish(),
				sha: z.string().nullish(),
				source: z.string().nullish(),
				state: z.string().nullish(),
				updated_at: z.string().nullish(),
				uri: z.string().nullish(),
			})
			.nullish(),
		type: z.string().nullish(),
	}),
	z.looseObject({
		data: z
			.looseObject({
				base: z
					.looseObject({
						ai_translation: z
							.looseObject({
								status: z.string().nullish(),
								started_at: z.string().nullish(),
								completed_at: z.string().nullish(),
							})
							.nullish(),
						base: z.string().nullish(),
						display_name: z.string().nullish(),
						i18n: z
							.looseObject({
								lang: z.string().nullish(),
								parsed_version: z.string().nullish(),
							})
							.nullish(),
						name: z.string().nullish(),
						privacy: z.looseObject({ view: z.string().nullish() }).nullish(),
						release_stage: z.string().nullish(),
						sha: z.string().nullish(),
						source: z.string().nullish(),
						state: z.string().nullish(),
						updated_at: z.string().nullish(),
						uri: z.string().nullish(),
					})
					.nullish(),
				href: z
					.looseObject({
						external: z
							.looseObject({
								diff: z.string().nullish(),
								view: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				name: z.string().nullish(),
				sha: z.string().nullish(),
				updated_at: z.string().nullish(),
				uri: z.string().nullish(),
				review: z
					.looseObject({
						branch: z
							.looseObject({
								uri: z.string().nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
						status: z.string().nullish(),
						reviewers: z
							.array(
								z.looseObject({
									user: z
										.looseObject({
											email: z.string().nullish(),
											id: reference.nullish(),
											name: z.string().nullish(),
										})
										.nullish(),
									action: z.string().nullish(),
									is_ai_reviewer: z.boolean().nullish(),
									created_at: z.string().nullish(),
									updated_at: z.string().nullish(),
								}),
							)
							.nullish(),
						ready_at: z.string().nullish(),
						ready_by: z
							.looseObject({
								email: z.string().nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
						created_by: z
							.looseObject({
								email: z.string().nullish(),
								name: z.string().nullish(),
								is_external: z.boolean().nullish(),
							})
							.nullish(),
						merged_at: z.string().nullish(),
						contributors: z
							.array(
								z.looseObject({
									user: z
										.looseObject({
											email: z.string().nullish(),
											name: z.string().nullish(),
										})
										.nullish(),
									updated_at: z.string().nullish(),
								}),
							)
							.nullish(),
						branch_history: z
							.array(
								z.looseObject({
									action: z.string().nullish(),
									is_ai_reviewer: z.boolean().nullish(),
									date: z.string().nullish(),
									user: z
										.looseObject({
											email: z.string().nullish(),
											name: z.string().nullish(),
										})
										.nullish(),
									requested_by: z
										.looseObject({
											email: z.string().nullish(),
											name: z.string().nullish(),
										})
										.nullish(),
								}),
							)
							.nullish(),
						tagged_reviewers: z
							.array(
								z.looseObject({
									user: z
										.looseObject({
											email: z.string().nullish(),
											id: reference.nullish(),
											name: z.string().nullish(),
										})
										.nullish(),
									requested_at: z.string().nullish(),
									requested_by: z
										.looseObject({
											email: z.string().nullish(),
											name: z.string().nullish(),
										})
										.nullish(),
									last_requested_at: z.string().nullish(),
									last_requested_by: z
										.looseObject({
											email: z.string().nullish(),
											name: z.string().nullish(),
										})
										.nullish(),
									has_new_changes: z.boolean().nullish(),
								}),
							)
							.nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
						report: z.looseObject({ id: reference.nullish() }).nullish(),
						project: z.string().nullish(),
						notification_settings: z
							.looseObject({ branch_topic_key: z.string().nullish() })
							.nullish(),
						summary: z
							.looseObject({
								short: z.string().nullish(),
								medium: z.string().nullish(),
								long: z.string().nullish(),
								updated_at: z.string().nullish(),
							})
							.nullish(),
						source: z.string().nullish(),
					})
					.nullish(),
				share: z.looseObject({ key: z.string().nullish() }).nullish(),
			})
			.nullish(),
		type: z.string().nullish(),
	}),
]);
const branchesUpdateOutput = z.union([
	z.looseObject({
		data: z
			.looseObject({
				ai_translation: z
					.looseObject({
						status: z.string().nullish(),
						started_at: z.string().nullish(),
						completed_at: z.string().nullish(),
					})
					.nullish(),
				base: z.string().nullish(),
				display_name: z.string().nullish(),
				i18n: z
					.looseObject({
						lang: z.string().nullish(),
						parsed_version: z.string().nullish(),
					})
					.nullish(),
				name: z.string().nullish(),
				privacy: z.looseObject({ view: z.string().nullish() }).nullish(),
				release_stage: z.string().nullish(),
				sha: z.string().nullish(),
				source: z.string().nullish(),
				state: z.string().nullish(),
				updated_at: z.string().nullish(),
				uri: z.string().nullish(),
			})
			.nullish(),
		type: z.string().nullish(),
	}),
	z.looseObject({
		data: z
			.looseObject({
				base: z
					.looseObject({
						ai_translation: z
							.looseObject({
								status: z.string().nullish(),
								started_at: z.string().nullish(),
								completed_at: z.string().nullish(),
							})
							.nullish(),
						base: z.string().nullish(),
						display_name: z.string().nullish(),
						i18n: z
							.looseObject({
								lang: z.string().nullish(),
								parsed_version: z.string().nullish(),
							})
							.nullish(),
						name: z.string().nullish(),
						privacy: z.looseObject({ view: z.string().nullish() }).nullish(),
						release_stage: z.string().nullish(),
						sha: z.string().nullish(),
						source: z.string().nullish(),
						state: z.string().nullish(),
						updated_at: z.string().nullish(),
						uri: z.string().nullish(),
					})
					.nullish(),
				href: z
					.looseObject({
						external: z
							.looseObject({
								diff: z.string().nullish(),
								view: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				name: z.string().nullish(),
				sha: z.string().nullish(),
				updated_at: z.string().nullish(),
				uri: z.string().nullish(),
				review: z
					.looseObject({
						branch: z
							.looseObject({
								uri: z.string().nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
						status: z.string().nullish(),
						reviewers: z
							.array(
								z.looseObject({
									user: z
										.looseObject({
											email: z.string().nullish(),
											id: reference.nullish(),
											name: z.string().nullish(),
										})
										.nullish(),
									action: z.string().nullish(),
									is_ai_reviewer: z.boolean().nullish(),
									created_at: z.string().nullish(),
									updated_at: z.string().nullish(),
								}),
							)
							.nullish(),
						ready_at: z.string().nullish(),
						ready_by: z
							.looseObject({
								email: z.string().nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
						created_by: z
							.looseObject({
								email: z.string().nullish(),
								name: z.string().nullish(),
								is_external: z.boolean().nullish(),
							})
							.nullish(),
						merged_at: z.string().nullish(),
						contributors: z
							.array(
								z.looseObject({
									user: z
										.looseObject({
											email: z.string().nullish(),
											name: z.string().nullish(),
										})
										.nullish(),
									updated_at: z.string().nullish(),
								}),
							)
							.nullish(),
						branch_history: z
							.array(
								z.looseObject({
									action: z.string().nullish(),
									is_ai_reviewer: z.boolean().nullish(),
									date: z.string().nullish(),
									user: z
										.looseObject({
											email: z.string().nullish(),
											name: z.string().nullish(),
										})
										.nullish(),
									requested_by: z
										.looseObject({
											email: z.string().nullish(),
											name: z.string().nullish(),
										})
										.nullish(),
								}),
							)
							.nullish(),
						tagged_reviewers: z
							.array(
								z.looseObject({
									user: z
										.looseObject({
											email: z.string().nullish(),
											id: reference.nullish(),
											name: z.string().nullish(),
										})
										.nullish(),
									requested_at: z.string().nullish(),
									requested_by: z
										.looseObject({
											email: z.string().nullish(),
											name: z.string().nullish(),
										})
										.nullish(),
									last_requested_at: z.string().nullish(),
									last_requested_by: z
										.looseObject({
											email: z.string().nullish(),
											name: z.string().nullish(),
										})
										.nullish(),
									has_new_changes: z.boolean().nullish(),
								}),
							)
							.nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
						report: z.looseObject({ id: reference.nullish() }).nullish(),
						project: z.string().nullish(),
						notification_settings: z
							.looseObject({ branch_topic_key: z.string().nullish() })
							.nullish(),
						summary: z
							.looseObject({
								short: z.string().nullish(),
								medium: z.string().nullish(),
								long: z.string().nullish(),
								updated_at: z.string().nullish(),
							})
							.nullish(),
						source: z.string().nullish(),
					})
					.nullish(),
				share: z.looseObject({ key: z.string().nullish() }).nullish(),
			})
			.nullish(),
		type: z.string().nullish(),
	}),
]);
const branchesDeleteOutput = z.null();
const branchesDeleteVersionOutput = z.null();
const apiDefinitionsListOutput = z.looseObject({
	total: numeric.nullish(),
	data: z.array(
		z.looseObject({
			created_at: z.string().nullish(),
			filename: z.string().nullish(),
			legacy_id: reference.nullish(),
			source: z
				.looseObject({
					current: z.string().nullish(),
					original: z.string().nullish(),
					sync_url: z.string().nullish(),
				})
				.nullish(),
			status_url: z.string().nullish(),
			type: z.string().nullish(),
			updated_at: z.string().nullish(),
			upload: z
				.looseObject({
					status: z.string().nullish(),
					reason: z.string().nullish(),
					warnings: z.string().nullish(),
				})
				.nullish(),
			uri: z.string().nullish(),
		}),
	),
});
const apiDefinitionsGetOutput = z.looseObject({
	data: z
		.looseObject({
			created_at: z.string().nullish(),
			filename: z.string().nullish(),
			legacy_id: reference.nullish(),
			source: z
				.looseObject({
					current: z.string().nullish(),
					original: z.string().nullish(),
					sync_url: z.string().nullish(),
				})
				.nullish(),
			status_url: z.string().nullish(),
			type: z.string().nullish(),
			updated_at: z.string().nullish(),
			upload: z
				.looseObject({
					status: z.string().nullish(),
					reason: z.string().nullish(),
					warnings: z.string().nullish(),
				})
				.nullish(),
			uri: z.string().nullish(),
			schema: z.json().nullish(),
		})
		.nullish(),
});
const apiDefinitionsCreateOutput = z.looseObject({
	data: z.looseObject({
		upload: z.looseObject({ status: z.string() }),
		uri: z
			.string()
			.min(1)
			.describe('Its last part is the file name for apiDefinitions.get.'),
	}),
});
const apiDefinitionsUpdateOutput = z.looseObject({
	data: z.looseObject({
		upload: z.looseObject({ status: z.string() }),
		uri: z
			.string()
			.min(1)
			.describe('Its last part is the file name for apiDefinitions.get.'),
	}),
});
const apiDefinitionsDeleteOutput = z.null();
const apiDefinitionsValidateOutput = z.looseObject({
	schema: z.record(z.string(), z.json()).nullish(),
});
const recipesListOutput = z.looseObject({
	total: numeric.nullish(),
	data: z.array(
		z.looseObject({
			appearance: z
				.looseObject({
					background_color: z.string().nullish(),
					emoji: z.string().nullish(),
				})
				.nullish(),
			connections: z
				.looseObject({
					references: z
						.array(z.looseObject({ uri: z.string().nullish() }))
						.nullish(),
				})
				.nullish(),
			content: z
				.looseObject({
					steps: z
						.array(
							z.looseObject({
								title: z.string().nullish(),
								body: z.string().nullish(),
								line_numbers: z.array(z.string()).nullish(),
							}),
						)
						.nullish(),
					snippet: z
						.looseObject({
							code_options: z
								.array(
									z.looseObject({
										code: z.string().nullish(),
										language: z.string().nullish(),
										name: z.string().nullish(),
										highlighted_syntax: z.string().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
					response: z.string().nullish(),
				})
				.nullish(),
			description: z.string().nullish(),
			privacy: z.looseObject({ view: z.string().nullish() }).nullish(),
			title: z.string().nullish(),
			href: z.looseObject({ hub: z.string().nullish() }).nullish(),
			links: z.looseObject({ project: z.string().nullish() }).nullish(),
			processing_status: z
				.looseObject({
					operation: z.string().nullish(),
					source: z.string().nullish(),
					status: z.string().nullish(),
					has_older_translation: z.boolean().nullish(),
				})
				.nullish(),
			slug: z.string().nullish(),
			uri: z.string().nullish(),
		}),
	),
});
const recipesGetOutput = z.looseObject({
	data: z
		.looseObject({
			appearance: z
				.looseObject({
					background_color: z.string().nullish(),
					emoji: z.string().nullish(),
				})
				.nullish(),
			connections: z
				.looseObject({
					references: z
						.array(z.looseObject({ uri: z.string().nullish() }))
						.nullish(),
				})
				.nullish(),
			content: z
				.looseObject({
					steps: z
						.array(
							z.looseObject({
								title: z.string().nullish(),
								body: z.string().nullish(),
								line_numbers: z.array(z.string()).nullish(),
							}),
						)
						.nullish(),
					snippet: z
						.looseObject({
							code_options: z
								.array(
									z.looseObject({
										code: z.string().nullish(),
										language: z.string().nullish(),
										name: z.string().nullish(),
										highlighted_syntax: z.string().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
					response: z.string().nullish(),
				})
				.nullish(),
			description: z.string().nullish(),
			privacy: z.looseObject({ view: z.string().nullish() }).nullish(),
			title: z.string().nullish(),
			href: z.looseObject({ hub: z.string().nullish() }).nullish(),
			links: z.looseObject({ project: z.string().nullish() }).nullish(),
			processing_status: z
				.looseObject({
					operation: z.string().nullish(),
					source: z.string().nullish(),
					status: z.string().nullish(),
					has_older_translation: z.boolean().nullish(),
				})
				.nullish(),
			slug: z.string().nullish(),
			uri: z.string().nullish(),
		})
		.nullish(),
});
const recipesCreateOutput = z.looseObject({
	data: z
		.looseObject({
			appearance: z
				.looseObject({
					background_color: z.string().nullish(),
					emoji: z.string().nullish(),
				})
				.nullish(),
			connections: z
				.looseObject({
					references: z
						.array(z.looseObject({ uri: z.string().nullish() }))
						.nullish(),
				})
				.nullish(),
			content: z
				.looseObject({
					steps: z
						.array(
							z.looseObject({
								title: z.string().nullish(),
								body: z.string().nullish(),
								line_numbers: z.array(z.string()).nullish(),
							}),
						)
						.nullish(),
					snippet: z
						.looseObject({
							code_options: z
								.array(
									z.looseObject({
										code: z.string().nullish(),
										language: z.string().nullish(),
										name: z.string().nullish(),
										highlighted_syntax: z.string().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
					response: z.string().nullish(),
				})
				.nullish(),
			description: z.string().nullish(),
			privacy: z.looseObject({ view: z.string().nullish() }).nullish(),
			title: z.string().nullish(),
			href: z.looseObject({ hub: z.string().nullish() }).nullish(),
			links: z.looseObject({ project: z.string().nullish() }).nullish(),
			processing_status: z
				.looseObject({
					operation: z.string().nullish(),
					source: z.string().nullish(),
					status: z.string().nullish(),
					has_older_translation: z.boolean().nullish(),
				})
				.nullish(),
			slug: z.string().nullish(),
			uri: z.string().nullish(),
		})
		.nullish(),
});
const recipesUpdateOutput = z.looseObject({
	data: z
		.looseObject({
			appearance: z
				.looseObject({
					background_color: z.string().nullish(),
					emoji: z.string().nullish(),
				})
				.nullish(),
			connections: z
				.looseObject({
					references: z
						.array(z.looseObject({ uri: z.string().nullish() }))
						.nullish(),
				})
				.nullish(),
			content: z
				.looseObject({
					steps: z
						.array(
							z.looseObject({
								title: z.string().nullish(),
								body: z.string().nullish(),
								line_numbers: z.array(z.string()).nullish(),
							}),
						)
						.nullish(),
					snippet: z
						.looseObject({
							code_options: z
								.array(
									z.looseObject({
										code: z.string().nullish(),
										language: z.string().nullish(),
										name: z.string().nullish(),
										highlighted_syntax: z.string().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
					response: z.string().nullish(),
				})
				.nullish(),
			description: z.string().nullish(),
			privacy: z.looseObject({ view: z.string().nullish() }).nullish(),
			title: z.string().nullish(),
			href: z.looseObject({ hub: z.string().nullish() }).nullish(),
			links: z.looseObject({ project: z.string().nullish() }).nullish(),
			processing_status: z
				.looseObject({
					operation: z.string().nullish(),
					source: z.string().nullish(),
					status: z.string().nullish(),
					has_older_translation: z.boolean().nullish(),
				})
				.nullish(),
			slug: z.string().nullish(),
			uri: z.string().nullish(),
		})
		.nullish(),
});
const recipesDeleteOutput = z.null();
const customPagesListOutput = z.looseObject({
	total: numeric.nullish(),
	data: z.array(
		z.looseObject({
			appearance: z
				.looseObject({ fullscreen: z.boolean().nullish() })
				.nullish(),
			content: z
				.looseObject({ body: z.string().nullish(), type: z.string().nullish() })
				.nullish(),
			metadata: z
				.looseObject({
					description: z.string().nullish(),
					image: z
						.looseObject({
							uri: z.string().nullish(),
							url: z.string().nullish(),
						})
						.nullish(),
					keywords: z.string().nullish(),
					title: z.string().nullish(),
				})
				.nullish(),
			privacy: z.looseObject({ view: z.string().nullish() }).nullish(),
			slug: z.string().nullish(),
			title: z.string().nullish(),
			href: z.looseObject({ hub: z.string().nullish() }).nullish(),
			links: z.looseObject({ project: z.string().nullish() }).nullish(),
			processing_status: z
				.looseObject({
					operation: z.string().nullish(),
					source: z.string().nullish(),
					status: z.string().nullish(),
					has_older_translation: z.boolean().nullish(),
				})
				.nullish(),
			renderable: z
				.looseObject({
					status: z.boolean().nullish(),
					error: z.string().nullish(),
					message: z.string().nullish(),
				})
				.nullish(),
			updated_at: z.string().nullish(),
			uri: z.string().nullish(),
		}),
	),
});
const customPagesGetOutput = z.looseObject({
	data: z
		.looseObject({
			appearance: z
				.looseObject({ fullscreen: z.boolean().nullish() })
				.nullish(),
			content: z
				.looseObject({ body: z.string().nullish(), type: z.string().nullish() })
				.nullish(),
			metadata: z
				.looseObject({
					description: z.string().nullish(),
					image: z
						.looseObject({
							uri: z.string().nullish(),
							url: z.string().nullish(),
						})
						.nullish(),
					keywords: z.string().nullish(),
					title: z.string().nullish(),
				})
				.nullish(),
			privacy: z.looseObject({ view: z.string().nullish() }).nullish(),
			slug: z.string().nullish(),
			title: z.string().nullish(),
			href: z.looseObject({ hub: z.string().nullish() }).nullish(),
			links: z.looseObject({ project: z.string().nullish() }).nullish(),
			processing_status: z
				.looseObject({
					operation: z.string().nullish(),
					source: z.string().nullish(),
					status: z.string().nullish(),
					has_older_translation: z.boolean().nullish(),
				})
				.nullish(),
			renderable: z
				.looseObject({
					status: z.boolean().nullish(),
					error: z.string().nullish(),
					message: z.string().nullish(),
				})
				.nullish(),
			updated_at: z.string().nullish(),
			uri: z.string().nullish(),
		})
		.nullish(),
});
const customPagesCreateOutput = z.looseObject({
	data: z
		.looseObject({
			appearance: z
				.looseObject({ fullscreen: z.boolean().nullish() })
				.nullish(),
			content: z
				.looseObject({ body: z.string().nullish(), type: z.string().nullish() })
				.nullish(),
			metadata: z
				.looseObject({
					description: z.string().nullish(),
					image: z
						.looseObject({
							uri: z.string().nullish(),
							url: z.string().nullish(),
						})
						.nullish(),
					keywords: z.string().nullish(),
					title: z.string().nullish(),
				})
				.nullish(),
			privacy: z.looseObject({ view: z.string().nullish() }).nullish(),
			slug: z.string().nullish(),
			title: z.string().nullish(),
			href: z.looseObject({ hub: z.string().nullish() }).nullish(),
			links: z.looseObject({ project: z.string().nullish() }).nullish(),
			processing_status: z
				.looseObject({
					operation: z.string().nullish(),
					source: z.string().nullish(),
					status: z.string().nullish(),
					has_older_translation: z.boolean().nullish(),
				})
				.nullish(),
			renderable: z
				.looseObject({
					status: z.boolean().nullish(),
					error: z.string().nullish(),
					message: z.string().nullish(),
				})
				.nullish(),
			updated_at: z.string().nullish(),
			uri: z.string().nullish(),
		})
		.nullish(),
});
const customPagesUpdateOutput = z.looseObject({
	data: z
		.looseObject({
			appearance: z
				.looseObject({ fullscreen: z.boolean().nullish() })
				.nullish(),
			content: z
				.looseObject({ body: z.string().nullish(), type: z.string().nullish() })
				.nullish(),
			metadata: z
				.looseObject({
					description: z.string().nullish(),
					image: z
						.looseObject({
							uri: z.string().nullish(),
							url: z.string().nullish(),
						})
						.nullish(),
					keywords: z.string().nullish(),
					title: z.string().nullish(),
				})
				.nullish(),
			privacy: z.looseObject({ view: z.string().nullish() }).nullish(),
			slug: z.string().nullish(),
			title: z.string().nullish(),
			href: z.looseObject({ hub: z.string().nullish() }).nullish(),
			links: z.looseObject({ project: z.string().nullish() }).nullish(),
			processing_status: z
				.looseObject({
					operation: z.string().nullish(),
					source: z.string().nullish(),
					status: z.string().nullish(),
					has_older_translation: z.boolean().nullish(),
				})
				.nullish(),
			renderable: z
				.looseObject({
					status: z.boolean().nullish(),
					error: z.string().nullish(),
					message: z.string().nullish(),
				})
				.nullish(),
			updated_at: z.string().nullish(),
			uri: z.string().nullish(),
		})
		.nullish(),
});
const customPagesDeleteOutput = z.null();
const customBlocksListOutput = z.union([
	z.looseObject({
		total: numeric.nullish(),
		page: numeric.nullish(),
		per_page: numeric.nullish(),
		paging: z
			.looseObject({
				next: z.string().nullish(),
				previous: z.string().nullish(),
				first: z.string().nullish(),
				last: z.string().nullish(),
			})
			.nullish(),
		data: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					source: z.string().nullish(),
					type: z.string().nullish(),
					created_at: z.string().nullish(),
					project: z.string().nullish(),
					links: z.looseObject({ project: z.string().nullish() }).nullish(),
					tag: z.string().nullish(),
					updated_at: z.string().nullish(),
					usage: z
						.looseObject({
							page_count: numeric.nullish(),
							project_count: numeric.nullish(),
						})
						.nullish(),
					uri: z.string().nullish(),
					version: z
						.looseObject({
							uri: z.string().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		storage: z.string().nullish(),
	}),
	z.looseObject({
		total: numeric.nullish(),
		page: numeric.nullish(),
		per_page: numeric.nullish(),
		paging: z
			.looseObject({
				next: z.string().nullish(),
				previous: z.string().nullish(),
				first: z.string().nullish(),
				last: z.string().nullish(),
			})
			.nullish(),
		data: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					source: z.string().nullish(),
					type: z.string().nullish(),
					project: z.string().nullish(),
					links: z.looseObject({ project: z.string().nullish() }).nullish(),
					tag: z.string().nullish(),
					updated_at: z.string().nullish(),
					usage: z
						.looseObject({
							page_count: numeric.nullish(),
							project_count: numeric.nullish(),
						})
						.nullish(),
					processing_status: z
						.looseObject({
							operation: z.string().nullish(),
							source: z.string().nullish(),
							status: z.string().nullish(),
							has_older_translation: z.boolean().nullish(),
						})
						.nullish(),
					renderable: z
						.looseObject({
							status: z.boolean().nullish(),
							error: z.string().nullish(),
							message: z.string().nullish(),
						})
						.nullish(),
					uri: z.string().nullish(),
					branch: z
						.looseObject({
							uri: z.string().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		storage: z.string().nullish(),
	}),
]);
const customBlocksGetOutput = z.union([
	z.looseObject({
		data: z
			.looseObject({
				name: z.string().nullish(),
				source: z.string().nullish(),
				type: z.string().nullish(),
				created_at: z.string().nullish(),
				project: z.string().nullish(),
				links: z.looseObject({ project: z.string().nullish() }).nullish(),
				tag: z.string().nullish(),
				updated_at: z.string().nullish(),
				usage: z
					.looseObject({
						page_count: numeric.nullish(),
						project_count: numeric.nullish(),
					})
					.nullish(),
				uri: z.string().nullish(),
				version: z
					.looseObject({
						uri: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
			})
			.nullish(),
		storage: z.string().nullish(),
	}),
	z.looseObject({
		data: z
			.looseObject({
				name: z.string().nullish(),
				source: z.string().nullish(),
				type: z.string().nullish(),
				project: z.string().nullish(),
				links: z.looseObject({ project: z.string().nullish() }).nullish(),
				tag: z.string().nullish(),
				updated_at: z.string().nullish(),
				usage: z
					.looseObject({
						page_count: numeric.nullish(),
						project_count: numeric.nullish(),
					})
					.nullish(),
				processing_status: z
					.looseObject({
						operation: z.string().nullish(),
						source: z.string().nullish(),
						status: z.string().nullish(),
						has_older_translation: z.boolean().nullish(),
					})
					.nullish(),
				renderable: z
					.looseObject({
						status: z.boolean().nullish(),
						error: z.string().nullish(),
						message: z.string().nullish(),
					})
					.nullish(),
				uri: z.string().nullish(),
				branch: z
					.looseObject({
						uri: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
			})
			.nullish(),
		storage: z.string().nullish(),
	}),
]);
const customBlocksCreateOutput = z.union([
	z.looseObject({
		data: z
			.looseObject({
				name: z.string().nullish(),
				source: z.string().nullish(),
				type: z.string().nullish(),
				created_at: z.string().nullish(),
				project: z.string().nullish(),
				links: z.looseObject({ project: z.string().nullish() }).nullish(),
				tag: z.string().nullish(),
				updated_at: z.string().nullish(),
				usage: z
					.looseObject({
						page_count: numeric.nullish(),
						project_count: numeric.nullish(),
					})
					.nullish(),
				uri: z.string().nullish(),
				version: z
					.looseObject({
						uri: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
			})
			.nullish(),
		storage: z.string().nullish(),
	}),
	z.looseObject({
		data: z
			.looseObject({
				name: z.string().nullish(),
				source: z.string().nullish(),
				type: z.string().nullish(),
				project: z.string().nullish(),
				links: z.looseObject({ project: z.string().nullish() }).nullish(),
				tag: z.string().nullish(),
				updated_at: z.string().nullish(),
				usage: z
					.looseObject({
						page_count: numeric.nullish(),
						project_count: numeric.nullish(),
					})
					.nullish(),
				processing_status: z
					.looseObject({
						operation: z.string().nullish(),
						source: z.string().nullish(),
						status: z.string().nullish(),
						has_older_translation: z.boolean().nullish(),
					})
					.nullish(),
				renderable: z
					.looseObject({
						status: z.boolean().nullish(),
						error: z.string().nullish(),
						message: z.string().nullish(),
					})
					.nullish(),
				uri: z.string().nullish(),
				branch: z
					.looseObject({
						uri: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
			})
			.nullish(),
		storage: z.string().nullish(),
	}),
]);
const customBlocksUpdateOutput = z.union([
	z.looseObject({
		data: z
			.looseObject({
				name: z.string().nullish(),
				source: z.string().nullish(),
				type: z.string().nullish(),
				created_at: z.string().nullish(),
				project: z.string().nullish(),
				links: z.looseObject({ project: z.string().nullish() }).nullish(),
				tag: z.string().nullish(),
				updated_at: z.string().nullish(),
				usage: z
					.looseObject({
						page_count: numeric.nullish(),
						project_count: numeric.nullish(),
					})
					.nullish(),
				uri: z.string().nullish(),
				version: z
					.looseObject({
						uri: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
			})
			.nullish(),
		storage: z.string().nullish(),
	}),
	z.looseObject({
		data: z
			.looseObject({
				name: z.string().nullish(),
				source: z.string().nullish(),
				type: z.string().nullish(),
				project: z.string().nullish(),
				links: z.looseObject({ project: z.string().nullish() }).nullish(),
				tag: z.string().nullish(),
				updated_at: z.string().nullish(),
				usage: z
					.looseObject({
						page_count: numeric.nullish(),
						project_count: numeric.nullish(),
					})
					.nullish(),
				processing_status: z
					.looseObject({
						operation: z.string().nullish(),
						source: z.string().nullish(),
						status: z.string().nullish(),
						has_older_translation: z.boolean().nullish(),
					})
					.nullish(),
				renderable: z
					.looseObject({
						status: z.boolean().nullish(),
						error: z.string().nullish(),
						message: z.string().nullish(),
					})
					.nullish(),
				uri: z.string().nullish(),
				branch: z
					.looseObject({
						uri: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
			})
			.nullish(),
		storage: z.string().nullish(),
	}),
]);
const customBlocksDeleteOutput = z.null();
const customBlocksListPagesOutput = z.union([
	z.looseObject({
		total: numeric.nullish(),
		page: numeric.nullish(),
		per_page: numeric.nullish(),
		paging: z
			.looseObject({
				next: z.string().nullish(),
				previous: z.string().nullish(),
				first: z.string().nullish(),
				last: z.string().nullish(),
			})
			.nullish(),
		data: z
			.array(
				z.looseObject({
					block_type: z.string().nullish(),
					branch: z.string().nullish(),
					href: z
						.looseObject({
							dash: z.string().nullish(),
							hub: z.string().nullish(),
						})
						.nullish(),
					project: z
						.looseObject({
							subdomain: z.string().nullish(),
							name: z.string().nullish(),
							uri: z.string().nullish(),
						})
						.nullish(),
					section: z.string().nullish(),
					slug: z.string().nullish(),
					title: z.string().nullish(),
					uri: z.string().nullish(),
					updated_at: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			)
			.nullish(),
		storage: z.string().nullish(),
	}),
	z.looseObject({
		total: numeric.nullish(),
		page: numeric.nullish(),
		per_page: numeric.nullish(),
		paging: z
			.looseObject({
				next: z.string().nullish(),
				previous: z.string().nullish(),
				first: z.string().nullish(),
				last: z.string().nullish(),
			})
			.nullish(),
		data: z
			.array(
				z.looseObject({
					block_type: z.string().nullish(),
					branch: z.string().nullish(),
					href: z
						.looseObject({
							dash: z.string().nullish(),
							hub: z.string().nullish(),
						})
						.nullish(),
					project: z
						.looseObject({
							subdomain: z.string().nullish(),
							name: z.string().nullish(),
							uri: z.string().nullish(),
						})
						.nullish(),
					section: z.string().nullish(),
					slug: z.string().nullish(),
					title: z.string().nullish(),
					uri: z.string().nullish(),
					updated_at: z.string().nullish(),
				}),
			)
			.nullish(),
		storage: z.string().nullish(),
	}),
]);
const customBlocksStartScanOutput = z.looseObject({
	data: z
		.looseObject({
			generated_at: z.string().nullish(),
			status: z.string().nullish(),
		})
		.nullish(),
});
const customBlocksGetScanOutput = z.looseObject({
	total: numeric.nullish(),
	page: numeric.nullish(),
	per_page: numeric.nullish(),
	paging: z
		.looseObject({
			next: z.string().nullish(),
			previous: z.string().nullish(),
			first: z.string().nullish(),
			last: z.string().nullish(),
		})
		.nullish(),
	data: z.array(
		z.looseObject({
			block_type: z.string().nullish(),
			branch: z.string().nullish(),
			href: z
				.looseObject({ dash: z.string().nullish(), hub: z.string().nullish() })
				.nullish(),
			project: z
				.looseObject({
					subdomain: z.string().nullish(),
					name: z.string().nullish(),
					uri: z.string().nullish(),
				})
				.nullish(),
			section: z.string().nullish(),
			slug: z.string().nullish(),
			title: z.string().nullish(),
			uri: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	generated_at: z.string().nullish(),
	status: z.string().nullish(),
});
const changelogsListOutput = z.looseObject({
	total: numeric.nullish(),
	page: numeric.nullish(),
	per_page: numeric.nullish(),
	paging: z
		.looseObject({
			next: z.string().nullish(),
			previous: z.string().nullish(),
			first: z.string().nullish(),
			last: z.string().nullish(),
		})
		.nullish(),
	data: z.array(
		z.looseObject({
			allow_crawlers: z.string().nullish(),
			author: z
				.looseObject({ id: reference.nullish(), name: z.string().nullish() })
				.nullish(),
			content: z
				.looseObject({ body: z.string().nullish(), html: z.string().nullish() })
				.nullish(),
			created_at: z.string().nullish(),
			metadata: z
				.looseObject({
					description: z.string().nullish(),
					image: z
						.looseObject({
							uri: z.string().nullish(),
							url: z.string().nullish(),
						})
						.nullish(),
					keywords: z.string().nullish(),
					title: z.string().nullish(),
				})
				.nullish(),
			privacy: z.looseObject({ view: z.string().nullish() }).nullish(),
			slug: z.string().nullish(),
			title: z.string().nullish(),
			i18n: z.looseObject({ lang: z.string().nullish() }).nullish(),
			type: z.string().nullish(),
			href: z.looseObject({ hub: z.string().nullish() }).nullish(),
			links: z.looseObject({ project: z.string().nullish() }).nullish(),
			updated_at: z.string().nullish(),
			uri: z.string().nullish(),
		}),
	),
	custom_blocks: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				source: z.string().nullish(),
				type: z.string().nullish(),
				project: z.string().nullish(),
				links: z.looseObject({ project: z.string().nullish() }).nullish(),
				tag: z.string().nullish(),
				updated_at: z.string().nullish(),
				usage: z
					.looseObject({
						page_count: numeric.nullish(),
						project_count: numeric.nullish(),
					})
					.nullish(),
				processing_status: z
					.looseObject({
						operation: z.string().nullish(),
						source: z.string().nullish(),
						status: z.string().nullish(),
						has_older_translation: z.boolean().nullish(),
					})
					.nullish(),
				renderable: z
					.looseObject({
						status: z.boolean().nullish(),
						error: z.string().nullish(),
						message: z.string().nullish(),
					})
					.nullish(),
				uri: z.string().nullish(),
				branch: z
					.looseObject({
						uri: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
});
const changelogsGetOutput = z.looseObject({
	data: z
		.looseObject({
			allow_crawlers: z.string().nullish(),
			author: z
				.looseObject({ id: reference.nullish(), name: z.string().nullish() })
				.nullish(),
			content: z
				.looseObject({ body: z.string().nullish(), html: z.string().nullish() })
				.nullish(),
			created_at: z.string().nullish(),
			metadata: z
				.looseObject({
					description: z.string().nullish(),
					image: z
						.looseObject({
							uri: z.string().nullish(),
							url: z.string().nullish(),
						})
						.nullish(),
					keywords: z.string().nullish(),
					title: z.string().nullish(),
				})
				.nullish(),
			privacy: z.looseObject({ view: z.string().nullish() }).nullish(),
			slug: z.string().nullish(),
			title: z.string().nullish(),
			i18n: z.looseObject({ lang: z.string().nullish() }).nullish(),
			type: z.string().nullish(),
			href: z.looseObject({ hub: z.string().nullish() }).nullish(),
			links: z.looseObject({ project: z.string().nullish() }).nullish(),
			updated_at: z.string().nullish(),
			uri: z.string().nullish(),
		})
		.nullish(),
});
const changelogsCreateOutput = z.looseObject({
	data: z
		.looseObject({
			allow_crawlers: z.string().nullish(),
			author: z
				.looseObject({ id: reference.nullish(), name: z.string().nullish() })
				.nullish(),
			content: z
				.looseObject({ body: z.string().nullish(), html: z.string().nullish() })
				.nullish(),
			created_at: z.string().nullish(),
			metadata: z
				.looseObject({
					description: z.string().nullish(),
					image: z
						.looseObject({
							uri: z.string().nullish(),
							url: z.string().nullish(),
						})
						.nullish(),
					keywords: z.string().nullish(),
					title: z.string().nullish(),
				})
				.nullish(),
			privacy: z.looseObject({ view: z.string().nullish() }).nullish(),
			slug: z.string().nullish(),
			title: z.string().nullish(),
			i18n: z.looseObject({ lang: z.string().nullish() }).nullish(),
			type: z.string().nullish(),
			href: z.looseObject({ hub: z.string().nullish() }).nullish(),
			links: z.looseObject({ project: z.string().nullish() }).nullish(),
			updated_at: z.string().nullish(),
			uri: z.string().nullish(),
		})
		.nullish(),
});
const changelogsUpdateOutput = z.looseObject({
	data: z
		.looseObject({
			allow_crawlers: z.string().nullish(),
			author: z
				.looseObject({ id: reference.nullish(), name: z.string().nullish() })
				.nullish(),
			content: z
				.looseObject({ body: z.string().nullish(), html: z.string().nullish() })
				.nullish(),
			created_at: z.string().nullish(),
			metadata: z
				.looseObject({
					description: z.string().nullish(),
					image: z
						.looseObject({
							uri: z.string().nullish(),
							url: z.string().nullish(),
						})
						.nullish(),
					keywords: z.string().nullish(),
					title: z.string().nullish(),
				})
				.nullish(),
			privacy: z.looseObject({ view: z.string().nullish() }).nullish(),
			slug: z.string().nullish(),
			title: z.string().nullish(),
			i18n: z.looseObject({ lang: z.string().nullish() }).nullish(),
			type: z.string().nullish(),
			href: z.looseObject({ hub: z.string().nullish() }).nullish(),
			links: z.looseObject({ project: z.string().nullish() }).nullish(),
			updated_at: z.string().nullish(),
			uri: z.string().nullish(),
		})
		.nullish(),
});
const changelogsDeleteOutput = z.null();
const imagesListOutput = z.looseObject({
	total: numeric.nullish(),
	page: numeric.nullish(),
	per_page: numeric.nullish(),
	paging: z
		.looseObject({
			next: z.string().nullish(),
			previous: z.string().nullish(),
			first: z.string().nullish(),
			last: z.string().nullish(),
		})
		.nullish(),
	data: z.array(
		z.looseObject({
			name: z.string().nullish(),
			width: numeric.nullish(),
			height: numeric.nullish(),
			color: z.string().nullish(),
			links: z.looseObject({ original_url: z.string().nullish() }).nullish(),
			uri: z.string().nullish(),
			url: z.string().nullish(),
		}),
	),
});
const imagesGetOutput = z.looseObject({
	data: z
		.looseObject({
			name: z.string().nullish(),
			width: numeric.nullish(),
			height: numeric.nullish(),
			color: z.string().nullish(),
			links: z.looseObject({ original_url: z.string().nullish() }).nullish(),
			uri: z.string().nullish(),
			url: z.string().nullish(),
		})
		.nullish(),
});
const imagesUploadOutput = z.looseObject({
	data: z
		.looseObject({
			name: z.string().nullish(),
			width: numeric.nullish(),
			height: numeric.nullish(),
			color: z.string().nullish(),
			links: z.looseObject({ original_url: z.string().nullish() }).nullish(),
			uri: z.string().nullish(),
			url: z.string().nullish(),
		})
		.nullish(),
});
const fontsUploadOutput = z.looseObject({
	data: z
		.looseObject({
			url: z.string().nullish(),
			filename: z.string().nullish(),
			format: z.string().nullish(),
		})
		.nullish(),
});
const glossaryGetOutput = z.looseObject({
	data: z
		.looseObject({
			terms: z
				.array(
					z.looseObject({
						term: z.string().nullish(),
						definition: z.json().nullish(),
					}),
				)
				.nullish(),
			group_terms: z
				.array(
					z.looseObject({
						term: z.string().nullish(),
						definition: z.json().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const glossaryUpdateOutput = z.looseObject({
	data: z
		.looseObject({
			terms: z
				.array(
					z.looseObject({
						term: z.string().nullish(),
						definition: z.json().nullish(),
					}),
				)
				.nullish(),
			changes: z
				.looseObject({
					added: numeric.nullish(),
					updated: numeric.nullish(),
					removed: numeric.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const glossaryReplaceOutput = z.looseObject({
	data: z
		.looseObject({
			terms: z
				.array(
					z.looseObject({
						term: z.string().nullish(),
						definition: z.json().nullish(),
					}),
				)
				.nullish(),
			changes: z
				.looseObject({
					added: numeric.nullish(),
					updated: numeric.nullish(),
					removed: numeric.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const projectGetOutput = z.looseObject({
	data: projectSettings,
	access: z.string().nullish(),
});
const projectUpdateOutput = z.looseObject({
	data: projectSettings,
	access: z.string().nullish(),
});
const apiKeysListOutput = z.looseObject({
	total: numeric.nullish(),
	page: numeric.nullish(),
	per_page: numeric.nullish(),
	paging: z
		.looseObject({
			next: z.string().nullish(),
			previous: z.string().nullish(),
			first: z.string().nullish(),
			last: z.string().nullish(),
		})
		.nullish(),
	data: z.array(
		z.looseObject({
			token: z.string().nullish(),
			label: z.string().nullish(),
			scopes: z.array(z.string()).nullish(),
			created_by: z
				.union([
					z.looseObject({
						type: z.string().nullish(),
						email: z.string().nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						key_id: reference.nullish(),
						key_suffix: z.string().nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						process: z.string().nullish(),
					}),
				])
				.nullish(),
			last_accessed_on: z.string().nullish(),
			created_at: z.string().nullish(),
			uri: z.string().nullish(),
		}),
	),
});
const apiKeysGetOutput = z.looseObject({
	data: z
		.looseObject({
			token: z.string().nullish(),
			label: z.string().nullish(),
			scopes: z.array(z.string()).nullish(),
			created_by: z
				.union([
					z.looseObject({
						type: z.string().nullish(),
						email: z.string().nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						key_id: reference.nullish(),
						key_suffix: z.string().nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						process: z.string().nullish(),
					}),
				])
				.nullish(),
			last_accessed_on: z.string().nullish(),
			created_at: z.string().nullish(),
			uri: z.string().nullish(),
		})
		.nullish(),
});
const apiKeysRenameOutput = z.looseObject({
	data: z
		.looseObject({
			token: z.string().nullish(),
			label: z.string().nullish(),
			scopes: z.array(z.string()).nullish(),
			created_by: z
				.union([
					z.looseObject({
						type: z.string().nullish(),
						email: z.string().nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						key_id: reference.nullish(),
						key_suffix: z.string().nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						process: z.string().nullish(),
					}),
				])
				.nullish(),
			last_accessed_on: z.string().nullish(),
			created_at: z.string().nullish(),
			uri: z.string().nullish(),
		})
		.nullish(),
});
const apiKeysDeleteOutput = z.null();
const accountListOutboundIpsOutput = z.looseObject({
	data: z.array(z.looseObject({ ip_address: z.string().nullish() })),
});
const discussionsGetOutput = z.looseObject({
	data: z
		.looseObject({
			author: z
				.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					email: z.string().nullish(),
				})
				.nullish(),
			content: z.looseObject({ body: z.string().nullish() }).nullish(),
			is_faq: z.boolean().nullish(),
			solved: z.boolean().nullish(),
			tags: z.array(z.string()).nullish(),
			title: z.string().nullish(),
			views: numeric.nullish(),
			votes: numeric.nullish(),
			created_at: z.string().nullish(),
			id: reference.nullish(),
			links: z.looseObject({ project: z.string().nullish() }).nullish(),
			updated_at: z.string().nullish(),
			uri: z.string().nullish(),
		})
		.nullish(),
});
const searchQueryOutput = z.looseObject({
	total: numeric.nullish(),
	page: numeric.nullish(),
	per_page: numeric.nullish(),
	paging: z
		.looseObject({
			next: z.string().nullish(),
			previous: z.string().nullish(),
			first: z.string().nullish(),
			last: z.string().nullish(),
		})
		.nullish(),
	data: z.array(
		z.looseObject({
			url: z
				.looseObject({
					full: z.string().nullish(),
					relative: z.string().nullish(),
				})
				.nullish(),
			title: z.string().nullish(),
			breadcrumbs: z.array(z.string()).nullish(),
			icon: z.string().nullish(),
			excerpt: z.string().nullish(),
			highlights: z
				.array(
					z.looseObject({
						value: z.string().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			slug: z.string().nullish(),
			section: z.string().nullish(),
			version: z.string().nullish(),
			project: z
				.looseObject({
					subdomain: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			api: z
				.looseObject({
					method: z.string().nullish(),
					action: z.string().nullish(),
				})
				.nullish(),
			link: z
				.looseObject({
					url: z.string().nullish(),
					new_tab: z.boolean().nullish(),
				})
				.nullish(),
			uri: z.string().nullish(),
			oas_matches: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						section: z.string().nullish(),
						status_code: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	section_hit_counts: z.record(z.string(), numeric).nullish(),
});
const searchListSectionsOutput = z.looseObject({
	total: numeric.nullish(),
	data: z.array(
		z.looseObject({
			directory: z.string().nullish(),
			icon: z.string().nullish(),
			kind: z.string().nullish(),
			name: z.string().nullish(),
		}),
	),
});
const searchSuggestPagesOutput = z.looseObject({
	total: numeric.nullish(),
	data: z.array(
		z.looseObject({
			title: z.string().nullish(),
			url: z.looseObject({ relative: z.string().nullish() }).nullish(),
		}),
	),
});
const askAiAskOutput = z.looseObject({
	data: z
		.looseObject({
			answer: z.string().nullish(),
			sources: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						url: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const askAiStartExportOutput = z.looseObject({
	data: z.looseObject({
		id: z.union([z.string().min(1), z.number().int().positive()]),
	}),
});
const askAiGetExportOutput = z
	.looseObject({ data: z.looseObject({ url: z.string() }) })
	.nullable();
const metricsGetTotalPageViewsOutput = z.looseObject({
	total: numeric.nullish(),
});
const metricsGetUniquePageViewsOutput = z.looseObject({
	unique: numeric.nullish(),
});
const metricsGetPageViewChangeOutput = z.looseObject({
	totalDelta: numeric.nullish(),
	uniqueDelta: numeric.nullish(),
});
const metricsListPageViewsOverTimeOutput = z.looseObject({
	users: z
		.record(
			z.string(),
			z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					count: numeric.nullish(),
				}),
			),
		)
		.nullish(),
});
const metricsListTopPagesOutput = z.looseObject({
	topPageviews: z
		.record(
			z.string(),
			z.array(
				z.looseObject({ path: z.string().nullish(), count: numeric.nullish() }),
			),
		)
		.nullish(),
});
const metricsListTopReadersOutput = z.looseObject({
	users: z
		.record(
			z.string(),
			z.array(
				z.looseObject({
					email: z.string().nullish(),
					count: numeric.nullish(),
				}),
			),
		)
		.nullish(),
});
const metricsGetPageReadersOutput = z.looseObject({
	breakdown: z
		.record(
			z.string(),
			z.array(
				z.looseObject({
					email: z.string().nullish(),
					count: numeric.nullish(),
					company: z.string().nullish(),
				}),
			),
		)
		.nullish(),
});
const metricsListSearchesOutput = z.looseObject({
	searches: z
		.array(
			z.looseObject({
				searchTerm: z.string().nullish(),
				link: z.string().nullish(),
				email: z.string().nullish(),
				createdAt: z.string().nullish(),
			}),
		)
		.nullish(),
});
const metricsListTopSearchesOutput = z.looseObject({
	search: z
		.record(
			z.string(),
			z.array(
				z.looseObject({
					searchTerm: numeric.nullish(),
					count: numeric.nullish(),
				}),
			),
		)
		.nullish(),
});
const metricsGetSearchTermOutput = z.looseObject({
	breakdown: z
		.record(
			z.string(),
			z.array(
				z.looseObject({
					email: z.string().nullish(),
					count: numeric.nullish(),
					company: z.string().nullish(),
				}),
			),
		)
		.nullish(),
});
const metricsGetPageQualityOutput = z.array(
	z.looseObject({
		period: z.string().nullish(),
		total: numeric.nullish(),
		positive: numeric.nullish(),
	}),
);
const metricsListBestPagesOutput = z.array(
	z.looseObject({
		path: z.string().nullish(),
		total: numeric.nullish(),
		positive: numeric.nullish(),
		difference: numeric.nullish(),
		average: numeric.nullish(),
	}),
);
const metricsListWorstPagesOutput = z.array(
	z.looseObject({
		path: z.string().nullish(),
		total: numeric.nullish(),
		positive: numeric.nullish(),
		difference: numeric.nullish(),
		average: numeric.nullish(),
	}),
);
const metricsListPageCommentsOutput = z.array(
	z.looseObject({
		email: z.string().nullish(),
		vote: numeric.nullish(),
		comment: z.string().nullish(),
		createdAt: z.string().nullish(),
	}),
);
const metricsGetPageVotesOutput = z.looseObject({
	breakdown: z
		.record(
			z.string(),
			z.array(
				z.looseObject({
					email: z.string().nullish(),
					vote: numeric.nullish(),
					createdAt: z.string().nullish(),
					company: z.string().nullish(),
				}),
			),
		)
		.nullish(),
});
export const readmeEndpointOutputSchemas: {
	'pages.get': typeof pagesGetOutput;
	'pages.create': typeof pagesCreateOutput;
	'pages.update': typeof pagesUpdateOutput;
	'pages.delete': typeof pagesDeleteOutput;
	'pages.listCustomBlocks': typeof pagesListCustomBlocksOutput;
	'categories.list': typeof categoriesListOutput;
	'categories.get': typeof categoriesGetOutput;
	'categories.listPages': typeof categoriesListPagesOutput;
	'categories.create': typeof categoriesCreateOutput;
	'categories.update': typeof categoriesUpdateOutput;
	'categories.delete': typeof categoriesDeleteOutput;
	'branches.list': typeof branchesListOutput;
	'branches.get': typeof branchesGetOutput;
	'branches.create': typeof branchesCreateOutput;
	'branches.update': typeof branchesUpdateOutput;
	'branches.delete': typeof branchesDeleteOutput;
	'branches.deleteVersion': typeof branchesDeleteVersionOutput;
	'apiDefinitions.list': typeof apiDefinitionsListOutput;
	'apiDefinitions.get': typeof apiDefinitionsGetOutput;
	'apiDefinitions.create': typeof apiDefinitionsCreateOutput;
	'apiDefinitions.update': typeof apiDefinitionsUpdateOutput;
	'apiDefinitions.delete': typeof apiDefinitionsDeleteOutput;
	'apiDefinitions.validate': typeof apiDefinitionsValidateOutput;
	'recipes.list': typeof recipesListOutput;
	'recipes.get': typeof recipesGetOutput;
	'recipes.create': typeof recipesCreateOutput;
	'recipes.update': typeof recipesUpdateOutput;
	'recipes.delete': typeof recipesDeleteOutput;
	'customPages.list': typeof customPagesListOutput;
	'customPages.get': typeof customPagesGetOutput;
	'customPages.create': typeof customPagesCreateOutput;
	'customPages.update': typeof customPagesUpdateOutput;
	'customPages.delete': typeof customPagesDeleteOutput;
	'customBlocks.list': typeof customBlocksListOutput;
	'customBlocks.get': typeof customBlocksGetOutput;
	'customBlocks.create': typeof customBlocksCreateOutput;
	'customBlocks.update': typeof customBlocksUpdateOutput;
	'customBlocks.delete': typeof customBlocksDeleteOutput;
	'customBlocks.listPages': typeof customBlocksListPagesOutput;
	'customBlocks.startScan': typeof customBlocksStartScanOutput;
	'customBlocks.getScan': typeof customBlocksGetScanOutput;
	'changelogs.list': typeof changelogsListOutput;
	'changelogs.get': typeof changelogsGetOutput;
	'changelogs.create': typeof changelogsCreateOutput;
	'changelogs.update': typeof changelogsUpdateOutput;
	'changelogs.delete': typeof changelogsDeleteOutput;
	'images.list': typeof imagesListOutput;
	'images.get': typeof imagesGetOutput;
	'images.upload': typeof imagesUploadOutput;
	'fonts.upload': typeof fontsUploadOutput;
	'glossary.get': typeof glossaryGetOutput;
	'glossary.update': typeof glossaryUpdateOutput;
	'glossary.replace': typeof glossaryReplaceOutput;
	'project.get': typeof projectGetOutput;
	'project.update': typeof projectUpdateOutput;
	'apiKeys.list': typeof apiKeysListOutput;
	'apiKeys.get': typeof apiKeysGetOutput;
	'apiKeys.rename': typeof apiKeysRenameOutput;
	'apiKeys.delete': typeof apiKeysDeleteOutput;
	'account.listOutboundIps': typeof accountListOutboundIpsOutput;
	'discussions.get': typeof discussionsGetOutput;
	'search.query': typeof searchQueryOutput;
	'search.listSections': typeof searchListSectionsOutput;
	'search.suggestPages': typeof searchSuggestPagesOutput;
	'askAi.ask': typeof askAiAskOutput;
	'askAi.startExport': typeof askAiStartExportOutput;
	'askAi.getExport': typeof askAiGetExportOutput;
	'metrics.getTotalPageViews': typeof metricsGetTotalPageViewsOutput;
	'metrics.getUniquePageViews': typeof metricsGetUniquePageViewsOutput;
	'metrics.getPageViewChange': typeof metricsGetPageViewChangeOutput;
	'metrics.listPageViewsOverTime': typeof metricsListPageViewsOverTimeOutput;
	'metrics.listTopPages': typeof metricsListTopPagesOutput;
	'metrics.listTopReaders': typeof metricsListTopReadersOutput;
	'metrics.getPageReaders': typeof metricsGetPageReadersOutput;
	'metrics.listSearches': typeof metricsListSearchesOutput;
	'metrics.listTopSearches': typeof metricsListTopSearchesOutput;
	'metrics.getSearchTerm': typeof metricsGetSearchTermOutput;
	'metrics.getPageQuality': typeof metricsGetPageQualityOutput;
	'metrics.listBestPages': typeof metricsListBestPagesOutput;
	'metrics.listWorstPages': typeof metricsListWorstPagesOutput;
	'metrics.listPageComments': typeof metricsListPageCommentsOutput;
	'metrics.getPageVotes': typeof metricsGetPageVotesOutput;
} = {
	'pages.get': pagesGetOutput,
	'pages.create': pagesCreateOutput,
	'pages.update': pagesUpdateOutput,
	'pages.delete': pagesDeleteOutput,
	'pages.listCustomBlocks': pagesListCustomBlocksOutput,
	'categories.list': categoriesListOutput,
	'categories.get': categoriesGetOutput,
	'categories.listPages': categoriesListPagesOutput,
	'categories.create': categoriesCreateOutput,
	'categories.update': categoriesUpdateOutput,
	'categories.delete': categoriesDeleteOutput,
	'branches.list': branchesListOutput,
	'branches.get': branchesGetOutput,
	'branches.create': branchesCreateOutput,
	'branches.update': branchesUpdateOutput,
	'branches.delete': branchesDeleteOutput,
	'branches.deleteVersion': branchesDeleteVersionOutput,
	'apiDefinitions.list': apiDefinitionsListOutput,
	'apiDefinitions.get': apiDefinitionsGetOutput,
	'apiDefinitions.create': apiDefinitionsCreateOutput,
	'apiDefinitions.update': apiDefinitionsUpdateOutput,
	'apiDefinitions.delete': apiDefinitionsDeleteOutput,
	'apiDefinitions.validate': apiDefinitionsValidateOutput,
	'recipes.list': recipesListOutput,
	'recipes.get': recipesGetOutput,
	'recipes.create': recipesCreateOutput,
	'recipes.update': recipesUpdateOutput,
	'recipes.delete': recipesDeleteOutput,
	'customPages.list': customPagesListOutput,
	'customPages.get': customPagesGetOutput,
	'customPages.create': customPagesCreateOutput,
	'customPages.update': customPagesUpdateOutput,
	'customPages.delete': customPagesDeleteOutput,
	'customBlocks.list': customBlocksListOutput,
	'customBlocks.get': customBlocksGetOutput,
	'customBlocks.create': customBlocksCreateOutput,
	'customBlocks.update': customBlocksUpdateOutput,
	'customBlocks.delete': customBlocksDeleteOutput,
	'customBlocks.listPages': customBlocksListPagesOutput,
	'customBlocks.startScan': customBlocksStartScanOutput,
	'customBlocks.getScan': customBlocksGetScanOutput,
	'changelogs.list': changelogsListOutput,
	'changelogs.get': changelogsGetOutput,
	'changelogs.create': changelogsCreateOutput,
	'changelogs.update': changelogsUpdateOutput,
	'changelogs.delete': changelogsDeleteOutput,
	'images.list': imagesListOutput,
	'images.get': imagesGetOutput,
	'images.upload': imagesUploadOutput,
	'fonts.upload': fontsUploadOutput,
	'glossary.get': glossaryGetOutput,
	'glossary.update': glossaryUpdateOutput,
	'glossary.replace': glossaryReplaceOutput,
	'project.get': projectGetOutput,
	'project.update': projectUpdateOutput,
	'apiKeys.list': apiKeysListOutput,
	'apiKeys.get': apiKeysGetOutput,
	'apiKeys.rename': apiKeysRenameOutput,
	'apiKeys.delete': apiKeysDeleteOutput,
	'account.listOutboundIps': accountListOutboundIpsOutput,
	'discussions.get': discussionsGetOutput,
	'search.query': searchQueryOutput,
	'search.listSections': searchListSectionsOutput,
	'search.suggestPages': searchSuggestPagesOutput,
	'askAi.ask': askAiAskOutput,
	'askAi.startExport': askAiStartExportOutput,
	'askAi.getExport': askAiGetExportOutput,
	'metrics.getTotalPageViews': metricsGetTotalPageViewsOutput,
	'metrics.getUniquePageViews': metricsGetUniquePageViewsOutput,
	'metrics.getPageViewChange': metricsGetPageViewChangeOutput,
	'metrics.listPageViewsOverTime': metricsListPageViewsOverTimeOutput,
	'metrics.listTopPages': metricsListTopPagesOutput,
	'metrics.listTopReaders': metricsListTopReadersOutput,
	'metrics.getPageReaders': metricsGetPageReadersOutput,
	'metrics.listSearches': metricsListSearchesOutput,
	'metrics.listTopSearches': metricsListTopSearchesOutput,
	'metrics.getSearchTerm': metricsGetSearchTermOutput,
	'metrics.getPageQuality': metricsGetPageQualityOutput,
	'metrics.listBestPages': metricsListBestPagesOutput,
	'metrics.listWorstPages': metricsListWorstPagesOutput,
	'metrics.listPageComments': metricsListPageCommentsOutput,
	'metrics.getPageVotes': metricsGetPageVotesOutput,
};
