import Link from 'next/link';

import { MCP_URL } from '@/lib/site-links';

import { CopyField } from './copy-field';
import { CONCOURSES } from './data';

// The gates: a signage wall, one concourse per kind of work, a gate per app.
// The URL strip above it is the one way in to all of them.

export function GateWall() {
	return (
		<div className="tml-gates">
			<CopyField
				className="tml-url"
				label="MCP URL"
				value={MCP_URL}
				copyLabel="Copy URL"
			/>
			<div className="tml-wall">
				{CONCOURSES.map((c) => (
					<section
						key={c.code}
						className="tml-concourse"
						aria-label={`${c.name}`}
					>
						<h3 className="tml-concourse-head">
							<span className="tml-concourse-code">{c.code}</span>
							<span className="tml-concourse-name">{c.name}</span>
						</h3>
						<ul>
							{c.apps.map((app, i) => (
								<li key={app} className="tml-gate">
									<span className="tml-gate-n">
										{c.code}
										{i + 1}
									</span>
									<span className="tml-gate-app">{app}</span>
								</li>
							))}
						</ul>
					</section>
				))}
			</div>
			<p className="tml-wall-foot">
				<span>Six concourses shown, out of 1,000+ apps.</span>
				<Link href="/integrations" className="tml-link">
					Browse all apps
					<svg viewBox="0 0 16 16" aria-hidden="true">
						<path d="M2 7.25h9.2L7.4 3.4l1.06-1.06L14.1 8l-5.64 5.66L7.4 12.6l3.8-3.85H2Z" />
					</svg>
				</Link>
			</p>
		</div>
	);
}
