# Utiliser l'API pour les exports synchronisés
**Dernière mise à jour :** <a href="https://github.com/kobotoolbox/docs/blob/97316be6a5af1a0e6b8f4620bfff1c7aca8e7378/source/synchronous_exports.md" class="reference">19 novembre 2026</a>


<iframe src="https://www.youtube.com/embed/qrkLi3VixVs?si=UXE40HQX2jEQrjBs&cc_lang_pref=fr&hl=fr" style="width: 100%; aspect-ratio: 16 / 9; height: auto; border: 0;" title="Lecteur vidéo YouTube" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>


KoboToolbox vous permet d’exporter les données d’un projet de deux façons :
* **Exports standard :** Ils vous permettent de [télécharger manuellement les données du projet](https://support.kobotoolbox.org/fr/export_download.html), par exemple sous forme de fichiers de valeurs séparées par des virgules (CSV) ou de classeurs Excel (XLSX). Ces fichiers reflètent l’état de vos données au moment du téléchargement et ne se mettent pas à jour automatiquement.
* **Exports synchronisés :** Ils fournissent un lien qui permet à des applications externes, telles que Microsoft Power BI, Excel ou Google Sheets, de récupérer automatiquement les données actualisées du projet.

Les exports synchronisés sont utiles pour suivre la collecte de données à l’aide de **tableaux de bord**, actualiser des **rapports récurrents** et tenir à jour des **visualisations** sans avoir à télécharger les fichiers à chaque fois.

Cet article explique comment générer un export nommé, récupérer le lien d’export synchronisé et connecter vos données à des applications externes avec authentification.

## Comprendre les exports synchronisés

Les exports synchronisés font partie de l’interface de programmation d’application (API) de KoboToolbox. Ils utilisent le **point de terminaison des exports** pour récupérer les données du projet au format CSV ou XLSX selon les paramètres d’export enregistrés.

Les exports synchronisés utilisent les [paramètres d’export enregistrés](https://support.kobotoolbox.org/fr/advanced_export.html#enregistrer-les-parametres-d-export). Ces paramètres vous permettent de choisir entre les noms de champs et les libellés des questions, de sélectionner les langues du formulaire, d’inclure les données des groupes répétés et d’appliquer d’autres options d’export avancées. Chaque export enregistré génère un **lien d’export synchronisé** que les applications externes peuvent utiliser pour récupérer les données selon ces paramètres. Le lien reste le même, mais les données exportées sont régénérées automatiquement à la demande.

Contrairement au [point de terminaison des données](https://support.kobotoolbox.org/fr/data_endpoint.html), qui renvoie les données brutes des soumissions en notation d’objets JavaScript (JSON) et nécessite généralement des scripts supplémentaires, les exports synchronisés fournissent des fichiers CSV ou XLSX prêts à l’emploi. Ils sont donc plus faciles à intégrer à des outils de création de rapports et d’analyse, sans configuration avancée de l’API.

<p class="note">
    Pour une introduction à l’API KoboToolbox, consultez l’article <a href="https://support.kobotoolbox.org/fr/api.html">Introduction à l'API</a>.
</p>

## Accéder au lien d’export synchronisé

Pour utiliser les exports synchronisés, vous devez d’abord enregistrer les paramètres d’export, puis récupérer le lien d’export synchronisé correspondant.

### Générer un export nommé

Pour générer des exports synchronisés, vous devez d’abord créer un export nommé pour votre projet en suivant ces étapes :

1. Dans votre projet KoboToolbox, accédez à l’onglet **DONNÉES > Téléchargements**.
2. Ajustez les [paramètres d’export](https://support.kobotoolbox.org/fr/export_download.html) selon vos besoins.
3. Cliquez sur **Options avancées** pour [personnaliser les données](https://support.kobotoolbox.org/fr/advanced_export.html) à exporter.
4. Choisissez **Enregistrer la sélection sous…** et donnez un nom à votre export.
5. Cliquez sur **Exporter** pour enregistrer ces paramètres.

### Récupérer le lien d’export synchronisé

Pour récupérer le lien d’export synchronisé, vous aurez besoin des éléments suivants :

- **UID du projet :** Chaque projet KoboToolbox possède un identifiant unique, qui figure dans son adresse web (URL).
- **URL du serveur :** L’URL du serveur que vous utilisez (`kf.kobotoolbox.org` pour le serveur KoboToolbox mondial, `eu.kobotoolbox.org` pour le serveur KoboToolbox Union européenne, ou l’URL du serveur privé de votre organisation).

<p class="note">
    Pour savoir comment trouver l’URL du serveur et l’UID du projet, consultez l’article <a href="https://support.kobotoolbox.org/fr/api.html">Introduction à l'API</a>.
</p>

Pour récupérer le lien d’export, suivez ces étapes :

1. Ouvrez un nouvel onglet dans votre navigateur.
2. Dans l’URL suivante, remplacez les éléments entre crochets par l’**URL du serveur** et l’**UID du projet** : `https://[server_url]/api/v2/assets/[project_asset_uid]/export-settings/`.
3. Ouvrez la page web correspondant à l’URL modifiée.
4. Faites défiler la page jusqu’à la section **CURRENT ENDPOINT**. <!-- À vérifier : libellé de la section sur la page export-settings de l’interface web de l’API KoboToolbox. -->
5. Trouvez l’entrée des paramètres d’export qui correspond à l’export nommé que vous avez créé dans la section précédente.
6. Repérez les liens `data_url_csv` et `data_url_xlsx`, qui sont les liens d’export synchronisé de votre projet.
7. Copiez le lien qui correspond le mieux à vos besoins (fichier CSV ou XLSX).

![Récupérer le lien d’export synchronisé](images/synchronous_exports/export_link.png)

<p class="note">
    <strong>Note :</strong> Dans les fichiers Excel, les groupes répétés sont exportés dans des onglets distincts. Ils ne sont pas inclus dans les exports CSV. Si votre projet contient des groupes répétés, utilisez le lien <code>data_url_xlsx</code>.
</p>

## Connecter vos données à une application externe

Après avoir récupéré le lien d’export synchronisé, vous pouvez connecter vos données à l’application externe de votre choix. La méthode d’intégration du lien d’export synchronisé varie selon l’application.

Par exemple, vous pouvez :
* connecter KoboToolbox à [Microsoft Excel et Power BI](https://support.kobotoolbox.org/connect_excel_powerbi.html) pour créer des rapports et des tableaux de bord ; <!-- À vérifier avant publication : confirmer l’adresse de l’article français équivalent. -->
* connecter KoboToolbox à [Google Sheets et Data Studio](https://support.kobotoolbox.org/fr/connect_google.html) pour analyser les données et créer des tableaux de bord interactifs.

### Authentification

De nombreuses applications externes peuvent se connecter à vos données KoboToolbox. Cependant, toutes n’autorisent pas les **requêtes authentifiées**. Ces requêtes transmettent des identifiants, par exemple une clé API ou un nom d’utilisateur et un mot de passe, pour que le serveur puisse vérifier l’identité de la personne ou de l’application qui envoie la requête. Si l’application externe n’autorise pas les requêtes authentifiées, elle ne pourra accéder qu’aux ressources rendues **publiquement accessibles** via un lien d’export anonyme.

Pour connecter votre projet sans authentification (par exemple, à Google Sheets), vous devez vous assurer que l’option « N'importe qui peut afficher les soumissions de ce formulaire » est cochée dans **PARAMÈTRES > Partage**. <!-- À vérifier : libellé Partage dans les paramètres du projet dans l’interface web de KoboToolbox. -->

<p class="note">
    Pour plus d’informations sur le partage de projets, consultez l’article <a href="https://support.kobotoolbox.org/fr/project_sharing_settings.html">Droits d'accès au niveau du projet</a>.
</p>

Pour les projets contenant des données sensibles ou privées, il est recommandé de laisser l’option « N'importe qui peut afficher les soumissions de ce formulaire » décochée. Dans ces cas, envisagez de n’utiliser que des applications qui autorisent les requêtes authentifiées.

Si vous utilisez une application qui autorise les requêtes authentifiées, comme Power BI, vous devrez vous authentifier pour accéder aux données. L’application vous demandera soit votre nom d’utilisateur et votre mot de passe pour l’authentification de base, soit un jeton (également appelé clé API). Vous trouverez votre clé API dans **Paramètres du compte**, sous l’onglet **Sécurité**.

<p class="note">
    Pour plus d’informations sur la clé API, consultez l’article <a href="https://support.kobotoolbox.org/fr/api.html">Introduction à l'API</a>.
</p>

## Limites

Pour préserver la fiabilité du serveur, les exports synchronisés sont soumis aux limites suivantes :

- **Intervalle d’actualisation des données :** Les données des exports synchronisés sont actualisées toutes les 5 minutes. Les exports demandés pendant cet intervalle de 5 minutes n’incluent pas les données des nouvelles soumissions reçues au cours du même intervalle.
- **Délai de génération de l’export :** Les exports doivent se terminer dans un délai de 120 secondes. Les exports de projets comportant un grand nombre de soumissions ou de questions peuvent échouer. Pour éviter cela, ajoutez une contrainte de requête dans les paramètres d’export afin de limiter le nombre de soumissions incluses ou d’exclure les questions dont vous n’avez pas besoin. Pour obtenir des conseils, consultez cette [publication du Forum communautaire](https://community.kobotoolbox.org/t/how-to-download-data-between-two-dates-from-date-to-date/25569/4).

## Résolution de problèmes

<details>
  <summary><strong>Les URL de médias provenant d’anciens exports ne fonctionnent plus</strong></summary>
Les utilisateurs qui s’appuient sur des URL de médias issues d’anciens exports synchronisés peuvent constater que ces liens ne fonctionnent plus depuis que <a href="https://support.kobotoolbox.org/fr/migrating_api.html">l’API v1 a été déclarée obsolète</a>.
<br><br>
Les URL concernées utilisent l’ancien format :
<code>https://kc.kobotoolbox.org/media/original?media_file=...</code>
<br><br>
Pour résoudre ce problème, recréez vos exports synchronisés en sélectionnant <strong>Inclure les URL des médias</strong>. Le nouvel export inclura des URL de médias mises à jour.
</details>
