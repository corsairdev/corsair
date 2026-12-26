import { agentLogo } from '../kit/agent-mark';
import { Badge, Datum, edge, Plate } from './desk-drawings';
import { Trace } from './drawing';
import { blue, paper, repeat, ring } from './line';

export function ConnectDrawing() {
	return (
		<Plate label="One plug branches into four leads for Claude, ChatGPT, Cursor and Codex.">
			<Datum half={252} top={48} />
			<Trace at={100} length={395} duration={850}>
				<g fill={paper} strokeWidth={edge}>
					<path d="M-252 165H-197V213H-252ZM-197 154H-109L-93 170V208L-109 224H-197Z" />
					<path d="M-93 173L-58 178V200L-93 205ZM-58 182H-19V196H-58Z" />
				</g>
				<path d="M-236 173h11v8h-11ZM-236 197h11v8h-11ZM-188 154V224M-84 175V203M-76 176V202M-68 177V201" />
			</Trace>
			<Trace at={490} length={90}>
				<g
					transform="translate(-145 189) rotate(-35)"
					strokeWidth="4"
					strokeLinecap="round"
				>
					<path d="M-4 -10H-14A10 10 0 0 0 -14 10H-4M4 -10H14A10 10 0 0 1 14 10H4M-10 0H10" />
				</g>
			</Trace>
			<Trace at={430} length={238}>
				<g fill={paper} strokeWidth={edge}>
					<rect x="-19" y="159" width="48" height="60" rx="7" />
				</g>
				<path d="M-11 159V219M20 159V219" />
			</Trace>
			{['claude', 'chatgpt', 'cursor', 'codex'].map((agent, i) => {
				const y = 75 + i * 76;
				const upper = i < 2;
				const at = 620 + i * 130;
				return (
					<g key={agent}>
						<Trace at={at} length={345}>
							<g
								transform={upper ? undefined : 'translate(0 378) scale(1 -1)'}
								strokeWidth={edge}
								fill={paper}
							>
								<path
									d={
										i === 0 || i === 3
											? 'M29 163C78 163 44 70 108 70V80C56 80 90 173 29 173Z'
											: 'M29 177C70 177 55 146 108 146V156C63 156 78 187 29 187Z'
									}
								/>
							</g>
						</Trace>
						<g transform={`translate(171 ${y})`}>
							<Trace at={at + 310} length={300}>
								<g fill={paper} strokeWidth={edge}>
									<path d="M-63 -9L-35 -14V14L-63 9ZM-35 -18L-26 -27H44V27H-26L-35 18Z" />
									<path d="M44 -15H77Q81 -15 81 -11V11Q81 15 77 15H44Z" />
								</g>
								<path d="M-55 -10V10M-48 -12V12M-41 -13V13M36 -27V27M73 -15V15" />
							</Trace>
							<Trace at={at + 555} length={147}>
								<Badge
									id={agentLogo(agent)}
									size={agent === 'chatgpt' ? 44 : 31}
								/>
							</Trace>
						</g>
					</g>
				);
			})}
		</Plate>
	);
}

export function SkillsDrawing({ report = false }: { report?: boolean }) {
	return (
		<Plate
			label={
				report
					? 'A signup report card in the skills box.'
					: 'A daily calendar brief in the skills box.'
			}
		>
			<Datum half={190} top={42} />
			<Trace at={110} length={1120} duration={840}>
				<g fill={paper} strokeWidth={edge}>
					<path d="M-190 207L-166 138H166L190 207V330H-190Z" />
					<path d="M-155 206V125H155V206Z" />
					<path d="M-161 206V148H161V206Z" />
				</g>
			</Trace>
			<g transform="translate(-8 56) rotate(-6)">
				<Trace at={430} duration={820} length={918}>
					<g fill={paper} strokeWidth={edge}>
						<rect x="-132" width="264" height="188" rx="5" />
					</g>
					<path d="M-132 32H132M-132 38H132" />
				</Trace>
				<Trace at={990} length={225}>
					<g transform="translate(-91 74)">
						{report ? (
							<path
								fill={blue}
								stroke="none"
								d="M-16 15V2h8v13ZM-4 15V-7h8v22ZM8 15V-15h8v30Z"
							/>
						) : (
							<Badge id="googlecalendar" />
						)}
					</g>
					<path d="M-109 105H107" opacity=".65" />
				</Trace>
				<Trace at={1160} length={94} duration={780}>
					<text
						x="-54"
						y="83"
						fill="currentColor"
						stroke="none"
						fontSize="26"
						fontWeight="600"
						fontFamily="var(--font-body)"
					>
						{report ? 'Signups' : 'Daily brief'}
					</text>
				</Trace>
			</g>
			<Trace at={720} length={1040}>
				<g fill={paper} strokeWidth={edge}>
					<path d="M-168 213V178H33L40 157H103L110 178H168V213Z" />
					<path d="M-175 213V190H175V213Z" />
					<path d="M-190 207H190V330H-190Z" />
				</g>
				<path d="M-190 217H190M-190 320H190" />
			</Trace>
			<Trace at={1070} length={410}>
				<g strokeWidth={edge}>
					<rect x="-84" y="240" width="168" height="57" rx="4" />
					<path d="M-61 246H61V291H-61Z" />
				</g>
				<path d={ring(-73, 269, 3) + ring(73, 269, 3)} />
				<g
					fill={blue}
					stroke="none"
					fontFamily="var(--font-body)"
					fontWeight="600"
					textAnchor="middle"
				>
					<text y="278" fontSize="28">
						Skills
					</text>
				</g>
			</Trace>
		</Plate>
	);
}

export function PaidApisDrawing() {
	return (
		<Plate label="A single prepaid card holds credits for Exa, Firecrawl and Deepgram.">
			<Datum half={210} top={63} />
			<g transform="translate(0 196) rotate(-6)">
				<Trace at={110} length={1270} duration={980}>
					<g fill={paper} strokeWidth={edge}>
						<rect x="-198" y="-114" width="396" height="228" rx="20" />
					</g>
					<path d="M-198 4H198M-198 84H198" />
				</Trace>
				<Trace at={540} length={250}>
					<rect
						x="-166"
						y="-81"
						width="76"
						height="57"
						rx="10"
						strokeWidth={edge}
					/>
					<path d="M-145 -81L-139 -67V-38L-145 -24M-111 -81L-117 -67V-38L-111 -24M-166 -62H-139M-166 -44H-139M-117 -62H-90M-117 -44H-90M-139 -67H-117M-139 -38H-117" />
					<path
						d={repeat(
							4,
							(i) =>
								`M${-70 + 9 * i} ${-60 - 5 * i}q${6 + 4 * i} ${7 + 5 * i} 0 ${14 + 10 * i}`,
						)}
						strokeLinecap="round"
						strokeWidth="3.4"
					/>
					<g
						fill={blue}
						stroke="none"
						fontFamily="var(--font-body)"
						fontWeight="600"
					>
						<text x="166" y="-41" fontSize="39" textAnchor="end">
							Credits
						</text>
					</g>
				</Trace>
				{['exa', 'firecrawl', 'deepgram'].map((app, i) => (
					<g key={app} transform={`translate(${(i - 1) * 118} 44)`}>
						<Trace at={830 + i * 155} length={150}>
							<g transform="scale(1.27)">
								<Badge id={app} size={app === 'firecrawl' ? 32 : 27} />
							</g>
						</Trace>
					</g>
				))}
			</g>
		</Plate>
	);
}

// The beam leans to the side with more on it: below zero is the left pan.
export function CompareDrawing({
	lean = 0,
	marks,
}: {
	lean?: number;
	// What lies in each pan: a file, or an app's mark.
	marks?: readonly [left: string, right: string];
}) {
	const turn = Math.max(-3, Math.min(3, lean)) * 3.4;
	const drop = Math.sin((turn * Math.PI) / 180) * 166;
	return (
		<Plate label="Two pans hang side by side on a balanced scale.">
			<Datum half={241} top={56} />
			<Trace at={120} length={640} duration={880}>
				<g fill={paper} strokeWidth={edge}>
					<path d="M-10 93H10L15 276H-15Z" />
					<path d="M-24 265H24V278H-24ZM-15 278Q-17 301 -65 308H65Q17 301 15 278Z" />
					<path d="M-80 330V319L-69 308H69L80 319V330Z" />
					<path d="M-9 80V65A9 9 0 0 1 9 65V80Z" />
				</g>
				<path d="M-80 319H80M-5 113L-8 265M-24 271H24" />
			</Trace>
			<g
				className="cmp-lean"
				style={{ transformOrigin: '0px 95px', transform: `rotate(${turn}deg)` }}
			>
				<Trace at={470} length={720} duration={810}>
					<g fill={paper} strokeWidth={edge}>
						<path d="M-166 88Q-69 94 0 79Q69 94 166 88V100Q69 99 0 111Q-69 99 -166 100Z" />
						<circle cy="95" r="21" />
						<circle cy="95" r="9" />
					</g>
				</Trace>
			</g>
			{[-166, 166].map((x, i) => (
				<g
					key={x}
					className="cmp-lean"
					style={{
						transform: `translate(${x}px, ${(94 + (i ? drop : -drop)).toFixed(1)}px)`,
					}}
				>
					<Trace at={830} length={213}>
						<path
							d="M-68 128L0 10L68 128M0 10V128"
							strokeWidth="var(--desk-edge, 2)"
						/>
						<g fill={paper} strokeWidth={edge}>
							<circle r="11" />
							<circle r="4" />
						</g>
					</Trace>
					{marks && (
						<Trace at={1000} length={150}>
							<g transform="translate(0 100)">
								<Badge id={marks[i]} size={30} />
							</g>
						</Trace>
					)}
					<Trace at={1060} length={350}>
						<g fill={paper} strokeWidth={edge}>
							<path d="M-70 136Q-49 175 0 175Q49 175 70 136Z" />
							<rect x="-75" y="127" width="150" height="9" rx="4" />
						</g>
						<path d="M-51 147Q-31 166 0 166" />
					</Trace>
				</g>
			))}
		</Plate>
	);
}

export function PlanMark({ level }: { level: number }) {
	return (
		<svg
			className="ae-platform as-draft"
			viewBox="0 0 96 48"
			width="96"
			aria-hidden="true"
			strokeWidth="1.35"
		>
			{[0, 1, 2, 3].slice(0, level + 1).map((i) => (
				<g key={i} transform={`translate(48 ${30 - i * 7})`}>
					<path d="M-23 0V7A23 7 0 0 0 23 7V0" />
					<path d="M-16 5V12M-12 6V13M-8 7V14" />
					{i === level && (
						<>
							<ellipse rx="23" ry="7" />
							<ellipse rx="17" ry="4" strokeWidth="1" />
						</>
					)}
				</g>
			))}
		</svg>
	);
}
