import { AppsSheet } from './apps-sheet';
import { BpFooter } from './bp-footer';
import { BpHeader } from './bp-header';
import { CloseSheet } from './close-sheet';
import { HeroDrawing } from './hero-drawing';
import { MemorySheet } from './memory-sheet';
import { ModesSheet } from './modes-sheet';
import { PlanSheet } from './plan-sheet';
import './blueprint.css';
import './bp-chrome.css';

/** The homepage as a drawing set: one sheet per thing Corsair does. */
export function BlueprintPage() {
	return (
		<div className="bp">
			<BpHeader />
			<main className="bp-set">
				<HeroDrawing />
				<PlanSheet />
				<ModesSheet />
				<AppsSheet />
				<MemorySheet />
				<CloseSheet />
			</main>
			<BpFooter />
		</div>
	);
}
