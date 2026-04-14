# Google Sheets Backend Setup Guide

To manage your products via Google Sheets, follow these steps:

## 1. Create a Spreadsheet
Create a new Google Sheet with the following columns in exactly this order:

| Column | Name | Description |
|---|---|---|
| A | ID | Unique number for the product |
| B | Name | Name of the Saree |
| C | Price | Number (e.g., 5000) |
| D | Category | Kanchipuram, Banarasi, Cotton, etc. |
| E | Image 1 | Direct URL to image (.jpg / .png) |
| F | Image 2 | Second Image URL (Optional) |
| G | Image 3 | Third Image URL (Optional) |
| H | Description | Detailed description of the product |
| I | Stock | Current stock quantity |
| J | IsNew | TRUE if it's a new arrival, FALSE otherwise |

## 2. Share & Publish
1. Rename the tab to `Products`.
2. Click **File > Share > Publish to web**.
3. Select **Entire Document** and **Web Page**.
4. Click **Publish**.

## 3. Get the Sheet ID
Copy the long ID from your sheet's URL:
`https://docs.google.com/spreadsheets/d/` **[THIS_IS_YOUR_SHEET_ID]** `/edit#gid=0`

## 4. Update the Code
Open `src/utils/googleSheets.js` and replace the `SHEET_ID` constant:
```javascript
const SHEET_ID = 'YOUR_ID_HERE';
```

## Image Hosting
Use high-quality images from Unsplash or upload your own to a service like PostImages or ImgBB to get direct links.
