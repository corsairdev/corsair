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
	toc,
	tocLabel,
	children,
	className,
}: {
	head: ReactNode;
	toc: ReadingTocItem[];
	tocLabel?: string;
	children: ReactNode;
	className?: string;
}) {
	const hasRail = toc.length >= 2;
	return (
		<div
			className={cn('reading pb-24', !hasRail && 'reading-norail', className)}
		>
			<div className="reading-wrap">
				<header className="reading-head">{head}</header>
				{hasRail ? (
					// Below 1024px the rail is hidden; the same list folds here.
					<details className="reading-toc-mobile">
						<summary>{tocLabel ?? 'On this page'}</summary>
						<ol>
							{toc.map((item) => (
								<li key={item.id}>
									<a href={`#${item.id}`}>{item.label}</a>
								</li>
							))}
						</ol>
					</details>
				) : null}
				<div className="reading-grid">
					{hasRail ? (
						<aside className="reading-rail">
							<ReadingToc items={toc} label={tocLabel} />
						</aside>
					) : null}
					<div className="reading-main">{children}</div>
				</div>
			</div>
		</div>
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
							<summary>
								<span>{item.question}</span>
							</summary>
							<div className="reading-copy">{item.answer}</div>
						</details>
					</li>
				))}
			</ul>
		</div>
	);
}
