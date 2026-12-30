import { Permissions, readPrompt } from '@/components/site/integrations/access';
import { integration } from '@/components/site/integrations/data';
import { Guide } from '@/components/site/integrations/setup';
import { signInLine } from '@/components/site/integrations/sign-in';
import { FirstTask, MoreAsks } from '@/components/site/integrations/views';
import { AgentMark } from '@/components/site/kit/agent-mark';
import { Answer } from '@/components/site/kit/kit';
import { clean } from '@/components/site/kit/plain-text';
import { providerRates } from '@/components/site/pricing/providers';
import { Chapter, Edition } from '@/components/site/shell/edition';
import { FAQ } from '@/components/site/shell/frame';
import type { getClientPage } from '@/lib/client-pages';
import { fillApp } from '@/lib/client-pages';
import { hubMcpConnectUrl } from '@/lib/site-links';
import { clientTask } from './client-tasks';

export default async function ClientGuide({
	app,
	client,
	pair,
	clientId,
}: NonNullable<Awaited<ReturnType<typeof getClientPage>>>) {
	const root = '/integrations/' + app.id;
	const catalog = await integration(app.id);
	const byPath = new Map(catalog?.ops.map((op) => [op.id, op]));
	const coding = ['cursor', 'claude-code', 'codex'].includes(clientId);

	const managed = catalog?.managed ?? false;
	const account = managed
		? undefined
		: (await signInLine(app.id, app.name, catalog?.authTypes ?? [])).line;
	const fill = (s: string) => clean(fillApp(s, app.name, client.name));
	const faq = [...pair.faq, ...client.faq].map(({ q, a }): [string, string] => [
		fill(q),
		fill(a),
	]);
	const example = pair.prompts.find(
		({ uses }) =>
			uses.length > 0 &&
			uses.every(
				(path) =>
					byPath.get(path)?.riskLevel === 'read' &&
					app.tools[path]?.risk === 'read',
			),
	);
	const candidate = example ? clientTask(app.id, clientId, example) : undefined;
	const result = managed && !candidate?.plan ? undefined : candidate;
	const lead =
		result?.lead ??
		(managed
			? 'Check the credit cost of each ' +
				app.name +
				' call before you use it in ' +
				client.name +
				'.'
			: example
				? 'Start with a Read link and try “' +
					clean(app.tools[example.uses[0]].label) +
					'” before allowing changes.'
				: catalog?.description || fill(client.sub));
	// The question with a tested answer goes first.
	const asks = [...pair.prompts]
		.sort((x, y) => Number(y === example) - Number(x === example))
		.map((prompt) => {
			const reads =
				prompt.uses.length > 0 &&
				prompt.uses.every(
					(call) =>
						byPath.get(call)?.riskLevel === 'read' &&
						app.tools[call]?.risk === 'read',
				);
			const task = prompt === example ? result : undefined;
			const question = clean(task?.question ?? prompt.q);
			const canRun =
				reads &&
				!task?.plan &&
				!coding &&
				!managed &&
				!['apollo', 'linkup', 'googlemaps'].includes(app.id);
			const plan =
				'Explain how you would handle this request using ' +
				app.name +
				'. “' +
				question +
				'” Check whether these operations cover the request: ' +
				prompt.uses.join(', ') +
				'. List missing inputs, permissions and any charges. Stop if access or cost is unclear. Do not run commands, read local files, call an API or edit files.';
			return {
				question,
				task,
				canRun,
				uses: prompt.uses,
				copy: canRun ? readPrompt(question) : plan,
				answer: /credit|price|cost|\$/i.test(prompt.p)
					? 'Your agent lists the calls, the inputs and the price, and then waits.'
					: clean(prompt.p),
			};
		});
	const firstAsk = asks[0];
	return (
		<Edition
			trail={[
				['Integrations', '/integrations'],
				[app.name, root],
				[client.name, root + '/' + clientId],
			]}
			title={app.name + ' MCP in ' + client.name + '.'}
			lead={lead}
			icon={app.id}
			layout="setup"
			art={
				<aside className="ap" id="setup">
					<h2 className="ap-title">
						<AgentMark id={clientId} />
						{client.setupH2}
					</h2>
					<Guide
						app={app.id}
						clientId={clientId}
						managed={managed}
						name={app.name}
						client={client}
						account={account}
					/>
				</aside>
			}
			actions={
				<>
					<a
						className="as-start"
						href={managed ? providerRates(app.id) : hubMcpConnectUrl(app.id)}
					>
						{managed ? 'See prices' : 'Connect ' + app.name}
					</a>
					<a className="as-link" href={root + '#operations'}>
						Browse operations
					</a>
				</>
			}
		>
			{firstAsk && (
				<FirstTask
					title={'Try asking ' + client.name + '.'}
					lead={
						<>
							<p>
								{managed
									? 'Ask for the price first. Then run the call.'
									: coding
										? 'Set your link to Read first. Corsair then blocks changes to ' +
											app.name +
											'. Your editor still asks about local files and commands.'
										: 'Set your link to Read first, so nothing can change. Use names from your own account.'}
							</p>
							{!managed && app.signin.warn && !/\$/.test(app.signin.warn) && (
								<p>{clean(app.signin.warn)}</p>
							)}
						</>
					}
					prompt={firstAsk.question}
					copy={firstAsk.copy}
					note={
						firstAsk.canRun
							? 'If nothing comes back, check the connected account and the filters.'
							: 'What you copy asks for a plan first. It runs nothing.'
					}
				>
					<Answer
						app={app.id}
						title={app.name}
						kind={
							firstAsk.task?.plan || !firstAsk.canRun
								? 'Example plan'
								: 'Example answer'
						}
						calls={firstAsk.uses.map((call) => ({
							call,
							did: clean(app.tools[call]?.label ?? call),
						}))}
						rows={firstAsk.task?.rows}
						text={firstAsk.task ? undefined : firstAsk.answer}
					>
						{firstAsk.task?.check && <p>{firstAsk.task.check}</p>}
					</Answer>
				</FirstTask>
			)}
			<MoreAsks
				name={client.name}
				asks={asks.slice(1).map(({ question, copy }) => ({
					ask: question,
					copy,
				}))}
				lead={
					'Each one works with ' +
					app.name +
					' in ' +
					client.name +
					'. A question that changes something copies as a plan first.'
				}
			/>
			{catalog && !managed && (
				<Chapter
					title={'Decide what it may do in ' + app.name + '.'}
					intro={
						<>
							<p>
								{catalog.risk.write || catalog.risk.destructive
									? client.approvalHow
									: 'The catalog lists only read operations for this account.'}
							</p>
							<a className="as-link" href={'/approvals'}>
								How approvals work
							</a>
						</>
					}
				>
					<Permissions app={catalog} guide={app} />
				</Chapter>
			)}
			<FAQ groups={{ Setup: faq }} />
		</Edition>
	);
}
