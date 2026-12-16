import type { ReactNode } from 'react';

import type { ReadingTocItem } from '@/components/site/reading/reading-toc';
import { ReadingToc } from '@/components/site/reading/reading-toc';
import type { IntegrationRiskLevel } from '@/lib/integration-page.types';
import { cn } from '@/lib/utils';

/**
 * The frame every reading page (app, client, blog post) is built in: the
 * title block, then "On this page" down the left beside the sections.
 */
export function ReadingFrame({
	head,
	start,
	toc,
	tocLabel,
	children,
	className,
}: {
	head: ReactNode;
	/** The first thing to do on the page, beside the title: see StartPanel. */
	start?: ReactNode;
	toc: ReadingTocItem[];
	tocLabel?: string;
	children: ReactNode;
	className?: string;
}) {
	return (
		<div className={cn('reading pb-24', className)}>
			<div className="reading-wrap">
				<header className={cn('reading-head', start && 'reading-head-split')}>
					<div className="min-w-0">{head}</div>
					{start}
				</header>
				<div className="reading-grid">
					<aside className="reading-rail">
						<ReadingToc items={toc} label={tocLabel} />
					</aside>
					<div className="reading-main">{children}</div>
				</div>
			</div>
		</div>
	);
}

/**
 * Where the eye should land first: the one rust button and what comes right
 * after it, on a raised plane with an ink rule on top (DESIGN.md: "put a 2px
 * ink rule over the thing that matters").
 */
export function StartPanel({
	label = 'Start here',
	children,
}: {
	label?: string;
	children: ReactNode;
}) {
	return (
		<aside aria-label={label} className="reading-start">
			<p className="reading-start-label">{label}</p>
			{children}
		</aside>
	);
}

/** One plane of the page: a sentence-case heading, a line of intro, content. */
export function ReadingSection({
	id,
	title,
	intro,
	children,
}: {
	id: string;
	title: ReactNode;
	intro?: ReactNode;
	children?: ReactNode;
}) {
	return (
		<section id={id} className="reading-section">
			<h2 className="reading-h2">{title}</h2>
			{intro ? <div className="reading-intro">{intro}</div> : null}
			{children ? <div className="reading-body">{children}</div> : null}
		</section>
	);
}

export function ReadingCrumbs({ children }: { children: ReactNode }) {
	return (
		<nav aria-label="Breadcrumb" className="reading-crumbs">
			{children}
		</nav>
	);
}

export function CrumbSeparator() {
	return <span aria-hidden>/</span>;
}

const ACCESS_LABEL: Record<IntegrationRiskLevel, string> = {
	read: 'Read',
	write: 'Write',
	destructive: 'Destructive',
};

/** What a tool does to the account, as a dot and a word. */
export function AccessLevel({ level }: { level: IntegrationRiskLevel }) {
	return (
		<span className="reading-access" data-level={level}>
			{ACCESS_LABEL[level]}
		</span>
	);
}

/**
 * Questions as native disclosure rows: no script, every answer stays in the
 * page for search engines and Ctrl+F.
 */
export function FaqList({
	items,
}: {
	items: { id: string; question: ReactNode; answer: ReactNode }[];
}) {
	return (
		<div className="reading-faq">
			<ul className="reading-rows">
				{items.map((item) => (
					<li key={item.id}>
						<details>
							<summary>{item.question}</summary>
							<div className="reading-copy">{item.answer}</div>
						</details>
					</li>
				))}
			</ul>
		</div>
	);
}
