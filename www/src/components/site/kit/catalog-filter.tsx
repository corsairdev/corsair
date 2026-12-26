'use client';
import type { ComponentType } from 'react';
import { useState } from 'react';
import './catalog-filter.css';

export type CatalogFilterProps = {
	label: string;
	options: { value: string; name: string; count: number }[];
	selected: string;
	onChange: (value: string) => void;
};

const chosen = ({ options, selected }: CatalogFilterProps) =>
	(options.find((o) => o.value === selected) ?? options[0]).name;
export const nameOf = (props: CatalogFilterProps) =>
	props.label + ', ' + chosen(props);

/** What stands in the closed filter. */
export function Chosen(props: CatalogFilterProps) {
	return (
		<>
			<span>{chosen(props)}</span>
			<svg
				viewBox="0 0 16 16"
				width="16"
				height="16"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.6"
				aria-hidden="true"
			>
				<path d="M3 6l5 5 5-5" />
			</svg>
		</>
	);
}

const load = () => import('./catalog-menu');

/** A menu to pick one of many. The menu itself loads when you reach for it. */
export function CatalogFilter(props: CatalogFilterProps) {
	const [Menu, setMenu] = useState<ComponentType<CatalogFilterProps>>();
	if (Menu) return <Menu {...props} />;
	const open = () =>
		load().then(
			(module) => setMenu(() => module.CatalogMenu),
			// No connection: the button stays, and you can press it again.
			() => {},
		);
	return (
		<button
			type="button"
			className="catalog-trigger"
			aria-label={nameOf(props)}
			aria-haspopup="menu"
			aria-expanded={false}
			onPointerEnter={() => load().catch(() => {})}
			onFocus={() => load().catch(() => {})}
			onClick={open}
			onKeyDown={(e) => {
				if (e.key !== 'ArrowDown') return;
				e.preventDefault();
				open();
			}}
		>
			<Chosen {...props} />
		</button>
	);
}
