import { AppsSheet } from './apps-sheet';
import { BpFooter } from './bp-footer';
import { BpHeader } from './bp-header';
import { CloseSheet } from './close-sheet';
import { CorsairElevation } from './corsair-elevation';
import { ElevationSheet } from './elevation-sheet';
import { MemorySheet } from './memory-sheet';
import { ModesSheet } from './modes-sheet';
import { PlanSheet } from './plan-sheet';
import './blueprint.css';
import './bp-chrome.css';

/** The Blueprint homepage with our own building, the Corsair gateway, on A-001. */
export function BlueprintPageOwn() {
	return (
		<div className="bp">
			<BpHeader />
			<main className="bp-set">
				<ElevationSheet drawing={<CorsairElevation />} />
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
