import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { escapeJsonLd } from '@/lib/integration-seo';
import { clampMetaDescription } from '@/lib/page-seo';
import { Frame } from './frame';
import { home } from './products';
import './edition.css';

const origin = 'https://corsair.dev';
export function meta(path: string, title: string, body: string): Metadata {
	const description = clampMetaDescription(body);
	return {
		title,
		description,
		robots: { index: false, follow: false },
		alternates: { canonical: path },
		openGraph: { title, description, url: origin + path },
		twitter: { card: 'summary_large_image', title, description },
	};
}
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
				backgroundImage: 'url(/plugin-icons/' + id + '?theme=light&v=4)',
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
					<svg viewBox="0 0 216 206" className="as-draft" aria-hidden="true">
						<path
							strokeDasharray="10 3 2 3"
							d="M108 1V205M0 102H216M34 20V184M182 20V184"
							opacity=".5"
						/>
						<path d="M22 28H194M30 32L38 24M178 32L186 24M22 176H194M30 180L38 172M178 180L186 172" />
						<path
							d="M0 98H36M0 106H36M180 98H216M180 106H216"
							strokeWidth="1.7"
						/>
						<g fill="var(--background)">
							<path
								strokeWidth="1.8"
								d="M62 36H154L174 56V148L154 168H62L42 148V56Z"
							/>
							<path d="M64 41H152L169 58V146L152 163H64L47 146V58ZM35 87H42V117H35ZM174 87H181V117H174Z" />
							<circle cx="108" cy="102" r="54" />
							<circle cx="108" cy="102" r="49" strokeWidth="1.6" />
						</g>
						{Array.from({ length: 48 }, (_, n) => (
							<path
								key={n}
								transform={'rotate(' + n * 7.5 + ' 108 102)'}
								d={n % 3 ? 'M108 50V52' : 'M108 48V53'}
							/>
						))}
						{[59, 157].flatMap((x) =>
							[54, 150].map((y) => (
								<g
									transform={'translate(' + x + ' ' + y + ')'}
									key={x + '-' + y}
								>
									<circle r="3.5" />
									<path d="M-2 -2L2 2" />
								</g>
							)),
						)}
						{i === 0 && <path d="M0 94V110M4 94V110" />}
						{i === ids.length - 1 && <path d="M216 94V110M212 94V110" />}
					</svg>
					<Icon id={id} />
				</div>
			))}
		</div>
	);
}
