# Site MySelfieBooth

Site vitrine Next.js statique de MySelfieBooth.

## Développement

```bash
npm ci
npm run dev
```

## Build

```bash
npm run build
```

Le build génère le site statique dans `out/` et exécute les contrôles SEO/médias avant déploiement.

## Déploiement

Les push sur `master` déclenchent GitHub Actions, puis le contenu de `out/` est envoyé vers IONOS en SFTP.

## Demandes de devis

Le formulaire public de réservation est configuré dans `src/data/quote.mjs`. Les liens des machines et des packs peuvent y ajouter les paramètres de présélection pris en charge par le CRM. La page `/contact/` rassemble les coordonnées de l’équipe et un lien direct vers ce formulaire.

Après `npm run build`, `node scripts/check-contact.mjs` vérifie la destination des liens de devis dans l’export statique. L’ancien traitement PHP et la page de confirmation du formulaire vitrine renvoient HTTP 410.

La page d’accueil affiche `brandLogos`. Les pages Entreprises et Réalisations partagent `eventBrandLogos`. Le registre des marques validées figure dans [Références clients](docs/REFERENCES_CLIENTS.md).

## SEO

Le projet inclut notamment :

- sitemap XML généré automatiquement ;
- pages locales structurées ;
- données Schema.org ;
- contrôle des titres, descriptions, canoniques, JSON-LD, attributs alt et liens internes ;
- notification IndexNow après déploiement ;
- fichier `llms.txt` pour exposer les pages de référence aux agents et moteurs qui le prennent en charge.
