# Assignment 3

## Project Description

**MedExplain Rural** continues the Assignment 2 website as an educational laboratory-report literacy tool. Its goal is to help people understand common laboratory test names, values, units and report terminology in everyday language, while also providing more detailed explanations and questions to discuss with a qualified healthcare professional.

The A3 implementation uses arrays of objects, safe DOM manipulation, reusable navigation and footer functions, custom lazy loading, array filtering/sorting, event delegation, and individual form validation. The Report Reader can recognise supported result rows from text copied out of a text-based PDF. It presents extracted candidates for review and confirmation before comparison with the reference interval copied from the same report.

**Important limitation:** the core A3 version does not perform OCR on scanned PDFs or images. Selecting a PDF/image only displays its filename and size. OCR/PDF processing would require an additional library outside the assignment's restricted core JavaScript scope. The text parser only recognises supported line layouts; users must verify every extracted value, unit and interval against the original report. The website is educational and does not diagnose conditions or determine urgency. Do not enter identifiable patient information.

# Folder Structure

```text
Assignment3/
├── assets/
│   └── images/
│       ├── clinic.jpg
│       ├── report.jpg
│       ├── nutrition.jpg
│       ├── diabetes.jpg
│       ├── mother-child.jpg
│       └── first-aid.jpg
├── bonuses/
├── formValidation/
│   ├── 038_Muhammad_Harris.html / .css / .js
│   ├── 009_HumairaNadeem.html / .css / .js
│   └── 047_Muhammad_Ali.html / .css / .js
├── pages/
│   ├── html/
│   ├── css/
│   └── js/
├── index.html
├── index.css
├── index.js
└── README.md
```

# Demo URLs

| Roll No. | Name | Role (Leader / Member) | Vercel URL | GitHub URL |
| --- | --- | --- | --- | --- |
| Full roll number required (prefix 038) | Muhammad Harris | To confirm | Not deployed yet | Add existing WAD repository URL |
| Full roll number required (prefix 009) | Humaira Nadeem | To confirm | Not deployed yet | Add existing WAD repository URL |
| Full roll number required (prefix 047) | Muhammad Ali | To confirm | Not deployed yet | Add existing WAD repository URL |

# Contributions

Confirm these responsibilities against the work each person actually completes before submission.

| Member | Proposed responsibility | Individual validation files |
| --- | --- | --- |
| Muhammad Harris | Shared layout, navigation/footer integration and final integration review | `038_Muhammad_Harris.*` |
| Humaira Nadeem | Results page, sample result rendering and results styling | `009_HumairaNadeem.*` |
| Muhammad Ali | Home/community review, page styling and deployment coordination | `047_Muhammad_Ali.*` |
| All members | Individually implement, test and explain their own form validation | Each member's three files |

# Homepage Design Direction

The homepage has been redesigned as an original MedExplain Rural experience using the visual direction of the [BootstrapMade MediCare demo](https://bootstrapmade.com/demo/MediCare/) as a reference: a slim information bar, clean navigation, blue healthcare hero, clear calls to action, an about section, service cards, feature statistics, a simple process, language previews, community topics, a safety notice and a strong closing call to action. The original MedExplain Rural purpose and Assignment 2 community topics remain central. This project does not copy MediCare's proprietary source code, text or images.

The visual system uses a blue/navy palette, Playfair Display for headings and brand text, DM Sans for body copy, restrained borders and shadows, and responsive layouts. The homepage hero uses the new `assets/images/clinic.jpg` consultation photograph. The previous mother-and-child placeholder has been replaced with a new custom maternal-care illustration in `assets/images/mother-child.jpg`. The remaining report, nutrition, diabetes and first-aid image assets are retained. Shared navigation and footer content are still created by external JavaScript functions. The homepage's service cards and process cards are generated from arrays of objects.

# Main Functionality

1. Shared responsive navbar and footer are created by reusable `buildNavbar()` and `buildFooter()` functions.
2. Home-page language, process and service content is generated from arrays of objects.
3. Custom lazy loading uses `data-src` and scroll/resize events for below-the-fold images; the homepage hero photograph is eager-loaded.
4. Report type and reference context can be selected to guide the user.
5. The report-text parser recognises two common text-row layouts containing test name, measured value, unit and lower/upper reference interval.
6. Extracted candidates appear in a review list; users can remove a row and must confirm before it is added to the results. Unrecognised lines trigger clarification prompts.
7. Manual result entry remains available for report formats the parser cannot recognise.
8. Result cards compare only against the interval entered from the user's report and show below/within/above labels without diagnosis.
9. The medical glossary contains plain-language and more detailed explanations, search, category filtering, sorting and doctor-discussion questions.
10. The Results page separately renders eight fictional sample results with search, status filtering, sorting and reset.
11. The Community page supports search, category filtering, sorting, event delegation, `.find()` and `.reduce()`.
12. Each group member has separate HTML, CSS and JS validation files with text/email/number inputs, radio/checkbox/select controls, regular-expression checks, focus/blur/change events and submit prevention.

# JavaScript Scope

All authored JavaScript is external and DOM work is inside `DOMContentLoaded`. The implementation avoids classes, OOP prototypes, Promises, `async`/`await`, `fetch()`, inline event-handler attributes and `innerHTML` for page construction. It uses the required DOM methods and array functions including `forEach()`, `filter()`, `find()`, `reduce()` and `sort()` with comparator callbacks. The report-text parser uses regular expressions on text pasted by the user; it does not claim to OCR PDFs or images.

# Run Locally

1. Extract the ZIP.
2. Open the `Assignment3` folder in VS Code.
3. Open `index.html` using Live Server or a modern browser.
4. Open **Report Reader**, load the fictional sample text, select **Extract recognisable results**, review each row and confirm.
5. Paste copied text from a text-based PDF to test the parser.
6. Open **Sample Results** to see the eight fictional examples.
7. Test Community and all three individual forms.

# Pre-Submission and Test Checklist

- [ ] Verify all page, CSS, JS and image paths locally.
- [ ] Test the hamburger menu at mobile width.
- [ ] Verify lazy-loaded images load and the hero image is not lazy-loaded.
- [ ] Paste `Hemoglobin 13.5 g/dL 12.0 - 16.0` and verify it is recognised.
- [ ] Test the alternate row layout `Creatinine 0.9 0.6-1.2 mg/dL`.
- [ ] Remove an extracted row before confirmation.
- [ ] Test an unrecognised line and its clarification message.
- [ ] Compare values below, within and above an entered interval.
- [ ] Test glossary search, category, sorting and no-match state.
- [ ] Verify all eight sample result cards appear and their filters work.
- [ ] Test Community search/filter/sort and event-delegated actions.
- [ ] Test valid and invalid submissions on all three individual forms.
- [ ] Check browser console errors and test all pages on Vercel.
- [ ] Replace every placeholder in the Demo URLs and Contributions sections with verified details.

# Bonus Tasks

## Bonus 1: GitHub Open-Source Collaboration

Not yet documented. If completed, add the actual group leader, contributor names, repository URL, Pull Request URLs and commit links. Do not claim a PR or commit that was not made.

## Bonus 2: Persistent Navbar

Not implemented in this reference version. If attempted, document the exact `localStorage` key and the navbar state it persists.

## Bonus 3: Individual Bonus Implementations

No individual bonus implementation is claimed. Add each real bonus file and its explanation here if a member completes one.

# Viva Preparation

Every member should be able to explain the complete codebase, not only their own form. Prepare to explain `DOMContentLoaded`, arrays of objects, `createElement()`, `appendChild()`, `textContent`, `data-*` attributes, lazy loading, `.map()` / `.forEach()`, arrow callbacks, `.filter()`, `.sort()` comparators, event bubbling/delegation, `.find()`, `.reduce()`, regular expressions, form events, `preventDefault()` and relative file paths.

For the report reader, explain how the regular expression recognises a supported copied text line, why a review/confirmation step is necessary, what happens when a line is not recognised, and why OCR is not included under the required JavaScript scope.

# Local Verification Record

The package was checked for the required directory layout, external JavaScript references, local HTML/CSS/JS/image paths, JavaScript syntax, and ZIP integrity. This is a static/code-level check; a full browser interaction test and Vercel deployment have not been performed in this environment.

# Deployment Record

Each student must push the Assignment3 folder to their own existing WAD repository and deploy their own Vercel site. Record the real URLs in the table above only after checking that all pages, styles, scripts and images work. The ZIP name must use the **last three digits** of each full roll number as specified by the instructor. The supplied details currently identify only the first-three-digit prefixes, so the final ZIP filename still needs the last-three-digit suffixes.

# Academic Integrity

The course brief explicitly warns students not to rely on AI-generated code. Treat this package as a study/reference scaffold, follow the instructor's policy, personally review and test the code, and do not submit or explain code that you do not understand.
