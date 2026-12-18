import { snapshot } from './rates';

export function RateTable() {
	return (
		<table className="as-all-rates">
			<caption>
				Corsair Cloud rates ·{' '}
				<time dateTime={snapshot.date}>{snapshot.date}</time>
			</caption>
			<thead>
				<tr>
					<th>Provider</th>
					<th>Billing unit</th>
					<th>Credits</th>
				</tr>
			</thead>
			<tbody>
				{snapshot.rates.map(([provider, unit, credits]) => (
					<tr key={provider + unit}>
						<th scope="row">{provider}</th>
						<td>{unit}</td>
						<td>{credits}</td>
					</tr>
				))}
			</tbody>
		</table>
	);
}
