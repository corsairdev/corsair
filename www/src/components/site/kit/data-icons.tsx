function block(name: string) {
	switch (name) {
		case 'Corsair People':
			return (
				<>
					<path d="M2.4 19.8C2.4 15.8 6.6 12.8 12 12.8S21.6 15.8 21.6 19.8C21.6 21.2 20.6 22 19.3 22H4.7C3.4 22 2.4 21.2 2.4 19.8Z" />
					<circle cx="12" cy="6.1" r="4.9" fill="var(--primary)" />
				</>
			);
		case 'Corsair Phone':
			return (
				<>
					<path d="M2.3 8.2L7.9 6.5L9.2 8.4L7.6 10.3Q9.6 14.4 13.7 16.4L15.6 14.8Q16.6 14 17.8 14.4L21 15.7Q22.4 16.2 22.2 17.8L21.9 20.2Q21.6 22.4 18.9 22.1C11.4 21.3 4.3 15.6 2.3 8.2Z" />
					<path
						d="M2.3 8.2Q1.9 6.7 1.8 5Q1.6 2.5 3.9 2.1L6.2 1.8Q7.8 1.6 8.4 3.1L9.6 6.2Q10 7.4 9.2 8.4L7.6 10.3Z"
						fill="var(--primary)"
					/>
				</>
			);
		case 'Corsair Social':
			return (
				<>
					<path d="M12 3C6 3 1.5 6.6 1.5 11.5C1.5 14.1 2.8 16.4 5 18L4 21.2Q3.7 22.4 5 22L10 19.8C16.8 20.7 22.5 16.8 22.5 11.5L22.4 10.5A5.8 5.8 0 0 1 13.8 3.1Z" />
					<circle cx="19" cy="5.5" r="3.9" fill="var(--primary)" />
				</>
			);
		case 'Corsair X':
			return (
				<>
					<path d="M2.2 3H8.8L21.8 21H15.2Z" />
					<path
						d="M18.3 3H21.1L14.7 10.5L13.3 8.6ZM9.9 12.9L11.3 14.8L5.9 21H3.1Z"
						fill="var(--primary)"
					/>
				</>
			);
		default:
			return null;
	}
}

export function DataIcon({ name }: { name: string }) {
	return (
		<svg
			viewBox="0 0 24 24"
			width="24"
			height="24"
			fill="var(--foreground)"
			aria-hidden="true"
		>
			{block(name)}
		</svg>
	);
}
