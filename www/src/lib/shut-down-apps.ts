import type { IntegrationFaqItem } from '@/lib/integration-page.types';

export type ShutDownApp = {
	/** Without the catalog's "(deprecated)". */
	name: string;
	metaTitle: string;
	metaDescription: string;
	lede: string;
	/** The app its button connects, and what that takes. */
	replacement: { id: string; name: string; note: string };
	/** The blog post that compares every option. */
	compareHref: string;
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
		compareHref: '/blog/twitterapi-io-alternatives',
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
};

export function shutDownApp(id: string): ShutDownApp | null {
	return Object.hasOwn(SHUT_DOWN_APPS, id) ? SHUT_DOWN_APPS[id] : null;
}
