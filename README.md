# OldPad Bridge

OldPad Bridge is an open-source, browser-only compatibility portal for older iPads.
It helps owners identify what their iPad can run and provides one-tap links to the
official Safari, YouTube, and Discord web experiences.

## What it does

- Detects the iPad model family, iOS/iPadOS version, and Safari/WebKit version when available.
- Gives a conservative compatibility result for YouTube mobile web and Discord web.
- Opens official services directly; it does not proxy, scrape, or modify their traffic.
- Includes a lightweight interface designed to remain usable on older Safari releases.
- Provides upgrade guidance and explains when a device cannot meet a service's current requirements.

## What it does not do

OldPad Bridge cannot install a newer Safari, bypass Apple's signing or security model,
or turn an unsupported Discord client into a supported one. Safari updates ship with
iOS/iPadOS. Discord currently requires Safari 15.4+ and does not support its mobile
browser experience. YouTube's official fallback for unsupported app devices is
`m.youtube.com`.

## Run locally

Serve this folder with any static web server, then open `index.html` on the iPad.
For example, with Python:

```text
python -m http.server 8080
```

No build step or dependency install is required.

## Privacy

All diagnostics run locally in the browser. No device information is sent to a server.

## License

MIT. See [LICENSE](LICENSE).

## Sources

- [Apple: update Safari](https://support.apple.com/en-us/102665)
- [YouTube: use YouTube on mobile browsers](https://support.google.com/youtube/answer/3008060)
- [YouTube: unsupported device models](https://support.google.com/youtube/answer/6098135)
- [Discord: system requirements](https://support.discord.com/hc/en-us/articles/213491697-What-are-the-OS-system-requirements-for-Discord)
