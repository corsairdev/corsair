'use client';

import { useState } from 'react';
import { Choices } from '@/components/site/kit/choices';
import { Search, ShowAll, ShowEverything } from '@/components/site/kit/filters';
import { count } from '@/components/site/kit/numbers';

export type Post = {
	slug: string;
	title: string;
	line: string;
	// Year, month and day, as in 2026-12-28.
	date: string;
};
const topics = ['Claude', 'ChatGPT', 'Slack', 'MCP', 'OAuth', 'Gmail'];
const first = 12;
const has = ({ title, line, date }: Post, word: string) =>
	(title + ' ' + line + ' ' + monthOf(date))
		.toLowerCase()
		.includes(word.toLowerCase());

const say = (date: string, how: Intl.DateTimeFormatOptions) =>
	new Intl.DateTimeFormat('en-US', { ...how, timeZone: 'UTC' }).format(
		new Date(date),
	);
const monthOf = (date: string) => say(date, { month: 'long', year: 'numeric' });

// All posts by month, newest first. Pick a topic, or search for a word.
export function Posts({ posts, front = 0 }: { posts: Post[]; front?: number }) {
	const [topic, setTopic] = useState(0);
	const [query, setQuery] = useState('');
	const [all, setAll] = useState(false);
	const names = [
		'All',
		...topics.filter((word) => posts.filter((post) => has(post, word)).length),
	];
	const words = query.trim().split(/\s+/);
	const matches = posts.filter(
		(post) =>
			(!topic || has(post, names[topic])) &&
			words.every((word) => has(post, word)),
	);
	// The newest are above this list already, until you look for something.
	const skip = topic || query.trim() ? 0 : front;
	const shown = new Set(all ? matches : matches.slice(skip, skip + first));
	const months = new Map<string, Post[]>();
	for (const post of posts) {
		const month = monthOf(post.date);
		months.set(month, [...(months.get(month) ?? []), post]);
	}
	return (
		<>
			<div className="k-tools">
				<Choices
					label="Topic"
					options={names.map((name) => ({ name }))}
					chosen={topic}
					pick={setTopic}
				/>
				<Search
					label="Search articles"
					placeholder="Slack, tokens or approvals"
					query={query}
					search={setQuery}
				/>
			</div>
			<p className="k-found" role="status">
				{matches.length
					? count(matches.length, 'article')
					: 'No article matches. Try the name of an app, or a shorter word.'}
			</p>
			{!matches.length && (
				<ShowEverything
					show={() => {
						setTopic(0);
						setQuery('');
					}}
				/>
			)}
			<div className="jn-months">
				{[...months].map(([month, list]) => (
					<section key={month} hidden={!list.some((post) => shown.has(post))}>
						<h3>{month}</h3>
						<ul>
							{list.map((post) => (
								<li key={post.slug} hidden={!shown.has(post)}>
									<a href={'/blog/' + post.slug}>
										<time dateTime={post.date}>
											{say(post.date, { month: 'short', day: 'numeric' })}
										</time>
										<h4>{post.title}</h4>
										<p>{post.line}</p>
									</a>
								</li>
							))}
						</ul>
					</section>
				))}
			</div>
			<ShowAll total={matches.length} first={first} all={all} show={setAll} />
		</>
	);
}
