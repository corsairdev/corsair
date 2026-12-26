'use client';

import { useState } from 'react';
import { Checkpoint } from '../../drawing/checkpoint';
import { modes } from '../../products/access-modes';
import '../../drawing/prints/print.css';
import { Choices } from '../../kit/choices';
import { Code } from '../../kit/code';
import { Facts } from '../../kit/kit';
import { OnView } from '../../kit/on-view';
import { override } from './agent-code';

const values: Record<string, string> = {
	Read: 'readonly',
	Cautious: 'cautious',
	Strict: 'strict',
	Open: 'open',
};

// Calls this agent could make: it reads, it writes, and one it must never do.
const gates = [
	['Slack', 'channels.getReplies', 'Read a thread'],
	['GitHub', 'issues.createComment', 'Add a comment'],
	['GitHub', 'pullRequests.merge', 'Merge a pull request'],
];
// Pick a mode: the barriers move and the setting in the code changes with them.
export function Rules() {
	const [at, setAt] = useState(
		modes.findIndex(({ name }) => name === 'Strict'),
	);
	const { name, note, actions } = modes[at];
	return (
		<div className="cg-rules">
			<div>
				<Choices label="Mode" options={modes} chosen={at} pick={setAt} />
				<p aria-live="polite">{note}</p>
			</div>
			<OnView className="ad-access">
				<Checkpoint states={actions} examples={gates} />
			</OnView>
			<div className="cg">
				<Facts
					facts={[
						[
							'Change one operation',
							'With these two lines the agent comments without asking. It can never edit or close an issue.',
						],
						[
							'One approval, one call',
							'Corsair stores the arguments with each request. If the model changes the text, it must ask again.',
						],
					]}
				/>
				<Code
					file="src/server/corsair.ts"
					line="The mode sets the rule for an app. An override changes one operation."
					code={override.replace("'strict'", `'${values[name]}'`)}
					lit={["'issues.createComment'", 2]}
				/>
			</div>
		</div>
	);
}
