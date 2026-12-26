'use client';

import { useState } from 'react';
import { Ask, Bench, Said } from '../kit/bench';
import { Choices } from '../kit/choices';
import { Answer } from '../kit/kit';

// One email that waits for a yes. The next one waits again.
export function ApprovalExample() {
	const [said, setSaid] = useState<number>();
	const [next, setNext] = useState(0);
	return (
		<Bench
			choices={
				<>
					<Ask label="Your answer">
						<Choices
							label="Your answer"
							options={[{ name: 'Approve once' }, { name: 'Deny' }]}
							chosen={said}
							pick={setSaid}
						/>
						<p>
							{said === undefined
								? 'Your agent gives you a link to this page. Maya hasn’t received anything.'
								: said === 0
									? 'Tell your agent to go on. It can send this email one time.'
									: 'Nothing is sent. Tell your agent what to correct.'}
						</p>
					</Ask>
					<Ask label="What does your agent want next?">
						<Choices
							label="Next request"
							options={[
								{ name: 'Send a follow-up' },
								{ name: 'Read the reply' },
								{ name: 'Delete the draft' },
							]}
							chosen={next}
							pick={setNext}
						/>
					</Ask>
				</>
			}
		>
			<Answer
				app="gmail"
				title="Send an email"
				kind="Example on Strict"
				rows={[
					['To', 'maya@northwind.studio'],
					[
						'Message',
						'Revised proposal. “Please review the attached proposal.”',
					],
					[
						'This email',
						<Said
							key="this"
							is={
								said === undefined
									? 'Ask first'
									: said === 0
										? 'Runs'
										: 'Blocked'
							}
						>
							{said === undefined
								? 'Waits for your yes.'
								: said === 0
									? 'Goes out one time, exactly as you see it.'
									: 'You said no, so it isn’t sent.'}
						</Said>,
					],
					[
						'The next request',
						[
							<Said key="follow-up" is="Ask first">
								A second email needs a second yes.
							</Said>,
							<Said key="read" is="Runs">
								Reading never asks on Strict.
							</Said>,
							<Said key="delete" is="Blocked">
								Strict refuses a delete. You can’t approve it.
							</Said>,
						][next],
					],
				]}
			/>
		</Bench>
	);
}
