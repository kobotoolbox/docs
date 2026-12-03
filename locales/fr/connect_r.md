# Connecter les données de KoboToolbox à R
**Dernière mise à jour :** <a href="https://github.com/kobotoolbox/docs/blob/1a7e02c910ac50210c0e7d01a93cbedb2925e5ce/source/connect_r.md" class="reference">19 novembre 2026</a>

R est un langage de programmation open source couramment utilisé pour l’analyse statistique, le traitement et la visualisation de données. Vous pouvez connecter R à KoboToolbox via l’[interface de programmation d’application (API)](https://support.kobotoolbox.org/fr/api.html) de KoboToolbox pour récupérer les données d’un projet sans avoir à télécharger manuellement des fichiers.

Il existe plusieurs façons de connecter KoboToolbox à R. Vous pouvez envoyer des requêtes directement à l’API à l’aide de packages R comme `httr` et `jsonlite`, ou utiliser des packages développés par la communauté qui simplifient la connexion et la récupération des données.

Cet article présente ces deux méthodes de connexion et explique comment récupérer et mettre à jour les données d’un projet dans R.

## Utiliser l’API KoboToolbox dans R

L’API KoboToolbox permet à des applications externes, dont R, d’accéder aux données des projets. En connectant R à l’API, vous pouvez :
* Récupérer directement dans R les soumissions d’un projet pour les analyser.
* Filtrer les soumissions selon des conditions précises.
* Combiner les données de KoboToolbox avec d’autres bases de données.
* Automatiser la récupération des données pour des rapports et des analyses récurrents.
* Travailler avec les données de groupes répétés, les formulaires multilingues et les données géographiques à l’aide de packages R compatibles.

### Choisir une méthode de connexion
Il existe deux méthodes principales pour connecter R à l’API KoboToolbox :
* **Requêtes directes à l’API :** Utilisez des packages R pour envoyer des requêtes au point d’accès aux données de l’API KoboToolbox et traiter les données renvoyées en notation d’objets JavaScript (JSON). Cette méthode vous donne plus de contrôle sur la récupération et le traitement des données, mais exige davantage de connaissances en programmation.
* **Packages R développés par la communauté :** Utilisez des packages conçus spécialement pour fonctionner avec KoboToolbox, comme `robotoolbox` ou `KoboconnectR`. Leurs fonctions permettent de se connecter à l’API et de récupérer les données avec moins de lignes de code.

Dans les deux cas, vous utilisez le point d’accès aux données de l’API KoboToolbox et devez disposer des droits d’accès nécessaires aux données de votre projet.

<p class="note">
  Pour en savoir plus sur le point d’accès aux données de l’API KoboToolbox, consultez l’article <a href="https://support.kobotoolbox.org/fr/data_endpoint.html">Utiliser le point d’accès aux données de l’API</a>.
</p>

### Préparer la connexion

Pour connecter R à KoboToolbox, vous aurez généralement besoin des éléments suivants :
* **Adresse du serveur :** L’adresse web (URL) du serveur KoboToolbox qui héberge votre compte.
* **Clé API :** Un jeton d’authentification personnel qui permet à R d’accéder à KoboToolbox par l’API.
* **Identifiant du projet :** L’identifiant unique (UID) du projet KoboToolbox auquel vous souhaitez accéder.

<p class="note">
  Pour savoir où trouver ces informations, consultez l’article <a href="https://support.kobotoolbox.org/fr/api.html">Introduction à l'API</a>.
</p>

R doit également être installé sur votre ordinateur. Vous pouvez l’utiliser directement ou dans un environnement de développement intégré comme RStudio.

<p class="note">
  <strong>Note :</strong> Gardez votre clé API confidentielle. Évitez de l’inclure dans des scripts susceptibles d’être partagés publiquement. Vous pouvez stocker vos informations d’authentification dans un fichier <code>.Renviron</code> et y accéder dans R à l’aide de variables d’environnement.
</p>

## Connecter KoboToolbox à R par des requêtes directes à l’API

Vous pouvez récupérer les données d’un projet KoboToolbox à l’aide de packages R qui permettent d’envoyer des requêtes via le protocole de transfert hypertexte (HTTP) et de traiter les données JSON.

Par exemple :
* `httr` permet à R d’envoyer des requêtes à l’API KoboToolbox.
* `jsonlite` convertit les réponses JSON en structures de données que R peut traiter.

Cette méthode est utile si vous souhaitez avoir davantage de contrôle sur les requêtes à l’API, notamment sur l’authentification, le filtrage et la pagination.

### Installer les packages requis

Ouvrez R ou RStudio et installez les packages :
```
install.packages(c("httr", "jsonlite"))
```

Chargez-les ensuite dans votre session R :

```r
library(httr)
library(jsonlite)
```

### Récupérer les soumissions d’un projet

Le point d’accès aux données de l’API KoboToolbox permet de récupérer les soumissions au format JSON.

L’exemple suivant montre comment se connecter à un projet KoboToolbox pour en récupérer les soumissions :

```r
library(httr)
library(jsonlite)

# Configurer votre connexion
api_url <- "https://kf.kobotoolbox.org/api/v2/assets/YOUR_ASSET_UID/data/"
token <- Sys.getenv("KOBOTOOLBOX_TOKEN")

# Envoyer la requête à l’API
response <- GET(
  api_url,
  add_headers(Authorization = paste("Token", token)),
  query = list(format = "json")
)

# Vérifier si la réponse de l’API contient des erreurs (aucune sortie en cas de succès)
stop_for_status(response)

# Convertir la réponse JSON en données utilisables dans R
data <- fromJSON(
  content(response, as = "text", encoding = "UTF-8")
)

# Afficher les soumissions
head(data$results)
```

Remplacez `YOUR_ASSET_UID` par l’UID de votre projet et modifiez l’URL du serveur si nécessaire. L’exemple récupère la clé API à partir d’une variable d’environnement nommée `KOBOTOOLBOX_TOKEN`.

La fonction `GET()` envoie la requête à KoboToolbox, tandis que `fromJSON()` convertit la réponse en données que R peut traiter.

<p class="note">
  <strong>Note :</strong> Le point d’accès aux données utilise la pagination : une seule requête peut donc ne pas renvoyer toutes les soumissions. Sur les serveurs publics de KoboToolbox, la limite par défaut est de 100 soumissions par requête, avec un maximum de 1 000. Pour en savoir plus, consultez l’article <a href="https://support.kobotoolbox.org/fr/data_endpoint.html">Utiliser le point d’accès aux données de l’API</a>.
</p>

### Récupérer toutes les soumissions par pagination

Si le nombre de soumissions d’un projet dépasse la limite par requête, vous pouvez utiliser une boucle pour récupérer les données par lots.

L’exemple suivant récupère les soumissions jusqu’à ce qu’il n’y ait plus de pages à récupérer :

```r
library(httr)
library(jsonlite)

api_url <- "https://kf.kobotoolbox.org/api/v2/assets/YOUR_ASSET_UID/data/"
token <- Sys.getenv("KOBOTOOLBOX_TOKEN")

start <- 0
limit <- 100
all_submissions <- list()

repeat {
  response <- GET(
    api_url,
    add_headers(Authorization = paste("Token", token)),
    query = list(
      format = "json",
      limit = limit,
      start = start
    )
  )

  stop_for_status(response)

  data <- fromJSON(
    content(response, as = "text", encoding = "UTF-8"),
    simplifyVector = FALSE
  )

  all_submissions <- c(all_submissions, data$results)

  cat("Fetched", length(data$results),
      "records (start =", start, ")\n")

  # Arrêter la boucle si la page est vide ou si le nombre de soumissions est inférieur à la limite
  if (n == 0 || n < limit) break

  start <- start + limit
}

cat("Total submissions:", length(all_submissions), "\n")

head(data$results)
```

Ce script récupère les soumissions par lots de 100 et stocke les résultats dans une liste. Il répète l’opération jusqu’à ce que toutes les pages disponibles aient été récupérées.

Vous pouvez ensuite traiter les soumissions récupérées à l’aide de fonctions R ou d’autres packages, selon les besoins de votre analyse.

## Connecter KoboToolbox à R avec robotoolbox

Le package R [robotoolbox](https://dickoa.gitlab.io/robotoolbox/), développé par la communauté, est conçu pour simplifier l’accès à l’API KoboToolbox.

Il fournit des fonctions pour authentifier les requêtes, récupérer les soumissions et traiter les données de KoboToolbox. Vous n’avez pas à construire les requêtes à l’API ni à gérer la pagination vous-même.

Ce package permet aussi d’utiliser plusieurs fonctionnalités propres à KoboToolbox :
* **Formulaires multilingues :** Utilisez les libellés des questions et des choix de réponse dans les différentes langues du formulaire.
* **Groupes répétés :** Récupérez les tables de soumissions associées en conservant les liens entre elles.
* **Données géographiques :** Traitez les réponses de type `geopoint` (point), `geotrace` (ligne) et `geoshape` (zone) pour les utiliser avec des outils d’analyse spatiale et de cartographie.
* **Données supplémentaires :** Accédez aux journaux d’audit et aux fichiers média joints à l’aide des fonctions prévues à cet effet.

### Installer et configurer robotoolbox

Pour installer `robotoolbox`, exécutez la commande suivante :

```
install.packages("robotoolbox")
```

Chargez le package et configurez votre connexion à KoboToolbox :

```r
library(robotoolbox)

kobo_setup(
  url = "https://kf.kobotoolbox.org",
  token = Sys.getenv("KOBOTOOLBOX_TOKEN")
)
```

Remplacez l’URL du serveur si votre compte est hébergé sur le serveur KoboToolbox Union européenne ou sur un serveur privé.

L’exemple récupère votre clé API à partir d’une variable d’environnement au lieu de l’inclure directement dans le script.

### Récupérer les soumissions d’un projet

Une fois la connexion établie, vous pouvez afficher la liste des projets auxquels votre compte a accès :

```r
kobo_asset_list()
```

Pour sélectionner un projet en particulier, utilisez son UID :

```r
asset <- kobo_asset("YOUR_ASSET_UID")
```

Récupérez ensuite les soumissions :

```r
data <- kobo_data(asset)
```

Pour les formulaires sans groupes répétés, la fonction renvoie les soumissions sous forme de tableau de données (data frame). Pour les formulaires qui contiennent des groupes répétés, elle utilise le package `dm` pour renvoyer des tables liées entre elles.

Pour afficher un aperçu des données renvoyées sous forme de tableau de données, utilisez le code suivant :

```r
# Afficher les soumissions principales
head(data)

# Afficher un groupe répété
head(data$household_members)
```

Le package `robotoolbox` gère automatiquement la pagination. Vous pouvez ainsi récupérer les soumissions de projets plus volumineux sans demander chaque lot manuellement.

### Filtrer les soumissions

Vous pouvez aussi utiliser `robotoolbox` pour récupérer les soumissions qui répondent à des conditions précises.

Par exemple, si votre formulaire contient une question nommée `region`, le code suivant récupère les soumissions pour lesquelles la réponse à cette question est `north` :

```r
filtered_data <- kobo_data(
  asset,
  query = '{"region": "north"}'
)
```

Ce code applique le filtre via l’API avant de récupérer les données.

<p class="note">
  Pour en savoir plus sur les fonctions disponibles, consultez la <a href="https://dickoa.gitlab.io/robotoolbox/">documentation de robotoolbox</a>.
</p>

## Autres packages R pour KoboToolbox

Plusieurs packages R développés par la communauté offrent d’autres possibilités pour récupérer et analyser les données de KoboToolbox :
* [KoboconnectR :](https://asitav-sen.github.io/KoboconnectR/) Ce package fournit des fonctions pour récupérer les données de projets KoboToolbox directement dans R. Il propose notamment des options pour travailler avec les données des soumissions et les exports.
* [koboloadeR :](https://unhcr.github.io/koboloadeR/docs/) Ce package a été développé par l’Agence des Nations Unies pour les réfugiés (HCNUR) pour faciliter le traitement et l’analyse des données d’enquête. Il comprend des outils pour travailler avec les groupes répétés, préparer des bases de données et produire des rapports statistiques et des visualisations.

<p class="note">
  <strong>Note :</strong> Ces packages sont développés et maintenus de façon indépendante. Leurs fonctionnalités, leurs prérequis d’installation et leur compatibilité peuvent évoluer au fil du temps. Consultez la documentation de chaque package pour connaître les instructions les plus récentes.
</p>

## Mettre à jour les données dans R

Une fois la connexion à l’API KoboToolbox établie, vous pouvez récupérer les données à jour du projet en exécutant de nouveau votre script R.

Vous pouvez aussi planifier l’exécution de scripts à intervalles réguliers pour les analyses et les rapports récurrents. Par exemple, un processus automatisé pourrait récupérer chaque jour les nouvelles soumissions, traiter les données et mettre à jour une analyse ou une visualisation.

La fréquence des mises à jour dépend de la configuration du script. KoboToolbox n’envoie pas automatiquement les soumissions mises à jour à R par le point d’accès aux données.

Pour des processus plus avancés, vous pouvez utiliser les filtres de l’API pour récupérer uniquement les soumissions qui répondent à des conditions précises, plutôt que de demander l’intégralité de la base de données à chaque fois.
