'use client';

import type { ReactNode } from 'react';
import { useState } from 'react';
import { Choices } from '@/components/site/kit/choices';
import { Search, ShowAll, ShowEverything } from '@/components/site/kit/filters';
import { count } from '@/components/site/kit/numbers';

export type Post = {
	slug: string;
	title: string;
	line: string;
	// The date and who wrote it.
	by: string;
	art?: ReactNode;
};
const topics = ['Claude', 'ChatGPT', 'Slack', 'MCP', 'OAuth', 'Gmail'];
const first = 12;
const has = (post: Post, word: string) =>
	(post.title + ' ' + post.line + ' ' + post.by)
		.toLowerCase()
		.includes(word.toLowerCase());

// All posts, newest first. Pick a topic, or search for a word.
export function Posts({ posts }: { posts: Post[] }) {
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
	const shown = new Set(all ? matches : matches.slice(0, first));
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
			<div className="k-cards jn-cards" data-wide="true">
				{posts.map((post) => (
					<a
						key={post.slug}
						href={'/blog/' + post.slug}
						hidden={!shown.has(post)}
					>
						{post.art && <div className="k-art">{post.art}</div>}
						<div>
							<h2>{post.title}</h2>
							<p>{post.line}</p>
							<small>{post.by}</small>
						</div>
					</a>
				))}
			</div>
			<ShowAll total={matches.length} first={first} all={all} show={setAll} />
		</>
	);
}
