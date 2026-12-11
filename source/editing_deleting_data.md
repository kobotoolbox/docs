# Editing and deleting your data
**Last updated:** <a href="https://github.com/kobotoolbox/docs/blob/6a8a34ad69468143f1153d05edbe14a7667fbfc9/source/editing_deleting_data.md" class="reference">24 Nov 2026</a>

Editing and deleting data helps **maintain data quality** after submissions are collected. You may need to correct individual responses, update multiple records at once, duplicate a submission, or remove records that are no longer needed. KoboToolbox offers several ways to manage these tasks, including **editing submissions via web form, editing raw data directly, and applying bulk updates.** This article explains each method and when to use it.

<p class="note">
<strong>Note:</strong> Submissions collected with the <a href="https://support.kobotoolbox.org/data_collection_kobocollect.html">KoboCollect app</a> cannot be edited or deleted <strong>in KoboCollect</strong> after they are submitted. All post-submission changes must be made in KoboToolbox.
</p>

Project owners can control data access by assigning separate permissions to view, edit, validate, and delete submissions. For example, they can allow some team members to edit data while restricting deletion permissions.

<p class="note">
To learn more about user-level permissions for editing and deleting data, see <a href="https://support.kobotoolbox.org/managing_permissions.html">Sharing projects with user-level permissions</a>.
</p>

## Editing individual submissions

KoboToolbox offers two editing approaches, each designed for different use cases. Understanding how they differ helps you choose the safest and most appropriate method for updating data.

The two methods for editing submissions in KoboToolbox are:

- **Editing submissions via web form:** Opens the submission as a [web form](https://support.kobotoolbox.org/glossary.html#enketo-web-forms) so you can correct responses and resubmit the form. This method is recommended when form logic needs to be applied.
- **Editing raw data directly in KoboToolbox:** Opens a data editor that lets you modify specific responses directly. This method is recommended when you need precise control over edits and do not need form logic to apply.

Each method comes with its advantages and limitations:

![Editing data](images/editing_deleting_data/table.png)

<p class="note">
<strong>Note:</strong> When editing data using either method, the <code>_uuid</code> metadata field is updated each time a change is saved. When editing via web form, the <code>end</code> field is also updated. All other metadata fields remain unchanged, including <code>_id</code>, <code>rootUuid</code>, <code>start</code>, <code>today</code>, <code>_submission_time</code>, and <code>_submitted_by</code>.
</p>

### Editing submissions via web form

This method opens a submission as a web form so you can correct responses.

To edit a submission via web form:

1. In the submission row, next to the checkbox, click <i class="k-icon-edit"></i> **Edit.** The submission opens as a [web form](https://support.kobotoolbox.org/glossary.html#enketo-web-forms).
2. Make the necessary changes.
3. Click **Submit.**

All updates, including recalculated fields and updated metadata, appear in the data table.

![Resubmit data](images/editing_deleting_data/resubmit.png)

<p class="note">
<strong>Note:</strong> Because this method reopens and resubmits the form, it can <strong>unintentionally change other fields</strong>, particularly those affected by skip logic or calculations. It also uses the most up-to-date version of the form. As a result, you may need to <strong>provide responses for newly added questions</strong>, and any responses to questions that have been removed from the form <strong>will be deleted.</strong>
</p>

### Editing raw data in KoboToolbox

This method lets you bypass form logic and edit stored responses directly without reopening the form. It is useful when changes cannot be made via web form, for example, if form logic prevents resubmission or newly required questions need responses. 

To edit raw data in KoboToolbox:

1. Select the submission using the checkbox.
2. Click <i class="k-icon-edit"></i> **Edit** above the data table.
3. In the edit window, click **Edit** next to the field you want to change and enter the new value.
    - For select type questions, enter one or more valid [choice names](https://support.kobotoolbox.org/glossary.html#choice-name), separated by spaces.
4. Click **Save**, then **Confirm & close.**


![Edit your data](images/editing_deleting_data/edit.png)

<p class="note">
<strong>Note:</strong> It is recommended to track data edits in an external log or a dedicated comments field. Edits cannot be undone, but they can be modified again later.
</p>

## Editing multiple submissions in bulk

When working with large datasets, you may need to update multiple records at the same time. Bulk editing helps correct systematic errors, fill in missing information, and standardize responses across many submissions. This approach reduces repetitive work and speeds up the data cleaning process.

You can edit multiple submissions in bulk using the raw data editing method in KoboToolbox:

1. Select the submissions you want to edit using the checkboxes.
2. Click <i class="k-icon-edit"></i> **Edit** above the table. A window opens showing responses for all selected submissions.
3. Click **Edit** next to the field you want to update.
4. Enter a new value, or click **Select** to apply an existing value across all selected submissions.
5. Click **Save**, then **Confirm & close.**

![Bulk edit data](images/editing_deleting_data/bulk_edit.png)

<p class="note">
<strong>Note:</strong>  You can select all submissions on the current page by clicking the checkbox in the table header. To select all submissions in the project across all pages, click the arrow next to the checkbox and choose <strong>Select all results.</strong>
</p>

## Duplicating submissions

You can duplicate a submission using the following steps:

1. In the submission row, next to the checkbox, click <i class="k-icon-view"></i> **View.**
2. In the top right corner of the submission window, click **Duplicate.**
3. The duplicated submission opens in a new window, where you can **Edit** or **Discard** it as needed.

![Duplicate submissions](images/editing_deleting_data/duplicate.png)

<p class="note">
<strong>Note:</strong> When duplicating a submission, the response data is copied, but the validation status is reset. Metadata fields are updated to reflect the new submission, including </code>start</code>, <code>end</code>, <code>today</code>, <code>_id</code>, <code>_uuid</code>, <code>_submission_time</code>, and <code>_submitted_by</code>.
</p>

## Deleting your data

Deleting data permanently removes records from your project and should be done with care. You may need to delete submissions when removing duplicates, cleaning test data, or addressing data quality issues. KoboToolbox allows you to delete individual submissions or multiple submissions at once.

### Deleting submissions

1. Select the submission(s) you want to delete.
2. Click <i class="k-icon-trash"></i> **Delete** above the data table.
3. Confirm the deletion.

Deleted submissions are permanently removed and cannot be recovered.

![Delete submissions](images/editing_deleting_data/delete.png)

<p class="note">
<strong>Note:</strong> You can use <strong>project history logs</strong> to <a href="https://support.kobotoolbox.org/activity_logs.html">track edits and deletions</a> by project users.
</p>

### Deleting the response for a specific field

In some cases, you may want to remove responses for a single field without deleting the entire submission. This can be useful for data anonymization, for example, when removing personally identifiable information after it has been stored securely.

There is no dedicated option to delete a single field value. Instead, you can clear or replace the value using the following approach:

1. Select the submission(s) you want to update.
2. Click <i class="k-icon-edit"></i> **Edit** above the data table.
3. Click **Edit** next to the field you want to clear, then enter a space or a replacement value such as “deleted” or “N/A”.
4. Click **Save**, then **Confirm & close.**

<p class="note">
<strong>Note:</strong> You can delete <strong>media attachments</strong> from your data, either individually or in bulk. For more information, see <a href="https://support.kobotoolbox.org/managing_media_responses.html#deleting-media-files">Deleting media files</a>.
</p>

## Troubleshooting

<details>
  <summary><strong>Editing via web form modifies or removes data</strong></summary>
  When you reopen complex forms as a web form, fields affected by skip logic, calculations, or dynamic data attachments may change. These behaviors can prevent the form from being resubmitted or remove data that no longer meets logic conditions. If you cannot resubmit the form, you can exit the web form and no changes will be saved. To avoid these effects, edit the raw data directly instead.
</details>

<br>

<details>
  <summary><strong>Editing via web form after new questions are added</strong></summary>
  If you edit an older submission via web form after updating and redeploying the form, the submission opens in the latest version of the form. This can cause issues when new required questions have been added, because you must provide valid responses to those questions in order to save your edits to the original submission.
</details>

<br>

<details>
  <summary><strong>Edited data not appearing in exports</strong></summary>
  If you edit a submission and add data to a question that exists only in a newer version of the form, that data may not appear in exports when <strong>Include fields from all versions</strong> is selected in the <a href="https://support.kobotoolbox.org/advanced_export.html#selecting-data-fields-for-export">export settings</a>.
<br><br>
To resolve this, uncheck <strong>Include fields from all versions</strong> in the export settings. Data added to questions from newer form versions will then be included in the export.
</details>

<br>

<details>
  <summary><strong>Self-intersecting geoshapes block edits in web forms</strong></summary>
  KoboCollect may record self-intersecting geoshapes when GPS coordinates fluctuate while a data collector is standing still. These polygons can be submitted successfully from KoboCollect, but reopening the same submission via web form may trigger a geometry error. Web forms do not allow the form to be saved until the polygon is corrected, which can be difficult to fix manually.
    <br><br>
In this situation, use raw data editing in KoboToolbox to update the required fields without reopening the submission via web form. This avoids the geometry validation error.
</details>

<br>

<details>
  <summary><strong>Coordinate edits fail to save if the required format is not used</strong></summary>
  When editing coordinates using the raw data editing method, values must follow the exact KoboToolbox format: <code>latitude longitude altitude accuracy</code>. For example, the coordinates for Paris would be <code>48.8566 2.3522 0 0</code>. <br><br>
If any part is missing or incorrectly formatted, the edit may not save or may cause problems during export. Make sure all four values are included and separated by spaces before saving.
</details>

<br>

<details>
  <summary><strong>Form using dynamic data attachments to prevent duplicate submissions cannot be edited via web form</strong></summary>
  If your form uses dynamic data attachments to <a href="https://support.kobotoolbox.org/dynamic_data_attachment.html#dynamically-linking-a-form-to-itself">prevent duplicate submissions</a>, reopening a submission via web form will block resubmission because it is detected as a duplicate. In this case, use raw data editing in KoboToolbox instead of editing via web form.
</details>

<br>

<details>
  <summary><strong>Checking whether a submission has been edited</strong></summary>
  To check whether a submission has been edited, you can usually compare the <code>_uuid</code> field with the <code>rootUuid</code> field in the data table or exported data. The <code>rootUuid</code> value stays the same for the original submission, while the <code>_uuid</code> value changes each time the submission is edited. If the values are different, the submission has likely been edited.
</details>

<br>

<details>
<summary><strong>Unable to edit submissions in an archived project</strong></summary>
<br>
Submissions in archived projects cannot be edited. To edit existing submissions, you must first <a href="https://support.kobotoolbox.org/managing_projects.html#archiving-projects" class="reference">unarchive the project</a>.
</details>

