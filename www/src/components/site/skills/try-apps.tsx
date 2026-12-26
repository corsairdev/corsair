'use client';

import type { ReactNode } from 'react';
import { createContext, useContext, useState } from 'react';
import { AppMark } from '../kit/app-mark';
import { Answer, Prompt } from '../kit/kit';
import { Switches } from '../kit/rows';
import { promptText } from './try-prompt';
import './try-apps.css';

type Line = { label: string; value: string };
export type TryApp = {
	id: string;
	name: string;
	// On when the page opens.
	on: boolean;
	// Under the switches, once the reader moves this one.
	moved: string;
	// The sentence this app adds to the prompt.
	ask?: string;
	// What the answer shows in its place while it is off.
	missing?: Line;
};
export type Example = {
	app?: string;
	title: string;
	// The first sentences of the prompt. Each needs all its apps.
	reads?: { text: string; needs: string[] }[];
	prompt: string;
	// The last sentence, after the ones the apps add.
	end?: string;
	note?: string;
	calls: { app: string; call: string; did: string }[];
	// A line needs all its apps. A line without a list is always there.
	rows: (Line & { needs?: string[] })[];
};

const State = createContext<{
	apps: TryApp[];
	on: boolean[];
	moved: boolean;
	flip: (index: number) => void;
}>({ apps: [], on: [], moved: false, flip: () => {} });

// One example of a page, with its apps on switches. It draws nothing itself,
// so the switches can stand under the title and the answer beside them. Its id
// and stop are the ones of the section inside, for the page's tabs.
export function TryApps({
	apps,
	children,
}: {
	apps: TryApp[];
	id: string;
	stop: string;
	children: ReactNode;
}) {
	const [on, setOn] = useState(apps.map((app) => app.on));
	const [moved, setMoved] = useState(false);
	return (
		<State
			value={{
				apps,
				on,
				moved,
				flip(index) {
					setMoved(true);
					setOn(on.map((is, i) => (i === index ? !is : is)));
				},
			}}
		>
			{children}
		</State>
	);
}

export function AppSwitches({ label, hint }: { label: string; hint: string }) {
	const { apps, on, flip } = useContext(State);
	const lines = apps.flatMap((app, i) => (on[i] === app.on ? [] : [app.moved]));
	return (
		<div className="try-apps">
			<strong>{label}</strong>
			<Switches
				label={label}
				options={apps.map(({ id, name }) => ({
					name,
					mark: <AppMark id={id} />,
				}))}
				on={on}
				flip={flip}
			/>
			<p aria-live="polite">{lines.join(' ') || hint}</p>
		</div>
	);
}

export function TryResult({ example }: { example: Example }) {
	const { apps, on, moved } = useContext(State);
	const off = apps.filter((_, i) => !on[i]);
	const has = (id: string) => !off.some((app) => app.id === id);
	return (
		<div className="k-stack" data-moved={moved}>
			<Prompt text={promptText(example, apps, on)} note={example.note} />
			<div id="result">
				<Answer
					app={example.app}
					title={example.title}
					calls={example.calls.filter(({ app }) => has(app))}
					rows={[
						...example.rows.filter(({ needs = [] }) => needs.every(has)),
						...off.flatMap(({ missing }) => (missing ? [missing] : [])),
					].map(({ label, value }) => [label, value] as const)}
				/>
			</div>
		</div>
	);
}
