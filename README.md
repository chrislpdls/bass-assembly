# Bass Assembly

A free bassline generator and step sequencer that runs in the browser. Pick a style, a root note and a scale, generate a short 8 or 16 step bass pattern, listen to it, edit every step, then reproduce it on your own gear or export it as a MIDI file.

No account, no tracking, nothing uploaded. Everything runs locally and your saved ideas and your theme choice stay in your browser.

https://github.com/user-attachments/assets/7a9be0d7-c92f-4e38-a753-4301c05e6a6e

## What is new

- December 2026: lock the step count (8 or 16) and the tempo, so Generate bassline keeps them. In VOID#000, pressed and locked keys light up from inside
- December 2026: a dark theme, VOID#000. Switch between ABS and VOID#000 at the top left of the page, your browser keeps your choice
- November 2026: a user guide, page by page, at [bassassembly.app/docs/](https://bassassembly.app/docs/), also as a PDF to download
- November 2026: it is said on the site: no AI. Each style has its own musical rules, and Generate picks the notes and the rhythm at random within them
- November 2026: the metronome clicks high on the first beat of each bar and lower on the others
- November 2026: the .wav format is written on the site: stereo, 44.1 kHz, 16 bit
- November 2026: longer effects. Delay repeats go up to 100 %, with a soft limit so the echoes can not run away, and Reverb time up to 10 s
- November 2026: On / Off keys on Delay and Reverb, to hear your line with or without them. The settings stay
- November 2026: clearer names, and Info keys that explain Generate and Sound
- November 2026: lock the sequence and change the style or the sound around it. Save an idea right under the steps: the page scrolls up to your saved ideas so you see where it went
- November 2026: click the keyboard and the pads to hear the notes

## Features

- Bassline styles: Acid, EBM, Industrial, Rolling and Dark Wave, each with its own rhythm grid, density, note weights, accents, ties, velocity and gate ranges
- Eight scales, from minor pentatonic to harmonic minor
- Generate a bassline (random settings and sequence), get a new pattern with the same settings and sound, or vary a few steps. Optionally repeat the first half with small variations
- Locks: keep the rhythm, the notes, the style, the octave, the step count, the tempo or the sound when you generate. Lock sequence keeps the rhythm and the notes together
- Undo and redo for the pattern: generate, step edits and the menus that change the steps (Cmd/Ctrl+Z, Shift+Cmd/Ctrl+Z)
- Editable piano roll with accent, tie, velocity and gate for every step
- Built-in synth: wave, filter, resonance, filter decay, drive, sub oscillator, glide, delay and reverb, with On / Off keys on the delay and the reverb
- Tap tempo and a metronome, with a high click on the first beat of each bar
- Swing and humanize (small random changes to timing, velocity and note length)
- "Play it on your gear" panel: the note of each step on a piano keyboard and on a generic two row pad layout. Click the keys and the pads to hear them
- Copy the pattern as text, or export it as a Standard MIDI File or a .wav loop (1, 2 or 4 bars, stereo, 44.1 kHz, 16 bit)
- Save the ideas you like, stored in the browser's local storage
- A user guide on the site (docs/), with a PDF version
- Two themes: ABS (light) and VOID#000 (dark)

## Run it

It is a static site with no build step and no dependencies. Get the code with git, or download it as a ZIP from the green Code button on GitHub:

```bash
git clone https://github.com/chrislpdls/bass-assembly.git
cd bass-assembly
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open http://127.0.0.1:8000/. Any static server works, but bind it to `127.0.0.1` as above: without it, other devices on your network can browse the whole folder, `.git` included. You can also open `index.html` directly in a browser, but a local server is closer to production.

## Project structure

```
index.html     page, SEO tags, structured data, content and FAQ
style.css      styles and self-hosted font declarations
app.js         generator, sequencer, Web Audio synth, MIDI export
theme.js       applies the saved theme (ABS or VOID#000) before the page paints
frame.js       keeps the pages blank inside another site's frame
fonts/         Geist, Geist Mono and Geist Pixel Line (SIL Open Font License)
favicon.svg    icon
icons/         chevron of the menus, one file per theme
apple-touch-icon.png  180x180 icon for iOS home screens
logo.svg       logo set in Geist Pixel Line, outlined, inlined in index.html (keep both in sync)
og.png         1200x630 image used for link previews
CNAME          custom domain for GitHub Pages
robots.txt     crawler rules
sitemap.xml    sitemap
docs/          user guide page and its PDF
SECURITY.md    how to report a security problem
```

## Deploy

The output directory is the repository root and there is nothing to build.

- GitHub Pages: in the repository go to Settings, Pages, choose "Deploy from a branch", then the `main` branch and the `/ (root)` folder. An empty `.nojekyll` file is included so GitHub serves the files as they are. For a custom domain, add it in the same settings page, then create the DNS records it asks for
- Cloudflare Pages or Netlify: connect the repository, leave the build command empty and set the publish directory to `/`
- Any static host works the same way

### Hosting your own copy

The files use the domain of the official site, `https://bassassembly.app`. If you host your own copy, replace it with your domain in these places:

- `index.html`: the canonical link, the Open Graph and Twitter tags, and the JSON-LD blocks
- `docs/index.html`: the canonical link and the Open Graph tags
- `app.js`: the address in the first line of the copied text
- `robots.txt`: the sitemap line
- `sitemap.xml`: the `loc` entries
- `CNAME`: used by GitHub Pages for the custom domain. Put your own domain in it, or delete it if you do not use one

A quick way to do it: search these files for `bassassembly.app` and replace it with your address, then edit `CNAME`. Leave `README.md` and `SECURITY.md` out of the replace: they describe the official site. Then check the link preview with a social share debugger and submit `sitemap.xml` in Google Search Console.

Some parts belong to the official site and its author. Replace them or remove them in your copy:

- The donation link (Buy me a coffee) in `index.html`: the key in the About section and its info bubble about the payment, the FAQ answer and the same answer in the JSON-LD
- The thank you message shown when the page opens with `?thanks`: the `#thanks` bar in `index.html` and the code that uses it at the end of `app.js`. Remove both together, or the script stops on the missing bar
- The legal notice and the credit in the footer, the credit in the About text, and the `author` in the JSON-LD of `index.html`: they name the publisher of the official site
- The contact address hello@bassassembly.app and the GitHub links (source and issues)
- The user guide: `docs/index.html` and its PDF show the official domain on the cover. If you remove `docs/`, also remove the links to it in `index.html`: the Docs keys and the guide links in the info bubbles

The only official site is https://bassassembly.app, and its only donation link is the one on that site.

## How the generator works

For each step the generator draws from a per style probability grid, scaled by the density of the style (Generate bassline varies it a little). Notes are picked from the chosen scale with weights by interval (root, fifth and so on) and a bias toward notes close to the previous one. Accents, ties, velocity and gate come from per style ranges. The result is a suggestion, not a rule: the idea is to get unstuck, then edit.

The MIDI file is written by hand, without libraries (format 1, 480 ticks per quarter note).

## Contributing

Issues are welcome. For larger changes, please open an issue first so we can discuss them. Ideas that would be great additions: more styles and scales, a pattern shift or reverse button, keyboard shortcuts, a share link that encodes the pattern in the URL, and translations.

Binary files (fonts, images, the PDF guide) are not accepted in pull requests, because they can not be reviewed in a diff: describe the change in an issue and I will make it.

## Security

To report a security problem, see [SECURITY.md](SECURITY.md). Please do not open a public issue for it.

## Design a theme

Bass Assembly has two themes, ABS (light) and VOID#000 (dark), and more can come. If you know Figma and want to design one, write to hello@bassassembly.app: I will send you the Figma file with the components and colors. Make the theme you like. I choose the themes that go on the site, and each one is credited with the name of its designer.

## Credits

The design is inspired by hardware mixers and sequencers and by Dieter Rams's audio designs for Braun. The fonts are Geist, Geist Mono and Geist Pixel by Vercel.

Thanks to all the testers for their feedback.

## License

MIT, see [LICENSE](LICENSE). The fonts in `fonts/` (`geist-variable.woff2`, `geist-mono-variable.woff2` and `geist-pixel-line.woff2`, by Vercel) keep their own license, the SIL Open Font License 1.1, see [fonts/LICENSE-Geist.txt](fonts/LICENSE-Geist.txt).
