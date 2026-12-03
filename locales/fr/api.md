# Introduction à l'API
**Dernière mise à jour :** <a href="https://github.com/kobotoolbox/docs/blob/97316be6a5af1a0e6b8f4620bfff1c7aca8e7378/source/api.md" class="reference">19 novembre 2026</a>


Une **interface de programmation d’application (API)** permet à différentes applications de communiquer et d’échanger des informations. L’**API KoboToolbox** vous permet de connecter KoboToolbox à des outils externes et d’automatiser des tâches sans passer par l’interface web.

Par exemple, vous pouvez utiliser l’API pour récupérer automatiquement les données à jour d’un projet pour vos tableaux de bord, vos rapports ou vos sauvegardes, sans avoir à télécharger les fichiers manuellement à chaque fois.

Avec l’API KoboToolbox, vous pouvez :

* **Accéder aux données et les télécharger** dans des formats tels que JSON, CSV ou XLSX.
* **Automatiser les exports de données** pour tenir à jour vos tableaux de bord, vos rapports et vos sauvegardes.
* **Envoyer ou modifier des soumissions** depuis des applications externes.
* **Créer, déployer ou dupliquer** des projets à l’aide de scripts.
* **Gérer les utilisateurs et les droits d’accès aux projets** à l’aide d’outils externes.

Cet article présente l’API KoboToolbox. Vous y apprendrez à trouver l’adresse web (URL) de votre serveur, votre clé API et l’identifiant unique (UID) de votre projet. Vous verrez aussi comment exporter les données d’un projet via l’API et accéder à sa documentation avancée.

## Accéder à vos données via l’API

L’API KoboToolbox utilise des adresses web appelées **points d’accès de l’API** pour accéder à des informations précises ou effectuer des actions dans KoboToolbox.

Il existe deux façons principales d’accéder aux données des soumissions via l’API :

* **Exports synchronisés :** Ils permettent de récupérer les données du projet au format XLSX ou CSV via le **point d’accès aux exports**, à l’aide de [paramètres d’export enregistrés](https://support.kobotoolbox.org/fr/advanced_export.html#enregistrer-les-parametres-d-export). Cette méthode est plus simple à mettre en place et convient à la plupart des projets de petite ou moyenne taille.
* **Point d’accès aux données :** Il offre un accès plus souple aux données des soumissions, mais nécessite des connaissances techniques supplémentaires pour gérer l’authentification et la pagination. Cette méthode convient mieux aux bases de données volumineuses ou complexes qui nécessitent un contrôle plus fin de la récupération des données.

Pour la plupart des utilisateurs, il est recommandé de commencer par les **exports synchronisés**.

<p class="note">
    Pour en savoir plus sur les exports synchronisés, consultez l’article <a href="https://support.kobotoolbox.org/fr/synchronous_exports.html">Utiliser l'API pour les exports synchronisés</a>. Pour en savoir plus sur le point d’accès aux données, consultez l’article <a href="https://support.kobotoolbox.org/fr/data_endpoint.html">Utiliser le point d’accès aux données de l’API</a>.
</p>


## Accéder à l’API KoboToolbox

Pour utiliser le point d’accès aux données et les autres points d’accès de l’API KoboToolbox, vous aurez généralement besoin de l’**URL du serveur**, de votre **clé API** et de l’**UID du projet**. Ces informations permettent aux applications externes de se connecter à votre serveur KoboToolbox, d’authentifier les requêtes et d’accéder aux données d’un projet précis.

### Récupérer l’URL du serveur
L’**URL du serveur** est l’adresse web de base de votre serveur KoboToolbox. Elle figure au début de chaque requête à l’API et dépend du serveur sur lequel vous [avez créé votre compte](https://support.kobotoolbox.org/fr/creating_account.html).

| Serveur | URL |
| :--- | :--- |
| Le serveur KoboToolbox mondial | [kf.kobotoolbox.org](https://kf.kobotoolbox.org/) |
| Le serveur KoboToolbox Union européenne | [eu.kobotoolbox.org](https://eu.kobotoolbox.org/) |
| Serveur privé | Propre à chaque organisation |

Vous pouvez trouver cette URL dans la barre d’adresse de votre navigateur lorsque vous accédez à votre compte KoboToolbox.

![Récupérer l’URL du serveur](images/api/server_URL.png)

### Récupérer votre clé API
Votre **clé API** est un jeton personnel qui fonctionne comme un mot de passe : elle permet à un logiciel d’accéder à votre compte via l’API. Elle peut être requise lorsqu’un script, un tableau de bord ou une application externe doit s’authentifier pour récupérer ou envoyer les données d’un projet via l’API.

Il existe différentes façons d’obtenir votre **clé API**.

**Méthode 1 :**

1. Cliquez sur l’icône de votre profil en haut à droite.
2. Sélectionnez **Paramètres du compte**.
3. Accédez à l’onglet **Sécurité**.
4. Votre clé API est masquée par défaut. Cliquez sur **Afficher** pour la consulter. <!-- À vérifier dans l’interface web de KoboToolbox, sous Paramètres du compte > Sécurité : libellé français du bouton « Display ». -->

![Afficher la clé API](images/api/key.png)

**Méthode 2 :**

Dans votre navigateur web, accédez à `https://[server-url]/token/?format=json`. Veillez à remplacer `[server-url]` par l’URL de votre serveur.

**Méthode 3 :**

Dans le terminal, utilisez la commande curl suivante :

`curl -u username:password "https:/[server-url]/token/?format=json"`

Veillez à remplacer `[server-url]` par l’URL de votre serveur.

### Régénérer votre clé API

Si votre clé API est partagée, rendue publique ou compromise d’une autre manière, vous devriez la régénérer immédiatement pour empêcher tout accès non autorisé à votre compte et à vos données.

Pour régénérer votre clé API :

1. Cliquez sur l’icône de votre profil en haut à droite.
2. Sélectionnez **Paramètres du compte**.
3. Accédez à l’onglet **Sécurité**.
4. À côté de **Clé API**, cliquez sur **Régénérer la clé**. <!-- À vérifier dans l’interface web de KoboToolbox, sous Paramètres du compte > Sécurité : libellé français du bouton « Regenerate key ». -->

Cette action invalidera votre clé API actuelle et en générera une nouvelle. Dans toutes les applications et tous les scripts qui utilisent l’ancienne clé, vous devrez la remplacer par la nouvelle.


### Récupérer l’UID du projet

L’**UID du projet** est un code unique qui identifie un projet KoboToolbox précis. Pour cibler ce projet, vous devez inclure son UID dans les appels à l’API.

Vous pouvez trouver l’**UID du projet** dans l’URL de la page SOMMAIRE de votre projet. Il s’agit de la chaîne de lettres et de chiffres qui apparaît après « forms/ » dans l’URL, comme dans l’exemple suivant :

`https://[server-url]/#/forms/[project asset UID]/summary`.

![Récupérer l’UID du projet](images/api/project_UID.png)

## Documentation avancée

La documentation de l’API disponible à l’adresse `https://[server-url]/api/v2/docs/` propose une interface interactive pour les points d’accès de l’API. Elle remplace les informations précédemment présentées dans chaque point d’accès.

| **Serveur KoboToolbox** | **Documentation de l’API** |
| :--- | :--- |
| Le serveur KoboToolbox mondial | [https://kf.kobotoolbox.org/api/v2/docs/](https://kf.kobotoolbox.org/api/v2/docs/) |
| Le serveur KoboToolbox Union européenne | [https://eu.kobotoolbox.org/api/v2/docs/](https://eu.kobotoolbox.org/api/v2/docs/) |

Ces pages de documentation avancée répertorient tous les points d’accès et indiquent les paramètres de requête autorisés. Elles incluent une barre de recherche, présentent des exemples de réponses, y compris des réponses d’erreur, et permettent de tester les requêtes directement dans votre navigateur. Utilisez cette documentation pour vérifier l’authentification, découvrir les fonctionnalités disponibles et copier les URL exactes dans vos scripts personnalisés.

Vous pouvez également télécharger le schéma de la documentation de l’API au format YAML à l’adresse `https://[server-url]/api/v2/schema/` ou au format JSON à l’adresse `https://[server-url]/api/v2/schema/?format=json`.

<p class="note">
    <strong>Note :</strong> Les points d’accès de l’API v1 sont désormais obsolètes au profit de l’API KPI v2, qui est plus robuste et bénéficie d’un support technique complet. Pour en savoir plus sur la migration vers KPI v2, consultez l’article <a href="https://support.kobotoolbox.org/fr/migrating_api.html">Migration de l'API v1 vers l'API v2</a>.
</p>

Pour plus d’exemples d’utilisation de l’API, consultez ce [message du Forum communautaire](https://community.kobotoolbox.org/t/kobo-api-examples-using-new-kpi-endpoints/2742).
