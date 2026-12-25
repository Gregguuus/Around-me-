# Around-me

Application web (PWA) open source qui identifie, quand vous pointez votre iPhone, les lieux autour de vous : **communes, sommets, lieux-dits, monuments et points d'intérêt**.

Dans l'esprit de PeakFinder / PeakVisor, mais élargi à **tout** ce qui vous entoure — pas seulement les montagnes.

## Fonctionnalités

- Géolocalisation et orientation (boussole) de l'iPhone
- **Caméra** : ouvre la caméra arrière et affiche le nom des lieux dans la direction pointée
- **Viseur** : identifie les lieux dans la direction pointée (azimut + champ de vision), avec nom, type et distance ; les noms s'affichent dans le ciel au-dessus du paysage, avec leur altitude, comme sur PeakFinder / PeakVisor
- **Vue 3D du relief** : paysage en 3D avec les sommets et monuments nommés (altitudes Open-Meteo, rendu three.js)
- Cartes OpenStreetMap et satellite Esri ; fonds IGN Géoportail branchables via votre propre clé API gratuite
- Installable sur l'écran d'accueil (iPhone / Safari), **sans compte développeur**

## Stack

- TypeScript + Vite
- Leaflet (cartes interactives)
- API publiques et ouvertes : geo.api.gouv.fr (communes), Overpass API / OpenStreetMap (sommets, monuments, POI), Wikidata

## Développement

```bash
npm install
npm run dev     # serveur de développement
npm run build   # build de production
npm test        # tests unitaires
```

## Licence

MIT — voir [LICENSE](LICENSE).
