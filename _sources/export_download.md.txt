# Exporting and downloading your data
**Last updated:** <a href="https://github.com/kobotoolbox/docs/blob/5b4b0c01d98b35aefa2d3b461ffc92818b0f1201/source/export_download.md" class="reference">12 Dec 2026</a>


<iframe src="https://www.youtube.com/embed/bXzwvvnhj7U" style="width: 100%; aspect-ratio: 16 / 9; height: auto; border: 0;" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

When using KoboToolbox, you can download your collected data in various formats and customize your export settings. This article explains how to download your collected data, including an overview of export types and available formats.

## Downloading your data

To download your data:

1. Open your project and navigate to **DATA > Downloads**.
2. Choose your export settings (detailed below).
3. Click **EXPORT**. This will generate an export which will be shown in a table underneath the export settings.
4. Click **DOWNLOAD** to download the exported file.

![Exporting data example](images/export_download/export.png)

<p class="note">
    <strong>Note:</strong> An export can take from a few seconds to several minutes to generate, depending on the number of submissions, form size, and server load. Once created, it will appear in the <strong>Exports</strong> section of the page.
</p>

## Export types

You can choose from the following export types:

| **Export type**    | **Description**                                |
| :----------------- | :--------------------------------------------- |
| XLS               | Microsoft Excel file (.xlsx format). This file type is recommended when collecting repeat group data.                                  |
| CSV      | CSV file using semicolons as delimiters. This file type is ideal for importing into most data management software, including databases.                                  |
| GeoJSON           | This is an open standard geospatial data interchange format, best for integrating with GIS software like ArcGIS. This file type is recommended for <a href="https://support.kobotoolbox.org/mapping_gps.html#exporting-as-geojson">analyzing GPS data</a>.            |
| SPSS Labels           | Generates an <a href="https://support.kobotoolbox.org/converting_to_spss_and_stata.html">SPSS syntax file</a> that applies question labels and value labels to variables of KoboToolbox data imported into SPSS.         |
| GPS Coordinates (KML)               | Generates a <a href="https://support.kobotoolbox.org/mapping_gps.html#exporting-as-kml">KML file</a> for working with your data in GIS software, such as Google Earth. This export format will not be supported in the future. We recommend using one of the other available export types instead. |
| Media Attachments (ZIP)               |  Downloads a ZIP file containing all <a href="https://support.kobotoolbox.org/managing_media_responses.html#downloading-media-files">media</a> collected through the form.                               |
| XLS (legacy)              | Generates an .xlsx file (Microsoft Excel) using a legacy KoboToolbox interface. Only use this option in case of occasional issues with standard XLS and CSV exports, as it will be removed in a future update.                                  |
| CSV (legacy)               | Generates a CSV file using a legacy KoboToolbox interface. Only use this option in case of occasional issues with standard XLS and CSV exports, as it will be removed in a future update.                                  |

<p class="note">
    To learn more about export types, see <a href="https://support.kobotoolbox.org/mapping_gps.html#exporting-gps-data">Exporting GPS data</a> and <a href="https://support.kobotoolbox.org/managing_media_responses.html#downloading-media-files">Downloading media files</a>.
</p>

## Value and header format

When using the standard export formats (XLS, CSV, GeoJSON, and SPSS Labels), you can select the format of your data values and headers:

| **Format**    | **Description**                                |
| :----------------- | :--------------------------------------------- |
| Question & choice labels (default) &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;| The exported file uses the full <strong>question labels</strong> (i.e., the question text) as column headers and full <strong>choice labels</strong> for responses to Select One and Select Many questions.                                  |
| Question & choice names      | The exported file uses <strong>question names</strong> as column headers and <strong>choice names</strong> for responses. These are the internal short names used to refer to questions and choices in your data. This export setting is recommended for importing data into data analysis software.                                  |
| Labels in any of the defined languages           | The exported file uses <strong>question and choice labels</strong> in any of the languages set within the form.            |

### Choosing between question and choice labels or names

The best value and header format for your data export depends on how you plan to use the data.

| **Format** | **Recommended for** |
| :--- | :--- |
| Labels &emsp;&emsp;&emsp;&emsp;&emsp;&emsp; | <ul><li><strong>Reviewing responses:</strong> Displays the full question text and choice labels for easier interpretation and quick data exploration.</li><li><strong>Sharing data:</strong> Provides stakeholders who may not be familiar with the questionnaire with more context.</li><li><strong>Working with translations:</strong> Exports question and choice labels in any of the languages defined in your form.</li></ul> |
| Names | <ul><li><strong>Conducting data analysis:</strong> Uses shorter, standardized variable names and values that are easier to work with in statistical software.</li><li><strong>Maintaining consistency across form versions:</strong> Question and choice names remain consistent when labels are modified, provided the names themselves are unchanged.</li><li><strong>Avoiding special characters:</strong> Uses names that avoid spaces, accents, and other special characters that may cause issues in data analysis software.</li><li><strong>Integrating data with external applications:</strong> Uses consistent variable names and values to facilitate integration with databases, data visualization tools, and automated data processing workflows.</li></ul> |

## Advanced options

In addition to customizing value and header formats, non-legacy export formats also offer other customization options within the **Advanced Options** section. For more information on advanced options, see [Advanced options for exporting data](https://support.kobotoolbox.org/advanced_export.html).

## Troubleshooting

<details>
    <summary><strong>Exporting GPS data</strong></summary>
There are several options for <a href="https://support.kobotoolbox.org/mapping_gps.html#exporting-gps-data">downloading GPS data</a>. When you export your data as CSV or XLS, the coordinates appear in multiple columns: one column with the full coordinate set, and additional columns for latitude, longitude, altitude, and precision. To prepare your data for use in GIS software such as ArcGIS, use the GeoJSON export option. The KML export format is limited and will not be supported in the future.    
</details>

<br>

<details>
<summary><strong>CSV data appears in a single column</strong></summary>
KoboToolbox CSV exports use semicolons (;) rather than commas as delimiters. If your data appears in a single column when opening a CSV file, select the semicolon as the delimiter in your software's data import settings.
</details>

<br>

<details>
<summary><strong>Exports stuck in pending state or failed</strong></summary>
Export completion time depends on the number of submissions, form complexity, and current server load. Exports that take longer than 120 seconds may fail.
<br><br>
If your exports remain pending or fail:
<ul>
  <li>Use the <strong>Date range</strong> option to limit the number of submissions included in the export.</li>
  <li>Use <strong>Select questions to be exported</strong> to exclude unnecessary questions.</li>
  <li>Remove pending or failed exports and retry the export with the updated settings.</li>
  <li>Avoid generating multiple exports in quick succession.</li>
</ul>
For more information on limiting the size of your exports, see <a href="https://support.kobotoolbox.org/advanced_export.html#selecting-data-fields-for-export" class="reference">Advanced options for exporting data</a>.
</details>

<br>

<details>
    <summary><strong>Repeat group data not found</strong></summary>
Only the <b>XLS format</b> supports repeat group data. Each repeat group will be exported <strong>as a separate sheet</strong> in the exported file. CSV downloads will only provide the main data, without repeat group data. 
<br><br>
For more information about exporting and using repeat group data, see <a href="https://support.kobotoolbox.org/managing_repeat_groups.html">Managing repeat group data</a>.    
</details>

<br>

<details>
    <summary><strong>Some data not being exported</strong></summary>
    If some of your data is not being exported, check the <a href="https://support.kobotoolbox.org/advanced_export.html">advanced options</a>. For example, make sure all form versions are selected for export, and that all questions you want to include have been selected.
</details>

<br>

<details>
    <summary><strong>Downloading data from different versions</strong></summary>
    When downloading data that includes multiple form versions, you may encounter changes in the format of your data files. 
    <br><br>
For more information on expected changes to data structure when working with different versions of a form, see <a href="https://support.kobotoolbox.org/deploy_form_new_project.html#important-considerations-when-redeploying-a-form">Important considerations when redeploying a form</a>.
</details>

<br>

<details>
<summary><strong>Timestamps differ between the data table and exported data</strong></summary>
In the data table, timestamps are displayed in the timezone of your browser. In data exports, <code>_submission_time</code> is expressed in UTC, while other timestamps (including <code>start</code> and <code>end</code>) use the timezone determined by the data collection device or browser.
</details>

<br>

<details>
    <summary><strong>Timezone data getting lost in export</strong></summary>
    Excel time formats do not support timezone data. Therefore, any timezone data in the response value will be removed during XLS export. To retain this information, check the option to export dates as text values. 
<br><br>
For more information on this setting, see <a href="https://support.kobotoolbox.org/advanced_export.html">Advanced options for exporting data</a>.
</details>

<br>

<details>
<summary><strong>Submission time does not match end time</strong></summary>
The <code>_submission_time</code> field records when the submission was received by the KoboToolbox server, while the <code>end</code> field records when the form was completed or last edited via web form.
<br><br>
Differences between these timestamps may be due to:
<ul>
  <li><strong>Timezone differences:</strong> The timestamps may use different timezones. Convert them to a common timezone before comparing them.</li>
  <li><strong>Offline data collection:</strong> Forms completed offline are submitted to the server once an internet connection is available.</li>
  <li><strong>Delayed submission:</strong> A form may have been completed or finalized before it was sent to the server.</li>
  <li><strong>Device settings:</strong> Incorrect date, time, or timezone settings on the data collection device may result in inaccurate timestamps.</li>
</ul>
</details> 

<br>

<details>
    <summary><strong>Additional columns added to data export</strong></summary>
     Your data export may include extra columns that were not added as questions in your form. KoboToolbox includes <a href="https://support.kobotoolbox.org/viewing_validating_data.html#system-generated-submission-fields">system-generated fields</a> for each submission, such as <code>_id</code>, <code>_uuid</code>, <code>_submission_time</code>, <code>_submitted_by</code>, and <code>rootUuid</code>.
<br><br>
In addition to the system-generated fields shown in the data table, some extra fields may be added when you export your data. 
<br><br>
    
<ul>
    <li><code>_validation_status</code>: Shows the submission’s <a href="https://support.kobotoolbox.org/viewing_validating_data.html#validating-your-data">validation status</a>. This helps track whether a submission has been reviewed and whether it is ready to use. Possible values are <strong>Approved</strong>, <strong>Not Approved</strong>, and <strong>On Hold</strong>.</li>
    <li><code>_index</code>: A sequential row number generated at export time. It is used mainly to link rows between the main sheet and repeat group sheets in multi-sheet exports. Because it is created during export, it should not be used as a stable identifier for a submission.
</li>
    <li><code>_status</code>: Shows how the submission was sent. In many exports, this field is not very useful because it may contain the same value for all records.
    </li>
    <li>You may also see <code>_notes</code> and <code>_tags</code> in some exports. These fields are deprecated but can still appear in older exports.
    </li>
</ul>

If you do not need these columns for your analysis, you can remove them from the exported file after download or when configuring <a href="https://support.kobotoolbox.org/advanced_export.html#selecting-data-fields-for-export">export settings</a>. 
</details>
