"""Keep the source preflight and exported-page validation on the same imported guide batches."""
import re
from pathlib import Path

def guide_paths(root: Path) -> list[Path]:
    src = (root / 'lib/articles.ts').read_text(encoding='utf-8')
    names = re.findall(r"""from\s+['"]\./([^'"]+\.json)['"]""", src)
    assert names.count('buyer-article-updates.json') == 1, 'Missing or ambiguous original article updates'
    assert len(names) == len(set(names)), 'Repeated guide import'
    return [root / 'lib' / name for name in names if name != 'buyer-article-updates.json']
