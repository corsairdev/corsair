import { Badge, Datum, edge, Plate } from '../drawing/desk-drawings';
import { Trace } from '../drawing/drawing';
import { blue, paper, polar, repeat, ring, ticks } from '../drawing/line';
import { agentLogo } from '../kit/agent-mark';

function Screw({
	x,
	y,
	angle = -35,
}: {
	x: number;
	y: number;
	angle?: number;
}) {
	return (
		<path
			transform={`translate(${x} ${y}) rotate(${angle})`}
			d={ring(0, 0, 5.5) + 'M-5 0H5'}
		/>
	);
}

export function SignInDrawing() {
	return (
		<Plate label="An entry buzzer with one push button beside three nameplates for Gmail, Slack and GitHub.">
			<Datum half={214} top={66} />
			<Trace at={110} length={1380} duration={970}>
				<g strokeWidth={edge} fill={paper}>
					<path d="M-214 83L-197 66H197L214 83V313L197 330H-197L-214 313Z" />
				</g>
				<path d="M-206 86L-194 74H194L206 86V310L194 322H-194L-206 310Z" />
				<path
					className="as-detail"
					d="M-214 83L-206 86M-197 66L-194 74M197 66L194 74M214 83L206 86M214 313L206 310M197 330L194 322M-197 330L-194 322M-214 313L-206 310"
				/>
			</Trace>
			<Trace at={530} length={260}>
				<Screw x={-188} y={92} />
				<Screw x={188} y={92} angle={25} />
				<Screw x={-188} y={304} angle={71} />
				<Screw x={188} y={304} />
				<path d="M18 74V322M24 74V322" />
				<path
					d={repeat(5, (i) => `M${76 + i * 17} 91v16m0 182v16`)}
					strokeWidth="4"
					strokeLinecap="round"
				/>
			</Trace>
			{['Gmail', 'Slack', 'GitHub'].map((name, i) => (
				<g key={name} transform={`translate(-85 ${127 + i * 71})`}>
					<Trace at={460 + i * 145} length={490}>
						<g strokeWidth={edge} fill={paper}>
							<path d="M-94 -19Q-86 -19 -86 -28H86Q86 -19 94 -19V19Q86 19 86 28H-86Q-86 19 -94 19Z" />
						</g>
						<path d="M-82 -18V18M82 -18V18" />
					</Trace>
					<Trace at={960 + i * 145} length={150}>
						<g transform="translate(-49 0)">
							<Badge id={name.toLowerCase()} />
						</g>
						<g
							fill={blue}
							stroke="none"
							fontFamily="var(--font-body)"
							fontSize="25"
							fontWeight="600"
						>
							<text x="-15" y="9">
								{name}
							</text>
						</g>
					</Trace>
				</g>
			))}
			<g transform="translate(110 198)">
				<Trace at={690} length={455} duration={850}>
					<g fill={paper} strokeWidth={edge}>
						<circle r="72" />
						<circle r="57" />
						<circle r="49" />
					</g>
					<path d="M-39 0A39 39 0 0 1 -8 -38M37 12A39 39 0 0 1 26 29" />
					<Screw x={0} y={-64} angle={43} />
					<Screw x={0} y={64} angle={14} />
				</Trace>
				<Trace at={1330}>
					<g
						fontSize="23"
						fontWeight="600"
						letterSpacing="1.6"
						textAnchor="middle"
						stroke="none"
						fill={blue}
					>
						<text y="8">PUSH</text>
					</g>
				</Trace>
			</g>
		</Plate>
	);
}

const papers = [
	['gmail', -218, 110, -17],
	['slack', -156, 79, -10],
	['linear', -91, 60, -2],
	['googledrive', -21, 45, 7],
] as const;

export function SearchDrawing() {
	return (
		<Plate label="A magnifying glass picks out the name Acme on a fan of Gmail, Slack, Linear and Drive papers.">
			<Datum half={218} top={45} />
			{papers.map(([id, x, y, tilt], i) => (
				<g key={id} transform={`translate(${x} ${y}) rotate(${tilt})`}>
					<Trace at={100 + i * 170} length={860} duration={810}>
						<g fill={paper} strokeWidth={edge}>
							<path d="M0 0H151L184 33V228H0Z" />
							<path d="M151 0V33H184Z" />
						</g>
						<path d="M17 69H166M17 94H152M17 116H163M17 138H152M17 172H165M17 194H120" />
						<path className="as-detail" d="M68 25H128M68 36H105" />
					</Trace>
					<Trace at={560 + i * 155} length={145}>
						<g transform="translate(36 35)">
							<Badge id={id} />
						</g>
					</Trace>
				</g>
			))}
			<g transform="translate(45 188)">
				<Trace at={920} length={570} duration={830}>
					<g strokeWidth={edge} fill={paper}>
						<g transform="rotate(36)">
							<path d="M79 -10H123V10H79Z" />
							<path d="M108 -16L197 -21A21 21 0 1 1 197 21L108 16Z" />
							<rect x="103" y="-19" width="17" height="38" rx="3" />
							<path d="M127 -10L194 -14Q205 -14 209 -6" strokeWidth="1.5" />
							<path d="M111 -19V19M94 -10V10" strokeWidth="1.5" />
						</g>
						<circle r="88" />
						<circle r="77" />
					</g>
					<path
						className="as-detail"
						d="M-82 0A82 82 0 0 1 0 -82M82 0A82 82 0 0 1 0 82"
					/>
				</Trace>
				<g transform="rotate(7)">
					<Trace at={1250} length={153}>
						<path d="M-67 -37H67M-72 25H72M-50 58H50" strokeWidth={edge} />
					</Trace>
					<Trace at={1440} length={190} duration={740}>
						<g
							strokeLinecap="round"
							strokeWidth="3.4"
							transform="translate(-54 10) skewX(-9)"
						>
							<path d="M0 0L13 -36Q15 -41 17 -34L26 0M3 -13H23M45 -19C44 -29 30 -18 31 -6Q32 4 46 -3" />
							<path d="M52 -22L52 0C54 -22 67 -33 66 -12L65 -1C70 -24 82 -31 81 -12L81 0M89 -10C110 -11 103 -29 94 -20C85 -11 87 6 106 -3" />
						</g>
					</Trace>
				</g>
			</g>
		</Plate>
	);
}

function Tray({ id, x, at }: { id: string; x: number; at: number }) {
	return (
		<g transform={`translate(${x} 330)`}>
			<Trace at={at} length={675} duration={840}>
				<g fill={paper} strokeWidth={edge}>
					<path d="M-114 -67L-95 -127H95L114 -67V-7H-114Z" />
					<path d="M-95 -127V-88L-114 -27M95 -127V-88L114 -27M-95 -88H95" />
					<path d="M-104 -7V0H-72V-7M104 -7V0H72V-7" />
				</g>
				<path d="M-93 -120H93" />
			</Trace>
			<Trace at={at + 315} length={595}>
				<g fill={paper} strokeWidth={edge}>
					<path d="M-114 -67H-71C-57 -67 -60 -53 -44 -53H44C60 -53 57 -67 71 -67H114V-7H-114Z" />
					<path
						fill="none"
						d="M-114 -60H-71C-61 -60 -61 -46 -44 -46H44C61 -46 61 -60 71 -60H114M-114 -14H114"
						strokeWidth="1.5"
					/>
					<rect x="-39" y="-60" width="78" height="48" rx="6" />
				</g>
				<path d={ring(-31, -36, 3) + ring(31, -36, 3)} />
			</Trace>
			<Trace at={at + 550} length={145}>
				<g transform="translate(0 -36)">
					<Badge id={id} />
				</g>
			</Trace>
		</g>
	);
}

export function FilesDrawing() {
	return (
		<Plate label="A folder marked Q4 passes from the Google Drive tray to the Slack tray.">
			<Datum half={244} top={41} />
			<Tray x={-130} id="googledrive" at={100} />
			<Tray x={130} id="slack" at={380} />
			<g transform="translate(-15 117) rotate(9)">
				<Trace at={630} length={630} duration={800}>
					<g fill={paper} strokeWidth={edge}>
						<path d="M-98 62V-54Q-98 -60 -92 -60H-42L-29 -44H91Q98 -44 98 -37V62Z" />
						<path d="M-84 36V-36L79 -58L89 24Z" />
						<path d="M-79 41V-33H62L81 -14V32Z" />
						<path d="M62 -33V-14H81" />
					</g>
					<path d="M-67 -23H15M-67 -13H40" />
				</Trace>
				<Trace at={915} length={612}>
					<g fill={paper} strokeWidth={edge}>
						<path d="M-98 62L-108 2Q-109 -5 -102 -5H102Q109 -5 108 2L98 62Z" />
						<path d="M-108 4H108M-99 53H99" strokeWidth="1.5" />
					</g>
					<g
						strokeWidth="var(--desk-hand, 2.35)"
						strokeLinecap="round"
						transform="translate(-78 42) skewX(-7)"
					>
						<path d="M11 -27C-5 -25 -4 5 12 0C27 -5 25 -31 11 -27ZM12 -10L24 5M37 -27L28 -9H48M43 -22L42 0" />
					</g>
				</Trace>
			</g>
			<Trace at={1130} length={200}>
				<path
					d="M-208 124L-146 113M-173 139L-127 131M-185 88L-155 83"
					strokeLinecap="round"
				/>
				<path
					strokeWidth={edge}
					d="M111 98Q192 110 196 188M177 166L196 188L209 161"
				/>
			</Trace>
		</Plate>
	);
}

const calls = [
	['09:15', 'cursor', 'github'],
	['10:40', 'chatgpt', 'gmail'],
	['10:42', 'claude', 'linear'],
];

export function HistoryDrawing() {
	return (
		<Plate label="A printer logs three calls, each with its time, the agent that made it and the app it reached.">
			<Datum half={207} top={43} />
			<Trace at={100} length={1000} duration={940}>
				<g fill={paper} strokeWidth={edge}>
					<path d="M-190 247L-169 174H154L174 247V319H-190Z" />
					<path d="M-170 319V330H-128V319M154 319V330H112V319" />
					<path d="M159.5 194H186V214H165ZM186 181H204Q211 181 211 190V218Q211 227 204 227H186Z" />
					<path d="M-174 229V204Q-174 187 -158 187H141Q158 187 158 204V229Z" />
				</g>
				<path d="M-174 204H158M-174 215H158M193 181V227M199 189H211M199 199H211M199 209H211M199 219H210" />
			</Trace>
			<g transform="translate(-8 0)">
				<Trace at={395} length={945} duration={860}>
					<g fill={paper} strokeWidth={edge}>
						<path d="M-132 237V68Q-132 43 -109 43H151L132 73V237Z" />
						<path d="M132 75V65Q132 43 151 43Q170 43 170 75Z" />
					</g>
					<path d="M-111 60V230M111 60V230M-96 112H96M-96 168H96" />
				</Trace>
				<Trace at={880} length={235}>
					{[-121, 121].map((x) => (
						<path key={x} d={repeat(9, (i) => ring(x, 67 + 18 * i, 3.5))} />
					))}
				</Trace>
				{calls.map(([time, agent, app], i) => (
					<g key={time} transform={`translate(0 ${84 + i * 56})`}>
						<Trace at={870 + i * 175} length={165}>
							<g fill={blue} stroke="none" fontSize="25" fontWeight="500">
								<text x="-94" y="9">
									{time}
								</text>
							</g>
							<g transform="translate(14 0)">
								<Badge
									id={agentLogo(agent)}
									size={agent === 'chatgpt' ? 43 : 30}
								/>
							</g>
							<g transform="translate(74 0)">
								<Badge id={app} />
							</g>
						</Trace>
					</g>
				))}
			</g>
			<Trace at={680} length={907} duration={840}>
				<g fill={paper} strokeWidth={edge}>
					<path d="M-190 247H174V319H-190Z" />
					<path d="M-165 247L-158 228H142L149 247Z" />
					<path d="M-190 308H174M-171 247V308M155 247V308" strokeWidth="1.5" />
					<rect x="-147" y="264" width="54" height="29" rx="4" />
				</g>
				<circle cx="-120" cy="285" r="3" />
				<path d="M-147 276H-93M-120 264V271M-155 237H138" />
				<path
					d={repeat(12, (i) => `M${32 + i * 9} 269v19`)}
					strokeWidth="3.6"
					strokeLinecap="round"
				/>
				<Screw x={-181} y={278} />
				<Screw x={164} y={278} angle={43} />
			</Trace>
		</Plate>
	);
}

function Gong({ side }: { side: number }) {
	return (
		<g transform={`translate(${side * 85} 98) rotate(${side * 34})`}>
			<Trace at={460 + side * 60} length={300}>
				<g strokeWidth={edge} fill={paper}>
					<path d="M-6 -46V49H6V-46ZM-10 -46V-54H10V-46Z" />
					<path d="M-56 4Q-49 -39 0 -39Q49 -39 56 4Z" />
					<rect x="-59" y="4" width="118" height="10" rx="4" />
				</g>
				<path d="M-43 -3Q-35 -26 -8 -30M-8 24H8" />
			</Trace>
		</g>
	);
}

export function RemindersDrawing() {
	return (
		<Plate label="A twin-bell clock with its little alarm dial set for nine o’clock.">
			<Datum half={145} top={44} />
			<Trace at={100} length={430} duration={800}>
				<g fill={paper} strokeWidth={edge}>
					<path d="M-58 288L-88 325Q-85 330 -76 330L-35 302ZM58 288L88 325Q85 330 76 330L35 302Z" />
					<path d="M-51 119V98C-51 26 51 26 51 98V119H44V98C44 36 -44 36 -44 98V119Z" />
					<path d="M-4 104L-9 70H-2L4 104Z" />
					<rect
						x="-22"
						y="63"
						width="32"
						height="13"
						rx="3"
						transform="rotate(-8 -6 69)"
					/>
				</g>
			</Trace>
			<Gong side={-1} />
			<Gong side={1} />
			<g transform="translate(0 205)">
				<Trace at={280} length={715} duration={980}>
					<g fill={paper} strokeWidth={edge}>
						<circle r="113" />
						<circle r="99" />
					</g>
					<circle r="106" className="as-detail" />
				</Trace>
				<Trace at={860} length={470} duration={970}>
					<path d={ticks(0, 0, 93, 60)} strokeWidth="2" />
					<g
						fontSize="25"
						textAnchor="middle"
						stroke="none"
						fontFamily="var(--font-body)"
						fontWeight="600"
						fill={blue}
					>
						<text y="-53">12</text>
						<text x="66" y="9">
							3
						</text>
						<text x="-66" y="9">
							9
						</text>
					</g>
					<circle cy="48" r="24" />
					<path
						d={repeat(
							12,
							(i) => `M${polar(0, 48, 21, 30 * i)}L${polar(0, 48, 18, 30 * i)}`,
						)}
					/>
					<path
						d="M0 48H-13M0 48V34"
						strokeWidth={edge}
						strokeLinecap="round"
					/>
				</Trace>
				<Trace at={1120} length={190}>
					<g fill={paper} strokeWidth={edge}>
						<path d="M-3 5V-64L0 -76L3 -64V5Z" transform="rotate(48)" />
						<path d="M-5 4V-43L0 -54L5 -43V4Z" transform="rotate(-56)" />
						<circle r="9" />
					</g>
					<path d="M10 -14L-47 65" />
					<circle r="3.5" />
				</Trace>
			</g>
			<Trace at={1300} length={110}>
				<g strokeLinecap="round" strokeWidth={edge}>
					<path d="M-172 65Q-192 81 -190 105M-185 51Q-212 71 -209 102" />
					<path d="M172 67Q187 79 187 101M186 53Q208 72 206 106" />
				</g>
			</Trace>
		</Plate>
	);
}

export function WebhooksDrawing() {
	return (
		<Plate label="A Stripe tag marked Failed pulls one end of a lever and rings the shop bell on the other.">
			<Datum half={215} top={51} />
			<Trace at={110} length={380} duration={820}>
				<g fill={paper} strokeWidth={edge}>
					<path d="M-22 51H22Q22 62 34 62V150Q22 150 22 161H-22Q-22 150 -34 150V62Q-22 62 -22 51Z" />
					<circle cy="106" r="28" />
				</g>
				<Screw x={0} y={65} />
				<Screw x={0} y={147} angle={65} />
			</Trace>
			<Trace at={375} length={670} duration={850}>
				<g transform="translate(0 106) rotate(9)">
					<g strokeWidth={edge} fill={paper}>
						<path d="M-126 -7L0 -12L126 -7V7L0 12L-126 7Z" />
						<circle cx="-126" r="14" />
						<circle cx="126" r="14" />
						<circle r="19" />
					</g>
					<path
						d={
							ring(-126, 0, 7) + ring(126, 0, 7) + ring(0, 0, 9) + 'M-5 -6L5 6'
						}
					/>
				</g>
			</Trace>
			<g transform="translate(-124 86) rotate(-13)">
				<Trace at={565} length={270}>
					<g strokeWidth={edge}>
						<rect x="-5" y="-3" width="10" height="36" rx="5" />
						<path d="M-17 62V40A17 17 0 0 1 17 40V62H9V40A9 9 0 0 0 -9 40V62Z" />
					</g>
					<g fill={paper} strokeWidth={edge}>
						<path d="M-9 167L-27 213L-17 218L4 172Z" />
						<circle cx="-22" cy="221" r="19" />
					</g>
				</Trace>
				<Trace at={740} length={630} duration={880}>
					<g fill={paper} strokeWidth={edge}>
						<path d="M-94 185C-41 151 -81 56 0 56C81 56 41 151 94 185Z" />
						<rect x="-98" y="185" width="196" height="13" rx="5" />
						<rect x="-27" y="50" width="54" height="10" rx="4" />
					</g>
					<path d="M-54 97H54M-56 105H56M-76 168H76M-83 176H83M-43 123Q-48 153 -55 159" />
					<path d="M-39 86Q-32 73 -18 71" strokeLinecap="round" />
				</Trace>
				<Trace at={1280} length={92}>
					<path
						d="M-98 118Q-122 143 -116 177M-112 105Q-144 138 -135 181M96 122Q115 143 111 170"
						strokeWidth={edge}
						strokeLinecap="round"
					/>
				</Trace>
			</g>
			<Trace at={660} length={185}>
				<path
					d="M125 126C132 151 124 175 141 206M125 126Q111 143 137 207"
					strokeWidth="2.2"
				/>
			</Trace>
			<g transform="translate(139 203) rotate(-10)">
				<Trace at={855} length={510}>
					<g fill={paper} strokeWidth={edge}>
						<path d="M-66 12L-38 -15H38L66 12V115H-66Z" />
						<circle r="8" />
					</g>
					<path d="M-55 103H55M-3 -16L0 0" />
				</Trace>
				<Trace at={1190} length={170}>
					<g transform="translate(0 37) scale(1.03)">
						<Badge id="stripe" />
					</g>
					<g
						strokeLinecap="round"
						strokeWidth="var(--desk-hand, 2.35)"
						transform="translate(-42 94) skewX(-6)"
					>
						<path d="M1 0L3 -25L19 -26M2 -14L14 -15M31 -14C20 -26 13 7 24 -1Q29 -5 31 -16L31 0M39 -16V0M39 -23V-24" />
						<path d="M48 -26Q44 6 51 -1M55 -7C73 -9 64 -23 57 -13Q50 3 66 -1M82 -14C70 -24 64 12 78 -3Q82 -10 84 -27L83 0" />
					</g>
				</Trace>
			</g>
		</Plate>
	);
}
