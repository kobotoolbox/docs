# Utiliser le point d’accès aux données de l’API
**Dernière mise à jour :** <a href="https://github.com/kobotoolbox/docs/blob/ad57360b1651a3aa0ef4f4002a4f29787631a47e/source/data_endpoint.md" class="reference">19 novembre 2026</a>

Le **point d’accès aux données de l’interface de programmation d’application (API) de KoboToolbox** vous permet de récupérer les soumissions de vos projets directement dans des applications externes comme R ou Python, sans télécharger manuellement de fichiers de données. Vous pouvez l’utiliser pour filtrer les soumissions, automatiser la récupération des données et connecter les données de KoboToolbox à d’autres outils pour les analyser et produire des rapports.

Cet article présente le fonctionnement du point d’accès aux données. Il explique comment accéder aux soumissions d’un projet, authentifier les requêtes API, utiliser la pagination et les filtres, connecter les données de KoboToolbox à R et automatiser la récupération des données.

<p class="note">
  Si vous préférez connecter des applications externes à des fichiers de valeurs séparées par des virgules (CSV) ou à des classeurs Excel (XLSX) prêts à l’emploi sans écrire de scripts personnalisés, consultez l’article <a href="https://support.kobotoolbox.org/fr/synchronous_exports.html" class="reference">Utiliser l'API pour les exports synchronisés</a>.
</p>

## Comprendre le point d’accès aux données

Le point d’accès aux données fait partie de l’**API KoboToolbox**. Il donne un accès direct aux soumissions d’un projet au **format de notation d’objets JavaScript (JSON)**, un format de données structurées couramment utilisé par les applications.

Contrairement aux <a href="https://support.kobotoolbox.org/fr/synchronous_exports.html" class="reference">exports synchronisés</a>, qui utilisent des paramètres d’export enregistrés pour générer des fichiers CSV ou XLSX, le point d’accès aux données offre un accès plus souple à chaque soumission. Vous pouvez personnaliser vos requêtes et choisir quelles données récupérer.

Le point d’accès aux données renvoie les <a href="https://support.kobotoolbox.org/fr/glossary.html#nom-du-champ" class="reference">noms des champs</a> et les <a href="https://support.kobotoolbox.org/fr/glossary.html#valeur-xml" class="reference">noms des choix</a>, et non leurs libellés. Si vous avez besoin des libellés des questions et des choix dans vos données exportées, utilisez plutôt les exports synchronisés.

Le point d’accès aux données est particulièrement utile pour :

- Récupérer des soumissions directement dans des logiciels statistiques comme R ou Python.
- Filtrer les soumissions selon des conditions précises.
- Automatiser la récupération des données pour des analyses et des rapports récurrents.
- Intégrer les données de KoboToolbox à d’autres bases de données ou applications.

L’utilisation du point d’accès aux données nécessite généralement quelques notions de programmation ou un logiciel qui permet de se connecter à une API. Certains paquets logiciels et certaines applications peuvent simplifier cette démarche en gérant automatiquement les requêtes API.

<p class="note">
  Pour savoir comment utiliser des paquets R pour vous connecter aux points d’accès aux données, consultez l’article <a href="https://support.kobotoolbox.org/fr/connect_r.html" class="reference">Connecter les données de KoboToolbox à R</a>.
</p>

## Accéder au point d’accès aux données

Pour accéder au point d’accès aux données, vous avez besoin de l’**adresse web (URL) de votre serveur**, de l’**identifiant unique (UID) de votre projet** et de votre **clé API**.

- **URL du serveur :** L’adresse web du serveur KoboToolbox qui héberge votre compte.
- **UID du projet :** L’identifiant unique du projet KoboToolbox auquel vous souhaitez accéder.
- **Clé API :** Un jeton d’authentification personnel qui permet aux applications externes d’accéder à votre compte KoboToolbox et aux données de vos projets.

<p class="note">
  Pour savoir comment trouver ces informations, consultez l’article <a href="https://support.kobotoolbox.org/fr/api.html" class="reference">Introduction à l'API</a>.
</p>

### Trouver le point d’accès aux données de votre projet

Chaque projet KoboToolbox dispose d’un point d’accès aux données dont l’URL suit cette structure :

`https://[server-url]/api/v2/assets/[project-asset-UID]/data/?format=json`

Remplacez `[server-url]` par l’URL de votre serveur KoboToolbox et `[project-asset-UID]` par l’UID de votre projet.

Lorsqu’une application envoie une requête à ce point d’accès, KoboToolbox renvoie les données des soumissions du projet au format JSON.

### Authentifier les requêtes API

KoboToolbox utilise l’**authentification** pour vérifier qu’une application est autorisée à accéder aux données du projet.

Pour les requêtes API, l’authentification se fait généralement au moyen d’une clé API incluse dans l’en-tête de la requête :

`Authorization: Token [your-api-key]`

Remplacez `[your-api-key]` par votre propre clé API KoboToolbox.

Par exemple, vous pouvez récupérer des soumissions en exécutant la commande `curl` suivante dans un terminal :

```bash
curl -H "Authorization: Token YOUR_API_KEY" \
"https://kf.kobotoolbox.org/api/v2/assets/YOUR_PROJECT_UID/data/?format=json"
```

<p class="note">
  <strong>Note :</strong> Gardez votre clé API confidentielle. Évitez de l’inclure directement dans des scripts partagés publiquement. Pour les flux de travail automatisés, utilisez des variables d’environnement ou d’autres méthodes sécurisées pour stocker vos informations d’authentification.
</p>

### Comprendre la réponse de l’API

Lorsque vous récupérez des soumissions via le point d’accès aux données, KoboToolbox renvoie une **réponse JSON**. Elle contient les soumissions auxquelles votre compte est autorisé à accéder, ainsi que des informations sur les résultats.

Par exemple, pour un projet qui compte 250 soumissions, voici à quoi pourrait ressembler une réponse simplifiée :

```json
{
  "count": 250,
  "next": "https://[server-url]/api/v2/assets/[project-asset-UID]/data/?limit=100&start=100",
  "previous": null,
  "results": [
    {
      "_id": 101,
      "age": "35",
      "region": "north"
    }
  ]
}
```

La réponse comprend les champs suivants :

- `count` : Le nombre total de soumissions qui correspondent à la requête.
- `next` : L’URL permettant de récupérer la page suivante de soumissions.
- `previous` : L’URL permettant de récupérer la page précédente, si elle existe.
- `results` : Les soumissions renvoyées pour cette requête.

Le champ `results` contient les données des soumissions elles-mêmes. Les autres champs vous aident à parcourir les soumissions disponibles.

### Comprendre la pagination

L’API KoboToolbox utilise la **pagination** pour renvoyer les soumissions par lots plutôt que de les renvoyer toutes en réponse à une seule requête.

Sur le serveur KoboToolbox mondial et le serveur KoboToolbox Union européenne, l’API renvoie :

- **100 soumissions par requête** par défaut.
- **Jusqu’à 1 000 soumissions par requête** si une limite plus élevée est indiquée.

Si votre projet contient plus de soumissions que l’API n’en renvoie en une seule requête, vous devez récupérer des pages supplémentaires pour accéder à l’ensemble des données.

### Récupérer les soumissions par lots

Vous pouvez déterminer quelles soumissions sont renvoyées à l’aide de deux paramètres :

- `limit` : Indique le nombre maximal de soumissions à renvoyer pour une requête.
- `start` : Indique le nombre de soumissions à ignorer avant de renvoyer les résultats.

Par exemple, pour récupérer les 100 premières soumissions :

`https://[server-url]/api/v2/assets/[project-asset-UID]/data/?limit=100&start=0`

Pour récupérer les 100 soumissions suivantes :

`https://[server-url]/api/v2/assets/[project-asset-UID]/data/?limit=100&start=100`

Vous pouvez également utiliser l’URL du champ `next` de la réponse de l’API pour récupérer le lot de soumissions suivant. Si `next` vaut `null`, il n’y a plus de pages à récupérer.

<p class="note">
  <strong>Note :</strong> Certaines applications et certains paquets logiciels gèrent automatiquement la pagination. Vous pouvez ainsi récupérer toutes les soumissions sans demander chaque page manuellement.
</p>

## Filtrer les soumissions

Le point d’accès aux données vous permet de ne récupérer que les soumissions qui répondent à des conditions précises. Cela peut être utile si vous travaillez avec de grandes bases de données ou si vous n’avez besoin que d’une partie des données de votre projet.

Par exemple, le filtre suivant récupère les soumissions reçues après le 1er septembre 2026 :

```json
{"_submission_time": {"$gt": "2026-09-01T00:00:00"}}
```

Dans cet exemple :

- `_submission_time` correspond à la date et à l’heure de la soumission.
- `$gt` signifie « supérieur à ».
- La date fixe le seuil : seules les soumissions reçues après ce moment sont récupérées.

Si votre formulaire contient une question dont le champ se nomme `region`, vous pouvez récupérer les soumissions pour lesquelles la réponse est `north` à l’aide du filtre suivant :

```json
{"region": "north"}
```

### Appliquer des filtres aux requêtes API

Vous pouvez inclure ces filtres dans une requête API à l’aide du paramètre `query`.

Par exemple, la commande `curl` suivante récupère les soumissions de la région nord reçues après la date indiquée :

```bash
curl -G \
  -H "Authorization: Token YOUR_API_KEY" \
  --data-urlencode 'query={
    "region": "north",
    "_submission_time": {
      "$gt": "2026-09-01T00:00:00"
    }
  }' \
  "https://kf.kobotoolbox.org/api/v2/assets/YOUR_PROJECT_UID/data/?format=json"
```

L’option `--data-urlencode` garantit que le filtre est correctement formaté dans l’URL de la requête.

<p class="note">
  <strong>Note :</strong> Les filtres utilisent les noms internes des champs et des choix, et non les libellés affichés dans le formulaire. Si vous avez besoin d’options de filtrage plus avancées, consultez la documentation de l’API de votre serveur KoboToolbox.
</p>

## Automatiser la récupération des données

Le point d’accès aux données permet aux applications externes de récupérer les données à jour d’un projet sans que vous ayez à télécharger manuellement de nouveaux fichiers.

Vous pouvez programmer l’exécution de scripts ou d’applications à intervalles réguliers, par exemple chaque jour ou chaque semaine, pour récupérer les nouvelles soumissions et mettre à jour vos analyses.

Par exemple, un flux de travail automatisé pourrait :

1. Se connecter à votre projet KoboToolbox à l’aide de l’API.
2. Récupérer les soumissions ajoutées depuis la dernière mise à jour.
3. Traiter les données avec R ou Python.
4. Mettre à jour un rapport ou une base de données servant à l’analyse.

Vous pouvez utiliser des filtres pour ne récupérer que les nouvelles soumissions, ce qui réduit la quantité de données transférées à chaque requête.

La fréquence des mises à jour dépend de la configuration de votre application externe ou de votre script. Le point d’accès aux données n’envoie pas automatiquement les nouvelles soumissions aux applications connectées.

<p class="note">
  <strong>Note :</strong> Lorsque vous automatisez la récupération des données, veillez à ce que votre script gère la pagination, les erreurs de connexion et l’authentification de façon sécurisée. Si vous devez détecter les modifications apportées aux soumissions existantes, réfléchissez à la manière dont votre flux de travail repérera les soumissions modifiées en plus des nouvelles soumissions.
</p>

## Documentation complémentaire sur l’API

L’API KoboToolbox propose d’autres fonctionnalités pour travailler avec les données de vos projets, notamment le filtrage avancé, le tri et la sélection de champs précis. Vous pouvez également utiliser l’API pour créer et déployer des projets, gérer les droits d’accès et ajouter, modifier ou supprimer des soumissions.

Pour plus de détails sur les points d’accès, les paramètres et les formats de réponse disponibles, consultez la documentation interactive de l’API de votre serveur :

- **Le serveur KoboToolbox mondial :** <a href="https://kf.kobotoolbox.org/api/v2/docs/" class="reference external">https://kf.kobotoolbox.org/api/v2/docs/</a>
- **Le serveur KoboToolbox Union européenne :** <a href="https://eu.kobotoolbox.org/api/v2/docs/" class="reference external">https://eu.kobotoolbox.org/api/v2/docs/</a>
- **Serveur privé :** `https://[server-url]/api/v2/docs/`

## Résolution de problèmes

Le tableau suivant présente les problèmes courants rencontrés lors de l’accès au point d’accès aux données.

| **Problème** | **Cause et solution possibles** |
| :--- | :--- |
| Erreur d’authentification (401) | Votre clé API est peut-être manquante, non valide ou mal formatée. Vérifiez l’en-tête d’authentification et la clé API. |
| Accès refusé (403) | Votre compte ne dispose peut-être pas des droits nécessaires pour consulter les soumissions du projet. Vérifiez vos droits d’accès au projet. |
| Point d’accès introuvable (404) | Il se peut que l’URL du serveur, l’UID du projet ou le chemin du point d’accès comporte une erreur. Vérifiez l’URL et assurez-vous qu’elle utilise la bonne version de l’API. |
| Seule une partie des soumissions est renvoyée | L’API utilise la pagination. Vérifiez le champ `next` et récupérez les pages supplémentaires. |
| Valeurs inattendues dans les soumissions | Le point d’accès aux données renvoie les noms des champs et les valeurs tels qu’ils sont stockés, plutôt que les libellés utilisés dans les fichiers exportés. |
| Les nouvelles soumissions n’apparaissent pas dans une application externe | L’application n’a peut-être pas actualisé ses données. Vérifiez à quelle fréquence la requête API est exécutée. |
