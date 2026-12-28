# Trilium Notes for Corsair

Work with the notes on your own Trilium server: find, read and write them, keep a journal, put them in order in the tree, label and link them, attach files, share a note, bring back older versions and deleted notes, and set reminders.

## Connect

In Trilium, open Options > ETAPI, choose Create new ETAPI token, and copy the token: it is shown only once. The server address is the one you open Trilium at in a browser, such as https://trilium.example.org. The desktop app without a server cannot be connected. Corsair has to reach your own server over HTTPS, with a certificate it can check. For Corsair Cloud, that means from the internet, so a server at home or inside a company network needs an address there, for example through a tunnel or an HTTPS proxy. To keep a note out of reach, give it the label #excludeFromLlm in Trilium, and make the label inheritable to cover the notes below it too. A note below it with its own label #excludeFromLlm=false stays readable, so search for those first.

Install `@corsair-dev/trilium` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { trilium } from '@corsair-dev/trilium';

const corsair = createCorsair({
  plugins: [
    trilium({
      baseUrl: process.env.TRILIUM_BASE_URL,
      key: process.env.TRILIUM_API_KEY,
    }),
  ],
});

const result = await corsair.trilium.api.notes.search({"search": "budget #project=garden", "limit": 10});
```

## Good to know

Made for Trilium 0.109 and later (TriliumNext). The token can read and change every note that is not protected, and there is no narrower one. Protected notes stay closed: Trilium gives their place in the tree and nothing else. Notes with the label excludeFromLlm, and the notes of a notification channel, are hidden here as they are from the AI in Trilium: they are not found, and by their id they look like notes that do not exist. The label nearest to a note counts: one with its own excludeFromLlm=false stays readable below a hidden one. Anything that would make Trilium run a script, load a page or show a program is refused, because a script on the server can do whatever the server can: set that up in Trilium itself. A picture from another website in the HTML of a note is downloaded by the Trilium server. Before the text or the file of a note is replaced, the old one is saved as a revision, and one of up to 25 MB can be put back here. A drawing, and a text that links to a file the note no longer has, can only be brought back in Trilium itself. A version that holds only some blocks can be read here, and what is missing added by hand. Adding to a text keeps what is there, so it saves no revision. Attachments have no revisions. The password of a shared note is not shown, and a search cannot ask for it, but plain words match it as they match every label.

[Trilium Notes API reference](https://docs.triliumnotes.org/user-guide/advanced-usage/etapi)
