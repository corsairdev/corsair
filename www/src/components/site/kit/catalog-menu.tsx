'use client';
import { DropdownMenu as Menu } from 'radix-ui';
import type { CatalogFilterProps } from './catalog-filter';
import { Chosen, nameOf } from './catalog-filter';
import { number } from './numbers';

/** The open menu of CatalogFilter. It loads when somebody reaches for it. */
export function CatalogMenu(props: CatalogFilterProps) {
	const { label, options, selected, onChange } = props;
	return (
		<Menu.Root modal={false} defaultOpen>
			<Menu.Trigger className="catalog-trigger" aria-label={nameOf(props)}>
				<Chosen {...props} />
			</Menu.Trigger>
			<Menu.Content
				align="end"
				sideOffset={6}
				collisionPadding={14}
				className="catalog-options"
				aria-label={label}
			>
				<Menu.RadioGroup value={selected} onValueChange={onChange}>
					{options.map(({ value, name, count }) => (
						<Menu.RadioItem
							className="catalog-option"
							key={value}
							value={value}
							textValue={name}
						>
							{name}
							<small>{number(count)}</small>
							<span>
								<Menu.ItemIndicator>✓</Menu.ItemIndicator>
							</span>
						</Menu.RadioItem>
					))}
				</Menu.RadioGroup>
			</Menu.Content>
		</Menu.Root>
	);
}
