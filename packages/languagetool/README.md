# LanguageTool for Corsair

Proofread text and annotated documents and manage personal dictionary words with a LanguageTool API plan.

```sh
pnpm add corsair @corsair-dev/languagetool
```

Use a [LanguageTool Proofreading API plan](https://languagetool.org/proofreading-api) that permits automated requests. Get your own [API key](https://languagetool.org/editor/settings/access-tokens) and save it with set_api_key. Save the matching email or account name with set_username. The key and username options apply only to the default client without an explicit account. Never use your password. The connection check lists one dictionary word. The [API](https://languagetool.org/http-api/) requires credentials in the dictionary list query, so exclude URLs from HTTP logs.

This integration uses api.languagetoolplus.com. The [free public endpoint](https://dev.languagetool.org/public-http-api.html) prohibits automation. Follow your plan limits and the [service terms](https://languagetool.org/legal/terms). Use the account for your own documents. Do not resell access or use results to train models.

Use languages.list to choose a regional code. Supply exactly one of text or data to text.check. For markup, pass data such as `{"annotation":[{"text":"A "},{"markup":"<b>"},{"text":"test"},{"markup":"</b>"}]}`. Set language to auto for detection and preferredVariants to a comma-separated list such as en-US,de-DE. Check matches for offsets and suggested replacements. Each check consumes plan quota.

Use dict for a single dictionary when adding or removing a word. Omit it for the default dictionary. Use dicts for comma-separated dictionary names when checking or listing. Dictionary reads start at offset zero and return ten words by default.

## Examples

**Find spelling and style issues**

```ts
await corsair.languagetool.api.text.check({"text": "This iss text.", "language": "en-US", "enabledOnly": false, "level": "picky"})
```

**Save a technical term**

```ts
await corsair.languagetool.api.dictionary.add({"word": "Corsair", "dict": "technical"})
```

