import { box, repeat, ring } from '../drawing/line';

// Each miniature uses the fictional example from the corresponding guide.
const prints: Record<string, [string, string]> = {
	'morning-brief': [
		box(9, 15, 61, 52) +
			'M9 29H70M23 9V21M55 9V21M20 41H27M36 41H43M52 41H59M20 54H27M52 54H59',
		ring(39, 54, 7),
	],
	'meeting-follow-ups': [
		'M24 13H13V71H66V13H55M24 21V10H32Q39 -1 47 10H55V21Z M36 37H56M36 54H50' +
			box(21, 49, 9, 9),
		'M19 35L24 40L32 30',
	],
	'document-inbox': [
		'M17 8H50L63 21V71H17ZM50 8V21H63M26 29H53M26 38H48M26 55H42',
		'M25 46H55M25 49H54',
	],
	'inbox-cleanup': [
		box(8, 23, 63, 42) + 'M8 23L40 49L71 23M8 65L30 41M71 65L49 41',
		'M14 16H65M19 10H60',
	],
	'daily-signups-report': [
		ring(33, 24, 13) + 'M9 66V58C9 35 57 35 57 58V66ZM15 66V58M51 66V58',
		'M62 24V42M53 33H71',
	],
	'revenue-digest': [
		'M17 8H63V71L55 65L47 71L39 65L31 71L23 65L17 71ZM26 20H43M26 30H38M49 20H54M49 30H54M24 39H56',
		'M26 50H54M26 54H54',
	],
	'churn-watch': [
		'M9 9V68H73M9 24H15M9 45H15' + box(23, 16, 14, 52),
		box(48, 47, 14, 21) + repeat(4, (i) => 'M48 ' + (55 + 4 * i) + 'l8 -8'),
	],
	'weekly-traffic-report': [
		ring(40, 40, 30) + 'M40 10V40L11.47 49.27',
		'M40 16A24 24 0 1 1 17.17 47.42',
	],
	'inbox-to-crm': [
		box(5, 17, 70, 46) +
			ring(25, 34, 7) +
			'M13 53C13 40 37 40 37 53ZM45 30H66M45 39H60',
		'M45 50H65',
	],
	'lead-list': [
		'M6 67H74M14 67V19L42 10V67M42 27H65V67M23 67V53H33V67' +
			repeat(3, (i) => 'M22 ' + (26 + i * 9) + 'h3m6 0h3'),
		'M50 37H57M50 46H57M50 55H57',
	],
	'meeting-prep': [
		'M7 14H72V56H37L21 69V56H7Z M17 26H46M17 35H36M17 44H40',
		'M51 29C51 19 66 20 63 29C62 33 56 33 56 39' + ring(56, 45, 1),
	],
	'competitor-watch': [
		box(6, 14, 68, 52) + 'M6 27H74M14 21H16M22 21H24M16 39H46M16 52H43',
		'M12 39H51M53 52H65M59 46V58',
	],
	'team-standup': [
		ring(21, 15, 7) +
			ring(21, 65, 7) +
			ring(59, 15, 7) +
			'M21 22V58M59 22V31Q59 46 44 46H21',
		'M43 60L49 66L64 51',
	],
	'release-notes': [
		'M7 35L40 8H70V38L37 71Z' + ring(58, 20, 5),
		'M23 38L33 48L50 31',
	],
	'bug-triage': [
		'M9 10V70H73' + box(10, 37, 25, 9) + box(10, 54, 13, 9),
		box(10, 18, 61, 9) + repeat(12, (i) => 'M' + (11 + i * 5) + ' 27l5 -9'),
	],
	'signup-welcome': [
		'M8 34V71H71V34L40 56ZM8 71L31 50M71 71L48 50M18 41V9H61V41',
		'M27 20H52M27 30H43',
	],
	'health-wrapped': [
		ring(39, 40, 30) + ring(39, 40, 23),
		'M22 41H31L36 29L43 52L48 41H57',
	],
};
export function SkillPrint({ slug }: { slug: string }) {
	const print = prints[slug];
	if (!print) return null;
	const [ink, accent] = print;
	return (
		<div className="skill-print">
			<svg
				viewBox="0 0 80 80"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.65"
				strokeLinejoin="round"
				strokeLinecap="round"
				aria-hidden="true"
			>
				<path d={ink} />
				<path d={accent} stroke="var(--pen)" strokeWidth="2.4" />
			</svg>
		</div>
	);
}
