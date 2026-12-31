import './workflow-art.css';

function App({ id, x, y }: { id: string; x: number; y: number }) {
	return (
		<image
			href={'/marks/' + id}
			x={x}
			y={y}
			width="23"
			height="23"
			data-app={id}
		/>
	);
}

export function IssueHandoff() {
	return (
		<svg className="workflow-art" viewBox="0 0 420 252" aria-hidden="true">
			<g className="wa-paper">
				<path d="M31 22H300V93H31Z" />
				<path d="M118 115H389V187H118Z" />
			</g>
			<App id="slack" x={47} y={34} />
			<text x="80" y="52" className="wa-label">
				#support
			</text>
			<text x="47" y="77">
				“Admins can’t share a folder.”
			</text>
			<path
				className="wa-route"
				d="M72 93V139Q72 151 84 151H110m-7 -7 7 7-7 7"
			/>
			<App id="linear" x={134} y={127} />
			<text x="166" y="145" className="wa-id">
				PRJ-81
			</text>
			<text x="134" y="171" className="wa-label">
				Fix sharing for admins
			</text>
			<path
				className="wa-route"
				strokeDasharray="4 4"
				d="M355 187V208Q355 220 343 220H247"
			/>
			<path className="wa-route" d="M254 213l-7 7 7 7" />
			<App id="slack" x={40} y={208} />
			<text x="72" y="226">
				Filed as <tspan className="wa-id">PRJ-81</tspan>
			</text>
		</svg>
	);
}

export function ReviewDigest() {
	return (
		<svg className="workflow-art" viewBox="0 0 420 252" aria-hidden="true">
			<path
				className="wa-paper"
				d="M57 40V24H364V40M48 49V33H373V49M38 42H382V222H38Z"
			/>
			<App id="slack" x={56} y={58} />
			<text className="wa-label" x="89" y="76">
				#engineering
			</text>
			<App id="github" x={340} y={58} />
			<path className="wa-rule" d="M56 96H364M56 151H364" />
			<g className="wa-route">
				<circle cx="66" cy="112" r="3.5" />
				<circle cx="66" cy="134" r="3.5" />
				<circle cx="80" cy="126" r="3.5" />
				<path d="M66 116v14m0-15q0 11 10 11" />
				<circle cx="66" cy="169" r="3.5" />
				<circle cx="66" cy="191" r="3.5" />
				<circle cx="80" cy="191" r="3.5" />
				<path d="M66 173v14m14 0v-13q0-5-6-5m3-4-4 4 4 4" />
			</g>
			<text className="wa-label" x="96" y="122">
				Merged last week
			</text>
			<text className="wa-count" x="361" y="133">
				7
			</text>
			<text x="96" y="141" className="wa-note">
				#318 · Jules · Approved
			</text>
			<text className="wa-label" x="96" y="180">
				Open over 3 days
			</text>
			<text className="wa-count" x="361" y="191">
				2
			</text>
			<text x="96" y="201" className="wa-note">
				#322 · Teo · Changes requested
			</text>
		</svg>
	);
}
