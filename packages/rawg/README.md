# @corsair-dev/rawg

RAWG plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/rawg
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `creatorRoles.list` | `rawg.api.creatorRoles.list` | `read` | List creator roles. Only id, name, and slug are returned or stored. |
| `creators.get` | `rawg.api.creators.get` | `read` | Get one creator. Only id, name, and slug are returned or stored. |
| `creators.list` | `rawg.api.creators.list` | `read` | List creators. Only id, name, and slug are returned or stored. |
| `developers.get` | `rawg.api.developers.get` | `read` | Get one developer. Only id, name, and slug are returned or stored. |
| `developers.list` | `rawg.api.developers.list` | `read` | List developers. Only id, name, and slug are returned or stored. |
| `games.achievements` | `rawg.api.games.achievements` | `read` | List a game's achievements. Only id, name, and slug are returned or stored. |
| `games.additions` | `rawg.api.games.additions` | `read` | List a game's additions. Only id, name, and slug are returned or stored. |
| `games.developmentTeam` | `rawg.api.games.developmentTeam` | `read` | List a game's development team. Only id, name, and slug are returned or stored. |
| `games.get` | `rawg.api.games.get` | `read` | Get one game. Only id, name, and slug are returned or stored. |
| `games.list` | `rawg.api.games.list` | `read` | List games. Only id, name, and slug are returned or stored. |
| `games.movies` | `rawg.api.games.movies` | `read` | List a game's movies. Only id, name, and slug are returned or stored. |
| `games.parentGames` | `rawg.api.games.parentGames` | `read` | List a game's parent games. Only id, name, and slug are returned or stored. |
| `games.reddit` | `rawg.api.games.reddit` | `read` | List a game's Reddit posts. Only id, name, and slug are returned or stored. |
| `games.screenshots` | `rawg.api.games.screenshots` | `read` | List a game's screenshots. Only id, name, and slug are returned or stored. |
| `games.series` | `rawg.api.games.series` | `read` | List a game's series. Only id, name, and slug are returned or stored. |
| `games.stores` | `rawg.api.games.stores` | `read` | List a game's store links. Only id, name, and slug are returned or stored. |
| `genres.get` | `rawg.api.genres.get` | `read` | Get one genre. Only id, name, and slug are returned or stored. |
| `genres.list` | `rawg.api.genres.list` | `read` | List genres. Only id, name, and slug are returned or stored. |
| `platforms.get` | `rawg.api.platforms.get` | `read` | Get one platform. Only id, name, and slug are returned or stored. |
| `platforms.list` | `rawg.api.platforms.list` | `read` | List platforms. Only id, name, and slug are returned or stored. |
| `platforms.parents` | `rawg.api.platforms.parents` | `read` | List parent platforms. Only id, name, and slug are returned or stored. |
| `publishers.get` | `rawg.api.publishers.get` | `read` | Get one publisher. Only id, name, and slug are returned or stored. |
| `publishers.list` | `rawg.api.publishers.list` | `read` | List publishers. Only id, name, and slug are returned or stored. |
| `stores.get` | `rawg.api.stores.get` | `read` | Get one store. Only id, name, and slug are returned or stored. |
| `stores.list` | `rawg.api.stores.list` | `read` | List stores. Only id, name, and slug are returned or stored. |
| `tags.get` | `rawg.api.tags.get` | `read` | Get one tag. Only id, name, and slug are returned or stored. |
| `tags.list` | `rawg.api.tags.list` | `read` | List tags. Only id, name, and slug are returned or stored. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/rawg

## License

Apache-2.0
