# Jannat Al-Qur'an — English style guide

Version 1.0 · 28 December 2026 · applies to every English page under `/en/`.

## 1. Variety and voice

- **English (International), British spelling** (`-ise`, `-our`, `centre`), unless a quoted source uses otherwise.
- Plain, calm, factual. No promotional claims, no superlatives the site cannot support, no promises.
- Address the reader as **you**. The site speaks as **we** only where it is the site's own voice (privacy, terms, contact).
- Sentences short. One idea per sentence. Prefer the concrete word ("book", "page", "section") over the abstract.

## 2. Terms that are never translated loosely

| Arabic | English | Rule |
| --- | --- | --- |
| القرءان الكريم | the Noble Qur'an / the Qur'an | `Qur'an` with a straight apostrophe; never `Koran` |
| ترجمة معاني القرآن | translation of the meanings of the Qur'an | never "Qur'an translation" alone |
| المصحف | the mushaf | lower case; "Mushaf" only as a section name |
| التفسير | tafsir | italic only when referring to a named work |
| الحديث | hadith (pl. hadiths) | capital `Hadith` only as a section name |
| السنة | the Sunnah | capital S |
| السيرة | the Seerah | after first use |
| الأذكار | adhkar | glossed once: "adhkar (remembrances)" |
| الدعاء | du'a | |
| الرقية | ruqya | glossed once: "ruqya (Qur'anic healing recitation)" |
| أسماء الله الحسنى | the Most Beautiful Names of Allah | |
| مواقيت الصلاة | prayer times | lower case in prose |
| القبلة | the Qibla | |
| الختمة | khatmah | glossed once: "khatmah (a full reading of the Qur'an)" |
| الورد | wird / daily portion | "daily portion" in interface text |
| ركن الأطفال | Children's Corner | fixed, with the apostrophe |
| الأسرة والمجتمع | Family and Community | |
| المكتبة الإسلامية | Islamic Library | |
| موسوعة الشيوخ | Preachers Encyclopedia | |
| موسوعة العلماء | Scholars Encyclopedia | |
| جَنَّةُ القُرءَانِ | Jannat Al-Qur'an | one spelling everywhere, including titles and alt text |

Full machine-readable list: `i18n/glossary.json`.

## 3. The Qur'an text

- The Arabic text is **never** edited, reordered, re-diacritised or replaced. Not one letter.
- An English translation of the meanings appears **only** in a separate block, labelled
  "Translation of the meanings", with the translator, publisher and licence named.
- Approved translation: **Pickthall (1930)**, public domain. Saheeh International is **not** used until a written licence exists.
- No machine translation is ever published as final.

## 4. Numbers, dates, times

- Latin digits everywhere (`1`, `2`, `3`), never Arabic-Indic digits on an English page.
- Dates: `28 December 2026`. Never `12/28/26`.
- Times: `5:20 AM`, 12-hour, with the city named ("Time in Cairo").
- Hijri dates: `19 Rajab 1448 AH`.
- Verse references: `al-Baqarah 2:255`; surah names transliterated per the glossary.

## 5. Capitalisation and punctuation

- Headings and navigation: Title Case. Body text: sentence case.
- No serial comma (`bread, milk and honey`).
- Straight quotes (`"`), not curly, in interface strings; curly quotes are allowed inside long prose.
- No em dashes; use a comma, a colon or a full stop.
- One space after a full stop.

## 6. Links and navigation

- An English page links to the English counterpart wherever one exists.
- Where a section has no English version yet, the link goes to the Arabic page, and the page shows the standing note:
  "Some sections are still being translated. A section without an English version opens in Arabic."
- No Arabic URL is ever changed, redirected or removed. `/en/` is additive only.

## 7. Direction and markup

- English pages: `<html lang="en" dir="ltr">`. Arabic pages: `lang="ar" dir="rtl"`.
- Arabic snippets inside an English page (Qur'anic text, the word العربية) carry `dir="rtl"` or `class="ar"`.
- Use logical CSS (`margin-inline-start`) for anything new; do not flip existing Arabic styles.

## 8. What must be reviewed by a person before publishing

| Material | Review |
| --- | --- |
| Interface strings, navigation, policy pages | English editor |
| Qur'an translation blocks | source and licence check |
| Tafsir, hadith, fatwa, ruqya, adhkar | subject review (sharia) |
| Health, family, legal calculators | subject review, plus a "not advice" note |
| Children's material | educational review, simple language |

Translation status values follow the plan: `not_started`, `draft`, `translated`, `linguistic_review`, `subject_review`, `approved`, `needs_update`.
Only `approved` pages are presented as finished; the rest stay out of the sitemap.

## 9. Do not

- Do not translate the Arabic of a hadith or a du'a and present it as the original text.
- Do not translate a whole copyrighted book.
- Do not invent a source, a licence, a reviewer or a date.
- Do not silently drop a paragraph. If something is left out, record it in the page's JSON under `omitted`.
