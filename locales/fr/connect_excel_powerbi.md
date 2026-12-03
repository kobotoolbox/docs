# Connecter les données de KoboToolbox à Microsoft Excel et Power BI
**Dernière mise à jour :** <a href="https://github.com/kobotoolbox/docs/blob/8d2eb236f6c7515cc51164d5050a66dcb579e1aa/source/connect_excel_powerbi.md" class="reference">19 novembre 2026</a>


KoboToolbox vous permet de connecter directement les données de vos projets à **Microsoft Excel** et à **Power BI** grâce à son <a href="https://support.kobotoolbox.org/fr/api.html" class="reference">interface de programmation d’application (API)</a>. Vous pouvez ainsi récupérer les soumissions à jour pour vos analyses, vos rapports et vos tableaux de bord, sans télécharger manuellement de nouveaux fichiers de données.

**Microsoft Excel** est un tableur qui permet d’organiser et d’analyser des données. **Power BI** est un outil d’informatique décisionnelle qui permet de créer des rapports et des tableaux de bord interactifs.

Les deux applications peuvent se connecter à KoboToolbox à l’aide de <a href="https://support.kobotoolbox.org/fr/synchronous_exports.html" class="reference">liens d’export synchronisé</a>. Une fois la connexion établie, vous pouvez actualiser vos données pour récupérer les nouvelles soumissions, les soumissions modifiées et les autres changements apportés à votre projet.

Cet article explique comment connecter les données de KoboToolbox à Excel et à Power BI, préparer les données importées, actualiser la connexion et résoudre les problèmes courants.

<p class="note">
  <strong>Note :</strong> Les étapes de cet article s’adressent aux utilisateurs de Windows. Power BI Desktop est disponible uniquement sous Windows. Les fonctionnalités de connexion aux données web décrites ici sont conçues pour Excel sous Windows. Power Query est disponible dans Excel pour Mac, mais certaines options et fonctionnalités de connexion diffèrent.
</p>

## Obtenir votre lien d’export synchronisé

Avant de connecter KoboToolbox à Excel ou à Power BI, vous devez obtenir un **lien d’export synchronisé** pour votre projet.

Un lien d’export synchronisé permet aux applications externes de récupérer les données d’un projet au format CSV ou XLSX selon les paramètres d’export enregistrés. Le lien reste le même au fil du temps, mais les données sont mises à jour lorsque l’application externe actualise sa connexion.

<p class="note">
  Pour générer et récupérer votre lien, suivez les instructions de l’article <a href="https://support.kobotoolbox.org/fr/synchronous_exports.html" class="reference">Utiliser l'API pour les exports synchronisés</a>.
</p>

## Connecter KoboToolbox à Excel ou à Power BI

Excel et Power BI utilisent **Power Query** pour se connecter à des sources de données externes. La procédure de connexion est similaire dans les deux applications, mais l’accès aux données et leur chargement diffèrent légèrement.

### Ajouter la source de données

Pour connecter votre projet KoboToolbox :

1. Ouvrez Microsoft Excel ou Power BI Desktop.
   - Dans **Excel**, ouvrez un classeur vide ou un classeur existant.
   - Dans **Power BI Desktop**, ouvrez un rapport vierge ou un rapport existant.
2. Ouvrez le connecteur de données web :
   - Dans **Excel**, accédez à **Données > Obtenir des données > À partir d’autres sources > À partir du web**.
   - Dans **Power BI**, accédez à **Accueil > Obtenir des données > Web**.
3. Si la fenêtre de connexion web vous demande de choisir un mode de saisie de l’URL, sélectionnez **De base**.
4. Collez le lien d’export synchronisé que vous avez récupéré dans KoboToolbox.
5. Cliquez sur **OK**.

![Menu Obtenir des données de Power BI avec l’option Web sélectionnée](images/connect_excel_powerbi/powerbi_get_data_web.png)

### Authentifier la connexion

Si votre projet KoboToolbox est privé, vous devez authentifier la connexion pour accéder à ses données.

1. Dans la fenêtre d’authentification, sélectionnez **De base** comme méthode d’authentification.
2. Saisissez votre nom d’utilisateur et votre mot de passe KoboToolbox.
3. Sélectionnez le niveau d’URL auquel vos identifiants doivent s’appliquer.
4. Cliquez sur **Se connecter**.

Excel ou Power BI se connecte alors à votre projet KoboToolbox et récupère les données disponibles.

![Boîte de dialogue d’authentification Accéder au contenu web](images/connect_excel_powerbi/powerbi_access_web_content.png)

<!-- À vérifier dans Excel pour Windows et Power BI Desktop en français : « De base » dans la fenêtre de saisie de l’URL et « Se connecter » dans la boîte de dialogue Accéder au contenu web. -->

<p class="note">
  <strong>Note :</strong> Si votre projet est public, vous pouvez sélectionner <b>Anonyme</b> au lieu d’utiliser l’authentification de base. Toutefois, <a href="https://support.kobotoolbox.org/fr/project_sharing_settings.html#rendre-votre-projet-public" class="reference">rendre un projet public</a> permet à toute personne disposant du lien approprié d’accéder à ses soumissions.
</p>

### Sélectionner et charger les données

Une fois la connexion établie, Excel ou Power BI affiche vos données dans le **Navigateur** ou dans l’**Éditeur Power Query**, selon le format d’export et la façon dont l’application reconnaît les données.

Si vous utilisez un export XLSX, les données de votre projet peuvent s’afficher dans plusieurs tables ou feuilles de calcul. Le cas échéant, chaque groupe répété figure dans une feuille distincte.

Pour préparer vos données :

1. Sélectionnez la table ou la feuille à importer. Si l’option **Sélectionner plusieurs éléments** est disponible, activez-la pour importer plusieurs tables.
2. Cliquez sur **Transformer les données** pour ouvrir l’éditeur Power Query.
3. Vérifiez les données importées et apportez les ajustements nécessaires. Vous pouvez par exemple :
   - Supprimer les colonnes inutiles.
   - Renommer les colonnes.
   - Modifier les types de données.
   - Filtrer les lignes.
   - Développer les colonnes imbriquées ou convertir les données structurées en tables, si nécessaire.
4. Lorsque vos données sont prêtes :
   - Dans **Excel**, cliquez sur **Fermer et charger** pour charger les données dans votre classeur.
   - Dans **Power BI**, cliquez sur **Fermer et appliquer** pour charger les données dans votre rapport.

Vous pouvez maintenant utiliser les données importées pour créer des tableaux, des graphiques, des rapports et des tableaux de bord.

<p class="note">
  <strong>Note :</strong> Vous pouvez connecter plusieurs projets KoboToolbox au même classeur Excel ou au même rapport Power BI. Répétez la procédure de connexion pour chaque projet en utilisant son lien d’export synchronisé.
</p>

## Utiliser les données importées

Après avoir importé vos données KoboToolbox, vous pouvez utiliser les outils disponibles dans Excel ou Power BI pour analyser et visualiser vos résultats.

### Utiliser les données dans Excel

Excel vous permet d’organiser les données importées sous forme de tableaux et de les synthétiser à l’aide de tableaux et de graphiques croisés dynamiques.

Si vos données ont été chargées dans la connexion Power Query sans apparaître dans une feuille de calcul, vous pouvez les charger manuellement :

1. Accédez à **Données > Requêtes et connexions**.
2. Faites un clic droit sur la requête à charger.
3. Sélectionnez **Charger dans…**.
4. Choisissez **Tableau** et sélectionnez la feuille de calcul dans laquelle vous souhaitez afficher les données.
5. Cliquez sur **OK**.

Vous pouvez aussi utiliser des tableaux croisés dynamiques pour synthétiser les données de votre projet :

1. Accédez à l’onglet **Insertion**.
2. Sélectionnez **Tableau croisé dynamique**.
3. Choisissez **À partir d’une source de données externe**.
4. Dans la fenêtre qui s’affiche, sélectionnez **Choisir la connexion**.
5. Sélectionnez la connexion associée à la requête que vous avez créée.
6. Choisissez où placer le tableau croisé dynamique et cliquez sur **OK**.

Dans le volet **Champs de tableau croisé dynamique**, sélectionnez les variables que vous souhaitez analyser.

<p class="note">
  Pour en savoir plus sur la création de tableaux croisés dynamiques, consultez la <a href="https://support.microsoft.com/en-us/excel" class="reference external">documentation de Microsoft sur Excel</a>.
</p>

### Utiliser les données dans Power BI

Power BI vous permet de créer des rapports et des tableaux de bord interactifs à partir des données importées de KoboToolbox.

Une fois les données chargées :

1. Ouvrez le mode **Rapport**.
2. Sélectionnez un type de visualisation, par exemple un graphique à barres, un tableau ou une carte.
3. Ajoutez des champs à partir des données importées de KoboToolbox.
4. Personnalisez la visualisation selon vos besoins.

![Mode Rapport de Power BI avec les données de KoboToolbox chargées dans le volet Données](images/connect_excel_powerbi/powerbi_data_loaded.png)

Si votre projet comprend plusieurs tables, par exemple s’il contient des groupes répétés, vous devrez peut-être établir des relations entre elles avant de combiner leurs champs dans des visualisations.

Pour gérer les relations entre les tables, accédez au mode **Modèle** et créez les relations à l’aide des identifiants appropriés.

## Actualiser vos données

Lorsque de nouvelles soumissions sont reçues dans KoboToolbox ou que des soumissions existantes y sont modifiées ou supprimées, vous devez **actualiser votre connexion** dans Excel ou Power BI pour récupérer les données à jour.

L’actualisation permet de récupérer le dernier export disponible dans KoboToolbox sans avoir à générer de nouveau lien d’export.

### Actualiser les données dans Excel

Pour actualiser vos données manuellement :

1. Ouvrez votre classeur Excel.
2. Accédez à l’onglet **Données**.
3. Cliquez sur **Actualiser tout** pour mettre à jour vos requêtes connectées.

Dans les propriétés de connexion, vous pouvez également configurer certaines connexions Power Query pour qu’elles s’actualisent à l’ouverture du classeur ou à intervalles réguliers.

### Actualiser les données dans Power BI

Pour actualiser vos données manuellement dans Power BI Desktop :

1. Ouvrez votre rapport Power BI.
2. Accédez à l’onglet **Accueil**.
3. Cliquez sur **Actualiser**.

Power BI récupère alors les dernières données disponibles via votre connexion à KoboToolbox.

Vous pouvez aussi **planifier des actualisations** dans le service Power BI après avoir publié votre rapport. Pour cela :

1. Dans Power BI Desktop, accédez à l’onglet **Accueil** et cliquez sur **Publier** pour publier votre rapport.
2. Ouvrez le <a href="https://app.powerbi.com" class="reference external">service Power BI</a> et connectez-vous avec le même compte que celui que vous avez utilisé pour publier le rapport.
3. Accédez à **Espaces de travail** et ouvrez l’espace de travail qui contient votre rapport publié.
4. Dans cet espace de travail, repérez l’élément qui porte le même nom que votre rapport et dont la colonne **Type** indique **Modèle sémantique**.
5. Cliquez sur l’icône **Planifier l’actualisation** à côté du modèle sémantique pour ouvrir ses paramètres d’actualisation.
6. Si nécessaire, configurez les identifiants de la source de données.
7. Sous **Actualiser**, activez l’actualisation planifiée, sélectionnez la fréquence et définissez les heures d’actualisation qui vous conviennent.
8. Cliquez sur **Appliquer** pour enregistrer vos paramètres.

![Espace de travail Power BI affichant l’option Planifier l’actualisation pour un modèle sémantique](images/connect_excel_powerbi/powerbi_schedule_refresh.png)

<!-- À vérifier dans le service Power BI en français : le libellé de l’icône « Planifier l’actualisation » dans l’espace de travail et celui de la section « Actualiser » dans les paramètres du modèle sémantique. -->

Le nombre d’actualisations que vous pouvez planifier dépend de votre licence et de votre capacité Power BI. Par exemple, Power BI Pro permet de planifier jusqu’à huit actualisations par jour.

<p class="note">
  <strong>Note :</strong> Les exports synchronisés sont mis en cache pendant cinq minutes au maximum. Les nouvelles soumissions peuvent donc ne pas apparaître immédiatement après une actualisation. Actualiser les données dans Excel ou Power BI ne permet pas de contourner ce délai.
</p>

## Résolution de problèmes

<details>
<summary><strong>Échec de la connexion à KoboToolbox</strong></summary>
<br>
Si Excel ou Power BI ne parvient pas à se connecter à votre projet, vérifiez les points suivants :
<ul>
  <li>Vous utilisez le bon lien d’export synchronisé.</li>
  <li>Votre nom d’utilisateur et votre mot de passe KoboToolbox sont corrects.</li>
  <li>Votre compte est autorisé à consulter les soumissions du projet.</li>
  <li>Vous avez sélectionné la méthode d’authentification appropriée.</li>
</ul>
Si vous avez déjà utilisé un autre compte sur le même serveur pour vous connecter à KoboToolbox, Excel ou Power BI utilise peut-être encore les identifiants enregistrés lors de cette connexion.
<br><br>
Pour mettre à jour vos identifiants :
<ol>
  <li>Ouvrez les <strong>Paramètres de la source de données</strong> :
    <ul>
      <li>Dans <strong>Excel :</strong> accédez à <strong>Données &gt; Obtenir des données &gt; Paramètres de la source de données</strong>.</li>
      <li>Dans <strong>Power BI Desktop :</strong> accédez à <strong>Fichier &gt; Options et paramètres &gt; Paramètres de la source de données</strong> ou à <strong>Accueil &gt; Transformer les données &gt; Paramètres de la source de données</strong>.</li>
    </ul>
  </li>
  <li>Sélectionnez la connexion à KoboToolbox.</li>
  <li>Cliquez sur <strong>Modifier les autorisations</strong> pour mettre à jour les identifiants ou sur <strong>Effacer les autorisations</strong> pour supprimer les identifiants enregistrés.</li>
  <li>Connectez-vous de nouveau avec le bon compte KoboToolbox.</li>
</ol>
</details>

<br/>

<details>
<summary><strong>Échec de l’actualisation des données</strong></summary>
<br>
Si la connexion fonctionne au départ, mais que l’actualisation échoue, plusieurs causes sont possibles :
<ul>
  <li><strong>Identifiants modifiés :</strong> Votre mot de passe KoboToolbox ou vos paramètres d’authentification ont peut-être changé. Mettez à jour vos identifiants dans les paramètres de la source de données.</li>
  <li><strong>Modifications du formulaire :</strong> Certaines questions ont peut-être été renommées ou supprimées. Ces changements peuvent modifier la structure des données importées. Ouvrez l’éditeur Power Query et vérifiez les étapes concernées.</li>
  <li><strong>Erreurs liées aux types de données :</strong> Des changements dans les types de question ou dans les formats des colonnes importées peuvent provoquer des erreurs. Vérifiez et ajustez les types de données des colonnes dans Power Query.</li>
  <li><strong>Limites des exports :</strong> Les projets volumineux peuvent dépasser la limite de traitement des exports synchronisés. Envisagez de filtrer les soumissions ou d’exclure les champs inutiles dans vos paramètres d’export enregistrés.</li>
</ul>
</details>

<br/>

<details>
<summary><strong>Données manquantes pour les groupes répétés</strong></summary>
<br>
Si votre projet contient des groupes répétés mais que leurs données ne s’affichent pas dans Excel ou Power BI, vérifiez que vous utilisez bien le lien d’export synchronisé au format XLSX.
<br><br>
Les exports CSV n’incluent pas les données des groupes répétés. Les exports XLSX incluent les groupes répétés dans des feuilles distinctes. Si vous avez besoin de ces données, vous devez importer ces feuilles et les relier aux données principales des soumissions.
</details>

<br/>

<details>
<summary><strong>Les données ne s’actualisent pas</strong></summary>
<br>
Si les nouvelles soumissions ne s’affichent pas après l’actualisation :
<ol>
  <li>Vérifiez que les soumissions sont visibles dans votre projet KoboToolbox.</li>
  <li>Vérifiez si les filtres de vos paramètres d’export enregistrés excluent les nouvelles soumissions.</li>
  <li>Attendez au moins cinq minutes pour laisser le cache de l’export synchronisé se mettre à jour.</li>
  <li>Actualisez de nouveau la connexion dans Excel ou Power BI.</li>
</ol>
Si vous utilisez l’actualisation planifiée dans Power BI, vérifiez aussi l’historique des actualisations pour repérer d’éventuelles erreurs et assurez-vous que la planification est activée.
</details>
