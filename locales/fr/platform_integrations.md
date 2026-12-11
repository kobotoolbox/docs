# Intégrer KoboToolbox à d’autres plateformes
**Dernière mise à jour :** <a href="https://github.com/kobotoolbox/docs/blob/48bf9d80cefeb93e19a31d25478e9b0294f34a52/source/platform_integrations.md" class="reference">19 novembre 2026</a>

Vous pouvez connecter KoboToolbox à des applications externes à l’aide de l’<a href="https://support.kobotoolbox.org/fr/api.html" class="reference">interface de programmation d’application (API)</a>, des <a href="https://support.kobotoolbox.org/fr/rest_services.html" class="reference">services web REST</a> ou d’intégrations tierces existantes. Ces connexions vous permettent de partager les données de vos projets, d’automatiser vos flux de travail et de réduire la saisie manuelle de données.

Cet article présente plusieurs plateformes pour lesquelles il existe déjà une intégration avec KoboToolbox. Il décrit les fonctionnalités de ces intégrations et explique comment les configurer.

| **Plateforme** | **Description** |
| :--- | :--- |
| **monday.com** | Crée automatiquement des tâches et suit les activités des projets à partir des soumissions KoboToolbox. |
| **OpenFn** | Automatise le traitement des données et transfère les soumissions KoboToolbox vers d’autres systèmes, comme DHIS2. |
| **QGIS** | Importe les soumissions KoboToolbox sous forme de couches cartographiques pour visualiser et analyser les données géographiques. |
| **TolaData** | Importe les données KoboToolbox pour suivre les indicateurs et les résultats des projets et créer des rapports. |
| **n8n** | Connecte KoboToolbox à d’autres applications pour automatiser les transferts de données, les notifications et les flux de travail. |
| **OpenSPP** | Importe les soumissions KoboToolbox pour gérer les informations sur les bénéficiaires et les dossiers des programmes de protection sociale. |
| **DevResults** | Importe les données KoboToolbox dans des outils de suivi et d’évaluation pour suivre les indicateurs et rendre compte des résultats. |

## Intégrer KoboToolbox à monday.com

<a href="https://monday.com/" class="reference external">monday.com</a> est une plateforme de gestion du travail qui aide les équipes à organiser leurs tâches, à gérer leurs projets et à suivre leurs flux de travail.

L’**intégration KoboToolbox pour monday.com** envoie automatiquement les nouvelles soumissions vers un tableau monday.com. Les équipes peuvent ainsi suivre les activités de terrain et gérer les données collectées en parallèle des autres flux de travail du projet.

Avec cette intégration, vous pouvez :

- Créer automatiquement de nouveaux éléments dans monday.com à partir des soumissions KoboToolbox.
- Associer les questions KoboToolbox aux colonnes correspondantes du tableau.
- Associer aux colonnes de monday.com les questions du formulaire dans différentes langues.

<details>
<summary><strong>Connecter KoboToolbox à monday.com</strong></summary>
<br>
L’intégration est disponible dans le <a href="https://monday.com/marketplace" class="reference external">marketplace d’applications monday.com</a>.
<br><br>
Pour configurer l’intégration :
<ol>
  <li>Installez l’<a href="https://monday.com/marketplace/listing/10000284/kobotoolbox" class="reference external">intégration KoboToolbox</a> dans monday.com.</li>
  <li>Connectez votre compte KoboToolbox à l’aide de l’<strong>URL de votre serveur</strong> et de votre <strong>clé API</strong>.</li>
  <li>Sélectionnez le projet KoboToolbox et le tableau monday.com que vous souhaitez connecter.</li>
  <li>Associez les questions KoboToolbox aux colonnes correspondantes du tableau monday.com.</li>
  <li>Configurez les services web REST dans KoboToolbox pour envoyer automatiquement les nouvelles soumissions à monday.com :
    <ul>
      <li>Copiez le lien d’intégration fourni lors de la configuration ou indiqué dans la description de votre tableau monday.com.</li>
      <li>Ouvrez votre projet KoboToolbox et accédez à <strong>PARAMÈTRES &gt; Services REST &gt; Enregistrer un nouveau service</strong>.</li>
      <li>Collez le lien d’intégration dans le champ <strong>URL du point de terminaison</strong>.</li>
      <li>Dans la section <strong>Entêtes HTTP personnalisés</strong>, saisissez <code>webhook-auth</code> dans le champ <strong>Nom</strong> et votre clé API KoboToolbox dans le champ <strong>Valeur</strong>.</li>
      <li>Cliquez sur <strong>Sauvegarder</strong> pour terminer la configuration.</li>
    </ul>
  </li>
</ol>
Une fois l’intégration configurée, les nouvelles soumissions sont ajoutées à votre tableau monday.com selon les correspondances définies entre les questions et les colonnes. Les modifications apportées dans KoboToolbox aux soumissions existantes ou aux formulaires ne sont pas automatiquement répercutées dans monday.com. Les modifications apportées dans monday.com ne sont pas transmises à KoboToolbox.
</details>

<br/>

<p class="note">
  Pour savoir comment trouver l’URL de votre serveur et votre clé API, consultez l’article <a href="https://support.kobotoolbox.org/fr/api.html" class="reference">Introduction à l'API</a>.
</p>

## Intégrer KoboToolbox à OpenFn

<a href="https://www.openfn.org/" class="reference external">OpenFn</a> est une plateforme à code source ouvert conçue pour automatiser les flux de travail. Elle connecte des applications et automatise le traitement des données.

L’**intégration de KoboToolbox avec OpenFn** permet aux organisations de récupérer et de traiter des soumissions, puis de les transférer vers d’autres systèmes pour analyser les données et produire des rapports.

Avec cette intégration, vous pouvez :

- Récupérer les soumissions KoboToolbox à l’aide de l’API ou des services web REST.
- Transformer et organiser les données avant de les transférer vers d’autres plateformes, comme DHIS2.
- Planifier l’exécution de flux de travail pour récupérer automatiquement les nouvelles soumissions ou celles qui ont été mises à jour.

<details>
<summary><strong>Connecter KoboToolbox à OpenFn</strong></summary>
<br>
L’intégration utilise l’API KoboToolbox ou les services web REST pour transférer les données du projet vers OpenFn.
<br><br>
Pour configurer l’intégration :
<ol>
  <li>Créez un compte <a href="https://www.openfn.org" class="reference external">OpenFn</a> et configurez un projet.</li>
  <li>Créez un flux de travail dans OpenFn et sélectionnez l’<a href="https://docs.openfn.org/adaptors/kobotoolbox" class="reference external">adaptateur KoboToolbox</a>.</li>
  <li>Configurez la connexion à l’aide de l’URL de votre serveur KoboToolbox et des identifiants de votre compte.</li>
  <li>Sélectionnez le formulaire KoboToolbox dont vous souhaitez récupérer les soumissions.</li>
  <li>Configurez le flux de travail pour traiter les soumissions et envoyer les résultats à la plateforme de destination.</li>
  <li>Testez le flux de travail et définissez les paramètres de son exécution automatique.</li>
</ol>
Vous pouvez également utiliser les services web REST dans KoboToolbox pour envoyer les nouvelles soumissions directement à un flux de travail OpenFn.
</details>

<br/>

<p class="note">
  Pour en savoir plus, consultez les articles <a href="https://docs.openfn.org/adaptors/kobotoolbox" class="reference external">Connecter KoboToolbox à OpenFn</a> et <a href="https://docs.openfn.org/documentation/kobo-to-dhis2" class="reference external">Créer un flux de travail de KoboToolbox vers DHIS2</a>.
</p>

## Intégrer KoboToolbox à QGIS

<a href="https://www.qgis.org/" class="reference external">QGIS</a> est un système d’information géographique (SIG) à code source ouvert qui permet de visualiser, d’analyser et de gérer des données géographiques.

Plusieurs <a href="https://plugins.qgis.org/search/?q=kobotoolbox" class="reference external">extensions</a> de QGIS permettent d’importer des soumissions KoboToolbox sous forme de couches cartographiques. L’extension <a href="https://plugins.qgis.org/plugins/connect_kobo/" class="reference external">Connector for Kobo</a> offre les fonctionnalités suivantes :

- Importer des soumissions KoboToolbox sous forme de couches cartographiques au format GeoJSON.
- Parcourir les projets disponibles, consulter le nombre de soumissions et rechercher des formulaires.
- Détecter automatiquement des données géographiques correspondant à différents types de géométrie.
- Scinder les couches cartographiques selon les valeurs des attributs.

<details>
<summary><strong>Connecter KoboToolbox à QGIS</strong></summary>
<br>
L’intégration est disponible dans le <a href="https://plugins.qgis.org/plugins/" class="reference external">dépôt d’extensions de QGIS</a>.
<br><br>
Pour configurer l’intégration :
<!-- Libellés à vérifier dans l’interface française de QGIS : Plugins > Manage and Install Plugins dans le menu principal et Get Data dans l’extension Connector for Kobo. -->
<ol>
  <li>Ouvrez QGIS et accédez à <strong>Plugins &gt; Manage and Install Plugins</strong>.</li>
  <li>Recherchez <strong>Connector for Kobo</strong> et installez l’extension.</li>
  <li>Ouvrez l’extension et sélectionnez <strong>Get Data</strong>.</li>
  <li>Connectez-vous à votre compte KoboToolbox en sélectionnant votre serveur et en saisissant vos identifiants.</li>
  <li>Recherchez et sélectionnez le formulaire KoboToolbox que vous souhaitez importer.</li>
  <li>Téléchargez les soumissions sous forme de couche cartographique au format GeoJSON.</li>
</ol>
</details>

<br/>

<p class="note">
  Pour en savoir plus, consultez la page <a href="https://plugins.qgis.org/plugins/connect_kobo/" class="reference external">Connector for Kobo dans le dépôt d’extensions de QGIS</a>.
</p>

## Intégrer KoboToolbox à TolaData

<a href="https://www.toladata.com/" class="reference external">TolaData</a> est une plateforme de suivi et d’évaluation (S&E) qui aide les organisations à suivre les indicateurs de leurs projets, à analyser les résultats et à gérer la production de rapports.

L’**intégration de KoboToolbox avec TolaData** vous permet d’importer les données collectées à des fins de suivi et de production de rapports.

Avec cette intégration, vous pouvez :

- Importer des soumissions KoboToolbox et les associer aux indicateurs de projet et aux cadres de résultats.
- Configurer les mises à jour automatiques des données à l’aide de la fonctionnalité **Auto-Pull** de TolaData.
- Créer des tableaux de bord et des rapports pour suivre les performances et les résultats des projets.

<details>
<summary><strong>Connecter KoboToolbox à TolaData</strong></summary>
<br>
L’intégration utilise l’API KoboToolbox pour récupérer les données du projet.
<br><br>
Pour configurer l’intégration :
<ol>
  <li>Accédez à votre compte TolaData et configurez la connexion à KoboToolbox à l’aide de l’<strong>URL de votre serveur</strong> et de votre <strong>clé API</strong>.</li>
  <li>Sélectionnez les projets ou formulaires KoboToolbox que vous souhaitez importer.</li>
  <li>Importez les données des soumissions dans TolaData.</li>
  <li>Associez les données importées aux indicateurs de projet pertinents.</li>
  <li>Configurez des règles Auto-Pull si vous souhaitez mettre à jour automatiquement les résultats des indicateurs à mesure que de nouvelles données deviennent disponibles.</li>
</ol>
Une fois la connexion établie, vous pouvez utiliser les données KoboToolbox dans les outils de suivi, d’analyse et de production de rapports de TolaData, sans avoir à exporter et à importer manuellement des fichiers à chaque fois.
</details>

<br/>

<p class="note">
  Pour en savoir plus, consultez l’article <a href="https://www.toladata.com/docs/knowledge-base/data-collection-and-management/importing-data-from-kobo-toolbox/" class="reference external">Importer des données depuis KoboToolbox</a>.
</p>

## Intégrer KoboToolbox à n8n

<a href="https://n8n.io/" class="reference external">n8n</a> est une plateforme d’automatisation des flux de travail qui connecte des applications et automatise des tâches.

L’<a href="https://n8n.io/integrations/kobotoolbox/" class="reference external">intégration de KoboToolbox</a> avec n8n vous permet d’automatiser les transferts de données, les notifications et la production de rapports entre plusieurs applications.

Avec cette intégration, vous pouvez :

- Récupérer automatiquement les formulaires et les soumissions KoboToolbox.
- Envoyer les données collectées à d’autres applications, comme Google Sheets, Airtable ou Slack.
- Déclencher des flux de travail à la réception de nouvelles soumissions.
- Gérer les fichiers et les statuts de validation des soumissions.
- Formater et transformer les données pour les utiliser dans d’autres plateformes.

<details>
<summary><strong>Connecter KoboToolbox à n8n</strong></summary>
<br>
L’intégration est disponible dans n8n via le <a href="https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.kobotoolbox" class="reference external">nœud KoboToolbox intégré</a>.
<br><br>
Pour configurer l’intégration :
<ol>
  <li>Créez un compte n8n et configurez un nouveau flux de travail.</li>
  <li>Ajoutez le nœud <strong>KoboToolbox</strong> à votre flux de travail.</li>
  <li>Dans n8n, configurez les identifiants de connexion à KoboToolbox en indiquant l’URL de votre serveur et votre jeton API.</li>
  <li>Sélectionnez l’action KoboToolbox que vous souhaitez effectuer, par exemple récupérer des formulaires ou des soumissions.</li>
  <li>Ajoutez des nœuds pour les autres applications afin de définir comment traiter ou transférer les données collectées.</li>
  <li>Testez le flux de travail et configurez-le pour qu’il s’exécute automatiquement.</li>
</ol>
Une fois le flux de travail configuré, n8n peut récupérer et traiter automatiquement les données KoboToolbox selon les paramètres que vous avez définis.
</details>

<br/>

<p class="note">
  Pour en savoir plus, consultez les <a href="https://n8n.io/integrations/kobotoolbox/" class="reference external">intégrations de KoboToolbox dans n8n</a> et la <a href="https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.kobotoolbox/" class="reference external">documentation du nœud KoboToolbox</a>.
</p>

## Intégrer KoboToolbox à DevResults

<a href="https://www.devresults.com/" class="reference external">DevResults</a> est une plateforme de suivi et d’évaluation (S&E) qui aide les organisations à gérer les données de leurs projets, à suivre les indicateurs et à rendre compte des résultats.

L’<a href="https://help.devresults.com/help/kobo-toolbox-integration" class="reference external">intégration de KoboToolbox</a> avec DevResults vous permet d’importer des soumissions issues d’enquêtes dans des tables de données à des fins de suivi et de production de rapports.

Avec cette intégration, vous pouvez :

- Importer des soumissions KoboToolbox et sélectionner les champs du formulaire à inclure.
- Actualiser manuellement les tables de données ou configurer des imports automatiques à l’aide des services web REST de KoboToolbox.
- Associer les données collectées aux indicateurs du projet, aux emplacements géographiques et aux catégories de désagrégation.

<details>
<summary><strong>Connecter KoboToolbox à DevResults</strong></summary>
<br>
<!-- Libellés à vérifier dans DevResults : Administration > Settings sur l’écran d’activation de l’intégration ; Program Info > Data Tables, New Data Table, Import from KoboToolbox et Create Data Table sur les écrans d’import. -->
L’intégration utilise l’API KoboToolbox pour récupérer les données du projet. Un propriétaire du site DevResults doit d’abord activer l’intégration KoboToolbox dans <strong>Administration &gt; Settings</strong>.
<br><br>
Pour configurer l’intégration :
<ol>
  <li>Ouvrez DevResults et accédez à <strong>Program Info &gt; Data Tables</strong>.</li>
  <li>Cliquez sur <strong>New Data Table</strong> et sélectionnez <strong>Import from KoboToolbox</strong>.</li>
  <li>Saisissez le nom de votre serveur KoboToolbox et l’identifiant du projet (Asset ID), puis renseignez les identifiants de votre compte ou votre clé API.</li>
  <li>Sélectionnez les champs du formulaire que vous souhaitez importer et configurez les colonnes correspondantes de la table de données.</li>
  <li>Cliquez sur <strong>Create Data Table</strong> pour terminer la configuration et importer vos données.</li>
  <li>Pour activer les mises à jour automatiques, créez une clé API DevResults et configurez un service web REST dans KoboToolbox à l’aide de l’URL du webhook de la table de données et de cette clé API.</li>
</ol>
</details>

<br/>

<p class="note">
  Pour en savoir plus, consultez l’article <a href="https://help.devresults.com/help/kobo-toolbox-integration" class="reference external">Importer des données depuis KoboToolbox</a>.
</p>

## Intégrer KoboToolbox à OpenSPP

<a href="https://openspp.org/en/" class="reference external">OpenSPP</a> est une plateforme de protection sociale à code source ouvert qui aide les organisations à gérer les registres de bénéficiaires et les programmes d’aide sociale.

L’<a href="https://docs.openspp.org/config_guide/event_data/odk_kobo" class="reference external">intégration de KoboToolbox avec OpenSPP</a> vous permet d’importer des soumissions issues d’enquêtes et de les associer aux dossiers des bénéficiaires à des fins de vérification et de suivi des programmes.

Avec cette intégration, vous pouvez :

- Importer automatiquement les soumissions KoboToolbox au moyen de mises à jour planifiées ou de transferts directs.
- Associer les questions du formulaire aux champs des événements OpenSPP et relier les soumissions aux personnes déjà inscrites à l’aide d’identifiants uniques.
- Importer des coordonnées géographiques et des fichiers média joints, comme des photos.
- Configurer des flux de travail d’approbation pour examiner les dossiers importés avant leur activation.

<details>
<summary><strong>Connecter KoboToolbox à OpenSPP</strong></summary>
<br>
L’intégration utilise l’API KoboToolbox pour récupérer les données du projet. OpenSPP permet de planifier les imports (Pull Sync) et de transférer directement les soumissions (Push Sync).
<br><br>
Pour configurer les imports planifiés depuis KoboToolbox :
<!-- Libellés à vérifier dans OpenSPP, sur l’écran de création d’une source de données externe : Studio > External Data Sources > Create, Test Connection et Activate. -->
<ol>
  <li>Créez un formulaire dans KoboToolbox et un type d’événement dans OpenSPP avec les champs correspondants.</li>
  <li>Ouvrez OpenSPP et accédez à <strong>Studio &gt; External Data Sources &gt; Create</strong>.</li>
  <li>Sélectionnez <strong>KoboToolbox</strong> comme type de source, puis saisissez l’URL de votre serveur KoboToolbox, votre nom d’utilisateur et votre jeton API.</li>
  <li>Saisissez l’identifiant de votre formulaire KoboToolbox, sélectionnez le type d’événement correspondant dans OpenSPP et définissez le calendrier de synchronisation.</li>
  <li>Associez les questions KoboToolbox aux champs correspondants de l’événement OpenSPP.</li>
  <li>Configurez un identifiant de personne inscrite pour associer les soumissions aux dossiers existants ou créer de nouvelles inscriptions si aucune correspondance n’est trouvée.</li>
  <li>Cliquez sur <strong>Test Connection</strong> pour vérifier la configuration, puis sur <strong>Activate</strong> pour activer la synchronisation automatique.</li>
</ol>
Une fois la configuration terminée, OpenSPP récupère automatiquement les nouvelles soumissions KoboToolbox selon le calendrier de synchronisation défini et crée des enregistrements d’événements associés aux personnes inscrites correspondantes.
</details>

<br/>

<p class="note">
  Pour en savoir plus, consultez l’article <a href="https://docs.openspp.org/config_guide/event_data/odk_kobo" class="reference external">Intégration ODK/KoboToolbox dans OpenSPP</a>.
</p>

## Connecter KoboToolbox à d’autres applications

En plus de ces intégrations, vous pouvez utiliser l’API KoboToolbox pour relier les données de vos projets à d’autres applications afin d’analyser les données, de produire des rapports et d’automatiser des tâches.

Par exemple, vous pouvez :

- Connecter KoboToolbox à <a href="https://support.kobotoolbox.org/fr/connect_excel_powerbi.html" class="reference">Microsoft Excel et Power BI</a> pour créer des rapports et des tableaux de bord.
- Connecter KoboToolbox à <a href="https://support.kobotoolbox.org/fr/connect_google.html" class="reference">Google Sheets et Data Studio</a> pour analyser les données et créer des tableaux de bord interactifs.
- Récupérer les données de projet <a href="https://support.kobotoolbox.org/fr/connect_r.html" class="reference">directement dans R</a> ou dans Python pour effectuer des analyses statistiques.
- Connecter KoboToolbox à d’autres applications à l’aide de <a href="https://pipedream.com/apps/kobotoolbox" class="reference external">Pipedream</a> pour automatiser les transferts de données et les flux de travail.
- Utiliser les <a href="https://support.kobotoolbox.org/fr/synchronous_exports.html" class="reference">exports synchronisés</a> pour connecter des applications externes à des données au format CSV ou XLSX.
- Configurer les <a href="https://support.kobotoolbox.org/fr/rest_services.html" class="reference">services web REST</a> pour envoyer automatiquement les nouvelles soumissions à des systèmes externes.

<p class="note">
  <strong>Note :</strong> Les intégrations tierces peuvent avoir leurs propres conditions d’abonnement, droits d’accès et politiques de sécurité des données. Vérifiez les exigences de chaque plateforme avant d’y connecter votre compte KoboToolbox et assurez-vous que les données de vos projets ne sont partagées qu’avec des applications autorisées.
</p>
