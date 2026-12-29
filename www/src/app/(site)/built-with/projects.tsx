'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { AppMark } from '@/components/site/kit/app-mark';
import { Choices } from '@/components/site/kit/choices';
import { ShowAll } from '@/components/site/kit/filters';
import { count } from '@/components/site/kit/numbers';

export type Project = {
	id: string;
	name: string;
	category: string;
	line: string;
	author: string;
	url: string;
	// Where its code is, when the project itself is somewhere else.
	code?: string;
	// People can use it now, without running the code.
	live: boolean;
	apps: string[];
	uses: string;
	image: { src: string; width: number; height: number } | null;
};
const first = 9;
function opens(one: Project, code: boolean) {
	if (code || !one.code) return 'Code on GitHub';
	if (one.live) return 'Live app';
	return one.url.startsWith('https://github.com/')
		? 'Article on GitHub'
		: 'Website';
}
// Every project on one shelf. Choose a kind, and what a card opens.
export function Projects({
	projects,
	categories,
}: {
	projects: Project[];
	categories: { slug: string; title: string; blurb: string }[];
}) {
	const [kind, setKind] = useState(0);
	const [code, setCode] = useState(false);
	const [all, setAll] = useState(false);
	useEffect(() => {
		const at = () => {
			const slug = window.location.hash.slice(1);
			const found = categories.findIndex((one) => one.slug === slug);
			if (found >= 0) setKind(found + 1);
		};
		at();
		window.addEventListener('hashchange', at);
		return () => window.removeEventListener('hashchange', at);
	}, [categories]);
	const chosen = categories[kind - 1];
	const matches = projects.filter(
		(one) => !chosen || one.category === chosen.slug,
	);
	const shown = new Set(
		(all ? matches : matches.slice(0, first)).map((one) => one.id),
	);
	return (
		<>
			{categories.map(({ slug }) => (
				<span key={slug} id={slug} />
			))}
			<div className="k-tools bw-tools">
				<Choices
					label="Kind of project"
					options={[
						{ name: 'All' },
						...categories.map((c) => ({ name: c.title })),
					]}
					chosen={kind}
					pick={(i) => {
						setKind(i);
						setAll(false);
					}}
				/>
				<Choices
					label="What a card opens"
					options={[{ name: 'Open the app' }, { name: 'Read the code' }]}
					chosen={Number(code)}
					pick={(i) => setCode(i === 1)}
				/>
			</div>
			<p className="k-found" role="status">
				{count(matches.length, 'project')}. {chosen?.blurb}
			</p>
			<div className="k-cards bw-cards" data-wide="true">
				{projects.map((one) => {
					const wide = one.image && one.image.width / one.image.height > 1.7;
					return (
						<a
							key={one.id}
							href={code ? (one.code ?? one.url) : one.url}
							target="_blank"
							rel="ugc noopener noreferrer"
							hidden={!shown.has(one.id)}
						>
							{one.image && (
								<div className="k-art">
									<Image
										{...one.image}
										alt=""
										sizes="(min-width: 821px) 410px, 100vw"
										data-whole={wide}
									/>
								</div>
							)}
							<div>
								<h3>{one.name}</h3>
								<p>{one.line}</p>
								<small>
									{one.apps.map((id) => (
										<AppMark key={id} id={id} />
									))}
									<span className="sr-only">Uses {one.uses}. </span>
									{[one.author, opens(one, code)].filter(Boolean).join(' · ')}
								</small>
							</div>
						</a>
					);
				})}
			</div>
			<ShowAll total={matches.length} first={first} all={all} show={setAll} />
		</>
	);
}
