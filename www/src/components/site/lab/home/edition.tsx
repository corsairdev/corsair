import type { ReactNode } from 'react';
import { escapeJsonLd } from '@/lib/integration-seo';
import { Frame } from './frame';
import { Jack } from './instruments';
import { origin } from './metadata';
import { home } from './products';
import './edition.css';

export { meta } from './metadata';

type Trail = [string, string][];
export function Edition({
	trail,
	title,
	lead,
	art,
	actions,
	children,
	kind = 'WebPage',
	extra,
}: {
	trail: Trail;
	title: string;
	lead: string;
	art?: ReactNode;
	actions?: ReactNode;
	children: ReactNode;
	kind?: string;
	extra?: Record<string, unknown>;
}) {
	const crumbs: Trail = [['Corsair', '/'], ...trail];
	const url = origin + trail[trail.length - 1][1];
	const schema = {
		'@context': 'https://schema.org',
		'@graph': [
			{ '@type': kind, name: title, description: lead, url, ...extra },
			{
				'@type': 'BreadcrumbList',
				itemListElement: crumbs.map(([name, path], i) => ({
					'@type': 'ListItem',
					position: i + 1,
					name,
					item: origin + path,
				})),
			},
		],
	};
	return (
		<Frame>
			<div className="ah-edition">
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: escapeJsonLd(JSON.stringify(schema)),
					}}
				/>
				<div className="as-width">
					<nav className="ae-trail" aria-label="Breadcrumb">
						{crumbs.map(([name, path], i) =>
							i === trail.length ? (
								<span key={path} aria-current="page">
									{name}
								</span>
							) : (
								<a key={path} href={path === '/' ? home : home + path}>
									{name}
								</a>
							),
						)}
					</nav>
					<section className={'ae-intro' + (art ? ' ae-art' : '')}>
						<div>
							<h1>{title}</h1>
							<p>{lead}</p>
							{actions && <div className="as-actions">{actions}</div>}
						</div>
						{art}
					</section>
				</div>
				{children}
			</div>
		</Frame>
	);
}

export function Chapter({
	title,
	intro,
	children,
	band = false,
	id,
}: {
	title: string;
	intro?: ReactNode;
	children: ReactNode;
	band?: boolean;
	id?: string;
}) {
	return (
		<section className={band ? 'as-band' : 'as-rule'} id={id}>
			<div className="as-width ae-chapter">
				<div>
					<h2>{title}</h2>
					{intro}
				</div>
				<div>{children}</div>
			</div>
		</section>
	);
}

export function Icon({ id }: { id: string }) {
	return (
		<i
			aria-hidden="true"
			className="ae-icon"
			style={{
				backgroundImage: 'url(/lab/home/marks/' + id + ')',
			}}
		/>
	);
}

// A measured connector in elevation. Each jack holds the actual app mark.
export function Coupler({ ids }: { ids: string[] }) {
	return (
		<div className="ae-coupler" aria-hidden="true">
			{ids.map((id, i) => (
				<div key={id}>
					<Jack left={i === 0} right={i === ids.length - 1} />
					<Icon id={id} />
				</div>
			))}
		</div>
	);
}
