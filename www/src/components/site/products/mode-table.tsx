import type { Outcome } from '../kit/kit';
import { Tag } from '../kit/kit';
import { modes } from './access-modes';
import './mode-table.css';

const examples = ['Read a thread', 'Send an email', 'Delete a draft'];

// The four rules next to each other, with one real Gmail action of each kind.
export function ModeTable() {
	return (
		<table className="mode-table" aria-label="Gmail actions by rule">
			<thead>
				<tr>
					<th scope="col">Rule</th>
					{examples.map((name) => (
						<th key={name} scope="col">
							{name}
						</th>
					))}
				</tr>
			</thead>
			<tbody>
				{modes.map(({ name, actions }) => (
					<tr key={name}>
						<th scope="row">{name}</th>
						{actions.map((result, i) => (
							<td key={examples[i]}>
								<Tag>{result as Outcome}</Tag>
							</td>
						))}
					</tr>
				))}
			</tbody>
		</table>
	);
}
