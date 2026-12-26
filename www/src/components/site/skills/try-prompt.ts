import type { Example, TryApp } from './try-apps';

/** The prompt for the apps that are on: it never asks for one that is off. */
export function promptText(example: Example, apps: TryApp[], on: boolean[]) {
	const has = (id: string) => on[apps.findIndex((app) => app.id === id)];
	return [
		...(example.reads ?? [])
			.filter(({ needs }) => needs.every(has))
			.map(({ text }) => text),
		example.prompt,
		...apps.map((app, i) => on[i] && app.ask),
		example.end,
	]
		.filter(Boolean)
		.join(' ');
}
