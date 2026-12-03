# Stockage des données
**Dernière mise à jour :** <a href="https://github.com/kobotoolbox/docs/blob/aacde96a15dff70f00803595f47423d05c8a5e32/source/data_storage.md" class="reference">6 novembre 2026</a>

KoboToolbox stocke les données de projet de manière sécurisée à l’aide d’Amazon Web Services (AWS). Le lieu de stockage de vos données dépend du serveur que vous avez choisi lors de la [création de votre compte](https://support.kobotoolbox.org/fr/creating_account.html#choisir-le-bon-serveur) :

| Serveur KoboToolbox                  | Lieu de stockage des données |
| ------------------------------------ | ----------------------------- |
| Serveur KoboToolbox mondial          | États-Unis                    |
| Serveur KoboToolbox Union européenne | Irlande et Allemagne          |

Les deux serveurs donnent accès aux mêmes fonctionnalités de KoboToolbox. Toutefois, les projets et les données ne peuvent être ni transférés ni partagés entre le serveur KoboToolbox mondial et le serveur KoboToolbox Union européenne. Pour collaborer sur un projet, les utilisateurs doivent disposer d’un compte sur le même serveur.

<p class="note">
Pour en savoir plus sur les pratiques de KoboToolbox en matière de sécurité et de protection des données, consultez le <a href="https://trust.kobotoolbox.org">Centre de confiance de KoboToolbox</a>.
</p>

## Données stockées

KoboToolbox stocke deux grandes catégories de données de projet :
* **Les données des formulaires et des soumissions,** comme les questions et les réponses, sont stockées dans une base de données AWS.
* **Les fichiers et médias envoyés par les répondants,** comme les images, les enregistrements audio, les vidéos et les documents, sont stockés dans Amazon Simple Storage Service (Amazon S3).

Les données de votre projet restent stockées dans KoboToolbox tant que vous ne les supprimez pas. Les soumissions sont **définitivement effacées** dès leur suppression. En revanche, les projets, comptes et pièces jointes supprimés sont conservés jusqu’à 30 jours avant d’être effacés définitivement.

<p class="note">
  <strong>Note :</strong> Selon les conditions d’utilisation de KoboToolbox, un compte est considéré comme inactif si aucune activité n’a été enregistrée pendant deux années consécutives. En vertu de la <a href="https://www.kobotoolbox.org/legal/inactive-accounts/">politique relative aux comptes inactifs</a>, Kobo se réserve le droit de supprimer les comptes inactifs ainsi que tous les projets et toutes les données qui y sont associés.
</p>

## Limites de stockage de fichiers

Votre limite de stockage de fichiers dépend de votre [plan KoboToolbox](https://www.kobotoolbox.org/pricing/) :

| Plan              | Stockage de fichiers |
| ----------------- | -------------------- |
| plan Community    | 1 Go                 |
| plan Professional | Illimité             |
| plan Teams        | Illimité             |
| plan Enterprise   | Illimité             |

Seuls les **fichiers et médias envoyés par les répondants** sont pris en compte dans la limite de stockage de fichiers de votre plan. Les fichiers et médias joints à un formulaire lors de sa conception ne comptent pas dans cette limite.

Vous pouvez consulter l’espace de stockage de fichiers actuellement utilisé et les limites de votre plan sur la page **Utilisation** des [paramètres de votre compte](https://support.kobotoolbox.org/fr/account_settings.html#utilisation).

<p class="note">
  <strong>Note :</strong> Si votre compte dépasse sa <a href="https://support.kobotoolbox.org/fr/account_usage_limits.html">limite de stockage de fichiers</a> pendant plus de 90 jours, KoboToolbox commencera à supprimer les fichiers média joints, les plus anciens en premier. Les données des soumissions ne seront jamais supprimées.
</p>

Pour gérer votre utilisation de l’espace de stockage, vous pouvez :
* [Analyser](https://support.kobotoolbox.org/fr/qualitative_analysis.html), [télécharger](https://support.kobotoolbox.org/fr/managing_media_responses.html#telecharger-les-fichiers-multimedias) et [supprimer](https://support.kobotoolbox.org/fr/managing_media_responses.html#supprimer-les-fichiers-multimedias) les fichiers média dont vous n’avez plus besoin.
* Acheter de [l’espace de stockage supplémentaire pour vos fichiers](https://support.kobotoolbox.org/fr/account_settings.html#modules-supplementaires) sur la page **Modules supplémentaires** des paramètres de votre compte.
* Passer à un [plan KoboToolbox payant](https://www.kobotoolbox.org/pricing/).

<p class="note">
  Pour en savoir plus sur le suivi et la gestion de l’espace de stockage de vos fichiers dans KoboToolbox, consultez l’article <a href="https://support.kobotoolbox.org/fr/account_usage_limits.html">Gestion des limites d'utilisation du compte</a>.
</p>

## Serveurs privés

Pour les organisations qui ont des exigences poussées quant au lieu d’hébergement des données ou à l’infrastructure, KoboToolbox propose également des [déploiements sur serveur privé](https://www.kobotoolbox.org/enterprise/). Vous pouvez ainsi choisir où vos données sont stockées et gérées.

Les serveurs privés de KoboToolbox offrent les mêmes fonctionnalités de base, tout en donnant aux organisations un contrôle total sur le lieu d’hébergement, les exigences de conformité et la gestion de l’infrastructure. Les données peuvent être hébergées dans **28 pays où KoboToolbox propose ce service** ou sur votre propre infrastructure, **partout dans le monde.**
