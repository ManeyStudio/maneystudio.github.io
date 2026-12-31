# maneystudio.github.io

The homepage of ManeyStudio, and the help and privacy pages of its games and apps.

Plain HTML and CSS, plus one small script of our own for the share buttons (`share.js`; without it the plain share links still work). No build step, no scripts, fonts or counters from other servers. To look at it, open `index.html`. Every file in here can be read by everybody, this one too.

| Address | File |
| :--- | :--- |
| https://maneystudio.github.io | `index.html` |
| https://maneystudio.github.io/flexoff/privacy and `/support` | `flexoff/privacy.html`, `flexoff/support.html` |
| https://maneystudio.github.io/flexoff | leads to its place on the homepage (it is not in the App Store everywhere). This is the address to share |
| https://maneystudio.github.io/skytail | goes straight to the game on HolyMolly; chats show the fox from our page. This is the address to share |
| https://maneystudio.github.io/jampulse | leads to the JamPulse YouTube, TikTok and Discord section on the homepage |

Each game has a QR code beside its button (`flexoff/qr.png`, `skytail/qr.png`), shown only on big screens with a mouse. Draw a new one with `node tools/qr.mjs <address> <file.png>` from the SKYTAIL repository.

HolyMolly does not allow its games inside other sites (its pages send `X-Frame-Options: DENY` and `frame-ancestors`), so SKYTAIL is linked, not embedded.

The addresses work without `.html`. An address that stands in the App Store must keep working for as long as somebody has that version.

## A new game or app

1. Make a folder with its short name, in small letters. Copy `privacy.html`, `support.html` and `index.html` from `flexoff`, and write what is true for the new one. Read its code first: which data does it save, and what does it send?
2. Put its icon into the folder, 512 pixels wide.
3. On the homepage, give it a field in the color of its icon, and a row in the list at the end.
4. Hang its icon on the bar, in the place of the question mark. The places are in `style.css` under `.lift`. For more than two, the hero needs a longer bar: the script that draws it lies with the source of FLEX OFF, which is private.
5. Run `swift tools/share.swift` on a Mac, which draws the picture for links.

## Rules

- Only our own pictures. Nothing invented that looks real: no quotes from players, no numbers, no prizes.
- What is not out yet says so.
- Apple's badge comes only from Apple, unchanged (`pictures/app-store.svg`).
- When a game is in more countries, change the line below that button.
