# Analyser des données qualitatives
**Dernière mise à jour :** <a href="https://github.com/kobotoolbox/docs/blob/62ece73ff361da672b4c566c0c95ecd3ab2dfcfc/source/qualitative_analysis.md" class="reference">24 novembre 2026</a>

<iframe src="https://www.youtube.com/embed/Ud65hNS_cuo?si=aFfCfExpyn3MZVAs&cc_lang_pref=fr&hl=fr" style="width: 100%; aspect-ratio: 16 / 9; height: auto; border: 0;" title="Lecteur vidéo YouTube" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

L’analyse qualitative permet de transformer des réponses à des questions ouvertes en résultats clairs et exploitables. Elle est particulièrement utile dans le cadre de la recherche et des interventions d’urgence, où l’on risque de manquer des éléments de contexte importants si l’on se limite aux données quantitatives.

Avec KoboToolbox, vous pouvez analyser les réponses aux questions ouvertes de type **audio ou texte** directement dans l’interface utilisateur. Grâce aux questions d’analyse qualitative, vous pouvez résumer, catégoriser et décrire chaque réponse, puis enregistrer ces résultats dans de nouvelles colonnes de votre base de données. Vous pouvez **analyser les données manuellement** ou **utiliser l’intelligence artificielle (IA)**.

Cet article explique comment créer des questions d’analyse, analyser les réponses manuellement ou avec l’IA, examiner et vérifier les résultats, personnaliser les paramètres d’affichage et passer d’une réponse à l’autre pendant l’analyse.

## Prérequis pour l’analyse qualitative

Avant d’utiliser les fonctionnalités d’analyse qualitative, assurez-vous que les conditions suivantes sont remplies :
- Votre formulaire doit comporter au moins une [question de type Audio](https://support.kobotoolbox.org/fr/photo_audio_video_file.html) ou une [question de type Texte](https://support.kobotoolbox.org/fr/text_questions.html), ou l’[enregistrement audio d’arrière-plan](https://support.kobotoolbox.org/fr/recording-interviews.html#enregistrer-des-entretiens-avec-des-enregistrements-audio-d-arriere-plan) doit y être activé.
- Votre projet doit inclure au moins une soumission contenant des fichiers audio ou des réponses textuelles.
- Pour l’**analyse automatisée**, les fichiers audio doivent d’abord être [transcrits](https://support.kobotoolbox.org/fr/transcription.html), car l’analyse est générée à partir de leur transcription originale.
    - Pour l’**analyse manuelle**, il est recommandé, mais non obligatoire, de transcrire vos fichiers audio avant de commencer.

## Créer des questions d’analyse

Pour créer des questions d’analyse qualitative, ouvrez l’interface d’analyse de votre projet :

1. Ouvrez votre projet et accédez à **DONNÉES > Tableau**.
2. Cliquez sur <i class="ti-outline ti-pencil-star"></i> **Ouvrir** dans la cellule de la réponse audio ou textuelle que vous souhaitez analyser.
3. Ouvrez l’onglet **Analyse**.

![Ouvrir un fichier audio](images/qualitative_analysis/open.png)

Dans l’onglet **Analyse**, vous pouvez ajouter des questions d’analyse pour obtenir des résultats à partir de chaque réponse audio :

1. Cliquez sur **Ajouter une question**.
2. Sélectionnez le [type de question](#types-de-questions-danalyse) d’analyse que vous souhaitez utiliser (par exemple, **Texte** ou **Choix unique**).
3. Saisissez un libellé pour la question d’analyse (par exemple, « Résumer la réponse » ou « Sélectionner les thèmes mentionnés dans la réponse »).  
    - Ce libellé devient le nom de la colonne dans votre base de données.
4. Ajoutez des choix de réponse si nécessaire.

![Ajouter une question](images/qualitative_analysis/add_question.png)

Chaque question d’analyse que vous créez apparaîtra dans l’onglet **Analyse** pour les autres réponses à la même question audio.

<p class="note">
<strong>Note :</strong>
Vous pouvez également <a href="#ajouter-des-indices-aux-questions-danalyse">ajouter des indices</a> aux questions d’analyse ou aux choix de réponse, par exemple pour y inclure des informations tirées d’un guide de codage ou des consignes destinées aux personnes chargées du codage.
</p>

### Types de questions d’analyse

Les types de questions suivants sont disponibles pour l’analyse :

| Type de question | Description |
|:----|:----|
| <i class="k-icon-tag"></i> Tags | Ajoutez des mots-clés ou des thèmes pour décrire la réponse audio. |
| <i class="k-icon-qt-text"></i> Texte | Ajoutez une réponse en texte libre, par exemple un résumé, des notes ou une impression générale. |
| <i class="k-icon-qt-number "></i> Chiffre | Saisissez un nombre, par exemple le nombre de fois qu’un thème est mentionné. |
| <i class="k-icon-qt-select-one"></i> Choix unique | Sélectionnez une option dans une liste, par exemple le thème principal ou le niveau de satisfaction perçu. |
| <i class="k-icon-qt-select-many"></i> Choix multiple | Sélectionnez une ou plusieurs options dans une liste, par exemple les thèmes ou les obstacles mentionnés dans la réponse. |
| <i class="k-icon-qt-note"></i> Note | Ajoutez des instructions ou des intitulés de section pour organiser l’espace de travail d’analyse. |

Chaque champ que vous ajoutez devient une nouvelle colonne dans votre base de données lorsque vous téléchargez vos données, à l’exception des champs **Note**.

<p class="note">
<strong>Note :</strong>
   L’analyse automatisée n’est pas disponible pour les questions d’analyse de type <strong>Tags</strong>. Vous ne pouvez générer des tags que manuellement.
</p>

### Ajouter des indices aux questions d’analyse

Les indices peuvent contribuer à rendre votre analyse plus cohérente, que les réponses soient examinées par des personnes chargées du codage ou générées à l’aide de l’IA. Lorsque vous créez des questions d’analyse, utilisez les indices pour expliquer comment répondre à chaque question.

Vous pouvez ajouter des indices aussi bien aux questions d’analyse qu’aux choix de réponse.

Par exemple, vous pouvez y inclure :

- Un guide ou un cadre de codage complet
- Des définitions pour les tags, les catégories ou les thèmes
- Des exemples d’application de chaque choix de réponse
- Des instructions pour traiter les réponses peu claires ou incomplètes
- Toute consigne que vous donneriez habituellement à une personne chargée du codage
- Des consignes formulées comme des demandes adressées à l’IA pour générer l’analyse

![Ajouter des indices](images/qualitative_analysis/hints.png)

Les indices peuvent être **particulièrement utiles lorsque vous utilisez l’IA**, car ils lui donnent davantage de contexte pour interpréter la réponse audio et structurer l’analyse.

Le nombre de mots par indice n’est pas limité. Vous pouvez donc inclure des instructions détaillées si nécessaire. Nous vous recommandons de rédiger des indices clairs et précis pour que les membres de l’équipe et les outils d’IA puissent les suivre facilement.

<p class="note">
<strong>Note :</strong>
    Si vos indices sont très longs, par exemple s’ils contiennent des instructions détaillées pour les réponses générées par l’IA, vous pouvez désactiver le bouton <strong>Afficher les indices</strong> en haut de la fenêtre <strong>Analyse</strong> pour les masquer.
</p>

## Analyser vos données

Une fois les questions d’analyse créées, vous pouvez commencer à analyser les réponses manuellement ou utiliser l’IA pour générer une réponse :

- **Pour l’analyse manuelle :** saisissez manuellement une réponse pour chaque question d’analyse.
- **Pour l’analyse automatisée :** cliquez sur <i class="k-icon-sparkles"></i> **Générer avec l'IA** sous chaque question d’analyse.

Après avoir généré des réponses à l’aide de l’IA, vous pouvez les examiner et les modifier si nécessaire.

![Générer une analyse avec l’IA](images/qualitative_analysis/generate.png)

<p class="note">
<strong>Note :</strong>
Une réponse générée par l’IA est accompagnée de la mention <i class="k-icon-sparkles"></i> <strong>Généré par l'IA</strong> sous la question.
</p>

### Examiner et vérifier les réponses

Que l’analyse soit manuelle ou générée par l’IA, vous pouvez examiner chaque réponse et la marquer comme vérifiée. Cela peut faciliter le contrôle qualité, que vous vérifiiez le codage au sein d’une équipe ou que vous confirmiez l’exactitude d’une réponse générée par l’IA.

Pour vérifier une réponse, cochez la case **Vérifié** située en dessous. Si vous laissez la case décochée, le résultat de l’analyse sera tout de même enregistré, mais votre équipe pourra voir qu’il n’a pas encore été examiné.

![Vérifier l’analyse](images/qualitative_analysis/verify.png)

### Consulter et exporter les données d’analyse

Lorsque vous avez terminé d’analyser vos réponses, chaque champ d’analyse est enregistré sous forme de nouvelle colonne dans votre base de données. Celle-ci comprend également une colonne **Vérifié** dont les valeurs sont **Oui** ou **Non**.

![Tableau de données](images/qualitative_analysis/data_table.png)

Vous pouvez [exporter](https://support.kobotoolbox.org/fr/export_download.html) vos données avec ces champs d’analyse pour les examiner plus en détail, en faire la synthèse ou produire des rapports. Vous pouvez, par exemple, utiliser ces champs pour suivre la fréquence à laquelle certains thèmes apparaissent dans les réponses des personnes interrogées ou pour créer un guide de codage à partir des **Tags** les plus fréquents.

<p class="note">
<strong>Note :</strong>
Lorsque vous exportez vos données, une colonne supplémentaire indique la <strong>source de l’analyse</strong>. Elle précise si l’analyse a été réalisée manuellement ou générée par l’IA.
</p>

### Personnaliser les paramètres d’affichage

Dans l’écran **Analyse**, la section de droite affiche par défaut l’enregistrement audio (le cas échéant), la transcription originale ou le texte d’origine, les éventuelles [traductions](https://support.kobotoolbox.org/fr/translation.html) générées et les réponses aux autres questions.

Vous pouvez modifier l’affichage pour voir les informations les plus utiles à votre analyse. Par exemple, si vous travaillez dans plusieurs langues, vous pouvez masquer la transcription originale et n’afficher que la traduction.

Pour modifier l’affichage :

1. Cliquez sur **Paramètres d'affichage** en haut à droite.
2. Sélectionnez les informations que vous souhaitez afficher.

![Paramètres d'affichage](images/qualitative_analysis/display.png)

Vous pouvez choisir d’afficher ou de masquer :

- L’enregistrement audio (le cas échéant)
- Les réponses aux autres questions du formulaire
- La transcription originale ou le texte d’origine
- Les traductions de la transcription

<p class="note">
<strong>Note :</strong>
Pour en savoir plus sur la transcription et la traduction des réponses audio dans KoboToolbox, consultez les articles <a href="https://support.kobotoolbox.org/fr/transcription.html">Transcrire des réponses audio</a> et <a href="https://support.kobotoolbox.org/fr/translation.html">Traduire les réponses aux questions ouvertes</a>.
</p>

### Passer à une autre question ou transcription

Vous ne pouvez analyser qu’une seule réponse à la fois, mais vous pouvez naviguer facilement entre les réponses et les questions.

Pour passer à la soumission suivante ou précédente, utilisez les flèches à gauche du bouton **TERMINÉ**.

![Changer de soumission](images/qualitative_analysis/switch_submission.png)

Pour passer à une autre question audio ou texte dans la même soumission, sélectionnez la question que vous souhaitez analyser dans le menu déroulant en haut de l’écran. Vous pourrez ajouter de **nouvelles questions d’analyse** pour cette question.

![Changer de question](images/qualitative_analysis/switch_question.png)

## Limites d’utilisation pour l’analyse générée par l’IA

Les utilisateurs du plan Community peuvent soumettre gratuitement jusqu’à 25 demandes d’analyse générée par l’IA. Chaque clic sur <i class="ti ti-sparkles"></i> **Générer avec l'IA** compte comme une demande. Les limites suivantes s’appliquent aux plans KoboToolbox payants :

| Plan | Limites |
|:---|:---|
| Professional | 1 000 demandes d’analyse |
| Teams | 2 000 demandes d’analyse |
| Enterprise | 30 000 demandes d’analyse |

Si vous avez besoin de plus de demandes d’analyse générée par l’IA, vous pouvez [passer à une offre supérieure](https://www.kobotoolbox.org/pricing/) avec un quota plus élevé ou [acheter](https://support.kobotoolbox.org/fr/account_settings.html#modules-supplementaires) un **supplément de demandes d’analyse automatisée**. Les suppléments sont proposés selon vos besoins en analyse de données, à partir de 15 $ pour 2 000 demandes supplémentaires. Dans tous les cas, vous pouvez continuer à utiliser les fonctionnalités d’analyse manuelle sans limite d’utilisation.

## Confidentialité des données et entraînement des modèles

Pour garantir la confidentialité et la fiabilité lors de l’analyse de transcriptions d’entretiens à questions ouvertes, KoboToolbox héberge de manière sécurisée un modèle d’IA open source (**gpt-oss-120b**) dans son propre environnement serveur, plutôt que d’envoyer les données à un fournisseur d’IA commercial. Vos données ne sont **jamais communiquées à une entreprise d’IA tierce** et vous conservez le contrôle total de vos informations.

Les modèles open source offrent une plus grande transparence sur la façon dont les données sont traitées. Les transcriptions soumises à l’analyse ne sont **jamais utilisées pour entraîner, conserver ou améliorer** le modèle d’IA sous-jacent.

Les fournisseurs d’IA commerciaux mettent fréquemment à jour leurs modèles en arrière-plan et peuvent appliquer des filtres susceptibles d’influer sur l’analyse de sujets complexes ou sensibles. En comparaison, **les modèles open source offrent une plus grande stabilité et une plus grande cohérence** tout au long du cycle de vie d’un projet. Cela contribue à donner à la recherche qualitative une base plus neutre et plus prévisible.

Pour garantir des résultats fiables et de haute qualité, nous avons [testé de manière approfondie](https://www.kobo.ngo/publications/can-large-language-models-reliably-code-qualitative-humanitarian-data%3F-a-benchmark-study-against-human-expert-adjudication) nos fonctionnalités d’analyse par IA en comparant leurs résultats à ceux obtenus par des personnes chargées du codage et par plus de 40 modèles d’IA commerciaux ou à poids ouverts.
