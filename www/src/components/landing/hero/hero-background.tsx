export function HeroBackground() {
	return (
		<div
			className="pointer-events-none absolute inset-0 overflow-hidden"
			aria-hidden
		>
			<div
				className="absolute inset-[-40px] opacity-100 transition-opacity duration-[1000ms]"
				style={{
					background: `radial-gradient(ellipse 90% 70% at 50% -10%, rgba(74, 56, 245, 0.04) 0%, transparent 60%),
					             radial-gradient(ellipse 70% 60% at 50% 50%, color-mix(in oklab, var(--background) 60%, transparent) 0%, transparent 80%)`,
				}}
			/>

			<svg
				className="absolute inset-0 h-full w-full"
				viewBox="0 0 1200 800"
				preserveAspectRatio="xMidYMid slice"
				xmlns="http://www.w3.org/2000/svg"
			>
				<path
					className="path-flow-1"
					d="M-50 420 C 200 280, 400 520, 650 380 S 1100 300, 1250 450"
					fill="none"
					stroke="var(--primary)"
					strokeWidth="2"
					strokeDasharray="6 8"
					opacity="0.35"
				/>
				<path
					className="path-flow-2"
					d="M-80 520 C 250 400, 500 600, 750 480 S 1150 380, 1280 560"
					fill="none"
					stroke="var(--primary)"
					strokeWidth="1.5"
					strokeDasharray="4 10"
					opacity="0.25"
				/>
				<path
					className="path-flow-3"
					d="M100 650 C 350 500, 550 700, 800 580 S 1050 450, 1200 620"
					fill="none"
					stroke="color-mix(in oklab, var(--primary) 70%, transparent)"
					strokeWidth="1"
					strokeDasharray="3 12"
					opacity="0.2"
				/>
			</svg>
		</div>
	);
}
