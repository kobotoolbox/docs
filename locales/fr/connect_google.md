# Connecter les données de KoboToolbox à Google Sheets et Data Studio
**Dernière mise à jour :** <a href="https://github.com/kobotoolbox/docs/blob/97316be6a5af1a0e6b8f4620bfff1c7aca8e7378/source/connect_google.md" class="reference">19 novembre 2026</a>

KoboToolbox vous permet de connecter les données de vos projets à **Google Sheets** et à **Data Studio** à l’aide de son [interface de programmation d’application (API)](https://support.kobotoolbox.org/fr/api.html). Vous pouvez ainsi récupérer des soumissions à jour pour vos analyses, vos rapports et vos tableaux de bord sans télécharger manuellement de nouveaux fichiers de données.

**Google Sheets** est un tableur qui permet d’organiser et d’analyser des données. **Data Studio** (anciennement Looker Studio) est un outil de création de rapports qui permet de produire des visualisations et des tableaux de bord interactifs.

Vous pouvez connecter KoboToolbox à Google Sheets à l’aide d’un [lien d’export synchronisé](https://support.kobotoolbox.org/fr/synchronous_exports.html), puis utiliser la feuille de calcul connectée comme source de données dans Data Studio.

Cet article explique comment connecter les données de KoboToolbox à Google Sheets et à Data Studio, actualiser les données et résoudre les problèmes courants.

<p class="note">
  <strong>Note :</strong> La méthode de connexion à Google Sheets décrite ci-dessous utilise un lien d’export synchronisé public et ne permet pas de s’authentifier. Elle ne convient qu’aux projets pour lesquels les données des soumissions peuvent être rendues publiques. Pour les projets privés, utilisez plutôt une connexion authentifiée, par exemple à l’aide d’un script personnalisé dans Google Apps Script.
</p>

## Préparer la connexion à Google Sheets

Avant de connecter KoboToolbox à Google Sheets, vous devez récupérer le lien d’export synchronisé de votre projet et activer l’accès public aux soumissions.

### Activer l’accès public aux soumissions

La méthode d’importation dans Google Sheets décrite ici ne permet pas de s’authentifier. Vous devez donc autoriser l’accès public aux soumissions de votre projet KoboToolbox.

Pour activer l’accès public :

1. Ouvrez votre projet dans KoboToolbox et accédez à **PARAMÈTRES > Partage**.
2. Activez l’option **N'importe qui peut afficher les soumissions de ce formulaire**.

<!-- À vérifier dans KoboToolbox, dans les paramètres du projet : libellé français de « Sharing ». -->

Google Sheets peut ainsi accéder au lien d’export synchronisé sans que vous ayez à fournir vos identifiants KoboToolbox.

<p class="note">
  <strong>Note :</strong> L’activation de ce paramètre rend les soumissions de votre projet accessibles au public, y compris aux personnes extérieures à votre organisation. N’utilisez cette méthode que si vos données sont destinées à être publiques. Pour en savoir plus, consultez l’article <a href="https://support.kobotoolbox.org/fr/project_sharing_settings.html">Droits d'accès au niveau du projet</a>.
</p>

### Récupérer le lien d’export synchronisé

Un lien d’export synchronisé permet à des applications externes de récupérer les données d’un projet selon les paramètres d’export sauvegardés. Les données sont fournies au format « valeurs séparées par des virgules » (CSV) ou au format de classeur Excel (XLSX). Le lien reste le même, mais les données sont mises à jour lorsque l’application externe actualise sa connexion.

<p class="note">
  Pour générer et récupérer votre lien, suivez les instructions de l’article <a href="https://support.kobotoolbox.org/fr/synchronous_exports.html">Utiliser l'API pour les exports synchronisés</a>.
</p>

Pour Google Sheets, utilisez le lien CSV, qui fournit les données de votre projet dans ce format.

<p class="note">
  <strong>Note :</strong> Les exports CSV n’incluent pas les données des groupes répétés. Si votre projet contient des groupes répétés, vous devrez utiliser un export XLSX et une autre méthode d’importation pour inclure ces données.
</p>

## Connecter KoboToolbox à Google Sheets

La fonction `IMPORTDATA()` de Google Sheets permet de récupérer les données d’un fichier CSV accessible au public. Vous pouvez l’utiliser avec votre lien d’export synchronisé pour importer les soumissions de KoboToolbox dans une feuille de calcul.

### Importer les données du projet dans Google Sheets

Pour importer vos données KoboToolbox accessibles au public :

1. Ouvrez [Google Sheets](https://sheets.google.com/) et créez une nouvelle feuille de calcul ou ajoutez un onglet à une feuille de calcul existante.
2. Sélectionnez la cellule **A1**.
3. Saisissez la formule suivante en remplaçant `YOUR_EXPORT_URL` par votre lien d’export synchronisé : `=IMPORTDATA("YOUR_EXPORT_URL", ";")`
4. Appuyez sur **Entrée**.
5. Si le message d’avertissement « Warning: Some formulas are trying to send and receive data from external parties » s’affiche, cliquez sur **Autoriser l'accès**.

<!-- À vérifier dans Google Sheets, dans l’avertissement relatif aux données externes : libellé français de « Allow access ». -->

Google Sheets récupérera les données CSV de KoboToolbox et remplira la feuille de calcul avec les soumissions de votre projet.

Vous pouvez ensuite utiliser Google Sheets pour filtrer, synthétiser et analyser vos données ou créer des graphiques.

<p class="note">
  <strong>Note :</strong> Laissez les cellules utilisées par <code>IMPORTDATA()</code> libres de tout autre contenu. Si des valeurs déjà présentes empêchent l’affichage des données importées, Google Sheets peut afficher une erreur.
</p>

## Connecter Google Sheets à Data Studio

Une fois vos données KoboToolbox disponibles dans Google Sheets, vous pouvez connecter la feuille de calcul à **Data Studio** pour créer des rapports et des tableaux de bord interactifs.

Data Studio utilise le connecteur Google Sheets pour récupérer les données de votre feuille de calcul. Vous n’avez pas besoin de configurer une connexion distincte à KoboToolbox.

### Ajouter Google Sheets comme source de données

Pour connecter votre feuille de calcul à Data Studio :

1. Ouvrez [Data Studio](https://datastudio.google.com/) et créez un rapport.
2. Dans la fenêtre **Ajouter des données au rapport**, sélectionnez **Google Sheets**.
3. Si Data Studio vous le demande, autorisez l’accès à votre compte Google.
4. Sélectionnez la feuille de calcul qui contient vos données KoboToolbox.
5. Choisissez l’onglet qui contient les soumissions importées.
6. Vérifiez que l’option **Utiliser la première ligne pour les en-têtes** est sélectionnée.
7. Selon l’interface, cliquez sur **Ajouter** ou **Associer**, puis ajoutez la source de données à votre rapport.

<!-- À vérifier dans Data Studio, dans la fenêtre d’ajout de données et sur l’écran du connecteur Google Sheets : libellés français de « Add data to report », « Use first row as headers », « Add » et « Connect ». -->

Les champs de vos soumissions KoboToolbox sont alors disponibles pour créer des graphiques, des tableaux, des filtres et d’autres visualisations.

### Créer des rapports et des tableaux de bord

Une fois la connexion établie, vous pouvez utiliser Data Studio pour créer des visualisations à partir de vos données KoboToolbox.

Vous pouvez, par exemple :

* Créer des graphiques qui montrent les tendances de la collecte de données.
* Afficher des statistiques récapitulatives à partir de vos soumissions.
* Ajouter des filtres pour explorer les données par lieu, par date ou selon d’autres variables.
* Combiner des données de plusieurs sources dans un seul rapport.

Vous pouvez personnaliser votre rapport et le partager avec d’autres utilisateurs selon les exigences de votre organisation.

<p class="note">
  <strong>Note :</strong> Data Studio lit les données de la feuille de calcul Google Sheets connectée. Si vous ajoutez, supprimez ou renommez des colonnes dans cette feuille de calcul, vous devrez peut-être actualiser les champs de la source de données dans Data Studio.
</p>

## Actualiser vos données

Lorsque KoboToolbox reçoit de nouvelles soumissions ou que des soumissions existantes y sont modifiées ou supprimées, Google Sheets doit récupérer les données à jour avant que ces changements puissent apparaître dans Data Studio.

### Actualiser les données dans Google Sheets

Tant que la feuille de calcul est ouverte, Google Sheets vérifie automatiquement, environ une fois par heure, si les données importées avec `IMPORTDATA()` ont changé.

Pour déclencher une actualisation manuellement :

1. Sélectionnez la cellule qui contient la formule `IMPORTDATA()`.
2. Supprimez la formule.
3. Saisissez à nouveau la même formule et appuyez sur **Entrée**.

Google Sheets demandera de nouveau les données à KoboToolbox.

<p class="note">
  <strong>Note :</strong> Les exports synchronisés de KoboToolbox sont mis en cache jusqu’à cinq minutes. Les soumissions récentes peuvent donc ne pas apparaître immédiatement après l’actualisation.
</p>

## Actualiser les données dans Data Studio

Data Studio récupère régulièrement les données de la feuille de calcul Google Sheets connectée, selon les paramètres d’actualisation des données.

Pour consulter ces paramètres :

1. Ouvrez votre rapport dans Data Studio.
2. Sélectionnez **Ressource > Gérer les sources de données ajoutées**.
3. Ouvrez la source de données Google Sheets pour la modifier.
4. Ouvrez les paramètres **Actualisation des données** et sélectionnez l’intervalle d’actualisation de votre choix.

<!-- À vérifier dans Data Studio : libellés français de « Resource > Manage added data sources » dans l’éditeur de rapports et de « Data freshness » dans les paramètres de la source de données Google Sheets. -->

Vous pouvez aussi actualiser manuellement votre rapport à l’aide de l’option d’actualisation de Data Studio.

<p class="note">
  <strong>Note :</strong> L’actualisation dans Data Studio ne force pas Google Sheets à récupérer de nouvelles données auprès de KoboToolbox. Le rapport ne peut afficher que les données actuellement disponibles dans la feuille de calcul connectée.
</p>

## Connecter des projets KoboToolbox privés

Si votre projet contient des données sensibles ou privées, vous ne devriez pas activer l’accès public dans le seul but de le connecter à Google Sheets.

La fonction `IMPORTDATA()` ne permet pas d’utiliser les en-têtes d’authentification nécessaires pour accéder aux points d’accès privés de l’API KoboToolbox.

Pour les projets privés, vous pouvez utiliser **Google Apps Script** ou une autre application qui permet d’envoyer des requêtes authentifiées à l’API. Ces outils peuvent récupérer les données à l’aide de votre clé API KoboToolbox et enregistrer les résultats dans Google Sheets.

Une fois les données disponibles dans une feuille de calcul Google Sheets privée, vous pouvez la connecter à Data Studio en suivant les mêmes étapes que ci-dessus.

<p class="note">
  Pour en savoir plus sur l’authentification auprès de l’API et la récupération des soumissions d’un projet, consultez les articles <a href="https://support.kobotoolbox.org/fr/api.html">Introduction à l'API</a> et <a href="https://support.kobotoolbox.org/fr/data_endpoint.html">Utiliser le point d’accès aux données de l’API</a>.
</p>

## Résolution de problèmes

<details>
  <summary><strong>Google Sheets ne parvient pas à importer les données</strong></summary>
  <p>Si Google Sheets affiche une erreur lorsque vous utilisez <code>IMPORTDATA()</code>, vérifiez les points suivants :</p>
  <ul>
    <li>Vous utilisez le lien d’export synchronisé au format CSV.</li>
    <li>Votre projet autorise l’accès public aux soumissions.</li>
    <li>Le lien d’export est correct et accessible.</li>
    <li>Les cellules où les données importées doivent apparaître sont vides.</li>
  </ul>
  <p>Les bases de données volumineuses peuvent aussi dépasser les limites d’importation ou de traitement de Google Sheets.</p>
</details>

<br>

<details>
  <summary><strong>Les nouvelles soumissions ne s’affichent pas</strong></summary>
  <p>Si votre feuille de calcul n’affiche pas les soumissions récentes :</p>
  <ol>
    <li>Vérifiez que les soumissions sont visibles dans votre projet KoboToolbox.</li>
    <li>Vérifiez si vos paramètres d’export sauvegardés contiennent des filtres qui excluent ces soumissions.</li>
    <li>Attendez que le cache de l’export synchronisé soit renouvelé et que la fonction d’importation de Google Sheets actualise les données.</li>
    <li>Saisissez de nouveau la formule <code>IMPORTDATA()</code> pour relancer la demande de données.</li>
  </ol>
</details>

<br>

<details>
  <summary><strong>Data Studio n’affiche pas les données à jour</strong></summary>
  <p>Si votre feuille de calcul Google Sheets contient des soumissions à jour, mais que Data Studio ne les affiche pas :</p>
  <ol>
    <li>Vérifiez les paramètres d’actualisation des données dans Data Studio.</li>
    <li>Actualisez manuellement le rapport.</li>
    <li>Assurez-vous que la bonne feuille de calcul et le bon onglet sont connectés.</li>
    <li>Si la structure de votre feuille de calcul a changé, actualisez les champs de la source de données.</li>
  </ol>
</details>

<br>

<details>
  <summary><strong>Certains champs manquent ou ont un format incorrect</strong></summary>
  <p>Vérifiez les paramètres d’export sauvegardés dans KoboToolbox pour vous assurer que les questions nécessaires sont incluses.</p>
  <p>Google Sheets et Data Studio peuvent aussi interpréter différemment certains champs, par exemple ceux qui contiennent des dates ou des valeurs numériques. Vérifiez le format des colonnes dans Google Sheets et les types de champs dans Data Studio.</p>
</details>

<br>
