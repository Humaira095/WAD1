// Manual report-entry demonstration and plain-language glossary.
// Values are compared only with the reference interval entered by the user.
document.addEventListener("DOMContentLoaded", function () {
  var glossary = [
    {name:"Albumin", aliases:"serum albumin protein", category:"Liver", simple:"Albumin is a protein made mainly by the liver and carried in the blood.", detail:"Clinicians may consider albumin when reviewing nutrition, liver function, kidney-related protein loss and fluid balance. One result alone cannot identify the cause of a change.", question:"What could affect my albumin result, and does it need to be reviewed with other tests?"},
    {name:"ALT", aliases:"alanine aminotransferase liver enzyme", category:"Liver", simple:"ALT is an enzyme found mostly in liver cells.", detail:"A blood test can measure ALT. A higher result can occur for several reasons; clinicians interpret it with symptoms, medicines, history and other liver tests.", question:"How should my ALT be interpreted alongside my other liver tests?"},
    {name:"AST", aliases:"aspartate aminotransferase liver enzyme", category:"Liver", simple:"AST is an enzyme found in the liver and several other tissues, including muscle.", detail:"AST is not specific to the liver by itself. A clinician may compare it with ALT and other findings to understand the pattern.", question:"What does the AST result mean when compared with ALT and my other results?"},
    {name:"Bilirubin", aliases:"total direct indirect jaundice pigment", category:"Liver", simple:"Bilirubin is a yellow pigment formed when the body breaks down old red blood cells.", detail:"The liver processes bilirubin. Total and direct bilirubin measurements may help clinicians assess certain liver, bile-duct or blood-related patterns, but the result needs context.", question:"Is my bilirubin result being considered with the direct and indirect measurements?"},
    {name:"CBC", aliases:"complete blood count full blood count FBC", category:"Blood count", simple:"A CBC is a group of blood measurements, not just one test.", detail:"It commonly includes red blood cells, white blood cells, hemoglobin, hematocrit and platelets. The pattern can help a clinician decide whether more assessment is needed.", question:"Which part of my CBC is important, and how do the parts fit together?"},
    {name:"Cholesterol", aliases:"total cholesterol lipid profile", category:"Heart health", simple:"Cholesterol is a waxy substance carried in the blood. The body uses it, but the pattern of blood fats matters for health assessment.", detail:"A lipid profile may include total cholesterol, LDL, HDL and triglycerides. Clinicians interpret the full pattern with personal risk factors rather than one number alone.", question:"Can we review my complete lipid profile and what each number means?"},
    {name:"Creatinine", aliases:"serum creatinine renal kidney", category:"Kidney", simple:"Creatinine is a waste product from normal muscle activity that is removed from the blood by the kidneys.", detail:"Blood creatinine is used when assessing kidney function. Muscle mass, age, medicines and other factors can affect interpretation; it is often considered with eGFR and previous results.", question:"How does my creatinine compare with previous tests, and what is my eGFR?"},
    {name:"CRP", aliases:"C reactive protein inflammation marker", category:"Inflammation", simple:"CRP is a protein that can rise when there is inflammation somewhere in the body.", detail:"CRP is a non-specific marker. It does not identify the location or exact cause of inflammation and must be interpreted with symptoms and other findings.", question:"What might explain this CRP result, and is any follow-up needed?"},
    {name:"eGFR", aliases:"estimated glomerular filtration rate kidney filtration", category:"Kidney", simple:"eGFR is an estimate of how well the kidneys filter waste from the blood.", detail:"It is usually calculated using blood creatinine and other information. It is an estimate, not a direct measurement, and trends over time can matter.", question:"What does my eGFR mean, and should it be compared with earlier results?"},
    {name:"Glucose", aliases:"blood sugar fasting random fasting glucose", category:"Glucose", simple:"Glucose is sugar in the blood and an important source of energy.", detail:"A glucose result depends on whether the test was fasting, after a meal or taken at another time. The test type, timing and clinical context matter.", question:"Was this glucose test fasting or non-fasting, and what does that mean for interpretation?"},
    {name:"HbA1c", aliases:"glycated hemoglobin average blood sugar", category:"Glucose", simple:"HbA1c gives an estimate of average blood glucose over roughly the previous two to three months.", detail:"It measures how much glucose is attached to hemoglobin. Some conditions affecting red blood cells can influence the result, so clinicians consider the person's context.", question:"How does my HbA1c relate to my other glucose tests and health history?"},
    {name:"Hematocrit", aliases:"HCT packed cell volume PCV", category:"Blood count", simple:"Hematocrit is the percentage of blood volume made up by red blood cells.", detail:"It is commonly included in a CBC. Hydration and other factors can influence it, and it is interpreted with hemoglobin and the rest of the blood count.", question:"How does my hematocrit fit with my hemoglobin and red blood cell results?"},
    {name:"Hemoglobin", aliases:"Hb haemoglobin oxygen carrying protein", category:"Blood count", simple:"Hemoglobin is the protein inside red blood cells that carries oxygen around the body.", detail:"A hemoglobin result is one part of a blood count. Age, pregnancy, altitude, medical history and the laboratory's interval can affect interpretation.", question:"How should my hemoglobin be interpreted with my other blood-count results?"},
    {name:"HDL cholesterol", aliases:"high density lipoprotein good cholesterol", category:"Heart health", simple:"HDL is a particle that carries cholesterol in the blood and is one part of a lipid profile.", detail:"HDL is considered alongside LDL, triglycerides, total cholesterol and other risk factors. A single HDL number does not describe overall heart health.", question:"What does my HDL mean as part of my full lipid profile?"},
    {name:"LDL cholesterol", aliases:"low density lipoprotein", category:"Heart health", simple:"LDL is a particle that carries cholesterol through the bloodstream.", detail:"LDL is one measure used in cardiovascular risk assessment. The interpretation and any treatment decisions depend on the overall clinical picture.", question:"What LDL level is appropriate for my personal risk profile?"},
    {name:"Lymphocytes", aliases:"white blood cell differential immune cells", category:"Blood count", simple:"Lymphocytes are a type of white blood cell involved in the immune system.", detail:"They may be reported as a percentage or an absolute count in a white-cell differential. Both the number and the wider blood-count pattern can matter.", question:"Is this a percentage or an absolute lymphocyte count, and how should I read it?"},
    {name:"MCV", aliases:"mean corpuscular volume red cell size", category:"Blood count", simple:"MCV describes the average size of red blood cells.", detail:"It is part of a CBC and helps classify red-cell patterns. It is interpreted with hemoglobin, other red-cell measurements and the person's context.", question:"What does my MCV suggest when considered with the rest of my CBC?"},
    {name:"Neutrophils", aliases:"white blood cell differential", category:"Blood count", simple:"Neutrophils are white blood cells that help the body respond to infections and other inflammation.", detail:"A report may show neutrophils as a percentage or an absolute count. The meaning depends on the full blood count, symptoms and clinical history.", question:"Does my report show a neutrophil percentage or an absolute count?"},
    {name:"Platelets", aliases:"thrombocytes clotting", category:"Blood count", simple:"Platelets are tiny blood components that help form clots and stop bleeding.", detail:"Platelet count is part of a CBC. A clinician considers the degree of change, previous counts, medicines, symptoms and other blood results.", question:"Is my platelet count a new change, and does it need repeat testing?"},
    {name:"Potassium", aliases:"K electrolyte", category:"Electrolytes", simple:"Potassium is an electrolyte that helps nerves, muscles and the heart work properly.", detail:"Both high and low potassium results can matter. Collection or sample-handling issues may sometimes affect a result, so a clinician decides whether confirmation is needed.", question:"Does this potassium result need confirmation or review with my medicines and kidney tests?"},
    {name:"Reference interval", aliases:"reference range normal range lab range", category:"Report terms", simple:"A reference interval is the range a laboratory prints as a comparison guide for a particular test.", detail:"Intervals can vary between laboratories and may depend on age, sex, pregnancy status, method and other factors. Use the interval printed on the same report line.", question:"Is this the correct reference interval for my age and circumstances?"},
    {name:"Sodium", aliases:"Na electrolyte", category:"Electrolytes", simple:"Sodium is an electrolyte that helps regulate the body's fluid balance and supports nerve and muscle function.", detail:"Sodium is interpreted with hydration, medicines, kidney function and the wider clinical picture. A number alone does not explain why it changed.", question:"What factors could affect my sodium result, and should it be checked again?"},
    {name:"TSH", aliases:"thyroid stimulating hormone", category:"Hormones", simple:"TSH is a hormone signal from the brain that tells the thyroid gland to make thyroid hormones.", detail:"TSH is commonly used when assessing thyroid function. Clinicians may review it with free T4, symptoms, medicines and the reason the test was ordered.", question:"Should my TSH be considered together with free T4?"},
    {name:"Triglycerides", aliases:"blood fats lipid profile", category:"Heart health", simple:"Triglycerides are a type of fat carried in the blood and measured in a lipid profile.", detail:"Food timing, alcohol, health conditions and medicines can affect triglycerides. Clinicians interpret them with the other lipid results and the test conditions.", question:"Was my lipid test fasting, and how does that affect triglyceride interpretation?"},
    {name:"Urea / BUN", aliases:"blood urea nitrogen kidney waste", category:"Kidney", simple:"Urea is a waste product formed when the body processes protein. BUN measures the nitrogen part of urea.", detail:"It is one measurement clinicians may review when assessing kidney function and hydration. It is not interpreted by itself.", question:"How does my urea or BUN result fit with creatinine and eGFR?"},
    {name:"Urinalysis", aliases:"urine test dipstick microscopy", category:"Urine", simple:"Urinalysis is a group of checks performed on a urine sample.", detail:"It may include appearance, concentration, blood, protein, glucose, ketones, cells and other findings. The exact components depend on the test ordered.", question:"Which urinalysis findings were present, and do they need confirmation?"},
    {name:"White blood cells", aliases:"WBC leukocytes", category:"Blood count", simple:"White blood cells are immune-system cells that help the body respond to infections and other challenges.", detail:"The total count and the different white-cell types can be reported. Changes have many possible explanations and are interpreted with symptoms and other results.", question:"Does my total white-cell count or the differential need follow-up?"}
  ];

  var enteredResults = [];
  var nextId = 1;
  var fileInput = document.getElementById("report-file");
  var fileFeedback = document.getElementById("file-feedback");
  var entryForm = document.getElementById("result-entry-form");
  var testName = document.getElementById("test-name");
  var termPreview = document.getElementById("term-preview");
  var resultsHost = document.getElementById("entered-results");
  var emptyMessage = document.getElementById("entered-empty");
  var entryFeedback = document.getElementById("entry-feedback");
  var glossaryGrid = document.getElementById("glossary-grid");
  var glossarySearch = document.getElementById("glossary-search");
  var glossaryCategory = document.getElementById("glossary-category");
  var glossarySort = document.getElementById("glossary-sort");
  var reportText = document.getElementById("report-text");
  var extractionReview = document.getElementById("extraction-review");
  var clarificationBox = document.getElementById("clarification-box");
  var extractFeedback = document.getElementById("extract-feedback");
  var parsedRows = [];

  function findTerm(name) {
    var normalized = name.toLowerCase().trim();
    return glossary.find(function (term) {
      return term.name.toLowerCase() === normalized || term.aliases.toLowerCase().split(" ").indexOf(normalized) !== -1 || term.aliases.toLowerCase().indexOf(normalized) !== -1;
    });
  }

  function showTermPreview() {
    var term = findTerm(testName.value);
    termPreview.textContent = "";
    if (term) {
      var heading = document.createElement("strong");
      heading.textContent = term.name + " — " + term.category;
      var simple = document.createElement("p");
      simple.textContent = term.simple;
      var detail = document.createElement("p");
      detail.textContent = term.detail;
      termPreview.appendChild(heading);
      termPreview.appendChild(simple);
      termPreview.appendChild(detail);
    } else if (testName.value.trim() !== "") {
      var unknownHeading = document.createElement("strong");
      unknownHeading.textContent = "No glossary entry found for this exact term.";
      var unknownText = document.createElement("p");
      unknownText.textContent = "You can still compare the value with the interval printed by the laboratory. Ask the ordering clinician to explain this test; do not guess its meaning.";
      termPreview.appendChild(unknownHeading);
      termPreview.appendChild(unknownText);
    } else {
      var defaultHeading = document.createElement("strong");
      defaultHeading.textContent = "Term explanation will appear here.";
      var defaultText = document.createElement("p");
      defaultText.textContent = "Enter a test name to see whether MedExplain has a plain-language glossary entry for it.";
      termPreview.appendChild(defaultHeading);
      termPreview.appendChild(defaultText);
    }
  }

  function setError(id, message) {
    document.getElementById(id + "-error").textContent = message;
    document.getElementById(id).classList.toggle("invalid", message !== "");
  }

  function validateEntry() {
    var valid = true;
    var name = testName.value.trim();
    var valueText = document.getElementById("measured-value").value;
    var unit = document.getElementById("result-unit").value.trim();
    var lowText = document.getElementById("range-low").value;
    var highText = document.getElementById("range-high").value;
    var value = Number(valueText);
    var low = Number(lowText);
    var high = Number(highText);

    setError("test-name", name === "" ? "Enter the test name as printed on the report." : "");
    setError("measured-value", valueText === "" || !isFinite(value) ? "Enter a valid numeric result." : "");
    setError("result-unit", unit === "" ? "Enter the unit exactly as printed (for example, mg/dL)." : "");
    setError("range-low", lowText === "" || !isFinite(low) ? "Enter the laboratory's lower limit." : "");
    setError("range-high", highText === "" || !isFinite(high) ? "Enter the laboratory's upper limit." : "");

    if (name === "" || valueText === "" || !isFinite(value) || unit === "" || lowText === "" || !isFinite(low) || highText === "" || !isFinite(high)) {
      valid = false;
    }
    if (valid && low >= high) {
      setError("range-low", "The lower limit must be smaller than the upper limit.");
      setError("range-high", "Check the upper limit; it must be greater than the lower limit.");
      valid = false;
    }
    return valid;
  }

  function getStatus(value, low, high) {
    if (value < low) return "below";
    if (value > high) return "above";
    return "within";
  }

  function statusText(status) {
    if (status === "below") return "Below the entered lab interval";
    if (status === "above") return "Above the entered lab interval";
    return "Within the entered lab interval";
  }

  function renderEnteredResults() {
    resultsHost.textContent = "";
    enteredResults.forEach(function (item) {
      var card = document.createElement("article");
      card.className = "entered-result-card";
      var top = document.createElement("div");
      top.className = "entered-result-top";
      var title = document.createElement("h3");
      title.textContent = item.name;
      var badge = document.createElement("span");
      badge.className = "reader-status status-" + item.status;
      badge.textContent = statusText(item.status);
      top.appendChild(title);
      top.appendChild(badge);

      var value = document.createElement("p");
      value.className = "entered-value";
      value.textContent = item.value + " " + item.unit;
      var range = document.createElement("p");
      range.className = "entered-range";
      range.textContent = "Reference interval entered: " + item.low + "–" + item.high + " " + item.unit;
      var note = document.createElement("p");
      note.className = "plain-note";
      if (item.status === "within") {
        note.textContent = "This value falls inside the interval you entered from the report. It does not by itself confirm that everything is healthy.";
      } else {
        note.textContent = "This value falls outside the interval you entered. It does not identify a cause or diagnose a condition. Ask the clinician who ordered the test to interpret it in context.";
      }
      var term = findTerm(item.name);
      var explanation = document.createElement("p");
      explanation.className = "term-explanation";
      explanation.textContent = term ? term.simple : "A plain-language explanation is not available in this glossary. Ask the ordering clinician what this test measures.";
      var actions = document.createElement("div");
      actions.className = "entered-card-actions";
      var remove = document.createElement("button");
      remove.type = "button";
      remove.className = "button secondary small-button";
      remove.dataset.resultId = String(item.id);
      remove.textContent = "Remove result";
      actions.appendChild(remove);
      card.appendChild(top);
      card.appendChild(value);
      card.appendChild(range);
      card.appendChild(note);
      card.appendChild(explanation);
      card.appendChild(actions);
      resultsHost.appendChild(card);
    });
    emptyMessage.hidden = enteredResults.length !== 0;
    document.getElementById("entered-total").textContent = enteredResults.length;
    document.getElementById("entered-within").textContent = enteredResults.filter(function (item) { return item.status === "within"; }).length;
    document.getElementById("entered-below").textContent = enteredResults.filter(function (item) { return item.status === "below"; }).length;
    document.getElementById("entered-above").textContent = enteredResults.filter(function (item) { return item.status === "above"; }).length;
    document.getElementById("reader-summary").textContent = enteredResults.length ? "Showing " + enteredResults.length + " manually entered result(s)." : "Your entered result cards will appear here.";
  }

  function renderGlossary(items) {
    glossaryGrid.textContent = "";
    items.forEach(function (term) {
      var card = document.createElement("article");
      card.className = "glossary-card";
      var category = document.createElement("span");
      category.className = "glossary-category";
      category.textContent = term.category;
      var heading = document.createElement("h3");
      heading.textContent = term.name;
      var simple = document.createElement("p");
      simple.className = "glossary-simple";
      simple.textContent = term.simple;
      var details = document.createElement("details");
      var summary = document.createElement("summary");
      summary.textContent = "More detail and a question for your doctor";
      var detail = document.createElement("p");
      detail.textContent = term.detail;
      var question = document.createElement("p");
      question.className = "doctor-question";
      var strong = document.createElement("strong");
      strong.textContent = "You could ask: ";
      question.appendChild(strong);
      question.appendChild(document.createTextNode(term.question));
      details.appendChild(summary);
      details.appendChild(detail);
      details.appendChild(question);
      card.appendChild(category);
      card.appendChild(heading);
      card.appendChild(simple);
      card.appendChild(details);
      glossaryGrid.appendChild(card);
    });
    document.getElementById("glossary-count").textContent = "Showing " + items.length + " of " + glossary.length + " glossary terms.";
    document.getElementById("glossary-empty").hidden = items.length !== 0;
  }

  function applyGlossaryFilters() {
    var term = glossarySearch.value.toLowerCase().trim();
    var category = glossaryCategory.value;
    var filtered = glossary.filter((item) => {
      return (item.name.toLowerCase().indexOf(term) !== -1 || item.aliases.toLowerCase().indexOf(term) !== -1 || item.simple.toLowerCase().indexOf(term) !== -1 || item.detail.toLowerCase().indexOf(term) !== -1) && (category === "all" || item.category === category);
    });
    filtered.sort((a, b) => glossarySort.value === "za" ? b.name.localeCompare(a.name) : a.name.localeCompare(b.name));
    renderGlossary(filtered);
  }

  function parseReportText(text) {
    var lines = text.split(/\r?\n/);
    var matches = [];
    var unmatched = [];
    var valueUnitRange = /^\s*(.+?)\s+(-?\d+(?:\.\d+)?)\s+([A-Za-zµμ%/0-9^.*-]+)\s+\(?\s*(-?\d+(?:\.\d+)?)\s*[-–—]\s*(-?\d+(?:\.\d+)?)\s*\)?\s*$/;
    var valueRangeUnit = /^\s*(.+?)\s+(-?\d+(?:\.\d+)?)\s+\(?\s*(-?\d+(?:\.\d+)?)\s*[-–—]\s*(-?\d+(?:\.\d+)?)\s*\)?\s+([A-Za-zµμ%/0-9^.*-]+)\s*$/;
    lines.forEach(function (line) {
      var cleanLine = line.trim();
      if (cleanLine === "") return;
      var match = cleanLine.match(valueUnitRange);
      var row;
      if (match) {
        row = {name:match[1].trim(), value:Number(match[2]), unit:match[3], low:Number(match[4]), high:Number(match[5])};
      } else {
        match = cleanLine.match(valueRangeUnit);
        if (match) row = {name:match[1].trim(), value:Number(match[2]), unit:match[5], low:Number(match[3]), high:Number(match[4])};
      }
      if (row && isFinite(row.value) && isFinite(row.low) && isFinite(row.high) && row.low < row.high) {
        matches.push(row);
      } else if (/[0-9]/.test(cleanLine) && !/^(test|investigation|parameter|result|unit|reference|normal|range)/i.test(cleanLine)) {
        unmatched.push(cleanLine);
      }
    });
    return {matches:matches, unmatched:unmatched};
  }

  function renderExtractionReview(unmatched) {
    extractionReview.textContent = "";
    if (parsedRows.length === 0) {
      extractionReview.hidden = true;
      return;
    }
    extractionReview.hidden = false;
    var heading = document.createElement("h3");
    heading.textContent = "Review extracted values before adding them";
    extractionReview.appendChild(heading);
    var note = document.createElement("p");
    note.textContent = "Check every test name, number, unit and interval against the original report. Nothing is added until you confirm.";
    extractionReview.appendChild(note);
    var list = document.createElement("div");
    list.className = "extracted-list";
    parsedRows.forEach(function (row, index) {
      var item = document.createElement("div");
      item.className = "extracted-row";
      var label = document.createElement("span");
      label.textContent = row.name + " · " + row.value + " " + row.unit + " · interval " + row.low + "–" + row.high;
      var remove = document.createElement("button");
      remove.type = "button";
      remove.className = "button secondary small-button";
      remove.dataset.extractedIndex = String(index);
      remove.textContent = "Remove";
      item.appendChild(label);
      item.appendChild(remove);
      list.appendChild(item);
    });
    extractionReview.appendChild(list);
    var add = document.createElement("button");
    add.type = "button";
    add.className = "button";
    add.id = "confirm-extracted-results";
    add.textContent = "Confirm and add " + parsedRows.length + " result(s)";
    extractionReview.appendChild(add);
    if (unmatched.length > 0) {
      clarificationBox.hidden = false;
      var questionTitle = document.createElement("strong");
      questionTitle.textContent = "Some lines need clarification";
      var question = document.createElement("p");
      question.textContent = "We could not safely recognise " + unmatched.length + " line(s). What kind of table is this, and are the columns arranged as Test · Result · Unit · Reference interval? Please check these lines against the report:";
      clarificationBox.appendChild(questionTitle);
      clarificationBox.appendChild(question);
      var lines = document.createElement("ul");
      unmatched.slice(0, 8).forEach(function (line) {
        var li = document.createElement("li");
        li.textContent = line;
        lines.appendChild(li);
      });
      clarificationBox.appendChild(lines);
    } else {
      clarificationBox.hidden = true;
      clarificationBox.textContent = "";
    }
  }

  function runReportExtraction() {
    var reportType = document.getElementById("report-type").value;
    var text = reportText.value.trim();
    if (text === "") {
      extractFeedback.textContent = "Paste report text or choose a TXT/CSV file first.";
      return;
    }
    var output = parseReportText(text);
    parsedRows = output.matches;
    extractFeedback.textContent = parsedRows.length + " possible result(s) recognised from the " + reportType.replace("-", " ") + " report selection. Please verify each one with the original report.";
    if (parsedRows.length === 0) {
      clarificationBox.textContent = "No result lines matched the supported pattern. Please tell the reader the report type, then paste one complete result line showing the test name, measured value, unit and reference interval. The current parser does not understand every laboratory layout.";
      clarificationBox.hidden = false;
    }
    renderExtractionReview(output.unmatched);
  }

  document.getElementById("parse-report").addEventListener("click", runReportExtraction);
  document.getElementById("load-sample-report").addEventListener("click", function () {
    reportText.value = "Hemoglobin 13.5 g/dL 12.0 - 16.0\nCreatinine 0.9 mg/dL 0.6 - 1.2\nSodium 140 mmol/L 135 - 145";
    extractFeedback.textContent = "Fictional sample text loaded. Select Extract recognisable results to demonstrate the parser.";
  });

  document.getElementById("clear-report-text").addEventListener("click", function () {
    reportText.value = "";
    parsedRows = [];
    extractionReview.textContent = "";
    extractionReview.hidden = true;
    clarificationBox.textContent = "";
    clarificationBox.hidden = true;
    extractFeedback.textContent = "Pasted report text cleared.";
  });

  extractionReview.addEventListener("click", function (event) {
    if (event.target.dataset.extractedIndex !== undefined) {
      var index = Number(event.target.dataset.extractedIndex);
      parsedRows.splice(index, 1);
      renderExtractionReview([]);
      extractFeedback.textContent = parsedRows.length + " possible result(s) remain for review.";
    }
    if (event.target.id === "confirm-extracted-results") {
      parsedRows.forEach(function (row) {
        enteredResults.push({id:nextId, name:row.name, value:row.value, unit:row.unit, low:row.low, high:row.high, status:getStatus(row.value, row.low, row.high)});
        nextId += 1;
      });
      var added = parsedRows.length;
      parsedRows = [];
      renderExtractionReview([]);
      renderEnteredResults();
      extractFeedback.textContent = added + " confirmed result(s) added. Compare the displayed entries with your original report.";
    }
  });

  fileInput.addEventListener("change", function () {
    if (fileInput.files.length === 0) {
      fileFeedback.textContent = "No file selected. You can paste copied report text instead.";
      return;
    }
    var file = fileInput.files[0];
    fileFeedback.textContent = "Selected locally: " + file.name + " (" + (file.size / 1024).toFixed(1) + " KB). This A3 version does not read or upload the file. Copy text from a text-based PDF and paste it above; scanned pages require an approved OCR extension.";
  });

  document.getElementById("report-type").addEventListener("change", function () {
    var selected = this.options[this.selectedIndex].text;
    document.getElementById("report-guidance").textContent = "Selected report: " + selected + ". If the reader misses a line, confirm the report type and paste one complete table row so the format can be checked. Never guess missing values or reference intervals.";
  });

  testName.addEventListener("input", showTermPreview);
  testName.addEventListener("blur", showTermPreview);
  entryForm.addEventListener("reset", function () {
    ["test-name", "measured-value", "result-unit", "range-low", "range-high"].forEach(function (id) { setError(id, ""); });
    termPreview.textContent = "";
    var heading = document.createElement("strong");
    heading.textContent = "Term explanation will appear here.";
    var paragraph = document.createElement("p");
    paragraph.textContent = "Enter a test name to see whether MedExplain has a plain-language glossary entry for it.";
    termPreview.appendChild(heading);
    termPreview.appendChild(paragraph);
  });
  entryForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!validateEntry()) {
      entryFeedback.textContent = "Please correct the highlighted fields. Check that the units and limits match your report.";
      entryFeedback.className = "small form-error-message";
      return;
    }
    var value = Number(document.getElementById("measured-value").value);
    var low = Number(document.getElementById("range-low").value);
    var high = Number(document.getElementById("range-high").value);
    enteredResults.push({id:nextId, name:testName.value.trim(), value:value, unit:document.getElementById("result-unit").value.trim(), low:low, high:high, status:getStatus(value, low, high)});
    nextId += 1;
    entryForm.reset();
    ["test-name", "measured-value", "result-unit", "range-low", "range-high"].forEach(function (id) { setError(id, ""); });
    showTermPreview();
    renderEnteredResults();
    entryFeedback.textContent = "Result added. You can enter another line from the same report.";
    entryFeedback.className = "small form-success-message";
  });

  resultsHost.addEventListener("click", function (event) {
    if (event.target.tagName !== "BUTTON") return;
    var id = Number(event.target.dataset.resultId);
    var item = enteredResults.find(function (result) { return result.id === id; });
    if (!item) return;
    enteredResults = enteredResults.filter(function (result) { return result.id !== id; });
    renderEnteredResults();
  });

  document.getElementById("clear-all-results").addEventListener("click", function () {
    enteredResults = [];
    renderEnteredResults();
    document.getElementById("doctor-summary").value = "";
    entryFeedback.textContent = "All manually entered results have been cleared.";
  });

  document.getElementById("make-summary").addEventListener("click", function () {
    var summary = enteredResults.reduce(function (text, item) {
      return text + item.name + ": " + item.value + " " + item.unit + " (lab interval entered: " + item.low + "–" + item.high + " " + item.unit + "; " + statusText(item.status) + ").\n";
    }, "Discussion notes — values entered or confirmed by the reader\n\n");
    summary += "Report type selected: " + document.getElementById("report-type").selectedOptions[0].text + "\n";
    summary += "Reference context selected: " + document.getElementById("report-context").selectedOptions[0].text + "\n";
    summary += "Reference interval source: " + document.getElementById("range-source").selectedOptions[0].text + "\n\n";
    if (enteredResults.length === 0) summary += "No results have been entered or confirmed yet.\n";
    summary += "\nQuestions for my clinician: Are these the correct test-specific reference intervals and units? How should these results be interpreted with my symptoms, history, medicines and other tests? Do any findings need repeat testing or follow-up?\n";
    summary += "This is a discussion aid, not a diagnosis or urgency assessment.";
    document.getElementById("doctor-summary").value = summary;
  });

  glossarySearch.addEventListener("input", applyGlossaryFilters);
  glossaryCategory.addEventListener("change", applyGlossaryFilters);
  glossarySort.addEventListener("change", applyGlossaryFilters);
  renderEnteredResults();
  renderGlossary(glossary);
  showTermPreview();
});
