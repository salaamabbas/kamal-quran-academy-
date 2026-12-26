#!/usr/bin/env python3
"""Configure absolute sharing/canonical URLs and sitemap after choosing the public HTTPS address."""
import argparse, html, json, re
from pathlib import Path
from urllib.parse import urlsplit
from xml.etree.ElementTree import Element, SubElement, ElementTree, register_namespace

PAGES=("index.html","about.html","courses.html","fees.html","register.html","testimonials.html","contact.html","privacy.html")
def configure(root:Path, base:str):
    raw=base.strip()
    parts=urlsplit(raw)
    if parts.scheme!="https" or not parts.hostname or parts.username or parts.password or parts.query or parts.fragment:
        raise ValueError("Use the final public HTTPS site address, without a query or fragment.")
    if any(x in parts.path for x in ("..","//","\\","<",">","\"","'"," ")):
        raise ValueError("Use a clean deployment path.")
    base=raw.rstrip("/")+"/"
    site_image=base+"assets/social-preview.jpg"
    pages=[]
    for file in PAGES:
        p=root/file
        page=p.read_text(encoding="utf-8")
        canonical=base if file=="index.html" else base+file
        pages.append(canonical)
        page=re.sub(r'<link\s+rel="canonical"[^>]*>','',page,flags=re.I)
        page=re.sub(r'<meta\s+property="og:url"[^>]*>','',page,flags=re.I)
        page=re.sub(r'<meta\s+property="og:image"[^>]*>','<meta property="og:image" content="'+html.escape(site_image,quote=True)+'">',page,flags=re.I)
        metadata='<link rel="canonical" href="'+html.escape(canonical,quote=True)+'"><meta property="og:url" content="'+html.escape(canonical,quote=True)+'">'
        page=page.replace('</head>',metadata+'</head>',1)
        if file=="index.html":
            def set_schema(match):
                data=json.loads(match.group(1));data["url"]=base;data["logo"]=base+"assets/logo.webp"
                return '<script type="application/ld+json">'+json.dumps(data,ensure_ascii=False).replace("<","\\u003c")+'</script>'
            page=re.sub(r'<script type="application/ld\+json">(.*?)</script>',set_schema,page,flags=re.S)
        p.write_text(page,encoding="utf-8")
    ns="http://www.sitemaps.org/schemas/sitemap/0.9"
    register_namespace("",ns)
    sitemap=Element("{"+ns+"}urlset")
    for url in pages:SubElement(SubElement(sitemap,"{"+ns+"}url"),"{"+ns+"}loc").text=url
    ElementTree(sitemap).write(root/"sitemap.xml",encoding="utf-8",xml_declaration=True)
    # robots.txt is a domain-root convention, not a repository-subdirectory convention.
    if parts.path in ("","/"):
        (root/"robots.txt").write_text("User-agent: *\nAllow: /\nSitemap: "+base+"sitemap.xml\n",encoding="utf-8")
    print("Configured",len(pages),"pages and sitemap:",base+"sitemap.xml")

if __name__=="__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("base_url",help="Final public HTTPS URL, including a GitHub repository path if applicable")
    parser.add_argument("--root",type=Path,default=Path(__file__).resolve().parents[1])
    args=parser.parse_args()
    try:configure(args.root.resolve(),args.base_url)
    except ValueError as exc:parser.error(str(exc))
