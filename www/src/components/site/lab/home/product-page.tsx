import { cases } from './cases';
import { Copy } from './controls';
import { Illustration } from './drawings/illustration';
import { heroes } from './drawings/subjects';
import { Cases, FAQ, Frame, Hero, Section } from './frame';
import { Plate } from './plates';
import { pages } from './product-copy';
import type { Product } from './products';
import { home, products } from './products';
import './product.css';

export function ProductPage({ product }: { product: Product }) {
	const {
		title,
		intro,
		definition,
		location,
		stats,
		features,
		example,
		cases: related,
		questions,
	} = pages[product];
	const name = products[product].name;
	return (
		<Frame>
			<Hero
				title={
					<>
						{title[0]}
						<br />
						{title[1]}
					</>
				}
				drawing={
					product === 'board' ? (
						<Plate product={product} />
					) : (
						<Illustration subject={heroes[product]} />
					)
				}
			>
				{intro}
			</Hero>
			<Section className="as-half as-glance">
				<div>
					<h2>
						{
							{
								apps: 'Set access account by account.',
								agents: 'Trace calls back to each agent.',
								team: 'Share one account for as long as you choose.',
								board: 'One agent claims each task.',
							}[product]
						}
					</h2>
					{definition.map((line) => (
						<p key={line}>{line}</p>
					))}
					<code>{location}</code>
					<div>
						{product === 'apps' && (
							<a className="as-link" href={home + '/integrations'}>
								Browse integrations
							</a>
						)}
						{product === 'agents' && (
							<a className="as-link" href={home + '/connect'}>
								Find your agent
							</a>
						)}
					</div>
				</div>
				<dl>
					{stats.map(([number, label]) => (
						<div key={label}>
							<dt>{label}</dt>
							<dd>{number}</dd>
						</div>
					))}
				</dl>
			</Section>
			<Section className="as-grid as-features">
				{features.map(([heading, copy]) => (
					<article key={heading}>
						<h3>{heading}</h3>
						<p>{copy}</p>
					</article>
				))}
			</Section>
			<Section band className="as-half as-example">
				<div>
					<h2>{example.title}</h2>
					<p>{example.description}</p>
				</div>
				<figure>
					<figcaption>
						Example · {example.label}
						{'code' in example && (
							<Copy text={example.code} label="Copy script" />
						)}
					</figcaption>
					{'code' in example ? (
						<pre>
							<code>{example.code}</code>
						</pre>
					) : (
						<dl>
							{example.fields.map(([label, value]) => (
								<div key={label}>
									<dt>{label}</dt>
									<dd>{value}</dd>
								</div>
							))}
						</dl>
					)}
					{product === 'agents' && (
						<table className="as-call">
							<thead>
								<tr>
									<th>Action</th>
									<th>Status</th>
									<th>When</th>
								</tr>
							</thead>
							<tbody>
								<tr>
									<td>
										Updated an issue <span>Checkout</span>
									</td>
									<td>Done</td>
									<td>Yesterday</td>
								</tr>
							</tbody>
						</table>
					)}
				</figure>
			</Section>
			<Cases jobs={cases.filter((job) => related.includes(job.slug))} />
			<FAQ groups={{ [name]: questions }} />
		</Frame>
	);
}
