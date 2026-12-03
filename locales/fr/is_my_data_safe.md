# Sécurité et protection des données dans KoboToolbox
**Dernière mise à jour :** <a href="https://github.com/kobotoolbox/docs/blob/bd5c59e14b8b74149248e9f1f910e237aefe8947/source/is_my_data_safe.md" class="reference">6 novembre 2026</a>

KoboToolbox applique des mesures de sécurité administratives, physiques, organisationnelles et techniques pour protéger les données des utilisateurs. Cet article présente les mesures de sécurité mises en place sur les serveurs KoboToolbox gérés par [Kobo, Inc.](https://www.kobo.ngo/about), l’organisation à but non lucratif à l’origine de KoboToolbox.

KoboToolbox [respecte](https://support.kobotoolbox.org/fr/gdpr.html) le Règlement général sur la protection des données (RGPD) de l’Union européenne. Les utilisateurs situés dans l’Union européenne peuvent également signer un [accord de traitement des données (DPA)](https://www.digisigner.com/online/showTemplate?linkId=495db186-9c9e-4627-99f7-a943282eeab5).

## Confidentialité des données

KoboToolbox utilise plusieurs mesures de sécurité pour empêcher les accès non autorisés aux données des utilisateurs.

### Contrôle des accès physiques

Les serveurs KoboToolbox sont hébergés par Amazon Web Services (AWS), qui met en œuvre des mesures de sécurité physique pour protéger ses centres de données. Ces mesures comprennent la vidéosurveillance et le contrôle de l’accès aux locaux qui abritent les serveurs. L’accès à ces locaux est réservé au personnel autorisé.

<p class="note">
Pour en savoir plus, consultez la page <a href="https://aws.amazon.com/compliance/data-center/controls/">Contrôles des centres de données AWS</a>.
</p>


### Sécurité des comptes et chiffrement des données

KoboToolbox protège les comptes et les données des utilisateurs à l’aide des mesures suivantes :

* **Protection par mot de passe :** Tous les comptes KoboToolbox sont protégés par un mot de passe. Les utilisateurs reçoivent des indications sur la robustesse de leur mot de passe pour les aider à créer des mots de passe sûrs.
* **Authentification à deux facteurs (2FA) :** Tous les utilisateurs de KoboToolbox peuvent [activer l’authentification à deux facteurs](https://support.kobotoolbox.org/fr/two_factor_authentication.html) pour renforcer la sécurité de leur compte.
* **Stockage sécurisé des mots de passe :** Les mots de passe sont stockés sous forme d’empreintes chiffrées à l’aide du système de hachage de Django. Ce système utilise la fonction de dérivation de clé à partir d’un mot de passe, version 2 (PBKDF2), avec l’algorithme de hachage sécurisé à 256 bits (SHA-256). Les mots de passe ne sont jamais stockés en clair sur le serveur.
* **Chiffrement au repos :** Tout le contenu des bases de données est chiffré au repos, au niveau des disques.
* **Chiffrement en transit :** Les données transmises aux serveurs KoboToolbox sont chiffrées pour les protéger pendant leur transfert.
* **Chiffrement avancé des données :** Les utilisateurs peuvent [activer le chiffrement au niveau du projet](https://support.kobotoolbox.org/fr/encrypting_forms.html) pour chiffrer les soumissions de formulaires avant qu’elles n’atteignent le serveur. Les données chiffrées ne peuvent être déchiffrées que localement, à l’aide de la clé privée correspondante.

### Contrôle des accès internes

L’accès aux serveurs KoboToolbox est réservé aux administrateurs système autorisés. Ils y accèdent pour mettre à jour les logiciels et assurer la maintenance des serveurs.

D’autres mesures de sécurité sont en place :
* **Authentification :** Pour accéder aux serveurs, les administrateurs système doivent utiliser le protocole d’accès sécurisé à distance (SSH) avec une authentification par clé publique. Ils doivent utiliser l’authentification à deux facteurs pour accéder aux consoles de gestion AWS.
* **Suivi des accès :** AWS enregistre les actions effectuées dans sa console de gestion. Kobo enregistre également les accès SSH, qui peuvent être associés aux utilisateurs autorisés grâce à leurs clés SSH.
* **Restrictions réseau :** Les pare-feu limitent les connexions SSH aux adresses du protocole Internet (IP) qui figurent sur une liste restreinte d’adresses autorisées. Cela contribue à prévenir les accès non autorisés et les attaques par force brute.


### Protection des données dès la conception et par défaut

KoboToolbox intègre des mesures de protection des données dans la conception de sa plateforme et dans ses paramètres par défaut :

* La création d’un compte KoboToolbox ne nécessite que peu d’informations personnelles.
* Le personnel de Kobo doit respecter les politiques de confidentialité de l’organisation.
* Kobo n’accède pas aux données traitées pour le compte des utilisateurs.
* Les utilisateurs peuvent activer le chiffrement avancé pour protéger les soumissions avant qu’elles n’atteignent les serveurs KoboToolbox.
* Pour faciliter la pseudonymisation des données collectées, les utilisateurs peuvent en supprimer en bloc les informations qui permettent d’identifier des personnes.

## Intégrité des données

KoboToolbox met en place des mesures pour protéger les données pendant leur transmission et contrôler qui peut les soumettre.

### Contrôle des transferts de données

Les données transmises entre les utilisateurs et les serveurs KoboToolbox sont chiffrées pour les protéger pendant leur transfert.

### Contrôle de la saisie des données

Les propriétaires de projets peuvent utiliser les paramètres de droits d’accès de KoboToolbox pour définir qui est autorisé à soumettre des données.

Pour la plupart des requêtes effectuées via le protocole de transfert hypertexte (HTTP), les journaux d’accès aux serveurs consignent également le nom d’utilisateur de la personne authentifiée. Cela facilite le suivi de l’activité des utilisateurs.

## Disponibilité et résilience des données

Pour maintenir la disponibilité du service et faciliter son rétablissement en cas de panne du système, KoboToolbox s’appuie sur des sauvegardes, des mesures de surveillance et des mesures liées à son infrastructure.

### Sauvegarde et restauration des données

* Kobo sauvegarde chaque jour toutes les bases de données sur un site distinct et distant.
* En cas de panne critique, Kobo s’efforce de restaurer les données des utilisateurs aussi rapidement que possible à partir de la sauvegarde la plus récente.
* KoboToolbox propose la restauration à un instant donné (PITR), qui permet de rétablir les données dans l’état où elles se trouvaient à un moment précis. Pendant la restauration, la plateforme peut continuer à recevoir des soumissions, mais avec une capacité réduite.

### Infrastructure et disponibilité des serveurs

* **Protection du réseau :** Les pare-feu limitent les connexions externes. Le trafic public, qu’il utilise le protocole HTTP ou sa version sécurisée (HTTPS), est acheminé par des répartiteurs de charge AWS plutôt que directement vers les serveurs KoboToolbox.
* **Infrastructure redondante :** KoboToolbox utilise plusieurs instances de serveur qui fonctionnent simultanément. Des instances supplémentaires peuvent être ajoutées pour réduire l’impact des pannes localisées.
* **Surveillance du système :** Les alertes automatiques, les signalements des utilisateurs et la surveillance assurée par le personnel aident à détecter et à traiter les problèmes techniques.
* **Réponse aux incidents :** Les administrateurs système sont disponibles pour intervenir en cas de panne critique. Kobo tient également à jour des plans d’urgence qui prévoient de mobiliser du personnel dans plusieurs zones géographiques pour faciliter le rétablissement du service.

### Prévention des interruptions de service
En cas de sollicitations excessives des serveurs KoboToolbox ou de tout autre usage abusif du service, Kobo peut restreindre ou suspendre les comptes concernés afin de maintenir la disponibilité de la plateforme.

<p class="note">
Pour en savoir plus sur les pratiques de KoboToolbox en matière de sécurité et de protection des données, consultez le <a href="https://trust.kobotoolbox.org">Centre de confiance de KoboToolbox</a>.
</p>
