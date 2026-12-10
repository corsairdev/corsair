'use client';

import {
	Bar,
	BarChart,
	Cell,
	LabelList,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis,
} from 'recharts';

/**
 * Corsair MCP against Code Mode and plain MCP, one measure, one bar each.
 *
 * PLACEHOLDER: these values are made up for layout. Replace them with a
 * measured benchmark (hub bench/lug-vs-mcp) and drop SAMPLE before this
 * ships; the figure says "Sample data" on itself until then.
 *
 * Colour is highlight-against-context, not categorical: Corsair in the rust,
 * the others in ink, validated in both themes (separation and contrast pass).
 * Every bar is also named on its axis and labelled with its value.
 */

const SAMPLE = true;
const MEASURE = 'Tokens per answer';
const DATA = [
	{ name: 'Corsair MCP', value: 32_000, corsair: true },
	{ name: 'Code Mode MCP', value: 70_000, corsair: false },
	{ name: 'Plain MCP', value: 95_000, corsair: false },
];

const k = (n: number) => `${Math.round(n / 1000)}k`;

export function HomeCompare() {
	return (
		<figure className="cmp">
			<figcaption className="cmp-head">
				<span className="cmp-measure">{MEASURE}</span>
				{SAMPLE ? <span className="cmp-sample">Sample data</span> : null}
				<span className="cmp-dir">Lower is better</span>
			</figcaption>
			<div className="cmp-chart" aria-hidden="true">
				<ResponsiveContainer width="100%" height="100%">
					<BarChart
						data={DATA}
						layout="vertical"
						margin={{ top: 4, right: 56, bottom: 4, left: 4 }}
						barCategoryGap={18}
						barSize={22}
					>
						<XAxis type="number" hide domain={[0, 'dataMax']} />
						<YAxis
							type="category"
							dataKey="name"
							width={132}
							axisLine={false}
							tickLine={false}
							tick={{
								fill: 'var(--foreground)',
								fontSize: 14,
								fontFamily: 'var(--font-body)',
							}}
						/>
						<Tooltip
							cursor={{ fill: 'var(--muted)' }}
							formatter={(v) => [k(Number(v)), MEASURE]}
							contentStyle={{
								background: 'var(--card)',
								border: '1px solid var(--border)',
								borderRadius: 4,
								fontSize: 13,
							}}
							labelStyle={{ color: 'var(--foreground)', fontWeight: 600 }}
							itemStyle={{ color: 'var(--muted-foreground)' }}
						/>
						<Bar dataKey="value" radius={[0, 4, 4, 0]} isAnimationActive>
							{DATA.map((d) => (
								<Cell
									key={d.name}
									fill={d.corsair ? 'var(--primary)' : 'var(--foreground)'}
								/>
							))}
							<LabelList
								dataKey="value"
								position="right"
								formatter={(v) => k(Number(v))}
								style={{
									fill: 'var(--foreground)',
									fontSize: 13,
									fontFamily: 'var(--font-code)',
								}}
							/>
						</Bar>
					</BarChart>
				</ResponsiveContainer>
			</div>
			{/* the same numbers as a table, for screen readers */}
			<table className="sr-only">
				<caption>
					{MEASURE}
					{SAMPLE ? ' (sample data)' : ''}
				</caption>
				<tbody>
					{DATA.map((d) => (
						<tr key={d.name}>
							<th scope="row">{d.name}</th>
							<td>{k(d.value)}</td>
						</tr>
					))}
				</tbody>
			</table>
			{SAMPLE ? (
				<p className="cmp-note">
					Placeholder values for layout. Benchmark results replace them.
				</p>
			) : null}
		</figure>
	);
}
