"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { games } from "./games";
import { CHECKED, carParts, fits, items, stores, swaps, type Item, type Piece } from "./data";

const usd = (n: number) => `$${n.toFixed(n % 1 ? 2 : 0)}`;
const money = (i: Item) => i.priceLabel ?? (i.price == null ? "Check price" : `$${i.price.toFixed(i.price % 1 ? 2 : 0)}`);
const cats = ["All", "Sets", "Tops", "Bottoms", "Belts"] as const;
const budgets = [["Any budget", Infinity], ["Under $50", 50], ["Under $100", 100], ["Under $150", 150]] as const;
const sections = [["maybe", "Maybe"], ["wants", "Wants"], ["parts", "MR2 parts"], ["fits", "Fits"], ["games", "Games"], ["stores", "Stores"], ["got", "Got it"]];

function Photo({ item }: { item: Item }) {
  return item.img
    // eslint-disable-next-line @next/next/no-img-element
    ? <img src={`/items/${item.img}.webp`} alt={item.name} loading="lazy" />
    : <div className="nophoto"><span>{item.brand}</span><small>[ no photo yet ]</small></div>;
}

function Head({ id, title, sub }: { id: string; title: string; sub: string }) {
  return (<header id={id} className="head"><div className="brackets" aria-hidden>[[<br />&nbsp;&nbsp;[{title}]<br />&nbsp;&nbsp;&nbsp;]]]</div><h2 className="sr-only">{title}</h2><p>{sub}</p></header>);
}

export default function Home() {
  const [pct, setPct] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > window.innerHeight * 0.45);
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const [entered, setEntered] = useState(false);
  const [menu, setMenu] = useState(false);
  const [sound, setSound] = useState(false);
  const [cat, setCat] = useState<(typeof cats)[number]>("All");
  const [max, setMax] = useState<number>(Infinity);
  const [sort, setSort] = useState("top");
  const [open, setOpen] = useState<Item | null>(null);
  const [picks, setPicks] = useState<string[]>([]);
  const [tray, setTray] = useState(false);
  const [toast, setToast] = useState("");
  const audio = useRef<AudioContext | null>(null);

  useEffect(() => {
    const t = setInterval(() => setPct((p) => Math.min(100, p + 4)), 40);
    const load = setTimeout(() => { try { setPicks(JSON.parse(localStorage.getItem("picks") ?? "[]")); } catch {} }, 0);
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(null); setMenu(false); setTray(false); } };
    window.addEventListener("keydown", esc);
    return () => { clearInterval(t); clearTimeout(load); window.removeEventListener("keydown", esc); audio.current?.close(); audio.current = null; };
  }, []);

  // A soft synth drone, off until asked for.
  const toggleSound = () => {
    if (!audio.current) {
      const ctx = new AudioContext(); const gain = ctx.createGain(); gain.gain.value = 0.03; gain.connect(ctx.destination);
      for (const f of [55, 82.4, 110.3]) { const o = ctx.createOscillator(); o.frequency.value = f; o.connect(gain); o.start(); }
      audio.current = ctx;
    } else if (sound) audio.current.suspend(); else audio.current.resume();
    setSound(!sound);
  };

  const flash = (m: string) => { setToast(m); setTimeout(() => setToast(""), 2200); };
  const copy = async (text: string, ok: string) => { try { await navigator.clipboard.writeText(text); flash(ok); } catch { flash("Couldn't copy. Copy the address bar instead."); } };
  const togglePick = (id: string) => {
    const next = picks.includes(id) ? picks.filter((x) => x !== id) : [...picks, id];
    setPicks(next); try { localStorage.setItem("picks", JSON.stringify(next)); } catch {}
  };

  const wants = useMemo(() => {
    const list = items.filter((i) => i.status === "want" && (cat === "All" || i.cat === cat) && (max === Infinity || (i.price != null && i.price <= max)));
    if (sort === "low") list.sort((a, b) => (a.price ?? 1e9) - (b.price ?? 1e9));
    if (sort === "high") list.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    return list;
  }, [cat, max, sort]);
  const steam = (appid: string) => `https://store.steampowered.com/app/${appid}/`;
  const all = [
    ...games.map((g) => ({ id: g.id, brand: "Steam", name: g.name, cost: g.priceLabel, url: steam(g.appid) })),
    ...carParts.map((i) => ({ id: i.id, brand: i.brand, name: i.name, cost: money(i), url: i.links[0][1] })),
    ...Object.values(swaps).flat().map((x) => ({ id: x.id, brand: x.brand, name: x.name, cost: usd(x.price), url: x.url })),
    ...items.map((i) => ({ id: i.id, brand: i.brand, name: i.name, cost: money(i), url: i.links[0][1] })),
    ...fits.flatMap((f) => f.pieces.map((x) => ({ id: x.id, brand: x.brand, name: x.name, cost: usd(x.price), url: x.url }))),
  ];
  const picked = picks.flatMap((id) => all.find((x) => x.id === id) ?? []);

  const row = (x: Piece) => (
    <li key={x.id}>
      <a href={x.url} target="_blank" rel="noreferrer">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/items/${x.img}.webp`} alt="" loading="lazy" />
        <span>{x.name}<small>{x.brand} · {usd(x.price)} ↗</small></span>
      </a>
      <button aria-label={`Gift ${x.name}`} aria-pressed={picks.includes(x.id)} onClick={() => togglePick(x.id)}>{picks.includes(x.id) ? "✓" : "+"}</button>
    </li>
  );

  const card = (i: Item) => (
    <article key={i.id} className={`card ${i.status}`}>
      <button className="shot" onClick={() => setOpen(i)} aria-label={`Details: ${i.name}`}><Photo item={i} />{i.top && <b>TOP WANT</b>}</button>
      <div className="meta"><small>{i.brand}</small><h3>{i.name}</h3>
        <div className="row"><span>{money(i)}</span>
          {i.status !== "got" && <button aria-pressed={picks.includes(i.id)} onClick={() => togglePick(i.id)}>{picks.includes(i.id) ? "✓ picked" : "+ gift this"}</button>}
        </div>
        {swaps[i.id] && <div className="swap"><small>Shaka Wear swap</small><ul>{swaps[i.id].map(row)}</ul></div>}
      </div>
    </article>
  );

  return (
    <>
      <div className="bg" aria-hidden>
        <picture><source media="(max-aspect-ratio: 4/5)" srcSet="/art/hero-tall.webp" /><img src="/art/hero-wide.webp" alt="" /></picture>
        <div className="street" style={{ opacity: scrolled ? 1 : 0 }} />
      </div>
      {!entered && (
        <div className="pre">
          <div className="load" aria-hidden>[[<br />&nbsp;&nbsp;[loading]<br />&nbsp;&nbsp;&nbsp;]]]<br />&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[{pct}%]</div>
          <div className="intro">
            <p>Birthdays come around.<br />Guessing sizes and brands<br />is the hard part.</p>
            <p>So here is the list.</p>
            <p><strong>This is Waleed&apos;s wishlist.</strong></p>
            <button className="tick" disabled={pct < 100} onClick={() => setEntered(true)}>ENTER</button>
          </div>
        </div>
      )}
      <nav className="bar">
        <a href="#top" className="logo">WALEED&apos;S<br />WISH<br />LIST</a>
        <span className="ver">1.0</span>
        <button onClick={toggleSound} aria-pressed={sound}>Sound: {sound ? "On" : "Off"}</button>
        <button onClick={() => setMenu(!menu)} aria-expanded={menu}>{menu ? "CLOSE" : "MENU"}</button>
      </nav>
      {menu && <div className="menu">{sections.map(([id, l]) => <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>[ {l} ]</a>)}<button onClick={() => copy(location.href, "Link copied")}>[ Copy link ]</button></div>}

      <main id="top" inert={!entered}>
        <section className="hero">
          <div>
            <div className="brackets" aria-hidden>[<br />[ABOUT]<br />&nbsp;&nbsp;&nbsp;]]]</div>
            <h1>Stuff I actually want. Boxy or cropped tops, baggy or wide pants, washed denim, a wide belt. No skinny jeans.</h1>
            <p>Shopping for me? Tap <em>+ gift this</em> to save your picks. Ask me for my size before you order.</p>
            <a className="tick" href="#maybe">SEE THE LIST</a>
          </div>
        </section>

        <section><Head id="maybe" title="MAYBE" sub="Still thinking about these." /><div className="grid">{items.filter((i) => i.status === "maybe").map(card)}</div></section>

        <section>
          <Head id="wants" title="WANTS" sub={`Prices and stock as of ${CHECKED}. Check the store before buying.`} />
          <div className="filters">
            {cats.map((c) => <button key={c} aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
            <select aria-label="Budget" value={max} onChange={(e) => setMax(Number(e.target.value))}>{budgets.map(([l, v]) => <option key={l} value={v}>{l}</option>)}</select>
            <select aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value)}><option value="top">Most wanted</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select>
          </div>
          <div className="grid">{wants.map(card)}</div>
          {!wants.length && <p>Nothing matches. Try a different filter.</p>}
        </section>


        <section><Head id="parts" title="MR2 PARTS" sub="For the car." /><div className="grid">{carParts.map(card)}</div></section>

        <section>
          <Head id="fits" title="FITS" sub="The looks, built from stores I like. Mostly Shaka Wear. Shoes not included." />
          <div className="grid fits">{fits.map((f) => (
            <article key={f.name} className="card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <div className="shot"><img src={`/items/${f.img}.webp`} alt={f.name} loading="lazy" />{f.art && <b>AI MOCKUP</b>}</div>
              <div className="meta"><h3>{f.name}</h3><small>Whole fit: {usd(f.pieces.reduce((t, x) => t + Math.round(x.price * 100), 0) / 100)}</small>
                <ul>{f.pieces.map(row)}</ul>
              </div>
            </article>))}
          </div>
        </section>

        <section>
          <Head id="games" title="GAMES" sub={`From my Steam wishlist. Prices as of ${CHECKED}, and sales change often.`} />
          <div className="grid games">{games.map((g) => (
            <article key={g.id} className="card">
              <a className="shot" href={steam(g.appid)} target="_blank" rel="noreferrer">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/games/${g.appid}.webp`} alt={g.name} loading="lazy" />
              </a>
              <div className="meta"><h3>{g.name}</h3>
                <div className="row"><span>{g.priceLabel}</span>
                  <button aria-pressed={picks.includes(g.id)} onClick={() => togglePick(g.id)}>{picks.includes(g.id) ? "✓ picked" : "+ gift this"}</button>
                </div>
              </div>
            </article>))}
          </div>
          <p><a className="tick" href="https://store.steampowered.com/wishlist/profiles/76561198970369384/?st=12504375541214297643" target="_blank" rel="noreferrer">OPEN ON STEAM ↗</a></p>
        </section>

        <section><Head id="stores" title="STORES" sub="Want to surprise me? Browse these stores for gift ideas." />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="banner" src="/art/rack.webp" alt="" loading="lazy" />
          <ul className="stores">{stores.map(([n, u, note]) => <li key={n}><a href={u} target="_blank" rel="noreferrer"><span>{n}</span><small>{note}</small><i>↗</i></a></li>)}</ul>
        </section>

        <section><Head id="got" title="GOT IT" sub="Already in the closet." /><div className="grid">{items.filter((i) => i.status === "got").map(card)}</div></section>
      </main>

      {picked.length > 0 && entered && (
        <aside className="tray">
          <button className="tick" onClick={() => setTray(!tray)} aria-expanded={tray}>MY GIFT PICKS [{picked.length}]</button>
          {tray && <div>
            {picked.map((i) => <p key={i.id}><a href={i.url} target="_blank" rel="noreferrer">{i.brand}: {i.name} ↗</a><button aria-label={`Remove ${i.name}`} onClick={() => togglePick(i.id)}>✕</button></p>)}
            <button className="tick" onClick={() => copy(picked.map((i) => `${i.brand} ${i.name} (${i.cost}) ${i.url}`).join("\n"), "Picks copied")}>COPY PICKS</button>
            <small>Saved only on this device. Others can&apos;t see them, so tell family what you&apos;re getting.</small>
          </div>}
        </aside>
      )}

      {open && (
        <div className="modal" onClick={() => setOpen(null)}>
          <div role="dialog" aria-modal="true" aria-label={open.name} onClick={(e) => e.stopPropagation()}>
            <div className="shot"><Photo item={open} /></div>
            <div className="meta">
              <button autoFocus onClick={() => setOpen(null)}>✕ close</button>
              <small>{open.brand}</small><h3>{open.name}</h3><p>{money(open)}</p><p>{open.note}</p>
              {open.links.map(([l, u]) => <a key={u} className="chip" href={u} target="_blank" rel="noreferrer">{l} ↗</a>)}
              {open.status !== "got" && <button className="tick" onClick={() => togglePick(open.id)}>{picks.includes(open.id) ? "✓ PICKED" : "+ GIFT THIS"}</button>}
            </div>
          </div>
        </div>
      )}
      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  );
}
