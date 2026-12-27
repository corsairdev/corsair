import { TRPCError } from '@trpc/server';
import { eq } from 'drizzle-orm';
import { z } from 'zod';

import { user } from '@/db/auth-schema';
import { contributorDisplayName } from '@/lib/page-seo';
import { getContributorSummary } from '@/server/contributor-rankings';
import { getGithubUserAvatar } from '@/server/github-users';

import { githubUsernameSchema } from '../schemas/usernames';
import { createTRPCRouter, publicProcedure } from '../trpc';

export const contributorsRouter = createTRPCRouter({
	byGithubUsername: publicProcedure
		.input(z.object({ username: githubUsernameSchema }))
		.query(async ({ ctx, input }) => {
			const [profileUser] = await ctx.db
				.select({
					id: user.id,
					name: user.name,
					githubUsername: user.githubUsername,
					discordUsername: user.discordUsername,
					createdAt: user.createdAt,
				})
				.from(user)
				.where(eq(user.githubUsername, input.username))
				.limit(1);

			if (!profileUser?.githubUsername) {
				throw new TRPCError({
					code: 'NOT_FOUND',
					message: 'Contributor not found',
				});
			}

			const summary = await getContributorSummary(ctx.db, profileUser.id);
			const avatarUrl = await getGithubUserAvatar(profileUser.githubUsername);

			return {
				name: contributorDisplayName(
					profileUser.name,
					profileUser.githubUsername,
				),
				githubUsername: profileUser.githubUsername,
				discordUsername: profileUser.discordUsername,
				avatarUrl,
				...summary,
				memberSince: profileUser.createdAt.toISOString(),
			};
		}),
});
