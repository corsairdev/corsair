'use client';

import type { ReactNode } from 'react';
import { useEffect, useId, useRef, useState } from 'react';
import { StoryRow } from '../../home/story';
import { Choices } from '../../kit/choices';
import type { Lit } from '../../kit/code';
import { Code } from '../../kit/code';
import type { Outcome } from '../../kit/kit';
import { Steps } from '../../kit/kit';
import { calm } from '../../kit/motion';

export type Source = {
	// Its name in the row of files.
	name: string;
	file: string;
	line: ReactNode;
	code: string;
	plain?: boolean;
};
export type Step = {
	title: string;
	body: ReactNode;
	// The file this step uses, by its place in the list.
	file?: number;
	is?: Outcome;
};

const behavior = () => (calm() ? 'auto' : 'smooth');
// On a phone the panel is under the steps. Bring it into view only then, so
// the page doesn't move under a mouse.
function show(panel: HTMLElement | null) {
	if (!panel) return;
	const { top, bottom } = panel.getBoundingClientRect();
	if (top > window.innerHeight * 0.7 || bottom < 200)
		panel.scrollIntoView({ block: 'start', behavior: behavior() });
}

// What to do on the left, the files to do it with on the right. A step opens
// its file, and the row above the panel does the same.
export function StepFiles({
	steps,
	files,
	children,
}: {
	steps: Step[];
	files: Source[];
	// Under the panel, such as the output of a run.
	children?: ReactNode;
}) {
	const [at, setAt] = useState(0);
	const panel = useRef<HTMLDivElement>(null);
	return (
		<div className="cg">
			<Steps
				steps={steps.map(({ title, body, file, is }) => ({
					title,
					is,
					body: (
						<>
							<p>{body}</p>
							{file !== undefined && (
								<button
									type="button"
									className="cg-file"
									aria-pressed={at === file}
									onClick={() => {
										setAt(file);
										show(panel.current);
									}}
								>
									{files[file].name}
								</button>
							)}
						</>
					),
				}))}
			/>
			<div className="cg-panel" ref={panel}>
				{files.length > 1 && (
					<Choices label="Files" options={files} chosen={at} pick={setAt} />
				)}
				{files.map(({ name, ...file }, i) => (
					<div key={name} hidden={at !== i}>
						<Code {...file} tall />
					</div>
				))}
				{children}
			</div>
		</div>
	);
}

export type Part = {
	title: string;
	body: string;
	// A 24 px line drawing.
	icon: string;
	lit: Lit;
};

// A long file and the few places in it that matter. Each place opens like the
// steps on the homepage, and the code moves to its lines. Every file is in the
// page, so a reader without scripts and a search engine get all of them.
export function Tour({ files }: { files: (Source & { parts: Part[] })[] }) {
	const base = useId();
	const [at, setAt] = useState(0);
	const [open, setOpen] = useState(0);
	const panel = useRef<HTMLDivElement>(null);
	const moved = useRef(false);
	useEffect(() => {
		const box = panel.current?.querySelector<HTMLElement>(
			':scope > div:not([hidden]) pre',
		);
		const lit = box?.querySelector<HTMLElement>('.code-lit');
		if (!moved.current || !box || !lit) return;
		box.scrollTo({ top: lit.offsetTop - 44, behavior: behavior() });
	}, [at, open]);
	return (
		<div className="cg cg-tour">
			<div>
				{files.map(({ name, parts }, f) => (
					<div key={name} className="story-details" hidden={at !== f}>
						{parts.map(({ title, body, icon }, i) => (
							<StoryRow
								key={title}
								title={title}
								icon={icon}
								body={<p>{body}</p>}
								id={base + f + i}
								open={open === i}
								onOpen={() => {
									moved.current = true;
									setOpen(i);
									show(panel.current);
								}}
							/>
						))}
					</div>
				))}
			</div>
			<div className="cg-panel" ref={panel}>
				{files.length > 1 && (
					<Choices
						label="Files"
						options={files}
						chosen={at}
						pick={(i) => {
							moved.current = true;
							setAt(i);
							setOpen(0);
						}}
					/>
				)}
				{files.map(({ name, parts, ...file }, f) => (
					<div key={name} hidden={at !== f}>
						<Code {...file} lit={parts[at === f ? open : 0].lit} tall />
					</div>
				))}
			</div>
		</div>
	);
}
