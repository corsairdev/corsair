import type { ReactNode } from 'react';

import { ReadingSection } from '@/components/site/reading/reading-frame';
import {
	flattenCapabilityGroups,
	summarizeOperations,
} from '@/lib/integration-capabilities';
import type { IntegrationCapabilityGroup } from '@/lib/integration-page.types';
import { withMcp } from '@/lib/integration-seo';

// Long enough to say what an app does; the full list is in the Tools section.
const MAX_NAMED = 10;

function named(items: string[]) {
	const more = items.length - MAX_NAMED;
	return `${items.slice(0, MAX_NAMED).join(', ')}${more > 0 ? ` and ${more} more` : ''}`;
}

function Ids({ ids }: { ids: string[] }) {
	return (
		<code
			translate="no"
			className="font-[family-name:var(--font-code)] text-[14px]"
		>
			{named(ids)}
		</code>
	);
}

function Row({ label, children }: { label: string; children: ReactNode }) {
	return (
		<div className="grid gap-x-6 gap-y-1 sm:grid-cols-[13rem_minmax(0,1fr)]">
			<dt className="text-[var(--read-muted)]">{label}</dt>
			<dd>{children}</dd>
		</div>
	);
}

/** What this app's tools read, change and ask about, from its own catalog data. */
export function IntegrationOverviewSection({
	displayName,
	operations,
	triggers,
}: {
	displayName: string;
	/** Every tool, in page order. */
	operations: IntegrationCapabilityGroup[];
	triggers: IntegrationCapabilityGroup[];
}) {
	const summary = summarizeOperations(operations, displayName);
	if (summary.total === 0) return null;
	const events = flattenCapabilityGroups(triggers, 'triggers').map(
		(card) => card.label,
	);
	const areas = named(
		summary.areas.map((area) => `${area.label} (${area.count})`),
	);

	return (
		<ReadingSection
			id="overview"
			title={`What the ${withMcp(displayName)} server can do`}
			intro={
				<>
					{summary.total} {displayName}{' '}
					{summary.total === 1 ? 'operation' : 'operations'}
					{summary.areas.length > 1
						? ` in ${summary.areas.length} areas: ${areas}.`
						: '.'}
				</>
			}
		>
			<dl className="grid gap-y-5 text-[15px]">
				{summary.reads.length ? (
					<Row label={`Reads data (${summary.reads.length})`}>
						<Ids ids={summary.reads} />
					</Row>
				) : null}
				{summary.changes.length ? (
					<Row label={`Changes data (${summary.changes.length})`}>
						<Ids ids={summary.changes} />
					</Row>
				) : null}
				{summary.changes.length ? (
					<Row label={`Asks first by default (${summary.approval.length})`}>
						{summary.approval.length === summary.changes.length ? (
							'Every change above.'
						) : summary.approval.length ? (
							<Ids ids={summary.approval} />
						) : (
							`None: no ${displayName} operation is destructive.`
						)}
					</Row>
				) : null}
				{events.length ? (
					<Row label={`Triggers (${events.length})`}>{named(events)}</Row>
				) : null}
			</dl>
			{summary.examples.length >= 2 ? (
				<>
					<h3 className="reading-h3 mt-8">Example requests</h3>
					<ul className="reading-rows mt-3">
						{summary.examples.map((example) => (
							<li
								key={example.id}
								className="grid gap-x-6 gap-y-1 py-3 sm:grid-cols-[minmax(0,1fr)_auto]"
							>
								<span className="reading-copy">
									&ldquo;{example.request}&rdquo;
								</span>
								<code
									translate="no"
									className="font-[family-name:var(--font-code)] text-[13px] text-[var(--read-muted)]"
								>
									{example.id}
								</code>
							</li>
						))}
					</ul>
				</>
			) : null}
		</ReadingSection>
	);
}
