import { NextResponse } from 'next/server';

import index from '@/data/try-index.json';
import type { TryApp } from '@/lib/try-plan';
import { planFor } from '@/lib/try-plan';

/**
 * The landing's "What should your agent do?": a sentence in, the Corsair
 * calls it would take out (real operation names and risk levels from the
 * catalog). The index stays on the server so the page doesn't carry it.
 */
export async function POST(request: Request) {
	let text = '';
	try {
		const body = (await request.json()) as { text?: unknown };
		text = typeof body.text === 'string' ? body.text.slice(0, 300) : '';
	} catch {
		return NextResponse.json({ steps: [] }, { status: 400 });
	}
	return NextResponse.json({ steps: planFor(text, index as TryApp[]) });
}
