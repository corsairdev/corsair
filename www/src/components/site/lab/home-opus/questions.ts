import type { Questions } from '../home/faq';

export const questions: Questions = {
	Setup: [
		[
			'Is there anything to install?',
			'No. Add one URL to the agent you already use and sign in. Claude, ChatGPT, Cursor, Codex and 25+ others have setup steps.',
		],
		[
			'Does every app have one-click sign-in?',
			'No. Many ask for an API key or your own OAuth app. The connect page tells you which before you start.',
		],
		[
			'Can several agents use the same apps?',
			'Yes. Each agent signs in to the same link and is listed separately, so you can sign one out without touching the others.',
		],
	],
	Access: [
		[
			'What can an agent do by default?',
			'New links start Open, so calls run without asking. Change the link to Cautious, Strict or Read at any time.',
		],
		[
			'What does one approval cover?',
			'One call, once. You see the action and its arguments before you approve or deny it.',
		],
		[
			'How long does Corsair hold a file?',
			'A copy of a file read from an app is held for an hour after it was last used, and a day at most. Your agent can keep one until you delete it.',
		],
	],
	Cost: [
		[
			'What uses credits?',
			'Paid APIs you call through Corsair’s provider keys, such as scraping and people search. Apps you sign in to with your own account don’t.',
		],
		[
			'Do I need credits to start?',
			'No. Connect your own apps and start free.',
		],
	],
};
