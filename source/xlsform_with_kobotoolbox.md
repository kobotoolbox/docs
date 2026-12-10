# Using XLSForm with KoboToolbox
**Last updated:** <a href="https://github.com/kobotoolbox/docs/blob/9ce4e6247136c1ffee8142d754ae7e4ce1057b6c/source/xlsform_with_kobotoolbox.md" class="reference">28 Aug 2026</a>

XLSForm integrates smoothly with KoboToolbox for creating, previewing,
editing, and deploying forms for data collection. For example, you can start
building a form in the KoboToolbox Formbuilder, then download it as an
XLSForm for further customization. This provides a structured foundation,
useful for new projects or users with less form building experience.

Once customized, forms created in XLSForm can be uploaded to KoboToolbox
for review, modification, and deployment.

This article covers the following topics:
-   Downloading an XLSForm from KoboToolbox
-   Upload and previewing an XLSForm in KoboToolbox
-   Replacing an existing form with an XLSForm
-   Importing an XLSForm via URL
-   Testing and validating your XLSForm

## Downloading an XLSForm from KoboToolbox

When working in KoboToolbox, you may need to download your form as an
XLSForm to make changes more efficiently, such as duplicating many
questions, editing large option lists, adding translations, or using advanced
functionalities not available in the Formbuilder. Additionally, downloading your
form as an XLSForm allows you to build forms offline, share them as `.xlsx`
files for collaboration and version management, and share them with the
KoboToolbox support team or in the Community Forum to request assistance. 

Any form created using the KoboToolbox Formbuilder can be downloaded as
an XLSForm file:

1.  Go to the **FORM** page of your project in KoboToolbox.
2.  Click the <i class="k-icon-more"></i> **More actions** icon.
3.  Select <i class="k-icon-xls-file"></i> **Download XLS**.

![Download XLS menu](images/xlsform_with_kobotoolbox/download_xls.png)

## Uploading an XLSForm to KoboToolbox
Alternatively, you may need to create a new project from an XLSForm that you
have created from scratch or that has been shared with you.

To upload and preview an XLSForm to a new project in KoboToolbox:

1.  Go to the **Projects** home page in KoboToolbox and click **NEW**.
2.  Select **Upload an XLSForm** and upload your Excel file.
3.  Enter the project details and click **Create project**.
4.  Click the <i class="k-icon-view"></i> **Preview** button to preview
    your form.

![Upload XLSForm dialog](images/xlsform_with_kobotoolbox/upload_xls.png)

## Replacing a form with an XLSForm
Once a project has been created, you can replace any existing form with an
updated XLSForm:

1.  Go to the **FORM** page of your project in KoboToolbox.
2.  Click <i class="k-icon-replace"></i> **Replace form** in the top right
    corner.
3.  Select **Upload an XLSForm** and upload your Excel file.

![Replace form source dialog](images/xlsform_with_kobotoolbox/replace_form.png)

## Importing an XLSForm via URL
If you are using Google Sheets or storing the file in Dropbox, you can import
an XLSForm via a URL. The URL must be publicly accessible and should
initiate a file download when opened in a browser for the import to work.
XLSForms can also be imported from similar software, such as Excel Web and
OneDrive.

<details><summary><strong>Retrieving a link from Google Sheets</strong></summary>

To obtain the correct URL for a Google Sheets spreadsheet:

1.  Click on **File > Share > Publish to the Web**.
2.  Under the **Web Page** dropdown menu, select **Microsoft Excel (.xlsx)**. Keep
    **Entire Document** selected in the first dropdown.
3.  Click **Publish**.
4.  Copy the resulting document link.

<p class="note"> 
For more information, see <a href="https://support.google.com/docs/answer/183965?hl=en&co=GENIE.Platform%3DDesktop">Google Sheets documentation</a>.
</p>

</details>

<br>

<details><summary><strong>Retrieving a link from Dropbox</strong></summary>
    
To obtain the correct URL for a spreadsheet stored in Dropbox:

1.  Copy the file link in Dropbox by clicking on <i class="k-icon-link"></i> **Copy link**.
2.  At the end of the link, replace the suffix ``dl=0`` with ``dl=1``. This will be the
    URL to import into KoboToolbox.
    
</details>

<br>

Once you have retrieved the file URL, you can import your XLSForm to
KoboToolbox:

1.  Go to the **Projects** homepage in KoboToolbox and click **NEW**.
2.  Select **Import an XLSForm via URL**.
3.  Paste your URL and click **Import**.
4.  Enter the project details and click **Create project**.

![Import XLSForm via URL dialog](images/xlsform_with_kobotoolbox/import_via_url.png)

<p class="note">
    <b>Note:</b> Changes made to a file in Dropbox or Google Sheets do not
    automatically update in KoboToolbox. You must re-import the XLSForm via
    URL and redeploy the form changes.
</p>

## Testing and validating your XLSForm
Validating, previewing, and testing your XLSForm is essential to ensuring its
structural integrity, functionality, and user experience. Each of these steps
help identify any errors or issues that might prevent the form from functioning
as intended.

| Step | Description |
| :--- | :--- |
| Validating | This involves uploading the form and checking for errors (e.g., spelling or capitalization mistakes, incorrect form logic expressions, incorrect question referencing, missing labels). Form error messages typically appear when uploading, deploying, or opening a form. |
| Previewing | This allows you to visualize the form as it will be displayed to respondents and verify that all elements function correctly before deployment (e.g., form layout, question and choice labels). |
| Testing | This involves entering data to test form functionality (e.g., checking question appearances, choice options, and form logic). Testing can be done in **PREVIEW** mode before deployment. |

Continuously validating and testing your XLSForm as you make changes will
simplify troubleshooting and help identify the cause of any issues. It is crucial
to ensure your form functions as expected before launching data collection.

When previewing and testing your form, use the same platform that you will use for
data collection: [web forms](https://support.kobotoolbox.org/data_through_webforms.html), [KoboCollect](https://support.kobotoolbox.org/data_collection_kobocollect.html), or both.

<p class="note">
To learn more about setting up KoboCollect to preview and test your forms, see
<a href="https://support.kobotoolbox.org/kobocollect_on_android_latest.html">Setting up the KoboCollect app</a>.
</p>

If you are having trouble finding the source of an error in your XLSForm, try uploading the form to our [XLSForm Validator](https://validate.kobousercontent.org), which can often provide more detailed error messages and warnings to help identify and fix issues before uploading the form to KoboToolbox.

## Troubleshooting

<details>
<summary><strong>Error message when uploading, previewing, or deploying XLSForm</strong></summary>
    
If your XLSForm contains an error, an error message will appear, usually
indicating the exact row, question, or expression where the issue is located. After
correcting the error in your spreadsheet, you will need to upload the file again.


| Common error messages | Common explanation |
| :--- | :--- |
| `The survey sheet is either empty or missing important column headers.` | Mandatory column headers are missing or misspelled. |
| `The survey element named 'name' has no label or hint.` | One of the questions in your form is missing a question label. |
| `FormLogicError: Could not evaluate: [expression], message: The string did not match the expected pattern.` | A form logic expression contains errors, such as incorrect question referencing syntax or a missing parenthesis. |
| `unable to deploy ODK Validate Errors: >> XForm is invalid` | A form logic expression contains errors, such as incorrect question referencing syntax or a missing parenthesis. |
| `There has been a problem trying to replace ${question} with the XPath to the survey element named 'question'. There is no survey element with this name.` | You are referring to a question in your form that does not exist or is misspelled. Ensure you are using the **exact** question name in your form logic expressions. |
| `'list_name'`<br>`​​List name not in choices sheet` | The option list for a question has not been defined, or there is a typo in the `list_name`. |
| `Choice names must be unique for each choice list. If this is intentional, use the setting 'allow_choice_duplicates'.` | Duplicate choice names have been used within the same list of options. Remove the duplicated choice name(s), or allow choice duplicates in your <a href="https://support.kobotoolbox.org/form_settings_xls.html#available-form-settings-in-xlsform">form settings</a>. |
| `Unmatched begin statement: group (group)` | Question group is missing its corresponding `end_group` row. |
| `Can't find external_file.csv` <br> `Failed to load external_file.csv.` | An <a href="https://support.kobotoolbox.org/pull_data_kobotoolbox.html">external attachment</a> linked to your form (e.g., when using `pulldata()` ) has not been uploaded to KoboToolbox. |
| `Can't find survey.xml` | <a href="https://support.kobotoolbox.org/dynamic_data_attachment.html">Dynamic data attachments</a> have not been properly set up in your project settings. |
| `'select_from_list_name'` | A list name is missing from the `type` column after `select_one` or `select_multiple`. |
| `Error: 'dict' object has no attribute 'nodeType'` | The user added a language suffix to the `form_title` column in the `settings` worksheet, such as `form_title::English (en)`. Translating the `form_title` column is not supported. |
| `Import Failed! Duplicate node name` | The XLSForm includes a duplicated question or group name. |
| `Import Failed! The hint column is not translated` | The XLSForm includes translations but one or more user-facing columns are not assigned to a language (e.g., `label`, `hint`, `guidance_hint`, `required_message`, `constraint_message`, `image`, `audio`, `video`). |
| `Import Failed! Invalid node name` | The question name referenced in the error message is invalid. Question names cannot start with a number or include spaces or symbols (except underscores). |
| `ODK Validate Errors: Group has no children! Group: ${group_name}. The XML is invalid.` | The XLSForm contains a group with no user-facing questions (e.g., just calculations). |
| `On the 'survey' sheet, the 'calculate' value is invalid. Reference expressions must only include question names, and end with '}'.` | The XLSForm includes a misspecified reference to another question (e.g., `${question_name` without the closing `}`). |
</details>

<br>

<details>
<summary><strong>Error message: Choice names must be unique for each choice list</strong></summary>
<br>
    
![Error message invalid name](images/xlsform_with_kobotoolbox/error-message-invalid-name.png)
    
This error means you have at least two rows in the same <strong>choices</strong> list that share the same <strong>name</strong> value.

For example:

| list_name | name | label |
|:---|:---|:---|
| yn | yes | Yes, always |
| yn | yes | Yes, sometimes |
| yn | no | No, never |
| choices |

To fix the duplicate choice names:
1. Open your XLSForm.
2. Go to the `choices` sheet.
3. Find the row number referenced in the error message.
4. Check the `name` column for duplicate values within the same `list_name`.
5. Update the duplicated `name` value so each `name` in the list is unique.
5. Save the file, then <a href="https://support.kobotoolbox.org/xlsform_with_kobotoolbox.html#replacing-a-form-with-an-xlsform">upload</a> and redeploy the form again.

If duplicated `name` values are intentional (e.g., when using [choice filters](https://support.kobotoolbox.org/choice_filters_xls.html)), you can allow choice duplicates in your [form settings](https://support.kobotoolbox.org/form_settings_xls.html#available-form-settings-in-xlsform).

</details>

<br>

<details>
<summary><strong>Error message: List name not in choices sheet</strong></summary>
<br>

![Error message list name](images/xlsform_with_kobotoolbox/error-message-list-name.png)

This error occurs when a question uses an option list that does not exist in the `choices` sheet, or the list name in the `list_name` column is misspelled.

For example:

<strong>survey sheet</strong>
| type | name | label |
|:---|:---|:---|
| select_one yes_no | service | Do you like the service at the supermarket? |
| survey |

<strong>choices sheet</strong>

| list_name | name | label |
|:---|:---|:---|
| yes_n | yes_always | Yes, always |
| yes_n | yes_sometimes | Yes, sometimes |
| yes_n | no | No, never |
| choices |

To fix the missing or incorrect list name:

<ol>
<li>Open your XLSForm.</li>
<li>Go to the <code>survey</code> sheet.</li>
<li>Find the question that uses the list name referenced in the error message (for example, <code>select_one yes_no</code>).</li>
<li>Go to the <code>choices</code> sheet and check the <code>list_name</code> column for an exact match to the list name referenced in the error message.</li>
<li>Do one of the following:
  <ul>
    <li><strong>If the list name is missing:</strong> Add a new list of choices for that question. Ensure the <code>list_name</code> is written exactly as it appears in the <code>survey</code> sheet.</li>
    <li><strong>If the list name exists but is spelled differently:</strong> Correct the typo so the list name matches exactly in both the <code>survey</code> and <code>choices</code> sheets.</li>
  </ul>
</li>
<li>Save the file, then <a href="https://support.kobotoolbox.org/xlsform_with_kobotoolbox.html#replacing-a-form-with-an-xlsform">upload</a> and redeploy the form again.</li>
</ol>

</details>

<br>

<details>
<summary><strong>Error message: Import Failed! Duplicate node name</strong></summary>
This error occurs when a value in the <code>name</code> column of the <code>survey</code> sheet is duplicated. The duplicate can be a question name, a group name, or a question and group that have the same name.<br><br>
    
To fix the error, locate the duplicate name specified in the error message and replace one instance with a unique name.
</details>

<br>

<details>
<summary><strong>Difficulty identifying XLSForm error</strong></summary>
If you are having trouble finding the source of an error in your XLSForm, try uploading the form to our <a href="https://validate.kobousercontent.org">XLSForm Validator</a>. This tool can provide more detailed error messages and warnings, which may help you identify and fix issues before uploading the form to KoboToolbox.

</details>

<br>

<details>
<summary><strong>Error when trying to import an XLSForm via URL</strong></summary>
Check that the URL you are using is correct. When loaded into a browser, the URL should initiate a file download, not open a webpage.
</details>

<br>

<details>
<summary><strong>Import via URL not loading undeployed version</strong></summary>
If you imported a link and are not seeing the new form version, refresh your browser.
</details>

<br>

<details>
<summary><strong>Web form submission fails </strong></summary>
If a web form submission fails, check whether your form uses a <strong>reserved XLSForm term</strong> in the <code>name</code> column Reserved words are terms that cannot be used as question names because they are used by the underlying XForms engine for structure, logic, or data analysis (e.g., type, label, start, today). Using these words can cause form validation errors, publishing failures, or data export issues.<br><br>

To fix the issue, rename the affected question to a different value, then redeploy the form. This issue usually affects web forms even when the form opens normally, while KoboCollect may continue to work as expected. Note that any submissions already saved against the old version of the form may remain unsubmittable, so it is important to update the form as soon as possible if you are collecting data through web forms. Always <strong>test form submission before launching data collection</strong> so you can catch naming issues early.
</details>

<br>
