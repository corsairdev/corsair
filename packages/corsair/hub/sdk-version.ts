/** Equal to package.json's version; scripts/release-on-merge.mjs updates both. */
export const CORSAIR_SDK_VERSION = '0.2.117';

/**
 * Features this SDK build handles; the hub reads it to pick response shapes.
 * key-accounts: an auth.credentials delivery may name its account.
 */
export const CORSAIR_SDK_CAPABILITIES = 'multi-account,key-accounts';
