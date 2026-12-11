# Conformité HIPAA
**Dernière mise à jour :** <a href="https://github.com/kobotoolbox/docs/blob/6037a628c7cecdba2521720c9204756d872641e5/source/hipaa_compliance.md" class="reference">28 juillet 2026</a>

La loi américaine sur la portabilité et la responsabilité en matière d’assurance maladie (HIPAA) fixe des exigences pour la protection de certaines informations de santé. Elle peut s’appliquer aux entités couvertes, aux associés commerciaux et à d’autres organisations qui traitent des informations de santé protégées (PHI). Ces informations peuvent concerner la santé d’une personne, les soins qui lui sont dispensés ou le paiement de ces soins.

Cet article explique les limites de l’utilisation de KoboToolbox pour les projets soumis à la loi HIPAA.

## Serveurs publics de KoboToolbox

Les serveurs publics de KoboToolbox ne sont pas conçus pour répondre aux exigences propres à la loi HIPAA. KoboToolbox intègre des fonctionnalités de sécurité telles que les [droits d’accès associés aux comptes](https://support.kobotoolbox.org/fr/managing_permissions.html), l’[authentification à deux facteurs](https://support.kobotoolbox.org/fr/two_factor_authentication.html), le [suivi d’activité](https://support.kobotoolbox.org/fr/activity_logs.html) et le [chiffrement des formulaires](https://support.kobotoolbox.org/fr/encrypting_forms.html). Ces mesures ne suffisent toutefois pas, à elles seules, à rendre les serveurs publics conformes à la loi HIPAA.

Lorsque la conformité HIPAA est requise, les organisations ne devraient pas utiliser les serveurs publics de KoboToolbox pour collecter, stocker ou traiter des informations de santé protégées.

## Déploiements privés de KoboToolbox

Les organisations qui ont besoin d’utiliser KoboToolbox pour un projet soumis à la loi HIPAA peuvent envisager d’exploiter un [déploiement privé de KoboToolbox](https://github.com/kobotoolbox/kobo-install) chez un hébergeur dont les services facilitent le respect des exigences de la loi HIPAA.

Un déploiement privé n’est pas automatiquement conforme à la loi HIPAA. Il revient à l’organisation de s’assurer que l’environnement d’hébergement, la configuration de KoboToolbox, les politiques, les procédures, les accords et les activités quotidiennes respectent toutes les exigences applicables.

Les organisations peuvent aussi devoir conclure des accords d’association commerciale avec les hébergeurs et autres prestataires de services qui créent, reçoivent, conservent ou transmettent des informations de santé protégées sous forme électronique.

Avant d’utiliser KoboToolbox pour collecter des informations de santé, consultez l’équipe de votre organisation chargée de la protection de la vie privée, de la sécurité ou des affaires juridiques pour déterminer si la loi HIPAA s’applique et quelles mesures de protection sont requises.
