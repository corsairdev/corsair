import type { ReactNode } from 'react';
import { drawings as guideDrawings } from '../developers/guides/drawings';
import { Code } from '../kit/code';
import { Cards } from '../kit/kit';
import { OnView } from '../kit/on-view';
import { Edition, meta } from '../shell/edition';
import { Folio } from '../shell/folio';
import { FAQ } from '../shell/frame';
import type { Feature } from './feature-copy';
import { featurePages } from './feature-copy';
import {
	FilesDrawing,
	HistoryDrawing,
	RemindersDrawing,
	SearchDrawing,
	SignInDrawing,
	WebhooksDrawing,
} from './feature-drawings';
import {
	ActivityExample,
	FileExample,
	ScheduleExample,
	SignInExample,
	WebhookExample,
} from './feature-examples';
import { FeatureStudy } from './feature-studies';
import { featureTrail } from './features';
import { HowTo, Limits, Tasks } from './page-parts';
import { SearchExample } from './search-demo';
import { Timetable } from './timetable';

type Slug = keyof typeof featurePages;
const drawings: Record<Slug, ReactNode> = {
	'sign-in': <SignInDrawing />,
	search: <SearchDrawing />,
	files: <FilesDrawing />,
	history: <HistoryDrawing />,
	reminders: <RemindersDrawing />,
	webhooks: <WebhooksDrawing />,
};
const handler = `stripe({
  webhookHooks: {
    charge: {
      failed: {
        after: async (ctx, result) => {
          await corsair.slack.api.messages.post({
            channel: '#billing',
            text: 'A payment just failed.',
          });
        },
      },
    },
  },
})`;
const examples: Record<Slug, ReactNode> = {
	'sign-in': <SignInExample />,
	search: <SearchExample />,
	files: <FileExample />,
	history: (
		<OnView className="folio-body">
			<Timetable />
		</OnView>
	),
	reminders: <ScheduleExample />,
	webhooks: (
		<WebhookExample>
			<Code file="corsair.ts" code={handler} />
		</WebhookExample>
	),
};
// After a first event, the next step is an app of your own.
const builds = [
	{
		slug: 'workflows',
		title: 'Build a workflow',
		line: 'Run a series of steps when an event arrives.',
	},
	{
		slug: 'agents',
		title: 'Build an agent',
		line: 'Match Slack bug reports to GitHub issues.',
	},
	{
		slug: 'dashboards',
		title: 'Build a dashboard',
		line: 'Show data from several apps on one page.',
	},
] as const;

export function featureMeta(slug: Slug) {
	const { path, name, lead } = featurePages[slug];
	return meta(path, name + ' for your AI agents', lead);
}
export function FeaturePage({
	slug,
	first,
}: {
	slug: Slug;
	// A live fact, in place of the first saved one.
	first?: readonly [string, string];
}) {
	const page: Feature = featurePages[slug];
	const { limits, action, second, tasks } = page;
	return (
		<Edition
			title={page.title}
			lead={page.lead}
			trail={[[page.name, page.path]]}
			beside={featureTrail}
			art={drawings[slug]}
			actions={
				<>
					<a className="as-start" href={action[1]}>
						{action[0]}
					</a>
					{second && (
						<a className="as-copy" href={second[1]}>
							{second[0]}
						</a>
					)}
				</>
			}
		>
			<Folio id="example" stop="Example" {...page.show}>
				{examples[slug]}
			</Folio>
			<HowTo id="how" stop="How to use it" how={page.how}>
				{slug === 'history' && <ActivityExample />}
			</HowTo>
			<Limits
				id="limits"
				stop="Limits"
				limits={
					first
						? { ...limits, facts: [first, ...limits.facts.slice(1)] }
						: limits
				}
				picture={<FeatureStudy slug={slug} />}
			/>
			{tasks ? (
				<Tasks id="tasks" stop="Tasks" tasks={tasks} />
			) : (
				<Folio
					band
					id="tasks"
					stop="Guides"
					title="Build something whole."
					lead="Each guide has the setup, the code and a test you can run."
					link={['All SDK guides', '/use-cases/build']}
				>
					<Cards
						wide
						cards={builds.map(({ slug: guide, title, line }) => {
							const Art = guideDrawings[guide];
							return {
								href: '/use-cases/' + guide,
								title,
								line,
								art: <Art />,
							};
						})}
					/>
				</Folio>
			)}
			<FAQ groups={{ [page.name]: page.questions }} />
		</Edition>
	);
}
