// Sheet A-501, detail 4: the archive cabinet at 1:20. Each drawer is a folder
// of the person's repo (folder names from hub packages/gitfs layout), and the
// dashed cabinet beside it is the same repo, cloned.

import { Hatches, Leader } from './drafting';

const FOLDERS = ['memory/', 'notes/', 'people/', 'inbox/'];

function Cabinet({ x, copy }: { x: number; copy?: boolean }) {
	const top = 52;
	const h = 66;
	const gap = 6;
	const line = copy ? 'cy-hidden' : '';
	return (
		<g className={copy ? 'cy-copy' : undefined}>
			{copy ? null : (
				<>
					<rect
						x={x}
						y={44}
						width={8}
						height={300}
						fill="url(#ad-cross)"
						className="cy-earth"
					/>
					<rect
						x={x + 232}
						y={44}
						width={8}
						height={300}
						fill="url(#ad-cross)"
						className="cy-earth"
					/>
				</>
			)}
			<rect
				x={x}
				y={44}
				width={240}
				height={300}
				className={`w2 cy-nofill ${line}`}
			/>
			<rect
				x={x + 10}
				y={344}
				width={220}
				height={12}
				className={`w1 cy-nofill ${line}`}
			/>
			{FOLDERS.map((f, i) => {
				const y = top + i * (h + gap);
				return (
					<g key={f}>
						<rect
							x={x + 14}
							y={y}
							width={212}
							height={h}
							className={`w1 cy-nofill ${line}`}
						/>
						<rect
							x={x + 68}
							y={y + 12}
							width={104}
							height={22}
							className={`w05 cy-nofill ${line}`}
						/>
						<text
							x={x + 120}
							y={y + 27}
							textAnchor="middle"
							className="cy-t-log"
						>
							{f}
						</text>
						<line
							x1={x + 96}
							x2={x + 144}
							y1={y + 48}
							y2={y + 48}
							className={`w2 ${line}`}
						/>
					</g>
				);
			})}
		</g>
	);
}

export function ArchiveDetail() {
	return (
		<svg
			className="cy-svg cy-detail"
			viewBox="0 0 640 400"
			role="img"
			aria-label="Detail of the archive cabinet. Four drawers labelled memory, notes, people and inbox, each a folder of your repo. Beside it, the same cabinet drawn dashed: a full copy, wherever you clone it."
		>
			<Hatches id="ad" />
			<defs>
				<marker
					id="ad-arrow"
					viewBox="0 0 10 10"
					refX="8"
					refY="5"
					markerWidth="5"
					markerHeight="5"
					orient="auto"
				>
					<path d="M0,0 L10,5 L0,10 z" className="cy-fill" />
				</marker>
			</defs>
			<Cabinet x={40} />
			<Cabinet x={380} copy />

			<line
				x1={292}
				x2={370}
				y1={196}
				y2={196}
				className="w1 cy-route"
				markerEnd="url(#ad-arrow)"
			/>
			<text x={331} y={186} textAnchor="middle" className="cy-t-data">
				git clone
			</text>

			<text x={40} y={18} className="cy-t-label">
				One folder per drawer
			</text>
			<Leader
				d={[
					[40, 26],
					[150, 26],
					[160, 64],
				]}
			/>
			<text x={380} y={18} className="cy-t-label">
				The whole repo, wherever you clone it
			</text>

			{/* dimensions: 1:20, millimetres */}
			<g className="cy-dim">
				<line x1={20} x2={20} y1={36} y2={364} className="w05" />
				<line x1={16} y1={48} x2={24} y2={40} className="w1" />
				<line x1={16} y1={360} x2={24} y2={352} className="w1" />
				<text x={14} y={200} textAnchor="middle" transform="rotate(-90 14 200)">
					1 560
				</text>
				<line x1={32} x2={288} y1={384} y2={384} className="w05" />
				<line x1={36} y1={388} x2={44} y2={380} className="w1" />
				<line x1={276} y1={388} x2={284} y2={380} className="w1" />
				<text x={160} y={378} textAnchor="middle">
					1 200
				</text>
			</g>
		</svg>
	);
}
