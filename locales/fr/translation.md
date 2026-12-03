# Traduire les réponses aux questions ouvertes
**Dernière mise à jour :** <a href="https://github.com/kobotoolbox/docs/blob/d78ac63e3e14551fec139b2425b3d48ebae52b1a/source/translation.md" class="reference">24 novembre 2026</a>

<iframe src="https://www.youtube.com/embed/Tjr6xHsoOlg?si=qvDHOuFpJXliBKu-&cc_lang_pref=fr&hl=fr" style="width: 100%; aspect-ratio: 16 / 9; height: auto; border: 0;" title="Lecteur vidéo YouTube" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

Les outils de traitement automatique du langage naturel (TALN) de KoboToolbox comprennent une fonctionnalité de traduction automatique (TA). Elle permet de traduire dans d’autres langues des transcriptions audio terminées et des réponses à des questions de type Texte en vue de leur relecture et de leur analyse.

Vous pouvez traduire individuellement des **transcriptions audio ou des réponses textuelles**, ou traiter plusieurs soumissions en masse depuis le tableau de données. Cet article explique comment traduire du texte manuellement ou automatiquement, relire les traductions obtenues et gérer votre quota de traduction.

<p class="note">
<strong>Note :</strong> la traduction automatique n’est pas disponible dans <a href="https://support.kobotoolbox.org/fr/translation.html#langues-disponibles-pour-la-traduction">toutes les langues</a>. Pour les autres langues, vous pouvez ajouter des traductions manuellement.
</p>

## Traduire une transcription ou une réponse textuelle

Pour traduire des réponses à des questions ouvertes, votre projet doit contenir au moins l’un des éléments suivants :
- des réponses audio dont les [transcriptions](https://support.kobotoolbox.org/fr/transcription.html) sont terminées ;
- des réponses écrites recueillies à l’aide d’une **question de type Texte**.

Pour traduire une réponse à une question ouverte :
1. Ouvrez votre projet et accédez à **DONNÉES > Tableau**.
2. Cliquez sur <i class="ti-outline ti-pencil-star"></i> **Ouvrir** à côté de la réponse audio ou textuelle que vous souhaitez traduire.
   ![Onglet Traductions](images/translation/open.png)
3. Accédez à l’onglet **Traductions** et cliquez sur **commencer**.
    - Pour les questions de type Texte, sélectionnez la langue d’origine de la réponse.
    - Sélectionnez la langue dans laquelle vous souhaitez traduire la réponse.
    - Si l’option **automatique** est disponible, sélectionnez-la pour générer la traduction. Sélectionnez l’option **manuelle** pour traduire vous-même la transcription.
    - Si vous utilisez la traduction automatique, cliquez sur **créer la traduction**.
4. Relisez la traduction obtenue et apportez les modifications nécessaires.
    - Au besoin, vérifiez la traduction à l’aide de la transcription originale et de l’enregistrement audio.
5. Cliquez sur **Sauvegarder**.
6. Lorsque vous avez terminé, cliquez sur <i class="ti-outline ti-plust"></i> **nouvelle traduction** pour ajouter une autre traduction, utilisez les flèches pour passer à une autre soumission ou cliquez sur **TERMINÉ** pour revenir au tableau de données.

Lorsque vous revenez au tableau de données, la traduction apparaît dans une nouvelle colonne. Vous pouvez la [télécharger](https://support.kobotoolbox.org/fr/export_download.html) avec les données de votre enquête. Vous pouvez ajouter plusieurs traductions à une même transcription.


<p class="note">
<strong>Note :</strong> les traductions générées automatiquement doivent être sauvegardées pour éviter toute perte de données. Si vous quittez la page sans sauvegarder, vous risquez de perdre la traduction.
</p>

## Traduire des réponses en masse

Vous pouvez traduire automatiquement plusieurs transcriptions audio à la fois depuis le tableau de données.

<p class="note">
<strong>Note :</strong> la traduction en masse n’est pas encore disponible pour les réponses textuelles. Cette fonctionnalité sera disponible dans une prochaine mise à jour.
</p>

Pour traduire des transcriptions audio en masse :
1. Ouvrez votre projet et accédez à **DONNÉES > Tableau**.
2. Sélectionnez les soumissions à traduire à l’aide des cases à cocher à gauche.
3. Dans la colonne contenant les transcriptions, cliquez sur la flèche dans l’en-tête de la colonne.
4. Sélectionnez **Traduire les transcriptions sélectionnées**.
5. Recherchez et sélectionnez la langue cible.
6. Cliquez sur **Créer la traduction**.

![Sélection de l’option « Traduire les transcriptions sélectionnées »](images/translation/bulk.png)

La traduction en masse s’effectue en arrière-plan. Vous pouvez donc continuer à travailler ailleurs dans KoboToolbox pendant le traitement. Une fois terminées, les traductions sont ajoutées à une nouvelle colonne du tableau de données et signalées comme prêtes à être relues.

Si les réponses sélectionnées dépassent votre [quota de traduction restant](https://support.kobotoolbox.org/fr/translation.html#limites-dutilisation-de-la-traduction-automatique), vous devrez peut-être sélectionner moins de lignes avant de lancer la traduction en masse.

## Relire et approuver les traductions

Relisez toujours les traductions générées automatiquement avant de les utiliser pour l’analyse.

Pour relire et approuver une traduction issue d’un traitement en masse :
1. Cliquez sur **Relire**.
2. Apportez les modifications nécessaires.
3. Sauvegardez la traduction et passez à la soumission suivante.

Pour approuver plusieurs traductions à la fois :
1. Sélectionnez les soumissions concernées à l’aide des cases à cocher à gauche.
2. Dans la colonne de traduction, cliquez sur la flèche dans l’en-tête de la colonne.
3. Cliquez sur **Approuver toutes les traductions sélectionnées**.

![Approuver les transcriptions sélectionnées](images/translation/approve_translation.png)

## Langues disponibles pour la traduction

La traduction automatique est disponible dans KoboToolbox pour certaines langues. Cette fonctionnalité est fournie par Google Cloud Compute, qui propose actuellement ce service dans 129 langues.


<p class="note">
<strong>Note :</strong> le texte n’est envoyé au service de traduction externe que le temps nécessaire à son traitement. Il n’est pas conservé par le service après le traitement ni utilisé pour améliorer ce service.
</p>

Pour la traduction manuelle, vous pouvez choisir parmi environ 7 000 langues vivantes, d’après la liste ISO 639-3 tenue à jour par SIL International.

Lorsque vous traduisez une transcription audio, vérifiez que la langue d’origine a bien été sélectionnée lors de la transcription. Si la langue de la transcription ne correspond pas à la langue sélectionnée, les traductions automatiques risquent d’être inexactes.

Si vous ne trouvez pas une langue dans la liste, essayez une autre orthographe ou un autre nom. Les noms des langues sont indiqués en anglais. Certaines langues peuvent aussi figurer sous un autre nom.

<p class="note">Pour obtenir la liste complète des langues disponibles pour la traduction automatique, consultez <a href="https://docs.google.com/spreadsheets/d/1_QDcORZd9qXgfq1OBb61U6ondYfjwmHXOv4XZPjxVVw/edit?usp=sharing">Langues disponibles pour la transcription et la traduction automatiques</a>.
</p>

## Limites d’utilisation de la traduction automatique

Avec la traduction automatique, les utilisateurs du plan Community peuvent **traduire jusqu’à 6 000 caractères** par mois. Les traductions automatiques sont comptabilisées dans cette limite, que les réponses soient **traitées individuellement ou en masse**.

Si vous avez besoin de traduire automatiquement plus de texte, vous pouvez [passer à une offre supérieure](https://www.kobotoolbox.org/pricing/) offrant un quota plus élevé ou acheter le Pack NLP (traitement automatique du langage naturel) en [supplément](https://support.kobotoolbox.org/fr/account_settings.html#modules-supplementaires). Vous pouvez aussi continuer à traduire les réponses manuellement, sans limite d’utilisation.


## Résolution de problèmes

<details>
    <summary><strong>La traduction ne se charge pas</strong></summary>
    Il arrive qu’une traduction supplémentaire reste bloquée sur l’écran de chargement après le traitement. Actualisez la page : la traduction terminée devrait s’afficher.
</details>
