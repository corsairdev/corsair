import type { ReactNode } from 'react';
import { Archive, Safe, Terminus } from '../details';
import { Frame } from '../frame';
import { Barrier, Jack } from '../instruments';
import { PlateFace } from '../plates';
import { Station } from '../station';
import { Checkpoint } from './checkpoint';
import { Departure } from './departure';
import { Sample } from './replay';
import { Arch, Junction } from './retired';
import type { Subject } from './subjects';
import { Print, subjects } from './subjects';
import './print.css';
import './gallery.css';

const newGroups: Array<[string, string, Subject[]]> = [
	[
		'connections',
		'Connections and access',
		['switchboard', 'lock', 'bridge', 'harbour'],
	],
	['work', 'Agents at work', ['tower', 'eight', 'press', 'catalogue']],
	[
		'instruments',
		'Time, search and measurement',
		['chronometer', 'lens', 'sextant', 'balance'],
	],
];
const archive: [string, string, string, ReactNode][] = [
	[
		'hall',
		'Station hall',
		'One gateway to the apps you connect.',
		<Station key="hall" />,
	],
	[
		'board',
		'Departure board',
		'Tasks move from open to claimed to done.',
		<PlateFace key="board" product="board" />,
	],
	[
		'apps',
		'App rail',
		'Several accounts on one connection.',
		<PlateFace key="apps" product="apps" />,
	],
	[
		'agents',
		'Platform signals',
		'Identify the agent behind a call.',
		<PlateFace key="agents" product="agents" />,
	],
	[
		'team',
		'Key ring',
		'Share access to one account.',
		<PlateFace key="team" product="team" />,
	],
	['jack', 'Connector', 'A single app on your link.', <Jack key="jack" />],
	['safe', 'Vault', 'Credentials stay in Corsair Cloud.', <Safe key="safe" />],
	[
		'archive',
		'Filing cabinet',
		'Find a file or a saved post.',
		<Archive key="archive" />,
	],
	[
		'arch',
		'Arch',
		'A common entrance for different apps.',
		<Arch key="arch" />,
	],
	[
		'junction',
		'Track junction',
		'One request can reach several apps.',
		<Junction key="junction" />,
	],
];
const states = ['Runs', 'Ask first', 'Blocked'];
function Old({
	id,
	name,
	meaning,
	art,
}: {
	id: string;
	name: string;
	meaning: string;
	art: ReactNode;
}) {
	return (
		<Sample
			legacy
			name={name}
			meaning={meaning}
			small={
				<svg className="as-draft" viewBox="0 0 640 390" aria-hidden="true">
					<use href={'#sample-' + id} />
				</svg>
			}
		>
			<svg className="as-draft" viewBox="0 0 640 390" aria-hidden="true">
				<g id={'sample-' + id}>{art}</g>
			</svg>
		</Sample>
	);
}
export function Gallery() {
	return (
		<Frame closing={false}>
			<div className="as-width ad-gallery">
				<h1>Drawing library.</h1>
				<p>
					Compare each full drawing with its card version. Replay runs the
					drawing once.
				</p>
				<nav aria-label="Drawing groups">
					{[
						...newGroups,
						['home', 'Homepage options'],
						['archive', 'Station series'],
					].map(([id, title]) => (
						<a key={String(id)} href={'#' + id}>
							{title}
						</a>
					))}
				</nav>
				{newGroups.map(([id, name, items]) => (
					<section key={id} id={id}>
						<h2>{name}.</h2>
						<div>
							{items.map((subject) => {
								const [, name, meaning] = subjects[subject];
								return (
									<Sample
										key={subject}
										name={name}
										meaning={meaning}
										small={<Print subject={subject} small />}
									>
										<Print subject={subject} />
									</Sample>
								);
							})}
						</div>
					</section>
				))}
				<section id="home">
					<h2>Homepage options.</h2>
					<div>
						<Sample
							name="Concourse gates"
							meaning="Strict mode lets a read through, holds a write and blocks a refund."
							small={<Barrier state="Ask first" />}
						>
							<Checkpoint states={states} />
						</Sample>
						<Old
							id="gates"
							name="Barrier details"
							meaning="The same three decisions, with just the arms and their range of travel."
							art={states.map((state, i) => (
								<g
									key={state}
									transform={`translate(${i * 213} 108) scale(.333)`}
								>
									<Barrier state={state} />
								</g>
							))}
						/>
						<Sample
							name="Departure"
							meaning="A train leaves the hall after setup."
							small={<Departure />}
						>
							<Departure />
						</Sample>
						<Old
							id="terminus"
							name="Station frontage"
							meaning="A still view of the entrance at the end of setup."
							art={<Terminus />}
						/>
					</div>
				</section>
				<section id="archive">
					<h2>Station series.</h2>
					<div>
						{archive.map(([id, name, meaning, art]) => (
							<Old key={id} id={id} name={name} meaning={meaning} art={art} />
						))}
					</div>
				</section>
			</div>
		</Frame>
	);
}
