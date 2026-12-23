from datetime import date, datetime
from zoneinfo import ZoneInfo
"""Check enquiry-catalogue schema and three expanded buying guides in built HTML."""
import json
from runpy import run_path
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit
import xml.etree.ElementTree as ET

class Page(HTMLParser):
    def __init__(self, text):
        super().__init__(); self.schemas=[]; self.links=[]; self.ld=False; self.data=''; self.feed(text)
    def handle_starttag(self,tag,attrs):
        attrs=dict(attrs)
        if tag=='script' and attrs.get('type')=='application/ld+json': self.ld=True; self.data=''
        if tag=='a': self.links.append(attrs.get('href',''))
    def handle_data(self,data):
        if self.ld:self.data+=data
    def handle_endtag(self,tag):
        if tag=='script' and self.ld:self.schemas.append(json.loads(self.data));self.ld=False

# Editorial dates follow the site's Shanghai business calendar, regardless of runner timezone.
business_today = datetime.now(ZoneInfo('Asia/Shanghai')).date()
root=Path('dist/client')
# Use the preflight catalogue, including batches added after the original gallery launch.
products=run_path('scripts/preflight-mtt.py')['collect_products']()
ns={'s':'http://www.sitemaps.org/schemas/sitemap/0.9'}
dates={n.find('s:loc',ns).text:n.findtext('s:lastmod',None,ns) for n in ET.parse(root/'sitemap.xml').getroot()}
images_ns={**ns, 'i':'http://www.google.com/schemas/sitemap-image/1.1'}
image_urls={
    entry.findtext('s:loc', namespaces=images_ns):
        [node.text for node in entry.findall('i:image/i:loc',images_ns)]
    for entry in ET.parse(root/'sitemap-products.xml').getroot()
}
assert len(image_urls)==len(products), 'Product sitemap and catalogue sizes disagree'
for p in products:
    for prefix in ('products/',):
        path=prefix+p['slug'];page=Page((root/(path+'.html')).read_text())
        nodes=[n for s in page.schemas for n in s.get('@graph',[s])]
        assert not any(n.get('@type')=='Product' for n in nodes),path
        web=next(n for n in nodes if n.get('@type')=='WebPage' and n.get('identifier')==p['code'])
        assert web['url']=='https://mttpackaging.com/'+path,path
        assert len(web['image'])==(1 if p.get('conceptSingleView') else 6 if p['structure']=='fold-flat' else 5),path
        expected = ['https://mttpackaging.com/products/'+p['code'].lower()+f'-{i}.webp' for i in range(len(web['image']))]
        assert web['image']==expected, (path,'Gallery uses artwork assigned to another product')
        assert image_urls[web['url']]==expected, (path,'Image sitemap and structured gallery disagree')
        if p['structure']=='fold-flat': assert web['image'][-1].endswith('-5.webp'),path
        assert web['inLanguage']==('zh-Hans' if prefix.startswith('zh') else 'en'),path
        trail=next(n for n in nodes if n.get('@type')=='BreadcrumbList')
        assert trail['itemListElement'][-1]['item']==web['url'],path
        assert date(2026,9,14)<=date.fromisoformat(dates[web['url']])<=business_today,path
for slug,phrase in [('folding-cartons','Choose the carton closure'),('corrugated-boxes','Match the shipping structure'),('custom-paper-bags','Size the bag around')]:
    html=(root/('packaging/'+slug+'.html')).read_text();page=Page(html)
    assert phrase in html and 'What to approve in a sample' in html,slug
    assert '/tools/gift-box-solution-builder' in page.links and '/request-a-quote' in page.links,slug
    for href in page.links:
        if href.startswith('/') and not href.startswith('//'):
            path=urlsplit(href).path.strip('/')
            assert (root/path).exists() or (root/(path+'.html')).exists(),(slug,href)
    assert date(2026,9,14)<=date.fromisoformat(dates['https://mttpackaging.com/packaging/'+slug])<=business_today,slug
print(f'{len(products)} product pages: webpage schema, breadcrumbs, images and dates pass; 3 buying guides and links pass.')
