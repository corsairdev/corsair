'use client';

import { useState } from 'react';
import {
	HANDLE_MAX_LENGTH,
	handleProblem,
	tidyTyped,
} from '@/lib/claim-handle';
import { CLAIM_HREF } from '@/lib/site-links';
import { AppMark } from '../home/app-mark';
import { apps } from '../home/catalog.json';
import { repeat } from '../home/drawings/line';
import { Connect } from '../home/header';
import { Insignia } from '../home/marks';
import { home } from '../home/products';
import { unavailable } from '../home/task';

export function Address() {
	const [name, setName] = useState('');
	const [error, setError] = useState('');
	return (
		<form
			className="ra-link"
			action={CLAIM_HREF}
			onSubmit={(e) => {
				const problem = name && handleProblem(name);
				if (problem) {
					e.preventDefault();
					setError(
						problem === 'reserved'
							? 'That name is reserved. Try another.'
							: 'Use letters, numbers and hyphens between them.',
					);
				}
			}}
		>
			<span id="handle-label">Your MCP link</span>
			<div className="ra-input">
				<label>
					<input
						aria-labelledby="handle-label"
						name="handle"
						id="handle"
						value={name}
						maxLength={HANDLE_MAX_LENGTH}
						spellCheck={false}
						autoCapitalize="none"
						aria-describedby="name-error"
						placeholder="yourname"
						style={{ width: Math.max(name.length, 8) + 'ch' }}
						onChange={(e) => {
							setError('');
							setName(tidyTyped(e.target.value));
						}}
					/>
					<span>.lug.dev/work</span>
				</label>
				<button className="as-start" type="submit">
					Start free
				</button>
			</div>
			<span id="name-error" role="alert">
				{error}
			</span>
			<div className="as-actions">
				<Connect />
			</div>
		</form>
	);
}

export function Clients() {
	return (
		<div className="ra-warm" id="clients">
			<div className="as-width" data-lead="">
				<span className="as-sign">Works with</span>
				{['Claude', 'ChatGPT', 'Cursor', 'Codex', 'VS Code', 'Raycast'].map(
					(name, i) => (
						<span key={name}>
							{i < 3 && (
								<i
									style={{
										maskImage:
											'url(/clients/' +
											['claude', 'chatgpt', 'cursor-light'][i] +
											'.svg)',
									}}
								/>
							)}
							{name}
						</span>
					),
				)}
				<a className="as-link" href={home + '/connect'}>
					30+ agents
				</a>
			</div>
		</div>
	);
}

// B's arcade, with a solid spandrel and a deeper crown.
function Arch() {
	return (
		<svg className="as-draft" viewBox="0 0 200 215" aria-hidden="true">
			<path d="M0 6H200M0 10H200M0 14H200M0 130H32M168 130H200M0 125H32M168 125H200M0 117H32M168 117H200M0 135H27M173 135H200" />
			<path
				d="M0 18H200V116H190A90 90 0 0 0 10 116H0ZM0 120H32V124H0ZM168 120H200V124H168ZM0 138H22V201H0ZM178 138H200V201H178ZM0 204H30V210H0ZM170 204H200V210H170Z"
				fill="currentColor"
			/>
			<path
				d="M13 117A87 87 0 0 1 187 117M17 117A83 83 0 0 1 183 117M28 117A72 72 0 0 1 172 117M32 117A68 68 0 0 1 168 117M0 198H26V138M174 138V198H200"
				strokeWidth="1.75"
			/>
			<path
				d={repeat(25, (i) => {
					const a = (Math.PI * i) / 24;
					const point = (r: number) => [
						100 + Math.cos(a) * r,
						117 - Math.sin(a) * r,
					];
					return 'M' + point(83) + 'L' + point(72);
				})}
			/>
			<path
				d="M0 2V215M200 2V215M100 0V58M100 147V215M0 90H60M140 90H200"
				strokeDasharray="8 3 1 3"
				opacity=".55"
			/>
			<path
				d="M5 143V196M10 143V196M16 143V196M195 143V196M190 143V196M184 143V196M3 22H63Q20 38 3 84ZM197 22H137Q180 38 197 84Z"
				stroke="var(--background)"
				strokeWidth="1.25"
			/>
		</svg>
	);
}

const icons = ['github', 'gmail', 'slack', 'linear', 'stripe', 'notion'];
const featured = icons.flatMap((id) => apps.find((a) => a.id === id) ?? []);
const normalize = (s: string) => s.toLowerCase().replace(/[\s._-]/g, '');

export function Arcade() {
	const [query, setQuery] = useState('');
	const term = normalize(query);
	const matches = term
		? apps
				.filter((a) => a.id.includes(term) || normalize(a.name).includes(term))
				.sort(
					(a, b) =>
						Number(b.id === term) - Number(a.id === term) ||
						Number(b.id.startsWith(term)) - Number(a.id.startsWith(term)),
				)
		: featured;
	return (
		<section id="apps">
			<div className="as-width">
				<div className="ra-head">
					<div>
						<h2>Find your apps.</h2>
						<p>Check how many operations each app supports.</p>
					</div>
					<div className="ra-search">
						<svg
							width="22"
							height="22"
							viewBox="0 0 22 22"
							stroke="currentColor"
							fill="none"
							strokeWidth="1.8"
							aria-hidden="true"
						>
							<circle cx="9" cy="9" r="7" />
							<path d="m14 14 6 6" />
						</svg>
						<input
							type="search"
							placeholder="Search the app catalog"
							aria-label="Search the app catalog"
							value={query}
							onChange={(e) => setQuery(e.target.value)}
						/>
						<span role="status">
							{term
								? matches.length
									? 'Showing ' +
										Math.min(6, matches.length) +
										' of ' +
										matches.length
									: 'No matching apps. Try another name.'
								: ''}
						</span>
					</div>
				</div>
				<div className="ra-arcade" data-lead="">
					{matches.slice(0, 6).map(({ id, name, count }) => (
						<a key={id} href={home + '/integrations/' + id}>
							<div>
								<Arch />
								{icons.includes(id) ? (
									<Insignia app={id} />
								) : (
									<AppMark id={id} />
								)}
							</div>
							<h3>{name}</h3>
							<span>
								<b>{count.toLocaleString('en-US')}</b>{' '}
								{count === 1 ? 'operation' : 'operations'}
							</span>

							{unavailable.has(id) && <small>SDK only</small>}
						</a>
					))}
				</div>
				<a className="as-link" href={home + '/integrations'}>
					Browse all integrations
				</a>
			</div>
		</section>
	);
}
