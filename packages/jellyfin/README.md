# Jellyfin for Corsair

Work with your own Jellyfin media server: search movies, shows and music, see what people are watching, mark things as played, build playlists and collections, correct metadata, control players, and manage libraries, users and TV recordings.

## Connect

In Jellyfin, sign in as an administrator, open Dashboard > API Keys, and add a key for Corsair. The server address is the one you open Jellyfin at, such as https://jellyfin.example.org. Corsair has to reach your own server over HTTPS, with a certificate it can check. For Corsair Cloud, that means from the internet, so a server at home or inside a company network needs an address there, for example through a tunnel or an HTTPS proxy.

Install `@corsair-dev/jellyfin` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { jellyfin } from '@corsair-dev/jellyfin';

const corsair = createCorsair({
  plugins: [
    jellyfin({
      baseUrl: process.env.JELLYFIN_BASE_URL,
      key: process.env.JELLYFIN_API_KEY,
    }),
  ],
});

const result = await corsair.jellyfin.api.items.search({"searchTerm": "Harbour", "includeItemTypes": ["Movie"], "recursive": true, "limit": 10});
```

## Good to know

Made for Jellyfin 12.4 and later. An API key acts as an administrator of the whole server and belongs to no user, so calls about favorites, watched items and suggestions ask for a userId from users.list. What people watch is personal data: share it only with those it concerns. items.delete also deletes the files on the disk, for a film in a folder of its own the whole folder, and metadata.replace writes over edits made by hand. Times in ticks count 10,000 to a millisecond, so one minute is 600,000,000 ticks. A list that takes limit gives 100 items unless you set it, and TotalRecordCount says how many there are, except in items.listLatest. Other lists, such as users.list, come whole. Playing or streaming a file, plugins, server settings and SyncPlay are not covered. A change of access reads the rights of the user first and sends them back whole, so do not change the same user in Jellyfin at that moment. The right to change lyrics cannot be read, so it is off after such a change unless EnableLyricManagement is true. A playlist can only be renamed or shared by its owner in Jellyfin, because a key owns no playlists.

[Jellyfin API reference](https://api.jellyfin.org/)
