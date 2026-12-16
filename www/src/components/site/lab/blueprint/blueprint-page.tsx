import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';

import { AppsSheet } from './apps-sheet';
import { CloseSheet } from './close-sheet';
import { ElevationSheet } from './elevation-sheet';
import { MemorySheet } from './memory-sheet';
import { ModesSheet } from './modes-sheet';
import { PlanSheet } from './plan-sheet';
import './blueprint.css';

/** The homepage as a drawing set: one sheet per thing Corsair does. */
export function BlueprintPage() {
	return (
		<div className="bp">
			<SiteHeader />
			<main className="bp-set">
				<ElevationSheet />
				<PlanSheet />
				<ModesSheet />
				<AppsSheet />
				<MemorySheet />
				<CloseSheet />
			</main>
			<SiteFooter />
		</div>
	);
}
