# Grouping questions in XLSForm
**Last updated:** <a href="https://github.com/kobotoolbox/docs/blob/2e34c7ebd7b11ebe29d6f95fe0dc65854fc61a96/source/grouping_questions_xls.md" class="reference">12 Dec 2026</a>

Grouping questions in XLSForm helps organize related content into clear, structured sections, improving form layout and navigation. For example, you can group all demographic questions into one section.

XLSForm makes it easy to create groups and [nested groups](https://support.kobotoolbox.org/grouping_questions_xls.html#nested-groups), and to apply [skip logic](https://support.kobotoolbox.org/grouping_questions_xls.html#applying-skip-logic-to-question-groups) to entire question groups. Group-level skip logic streamlines the respondent's experience by showing only relevant sections based on previous answers.

This article covers the following topics:

- Creating question groups and nested groups in XLSForm
- Displaying all grouped questions on a single page
- Adding skip logic to question groups

<p class="note">
<strong>Note:</strong> This article focuses on grouping questions in <a href="https://support.kobotoolbox.org/getting_started_xlsform.html">XLSForm</a>. To learn about grouping questions in the KoboToolbox Formbuilder, see <a href="https://support.kobotoolbox.org/group_repeat.html">Groups and repeat groups in the Formbuilder</a>.
</p>

## Creating a question group

To create a question group in XLSForm:

1.  In the `type` column of the survey worksheet, enter `begin_group` to indicate the start of the group.
2.  In the `name` column of the `begin_group` row, enter the unique identifier for the group.
3.  In the `label` column, enter the title of the group as you want it displayed in the form. The label is optional and can be left blank.
4.  Enter each question of the group in its own row, as you normally would.
5.  In a new row after the grouped questions, enter `end_group` in the `type` column to indicate the end of the group.
    - In the `end_group` row, leave the `name` and `label` columns blank.
  
<p class="note">
<strong>Note:</strong> Group names in the <code>name</code> column must be unique and must not duplicate any question name.
</p>

**survey worksheet**

| type | name | label |
| :--- | :--- | :--- |
| **begin_group** | personal_info | Section A: Personal Information |
| text | name | What is your name? |
| integer | age | How old are you? |
| select_one yn | married | Are you married? |
| **end_group** | | |
| survey |

### Nested groups

Nested groups are groups of questions inside another group of questions. Nested groups can be used to create a hierarchical structure within your XLSForm. For example, you can include a group of questions about a child inside a larger group of questions about the household.

When creating multiple groups, ensure that each `begin_group` row has a corresponding `end_group` row. If the number of `begin_group` rows does not match the number of `end_group` rows, the form will generate an error, preventing it from functioning properly during preview or deployment.

**survey worksheet**

| type | name | label |
| :--- | :--- | :--- |
| **begin_group** | personal_info | Section A: Personal Information |
| text | name | What is your name? |
| integer | age | How old are you? |
| select_one yn | married | Are you married? |
| **begin_group** | education | Education |
| select_one yn | student | Are you currently a student? |
| select_one edu | education_level | What is the highest level of education you have completed? |
| **end_group** | | |
| **end_group** | | |
| survey |

### Repeat groups

In XLSForm, question groups can be repeated to collect the same set of responses multiple times within a form. This is useful when gathering similar information about multiple people, items, or events. Repeated groups are called **repeat groups**.

<p class="note">
  To learn more about setting up repeating groups of questions in XLSForm, see <a href="https://support.kobotoolbox.org/repeat_groups_xls.html">Repeat groups in XLSForm</a>.
</p>

## Appearance settings for question groups

You can customize how question groups are displayed during data collection by defining their appearance in XLSForm. For example, you can display grouped questions together on a single page or control whether groups can be collapsed or expanded.

The available appearances and their behavior depend on whether you are collecting data using <a href="https://support.kobotoolbox.org/data_collection_kobocollect.html" class="reference">KoboCollect</a> or <a href="https://support.kobotoolbox.org/data_through_webforms.html" class="reference">web forms</a>.

| **Appearance** | **Description** | **Compatibility** |
| :--- | :--- | :--- |
| `field-list` | Displays all questions within a group on the same page. Requires the `pages` theme in web forms to create separate pages. | Web forms and KoboCollect |
| `compact` | Collapses the question group by default. Respondents can expand it to view and answer the questions. | Web forms only |
| `no-collapse` | Keeps the question group expanded and prevents respondents from collapsing it. | Web forms only |
| `no-print` | Excludes the question group from the printed version of the form without affecting its visibility during data collection. | Web forms only |
| `w1`, `w2`, `w3`, etc. | Defines the relative width of the question group when using the <a href="https://support.kobotoolbox.org/form_style_xls.html" class="reference">Grid theme</a>. | Web forms only |

### Displaying grouped questions on the same page

By default, KoboCollect displays each question on a separate screen, while web forms display all questions on a single page.

To display grouped questions together on a separate page:

1. In the `survey` worksheet, add an `appearance` column.
2. In the `appearance` column, enter `field-list` in the `begin_group` row.

**survey worksheet**

| type | name | label | appearance |
| :--- | :--- | :--- | :--- |
| begin_group | personal_info | Section A: Personal Information | **field-list** |
| text | name | What is your name? | |
| integer | age | How old are you? | |
| select_one yn | married | Are you married? | |
| end_group | | | |
| survey |

When collecting data using web forms, you must also apply the <a href="https://support.kobotoolbox.org/form_style_xls.html" class="reference">pages theme</a> to divide the form into separate pages. To do this:

1. In the `settings` worksheet, add a `style` column.
2. In the second cell of the `style` column, enter `pages`.

**settings worksheet**

| style |
| :--- |
| pages |
| settings |

<p class="note">
  <strong>Note:</strong> The <code>field-list</code> appearance can be applied to both question groups and <a href="https://support.kobotoolbox.org/repeat_groups_xls.html" class="reference">repeat groups</a>.
</p>

## Applying skip logic to question groups

Applying skip logic to question groups ensures that only relevant sections appear based on earlier responses. For example, in a household survey, you can use skip logic to show a group of questions for the head of household only when a previous question identifies the respondent as such. This makes the form easier to navigate and more responsive to user input.

To [apply skip logic](https://support.kobotoolbox.org/skip_logic_xls.html) to question groups in XLSForm, use the same approach as you would for individual questions:
1.  Add a `relevant` column to your `survey` worksheet.
2.  In the `relevant` column for the `begin_group` row, enter the condition that determines when the group should be shown.
3.  If the condition is met, the entire group will be displayed. If not, the group will be hidden.

This helps control the flow of your form so that only relevant sections appear based on earlier responses, making the form more streamlined and responsive to user input.

<p class="note">
<strong>Note:</strong> Skip logic can be applied both for question groups and <a href="https://support.kobotoolbox.org/repeat_groups_xls.html">repeat groups</a>. To learn more about skip logic in XLSForm, see <a href="https://support.kobotoolbox.org/skip_logic_xls.html">Adding skip logic in XLSForm</a>.
</p>
