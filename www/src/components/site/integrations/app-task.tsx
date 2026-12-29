import type { ClientPageApp } from '@/lib/client-pages';
import { Answer, Prompt } from '../kit/kit';
import { clean } from '../kit/plain-text';
import { loadRates } from '../pricing/load-rates';
import { providerId } from '../pricing/providers';
import { rateUnit, readablePrice, unitCost, usd } from '../pricing/rates';
import { access, previewPrompt, readPrompt } from './access';
import type { pickCalls } from './app-examples';
import type { App } from './data';
import { firstResults } from './first-results';
import { firstTasks, taskQuestions } from './first-tasks';
import { paidPlans, starterExamples } from './starter-examples';
import { FirstTask } from './views';

type Picks = ReturnType<typeof pickCalls>;

/**
 * The first thing to try with an app, from the best source there is: the tested
 * question of its setup guide, an example written for it, or one call from its
 * catalog.
 */
export function findTask(app: App, guide: ClientPageApp | null, picks: Picks) {
	const { id, ops, managed, sdkOnly } = app;
	const isRead = (call: string) =>
		ops.some((op) => op.id === call && op.riskLevel === 'read');
	const prompts = guide?.pairs.claude?.prompts ?? [];
	const asked = prompts.find(
		({ uses }) =>
			uses.length > 0 &&
			uses.every((call) => guide?.tools[call]?.risk === 'read' && isRead(call)),
	);
	if (guide && asked) {
		// If the catalog loses a read, never attach its answer to a different task.
		const tested = asked === prompts[0];
		return {
			from: 'guide' as const,
			guide,
			asked,
			title:
				(tested && firstTasks[id]) || 'Ask a question about ' + app.name + '.',
			question: tested ? (taskQuestions[id] ?? asked.q) : asked.q,
			result: tested ? firstResults[id] : undefined,
		};
	}
	const example = starterExamples[id];
	if (!managed && !sdkOnly && example?.uses.every(isRead))
		return {
			from: 'example' as const,
			example,
			next:
				example.next && isRead(example.next.call) ? example.next : undefined,
		};
	const plan =
		managed && !sdkOnly && paidPlans[id] && isRead(paidPlans[id].call)
			? paidPlans[id]
			: undefined;
	const starter = plan ? ops.find((op) => op.id === plan.call) : picks[0];
	return starter && { from: 'catalog' as const, plan, starter };
}
export type Task = ReturnType<typeof findTask>;

const readFirst = (
	<p>
		Set your link to Read, so nothing can change. Then paste this into your
		agent.
	</p>
);

export function AppTask({
	app,
	task,
	free,
}: {
	app: App;
	task: NonNullable<Task>;
	// Corsair pays for the calls of this app.
	free: boolean;
}) {
	const { id, name, ops } = app;
	if (task.from === 'guide') {
		const { guide, asked, title, question, result } = task;
		return (
			<FirstTask
				title={title}
				lead={readFirst}
				prompt={clean(question)}
				copy={readPrompt(question)}
				note={
					id === 'gmail'
						? 'Replace Brightwell Foods with a customer name or email address.'
						: 'Change the names to ones from your account.'
				}
			>
				<Answer
					app={id}
					title={name}
					calls={asked.uses.map((call) => ({
						call,
						did: guide.tools[call].label,
					}))}
					rows={result?.rows}
					text={result ? undefined : clean(asked.p)}
				>
					{result && <p>{result.source}</p>}
				</Answer>
			</FirstTask>
		);
	}
	if (task.from === 'example') {
		const { example, next } = task;
		return (
			<FirstTask
				title={example.title}
				lead={readFirst}
				prompt={example.question}
				copy={readPrompt(
					example.question +
						' State which records you checked and flag missing fields or unread pages.',
				)}
				note="Change the example details to your own."
			>
				<Answer
					app={id}
					title={name}
					calls={example.uses.map((call) => ({
						call,
						did: clean(ops.find((op) => op.id === call)?.label ?? call),
					}))}
					rows={example.rows}
				>
					<p>{example.check}</p>
				</Answer>
				{next && (
					<div
						id={id === 'googleanalytics' ? 'report-task' : undefined}
						className="k-stack"
					>
						<Prompt
							title="Then ask"
							text={next.question}
							copy={readPrompt(next.question)}
							note={next.example && 'Example answer: ' + next.example}
						/>
					</div>
				)}
			</FirstTask>
		);
	}
	return <CatalogTask app={app} task={task} free={free} />;
}

function CatalogTask({
	app,
	task: { plan, starter },
	free,
}: {
	app: App;
	task: Extract<Task, { from: 'catalog' }>;
	free: boolean;
}) {
	const { id, name, managed, sdkOnly, auth } = app;
	const canRead = starter.riskLevel === 'read' && !managed && !sdkOnly;
	const label = clean(starter.label);
	const about = clean(starter.description ?? '');
	const words = plan
		? { title: plan.title, lead: plan.check, prompt: plan.question }
		: canRead
			? {
					title: 'Try a question that only reads.',
					lead: 'Set your link to Read, so nothing can change. Then paste this into your agent.',
					prompt: readPrompt(
						'In ' +
							name +
							', use ' +
							starter.id +
							' once. Ask me for any required inputs first. Show one result with a field I can check in the app. If nothing matches, tell me what you looked for.',
					),
				}
			: {
					title: 'Look before you change anything.',
					lead: 'Ask your agent what the call needs and what it changes. This prompt runs nothing.',
					prompt: previewPrompt(name, starter.id),
				};
	const terms = managed
		? ([
				'Price',
				free
					? 'Free, with a limit on calls.'
					: 'Ask your agent for the price before it runs the call.',
			] as const)
		: sdkOnly
			? (['Access', 'You need the SDK and ' + auth + '.'] as const)
			: (['Your rules', access(id, starter.riskLevel ?? 'write')] as const);
	return (
		<FirstTask
			title={words.title}
			lead={
				<>
					<p>{words.lead}</p>
					{plan && <CallPrice id={id} call={plan.call} />}
				</>
			}
			prompt={words.prompt}
		>
			<Answer
				app={id}
				title={label}
				kind="The call"
				calls={[{ call: starter.id, did: label }]}
				rows={[
					...(about && about !== label
						? [['What it does', about] as const]
						: []),
					terms,
				]}
			/>
		</FirstTask>
	);
}

/** The price of one paid call, from the live list. */
async function CallPrice({ id, call }: { id: string; call: string }) {
	const { rows, snapshot, creditsPerUsd } = await loadRates();
	const rate = rows.find(
		(row) =>
			providerId(row.name) === id && row.description.split(' · ')[0] === call,
	);
	if (!rate)
		return (
			<p>
				No exact rate match here. Confirm availability and price before running
				this call.
			</p>
		);
	const unit = rateUnit(rate.description);
	const cost = unitCost(unit, rate.credits ?? 0, rate.minCredits);
	const price = readablePrice(cost.credits, unit, creditsPerUsd);
	return (
		<p>
			{snapshot ? 'Saved price' : 'Price'} · {call} ·{' '}
			{rate.credits === null
				? 'usage based'
				: rate.credits === 0 && !rate.minCredits
					? 'free'
					: price.amount + (price.unit && ' per ' + price.unit)}
			{cost.minimum > 0 && ' · minimum ' + usd(cost.minimum, creditsPerUsd)}
		</p>
	);
}
