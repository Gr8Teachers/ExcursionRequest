# Excursion Request

A single-page web app for planning a student excursion at TAFE NSW, based on the TAFE NSW excursion templates:

- **Class and program**: course, class, teacher, date, program and the Gowrie Childcare check.
- **Part 1 · Excursion proposal** (teacher only)
- **Part 2 · WHS risk assessment / JSEA** (teacher only)
- **Part 3 · Student QR**: a QR code carrying only the student-facing excursion details. Students scan it, complete and sign the consent form on their phone, and get their own QR code.
- **Part 4 · Collect responses**: the teacher scans each student's QR code to collect their consent.
- **Part 5 · Approval**: Head Teacher and Head of Skills Team sign-off.

"Save as PDF" prints the proposal, the risk assessment and each student's consent form in the layout of the original Word templates.

## How it works

- Everything is in one file, `index.html`. There is no server and no database.
- Teacher data is saved only in the browser that is being used. Use **Save file** to keep a copy, and **Open file** to load it on another computer.
- The excursion details travel inside the student QR link. Each student's answers and signature travel inside their own QR code.
- The page must be opened from an `https://` address, such as GitHub Pages, so that phones can open the student link and the camera scanner works.

## Editing

The source is in `src/`. Edit `src/app.html` (app), `src/docs.js` (PDF layouts) or `src/units.json` (course units), then rebuild `index.html`:

```
python3 src/build.py
```

Bundled libraries: [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) 1.4.4 (MIT) and [jsQR](https://github.com/cozmo/jsQR) 1.4.0 (Apache-2.0).

## Sample answers for common places

In Step 2, teachers can search for a place (or choose Other and the closest type, for a place not on the list) to fill in editable sample answers for the proposal and risk assessment. Nothing is filled in until they choose one. If an answer they typed is different from the sample, a pop-up shows both and they choose which one to use. The destination is always the same as the excursion name; `dest` is only used by the search. Edit the samples in `src/places.json`, then rebuild.

## MS List and approval links

See [SETUP-SHAREPOINT.md](SETUP-SHAREPOINT.md) to connect Send for approval to an Excursion requests SharePoint list via Power Automate. Until the flow URLs are set in `src/app.html`, the app emails the request file instead.

## Student form translations

Students can pick a language at the top of the consent form (Mandarin, Arabic, Vietnamese, Dari/Persian, Thai, Cantonese/Traditional Chinese, Korean). Translations show under the English text for reading only; answers, the QR code and every PDF stay in English. Edit them in `src/i18n.json`.
