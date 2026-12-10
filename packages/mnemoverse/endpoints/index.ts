import {
	feedback as memoryFeedback,
	read as memoryRead,
	recent as memoryRecent,
	stats as memoryStats,
	write as memoryWrite,
	writeBatch as memoryWriteBatch,
} from './memory';

export const Memory = {
	write: memoryWrite,
	writeBatch: memoryWriteBatch,
	read: memoryRead,
	recent: memoryRecent,
	feedback: memoryFeedback,
	stats: memoryStats,
};

export * from './types';
