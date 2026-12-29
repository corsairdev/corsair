import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { counts } from '@/components/site/catalog/counts';
import type { CompareRow } from '@/components/site/compare/comparison-choices';
import {
	comparisons,
	ourFree,
	ourPaid,
} from '@/components/site/compare/comparison-choices';
import { Prompt, Steps } from '@/components/site/kit/kit';
import { Chapter, Edition, meta } from '@/components/site/shell/edition';
import { Folio } from '@/components/site/shell/folio';
import { FAQ } from '@/components/site/shell/frame';
import {
	CHECKED_LABEL,
	COMPARISONS,
	compareLogo,
	comparisonBySlug,
	vsName,
} from '@/content/compare/gateway';
import nango from '@/content/compare/nango.json';
import { CLAIM_HREF } from '@/lib/site-links';
import { Weigh } from '../weigh';
import '../compare.css';

// Corsair's side of each row, the same on every page.
const paid = ourPaid + ' Enterprise by agreement.';
const apps = counts.apps + ' apps, and up to 5 accounts for each.';
const rules =
	'Read, Cautious, Strict or Open, for a link or for one account. You can approve single calls.';
const ours: Record<string, string> = {
	'Your apps': apps,
	'Your own apps': apps,
	'Free plan': ourFree,
	'Paid plans': paid,
	Price: 'Free: ' + ourFree + '. ' + paid,
	'Paid tools per call':
		'APIs that run on Corsair’s account, paid from your balance. Each has its own price.',
	'How calls are billed':
		'Calls to your own apps are unlimited on every plan. Only paid APIs use credits.',
	'How an agent connects':
		'One address. The agent signs in, or sends a key. It gets a short, fixed list of tools.',
	'Approvals and controls': rules,
	Controls: rules + ' Your agent can read a price before it pays.',
	Hosting: 'Corsair hosts it. You run nothing.',
	'Open source':
		'The Corsair SDK is open source under Apache 2.0. Corsair runs the hosted service.',
};
const nangoSources = [
	{
		label: 'Nango overview',
		url: 'https://nango.dev/docs/getting-started/intro-to-nango',
	},
	{
		label: 'Nango syncs',
		url: 'https://nango.dev/docs/guides/syncs/overview',
	},
	{
		label: 'Corsair GitHub issue handling',
		url: 'https://github.com/corsairdev/corsair/blob/main/packages/github/endpoints/issues.ts',
	},
];

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
	return [...COMPARISONS.map((c) => ({ slug: c.slug })), { slug: 'nango' }];
}
function content(slug: string) {
	const match = comparisonBySlug(slug);
	if (!match && slug !== 'nango') notFound();
	const name = match ? vsName(match) : nango.hero.competitor;
	return { match, name, path: '/compare/' + slug, facts: comparisons[slug] };
}
export async function generateMetadata({ params }: Props) {
	const { path, match } = content((await params).slug);
	return meta(
		path,
		match?.metaTitle ?? nango.meta.title,
		match?.metaDescription ?? nango.meta.description,
	);
}

function Table({
	them,
	rows,
	label,
}: {
	them: string;
	rows: readonly CompareRow[];
	label: string;
}) {
	return (
		<div className="ae-comparison">
			<table aria-label={label}>
				<thead>
					<tr>
						<th scope="col">What to compare</th>
						<th scope="col">Corsair</th>
						<th scope="col">{them}</th>
					</tr>
				</thead>
				<tbody>
					{rows.map((row) => (
						<tr key={row.label}>
							<th scope="row">{row.label}</th>
							<td>{row.corsair}</td>
							<td>{row.them}</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}
function Sources({
	date,
	links,
}: {
	date: string;
	links: { label: string; url: string }[];
}) {
	return (
		<p className="cmp-sources" id="sources">
			We checked these facts on {date}. Sources:{' '}
			{links.map(
				({ label, url }, i): ReactNode => (
					<span key={url + label}>
						{i > 0 && ', '}
						<a href={url}>{label}</a>
					</span>
				),
			)}
			.
		</p>
	);
}

export default async function Page({ params }: Props) {
	const { slug } = await params;
	const { path, match, name, facts } = content(slug);
	const { lead, needs, test, sdkRows } = facts;
	const title = 'Corsair vs ' + name;
	const rows =
		facts.rows ??
		match?.rows
			.filter((row) => row.label in ours)
			.map((row) => ({ ...row, corsair: ours[row.label] }));
	const date = facts.checked ?? match?.checked?.label ?? CHECKED_LABEL;
	return (
		<Edition
			art={<Weigh name={name} logo={compareLogo(slug)} needs={needs} />}
			title={title}
			lead={lead}
			trail={[
				['Compare', '/compare'],
				[title, path],
			]}
			actions={
				<>
					<a className="as-start" href={match ? '#plans' : '#sdk'}>
						{match ? 'Compare side by side' : 'Compare the SDKs'}
					</a>
					<a className="as-copy" href={match ? '/pricing' : '/developers'}>
						{match ? 'See our plans' : 'See the Corsair SDK'}
					</a>
				</>
			}
		>
			{match && rows && (
				<Folio
					id="plans"
					stop="Side by side"
					band
					title={sdkRows ? 'For your own agent.' : 'Side by side.'}
					lead={
						sdkRows
							? `Corsair’s hosted gateway next to ${match.name}.`
							: `What you get from Corsair, and what you get from ${name}.`
					}
				>
					<Table them={match.name} rows={rows} label={title} />
					<Sources date={date} links={match.sources} />
				</Folio>
			)}
			{sdkRows && (
				<Folio
					id="sdk"
					stop="The SDKs"
					band={!match}
					title={
						match?.asked?.question ??
						(match ? 'For your product.' : 'Side by side.')
					}
					lead={
						match?.asked?.answer ??
						'Code that connects your customers’ accounts to what you build.'
					}
					link={['Developer pricing', '/developers#pricing']}
				>
					<Table
						them={name + ' SDK'}
						rows={sdkRows}
						label={title + ', the SDKs'}
					/>
					{!match && <Sources date={date} links={nangoSources} />}
				</Folio>
			)}
			{slug === 'composio' && (
				<Chapter
					id="rube"
					stop="Rube"
					band
					title="If you used Rube."
					intro={
						<p>
							Rube was Composio’s app for everyday users. Accounts did not move
							over, so you connect your apps again wherever you go.
						</p>
					}
				>
					<Steps
						steps={[
							{ title: '9 April 2026', body: 'Rube stopped new signups.' },
							{ title: '20 April 2026', body: 'Rube Chat closed.' },
							{
								title: '16 May 2026',
								body: 'Rube shut down and refunded payments.',
							},
							{
								title: 'Now',
								body: (
									<p>
										Claim a Corsair address, connect the same apps and paste one
										URL into your agent.{' '}
										<a className="ae-source" href={CLAIM_HREF}>
											Start free
										</a>
									</p>
								),
							},
						]}
					/>
				</Chapter>
			)}
			<Chapter
				id="test"
				stop="Try both"
				title="Give both the same task."
				intro={
					<p>
						Your own work tells you more than a table. Use a test account and
						made-up data.
					</p>
				}
			>
				{'prompt' in test ? (
					<Prompt text={test.prompt} note={test.compare} />
				) : (
					<Steps
						steps={test.steps.map(([step, body]) => ({ title: step, body }))}
					/>
				)}
			</Chapter>
			{match && (
				<FAQ groups={{ [title]: match.faq.map(({ q, a }) => [q, a]) }} />
			)}
		</Edition>
	);
}
