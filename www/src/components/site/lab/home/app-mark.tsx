export function AppMark({ id }: { id: string }) {
	return (
		<i
			aria-hidden="true"
			className="as-mark"
			style={{
				backgroundImage: 'url(/plugin-icons/' + id + '?theme=light&v=4)',
			}}
		/>
	);
}
