import Head from 'next/head'
import { useMemo, useState } from 'react'
import { FX, SERVICE_PCT, SERVICE_MIN, RATE_AIR, RATE_SEA, WA_SN, WA_FR } from '@/lib/config'

const formatFCFA = (n) => new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 }).format(Math.round(n)) + ' FCFA';
const formatEUR = (n) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(n || 0);

const detectStore = (url) => {
  try {
    const u = new URL(url);
    const h = u.hostname.replace('www.', '');
    if (h.includes('shein')) return 'SHEIN';
    if (h.includes('amazon')) return 'Amazon';
    if (h.includes('sephora')) return 'Sephora';
    if (h.includes('temu')) return 'Temu';
    if (h.includes('zara')) return 'Zara';
    return h;
  } catch { return ''; }
};

export default function Home() {
  const [fx, setFx] = useState(FX);
  const [servicePct, setServicePct] = useState(SERVICE_PCT);
  const [serviceMin, setServiceMin] = useState(SERVICE_MIN);
  const [mode, setMode] = useState('air');
  const [rateAir, setRateAir] = useState(RATE_AIR);
  const [rateSea, setRateSea] = useState(RATE_SEA);

  const [items, setItems] = useState([{ url: '', store: '', priceEUR: '', weightKg: '' }]);
  const addItem = () => setItems((arr) => [...arr, { url: '', store: '', priceEUR: '', weightKg: '' }]);
  const removeItem = (idx) => setItems((arr) => arr.filter((_, i) => i !== idx));
  const update = (idx, field, value) => {
    setItems((arr) => arr.map((it, i) => (i === idx ? { ...it, [field]: value } : it)));
    if (field === 'url') {
      const store = detectStore(value);
      setItems((arr) => arr.map((it, i) => (i === idx ? { ...it, store } : it)));
    }
  };

  const totals = useMemo(() => {
    const parsed = items.map((it) => ({
      ...it,
      nPrice: Number(String(it.priceEUR).replace(',', '.')) || 0,
      nWeight: Number(String(it.weightKg).replace(',', '.')) || 0,
    }));
    const productEUR = parsed.reduce((s, it) => s + it.nPrice, 0);
    const productFCFA = productEUR * fx;
    const kg = parsed.reduce((s, it) => s + it.nWeight, 0);
    const rate = mode === 'air' ? rateAir : rateSea;
    const shipping = kg * rate;
    const service = Math.max((productFCFA * servicePct) / 100, serviceMin);
    const total = productFCFA + shipping + service;
    return { parsed, productEUR, productFCFA, kg, rate, shipping, service, total };
  }, [items, fx, servicePct, serviceMin, mode, rateAir, rateSea]);

  const buildWhatsAppText = () => {
    const lines = items.map((it, i) => `#${i+1} ${it.store || 'Boutique'}\nLien: ${it.url}\nPrix: ${it.priceEUR} €\nPoids: ${it.weightKg} kg`).join("\n\n");
    return `Bonjour SénShopping, voici ma commande :\n\n${lines}\n\nRésumé:\nProduits: ${totals.productEUR.toFixed(2)} € (${Math.round(totals.productFCFA)} FCFA)\nPoids total: ${totals.kg.toFixed(2)} kg\nTransport: ${Math.round(totals.shipping)} FCFA\nFrais de service: ${Math.round(totals.service)} FCFA\nTOTAL estimé: ${Math.round(totals.total)} FCFA`;
  };

  const boutiques = [
    { name: 'SHEIN', logo: 'https://logo.clearbit.com/shein.com' },
    { name: 'Sephora', logo: 'https://logo.clearbit.com/sephora.com' },
    { name: 'Amazon', logo: 'https://logo.clearbit.com/amazon.com' },
    { name: 'Temu', logo: 'https://logo.clearbit.com/temu.com' },
    { name: 'Zara', logo: 'https://logo.clearbit.com/zara.com' },
    { name: 'H&M', logo: 'https://logo.clearbit.com/hm.com' },
    { name: 'Decathlon', logo: 'https://logo.clearbit.com/decathlon.com' },
    { name: 'ASOS', logo: 'https://logo.clearbit.com/asos.com' },
    { name: 'FNAC', logo: 'https://logo.clearbit.com/fnac.com' },
    { name: 'Darty', logo: 'https://logo.clearbit.com/darty.com' },
    { name: 'Cdiscount', logo: 'https://logo.clearbit.com/cdiscount.com' },
    { name: 'La Redoute', logo: 'https://logo.clearbit.com/laredoute.com' },
    { name: 'Boulanger', logo: 'https://logo.clearbit.com/boulanger.com' },
    { name: 'Leroy Merlin', logo: 'https://logo.clearbit.com/leroymerlin.fr' },
    { name: 'IKEA', logo: 'https://logo.clearbit.com/ikea.com' },
    { name: 'Kiabi', logo: 'https://logo.clearbit.com/kiabi.com' },
    { name: 'Mango', logo: 'https://logo.clearbit.com/mango.com' },
    { name: 'Uniqlo', logo: 'https://logo.clearbit.com/uniqlo.com' },
    { name: 'Zalando', logo: 'https://logo.clearbit.com/zalando.com' },
    { name: 'Sarenza', logo: 'https://logo.clearbit.com/sarenza.com' },
    { name: 'Courir', logo: 'https://logo.clearbit.com/courir.com' },
    { name: 'Nike', logo: 'https://logo.clearbit.com/nike.com' },
    { name: 'Adidas', logo: 'https://logo.clearbit.com/adidas.com' },
    { name: 'Go Sport', logo: 'https://logo.clearbit.com/go-sport.com' },
    { name: 'Apple Store', logo: 'https://logo.clearbit.com/apple.com' },
    { name: 'Samsung', logo: 'https://logo.clearbit.com/samsung.com' },
    { name: 'Nocibé', logo: 'https://logo.clearbit.com/nocibe.fr' },
    { name: 'Marionnaud', logo: 'https://logo.clearbit.com/marionnaud.fr' },
    { name: 'Auchan', logo: 'https://logo.clearbit.com/auchan.fr' },
    { name: 'Carrefour', logo: 'https://logo.clearbit.com/carrefour.fr' },
    { name: 'Rue du Commerce', logo: 'https://logo.clearbit.com/rueducommerce.fr' },
    { name: 'Cultura', logo: 'https://logo.clearbit.com/cultura.com' },
    { name: 'Etam', logo: 'https://logo.clearbit.com/etam.com' },
    { name: 'Pimkie', logo: 'https://logo.clearbit.com/pimkie.com' },
  ];

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      <Head>
        <title>SénShopping — Achetez en Europe, payez en FCFA, livré au Sénégal</title>
        <meta name="description" content="SénShopping : commandez sur Shein, Amazon, Sephora, Temu, Zara, Fnac, Darty… Paiement en FCFA (Wave, Orange Money), livraison au Sénégal. Simulateur de panier inclus." />
        <link rel="canonical" href="https://senshopping.sn/" />
        <meta property="og:title" content="SénShopping — Achetez en Europe, livré au Sénégal" />
        <meta property="og:description" content="Commandez sur vos boutiques préférées, payez en FCFA, livraison rapide au Sénégal." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://senshopping.sn/" />
      </Head>

      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.svg" alt="SénShopping" className="w-10 h-10 rounded-2xl border" />
            <div className="leading-tight">
              <div className="text-xl font-bold">SénShopping</div>
              <div className="text-xs text-neutral-500">Achetez en Europe. Payez en FCFA. Livré au Sénégal.</div>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#simulateur" className="hover:text-emerald-700">Simulateur</a>
            <a href="#boutiques" className="hover:text-emerald-700">Boutiques</a>
            <a href="#paiement" className="hover:text-emerald-700">Paiement</a>
            <a href="#contact" className="hover:text-emerald-700">Contact</a>
          </nav>
        </div>
      </header>

      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold leading-tight">Commandez sur <span className="text-emerald-600">Shein, Sephora, Amazon, Temu, Zara…</span><br/>Nous achetons en France et livrons au Sénégal.</h1>
            <p className="mt-4 text-neutral-600">Envoyez vos liens, recevez un devis clair (produit + service + transport), payez en FCFA (Wave / Orange Money), et suivez votre commande sur WhatsApp.</p>
            <div className="mt-6 flex gap-3">
              <a href="#simulateur" className="px-5 py-3 rounded-2xl bg-emerald-600 text-white font-medium shadow">Simuler mon panier</a>
              <a href={`https://wa.me/${WA_SN.replace(/\D/g,'')}?text=${encodeURIComponent('Bonjour SénShopping, voici ma demande :')}`} target="_blank" rel="noreferrer" className="px-5 py-3 rounded-2xl border font-medium">WhatsApp Sénégal</a>
              <a href={`https://wa.me/${WA_FR.replace(/\D/g,'')}?text=${encodeURIComponent('Bonjour SénShopping, voici ma demande :')}`} target="_blank" rel="noreferrer" className="px-5 py-3 rounded-2xl border font-medium">WhatsApp France</a>
            </div>
          </div>
          <div className="relative">
            <div className="rounded-3xl border bg-neutral-50 p-6 shadow-sm">
              <ul className="space-y-3 text-sm">
                <li>✅ Pas besoin de carte internationale</li>
                <li>✅ Paiement local : Wave, Orange Money</li>
                <li>✅ Expéditions aériennes et maritimes</li>
                <li>✅ Devis en temps réel et suivi WhatsApp</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="simulateur" className="bg-white border-t">
        <div className="max-w-6xl mx-auto px-4 py-10">
          <h2 className="text-2xl font-bold mb-2">Simulateur de panier</h2>
          <p className="text-neutral-600 mb-6">Collez vos liens produits, indiquez le prix en € et le poids estimé (kg). Le calcul est instantané et transparent.</p>

          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <div className="rounded-2xl border p-4">
              <div className="font-medium mb-3">Paramètres</div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <label className="flex flex-col gap-1">
                  <span>Taux de change (1 € → FCFA)</span>
                  <input type="number" className="rounded-xl border px-3 py-2" value={fx} onChange={(e)=>setFx(Number(e.target.value)||0)} />
                </label>
                <label className="flex flex-col gap-1">
                  <span>Frais de service (%)</span>
                  <input type="number" className="rounded-xl border px-3 py-2" value={servicePct} onChange={(e)=>setServicePct(Number(e.target.value)||0)} />
                </label>
                <label className="flex flex-col gap-1">
                  <span>Min. frais de service (FCFA)</span>
                  <input type="number" className="rounded-xl border px-3 py-2" value={serviceMin} onChange={(e)=>setServiceMin(Number(e.target.value)||0)} />
                </label>
                <div className="flex flex-col gap-1">
                  <span>Mode d'expédition</span>
                  <div className="flex gap-3">
                    <label className="flex items-center gap-2"><input type="radio" name="mode" checked={mode==='air'} onChange={()=>setMode('air')} /> Aérien</label>
                    <label className="flex items-center gap-2"><input type="radio" name="mode" checked={mode==='sea'} onChange={()=>setMode('sea')} /> Maritime</label>
                  </div>
                </div>
                <label className="flex flex-col gap-1">
                  <span>Tarif aérien (FCFA/kg)</span>
                  <input type="number" className="rounded-xl border px-3 py-2" value={rateAir} onChange={(e)=>setRateAir(Number(e.target.value)||0)} />
                </label>
                <label className="flex flex-col gap-1">
                  <span>Tarif maritime (FCFA/kg)</span>
                  <input type="number" className="rounded-xl border px-3 py-2" value={rateSea} onChange={(e)=>setRateSea(Number(e.target.value)||0)} />
                </label>
              </div>
            </div>

            <div className="rounded-2xl border p-4 bg-neutral-50">
              <div className="font-medium mb-3">Résumé</div>
              <div className="text-sm space-y-1">
                <div className="flex justify-between"><span>Produits</span><span>{formatEUR(totals.productEUR)} • {formatFCFA(totals.productFCFA)}</span></div>
                <div className="flex justify-between"><span>Poids total</span><span>{totals.kg.toFixed(2)} kg</span></div>
                <div className="flex justify-between"><span>Transport ({mode === 'air' ? 'aérien' : 'maritime'} @ {formatFCFA(totals.rate)} / kg)</span><span>{formatFCFA(totals.shipping)}</span></div>
                <div className="flex justify-between"><span>Frais de service ({servicePct}% min {formatFCFA(serviceMin)})</span><span>{formatFCFA(totals.service)}</span></div>
                <div className="border-t my-2"></div>
                <div className="flex justify-between font-semibold text-lg"><span>Total estimé</span><span>{formatFCFA(totals.total)}</span></div>
              </div>
              <div className="mt-4 flex gap-3">
                <a href={`https://wa.me/${WA_SN.replace(/\D/g,'')}?text=${encodeURIComponent(buildWhatsAppText())}`} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-sm">Envoyer ma commande (SN)</a>
                <a href={`https://wa.me/${WA_FR.replace(/\D/g,'')}?text=${encodeURIComponent(buildWhatsAppText())}`} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-xl border text-sm">WhatsApp France</a>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border overflow-hidden">
            <div className="grid grid-cols-12 bg-neutral-100 text-xs font-semibold">
              <div className="col-span-5 p-3">Lien produit</div>
              <div className="col-span-2 p-3">Boutique</div>
              <div className="col-span-2 p-3">Prix (€)</div>
              <div className="col-span-2 p-3">Poids (kg)</div>
              <div className="col-span-1 p-3"></div>
            </div>
            {items.map((it, idx) => (
              <div key={idx} className="grid grid-cols-12 border-t items-center">
                <div className="col-span-5 p-2">
                  <input placeholder="https://www.shein.com/..." className="w-full rounded-xl border px-3 py-2 text-sm" value={it.url} onChange={(e)=>update(idx, 'url', e.target.value)} />
                </div>
                <div className="col-span-2 p-2">
                  <input className="w-full rounded-xl border px-3 py-2 text-sm" value={it.store} onChange={(e)=>update(idx, 'store', e.target.value)} placeholder="Boutique" />
                </div>
                <div className="col-span-2 p-2">
                  <input type="number" className="w-full rounded-xl border px-3 py-2 text-sm" value={it.priceEUR} onChange={(e)=>update(idx, 'priceEUR', e.target.value)} placeholder="0.00" />
                </div>
                <div className="col-span-2 p-2">
                  <input type="number" className="w-full rounded-xl border px-3 py-2 text-sm" value={it.weightKg} onChange={(e)=>update(idx, 'weightKg', e.target.value)} placeholder="0.00" />
                </div>
                <div className="col-span-1 p-2 flex justify-end">
                  <button onClick={()=>removeItem(idx)} className="px-3 py-2 text-sm rounded-xl border hover:bg-neutral-100">Suppr.</button>
                </div>
              </div>
            ))}
            <div className="p-3">
              <button onClick={addItem} className="px-4 py-2 rounded-xl bg-neutral-900 text-white text-sm">+ Ajouter un article</button>
            </div>
          </div>
        </div>
      </section>

      <section id="boutiques" className="bg-white border-t">
        <div className="max-w-6xl mx-auto px-4 py-10">
          <h2 className="text-2xl font-bold mb-2">Boutiques prises en charge</h2>
          <p className="text-neutral-600 mb-6">Voici une sélection des plateformes populaires. Vous pouvez aussi envoyer des liens d'autres sites européens ou américains.</p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {boutiques.map((b)=> (
              <div key={b.name} className="rounded-2xl border p-4 flex flex-col items-center justify-center bg-neutral-50">
                <img src={b.logo} alt={b.name} className="h-10 mb-2 object-contain" />
                <span className="text-sm font-medium">{b.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="paiement" className="bg-white border-t">
        <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-2 gap-6 items-start">
          <div>
            <h2 className="text-2xl font-bold mb-2">Paiement sécurisé</h2>
            <p className="text-neutral-600 mb-4">Payez en toute simplicité via <strong>Wave</strong> ou <strong>Orange Money</strong>. Intégration API en cours d'activation. Vous pouvez déjà régler par QR Code/numéro marchand.</p>
            <ul className="list-disc pl-5 text-sm space-y-2 text-neutral-700">
              <li>Validation du devis → génération d'un lien/QR de paiement.</li>
              <li>Confirmation instantanée et reçu envoyé sur WhatsApp.</li>
              <li>Remboursement possible si article indisponible (selon CGV).</li>
            </ul>
          </div>
          <div className="rounded-2xl border p-4 bg-neutral-50">
            <div className="font-medium mb-3">Statut d'intégration</div>
            <div className="text-sm space-y-1">
              <div>• API <strong>Wave</strong> : en cours</div>
              <div>• API <strong>Orange Money</strong> : en cours</div>
              <div>• Paiement manuel (provisoire) : disponible</div>
            </div>
            <div className="mt-4 flex gap-3">
              <a href={`https://wa.me/${WA_SN.replace(/\D/g,'')}?text=${encodeURIComponent('Je souhaite régler ma commande.')}`} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-sm">Payer maintenant</a>
              <a href="#simulateur" className="px-4 py-2 rounded-xl border text-sm">Simuler d'abord</a>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-white border-t">
        <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-6 items-start">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold mb-2">Contact & Commandes</h2>
            <p className="text-neutral-600 mb-4">Envoyez vos liens par WhatsApp avec votre nom et votre ville. Nous répondons avec un devis détaillé.</p>
            <div className="rounded-2xl border p-4 grid md:grid-cols-2 gap-4 text-sm bg-neutral-50">
              <div>
                <div className="font-semibold mb-1">WhatsApp Sénégal</div>
                <div>{WA_SN}</div>
              </div>
              <div>
                <div className="font-semibold mb-1">WhatsApp France</div>
                <div>{WA_FR}</div>
              </div>
              <div>
                <div className="font-semibold mb-1">Email</div>
                <div>contact@senshopping.sn</div>
              </div>
              <div>
                <div className="font-semibold mb-1">Horaires</div>
                <div>Lun–Sam · 9h–19h</div>
              </div>
            </div>
          </div>
          <div className="rounded-3xl border p-5 bg-gradient-to-br from-emerald-50 to-yellow-50">
            <div className="text-lg font-bold mb-2">Grille de tarifs</div>
            <ul className="text-sm space-y-1">
              <li>• Aérien : {formatFCFA(rateAir)} / kg</li>
              <li>• Maritime : {formatFCFA(rateSea)} / kg</li>
              <li>• Frais de service : {servicePct}% (min. {formatFCFA(serviceMin)})</li>
              <li>• Taux de change : 1 € = {fx} FCFA</li>
            </ul>
            <p className="text-xs text-neutral-600 mt-3">Tarifs indicatifs. Taxes douanières éventuelles communiquées au client si applicables.</p>
          </div>
        </div>
      </section>

      <footer className="border-t bg-white">
        <div className="max-w-6xl mx-auto px-4 py-6 text-xs text-neutral-500 flex flex-wrap gap-3 justify-between">
          <div>© {new Date().getFullYear()} SénShopping — Tous droits réservés.</div>
          <div>Mentions légales · CGV · Politique de confidentialité</div>
        </div>
      </footer>

      <a
        href={`https://wa.me/${WA_SN.replace(/\D/g,'')}?text=${encodeURIComponent('Bonjour SénShopping, je souhaite passer une commande.')}`}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-4 right-4 rounded-full shadow-lg px-5 py-3 bg-emerald-600 text-white font-semibold"
      >WhatsApp</a>
    </div>
  )
}
