import type { ReactNode } from 'react';
import type { CardLink } from '../../kit/kit';
import { Answer, Cards, Facts } from '../../kit/kit';
import { Chapter, Edition, meta } from '../../shell/edition';
import { Folio } from '../../shell/folio';
import type { Crumb } from '../../shell/trail';
import { drawings } from './drawings';
import type { Case } from './example';
import { Example } from './example';
import type { Part, Source, Step } from './files';
import { StepFiles, Tour } from './files';
import type { Guide } from './guides';
import { guides } from './guides';
import './guides.css';

export const docs = 'https://docs.corsair.dev';

export const links: Crumb[] = Object.entries(guides).map(([slug, guide]) => [
	guide.name,
	'/use-cases/' + slug,
]);

export function guideMetadata(slug: Guide) {
	const guide = guides[slug];
	const metadata = meta(
		'/use-cases/' + slug,
		guide.title.slice(0, -1),
		guide.lead,
	);
	const collection = meta('/use-cases', 'Use cases', guide.lead);
	return {
		...metadata,
		openGraph: { ...metadata.openGraph, images: collection.openGraph?.images },
		twitter: { ...metadata.twitter, images: collection.twitter?.images },
	};
}

// A guide as a card: its drawing, its job and the apps it uses.
export function guideCards(without?: Guide): CardLink[] {
	return (Object.keys(guides) as Guide[])
		.filter((slug) => slug !== without)
		.map((slug) => {
			const { name, card, apps } = guides[slug];
			const Art = drawings[slug];
			return {
				href: '/use-cases/' + slug,
				title: name,
				line: card,
				apps,
				art: (
					<div className="build-art">
						<Art />
					</div>
				),
			};
		});
}

type Link = [label: string, href: string];
type Words = { id?: string; title: string; lead: string; link?: Link };

// Links to a section that is now part of a bigger one still land on it.
function Anchors({ ids = [] }: { ids?: string[] }) {
	return ids.map((id) => <span key={id} id={id} />);
}

// All four guides have the same parts in the same order: what it does, set it
// up, the code, test it, limits, next. Know one and you know them all.
export function GuidePage({
	slug,
	what,
	setup,
	code,
	rules,
	test,
	limits,
	next,
}: {
	slug: Guide;
	what: {
		id?: string;
		title: string;
		intro: ReactNode;
		label: string;
		cases: Case[];
	};
	setup: Words & { steps: Step[]; files: Source[]; anchors?: string[] };
	code: Words & {
		id: string;
		files: (Source & { parts: Part[] })[];
		anchors?: string[];
	};
	// A section only the agent needs, between the code and the test.
	rules?: ReactNode;
	test: Words & {
		steps: Step[];
		files: Source[];
		// The result of a run that works.
		expect?: { title: string; rows: [string, string][] };
		facts?: [string, ReactNode][];
		anchors?: string[];
	};
	limits: Words & { facts: [string, ReactNode][] };
	next: Words & { body?: ReactNode; anchors?: string[] };
}) {
	const guide = guides[slug];
	const Art = drawings[slug];
	const odd = Boolean(rules);
	return (
		<Edition
			title={guide.title}
			lead={guide.lead}
			trail={[
				['Use cases', '/use-cases'],
				['Build with the SDK', '/use-cases/build'],
				[guide.name, '/use-cases/' + slug],
			]}
			beside={links}
			art={
				<div className="build-art">
					<Art />
				</div>
			}
			actions={
				<>
					<a className="as-start" href="#setup">
						Set it up
					</a>
					<a className="as-copy" href={'#' + code.id}>
						See the code
					</a>
				</>
			}
		>
			<Chapter
				band
				id={what.id}
				title={what.title}
				stop="What it does"
				intro={what.intro}
			>
				<Example label={what.label} cases={what.cases} />
			</Chapter>
			<Folio
				id="setup"
				stop="Set up"
				title={setup.title}
				lead={setup.lead}
				link={setup.link}
			>
				<Anchors ids={setup.anchors} />
				<StepFiles steps={setup.steps} files={setup.files} />
			</Folio>
			<Folio
				band
				id={code.id}
				stop="The code"
				title={code.title}
				lead={code.lead}
				link={code.link}
			>
				<Anchors ids={code.anchors} />
				<Tour files={code.files} />
			</Folio>
			{rules}
			<Folio
				band={odd}
				id="test"
				stop="Test it"
				title={test.title}
				lead={test.lead}
				link={test.link}
			>
				<Anchors ids={test.anchors} />
				<StepFiles steps={test.steps} files={test.files}>
					{test.expect && (
						<Answer {...test.expect} kind="Our run on example data" />
					)}
				</StepFiles>
				{test.facts && (
					<div className="cg-more">
						<Facts facts={test.facts} />
					</div>
				)}
			</Folio>
			<Folio
				band={!odd}
				id={limits.id ?? 'limits'}
				stop="Limits"
				title={limits.title}
				lead={limits.lead}
				link={limits.link}
			>
				<Facts facts={limits.facts} />
			</Folio>
			<Folio
				band={odd}
				id={next.id ?? 'next'}
				stop="Next"
				title={next.title}
				lead={next.lead}
				link={next.link}
			>
				<Anchors ids={next.anchors} />
				{next.body && (
					<>
						{next.body}
						<h3 className="cg-or">Or build something else</h3>
					</>
				)}
				<Cards wide cards={guideCards(slug)} />
			</Folio>
		</Edition>
	);
}
