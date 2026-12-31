import type { ReactElement, ReactNode } from 'react';
import { Children, Fragment, isValidElement } from 'react';
import { escapeJsonLd } from '@/lib/integration-seo';
import { Jack } from '../drawing/instruments';
import { Folio, slug } from './folio';
import { FAQ, Frame } from './frame';
import { origin } from './metadata';
import type { Opened } from './opening';
import { Icon, Opening } from './opening';
import type { Tab } from './tabs';
import { PageTabs } from './tabs';
import type { Crumb } from './trail';
import { Trail } from './trail';

export { meta } from './metadata';

export type Layout = 'directory' | 'pricing' | 'scene' | 'setup' | 'track';

export function Edition({
	trail,
	beside,
	title,
	lead,
	art,
	icon,
	facts,
	actions,
	children,
	kind = 'WebPage',
	compact = false,
	layout,
	main = false,
	views,
	front,
	kicker,
	extra,
	data,
}: {
	trail: Crumb[];
	beside?: Crumb[];
	children?: ReactNode;
	// The opening becomes the first of several views, instead of a page top.
	views?: (opening: ReactNode) => ReactNode;
	// More of the opening, above the tabs.
	front?: ReactNode;
	kind?: string;
	// How the opening is set, when its art needs its own measures.
	layout?: Layout;
	// A page with its own place in the top bar needs no way back.
	main?: boolean;
	// All of the page's data for search engines, when the page makes its own.
	data?: object;
	extra?: {
		headline?: string;
		documentation?: string;
		dateModified?: string;
		mainEntity?: object;
		datePublished?: string;
		image?: string[];
		author?: object;
	};
} & Opened) {
	const crumbs: Crumb[] = [['Corsair', '/'], ...trail];
	const url = origin + trail[trail.length - 1][1];
	const schema = {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': kind,
				name: kicker ? kicker + ': ' + title : title,
				description: lead,
				url,
				...extra,
			},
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
	const tabs = tabsOf(children);
	const opening = (
		<Opening {...{ title, lead, art, icon, kicker, facts, actions, compact }} />
	);
	return (
		<Frame>
			<div className="ah-edition" data-layout={layout}>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: escapeJsonLd(JSON.stringify(data ?? schema)),
					}}
				/>
				{!main && <Trail crumbs={trail} beside={beside} />}
				{views ? views(opening) : opening}
				{front}
				{tabs.length > 3 && (
					<PageTabs tabs={tabs} name={trail[trail.length - 1][0]} />
				)}
				{children}
			</div>
		</Frame>
	);
}

// A page's tabs are its titled sections, in order. A page with three or fewer
// is short enough to read without them.
export function tabsOf(children: ReactNode): Tab[] {
	return Children.toArray(children).flatMap((child) => {
		if (!isValidElement(child)) return [];
		const { type, props } = child as ReactElement<{
			children?: ReactNode;
			title?: string;
			stop?: string;
			id?: string;
		}>;
		if (type === Fragment || type === 'div') return tabsOf(props.children);
		if (type === FAQ) return [{ id: 'faq', label: 'FAQ' }];
		if ((type === Chapter || type === Folio) && props.title) {
			const name = props.title.replace(/[.?]$/, '');
			return [
				{
					id: props.id ?? slug(props.title),
					label: props.stop ?? name,
				},
			];
		}
		return props.stop && props.id ? [{ id: props.id, label: props.stop }] : [];
	});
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
	stop?: string;
}) {
	return (
		<section className={band ? 'as-band' : 'as-rule'} id={id ?? slug(title)}>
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
