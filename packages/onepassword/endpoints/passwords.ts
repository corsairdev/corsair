import type { PasswordRecipe } from '@1password/sdk';
import { logEventFromContext } from 'corsair/core';
import type { OnePasswordEndpoints } from '..';
import { loadSdk, toSdkError } from '../sdk-client';
import type { PasswordsGenerateInput } from './types';

type MemorableParameters = Extract<
	PasswordRecipe,
	{ type: 'Memorable' }
>['parameters'];

export function toPasswordRecipe(
	input: PasswordsGenerateInput,
): PasswordRecipe {
	switch (input.type ?? 'random') {
		case 'pin':
			return { type: 'Pin', parameters: { length: input.length ?? 6 } };
		case 'memorable':
			return {
				type: 'Memorable',
				parameters: {
					// The SDK's enums hold these same strings.
					separatorType: (input.separator ??
						'hyphens') as MemorableParameters['separatorType'],
					capitalize: input.capitalize ?? true,
					wordListType: (input.wordList ??
						'fullWords') as MemorableParameters['wordListType'],
					wordCount: input.wordCount ?? 4,
				},
			};
		default:
			return {
				type: 'Random',
				parameters: {
					includeDigits: input.includeDigits ?? true,
					includeSymbols: input.includeSymbols ?? true,
					length: input.length ?? 20,
				},
			};
	}
}

// Generated locally by the SDK (no request to 1Password), so it works in both
// modes. The password is returned, never logged.
export const generate: OnePasswordEndpoints['passwordsGenerate'] = async (
	ctx,
	input,
) => {
	const sdk = await loadSdk();
	const recipe = toPasswordRecipe(input);
	let password: string;
	try {
		password = sdk.Secrets.generatePassword(recipe).password;
	} catch (error) {
		throw toSdkError(error);
	}

	await logEventFromContext(
		ctx,
		'onepassword.passwords.generate',
		{ type: input.type ?? 'random' },
		'completed',
	);
	return { password };
};
