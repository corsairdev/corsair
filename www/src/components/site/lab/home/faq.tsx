'use client';
import { useState } from 'react';

export type Questions = Record<string, [string, string][]>;
export function QuestionsList({ groups }: { groups: Questions }) {
	const topics = Object.keys(groups);
	const [topic, setTopic] = useState(topics[0]);
	return (
		<div className="as-questions">
			{topics.length > 1 && (
				<div className="as-options" role="group" aria-label="Question topics">
					{topics.map((name) => (
						<button
							key={name}
							type="button"
							aria-pressed={topic === name}
							onClick={() => setTopic(name)}
						>
							{name}
						</button>
					))}
				</div>
			)}
			{topics.map((name) => (
				<div key={name} hidden={name !== topic}>
					{groups[name].map(([question, answer]) => (
						<details key={question}>
							<summary>{question}</summary>
							<p>{answer}</p>
						</details>
					))}
				</div>
			))}
		</div>
	);
}
