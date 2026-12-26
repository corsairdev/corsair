'use client';

import { useState } from 'react';
import { Ask, Bench, Said } from '../kit/bench';
import { Choices } from '../kit/choices';
import { Answer } from '../kit/kit';

const access = ['Read only', 'Read and act'];
const terms = ['1 day', '7 days', '30 days', 'Until I stop it'];

export function SharePreview() {
	const [may, setMay] = useState(0);
	const [term, setTerm] = useState(1);
	const [when, setWhen] = useState(0);
	const forever = term === terms.length - 1;
	const stopped = when === 2;
	const expired = when === 1 && !forever;
	const ended = stopped || expired;
	const why = stopped
		? 'You stopped the share.'
		: 'The share ended by itself after ' + terms[term] + '.';
	return (
		<Bench
			choices={
				<>
					<Ask label="What can Maya’s agent do?">
						<Choices
							label="Access"
							options={access.map((name) => ({ name }))}
							chosen={may}
							pick={setMay}
						/>
					</Ask>
					<Ask label="For how long?">
						<Choices
							label="Duration"
							options={terms.map((name) => ({ name }))}
							chosen={term}
							pick={setTerm}
						/>
					</Ask>
					<Ask label="When does Maya’s agent ask?">
						<Choices
							label="Moment"
							options={[
								{ name: 'Today' },
								{ name: forever ? 'A year later' : 'After ' + terms[term] },
								{ name: 'After you stop it' },
							]}
							chosen={when}
							pick={setWhen}
						/>
					</Ask>
				</>
			}
		>
			<Answer
				app="github"
				title="Maya’s agent"
				kind={ended ? 'Access ended' : 'Example'}
				rows={[
					[
						'Read issue #284',
						<Said key="read" is={ended ? 'Blocked' : 'Runs'}>
							{ended ? why : '“The invite opens a blank tab in Safari.”'}
						</Said>,
					],
					[
						'Comment on issue #284',
						<Said key="act" is={!ended && may ? 'Runs' : 'Blocked'}>
							{ended
								? why
								: may
									? 'Posted: “I reproduced this on iOS 18.”'
									: 'Read only refuses it. The issue has no new comment.'}
						</Said>,
					],
					[
						'Search your Gmail',
						<Said key="other" is="Blocked">
							You shared GitHub and nothing else.
						</Said>,
					],
					[
						'Get your GitHub token',
						<Said key="token" is="Blocked">
							The token stays in Corsair. No share includes it.
						</Said>,
					],
				]}
			/>
		</Bench>
	);
}
