#!/usr/bin/env python3
"""Förbereder bilderna till Picture Swap / Bildpusslet och skriver bilder.js.

Kör:  python3 vecka/spel/bildpusslet/forbered-bilder.py <lista.json>

Listan ligger utanför repot (den säger vad veckans bilder föreställer). Varje rad:
  {"roll": "vecka" | "ovning", "n": 4, "url": "file:///sökväg/bild.png" eller "https://...",
   "sida": "...", "namn": "...", "upphov": "...", "licens": "...",   # valfritt, visas när bilden är löst
   "beskar": [x, y, sida]}    # valfritt: kvadrat i originalets pixlar, annars mitten
Nu är alla bilder Behnoshs egna foton (skärmdumpar utan platsdata), så upphov och licens behövs inte.
Veckans bilder ska stå i ordning (4×4, 5×5, 6×6). "n" behövs bara för veckans.

- Bilderna beskärs till en kvadrat och krymps till 720×720 (delbart med 3, 4, 5 och 6).
- Alla filer får neutrala namn (bilder/bild-xxxxxx.jpg).
- Veckans bilder sparas blandade: rutorna ligger i den ordning brädet börjar med. Ordningen slumpas med en
  hemlig slump (inte ett frö i repot), utan bitar på rätt plats och utan grannar som ligger som i bilden.
  Ordningen, länkar och upphov står förvrängda i bilder.js (Hemlig.gom). Skriptet skriver inte ut vad bilderna föreställer.
"""
import hashlib, io, json, os, secrets, subprocess, sys, urllib.request
from PIL import Image, ImageOps

MAPP = os.path.dirname(os.path.abspath(__file__))
STORLEK = 720
UA = 'HobbyPuzzleFetcher/1.0 (personal non-commercial script)'
CACHE = '/tmp/bildpusslet-cache'


def hamta(url):
    os.makedirs(CACHE, exist_ok=True)
    fil = os.path.join(CACHE, hashlib.sha1(url.encode()).hexdigest())
    if not os.path.exists(fil):
        req = urllib.request.Request(url, headers={'User-Agent': UA})
        with urllib.request.urlopen(req, timeout=60) as r, open(fil, 'wb') as f:
            f.write(r.read())
    im = Image.open(fil)
    im = ImageOps.exif_transpose(im)
    return im.convert('RGB')


def kvadrat(im, beskar):
    if beskar:
        x, y, s = beskar
    else:
        s = min(im.size)
        x, y = (im.width - s) // 2, (im.height - s) // 2
    return im.crop((x, y, x + s, y + s)).resize((STORLEK, STORLEK), Image.LANCZOS)


def brakigt(b, n):
    for i, t in enumerate(b):
        if t == i:
            return True
        if i % n < n - 1 and t % n < n - 1 and b[i + 1] == t + 1:
            return True
        if i + n < len(b) and t + n < len(b) and b[i + n] == t + n:
            return True
    return False


def blanda(n):
    b = list(range(n * n))
    while True:
        for k in range(len(b) - 1, 0, -1):
            j = secrets.randbelow(k + 1)
            b[k], b[j] = b[j], b[k]
        if not brakigt(b, n):
            return b


def blandad_fil(im, n, start):
    """Fil där plats p visar bit start[p]."""
    r = STORLEK // n
    ut = Image.new('RGB', im.size)
    for p, t in enumerate(start):
        bit = im.crop(((t % n) * r, (t // n) * r, (t % n + 1) * r, (t // n + 1) * r))
        ut.paste(bit, ((p % n) * r, (p // n) * r))
    return ut


def neutralt_namn(data):
    return 'bild-' + hashlib.sha256(data + secrets.token_bytes(8)).hexdigest()[:6] + '.jpg'


def main():
    lista = json.load(open(sys.argv[1]))
    os.makedirs(os.path.join(MAPP, 'bilder'), exist_ok=True)
    gamla = [f for f in os.listdir(os.path.join(MAPP, 'bilder')) if f.startswith('bild-')]
    for f in gamla:
        os.remove(os.path.join(MAPP, 'bilder', f))
    veckans, ovning = [], []
    for nr, rad in enumerate(lista):
        im = kvadrat(hamta(rad['url']), rad.get('beskar'))
        foto = {k: rad[k] for k in ('sida', 'namn', 'upphov', 'licens') if rad.get(k)} or None
        if rad['roll'] == 'vecka':
            n = rad['n']
            start = blanda(n)
            im = blandad_fil(im, n, start)
        buf = io.BytesIO()
        im.save(buf, 'JPEG', quality=84, progressive=True)
        namn = neutralt_namn(buf.getvalue())
        open(os.path.join(MAPP, 'bilder', namn), 'wb').write(buf.getvalue())
        post = {'id': namn[5:11], 'fil': 'bilder/' + namn}
        if foto:
            post['foto'] = foto
        if rad['roll'] == 'vecka':
            post.update({'n': n, 'start': start})
            veckans.append(post)
            print('vecka  %d×%d  %s  %d kB' % (n, n, namn, len(buf.getvalue()) // 1024))
        else:
            ovning.append(post)
            print('övning        %s  %d kB' % (namn, len(buf.getvalue()) // 1024))

    gomd = subprocess.run(['node', '-e', 'const H=require(process.argv[1]);let d="";process.stdin.on("data",c=>d+=c).on("end",()=>process.stdout.write(H.gom(JSON.parse(d))))',
                           os.path.join(MAPP, '..', '..', '..', 'js', 'hemlig.js')],
                          input=json.dumps(veckans, ensure_ascii=False), capture_output=True, text=True, check=True).stdout
    js = ("// Bildpusslets bilder (Picture Swap). Skrivs av forbered-bilder.py, ändra inte för hand.\n"
          "// Behnoshs egna foton, beskurna till 720×720. Veckans filer ligger blandade (se README).\n"
          "(function (rot) {\n"
          "  var Hemlig = typeof module !== 'undefined' && module.exports ? require('../../../js/hemlig.js') : (typeof window !== 'undefined' ? window : globalThis).Hemlig;\n"
          "  var B = {\n"
          "    // Veckans tre bilder, samma för alla: 4×4, 5×5, 6×6. { id, fil, n, start, foto }\n"
          "    veckans: Hemlig.las('" + gomd + "'),\n"
          "    // Övning, före eller efter veckans runda. Hela filer, blandas i telefonen.\n"
          "    ovning: " + json.dumps(ovning, ensure_ascii=False, indent=2).replace('\n', '\n    ') + "\n"
          "  };\n"
          "  if (typeof module !== 'undefined' && module.exports) module.exports = B;\n"
          "  else rot.BildpussletBilder = B;\n"
          "})(typeof window !== 'undefined' ? window : globalThis);\n")
    open(os.path.join(MAPP, 'bilder.js'), 'w').write(js)
    print('bilder.js: %d veckans, %d övning' % (len(veckans), len(ovning)))


if __name__ == '__main__':
    main()
