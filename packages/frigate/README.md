# Frigate for Corsair

Look after your own cameras with Frigate: see what was detected and when, search it in plain words, get pictures and videos, go through alerts, save recordings, teach it faces, switch detection, recording or alerts of a camera on and off, and check that everything runs.

## Connect

Use the address, the username and the password that you open Frigate with in a browser, such as https://frigate.example.org. It has to be the address that asks for a login, which is port 8971 of Frigate behind HTTPS. Port 5000 has no login: never open it to the internet. Corsair has to reach your own server over HTTPS, with a certificate it can check. For Corsair Cloud, that means from the internet, so a Frigate at home needs an address there, for example through a tunnel or an HTTPS proxy. A proxy that signs people in by itself, in the place of Frigate, does not work.

Install `@corsair-dev/frigate` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { frigate } from '@corsair-dev/frigate';

const corsair = createCorsair({
  plugins: [
    frigate({
      baseUrl: process.env.FRIGATE_BASE_URL,
      username: process.env.FRIGATE_USERNAME,
      key: process.env.FRIGATE_API_KEY,
    }),
  ],
});

const result = await corsair.frigate.api.events.list({"cameras": ["front_door"], "labels": ["person"], "limit": 10});
```

## Good to know

Made for Frigate 0.18, tested on 0.18.4. What the login may do depends on its role: a viewer can look at everything, a role of your own only at some cameras, and most changes need the role admin. For looking only, make a user of its own with the role viewer. Pictures, videos, names and plates show who came and went: treat them as personal data. Times are given with an offset, such as 2027-01-15T10:00:00Z. Files are up to 25 MB, and what is sent in up to 20 MB. Frigate answers many changes with a yes even when it did nothing, so each change is checked first, except cases.create and reviews.summarize, which do it again each time they are sent. Changes are read again, and the reply shows the values as they are now, with changed false when they were so already. Six are not read again and give what Frigate answers: exports.create (exports.get tells when the video is ready), motionSearch.start, recordings.delete, server.restart, cases.create and reviews.summarize. Fields without a value are left out of a reply. The addresses of the cameras are left out, because they hold passwords. The logs can name them: there, only the host of an address is shown, and passwords, tokens and email addresses are shown as [hidden] where they can be recognised, such as after a name. Read a log before you pass it on. The configuration file itself is left to Frigate, except that cameras.delete takes the camera out of it.

[Frigate API reference](https://docs.frigate.video/integrations/api/frigate-http-api)
