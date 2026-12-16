import type { ReactNode, Ref } from 'react';
import type { LevelId } from './geometry';
import { datum, LEVELS, levelMm } from './geometry';

/**
 * One stretch of the section: the copy for this stop, set beside the drawing
 * at the same height. On a phone the copy comes first and the slice under it.
 */
export function Stop({
	level,
	copy,
	drawing,
	ref,
}: {
	level: LevelId;
	copy: ReactNode;
	drawing: ReactNode;
	ref?: Ref<HTMLElement>;
}) {
	const l = LEVELS.find((x) => x.id === level);
	return (
		<section
			ref={ref}
			id={`walk-${level}`}
			className="wk-stop"
			data-stop={level}
			data-level={datum(levelMm(level))}
			data-name={l?.name}
			aria-label={l?.name}
		>
			<div className="wk-copy">
				<div className="wk-copy-in">{copy}</div>
			</div>
			{drawing}
		</section>
	);
}
