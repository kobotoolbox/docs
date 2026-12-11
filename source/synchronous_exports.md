# Using the API for synchronous exports
**Last updated:** <a href="https://github.com/kobotoolbox/docs/blob/839254fe6bb6b01e3c47744995ecb629637ea3d1/source/synchronous_exports.md" class="reference">11 Dec 2026</a>


<iframe src="https://www.youtube.com/embed/qrkLi3VixVs?si=UXE40HQX2jEQrjBs" style="width: 100%; aspect-ratio: 16 / 9; height: auto; border: 0;" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>


KoboToolbox allows you to export project data in two ways:
* **Standard exports:** Allow you to [manually download project data](https://support.kobotoolbox.org/export_download.html) in formats such as CSV or XLSX. These provide a snapshot of your data at the time of download and do not update automatically.
* **Synchronous exports:** Provide a link that allows external applications, such as Microsoft Power BI, Excel, or Google Sheets, to retrieve updated project data automatically.

Synchronous exports are useful for monitoring data collection through **dashboards**, updating **recurring reports**, and keeping **visualizations** up to date without repeatedly downloading files.

This article covers generating a named export, retrieving the synchronous export link, and connecting your data to external applications using authentication.

## Understanding synchronous exports

Synchronous exports are part of the KoboToolbox Application Programming Interface (API). They use the **exports endpoint** to retrieve project data in CSV or XLSX format based on saved export settings.

Synchronous exports use [saved export settings](https://support.kobotoolbox.org/advanced_export.html#saving-export-settings), which allow you to choose question names or labels, select form languages, include repeat group data, and apply other advanced export options. Each saved export generates a **synchronous export link** that external applications can use to retrieve data based on these settings. The link remains the same, but the exported data is regenerated automatically when requested. 

Unlike the [data endpoint](https://support.kobotoolbox.org/data_endpoint.html), which returns raw submission data in JSON format and typically requires additional scripting, synchronous exports provide ready-to-use CSV or XLSX files. This makes them easier to connect to reporting and analysis tools without advanced API configuration.

<p class="note">
    For an introduction to the KoboToolbox API, see <a href="https://support.kobotoolbox.org/api.html">Getting started with the API</a>.
</p>

## Accessing the synchronous export link

To use synchronous exports, you first need to save export settings and retrieve the corresponding synchronous export link. 
  
### Generating a named export

To generate synchronous exports, you must first create a named export for your project by following these steps:

1. In your KoboToolbox project, navigate to the **DATA > Downloads** tab.
2. Adjust the [export settings](https://support.kobotoolbox.org/export_download.html) as needed. 
3. Click **Advanced options** to [customize the data](https://support.kobotoolbox.org/advanced_export.html) for export.
4. Choose **Save selection as…** and provide a name for your export.
5. Click **Export** to save these settings.

### Retrieving the synchronous export link

To retrieve the synchronous export link, you will need the following:

- **Project asset UID:** A unique ID for each KoboToolbox project, found in the project's URL.
- **Server URL:** The URL of the server you are using (`kf.kobotoolbox.org` for the Global Server,  `eu.kobotoolbox.org` for the European Union Server, or your organization’s private server URL).

<p class="note">
    For more information about retrieving the server URL and project asset UID, see <a href="https://support.kobotoolbox.org/api.html">Getting started with the API</a>.
</p>

To retrieve the export link, follow these steps:

1. Open a new browser tab.
2. Replace your **server URL** and **project asset UID** in the following URL: `https://[server_url]/api/v2/assets/[project_asset_uid]/export-settings/`.
3. Open the webpage corresponding to the modified URL.
4. Scroll to the **CURRENT ENDPOINT** section.
5. Find the export setting that matches the named export you created in the first step.
6. Locate the `data_url_csv` and `data_url_xlsx` links, which are your project's synchronous export links.
7. Copy the link that best suits your needs (CSV or XLSX file).

![Retrieving synchronous export link](images/synchronous_exports/export_link.png)

<p class="note">
    <strong>Note:</strong> Repeat groups are exported as separate sheets in Excel files and are not included in CSV exports. If your project contains repeat groups, use the <code>data_url_xlsx</code> link.
</p>

## Connecting your data to an external application

After retrieving the synchronous export link, you can connect your data to your preferred external application. The method for integrating the synchronous export link will vary by application.

For example, you can:
* Connect KoboToolbox to [Microsoft Excel and Power BI](https://support.kobotoolbox.org/connect_excel_powerbi.html ) to create reports and dashboards.
* Connect KoboToolbox to [Google Sheets and Data Studio](https://support.kobotoolbox.org/connect_google.html) to analyze data and create interactive dashboards.

<p class="note">
  <strong>Note:</strong> Synchronous CSV exports use semicolons (;) as delimiters. When connecting your data to an external application, ensure that the application uses the correct delimiter.
</p>

### Authentication

Many external applications can connect to your KoboToolbox data. However, not all support **authenticated requests**, which are requests that carry credentials (e.g., the API key or username and password) so the server can verify the caller’s identity. If the external application does not support authenticated requests, it will only be able to reach resources that have been made **publicly accessible** through an anonymous export link.

To connect your project without authentication (e.g., to Google Sheets), you will need to ensure the "Anyone can view submissions made to this form" setting is checked in **SETTINGS > Sharing**.

<p class="note">
    For more information about project sharing, see <a href="https://support.kobotoolbox.org/project_sharing_settings.html">Sharing projects with project-level settings</a>.
</p>

For projects with sensitive or private data, the "Anyone can view submissions made to this form" option should remain unchecked. In these cases, consider using only applications that support authenticated requests.

When using applications that support authenticated requests, such as Power BI, you will be asked for basic authentication with your username and password or for a token (also called API Key) to access the data. Your API Key is located in your **ACCOUNT SETTINGS** under the **Security** tab.

<p class="note">
    For more information about the API Key, see <a href="https://support.kobotoolbox.org/api.html">Getting started with the API</a>.
</p>

## Limitations

To maintain server reliability, synchronous exports have the following limitations:

- **Data refresh interval:** Data in synchronous exports update every 5 minutes. Export requests made within this 5-minute window will not include new submission data received within the 5-minute interval.
- **Export completion time:** Exports must complete within 120 seconds. Projects with a large number of submissions or questions may fail. To avoid this, add a query constraint in the export settings to limit submissions or filter out unnecessary questions. Refer to this [Community Forum post](https://community.kobotoolbox.org/t/how-to-download-data-between-two-dates-from-date-to-date/25569/4) for guidance.

## Troubleshooting

<details>
  <summary><strong>Media URLs from older exports no longer work</strong></summary>
Users who rely on media URLs from older synchronous exports may notice that these links no longer work since <a href="https://support.kobotoolbox.org/migrating_api.html">API v1 was deprecated</a>.
<br><br> 
The affected URLs use the old format: 
<code>https://kc.kobotoolbox.org/media/original?media_file=...</code>
<br><br>
To fix this issue, re-create your synchronous exports with <strong>Include media URLs</strong> selected. The new export will include updated media URLs.
</details>
