#!/usr/bin/env python3
"""Sync pages.map.json statuses with the built page files."""
import json, os, glob
HERE=os.path.dirname(os.path.abspath(__file__)); EN=os.path.dirname(HERE); OUT=os.path.dirname(EN)
mp=os.path.join(EN,'i18n','pages.map.json')
d=json.load(open(mp))
by_ar={p['ar_path']:p for p in d['pages']}
changed=0
for f in glob.glob(os.path.join(EN,'i18n','pages','*.json')):
    pg=json.load(open(f))
    ar=pg['ar_path']
    row=by_ar.get(ar)
    if row is None:
        row=by_ar.get(ar.rstrip('/')+'/index.html')
    if row and row['status']!=pg['status']:
        row['status']=pg['status']; row['en_path']=pg['en_path']; changed+=1
# surah pages
for n in range(1,115):
    r=by_ar.get('/surah/%d.html'%n)
    if r and r['status']!='translated':
        r['status']='translated'; r['en_path']='/en/surah/%d.html'%n; changed+=1
json.dump(d,open(mp,'w'),ensure_ascii=False,indent=1)
print('map rows updated:',changed)
