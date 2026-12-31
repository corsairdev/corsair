import { agentLogo } from '../kit/agent-mark';

// Three requests, each with its own app: Stripe, Gmail, GitHub.
export function KeyBox({ turn }: { turn: number }) {
	return (
		<div className="as-key-box">
			<svg
				className="as-draft as-plate"
				role="img"
				aria-label="An agent leaves a handwritten request outside a locked box. The tagged app key stays inside."
				viewBox="0 0 640 390"
				strokeWidth="2.4"
			>
				<g transform="translate(320 0)" fill="var(--background)">
					<rect x="-214" y="23" width="390" height="218" rx="10"></rect>
					<g transform="translate(176 139)">
						<path d="M-29 0V-23A29 29 0 0 1 29 -23V0" strokeWidth="9"></path>
						<rect x="-45" y="-4" width="90" height="68" rx="8"></rect>
						<path
							d="M-4 32A10 10 0 1 1 4 32L7 47H-7Z"
							fill="currentColor"
						></path>
					</g>
					<g transform="translate(-77 101) rotate(17)">
						<g className="as-key">
							<path
								d="M46 -12A48 48 0 1 0 46 12H130V42H149V28H165V42H187V-12ZM-29 0a19 19 0 1 1 38 0a19 19 0 1 1 -38 0Z"
								fillRule="evenodd"
							></path>
						</g>
					</g>
					<g transform="translate(-140 142) rotate(12)" fill="#fff">
						<path d="M-36 10L-15 -10H15L36 10V72H-36Z"></path>
						<circle cy="4" r="5"></circle>
					</g>
					<path
						d="M-94 116Q-113 96 -135 115Q-147 126 -141 146Q-126 137 -120 122"
						fill="none"
					></path>
					<g className="as-slip">
						<g transform="translate(0 317) rotate(-3)">
							<path d="M-186 -44H161Q179 -40 186 -25V44H-186Z"></path>
							<path d="M161 -44Q168 -33 165 -22Q175 -27 186 -25"></path>
							<circle cx="-134" r="31" fill="#fff"></circle>
						</g>
					</g>
					<g className="kb-turn" data-on={turn === 0}>
						<g transform="translate(-140 142) rotate(12)">
							<g transform="translate(0 40)">
								<image
									href="/marks/stripe"
									width="43"
									height="43"
									x="-21.5"
									y="-21.5"
								></image>
							</g>
						</g>
						<g className="as-slip">
							<g transform="translate(0 317) rotate(-3)">
								<g transform="translate(-134 0)">
									<image
										href={agentLogo('claude')}
										width="46"
										height="46"
										x="-23"
										y="-23"
									></image>
								</g>
								<g
									transform="translate(-19 37) skewX(-5) scale(1.65)"
									fill="none"
									strokeWidth="var(--key-ink, 2)"
									strokeLinecap="round"
								>
									<path d="M-35 -13L-33 -32M-38 -30C-21 -42 -17 -24 -34 -24L-24 -13M-21 -18C-10 -17 -13 -28 -19 -22Q-26 -9 -12 -15M-9 -8Q-8 -38 0 -32M-12 -22L-2 -23M1 -23C-2 -8 5 -9 8 -24L8 -13M14 -24L13 -13C20 -30 23 -26 22 -13M36 -22C30 -29 21 -10 31 -14Q36 -15 39 -33L36 -13"></path>
									<path d="M61 -30C57 -36 43 -28 54 -24S60 -12 48 -14M57 -36L52 -10M74 -33L65 -20L79 -21M76 -30L74 -13M95 -30C89 -39 77 -21 87 -22Q92 -22 95 -30Q94 -18 85 -13"></path>
								</g>
							</g>
						</g>
					</g>
					<g className="kb-turn" data-on={turn === 1}>
						<g transform="translate(-140 142) rotate(12)">
							<g transform="translate(0 40)">
								<image
									href="/marks/gmail"
									width="48"
									height="48"
									x="-24"
									y="-24"
								></image>
							</g>
						</g>
						<g className="as-slip">
							<g transform="translate(0 317) rotate(-3)">
								<g transform="translate(-134 0)">
									<image
										href={agentLogo('chatgpt')}
										width="65"
										height="65"
										x="-32.5"
										y="-32.5"
									></image>
								</g>
								<g
									transform="translate(-19 37) skewX(-5) scale(1.65)"
									fill="none"
									strokeWidth="var(--key-ink, 2)"
									strokeLinecap="round"
								>
									<path d="M-23 -33L-36 -32L-37 -13L-24 -14M-36 -22L-27 -23M-20 -23L-21 -13C-16 -27 -12 -27 -13 -14C-8 -28 -4 -27 -5 -13M9 -22C4 -30 -6 -10 3 -14Q8 -16 10 -24L10 -13M16 -23L15 -13M17 -30L17 -29M23 -33L22 -16Q22 -12 25 -14"></path>
									<path d="M35 -13L38 -33L44 -19L53 -33L54 -13M68 -22C63 -30 52 -10 62 -14Q66 -15 69 -24L69 -13M74 -24Q74 -4 83 -23C84 -12 81 -3 74 -7M96 -22C91 -29 81 -10 90 -14Q95 -16 97 -24L97 -13"></path>
								</g>
							</g>
						</g>
					</g>
					<g className="kb-turn" data-on={turn === 2}>
						<g transform="translate(-140 142) rotate(12)">
							<g transform="translate(0 40)">
								<image
									href="/marks/github"
									width="48"
									height="48"
									x="-24"
									y="-24"
								></image>
							</g>
						</g>
						<g className="as-slip">
							<g transform="translate(0 317) rotate(-3)">
								<g transform="translate(-134 0)">
									<image
										href={agentLogo('cursor')}
										style={{ filter: 'invert(1)' }}
										width="46"
										height="46"
										x="-23"
										y="-23"
									></image>
								</g>
								<g
									transform="translate(-19 37) skewX(-5) scale(1.65)"
									fill="none"
									strokeWidth="var(--key-ink, 2)"
									strokeLinecap="round"
								>
									<path d="M-22 -30C-30 -41 -47 -9 -30 -13Q-26 -14 -23 -17M-16 -33L-18 -16Q-18 -12 -15 -14M-6 -24C-13 -24 -15 -12 -8 -13C-2 -14 0 -24 -6 -24M10 -23C6 -27 -1 -21 6 -19S9 -11 1 -14M15 -18C26 -17 23 -28 17 -22Q10 -9 24 -15"></path>
									<path d="M40 -32L36 -13M47 -33L43 -13M33 -25L50 -26M32 -19L49 -20M53 -28C57 -37 71 -33 62 -23L53 -13L67 -14M71 -27L78 -33L76 -13M94 -33L85 -20L99 -21M96 -30L94 -13"></path>
								</g>
							</g>
						</g>
					</g>
				</g>
			</svg>
		</div>
	);
}
