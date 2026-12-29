export function SkeletonLine({ className = '' }: { className?: string }) {
	return (
		<span
			className={`block h-2 rounded-full bg-foreground/5 ${className}`}
			aria-hidden
		/>
	);
}
