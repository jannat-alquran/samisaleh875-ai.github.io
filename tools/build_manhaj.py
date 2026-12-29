#!/usr/bin/env python3
"""Build /en/hadith/manhaj.html - English methodology, sources and rights page (mirrors /hadith/manhaj.html)."""
import re, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = 'https://samisaleh875-ai.github.io'
src = open(os.path.join(ROOT, 'hadith/bukhari/index.html'), encoding='utf-8').read()
head = src[:src.find('<body')]
title = 'Methodology, sources and rights | Jannat Al-Qur\'an'
desc = ('How the hadith section is built: the digital source and its licence, the numbering, the gradings, '
        'what is excluded and why, and what the section does not claim.')
canon = SITE + '/en/hadith/manhaj.html'
head = re.sub(r'<title>.*?</title>', '<title>%s</title>' % title, head, count=1)
head = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="%s">' % desc, head, count=1)
head = re.sub(r'<link rel="canonical" href="[^"]*">', '<link rel="canonical" href="%s">' % canon, head, count=1)
head = re.sub(r'<meta property="og:title" content="[^"]*">', '<meta property="og:title" content="%s">' % title, head, count=1)
head = re.sub(r'<meta property="og:url" content="[^"]*">', '<meta property="og:url" content="%s">' % canon, head, count=1)
head = re.sub(r'(<meta property="og:locale" content="[^"]*">\s*)+', '<meta property="og:locale" content="en_GB">\n', head, count=1)
alts = ('<link rel="alternate" hreflang="ar" href="%s/hadith/manhaj.html">\n'
        '<link rel="alternate" hreflang="en" href="%s">\n'
        '<link rel="alternate" hreflang="x-default" href="%s/hadith/manhaj.html">\n') % (SITE, canon, SITE)
head = re.sub(r'(<link rel="alternate" hreflang="[^"]*"[^>]*>\s*)+', '', head)
head = head.replace('<link rel="canonical"', alts + '<link rel="canonical"', 1)

BODY = '''<body class="hx">
<div class="wrap">
<nav><a href="/en/">Jannat Al-Qur'an</a> &rsaquo; <a href="/en/hadith/">Hadith</a> &rsaquo; Methodology and sources</nav>
<h1>How the collection is made, its sources and its rights</h1>
<p class="meta">Last reviewed: 28 December 2026</p>
<main><div class="hx-prose">

<p>This page explains where the hadith texts in this section come from, how they are numbered and arranged, and what we do not guarantee. The point is that anyone can check for themselves and know exactly what is published, what is left out, and why.</p>

<h2>1) What this section is, and what it is not</h2>
<p>The section is a library for reading and searching nine hadith collections: Sahih al-Bukhari, Sahih Muslim, al-Arba'un an-Nawawiyyah, the forty qudsi hadiths, the four Sunan (Abu Dawud, at-Tirmidhi, an-Nasa'i, Ibn Majah), and the Muwatta of Malik. The Arabic section publishes <b>15,846</b> hadiths with the text and the source number. <b>This English version so far publishes Sahih al-Bukhari: 7,274 hadiths in 97 books.</b></p>
<p>The section is <b>not</b> a full critical edition, not a review of isnads, and not a ruling on every hadith. We transmit the text from a documented digital source and apply explicit display rules. Any grading shown is transmitted from a named critic in the source data; it is not inferred by us.</p>
<div class="hx-note"><b>The limits of the section, stated plainly:</b> the section <b>transmits the matn, the takhrij and the grading from the source as they are</b>. <b>Isnad checking is not part of this section</b>: the source data has no isnad field and no narrator field, and we have not reviewed any isnad nor ruled on any chain of transmission. Anyone looking for a ruling on a chain will not find it here.</div>

<h2>2) Where the texts come from, and their licence</h2>
<p>All texts come from the <b>fawazahmed0/hadith-api</b> repository (release <code>1</code>), from the Arabic editions:</p>
<ul>
<li><code>ara-bukhari</code> — Sahih al-Bukhari</li>
<li><code>ara-muslim</code> — Sahih Muslim</li>
<li><code>ara-nawawi</code> — al-Arba'un an-Nawawiyyah</li>
<li><code>ara-qudsi</code> — the forty qudsi hadiths</li>
<li><code>ara-abudawud</code>, <code>ara-tirmidhi</code>, <code>ara-nasai</code>, <code>ara-ibnmajah</code> and <code>ara-malik</code> — the Sunan and the Muwatta</li>
</ul>
<p><b>Licence:</b> the repository is licensed under <b>The Unlicense</b> (a dedication to the public domain), confirmed from the repository's data on GitHub on 28 December 2026. The texts themselves are old heritage material, and the digital edition is dedicated to the public domain together with the data.</p>
<div class="hx-note"><b>Source disclosure:</b> digital source: <b>fawazahmed0/hadith-api</b> (Unlicense). The printed edition and its editor are <b>not named in the digital source</b>. The numbering matches sunnah.com's numbering, and sunnah.com says it checked the numbering against known printed editions without naming them.</div>

<h3>Result of the comparison with the source (checked 28 December 2026)</h3>
<div class="hx-wrap-table"><table class="hx-table">
<tr><th>Collection</th><th>Records in the source</th><th>Exact match</th><th>Notes</th></tr>
<tr><td>Sahih Muslim</td><td>7,563</td><td>7,563 / 7,563</td><td>Complete match</td></tr>
<tr><td>Sahih al-Bukhari</td><td>7,589 in the current source</td><td>7,567 / 7,580</td><td>Our local copy is older: 9 records are absent, and 13 records differ by a single letter</td></tr>
<tr><td>The Sunan and the Muwatta</td><td>1,483</td><td>1,483 / 1,483</td><td>Complete match of the text</td></tr>
<tr><td>Nawawi and Qudsi</td><td>42 + 40</td><td>42 + 40</td><td>Complete match</td></tr>
</table></div>
<p>The 13 differences in al-Bukhari are one extra or one missing letter in a record; they are not differences of words.</p>
<p><b>Records with no text in the source:</b> 9 records in al-Bukhari and 203 records in Muslim (196 of them in Muslim's introduction) have an <b>empty text field in the digital source itself</b>, confirmed against the current source on 28 December 2026. There is no text to transmit, so those records are <b>excluded from display</b>: they do not appear on the pages, and no empty card is shown. The detail is in the internal inventory report.</p>
<p><b>We do not take them from another source:</b> hadiths whose text is absent from the digital source are <b>excluded</b>, and are not taken from another source <b>because the licence is unclear</b>. That is a documented choice, not an oversight.</p>

<h2>3) Book and chapter names</h2>
<p>The Arabic book and chapter names (Kitab Bad' al-Wahy, Kitab al-Iman…) <b>come from sunnah.com</b> (reached through the hadith-json collection). They are <b>functional navigation titles</b>, not edited text or creative material, and are used here only to locate a hadith.</p>
<p>The <b>English book names</b> used in this version are taken from <b>sunnah.com's own English book titles</b> on its al-Bukhari page, read on 28 December 2026. They were not translated by us: where the source has no English name, the Arabic name is left as it is.</p>
<p>The texts themselves (the matn) do not come from sunnah.com; they come from the hadith-api data named above.</p>

<h2>4) Numbering</h2>
<p>The published number is the source's own: continuous from 1 to 7,563 in Sahih al-Bukhari, and from 1 to 7,563 in Sahih Muslim; the hadith number in the Sunan and the Muwatta is its number on sunnah.com. We checked the numbering against direct samples from sunnah.com pages (al-Bukhari 1, Muslim 1): the same number and the same book placement.</p>
<p>So the number on the card is the source's number, not ours, and you can cite it directly. Counts differ between editions; we publish one declared digital numbering, and we do not present a "total" as the number of hadiths in the book in every edition.</p>

<h2>5) Gradings</h2>
<p>In <b>Sahih al-Bukhari and Sahih Muslim</b> there is no grading field at all, and that is deliberate: the two books are themselves the documentation, and the community received them with acceptance. So there is no empty field, and no word "sahih" written by us. The card shows only the source, the number and the book.</p>
<p>In Nawawi and Qudsi the source data has no grading field, so the card shows the source and the number; with Nawawi there is a grading transmitted from the book's own text (sahih, hasan, agreed upon).</p>
<p>In the Sunan and the Muwatta the grading is transmitted as it appears in the source data, from a named critic (al-Albani, Shu'ayb al-Arna'ut, Muhammad Muhyi al-Din Abd al-Hamid, Zubayr Ali Zai), with his name written beside it. The rule is: <b>no grading without a transmitter and a reference</b>.</p>

<h2>6) What is left out, and why</h2>
<div class="hx-wrap-table"><table class="hx-table">
<tr><th>Item</th><th>Count</th><th>Reason</th></tr>
<tr><td>Sahih Muslim — text absent from the source</td><td>203</td><td>The text field is empty in the data (including the opening of the introduction). The text exists on sunnah.com, but we did not import it and we did not write it ourselves.</td></tr>
<tr><td>al-Bukhari — records with no book</td><td>306</td><td>Records numbered without a book in the data; 302 of them have text duplicated word for word elsewhere.</td></tr>
<tr><td>Muslim — records with no book</td><td>148</td><td>Mostly the introduction to Sahih Muslim (its own hadiths), not part of the chapters of law.</td></tr>
<tr><td>The Sunan and the Muwatta — weak grading</td><td>205</td><td>Based on the source's own critics. The full list with its numbers and gradings is in the internal quality report shipped with the package.</td></tr>
</table></div>
<p>What is left out is kept in an internal report with each record's identifier and the reason, and is not shown to the reader. No record was deleted from the source or had its text altered.</p>

<h2>7) The takhrij, kept apart from the matn</h2>
<p>In the qudsi hadiths and in al-Arba'un an-Nawawiyyah, some texts in the source end with a takhrij phrase such as "narrated by Muslim (and also al-Bukhari and an-Nasa'i)". We separate that phrase automatically <b>only</b> when it stands at the end of the text in an independent form, and show it on a "Takhrij" line. The matn itself is not changed and not reworded.</p>
<p>The result: 36 of 40 in the qudsi collection, and 40 of 42 in Nawawi. For the rest we left the matn exactly as it is in the source, because the takhrij is woven into it in a way that is not independent, or is not there at all; and we say here that we do not reword the text.</p>

<h2>8) What we do not claim</h2>
<ul>
<li>There is no critical collation against a particular printed edition for every hadith.</li>
<li>There is no review of isnads and no ruling on hidden defects, and no grading inferred by machine.</li>
<li>There is no added commentary, and <b>no English translation of the hadith text</b>: an English translation of the hadith needs a licensed, named source, and none is available for publication. The Arabic text is given as it is, with a note saying so on every book page.</li>
<li>There is no separate "narrator" field: the source data has no narrator, and we do not extract one from the isnad text, so that a hadith is never attributed to the wrong narrator. The search covers the words of the isnad that are inside the matn.</li>
<li>There is no claim that these counts are the number of hadiths in the book in every edition.</li>
</ul>

<h2>9) A qudsi hadith is not Qur'an</h2>
<p>A qudsi hadith is the Prophet's wording with its meaning from God. It is not Qur'an, and the rules of the mushaf do not apply to it: it is not recited in prayer as Qur'an, and the letters of the mushaf are not established by it. The classification in this section follows the published collection of forty qudsi hadiths; we do not classify a hadith as qudsi merely because it contains "God said".</p>

<h2>10) Rights</h2>
<p>The heritage texts and their digital source are dedicated to the public domain (The Unlicense). The book and chapter names come from sunnah.com (reached through hadith-json) and are functional navigation titles. The gradings are transmitted from their critics as they appear in the source, and are attributed to them by name. No contemporary commentary, translation or protected comment is copied in this section. If a rights holder sees material of theirs here, they can tell us and we will stop publishing it until the matter is settled.</p>

<h2>11) Reporting an error</h2>
<p>If you find a hadith with a missing text, a wrong number, or a takhrij in the wrong place, send the link of the hadith itself (its number is at the end of the link) from the <a href="/en/contact/">contact page</a>. Reports are reviewed, and no text is changed before it is checked against the source; the original is kept.</p>

<h2>12) Change log</h2>
<ul>
<li><b>28 December 2026:</b> the English version of this page; the English book names taken from sunnah.com; the source and licence disclosure added to every English book page.</li>
<li><b>28 December 2026 (Arabic section):</b> unified hadith card, the takhrij separated in Qudsi and Nawawi, normalised search with filters, this methodology page, and an internal inventory and quality report.</li>
<li>Before that: the section was built, with its nine collections, on the hadith-api data.</li>
</ul>

</div>
</main>
<footer>Source: data from <a href="/en/hadith/manhaj.html">hadith-api (public domain)</a> · book names from sunnah.com · <a href="/en/hadith/manhaj.html">Methodology and rights</a> · Jannat Al-Qur'an</footer>
</div>
</body>
</html>
'''
open(os.path.join(ROOT, 'hadith/manhaj.html'), 'w', encoding='utf-8').write(head + BODY)
print('wrote', os.path.getsize(os.path.join(ROOT, 'hadith/manhaj.html')))
