# Utiliser les services web REST de KoboToolbox
**Dernière mise à jour :** <a href="https://github.com/kobotoolbox/docs/blob/7fb3b69c9d6a7bee31da84dd294b3fe09fb778be/source/rest_services.md" class="reference">19 novembre 2026</a>


Les **services web REST** de KoboToolbox, dont le nom fait référence au transfert d’état représentationnel (REST), vous permettent d’envoyer automatiquement les nouvelles soumissions d’un projet à des applications ou à des serveurs externes. Ils peuvent vous aider à intégrer KoboToolbox à d’autres systèmes, à automatiser des flux de travail et à réduire les transferts manuels de données.

Les services web REST peuvent aussi servir à créer des **sauvegardes de données brutes** sur un serveur externe. Les données soumises y restent stockées même si les soumissions d’origine sont modifiées ou supprimées dans KoboToolbox.

Les services web REST envoient les soumissions à une adresse web, aussi appelée localisateur uniforme de ressources (URL). L’application destinataire fournit cette adresse : c’est l’**URL du point de terminaison**. Vous pouvez choisir les champs à envoyer, configurer l’authentification et personnaliser le format des données.

Cet article explique comment créer et configurer des services web REST, à quoi servent les paramètres disponibles et comment gérer l’envoi des soumissions.

## Comprendre les services web REST

Les services web REST utilisent des **webhooks** pour envoyer automatiquement des données de KoboToolbox à des systèmes externes. Un **webhook** est une connexion qui transmet des informations à une URL précise lorsqu’un événement se produit.

Contrairement à l’[interface de programmation d’application (API)](https://support.kobotoolbox.org/fr/api.html) de KoboToolbox, qui permet aux applications externes de **demander** des données à KoboToolbox, les services web REST **envoient** automatiquement des données à une application externe lorsqu’une nouvelle soumission est reçue.

Lorsqu’une nouvelle soumission est reçue dans KoboToolbox, le service web REST configuré envoie les données de la soumission à l’URL du point de terminaison de l’application destinataire au moyen d’une **requête POST du protocole de transfert hypertexte (HTTP)**.

Les services web REST offrent les possibilités suivantes :
* **Formats JSON et XML :** choisissez entre la notation d’objets JavaScript (JSON) et le langage de balisage extensible (XML), selon le format requis par l’application destinataire.
* **Authentification :** configurez des identifiants ou des en-têtes HTTP personnalisés pour autoriser les requêtes.
* **Sélection des champs :** envoyez tous les champs de la soumission ou uniquement les champs sélectionnés.
* **Wrappers personnalisés :** adaptez la structure des données JSON envoyées à l’application destinataire.
* **Notifications d’erreur et nouvelles tentatives :** recevez des notifications en cas d’échec d’une requête. KoboToolbox relance automatiquement certains envois qui ont échoué.

<p class="note">
  <strong>Note :</strong> Les services web REST envoient des données uniquement lorsqu’une nouvelle soumission est créée. Les changements apportés aux soumissions existantes, y compris les modifications et les suppressions, ne sont pas transmis automatiquement à l’application destinataire.
</p>

## Créer un service web REST

Avant de créer un service web REST, vous devez obtenir l’**URL du point de terminaison** de l’application ou du serveur qui recevra vos soumissions KoboToolbox. Selon l’application destinataire, vous aurez peut-être aussi besoin d’identifiants d’authentification et d’informations sur le format de données requis.

Pour créer un service web REST :
1. Ouvrez votre projet KoboToolbox.
2. Accédez à **PARAMÈTRES > Services REST**.
3. Cliquez sur **Enregistrer un nouveau service**.
4. Configurez le service à l’aide des paramètres décrits ci-dessous.
5. Cliquez sur **Créer** pour enregistrer le service.

![Création d’un service web REST](/images/rest_services/new_rest.png)

### Paramètres du service

La fenêtre de configuration d’un service web REST contient plusieurs champs qui déterminent la façon dont les soumissions sont envoyées à l’application destinataire.

<!-- À vérifier dans KoboToolbox, dans la fenêtre Enregistrer un nouveau service (PARAMÈTRES > Services REST) : les libellés français de « Receive email notifications », « Type », « Security » et « Basic Authentication ». -->

| Champ | Description |
| :--- | :--- |
| Nom | Saisissez un nom descriptif pour identifier le service web REST dans votre projet KoboToolbox. Ce nom vous sert de repère et n’a aucune incidence sur les données envoyées à l’application externe. |
| URL du point de terminaison | Saisissez l’adresse web à laquelle KoboToolbox doit envoyer les nouvelles soumissions. Cette URL doit être fournie par l’application destinataire ou par l’administrateur du serveur externe. Pour protéger les données pendant leur transmission, utilisez un point de terminaison qui emploie le protocole de transfert hypertexte sécurisé (HTTPS). |
| Activé | Sélectionnez **Activé** pour activer le service web REST et permettre à KoboToolbox d’envoyer les nouvelles soumissions au point de terminaison configuré. Vous pouvez désactiver le service pour interrompre l’envoi des nouvelles soumissions sans supprimer sa configuration. |
| Recevoir des notifications par e-mail | Activez cette option pour recevoir des notifications par e-mail en cas d’échec de l’envoi d’une soumission. Ces notifications peuvent vous aider à repérer des problèmes de connexion ou des erreurs liées à l’application destinataire. |
| Type | <p>Choisissez le format d’envoi des données des soumissions :</p><ul><li><strong>JSON :</strong> les soumissions sont envoyées au format JSON, couramment utilisé par les applications web et les API.</li><li><strong>XML :</strong> les soumissions sont envoyées au format XML, que certains systèmes externes peuvent exiger.</li></ul><p>Sélectionnez le format compatible avec l’application destinataire. En cas de doute, consultez la documentation d’intégration de l’application.</p> |
| Sécurité | <p>Choisissez la méthode d’authentification requise par l’application destinataire.</p><ul><li><strong>Non autorisé :</strong> utilisez cette option si le point de terminaison n’exige pas d’authentification HTTP ou si l’authentification se fait par des en-têtes HTTP personnalisés.</li><li><strong>Authentification de base :</strong> utilisez cette option si le point de terminaison exige un nom d’utilisateur et un mot de passe.</li></ul><p>Si vous sélectionnez Authentification de base, saisissez les identifiants fournis par l’application destinataire dans les champs correspondants.</p> |
| Sélectionner les sous-ensembles des champs | <p>Limitez les champs à envoyer. Par défaut, les services web REST envoient toutes les données disponibles de la soumission à l’application destinataire. Saisissez les <a href="https://support.kobotoolbox.org/fr/glossary.html#nom-du-champ">noms des champs</a> que vous souhaitez inclure, puis appuyez sur <strong>Entrée</strong> ou <strong>Tab</strong> pour ajouter chaque champ. Pour les questions qui font partie d’un groupe, utilisez les noms complets des champs, en incluant le chemin du groupe le cas échéant.</p> |
| Entêtes HTTP personnalisés | Certaines applications externes exigent des informations supplémentaires dans les en-têtes des requêtes HTTP pour authentifier les requêtes ou identifier l’intégration. Saisissez le nom de l’en-tête requis dans le champ **Nom**, puis la valeur correspondante dans le champ **Valeur**. Si nécessaire, cliquez sur **Ajouter un entête** pour ajouter d’autres en-têtes. Suivez les instructions fournies par l’application destinataire. |
| Ajouter un wrapper personnalisé | <p>Si l’application destinataire exige que les données de la soumission soient insérées dans une structure JSON précise, utilisez cette option pour personnaliser la structure des données envoyées au format JSON.</p><p>Par exemple :</p><pre><code>{&#10;  "source": "KoboToolbox",&#10;  "submission": %SUBMISSION%&#10;}</code></pre><p>Le marqueur <code>%SUBMISSION%</code> représente les données de la soumission que KoboToolbox envoie.</p><p>Si l’application destinataire n’exige pas de structure JSON particulière, vous pouvez laisser cette option non configurée.</p> |

<p class="note">
  <strong>Note :</strong> Les services web REST n’envoient pas automatiquement les soumissions existantes lorsqu’un nouveau service est créé. Seules les soumissions reçues après l’activation du service sont envoyées via cette connexion.
</p>


## Gérer les services web REST

Une fois créé, le service web REST apparaît dans la liste des services enregistrés, sous **PARAMÈTRES > Services REST**.

Vous pouvez consulter sa configuration et gérer le service selon vos besoins.

### Activer ou désactiver un service web REST

Vous pouvez désactiver un service web REST existant pour interrompre temporairement l’envoi des nouvelles soumissions à l’application destinataire.
* Lorsque le service est réactivé, KoboToolbox reprend l’envoi des nouvelles soumissions.
* Les soumissions reçues pendant que le service était désactivé ne sont pas envoyées automatiquement à sa réactivation.

### Modifier ou supprimer un service web REST

Si l’URL du point de terminaison de l’application destinataire, les identifiants d’authentification ou les exigences relatives aux données changent, mettez à jour la configuration du service web REST.

Vous pouvez également supprimer un service web REST lorsque la connexion n’est plus nécessaire. La suppression du service met fin à l’envoi de nouvelles soumissions via cette connexion. Elle ne supprime pas les soumissions déjà envoyées à l’application destinataire.

### Gérer les échecs d’envoi

Si l’envoi d’une soumission au serveur externe échoue, KoboToolbox ne relance automatiquement la requête que si le serveur renvoie l’une des erreurs suivantes :
* HTTP 502 (Bad Gateway)
* HTTP 503 (Service Unavailable)
* HTTP 504 (Gateway Timeout)

KoboToolbox effectue jusqu’à trois nouvelles tentatives automatiques après environ 5, 10 et 20 minutes.

Pour toutes les autres erreurs, il n’y a pas de nouvelle tentative automatique. Vous devez relancer manuellement la requête qui a échoué.

Vous pouvez activer l’option **Recevoir des notifications par e-mail** dans les paramètres du service web REST pour savoir quand un envoi échoue.

Si les soumissions ne parviennent pas à l’application destinataire :
* Vérifiez l’URL du point de terminaison, les paramètres d’authentification et le format de données requis.
* Assurez-vous que le serveur externe est disponible et qu’il est configuré pour accepter les requêtes entrantes.
