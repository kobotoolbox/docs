# Transcrire des réponses audio
**Dernière mise à jour :** <a href="https://github.com/kobotoolbox/docs/blob/62ece73ff361da672b4c566c0c95ecd3ab2dfcfc/source/transcription.md" class="reference">24 novembre 2026</a>

<iframe src="https://www.youtube.com/embed/LSIPdToOJnM?si=wTmKz8Q8sRnxHIuU&cc_lang_pref=fr&hl=fr" style="width: 100%; aspect-ratio: 16 / 9; height: auto; border: 0;" title="Lecteur vidéo YouTube" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

Les outils de traitement automatique du langage naturel de KoboToolbox comprennent la transcription automatique, qui repose sur la reconnaissance automatique de la parole (ASR). Cette fonctionnalité permet de convertir les réponses audio en texte pour les relire, les [traduire](https://support.kobotoolbox.org/fr/translation.html) et les [analyser](https://support.kobotoolbox.org/fr/qualitative_analysis.html).

Vous pouvez transcrire des réponses audio individuellement ou traiter plusieurs soumissions en masse depuis le tableau de données. Cet article explique comment transcrire des réponses audio manuellement ou automatiquement, relire les transcriptions obtenues et gérer votre quota de transcription.

<p class="note">
<strong>Note :</strong> la transcription automatique n’est pas disponible dans <a href="https://docs.google.com/spreadsheets/d/1_QDcORZd9qXgfq1OBb61U6ondYfjwmHXOv4XZPjxVVw/edit?usp=sharing">toutes les langues</a>. Si cette option n’est pas disponible dans la langue de l’enregistrement, vous pouvez transcrire la réponse audio manuellement.
</p>

## Collecter des réponses audio

Avant de transcrire des réponses audio, vous devez collecter des données audio dans votre projet.

1. Ajoutez une question de type **Audio** à votre formulaire ou activez l’[enregistrement audio d’arrière-plan](https://support.kobotoolbox.org/fr/recording-interviews.html#enregistrer-des-entretiens-avec-des-enregistrements-audio-d-arriere-plan).
2. Déployez le formulaire.
3. Collectez des soumissions contenant des enregistrements audio.

<p class="note">
<strong>Note :</strong> pour certaines des langues disponibles, la transcription automatique peut ne pas fonctionner avec des fichiers audio de plus de 50 minutes. Pour les entretiens longs, envisagez d’utiliser plusieurs questions de type Audio plutôt qu’un seul enregistrement audio d’arrière-plan.
</p>

## Transcrire des fichiers audio individuellement

Pour transcrire une seule réponse audio :

1. Ouvrez votre projet et accédez à **DONNÉES > Tableau**.
2. Cliquez sur le bouton <i class="ti-outline ti-pencil-star"></i> **Ouvrir** à côté de la réponse audio que vous souhaitez transcrire.
![Ouvrir des fichiers audio](images/transcription/open.png)
3. Dans l’onglet **Transcription**, cliquez sur **commencer**.
    - Sélectionnez la langue d’origine de l’enregistrement audio.
    - Pour générer automatiquement la transcription, sélectionnez l’option **automatique** si elle est disponible. Pour transcrire vous-même l’enregistrement, sélectionnez l’option **manuelle**.
    - Si vous utilisez la transcription automatique, sélectionnez la variante régionale disponible qui correspond le mieux à l’enregistrement, puis cliquez sur **créer la transcription**.
4. Une fois la transcription terminée, relisez-la et apportez les modifications nécessaires.
    - Vous pouvez écouter l’enregistrement audio en haut à droite pour vérifier l’exactitude de la transcription.
5. Cliquez sur **Sauvegarder**.
6. Lorsque vous avez terminé, cliquez sur **TERMINÉ**, utilisez les flèches pour passer à une autre soumission ou accédez à l’onglet **Traductions**.

![Transcrire une réponse audio](images/transcription/Transcription.png)

Lorsque vous revenez au tableau de données, la transcription apparaît dans une nouvelle colonne. Vous pouvez la [télécharger](https://support.kobotoolbox.org/fr/export_download.html) avec les données de votre enquête. Une fois la transcription terminée, vous pouvez la [traduire](https://support.kobotoolbox.org/fr/translation.html) dans une ou plusieurs langues, l’[analyser](https://support.kobotoolbox.org/fr/qualitative_analysis.html) ou faire les deux.

<p class="note">
<strong>Note :</strong> vous devez sauvegarder les transcriptions générées automatiquement pour éviter toute perte de données. Si vous quittez la page sans sauvegarder, vous risquez de perdre la transcription.
</p>

## Transcrire des fichiers audio en masse

Vous pouvez transcrire automatiquement les enregistrements audio de plusieurs soumissions à la fois.

Pour transcrire des réponses audio en masse :
1. Ouvrez votre projet et accédez à **DONNÉES > Tableau**.
2. Sélectionnez les soumissions à transcrire à l’aide des cases à cocher à gauche.
3. Dans l’en-tête de la colonne contenant les enregistrements audio, cliquez sur la flèche.
4. Cliquez sur **Transcrire les fichiers audio sélectionnés**.
5. Sélectionnez la langue et la région.
6. Cliquez sur **Démarrer la transcription**.

![Transcrire en masse les fichiers sélectionnés](images/transcription/Bulk_transcribe_files.png)

La transcription en masse s’effectue en arrière-plan. Vous pouvez donc continuer à travailler ailleurs dans KoboToolbox pendant le traitement. Une fois terminées, les transcriptions sont ajoutées à une nouvelle colonne du tableau de données et marquées comme prêtes à être relues.

Si la durée totale des enregistrements à transcrire dépasse votre [quota de transcription restant](#limites-dutilisation-de-la-transcription-automatique), vous devrez peut-être sélectionner moins de lignes avant de lancer la transcription en masse.

## Relire et approuver les transcriptions

Avant d’utiliser les transcriptions générées automatiquement pour l’analyse ou la traduction, relisez-les toujours pour vérifier qu’elles sont fidèles aux enregistrements audio.

Pour relire et approuver une seule transcription issue d’un traitement en masse :
1. Cliquez sur **Relire**.
2. Effectuez les modifications nécessaires.
3. Sauvegardez la transcription et passez à la soumission suivante.

Pour approuver plusieurs transcriptions à la fois :
1. Sélectionnez les soumissions concernées à l’aide des cases à cocher à gauche.
2. Dans l’en-tête de la colonne des transcriptions, cliquez sur la flèche.
3. Cliquez sur **Approuver toutes les transcriptions sélectionnées**.

![Transcrire plusieurs réponses à la fois](images/transcription/Bulk_approve_transcripts.png)

## Langues disponibles pour la transcription

Dans KoboToolbox, la reconnaissance automatique de la parole (ASR) est disponible pour certaines langues et variantes régionales. Cette fonctionnalité est fournie par Google Cloud Compute, qui propose actuellement la transcription automatique dans 112 langues (avec 142 variantes régionales).

<p class="note">
<strong>Note :</strong> les fichiers audio ne sont envoyés au service de transcription externe que le temps nécessaire à leur traitement. Ils ne sont ni conservés par le service après le traitement ni utilisés pour améliorer ce service.
</p>

Pour la transcription manuelle, vous pouvez choisir parmi environ 7 000 langues vivantes répertoriées dans la liste ISO 639-3, tenue à jour par SIL International.

<p class="note">
<strong>Note :</strong> même lorsque vous transcrivez une réponse audio manuellement, vous devez sélectionner la bonne langue. Sinon, les traductions automatiques effectuées par la suite risquent d’être inexactes.
</p>

Si vous ne trouvez pas une langue dans la liste, essayez de rechercher une autre orthographe ou un autre nom. Les noms des langues sont indiqués en anglais. Certaines langues peuvent aussi figurer sous un autre nom.

<p class="note">
  Pour obtenir la liste complète des langues disponibles pour la transcription automatique, consultez le document <a href="https://docs.google.com/spreadsheets/d/1_QDcORZd9qXgfq1OBb61U6ondYfjwmHXOv4XZPjxVVw/edit?usp=sharing">Langues disponibles pour la transcription et la traduction automatiques</a>.
</p>

## Limites d’utilisation de la transcription automatique

Les utilisateurs du plan Community peuvent utiliser jusqu’à **10 minutes de transcription automatique** par mois. La transcription automatique est comptabilisée dans ce quota, que les fichiers audio soient **traités individuellement ou en masse**.

Si vous avez besoin de plus de temps de transcription automatique, vous pouvez [passer à une offre supérieure](https://www.kobotoolbox.org/pricing/) qui offre un quota plus élevé ou acheter un pack de traitement automatique du langage naturel (NLP) en [supplément](https://support.kobotoolbox.org/fr/account_settings.html#modules-supplementaires). Vous pouvez aussi continuer à transcrire manuellement des réponses audio sans limite d’utilisation.

## Résolution de problèmes

<details>
    <summary><strong>Les fichiers audio longs ne sont pas transcrits</strong></summary>
    Pour certaines des langues disponibles, la transcription automatique peut ne pas fonctionner avec des fichiers audio de plus de 50 minutes.<br><br>
Pour les entretiens longs, envisagez d’utiliser plusieurs questions de type Audio plutôt qu’un seul enregistrement audio d’arrière-plan. Les enregistrements plus courts peuvent aussi être plus faciles à importer, à gérer et à vérifier.<br><br>
Si vous disposez déjà d’un long enregistrement, vous pouvez télécharger le fichier audio, le diviser en fichiers plus courts, puis importer ces fichiers dans KoboToolbox pour les transcrire.
</details>
