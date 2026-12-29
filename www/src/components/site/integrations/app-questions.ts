import { APP_FAQS } from '@/data/app-faqs';
import type { ConnectMethod } from '@/lib/connect-method';
import { permissionsAnswer } from '@/lib/connect-method';
import type { RiskCounts } from '@/lib/integration-seo';
import { withMcp } from '@/lib/integration-seo';
import type { IntegrationAuthType } from '@/lib/integrations-catalog.types';
import { asksInOpen } from '@/lib/link-modes';
import { credits, monthly, plans } from '@/lib/plans';
import { MCP_URL } from '@/lib/site-links';
import { count, number } from '../kit/numbers';
import type { Questions } from '../shell/faq';
import type { App } from './data';

type Question = [question: string, answer: string];
type Asked = Pick<
	App,
	| 'id'
	| 'authTypes'
	| 'name'
	| 'auth'
	| 'groups'
	| 'risk'
	| 'managed'
	| 'sdkOnly'
>;
type SignIn = { method: ConnectMethod | null; line: string };
const { free, pro } = plans;

function sizes(name: string, { read, write, destructive }: RiskCounts) {
	return (
		count(read + write + destructive, name + ' operation') +
		`: ${count(read, 'read')}, ${count(write, 'write')} and ${count(destructive, 'destructive operation')}`
	);
}

function whatWaits(name: string, { write, destructive }: RiskCounts) {
	if (destructive)
		return `On Cautious, only the ${count(destructive, `destructive ${name} operation`)} ${destructive === 1 ? 'waits' : 'wait'}.`;
	return write
		? `None of the ${name} operations are destructive, so Cautious runs them all.`
		: `Every ${name} operation only reads data, so there is nothing to approve today.`;
}

/** When the agent asks before a change, and where a new link starts. */
function asksFirst({ id, name, risk }: Pick<Asked, 'id' | 'name' | 'risk'>) {
	const open = asksInOpen(id);
	if (open === 'changes')
		return `It always asks. Every change in ${name} waits for your approval on Open, Cautious and Strict. Read refuses changes.`;
	return (
		`Yes. Set ${name} to Strict and every write waits for your approval, while destructive operations are refused. ${whatWaits(name, risk)} ` +
		(open
			? 'New links start on Open, and these wait there too.'
			: 'New links start on Open, which almost never asks, so set the rule first.')
	);
}

/**
 * The questions of an app page, by topic. Google ranks these pages for the
 * questions, so keep their words. The answers must match how the app connects
 * today.
 */
export function appQuestions(app: Asked, { method, line }: SignIn): Questions {
	const { id, name, auth, authTypes, groups, risk, sdkOnly } = app;
	const operations: Question[] = [
		[
			'Where can I check the arguments for a call?',
			`Open the SDK reference for ${name} and look up the operation by its path.`,
		],
	];
	if (groups.length)
		operations.unshift([
			`Where should I start in the ${name} catalog?`,
			'Filter by operation name or open a resource group such as ' +
				new Intl.ListFormat('en', { type: 'disjunction' }).format(
					groups.slice(0, 3).map((group) => group.resourceLabel),
				) +
				'. ' +
				(risk.read
					? 'Choose Reads to see calls that leave the account unchanged.'
					: 'There are no read operations in this catalog. Review the inputs before running a call.'),
		]);
	if (sdkOnly)
		return {
			[name]: [
				...operations,
				[`How does ${name} authenticate?`, `${line} The SDK supports ${auth}.`],
			],
		};

	const ours =
		method === 'corsair_account' || method === 'corsair_account_free';
	const open =
		method === 'no_key' || method === 'contact' || method === 'nothing';
	const cost = open
		? `${name} needs no account, and its calls cost no credits.`
		: !ours
			? `Corsair charges nothing for calls to your own ${name} account.`
			: method === 'corsair_account'
				? `Each ${name} call uses Corsair credits.`
				: `${name} calls are free, with a limit on calls.`;
	const stored = open
		? `Corsair needs no ${name} sign-in, so it stores none. ${method === 'contact' ? `Corsair sends the contact address you give with your ${name} calls. ` : ''}`
		: ours
			? `Corsair calls ${name} with its own account, so it stores no ${name} sign-in of yours. `
			: `Corsair stores your ${name} sign-in encrypted, with its own key, and adds it when it calls ${name}. Your agent never sees a token, and none goes into a config file. For search, Corsair can keep an encrypted copy of recent data from your apps. `;
	return {
		General: [
			...(APP_FAQS[id] ?? []).map(
				({ question, answer }): Question => [
					question,
					answer.replaceAll('`', ''),
				],
			),
			[
				`Is there a ${withMcp(name)} server I can use with Claude or Cursor?`,
				`Yes. Corsair runs a hosted ${withMcp(name)} server with ${sizes(name, risk)}. Connect ${name} once in Corsair, then add ${MCP_URL} to Claude, Cursor, ChatGPT, Codex or any client that supports remote MCP servers. Ask in plain words.`,
			],
			[
				`What does ${name} cost on Corsair?`,
				`${cost} The Free plan has ${free.connections} connections and ${credits(free)}. Pro is ${monthly(pro)}, with unlimited connections and ${number(pro.credits)} credits a month. The open-source SDK is free to host yourself.`,
			],
		],
		Setup: [
			[
				`Do I need special permissions or API keys for ${name} in Corsair?`,
				permissionsAnswer(
					method,
					name,
					authTypes as readonly IntegrationAuthType[],
				) ?? line,
			],
			[
				`How do I connect ${name} to Claude or ChatGPT?`,
				`Add ${MCP_URL} as a remote MCP server and sign in. Your agent can use ${name} once it’s connected in Corsair. Gemini CLI, VS Code, Zed, Antigravity and other clients with an OAuth sign-in work the same way.`,
			],
			[
				`Can I connect more than one ${name} account?`,
				open
					? `You need none: ${name} works without an account.`
					: ours
						? `You need none: ${name} runs on Corsair’s account. You can add up to five API keys of your own.`
						: `Yes. You can connect up to five ${name} accounts, for example a work one and a personal one.`,
			],
		],
		Security: [
			[
				`Can I make the agent ask before it changes anything in ${name}?`,
				asksFirst(app),
			],
			[
				`Can I block changes to ${name}?`,
				'Yes. Set the link to Read to refuse writes and destructive operations.',
			],
			[
				'Does Corsair see my data?',
				stored +
					'It can decrypt what it stores to run a task, so this is not end-to-end encryption. If you host the open-source SDK yourself, everything stays in your own database.',
			],
		],
		Operations: operations,
	};
}
