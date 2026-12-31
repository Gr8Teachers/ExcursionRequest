# Setting up the Excursion requests list (SharePoint list + Power Automate)

When a teacher clicks **Send for approval** in Step 6, the app sends the whole request to a Power Automate flow. The flow saves it as one row in a SharePoint list and emails the Head Teacher an **Open request** link. The Head Teacher opens the link, approves or declines in Step 6 and clicks **Send decision to teacher**. The same row is updated and the teacher is emailed the **whole request as a PDF** (signed proposal, risk assessment and every consent form, to take on the excursion) plus a link to the signed request.

This works the same way as the Annual Teacher Review. You do it once, and it takes about 20 minutes.

> **Licence:** the trigger *When an HTTP request is received* is a **Premium** connector. It's the same one the Annual Teacher Review flows use.

Until the two flow URLs are pasted into `src/app.html`, the app falls back to emailing the request file (the teacher attaches it by hand).

---

## 1. Create the SharePoint list

1. On your team's SharePoint site: **New → List → Blank list**, named **Excursion requests**.
2. Rename the built-in **Title** column to **Excursion**.
3. Add these columns (**+ Add column**). Use these exact names, so the flow mapping below is a straight match.

| Column name | Type |
|---|---|
| Token | Single line of text (hide from the view) |
| Stage | Single line of text |
| Open request | Single line of text (formatted as a link, part 5) |
| RequestID | Single line of text |
| Excursion date | Date and time (date only) |
| Departure time | Single line of text |
| Return time | Single line of text |
| Destination | Single line of text |
| Course | Single line of text |
| Class | Single line of text |
| Program | Single line of text |
| Class teacher | Single line of text |
| Teacher email | Single line of text |
| Skills team | Single line of text |
| Campus | Single line of text |
| Mode of transport | Single line of text |
| Number of students | Number |
| Consents collected | Number |
| Full-time teachers | Number |
| Part-time teachers | Number |
| Total cost | Currency |
| Charge per student | Currency |
| Gowrie Childcare | Single line of text |
| Alternative class | Single line of text |
| Contact on excursion | Single line of text |
| Risk assessment completed | Single line of text |
| Submitted on | Date and time (date only) |
| Head Teacher | Single line of text |
| HT decision | Single line of text |
| Decision date | Date and time (date only) |
| HT comments | Multiple lines of text (plain text) |
| Request JSON | Multiple lines of text (plain text, hide from the view) |

**Request JSON** is the whole request, compressed (proposal, risk assessment, consents and signatures). The app reloads it from here when someone opens a link. It isn't meant for reading.

Check the internal name of **Token**: column settings, then look for `Field=` in the address (usually `Token`).

**Permissions:** the flow's account writes every row. Give Head Teachers read access. The list holds student names, phone numbers, medical notes and signatures, so don't give teachers or students general access.

---

## 2. Submit flow

**make.powerautomate.com → Create → Instant cloud flow → Skip**, name it *Excursion requests: submit*.

### Step A: *When an HTTP request is received*
- **Who can trigger the flow:** Anyone
- Leave the schema empty (the app sends plain text).

### Step B: *Parse JSON*
- **Content:** `Body` from the trigger
- **Schema:**

```json
{
  "type": "object",
  "properties": {
    "token": { "type": "string" }, "stage": { "type": "string" }, "openLink": { "type": "string" },
    "sendEmail": { "type": "string" }, "emailTo": { "type": "string" }, "emailCc": { "type": "string" },
    "emailSubject": { "type": "string" }, "emailHtml": { "type": "string" }, "requestJson": { "type": "string" },
    "title": { "type": "string" }, "requestId": { "type": "string" }, "excursionDate": { "type": "string" },
    "departureTime": { "type": "string" }, "returnTime": { "type": "string" }, "destination": { "type": "string" },
    "course": { "type": "string" }, "className": { "type": "string" }, "program": { "type": "string" },
    "classTeacher": { "type": "string" }, "teacherEmail": { "type": "string" }, "skillsTeam": { "type": "string" },
    "campus": { "type": "string" }, "transport": { "type": "string" }, "numStudents": { "type": "string" },
    "consents": { "type": "string" }, "ftTeachers": { "type": "string" }, "ptTeachers": { "type": "string" },
    "totalCost": { "type": "string" }, "chargePerStudent": { "type": "string" }, "gowrie": { "type": "string" },
    "altClass": { "type": "string" }, "contact": { "type": "string" }, "riskAssessment": { "type": "string" },
    "submittedOn": { "type": "string" }, "headTeacher": { "type": "string" }, "decision": { "type": "string" },
    "decisionDate": { "type": "string" }, "htComments": { "type": "string" },
    "attachmentName": { "type": "string" }, "attachmentBase64": { "type": "string" }
  }
}
```

### Step C: SharePoint *Get items*
- **List Name:** Excursion requests
- **Filter Query:** `Token eq '@{body('Parse_JSON')?['token']}'` (use your Token column's internal name)
- **Top Count:** `1`

### Step D: *Condition*: `length(body('Get_items')?['value'])` **is greater than** `0`
- **If yes → Update item.** Id: `first(body('Get_items')?['value'])?['ID']`
- **If no → Create item.**

Map the same fields in both:

| List column | Parse JSON value |
|---|---|
| Excursion (Title) | title |
| Token | token |
| Stage | stage |
| Open request | openLink |
| Request JSON | requestJson |
| RequestID | requestId |
| Departure time, Return time | departureTime, returnTime |
| Destination, Course, Class, Program | destination, course, className, program |
| Class teacher, Teacher email | classTeacher, teacherEmail |
| Skills team, Campus, Mode of transport | skillsTeam, campus, transport |
| Gowrie Childcare, Alternative class | gowrie, altClass |
| Contact on excursion, Risk assessment completed | contact, riskAssessment |
| Head Teacher, HT decision, HT comments | headTeacher, decision, htComments |

**Dates and numbers** (Excursion date, Submitted on, Decision date, Number of students, Consents collected, Full-time teachers, Part-time teachers, Total cost, Charge per student) can be empty, and an empty value makes SharePoint reject the row. Use an expression for each one, for example:

```
if(empty(body('Parse_JSON')?['decisionDate']), null, body('Parse_JSON')?['decisionDate'])
```

(change `decisionDate` to `excursionDate`, `submittedOn`, `numStudents`, `consents`, `ftTeachers`, `ptTeachers`, `totalCost`, `chargePerStudent`).

### Step E: *Condition*: `sendEmail` **is equal to** `yes`
- **If yes → another Condition:** `attachmentName` **is not equal to** (leave the value empty)
  - **If yes → Office 365 Outlook, Send an email (V2)** with the PDF:
    - **To:** `emailTo`
    - **CC** (Advanced parameters): `emailCc`
    - **Subject:** `emailSubject`
    - **Body:** in code view (**</>**), replace everything with `@{body('Parse_JSON')?['emailHtml']}`
    - **Attachments** (Advanced parameters): **Name** = `attachmentName`; **Content** = expression `base64ToBinary(body('Parse_JSON')?['attachmentBase64'])`
  - **If no → Send an email (V2)** with the same To, CC, Subject and Body, and no attachment.

The app writes the email: to the Head Teacher (copied to the teacher) when a request is sent, and to the teacher (copied to the Head Teacher) when a decision is sent. Each email has the button to open the request. The decision email also carries the whole-request PDF: before sending an approval, the Head Teacher clicks **1. Save whole request as PDF**, saves it, then **2. Choose the saved PDF**. The PDF is only emailed, it isn't stored on the list.

### Step F: *Response* (after both Conditions)
- **Status Code:** `200`
- **Headers:** `Access-Control-Allow-Origin` = `*`
- **Body:** `{"ok": true}`

Without that header the app can't read the reply and shows "Could not send", even when the row was saved.

**Save**, open Step A again and copy the **HTTP POST URL**.

---

## 3. Fetch flow (opens a request from its link)

**Create → Instant cloud flow → Skip**, name it *Excursion requests: fetch*.

1. **When an HTTP request is received**: Who can trigger: Anyone.
2. **Parse JSON**: Content `Body`; Schema `{ "type": "object", "properties": { "token": { "type": "string" } } }`
3. **Condition**: `length(coalesce(body('Parse_JSON')?['token'], ''))` **is greater than or equal to** `30` (stops anyone fetching rows without a real link).
   - **If yes:** SharePoint **Get items** (List: Excursion requests; Filter Query `Token eq '@{body('Parse_JSON')?['token']}'`; Top Count `1`), then **Response**: Status `200`, Header `Access-Control-Allow-Origin` = `*`, Body: `value` from Get items.
   - **If no:** **Response**: Status `404`, Header `Access-Control-Allow-Origin` = `*`, Body `{"ok":false}`.
4. **Save** and copy the **HTTP POST URL**.

---

## 3b. Read-list flow (the Head Teacher opens requests from the list)

This works like **Import from MS List** in the Annual Teacher Review. The Head Teacher is **not emailed** when a teacher sends a request. Instead they click **Head Teacher: open from MS List** at the top of the app, see every request with its stage, and click one to open it at Step 6. They can also click **Open request** on a row of the list itself.

**Create → Instant cloud flow → Skip**, name it *Excursion requests: read list*.

1. **When an HTTP request is received**: Who can trigger: Anyone. Leave the schema empty.
2. SharePoint **Get items**: List = Excursions (your list); **Top Count** `500`.
3. **Response**: Status `200`, Header `Access-Control-Allow-Origin` = `*`, Body = `value` from Get items.
4. **Save** and copy the **HTTP POST URL**.

> **Keep this link private.** Anyone with it can read every request on the list. Don't put it in the app's code. Each Head Teacher pastes it into the app once (the first time they click **Head Teacher: open from MS List**), and it is saved only in their own browser.

Tip: in the list, make a view filtered to **Stage = Submitted for approval** so new requests stand out, or use **Alert me** on the list if you'd like a notification.

### Who gets emailed now

| When | Email |
|---|---|
| Teacher clicks **Send for approval** | None. The request appears on the list (Stage = Submitted for approval). |
| Head Teacher clicks **Send decision to teacher** | The teacher gets a link to the signed request. They open it and click **Save whole request as PDF** to take on the excursion. Nothing is attached. |

---

## 4. Connect the app

1. In this repository open `src/app.html` → **Edit** (pencil icon), search for `SUBMIT_URL`:

   ```js
   const SUBMIT_URL = '';
   const FETCH_URL = '';
   ```

2. Paste the submit flow URL and the fetch flow URL between the quotes, and commit.
3. Rebuild `index.html` (`python3 src/build.py`), or ask Claude to paste the URLs in and rebuild.

> The URLs work like keys: anyone who has them can add rows, and they are visible in the page source. Each link only opens its own row, because the fetch flow needs the request's 40-character token.

---

## 5. "Open request" as a clickable link in the list

Column heading ▾ → **Column settings → Format this column → Advanced mode**, paste and **Save**:

```json
{
  "$schema": "https://developer.microsoft.com/json-schemas/sp/v2/column-formatting.schema.json",
  "elmType": "a",
  "txtContent": "=if(@currentField == '', '', 'Open request')",
  "attributes": { "href": "@currentField", "target": "_blank" },
  "style": { "font-weight": "600" }
}
```

---

## 6. Test

1. Fill in a test excursion through Step 5. In Step 6 enter your own email as "Your email, for the reply" and click **Send for approval**. You should see *"Sent. The request is on the list and the Head Teacher has been emailed a link."*
2. Check the list (Stage = Submitted for approval) and the email.
3. Click **Open request** in the email. The app opens the request at Step 6.
4. Approve, sign and click **Send decision to teacher**. The same row changes to Approved (no duplicate) and the teacher's email arrives.
5. Delete the test row.

## How it behaves

- The whole request, including student consents, goes up when the teacher sends it. Consents collected after sending go up if the teacher clicks **Send for approval** again (the same row is updated).
- Opening a link replaces the excursion on that device. If the device has an excursion that hasn't been sent yet, the app asks first.
- **Request JSON** is compressed. A class of 20 with signatures is usually well under the 63,999-character limit for a multiple-lines column.

## Approval email with the whole-request PDF (added 31 Dec 2026)

When the Head Teacher sends **Approved**, the app builds the whole request (proposal, risk assessment and every consent form) as one PDF. It sends the PDF in `attachmentName` and `attachmentBase64`. For Not approved and Pending these are empty.

In the submit flow, open the teacher email step (**Send an email (V2)** in Condition 1). Under **Advanced parameters**, show **Attachments**, click **Switch to input entire array** (the small T icon), and paste:

```
if(empty(body('Parse_JSON')?['attachmentBase64']), json('[]'), createArray(addProperty(addProperty(json('{}'), 'Name', body('Parse_JSON')?['attachmentName']), 'ContentBytes', body('Parse_JSON')?['attachmentBase64'])))
```

With no PDF this gives an empty list, so the Not approved and Pending emails still send. The PDF tools load from `lib/` next to index.html, or from jsDelivr as a fallback.
