'use client';

import type { CSSProperties } from 'react';
import { useState } from 'react';
import { Choices } from '@/components/site/kit/choices';
import { Code } from '@/components/site/kit/code';
import { colors, forms, made, png, svg } from './logo-files';

// Pick a form and what is behind it. You see the right file and download it.
export function LogoPicker() {
	const [form, setForm] = useState(0);
	const [color, setColor] = useState(0);
	const file = forms[form];
	const options = colors.filter((one) => made(file.id, one.id));
	const ground = options[color] ?? options[0];
	const name = file.id + '-' + ground.id;
	const avatar = file.id === 'avatar';
	return (
		<div className="br-picker">
			<div
				className="br-stage"
				data-form={file.id}
				style={{ background: avatar ? undefined : ground.ground }}
			>
				<img
					src={avatar ? png(name) : svg(name)}
					alt={`Corsair ${file.name.toLowerCase()}, ${ground.name.toLowerCase()}`}
				/>
			</div>
			<div>
				<h3>Which form?</h3>
				<Choices
					label="Form"
					options={[...forms]}
					chosen={form}
					pick={setForm}
				/>
				<p>{file.line}</p>
				<h3 id="colorways">What is behind it?</h3>
				<Choices
					label="Background"
					options={options}
					chosen={options.indexOf(ground)}
					pick={setColor}
				/>
				<p>{ground.line}</p>
				<div className="as-actions">
					{!avatar && (
						<a className="as-start" href={svg(name)} download>
							Download SVG
						</a>
					)}
					<a
						className={avatar ? 'as-start' : 'as-copy'}
						href={png(name)}
						download
					>
						Download PNG
					</a>
				</div>
			</div>
		</div>
	);
}

const site = 'https://corsair.dev';
const badges = [
	{
		id: 'built-with',
		name: 'Built with',
		label: 'Built with corsair.dev',
		who: 'For apps, agents and products built on the Corsair SDK or Corsair Cloud.',
		width: 202,
	},
	{
		id: 'works-with',
		name: 'Works with',
		label: 'Works with corsair.dev',
		who: 'For apps in the Corsair catalog, and for agents that connect through Corsair.',
		width: 214,
	},
];
const snippet = ({ id, label }: (typeof badges)[number]) =>
	`<a href="${site}/?utm_source=badge&utm_medium=${id}"><picture><source media="(prefers-color-scheme: dark)" srcset="${site}${svg(`badge-${id}-dark`)}"><img alt="${label}" src="${site}${svg(`badge-${id}-light`)}" height="31"></picture></a>`;
export function BadgePicker() {
	const [chosen, choose] = useState(0);
	const badge = badges[chosen];
	return (
		<div className="k-stack">
			<Choices label="Badge" options={badges} chosen={chosen} pick={choose} />
			<div className="br-pair">
				{(['light', 'dark'] as const).map((theme) => (
					<div
						key={theme}
						className="br-stage"
						style={
							{
								background: theme === 'light' ? '#ffffff' : '#0d1117',
							} as CSSProperties
						}
					>
						<img
							src={svg(`badge-${badge.id}-${theme}`)}
							alt={`${badge.label}, ${theme}`}
							width={badge.width}
							height={31}
						/>
					</div>
				))}
			</div>
			<Code
				file="HTML or Markdown"
				line={badge.who}
				code={snippet(badge)}
				plain
			/>
			<p className="br-files">
				Files:{' '}
				{(['light', 'dark'] as const).flatMap((theme) =>
					(
						[
							['SVG', svg],
							['PNG', png],
						] as const
					).map(([type, path]) => (
						<a
							key={theme + type}
							className="ae-source"
							href={path(`badge-${badge.id}-${theme}`)}
							download
						>
							{theme} {type}
						</a>
					)),
				)}
			</p>
		</div>
	);
}
