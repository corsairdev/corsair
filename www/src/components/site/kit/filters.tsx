/** The search box at the end of a row of filters. */
export function Search({
	label,
	placeholder,
	query,
	search,
}: {
	label: string;
	placeholder: string;
	query: string;
	search: (query: string) => void;
}) {
	return (
		<input
			type="search"
			autoComplete="off"
			aria-label={label}
			placeholder={placeholder}
			value={query}
			onChange={(event) => search(event.target.value)}
		/>
	);
}

/** Nothing in the list fits. One press brings all of it back. */
export const ShowEverything = ({ show }: { show: () => void }) => (
	<button type="button" className="as-link" onClick={show}>
		Clear search and filters
	</button>
);

/** Under a list that starts short: show the rest, or put it away again. */
export function ShowAll({
	total,
	first,
	all,
	show,
}: {
	total: number;
	first: number;
	all: boolean;
	show: (all: boolean) => void;
}) {
	if (total <= first) return null;
	return (
		<button
			type="button"
			className="as-copy k-all"
			aria-expanded={all}
			onClick={() => show(!all)}
		>
			{all ? 'Show fewer' : `Show all ${total}`}
		</button>
	);
}
