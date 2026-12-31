import type { ReactNode } from 'react';

// The pen drawings of the products and the SDK guides, small enough for a menu.
const drawings = {
	agents: (
		<>
			<path d="M9 18L3 51H27Q32 55 37 51H61L55 18Z" />
			<path d="M11 15Q25 12 32 18Q39 12 53 15L58 47Q42 44 32 50Q22 44 6 47Z" />
			<path
				d="M32 18V50M13 28Q20 26 27 29M12 38Q20 36 26 39M37 41Q43 38 52 39"
				strokeWidth="1.5"
			/>
			<path
				d="M15 24Q22 14 20 24L24 21L26 24M14 35Q20 29 19 35L23 33"
				strokeWidth="1.4"
				fill="none"
			/>
			<g transform="translate(38 35) rotate(29)">
				<path d="M0 0L-3 -7V-30H3V-7ZM-3 -7H3" />
				<path d="M-3 -18H3" strokeWidth="1.4" />
			</g>
		</>
	),
	team: (
		<>
			<g transform="translate(25 19) rotate(21)">
				<path d="M-3 10V41H3V38H12V32H8V28H12V23H3V10Z" />
				<circle r="13"></circle>
				<circle r="8" strokeWidth="1.5"></circle>
				<path d="M-5 16H5" />
			</g>
			<g transform="translate(45 29) rotate(-14)">
				<path d="M-11 2L-5 -4H5L11 2V27H-11Z" />
				<circle cy="3" r="2.4" strokeWidth="1.5"></circle>
				<path d="M-6 13H6M-6 19H2" strokeWidth="1.5" />
			</g>
			<path
				d="M46 32C47 19 28 11 28 20Q28 23 34 24"
				strokeWidth="1.6"
				fill="none"
			/>
		</>
	),
	board: (
		<>
			<g transform="rotate(-8 32 32)">
				<path d="M10 14H54V42Q52 53 40 56H10Z" />
				<path d="M40 56Q45 50 42 43Q49 45 54 42" />
				<path d="M18 30H45M18 37H37M18 44H29" strokeWidth="1.6" />
				<g transform="translate(30 22) rotate(25)">
					<path d="M0 0V-7" />
					<path d="M-9 -6L-5 -11V-18H5V-11L9 -6Z" />
					<rect x="-7" y="-21" width="14" height="4" rx="2"></rect>
				</g>
			</g>
		</>
	),
	approvals: (
		<>
			<path d="M16 55H58M22 59H52" strokeWidth="1.5" />
			<g transform="translate(32 42) rotate(-12)">
				<path d="M-10 -10C-1 -19 -11 -21 -11 -29C-11 -42 11 -42 11 -29C11 -21 1 -19 10 -10Z" />
				<path d="M-21 0V6H21V0M-24 0V-6Q-24 -10 -19 -10H19Q24 -10 24 -6V0Z" />
				<path d="M-6 -29Q-6 -33 -2 -34M-7 -15H7" strokeWidth="1.5" />
			</g>
		</>
	),
	agent: (
		<>
			<path d="M29 23V15H35V23M24 15V13Q24 10 32 10T40 13V15Z" />
			<path d="M7 45C11 42 10 38 12 33A21 21 0 0 1 52 33C54 38 53 42 57 45Z" />
			<path d="M7 45H57V49L60 52V55H4V52L7 49Z" />
			<path
				d="M7 49H57M17 37Q18 28 27 25M47 14L52 8M51 18L59 15"
				strokeWidth="1.6"
			/>
		</>
	),
	knowledge: (
		<>
			<path d="M57 41H12C3 41 3 55 12 55H57Q53 48 57 41Z" />
			<path d="M9 27H52C61 27 61 41 52 41H9Q13 34 9 27Z" />
			<path d="M46 28V40M36 35H15M51 46H21M32 51H13" strokeWidth="1.35" />
			<g transform="rotate(-5 10 27)">
				<path d="M55 13H13C4 13 4 27 13 27H55Q51 20 55 13Z" />
				<path d="M15 14V26M21 19H49" strokeWidth="1.4" />
				<path d="M27 19H37V34L32 30L27 34Z" />
			</g>
		</>
	),
	dashboard: (
		<>
			<path d="M23 46H41V54H23ZM26 54V60H38V54" />
			<circle cx="32" cy="27" r="23"></circle>
			<circle cx="32" cy="27" r="19" strokeWidth="1.4"></circle>
			<path
				d="M18.14 35L21.61 33 M16 27L18 27 M18.14 19L21.61 21 M24 13.14L25 14.88 M32 11L32 15 M40 13.14L39 14.88 M45.86 19L42.39 21 M48 27L46 27 M45.86 35L42.39 33"
				strokeWidth="1.65"
			/>
			<path d="M28 31L42 17" strokeWidth="2.5" />
			<circle cx="32" cy="27" r="3"></circle>
			<path d="M28 38H36" strokeWidth="1.5" />
		</>
	),
	workflow: (
		<>
			<g transform="translate(44 52) rotate(0 15 0) scale(.84 1)">
				<path d="M0 0V-33L5 -36H20V-3L15 0Z" />
				<path d="M0 -33H15V0M15 -33L20 -36M0 -16.5H15" strokeWidth="1.35" />
				<path
					d="M5.4 -25a2.1 2.1 0 1 1 4.2 0a2.1 2.1 0 1 1 -4.2 0ZM3.2 -11a1.8 1.8 0 1 1 3.6 0a1.8 1.8 0 1 1 -3.6 0ZM8.2 -5a1.8 1.8 0 1 1 3.6 0a1.8 1.8 0 1 1 -3.6 0Z"
					fill="currentColor"
					stroke="none"
				/>
			</g>
			<g transform="translate(23 52) rotate(14 15 0) scale(.84 1)">
				<path d="M0 0V-33L5 -36H20V-3L15 0Z" />
				<path d="M0 -33H15V0M15 -33L20 -36M0 -16.5H15" strokeWidth="1.35" />
				<path
					d="M5.5 -25a2 2 0 1 1 4 0a2 2 0 1 1 -4 0ZM5.5 -8a2 2 0 1 1 4 0a2 2 0 1 1 -4 0Z"
					fill="currentColor"
					stroke="none"
				/>
			</g>
			<g transform="translate(2 52) rotate(31 15 0) scale(.84 1)">
				<path d="M0 0V-33L5 -36H20V-3L15 0Z" />
				<path d="M0 -33H15V0M15 -33L20 -36M0 -16.5H15" strokeWidth="1.35" />
				<path
					d="M5.5 -25a2 2 0 1 1 4 0a2 2 0 1 1 -4 0ZM3.2 -11a1.8 1.8 0 1 1 3.6 0a1.8 1.8 0 1 1 -3.6 0ZM8.2 -5a1.8 1.8 0 1 1 3.6 0a1.8 1.8 0 1 1 -3.6 0Z"
					fill="currentColor"
					stroke="none"
				/>
			</g>
		</>
	),
	paid: (
		<>
			<path d="M5 47L11 30H53L59 47V55H5Z" />
			<path d="M5 47H59M12 40L13 36H51L52 40Z" />
			<path d="M21 40A18 18 0 1 1 43 40Z" />
			<path d="M25 38A15 15 0 0 1 32 10" strokeWidth="1.3" />
			<path
				d="M40 19C39 14 28 15 28 21C28 27 40 22 40 29C40 34 29 35 27 30M34 13V36"
				fill="none"
			/>
		</>
	),
} satisfies Record<string, ReactNode>;
export function MenuIcon({ name }: { name: keyof typeof drawings }) {
	return (
		<svg
			viewBox="0 0 64 64"
			width="52"
			aria-hidden="true"
			stroke="currentColor"
			strokeWidth="2"
			strokeLinejoin="round"
			strokeLinecap="round"
			fill="var(--background)"
		>
			{drawings[name]}
		</svg>
	);
}
