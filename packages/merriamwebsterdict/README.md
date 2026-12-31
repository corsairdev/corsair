# @corsair-dev/merriamwebsterdict

Merriam-Webster Dictionary plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/merriamwebsterdict
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `words.get` | `merriamwebsterdict.api.words.get` | `read` | Look up a word in the Merriam-Webster dictionary or thesaurus the key is for, named in `dictionary`: Collegiate, Learner's, Medical, Elementary, Intermediate, School, Spanish-English, or the Collegiate or Intermediate Thesaurus. Returns short definitions, part of speech, pronunciation with audio, and where the dictionary has them etymology, synonyms and antonyms, or Spanish and English translations. Returns spelling suggestions when no entry matches. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/merriamwebsterdict

## License

Apache-2.0
