import { comparisons } from '@/components/site/compare/comparison-choices';
import { Cards } from '@/components/site/kit/kit';
import { Chapter, Edition, meta } from '@/components/site/shell/edition';
import { itemList } from '@/components/site/shell/metadata';
import {
	CHECKED_LABEL,
	COMPARISONS,
	compareLogo,
	comparisonBySlug,
	vsName,
} from '@/content/compare/gateway';
import { plans } from '@/lib/plans';
import { OurMark } from './our-mark';
import type { Matter } from './weigh';
import { Pick } from './weigh';
import './compare.css';

export const metadata = meta(
	'/compare',
	'Corsair comparisons for MCP and SDK integrations',
	'Connecting your own accounts? Start with MCP gateways. Adding integrations for customers? Compare the developer SDKs.',
);

const nameOf = (slug: string) => {
	const match = comparisonBySlug(slug);
	return match ? vsName(match) : 'Nango';
};
const checkedOn = (slug: string) =>
	comparisons[slug].checked ??
	comparisonBySlug(slug)?.checked?.label ??
	(slug === 'nango' ? '15 December 2026' : CHECKED_LABEL);
function card(slug: string, sdk = false) {
	const { pickThem, pickUs } = comparisons[slug];
	const name = nameOf(slug);
	return {
		href: '/compare/' + slug + (sdk ? '#sdk' : ''),
		title: 'Corsair vs ' + name + (sdk ? ' SDK' : ''),
		line: (
			<>
				<span className="cmp-line">
					<b>Pick {name}:</b> {pickThem}
				</span>
				<span className="cmp-line">
					<b>Pick Corsair:</b> {pickUs}
				</span>
			</>
		),
		note: 'Checked ' + checkedOn(slug),
		art: (
			<div className="cmp-pair">
				<OurMark />
				vs
				<img src={compareLogo(slug)} alt="" />
			</div>
		),
	};
}
const groups = [
	{
		id: 'one-url',
		stop: 'Gateways',
		title: 'MCP gateways.',
		line: 'One address that connects your own agent to many apps.',
	},
	{
		id: 'paid-data',
		stop: 'Paid data',
		title: 'Paid tools.',
		line: 'Search, contacts and other data that you pay for by the call.',
	},
	{
		id: 'memory',
		stop: 'Team memory',
		title: 'Team knowledge.',
		line: 'A place where every agent on a team finds what was decided.',
	},
];
const to = (slug: string) => ({
	logo: compareLogo(slug),
	href: '/compare/' + slug,
	label: 'Corsair vs ' + nameOf(slug),
});
const matters: Matter[] = [
	{
		...to('composio'),
		name: 'Approve single calls',
		pick: 'Corsair',
		why: 'You can approve one call at a time on every plan, also on Free.',
		them: false,
	},
	{
		...to('composio'),
		name: 'SOC 2 today',
		pick: 'Composio',
		why: 'It has SOC 2 Type II and ISO 27001. Corsair has no certificate today.',
		them: true,
	},
	{
		...to('zapier-mcp'),
		name: 'The most apps',
		pick: 'Zapier MCP',
		why: 'It has 10,000+ apps. Corsair has 1,700+.',
		them: true,
	},
	{
		...to('nango'),
		name: 'My own database',
		pick: 'Corsair',
		why: 'Its SDK keeps your users’ tokens in your own database.',
		them: false,
	},
	{
		...to('monid'),
		name: 'Only paid data',
		pick: 'Monid',
		why: 'It sells more than 4,500 tools by the call. It doesn’t connect your own apps.',
		them: true,
	},
	{
		...to('gbrain'),
		name: 'A free plan',
		pick: 'Corsair',
		why:
			'Its free plan has ' +
			plans.free.connections +
			' accounts. GBrain starts at $19 a month after a trial.',
		them: false,
	},
];

export default function Page() {
	return (
		<Edition
			art={<Pick matters={matters} />}
			title="How Corsair compares."
			lead="Side by side with the products people weigh us against. Each page links its sources and says when the other one is the better pick."
			trail={[['Compare', '/compare']]}
			kind="CollectionPage"
			extra={{
				mainEntity: itemList(
					[...COMPARISONS.map((one) => one.slug), 'nango'].map((slug) => ({
						name: 'Corsair vs ' + nameOf(slug),
						path: '/compare/' + slug,
					})),
				),
			}}
		>
			{groups.map(({ id, stop, title, line }, i) => (
				<Chapter
					key={id}
					id={id}
					stop={stop}
					title={title}
					band={i % 2 === 0}
					intro={<p>{line}</p>}
				>
					<Cards
						cards={COMPARISONS.filter((one) => one.group === id).map((one) =>
							card(one.slug),
						)}
					/>
				</Chapter>
			))}
			<Chapter
				id="sdk"
				stop="SDKs"
				title="Developer SDKs."
				intro={
					<>
						<p>Code that connects your customers’ accounts to your product.</p>
						<a className="as-link" href="/developers">
							See the Corsair SDK
						</a>
					</>
				}
			>
				<Cards cards={[card('composio', true), card('nango', true)]} />
			</Chapter>
		</Edition>
	);
}
