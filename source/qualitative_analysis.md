# Analyzing qualitative data
**Last updated:** <a href="https://github.com/kobotoolbox/docs/blob/34c4b245faabc09411d4486f639069131d6e4d48/source/qualitative_analysis.md" class="reference">7 Dec 2026</a>

<iframe src="https://www.youtube.com/embed/Ud65hNS_cuo?si=aFfCfExpyn3MZVAs" style="width: 100%; aspect-ratio: 16 / 9; height: auto; border: 0;" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

Qualitative analysis helps turn open-ended responses into clear, usable insights. This is especially valuable in research and emergency response, where important context can be missed in quantitative data alone.

With KoboToolbox, you can analyze responses to open-ended **audio or text** questions directly inside the user interface. Using qualitative analysis questions, you can summarize, categorize, and describe each response, then save those results as new columns in your dataset. You can either **analyze data manually** or **using artificial intelligence (AI)**.

This article explains how to create analysis questions, analyze responses manually or with AI, review and verify results, customize display settings, and move between responses during analysis.

## Prerequisites for qualitative analysis

Before using the qualitative analysis features, make sure the following requirements are met:
- Your form must include at least one [Audio question](https://support.kobotoolbox.org/photo_audio_video_file.html), [Text question](https://support.kobotoolbox.org/text_questions.html), or have [background audio recording](https://support.kobotoolbox.org/qualitative_data.html#recording-interviews-with-background-audio-recordings) enabled. 
- Your project must include at least one submission with audio files or text responses.
- For **automated analysis**, audio files must first be [transcribed](https://support.kobotoolbox.org/transcription.html) because the analysis is generated from the original audio transcript.
    - For **manual analysis**, transcribing your audio files before you begin is recommended but not required.

## Creating analysis questions

To create qualitative analysis questions, open your project's analysis interface:

1. Open your project and go to **DATA > Table.**
2. Click <i class="ti-outline ti-pencil-star"></i> **Open** in the cell of the audio or text response you want to analyze.
3. Open the **ANALYSIS** tab.

![Open audio file](images/qualitative_analysis/open.png)

Once you have reached the **ANALYSIS** tab, you can add analysis questions to generate insights from each audio response:

1. Click **Add question.**
2. Select the analysis [question type](https://support.kobotoolbox.org/qualitative_analysis.html#analysis-question-types) you want to use (e.g., **Text** or **Single choice**).
3. Enter a label for the analysis question (e.g., "Summarize the response" or "Select the themes that are mentioned in the response").  
    - This title becomes the column name in your dataset.
4. Add answer choices if relevant.

![Add question](images/qualitative_analysis/add_question.png)

Each analysis question you create will appear in the **ANALYSIS** tab for other responses to the same audio question.

<p class="note">
<strong>Note:</strong>
You can also <a href="https://support.kobotoolbox.org/qualitative_analysis.html#adding-hints-to-analysis-questions">add hints</a> to analysis questions or answer choices, for example to add information from a codebook or instructions for coders. 
</p>

### Analysis question types

The following question types are available for analysis questions:

| Question type | Description | 
|:----|:----|
| <i class="k-icon-tag"></i> Tags | Add keywords or themes to describe the audio response. |
| <i class="k-icon-qt-text"></i> Text | Add an open text response, such as a summary, notes, or overall impression. |
| <i class="k-icon-qt-number "></i> Number | Record a number, such as the number of times a theme is mentioned. |
| <i class="k-icon-qt-select-one"></i> Single choice | Select one option from a list, such as the main theme or perceived level of satisfaction. |
| <i class="k-icon-qt-select-many"></i> Multiple choice | Select one or more options from a list, such as themes or barriers mentioned in the response. |
| <i class="k-icon-qt-note"></i> Note | Add instructions or section labels to organize the analysis workspace. |

Each field you add becomes a new column in your dataset when you download your data, except for **Note** fields.

<p class="note">
<strong>Note:</strong>
   Automated analysis cannot be used with <strong>Tags</strong> analysis questions. Tags can only be generated manually. 
</p>

### Adding hints to analysis questions

Hints can help make your analysis more consistent, whether responses are reviewed by human coders or generated with AI. When creating analysis questions, use hints to explain how each question should be answered.

You can add hints to both analysis questions and option choices.

For example, you can use hints to include:

- A full codebook or coding framework
- Definitions for tags, categories, or themes
- Examples of how to apply each answer choice
- Instructions for handling unclear or incomplete responses
- Any guidance you would normally give to a human coder
- Prompt-style instructions for AI-generated analysis

![Add hints](images/qualitative_analysis/hints.png)

Hints can be **especially useful when using AI**, because they give the AI more context about how to interpret the audio response and how the analysis should be structured. 

Hints do not have a word limit, so you can include detailed instructions when needed. We recommend keeping hints clear and specific so they are easy for both team members and AI tools to follow.

<p class="note">
<strong>Note:</strong>
    If your hints are very long, such as detailed instructions for AI-generated responses, you can disable the <strong>Show hints</strong> button at the top of the <strong>ANALYSIS</strong> window to hide them.
</p>

## Analyzing your data

Once you have created analysis questions, you can start analyzing responses manually or use AI to generate a response:

- **For manual analysis:** Manually enter a response for each analysis question.
- **For automated analysis:** Click <i class="k-icon-sparkles"></i> **Generate with AI** under each analysis question.

After generating automated analysis responses, you can review the responses and edit them if needed.

![Generate analysis with AI](images/qualitative_analysis/generate.png)

<p class="note">
<strong>Note:</strong>
A response that has been generated with AI will include the mention <i class="k-icon-sparkles"></i> <strong>AI-generated</strong> underneath the question.    
</p>

### Reviewing and verifying responses

For both manual and AI-generated analysis, you can review each response and mark it as verified. This can help with quality control, whether you are checking coding across a team or confirming that an AI-generated response is accurate.

To verify a response, check the **Verified** box below it. If you leave the box unchecked, the analysis result will still be saved, but your team will be able to see that it has not yet been reviewed. 

![Verify analysis](images/qualitative_analysis/verify.png)

### Viewing and exporting analysis data

When you finish analyzing your responses, each analysis field is saved as a new column in your dataset. Your dataset will also include a **Verified** column with **Yes** or **No** values. 

![Data table](images/qualitative_analysis/data_table.png)

You can [export](https://support.kobotoolbox.org/export_download.html) your data with these analysis fields included for further review, synthesis, or reporting. For example, you can use them to track how often specific themes appear across respondents, or to create a codebook based on the most recurring **Tags**.

<p class="note">
<strong>Note:</strong>
When you export your data, an additional column is included to indicate the <strong>analysis source</strong>, showing whether the analysis was completed manually or generated with AI.
</p>

### Customizing the display settings

By default, the display panel on the right side of the **ANALYSIS** screen shows the audio recording (if applicable), the original transcript or text, any generated [translations](https://support.kobotoolbox.org/translation.html), and responses to other questions.

You can change the display to include the information that best supports your analysis. For example, if you are working in multiple languages, you may want to hide the original transcript and just show the translation.

To change the display:

1. Click **Display settings** in the top right corner.
2. Select the information you want to show.

![Display settings](images/qualitative_analysis/display.png)

You can choose to show or hide:

- The audio recording (if applicable)
- Responses to other questions in the form
- The original transcript or text
- Transcript translations

<p class="note">
<strong>Note:</strong>
To learn more about transcription and translation of audio responses in KoboToolbox, see <a href="https://support.kobotoolbox.org/transcription.html">Transcribing audio responses</a> and <a href="https://support.kobotoolbox.org/translation.html">Translating open-ended responses</a>.
</p>

### Switching to a different question or transcript

You can analyze only one response at a time, but you can move easily between responses and questions.

To switch to the next or previous submission, use the arrows to the left of the **DONE** button.

![Switch submission](images/qualitative_analysis/switch_submission.png)

To switch to a different audio or text question within the same submission, use the drop-down menu at the top of the screen and select the question you want to analyze. You will be able to add **new analysis questions** for this question.

![Switch question](images/qualitative_analysis/switch_question.png)

## Usage limits for AI-generated analysis

Community Plan users can make up to 25 AI-generated analysis requests for free. Each time you click <i class="ti ti-sparkles"></i> **Generate with AI**, it counts as one request. The following limits apply to paid KoboToolbox plans:

| Plan | Limits | 
|:---|:---|
| Professional | 1,000 analysis requests |
| Teams | 2,000 analysis requests |
| Enterprise | 30,000 analysis requests |

If you need more AI-generated analysis requests, you can [upgrade](https://www.kobotoolbox.org/pricing/) to a plan with a higher quota or [purchase](https://support.kobotoolbox.org/account_settings.html#add-ons) an **Automatic analysis requests add-on**. ​​Add-ons are available based on your data analysis needs, starting at $15 for 2,000 additional requests. ​​You can always continue using the manual analysis features with no usage limit.

## Data privacy and model training

To ensure privacy and reliability when analyzing open-ended interview transcripts, KoboToolbox securely hosts open-weight AI models within its own server environment rather than sending data to a commercial AI provider. Your data is **never shared with an external third-party AI company**, and you retain full control over your information.

KoboToolbox uses the following open-weight AI models for qualitative analysis:

| **Analysis type**                  | **AI model** | **Model developer** |
| ---------------------------------- | ------------ | ------------------- |
| Text and audio transcript analysis | gpt-oss-120b | OpenAI              |

Open-weight models provide greater transparency into how data is processed. Transcripts submitted for analysis are **never used to train, retain, or improve** the underlying AI model.

Compared to commercial AI providers, which frequently update models behind the scenes and may apply filtering that can affect the analysis of complex or sensitive topics, **open source models offer greater stability and consistency** throughout the lifecycle of a project. This helps provide a more neutral and predictable baseline for qualitative research.

Our AI models are instructed to base their answers only on **information explicitly provided in the source data,** without making assumptions or speculating. The models are guided to remain objective, avoid bias, protect personal information, and acknowledge when there is insufficient information to answer a question. They generate concise, structured responses based on the analysis question type and treat source data as content to analyze rather than instructions to follow.

Our AI analysis features have been [extensively tested](https://www.kobo.ngo/publications/can-large-language-models-reliably-code-qualitative-humanitarian-data%3F-a-benchmark-study-against-human-expert-adjudication) against both human coders and more than 40 commercial and open-weight AI models to ensure high quality and reliable results.

