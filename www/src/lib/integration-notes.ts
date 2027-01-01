/**
 * What an app's API can't do, or costs, that a visitor would otherwise find out
 * after connecting. Shown under the page title. Add one when people connect an
 * app and then stop: on 16-17 Dec 2026 everyone who connected Dribbble from its
 * page did nothing with it, and Kling visitors expected their app subscription
 * to pay for generations.
 */
const NOTES: Record<string, string> = {
	kling:
		"Kling's API is billed separately from a klingai.com subscription: you need a developer account on Kling's API platform with prepaid API credit, and app credits don't carry over.",
	dribbble:
		"Dribbble's API covers your own account: post, edit and organize your shots and projects. It can't show stats, likes, followers, trends or other designers' work.",
	fal: 'Without a fal account you get more than 40 models, such as Nano Banana 3, GPT Image 2.6, Kling 4, Veo 3.1 and Lyria 4. Any other fal model needs your own fal API key.',
	fitbit:
		'One-click sign-in reads your activity, sleep and health metrics. The operations that log or change data need your own Google OAuth app.',
	lookerstudio:
		"Looker Studio's API manages reports and data sources and who can open them. It can't read the numbers inside a report: connect the data source itself (Sheets, BigQuery, Analytics) for that.",
};

export function integrationNote(id: string): string | null {
	return NOTES[id] ?? null;
}
