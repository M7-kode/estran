# Estran

Quarante ans de côtes, vues du ciel. Choisis une côte dans le monde et regarde l'eau avancer ou reculer depuis 1984.

- **Images** : Landsat 4 à 9 (NASA et USGS), Collection 2, par Microsoft Planetary Computer, sans clé.
- **Sept lieux préparés** dans `data/`, et n'importe quelle côte calculée dans le navigateur.
- Aucune dépendance, aucun compte, aucun suivi. La recherche de lieu passe par Open-Meteo.

## Lancer

```bash
npm start      # http://localhost:8080
npm test
npm run build  # dist/
```

## Mesure

1. Une image claire par période, qui couvre tout le cadre et bien placée au sol (niveau T1). Pas de Landsat 7 après mai 2003 (images rayées). Pas d'hiver au-delà de 35° de latitude (neige et glace).
2. Eau ou terre : vert contre infrarouge moyen (MNDWI), avec le proche infrarouge pour écarter toits, neige et sel.
3. Gagné ou perdu : un pixel doit basculer une fois et rester ainsi sur toute la série (une seule contradiction admise à partir de huit images), et toucher la mer ou le lac principal. Ce qui va et vient (marée, saison) est compté à part. Quand il domine, le site ne tranche pas.
4. Nuages : contrôlés sur le cadre avec le masque de Landsat, puis effacés pixel par pixel.

## Limites

Un pixel fait 30 m, la marée n'est pas corrigée, et les surfaces sont des ordres de grandeur (marais de Louisiane : 35 à 50 km² selon le réglage). Un seul contrôle extérieur : Maasvlakte 2, 15 km² mesurés contre 20 annoncés, bassins compris. Pas un document pour naviguer, construire ou assurer.

## Refaire les lieux

```bash
node tools/harvest.mjs dubai aral   # noms dans tools/harvest.mjs
node tools/index.mjs
```

## Licence

Code : MIT (`LICENSE`). Polices : Old Standard TT et Barlow Condensed, licence OFL (`polices/`). Images : Landsat, USGS et NASA.
