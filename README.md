# SénShopping — Site vitrine + Simulateur

Fonctionnalités clé :
- Simulateur : liens + € + kg → total FCFA (commission 15% + transport 10€/kg ≈ 6 550 FCFA/kg)
- Bouton WhatsApp flottant + envoi du panier (SN/FR)
- Logos des boutiques
- SEO : meta, canonical, robots.txt, sitemap.xml
- Paiements Wave / Orange Money (endpoints API à connecter)

Configuration (`lib/config.js`) : FX, SERVICE_PCT, SERVICE_MIN, RATE_AIR, RATE_SEA, WA_SN, WA_FR

Démarrage :
```
npm install
npm run dev
```
Déploiement : Vercel recommandé.
