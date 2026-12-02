"""Regression checks for the reviewed article set. Editorial scores are not computed here."""
import json,re
import xml.etree.ElementTree as ET
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit,unquote
root=Path('dist/client')
updates=json.loads(Path('lib/buyer-article-updates.json').read_text())
reviews=json.loads(Path('docs/research/content-quality-review-2026-09-15.json').read_text())
new_article=json.loads(Path('lib/finish-approval-article.json').read_text())
updates[new_article['slug']]=new_article
reviews+=json.loads(Path('docs/research/content-quality-review-2026-09-16.json').read_text())
discovery=json.loads(Path('lib/perfume-discovery-article.json').read_text())
updates[discovery['slug']]=discovery
reviews+=json.loads(Path('docs/research/content-quality-review-2026-09-17.json').read_text())
for guide in json.loads(Path('lib/buyer-guides-september-22.json').read_text()):
 updates[guide['slug']]=guide
reviews+=json.loads(Path('docs/research/content-quality-review-2026-09-22.json').read_text())
storage=json.loads(Path('lib/packaging-storage-article.json').read_text())
updates[storage['slug']]=storage
reviews+=json.loads(Path('docs/research/content-quality-review-2026-09-22-storage.json').read_text())
eco=json.loads(Path('lib/sustainable-box-approval-article.json').read_text())
updates[eco['slug']]=eco
reviews+=json.loads(Path('docs/research/content-quality-review-2026-09-22-eco.json').read_text())
for a in json.loads(Path('lib/eco-guides-september-24.json').read_text()):updates[a['slug']]=a
reviews+=json.loads(Path('docs/research/content-quality-review-2026-09-24.json').read_text())
for a in json.loads(Path('lib/buyer-guides-september-27.json').read_text()):updates[a['slug']]=a
reviews+=json.loads(Path('docs/research/content-quality-review-2026-09-27.json').read_text())
for a in json.loads(Path('lib/knowledge-guides-september-28.json').read_text()):updates[a['slug']]=a
reviews+=json.loads(Path('docs/research/content-quality-review-2026-09-28.json').read_text())
inspection=json.loads(Path('lib/packaging-inspection-article.json').read_text())
updates[inspection['slug']]=inspection
reviews+=json.loads(Path('docs/research/content-quality-review-2026-10-08.json').read_text())
for a in json.loads(Path('lib/certification-guides-october-08.json').read_text()):updates[a['slug']]=a
reviews+=json.loads(Path('docs/research/content-quality-review-2026-10-08-certifications.json').read_text())
dimension=json.loads(Path('lib/dimension-guide-october-10.json').read_text())
updates[dimension['slug']]=dimension
reviews+=json.loads(Path('docs/research/content-quality-review-2026-10-10.json').read_text())
shippingOuter=json.loads(Path('lib/shipping-outer-guide-october-12.json').read_text())
updates[shippingOuter['slug']]=shippingOuter
reviews+=json.loads(Path('docs/research/content-quality-review-2026-10-12.json').read_text())
fluteGuide=json.loads(Path('lib/flute-guide-october-16.json').read_text())
updates[fluteGuide['slug']]=fluteGuide
currentReviews=json.loads(Path('docs/research/content-quality-review-2026-10-16.json').read_text())
currentSlugs={r['slug'] for r in currentReviews}
reviews=[r for r in reviews if r['slug'] not in currentSlugs]+currentReviews
latestReviews=json.loads(Path('docs/research/content-quality-review-2026-10-24.json').read_text())
latestSlugs={r['slug'] for r in latestReviews}
reviews=[r for r in reviews if r['slug'] not in latestSlugs]+latestReviews
gsmGuide=json.loads(Path('lib/gsm-thickness-guide-october-25.json').read_text())
updates[gsmGuide['slug']]=gsmGuide
reviews+=json.loads(Path('docs/research/content-quality-review-2026-10-25.json').read_text())
drawerGuide=json.loads(Path('lib/drawer-fit-guide-october-26.json').read_text())
updates[drawerGuide['slug']]=drawerGuide
currentReviews=json.loads(Path('docs/research/content-quality-review-2026-10-26.json').read_text())
currentSlugs={r['slug'] for r in currentReviews}
reviews=[r for r in reviews if r['slug'] not in currentSlugs]+currentReviews
artworkGuide=json.loads(Path('lib/artwork-preflight-guide-october-27.json').read_text())
updates[artworkGuide['slug']]=artworkGuide
reviews+=json.loads(Path('docs/research/content-quality-review-2026-10-27.json').read_text())
finishSelection=json.loads(Path('lib/finish-selection-guide-october-29.json').read_text())
updates[finishSelection['slug']]=finishSelection
reviews+=json.loads(Path('docs/research/content-quality-review-2026-10-29.json').read_text())
prKit=json.loads(Path('lib/pr-kit-guide-october-30.json').read_text())
updates[prKit['slug']]=prKit
reviews+=json.loads(Path('docs/research/content-quality-review-2026-10-30.json').read_text())

candle=json.loads(Path('lib/candle-guide-october-30.json').read_text())
updates[candle['slug']]=candle
reviews+=json.loads(Path('docs/research/content-quality-review-2026-10-30-candle.json').read_text())

for guide in json.loads(Path('lib/buyer-guides-october-31.json').read_text()):updates[guide['slug']]=guide
reviews+=json.loads(Path('docs/research/content-quality-review-2026-10-31.json').read_text())

for guide in json.loads(Path('lib/buyer-guides-november-01.json').read_text()):updates[guide['slug']]=guide
reviews+=json.loads(Path('docs/research/content-quality-review-2026-11-01.json').read_text())

discreet=json.loads(Path('lib/discreet-shipping-guide-november-02.json').read_text())
updates[discreet['slug']]=discreet
reviews+=json.loads(Path('docs/research/content-quality-review-2026-11-02.json').read_text())

supplier=json.loads(Path('lib/supplier-verification-november-02.json').read_text())
updates[supplier['slug']]=supplier

kraft=json.loads(Path('lib/kraft-material-guide-november-03.json').read_text())
updates[kraft['slug']]=kraft
reviews+=json.loads(Path('docs/research/content-quality-review-2026-11-03.json').read_text())

stockCost=json.loads(Path('lib/stock-custom-cost-guide-november-04.json').read_text())
updates[stockCost['slug']]=stockCost
reviews+=json.loads(Path('docs/research/content-quality-review-2026-11-04.json').read_text())

deboss=json.loads(Path('lib/blind-deboss-guide-november-04.json').read_text())
updates[deboss['slug']]=deboss

holiday = json.loads(Path('lib/holiday-planning-november-05.json').read_text())
updates[holiday['slug']] = holiday
reviews += json.loads(Path('docs/research/content-quality-review-2026-11-05.json').read_text())

qr = json.loads(Path('lib/qr-code-guide-november-05.json').read_text())
updates[qr['slug']] = qr

for guide in json.loads(Path('lib/evening-guides-november-05.json').read_text()):updates[guide['slug']]=guide

watch = json.loads(Path('lib/watch-guide-november-06.json').read_text())
updates[watch['slug']]=watch
reviews += json.loads(Path('docs/research/content-quality-review-2026-11-06.json').read_text())

sleeve=json.loads(Path('lib/sleeve-fit-guide-november-06.json').read_text())
updates[sleeve['slug']]=sleeve

voidFill=json.loads(Path('lib/void-fill-guide-november-07.json').read_text())
updates[voidFill['slug']]=voidFill
reviews += json.loads(Path('docs/research/content-quality-review-2026-11-07.json').read_text())

roundTube=json.loads(Path('lib/round-tube-guide-november-07.json').read_text())
updates[roundTube['slug']]=roundTube
rigidWindow=json.loads(Path('lib/rigid-window-guide-november-09.json').read_text())
updates[rigidWindow['slug']]=rigidWindow
reviews+=json.loads(Path('docs/research/content-quality-review-2026-11-09-rigid-window.json').read_text())

for guide in json.loads(Path('lib/buyer-guides-november-14.json').read_text()):updates[guide['slug']]=guide
reviews+=json.loads(Path('docs/research/content-quality-review-2026-11-14.json').read_text())
for guide in json.loads(Path('lib/buyer-guides-november-16.json').read_text()):updates[guide['slug']]=guide
for guide in json.loads(Path('lib/buyer-guides-november-16b.json').read_text()):updates[guide['slug']]=guide
for guide in json.loads(Path('lib/buyer-guides-november-16c.json').read_text()):updates[guide['slug']]=guide
for guide in [json.loads(Path('lib/transport-test-guide-november-17.json').read_text())]+json.loads(Path('lib/buyer-guides-november-17.json').read_text()):updates[guide['slug']]=guide
for guide in json.loads(Path('lib/buyer-guides-december-01.json').read_text()):updates[guide['slug']]=guide
for guide in json.loads(Path('lib/buyer-guides-november-30.json').read_text()):updates[guide['slug']]=guide
for guide in json.loads(Path('lib/buyer-guides-november-29.json').read_text()):updates[guide['slug']]=guide
for guide in json.loads(Path('lib/buyer-guides-november-28.json').read_text()):updates[guide['slug']]=guide
for guide in json.loads(Path('lib/buyer-guides-november-27.json').read_text()):updates[guide['slug']]=guide
for guide in json.loads(Path('lib/buyer-guides-november-26.json').read_text()):updates[guide['slug']]=guide
for guide in json.loads(Path('lib/buyer-guides-november-25.json').read_text()):updates[guide['slug']]=guide
for guide in json.loads(Path('lib/buyer-guides-november-23.json').read_text()):updates[guide['slug']]=guide
reviews+=json.loads(Path('docs/research/content-quality-review-2026-12-01.json').read_text())
reviews+=json.loads(Path('docs/research/content-quality-review-2026-11-30.json').read_text())
reviews+=json.loads(Path('docs/research/content-quality-review-2026-11-29.json').read_text())
reviews+=json.loads(Path('docs/research/content-quality-review-2026-11-28.json').read_text())
reviews+=json.loads(Path('docs/research/content-quality-review-2026-11-27.json').read_text())
reviews+=json.loads(Path('docs/research/content-quality-review-2026-11-23.json').read_text())
reviews+=json.loads(Path('docs/research/content-quality-review-2026-11-24.json').read_text())
reviews+=json.loads(Path('docs/research/content-quality-review-2026-11-26.json').read_text())
reviews+=json.loads(Path('docs/research/content-quality-review-2026-11-25.json').read_text())
for guide in json.loads(Path('lib/buyer-guides-november-22.json').read_text()):updates[guide['slug']]=guide
reviews+=json.loads(Path('docs/research/content-quality-review-2026-11-22.json').read_text())
for guide in json.loads(Path('lib/buyer-guides-november-20-new.json').read_text()):updates[guide['slug']]=guide
reviews+=json.loads(Path('docs/research/content-quality-review-2026-11-20-new-guides.json').read_text())
for guide in json.loads(Path('lib/buyer-guides-november-18.json').read_text()):updates[guide['slug']]=guide
reviews+=json.loads(Path('docs/research/content-quality-review-2026-11-18.json').read_text())
reviews+=json.loads(Path('docs/research/content-quality-review-2026-11-17.json').read_text())
reviews+=json.loads(Path('docs/research/content-quality-review-2026-11-16-shoulder-bag.json').read_text())
reviews+=json.loads(Path('docs/research/content-quality-review-2026-11-16-two-guides.json').read_text())
reviews+=json.loads(Path('docs/research/content-quality-review-2026-11-16-skincare.json').read_text())
for guide in json.loads(Path('lib/buyer-guides-november-15.json').read_text()):updates[guide['slug']]=guide
reviews+=json.loads(Path('docs/research/content-quality-review-2026-11-15-guides.json').read_text())

food_print=json.loads(Path('lib/food-packaging-small-print-legibility.json').read_text())
updates[food_print['slug']]=food_print
reviews+=json.loads(Path('docs/research/content-quality-review-2026-11-13-food-print.json').read_text())

drawer_partition=json.loads(Path('lib/removable-drawer-partitions-fit-sampling.json').read_text())
updates[drawer_partition['slug']]=drawer_partition
reviews+=json.loads(Path('docs/research/content-quality-review-2026-11-13-drawer-partitions.json').read_text())

for path in ['lib/lipstick-set-drawer-box-buying-guide.json','lib/watch-strap-gift-box-insert-planning.json']:
 article=json.loads(Path(path).read_text())
 updates[article['slug']]=article
reviews+=json.loads(Path('docs/research/content-quality-review-2026-11-12-buying-guides.json').read_text())

divider=json.loads(Path('lib/cosmetic-divider-guide-november-11.json').read_text())
updates[divider['slug']]=divider
reviews+=json.loads(Path('docs/research/content-quality-review-2026-11-11-cosmetic-divider.json').read_text())

refill=json.loads(Path('lib/perfume-refill-guide-november-11.json').read_text())
updates[refill['slug']]=refill
reviews+=json.loads(Path('docs/research/content-quality-review-2026-11-11-perfume-refill.json').read_text())

teaTin=json.loads(Path('lib/tea-tin-guide-november-10.json').read_text())
updates[teaTin['slug']]=teaTin
reviews+=json.loads(Path('docs/research/content-quality-review-2026-11-10-tea-tin.json').read_text())

layers=json.loads(Path('lib/fragrance-layering-guide-november-10.json').read_text())
updates[layers['slug']]=layers
reviews+=json.loads(Path('docs/research/content-quality-review-2026-11-10-fragrance-layers.json').read_text())

magneticBook=json.loads(Path('lib/book-style-magnetic-box-guide-november-08.json').read_text())
updates[magneticBook['slug']]=magneticBook
reviews+=json.loads(Path('docs/research/content-quality-review-2026-11-08-book-style-magnetic.json').read_text())

# Auto-discovery: every guide JSON imported by lib/articles.ts and every list-style
# review ledger in docs/research/ is included even if nobody registered it above, so a
# new guide or a new dated ledger file can never be silently skipped.
_this_source=Path(__file__).read_text()
for _name in re.findall(r"from\s+['\"]\./([^'\"]+\.json)['\"]",Path('lib/articles.ts').read_text()):
 if f'lib/{_name}' in _this_source:continue
 _data=json.loads(Path('lib',_name).read_text())
 for _guide in (_data.values() if isinstance(_data,dict) and 'slug' not in _data else _data if isinstance(_data,list) else [_data]):
  updates[_guide['slug']]=_guide
for _ledger in sorted(Path('docs/research').glob('content-quality-review-*.json')):
 if str(_ledger) in _this_source:continue
 _rows=json.loads(_ledger.read_text())
 if not isinstance(_rows,list):continue  # dict-style files review non-guide pages
 _new={r['slug'] for r in _rows}
 reviews=[r for r in reviews if r['slug'] not in _new]+_rows

class Page(HTMLParser):
 def __init__(self,text):
  super().__init__();self.text=[];self.links=[];self.h1=0;self.hidden=0;self.meta={};self.feed(text)
 def handle_starttag(self,t,attrs):
  a=dict(attrs)
  if t in ['script','style']:self.hidden+=1
  if t=='h1':self.h1+=1
  if t=='a':self.links.append(a.get('href',''))
  if t=='meta':self.meta[a.get('name',a.get('property',''))]=a.get('content','')
 def handle_endtag(self,t):
  if t in ['script','style']:self.hidden-=1
 def handle_data(self,d):
  if not self.hidden:self.text.append(d)
published_slugs = {
 unquote(urlsplit(n.text).path).removeprefix('/insights/')
 for n in ET.parse(root/'sitemap.xml').getroot().iter('{http://www.sitemaps.org/schemas/sitemap/0.9}loc')
 if urlsplit(n.text).path.startswith('/insights/')
}
assert set(updates) == published_slugs, ('Published guides missing content review coverage', sorted(published_slugs-set(updates)), 'Unpublished reviewed guides', sorted(set(updates)-published_slugs))
assert len(updates)>=32
assert len({a['title'] for a in updates.values()})==len(updates)
assert len({a['summary'] for a in updates.values()})==len(updates)
_reviewed={r['slug'] for r in reviews}
if _reviewed!=set(updates):
 raise SystemExit(
  'Content-quality review ledger does not match the published guides.\n'
  f'  Guides with NO editorial review entry: {sorted(set(updates)-_reviewed) or "none"}\n'
  f'  Review entries for slugs that are not published guides: {sorted(_reviewed-set(updates)) or "none"}\n'
  'Fix: add one object per missing slug ({"slug", "score": {...}, "total" >= 85, "unresolvedFactualIssues": []})\n'
  'to a list-style docs/research/content-quality-review-YYYY-MM-DD.json (picked up automatically),\n'
  'or remove/rename stale entries. See docs/content-quality-pipeline.md section 7.')
for r in reviews:
 assert r['total']==sum(r['score'].values()) and r['total']>=85,(r['slug'],'editorial total must equal the score sum and be >= 85')
 assert not r.get('unresolvedFactualIssues'),(r['slug'],'unresolved factual issues block publication',r.get('unresolvedFactualIssues'))
for slug,a in updates.items():
 assert 40<=len(a['intro'].split())<=100,slug
 html=(root/'insights'/slug/'index.html').read_text();p=Page(html)
 visible=' '.join(''.join(p.text).split())
 assert p.h1==1 and a['title'] in visible,slug
 assert a['intro'] in visible and a['cta'] in visible,slug
 assert p.meta['description']==a['summary'],slug
 assert 'Quick answer' in visible and f"Updated {a['dateModified']}" in visible,slug
 body=html.split('<div class="article-body">',1)[1].split('class="article-related"',1)[0]
 assert not any('/request-a-quote' in x for x in Page(body).links),(slug,'duplicate commercial CTA')
 assert '<aside aria-label="Packaging brief"' in html,slug
 for href in p.links:
  if href.startswith('/') and not href.startswith('//'):
   path=unquote(urlsplit(href).path).strip('/')
   assert (root/path).is_file() or (root/path/'index.html').is_file(),(slug,href)
 assert not re.search(r'In today.s competitive market|In conclusion|anonymized project discussion|20–35%|\$2–4',visible,re.I),slug
 for raw in re.findall(r'<script[^>]*type="application/ld\+json"[^>]*>(.*?)</script>',html,re.S):
  data=json.loads(raw)
  for node in data.get('@graph',[data]):
   if node.get('@type')=='Article':
    assert node['headline']==a['title'] and node['dateModified']==a['dateModified'],slug
   if node.get('@type')=='FAQPage':assert node['mainEntity'],slug
case=Page((root/'case-studies/index.html').read_text())
assert 'Anonymized project discussion' not in ' '.join(case.text)
for slug in ['packaging-inserts-for-handmade-glass-products','fold-flat-triangular-gift-box-shipping-volume']:
 assert updates[slug]['title'] in ' '.join(case.text),slug
print(f'{len(updates)} articles: Quick Answers, unique metadata, editorial records, internal links, schema and case directory passed')
# Every guide has exactly one primary knowledge topic; none disappear from the hub.
topics=json.loads(Path('lib/knowledge-taxonomy.ts').read_text().split(' = ',1)[1].rstrip(';\n'))
owned=[slug for topic in topics for slug in topic['slugs']]
assert len(owned)==len(set(owned)), 'Duplicate knowledge topic ownership'
assert set(owned)==set(updates), 'Knowledge taxonomy must cover every guide'
hub=Page((root/'insights/index.html').read_text())
for slug in owned:assert '/insights/'+slug in hub.links,slug
print(f'{len(owned)} guides assigned once across {len(topics)} knowledge topics; hub links passed')
