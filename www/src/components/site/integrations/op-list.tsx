import { CLIENT_PAGE_DATA } from '@/data/client-pages/index';
import { countActions } from '@/lib/integration-capabilities';
import { countToolsByRisk } from '@/lib/integration-seo';
import { pluginDocsUrl } from '@/lib/site-links';
import { featuredOperationIds } from '@/lib/use-cases';
import { number } from '../kit/numbers';
import { clean } from '../kit/plain-text';
import { Section } from '../shell/frame';
import type { App } from './data';
import { OpFilter } from './op-filter';
import { opIndex } from './op-index';

// A read is as calm as a call that runs, a delete as loud as one that stops.
const risks = {
	read: 'Runs',
	write: 'Ask first',
	destructive: 'Blocked',
} as const;
/** `startDate` in a description is set as code. */
function withCode(text: string) {
	const parts = text.split('`');
	// An odd mark out has no partner, so nothing is safe to call code.
	if (parts.length % 2 === 0) return text;
	return parts.map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part));
}

/** Every operation and event of an app, by group, with a search over them. */
export async function OpList({ app }: { app: App }) {
	// The calls our tasks and guides use lead the list.
	const guide = await CLIENT_PAGE_DATA[app.id]?.();
	const index = opIndex(app.groups, app.triggers, [
		...featuredOperationIds(app.id),
		...Object.keys(guide?.tools ?? {}),
	]);
	const listed = countActions(index.operations);
	const events = countActions(index.events);
	const total = app.count;
	const groups = [
		...index.operations.map((group) => ({ ...group, isEvents: false })),
		...index.events.map((group) => ({ ...group, isEvents: true })),
	];
	return (
		<Section className="as-rule ae-ops" id="operations">
			<h2>
				{app.name} tools{events ? ', operations and events' : ' and operations'}
				.
			</h2>
			<OpFilter
				target="catalog"
				counts={{
					all: listed + events,
					...countToolsByRisk(index.operations),
					event: events,
				}}
				total={total}
				eventNote={
					app.sdkOnly
						? 'Your webhook receives them.'
						: 'A routine can start from any of them.'
				}
			/>
			<div id="catalog">
				{groups.map((group, i) => {
					const expanded =
						!group.isEvents &&
						(total <= 12 || (i === 0 && group.actions.length <= 8));
					return (
						<details
							key={group.resource + group.isEvents}
							data-group
							data-open={expanded}
							open={expanded}
						>
							<summary>
								{group.resourceLabel}
								<small data-rows={group.actions.length}>
									{group.actions.length < group.size &&
										number(group.actions.length) + ' of '}
									{number(group.size)}
								</small>
							</summary>
							{group.actions.map(
								({
									id,
									label,
									description,
									text = description,
									riskLevel = 'write',
								}) => (
									<div
										key={id}
										data-op
										data-risk={group.isEvents ? 'event' : riskLevel}
									>
										<code>
											{/* A long name breaks after a dot. */}
											{id
												.split(/(?<=\.)/)
												.flatMap((part, i) =>
													i ? [<wbr key={i} />, part] : part,
												)}
										</code>
										<div>
											{clean(label)}
											{text && <p>{withCode(clean(text))}</p>}
										</div>
										<b
											className="k-tag"
											data-is={group.isEvents ? undefined : risks[riskLevel]}
										>
											{group.isEvents
												? 'Event'
												: riskLevel[0].toUpperCase() + riskLevel.slice(1)}
										</b>
									</div>
								),
							)}
						</details>
					);
				})}
			</div>
			{listed < total && (
				<p className="ae-endnote">
					This page lists {number(listed)} of {app.name}’s {number(total)}{' '}
					operations.{' '}
					<a className="as-link" href={pluginDocsUrl(app.id)}>
						See them all in the SDK reference
					</a>
				</p>
			)}
		</Section>
	);
}
