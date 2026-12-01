# @corsair-dev/smugmug

SmugMug API v2 integration for Corsair. The package validates endpoint inputs and the provider response envelope with Zod, signs requests using OAuth 1.0a HMAC-SHA1, and redacts request and response data from propagated HTTP errors.

## Install

```bash
pnpm add @corsair-dev/smugmug
```

## Authentication

SmugMug documents OAuth 1.0a (not OAuth 2.0). Register an API application and authorize the account with SmugMug using the documented request-token → user-authorization → access-token process. Store this JSON as the tenant's Corsair API key:

```json
{
  "consumerKey": "your application key",
  "consumerSecret": "your application secret",
  "accessToken": "authorized access token",
  "accessTokenSecret": "authorized access-token secret"
}
```

The plugin signs each API request with `oauth_signature_method=HMAC-SHA1`. SmugMug access tokens do not expire unless revoked. The OAuth 1.0a authorization handshake is not run by Corsair: its built-in connect flow currently supports OAuth 2.0. Never commit credential values.

## Operations

| Operation | Method and path | Risk | Official source |
| --- | --- | --- | --- |
| `user.get` | `GET /api/v2/user/{nickname}` | read | [User](https://api.smugmug.com/api/v2/doc/reference/user.html) |
| `user.rootNode` | `GET /api/v2/user/{nickname}!rootnode` | read | [User](https://api.smugmug.com/api/v2/doc/reference/user.html) |
| `user.albums` | `GET /api/v2/user/{nickname}!albums` | read | [User](https://api.smugmug.com/api/v2/doc/reference/user.html) |
| `user.recentImages` | `GET /api/v2/user/{nickname}!recentimages` | read | [User](https://api.smugmug.com/api/v2/doc/reference/user.html) |
| `node.get` | `GET /api/v2/node/{nodeId}` | read | [Node](https://api.smugmug.com/api/v2/doc/reference/node.html) |
| `node.children` | `GET /api/v2/node/{nodeId}!children` | read | [Node](https://api.smugmug.com/api/v2/doc/reference/node.html) |
| `node.create` | `POST /api/v2/node/{nodeId}!children` | write | [Node](https://api.smugmug.com/api/v2/doc/reference/node.html) |
| `node.update` | `PATCH /api/v2/node/{nodeId}` | write | [Node](https://api.smugmug.com/api/v2/doc/reference/node.html) |
| `node.delete` | `DELETE /api/v2/node/{nodeId}` | destructive | [API concepts](https://api.smugmug.com/api/v2/doc/pages/concepts.html) |
| `album.get` | `GET /api/v2/album/{albumKey}` | read | [Album](https://api.smugmug.com/api/v2/doc/reference/album.html) |
| `album.images` | `GET /api/v2/album/{albumKey}!images` | read | [Album](https://api.smugmug.com/api/v2/doc/reference/album.html) |
| `album.update` | `PATCH /api/v2/album/{albumKey}` | write | [Album](https://api.smugmug.com/api/v2/doc/reference/album.html) |
| `album.delete` | `DELETE /api/v2/album/{albumKey}` | destructive | [API concepts](https://api.smugmug.com/api/v2/doc/pages/concepts.html) |
| `image.get` | `GET /api/v2/image/{imageKey}` | read | [Image](https://api.smugmug.com/api/v2/doc/reference/image.html) |
| `image.metadata` | `GET /api/v2/image/{imageKey}!metadata` | read | [Image](https://api.smugmug.com/api/v2/doc/reference/image.html) |
| `image.sizes` | `GET /api/v2/image/{imageKey}!sizes` | read | [Image](https://api.smugmug.com/api/v2/doc/reference/image.html) |
| `image.sizeDetails` | `GET /api/v2/image/{imageKey}!sizedetails` | read | [Image](https://api.smugmug.com/api/v2/doc/reference/image.html) |
| `image.update` | `PATCH /api/v2/image/{imageKey}` | write | [Image](https://api.smugmug.com/api/v2/doc/reference/image.html) |
| `image.delete` | `DELETE /api/v2/image/{imageKey}` | destructive | [API concepts](https://api.smugmug.com/api/v2/doc/pages/concepts.html) |
| `image.upload` | `POST https://upload.smugmug.com/` | write | [Uploader](https://api.smugmug.com/api/v2/doc/reference/upload.html) |
| `profile.get` | `GET /api/v2/user/{nickname}!profile` | read | [UserProfile](https://api.smugmug.com/api/v2/doc/reference/user-profile.html) |
| `profile.update` | `PATCH /api/v2/user/{nickname}!profile` | write | [UserProfile](https://api.smugmug.com/api/v2/doc/reference/user-profile.html) |

List inputs accept SmugMug's 1-based `count` and `start` parameters. The API returns pagination links in `Response.Pages`; use its `NextPage` URI and preserve `count` when fetching subsequent pages. SmugMug documents per-user/per-application authenticated rate limits and provides `Retry-After`, `X-RateLimit-Remaining`, and `X-RateLimit-Reset` headers. The shared Corsair transport owns 429 retry handling.

The API's resource payloads are intentionally represented as JSON records: SmugMug is self-describing, expands `Uris` by resource/permission, and varies fields by response level. The stable envelope (`Response`, `Code`, `Message`) is strictly validated; resource data is validated as JSON without dropping fields that the account's response may include.

## Scope and exclusions

- Webhooks are not exposed, per the integration request.
- Legacy `folder` and `page` object routes are deprecated in favor of the unified `node` API; the plugin uses `node` routes.
- `POST /api/v2/user` account registration is excluded because it creates an account and requires CAPTCHA and password data.
- OAuth request-token, authorization, and access-token endpoints are setup steps rather than SmugMug data operations. Corsair does not currently have an OAuth 1.0a connect lifecycle, so users provision the four OAuth values separately.
- Image and video downloads, account billing, commerce, checkout, pricing administration, theme/template management, comments, and other self-described resource families are not included in this initial client surface. SmugMug's API is self-describing rather than published as a stable complete OpenAPI document; these route contracts need per-resource review before they can be given safe, strict operation schemas.
- The upload endpoint accepts base64 data through Corsair's JSON endpoint interface. Its maximum payload is constrained to the documented photo upload limit; larger video uploads that exceed the plugin request bound are not supported.

## References

- [SmugMug API reference](https://api.smugmug.com/api/v2/doc/reference/index.html)
- [OAuth 1.0a authorization](https://api.smugmug.com/api/v2/doc/tutorial/authorization.html)
- [API concepts and HTTP methods](https://api.smugmug.com/api/v2/doc/pages/concepts.html)
- [Pagination](https://api.smugmug.com/api/v2/doc/tutorial/paging.html)
- [Rate limits](https://api.smugmug.com/api/v2/doc/advanced/rate-limits.html)

## License

Apache-2.0
