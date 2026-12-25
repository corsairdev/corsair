'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

import { PREVIEW_PATH } from '@/lib/blog-preview-path';

/** Keeps analytics off a draft's preview: they would record the key in its address. */
export function NotOnPreview({ children }: { children: ReactNode }) {
	return usePathname().startsWith(PREVIEW_PATH) ? null : children;
}
