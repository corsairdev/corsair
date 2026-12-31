import type { IntegrationFaqItem } from '@/lib/integration-page.types';

export type ShutDownApp = {
	/** Without the catalog's "(deprecated)". */
	name: string;
	metaTitle: string;
	metaDescription: string;
	lede: string;
	/** The app its button connects, and what that takes. */
	replacement: { id: string; name: string; note: string };
	/** The page behind the second button, such as our comparison of the options. */
	more: { href: string; label: string };
	options: { name: string; href: string; text: string }[];
	faqs: IntegrationFaqItem[];
};

/**
 * Apps whose vendor closed the service. Nobody can connect them, so their page
 * says what happened and what to use instead of offering setup steps. The page
 * stays up because people still search for the name.
 */
const SHUT_DOWN_APPS: Readonly<Record<string, ShutDownApp>> = {
	twitterapiio: {
		name: 'TwitterAPI.io',
		metaTitle: 'TwitterAPI.io Shut Down: What to Use Instead',
		metaDescription:
			'TwitterAPI.io switched off its API on 19 December 2026. Use Corsair X to read X in Claude or ChatGPT, TwittrAPI for code, or the X app to post.',
		lede: "TwitterAPI.io switched off its API on 19 December 2026. Every call now fails, so you can't connect it any more.",
		replacement: {
			id: 'corsairx',
			name: 'Corsair X',
			note: "Corsair X reads X in Claude, ChatGPT and other AI clients. It needs no X account and no API key: it runs on Corsair's account and uses Corsair credits.",
		},
		more: {
			href: '/blog/twitterapi-io-alternatives',
			label: 'Compare the alternatives',
		},
		options: [
			{
				name: 'TwittrAPI',
				href: '/integrations/twittrapi',
				text: 'For code that called TwitterAPI.io. It accepts most of the old paths, and you need your own TwittrAPI key.',
			},
			{
				name: 'X (Twitter)',
				href: '/integrations/twitter',
				text: 'For posting. It uses the official X API. You need your own X developer app, and X bills it for each call.',
			},
			{
				name: 'Which operation replaces which',
				href: 'https://docs.corsair.dev/plugins/twitterapiio/overview',
				text: 'If you used TwitterAPI.io through Corsair, this table names the new operation for each old one.',
			},
		],
		faqs: [
			{
				id: 'coming-back',
				question: 'Is TwitterAPI.io coming back?',
				answer:
					'No. The operator calls the shutdown permanent and has closed new sign-ups and top-ups.',
			},
			{
				id: 'refund',
				question: 'How do I get my TwitterAPI.io refund?',
				answer:
					'Type twitterapi.io into your browser and sign in there to see your balance and refund status. The operator expects to start refunds within 7 to 14 business days of the shutdown.',
			},
			{
				id: 'x-login',
				question: 'I gave TwitterAPI.io my X login. What should I do?',
				answer:
					"Change your X password and log out of every session you don't recognize. Then turn two-factor authentication off and straight back on, so X gives you a new secret. Check that it shows as on before you leave the settings.",
			},
		],
	},
	promptlayer: {
		name: 'PromptLayer',
		metaTitle: 'PromptLayer Shut Down: What to Use Instead',
		metaDescription:
			"PromptLayer closed after an attacker stole customers' AI keys. Revoke every key you stored there, ask for your data, and see what to use instead.",
		lede: "Revoke every AI key you ever stored in PromptLayer, with each provider. An attacker stole customers' keys on 18 and 19 December 2026.",
		replacement: {
			id: 'langfuse',
			name: 'Langfuse',
			note: "PromptLayer went offline on 20 December and is closing for good, so you can't connect it any more. Langfuse also keeps prompts, traces, scores and datasets. You need your own Langfuse account and its public and secret keys.",
		},
		more: {
			href: 'https://www.promptlayer.com/',
			label: "Read PromptLayer's notice",
		},
		options: [
			{
				name: 'LangSmith',
				href: '/integrations/langsmith',
				text: 'For tracing projects, runs, evaluation datasets and feedback. You need your own API key.',
			},
			{
				name: 'Braintrust',
				href: '/integrations/braintrust',
				text: 'For datasets, experiments and evaluation summaries. You need your own API key.',
			},
			{
				name: 'Opik',
				href: '/integrations/opik',
				text: 'For traces, datasets and experiments in Opik Cloud. You need your own API key and workspace name.',
			},
			{
				name: 'Closest Langfuse operations',
				href: 'https://docs.corsair.dev/plugins/promptlayer/overview',
				text: 'If you used PromptLayer through Corsair, this table shows what Langfuse has for each group of operations, and what it does not have.',
			},
		],
		faqs: [
			{
				id: 'which-keys',
				question: 'Which keys must I revoke?',
				answer:
					'Every key you ever stored in PromptLayer. PromptLayer confirmed that OpenAI and Anthropic keys were decrypted, and it treats all stored provider keys as compromised. Put new keys in your apps, then check your usage and billing with each provider.',
			},
			{
				id: 'data-export',
				question: 'Can I still get my PromptLayer data?',
				answer:
					'You can ask for it. The notice on promptlayer.com links to a request form: choose "Export only" for a copy of your data. If you already sent a request, you don\'t need to send another.',
			},
			{
				id: 'coming-back',
				question: 'Is PromptLayer coming back?',
				answer:
					'No. PromptLayer says its dashboard and API will remain offline permanently.',
			},
		],
	},
};

export function shutDownApp(id: string): ShutDownApp | null {
	return Object.hasOwn(SHUT_DOWN_APPS, id) ? SHUT_DOWN_APPS[id] : null;
}
