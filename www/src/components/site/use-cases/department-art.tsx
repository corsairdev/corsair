import type { Department } from './departments';

export function DepartmentArt({ slug }: { slug: Department['slug'] }) {
	return (
		<svg
			className="department-art"
			aria-hidden="true"
			viewBox="0 0 320 222"
			fill="var(--background)"
			stroke="currentColor"
			strokeWidth="2.6"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<path strokeWidth="1.4" d="M53 191h214m-197 6h41m12 0h83m24 0h19" />
			{slug === 'sales' && (
				<>
					<g transform="rotate(-9 130 120)">
						<rect x="56" y="44" width="150" height="132" rx="8" />
						<rect x="64" y="52" width="134" height="116" rx="4" />
						<path d="M99 57V38h15a17 17 0 0 1 34 0h15v19z" />
						<circle cx="131" cy="37" r="5" />
						<circle cx="98" cy="88" r="12" />
						<path d="M77 120q1-20 21-20t21 20zM132 84h47m-47 12h33M79 137h93m-93 13h52" />
					</g>
					<g transform="rotate(8 207 145)">
						<rect x="141" y="103" width="131" height="77" rx="5" />
						<path d="M143 178l62-52 65 52M143 105l55 43q8 6 16 0l56-43" />
					</g>
					<path d="M225 72l9-19m5 27 21-15m-14 27 21-3" />
				</>
			)}
			{slug === 'go-to-market' && (
				<>
					<g transform="rotate(-16 152 105)">
						<path d="M78 126l7 52q2 7 11 7h17l-6-56M110 138q21 7 19-14" />
						<rect x="43" y="87" width="34" height="35" rx="12" />
						<rect x="59" y="76" width="67" height="57" rx="12" />
						<path d="M111 77Q165 76 215 41v127q-50-35-104-36z" />
						<ellipse cx="215" cy="104" rx="23" ry="65" />
						<ellipse cx="216" cy="104" rx="16" ry="56" />
						<path
							d="M201 88q18 0 18 16t-18 16M76 78v53m9-53v53M122 88q34-3 57-13"
							fill="none"
						/>
						<path d="M253 83l21-10m-18 30h30m-33 20 21 11" />
					</g>
					<path d="M73 137q-37 43-2 52h108q31 0 33-13" fill="none" />
					<path d="M205 176v-15h14v15zm4-15v-8h6v8" />
				</>
			)}
			{slug === 'engineering' && (
				<>
					<rect x="43" y="31" width="234" height="145" rx="11" />
					<rect x="52" y="40" width="216" height="123" rx="4" />
					<path d="M43 176h234l20 8q0 7-13 7H36q-13 0-13-7zM125 176l6 6h58l6-6M52 62h216" />
					{[65, 76, 87].map((x) => (
						<circle key={x} cx={x} cy="51" r="2" fill="currentColor" />
					))}
					<path fill="none" d="M78 102h157M116 102q14 0 24 19t27 16h38" />
					{[82, 116, 180, 235].map((x) => (
						<circle key={x} cx={x} cy="102" r="7" />
					))}
					<circle cx="206" cy="137" r="8" />
					<path d="M225 136l6 6 14-16M93 85l-10-8m30 7v-9m21 11 10-9" />
				</>
			)}
			{slug === 'customer-success' && (
				<>
					<path d="M51 124V104a94 88 0 0 1 188 0v20h-12v-20a82 76 0 0 0-164 0v20z" />
					<rect x="38" y="100" width="39" height="55" rx="17" />
					<rect x="61" y="91" width="24" height="75" rx="11" />
					<rect x="213" y="100" width="39" height="55" rx="17" />
					<rect x="205" y="91" width="24" height="75" rx="11" />
					<path d="M236 155q0 27-31 27h-44" fill="none" />
					<rect x="134" y="173" width="40" height="17" rx="8" />
					<path d="M103 76q0-11 11-11h63q11 0 11 11v36q0 11-11 11h-30l-24 17 3-17h-12q-11 0-11-11z" />
					<path d="M130 93l11 10 20-22m87-17 13-14m-5 29 22-7m-16 23h14" />
				</>
			)}
		</svg>
	);
}
