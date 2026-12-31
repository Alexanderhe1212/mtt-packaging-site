"""Check crawlable, family-correct product help and all three enquiry links."""
import json
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit,parse_qs
class Links(HTMLParser):
    def __init__(self,text):
        super().__init__();self.links=[];self.ctas=[];self.feed(text)
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=='a':
            self.links.append(a.get('href',''))
            if a.get('class')=='button' and 'request-a-quote?product=' in a.get('href',''):self.ctas.append(a['href'])
import re
sources=re.findall(r"from\s+['\"]\./([^'\"]+\.json)['\"]",Path('lib/products.ts').read_text())
products=[p for source in sources for p in json.loads((Path('lib')/source).read_text())]
assert len(products)==len({p['code']for p in products}) and len(products)>=318
guides={'rigid':'custom-rigid-boxes','carton':'folding-cartons','corrugated':'corrugated-boxes','bag':'custom-paper-bags','metal':'custom-metal-tins'}
root=Path('dist/client')
for p in products:
    for prefix in ('',):
        path=f"{prefix}/products/{p['slug']}";text=(root/(path.strip('/')+'.html')).read_text();page=Links(text)
        assert '/packaging/'+guides[p['family']] in page.links,path
        assert '/how-we-work' in page.links,path
        if p['family'] not in ('bag','metal'):assert '/packaging/custom-inserts' in page.links,path
        assert len(page.ctas)==3 and len(set(page.ctas))==1,(path,page.ctas)
        query=parse_qs(urlsplit(page.ctas[0]).query)
        assert query['product_family']==[p['family']],path
        assert query['product']==[p['code']+' '+p['nameZh' if prefix else 'name']],path
        assert urlsplit(page.ctas[0]).path==prefix+'/request-a-quote',path
print(f'{len(products)} EN products: correct family guides, sample-process links and three consistent crawlable enquiry links pass.')
