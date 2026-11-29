// Dynamic sample results: array of objects, filter, sort and event delegation.
document.addEventListener("DOMContentLoaded", function () {
  var sampleResults = [
    {id:1,name:"Total cholesterol",value:170,unit:"mg/dL",status:"normal",category:"Heart health",description:"Cholesterol is one part of heart-health assessment. Clinicians also look at other cholesterol values and individual risk factors.",question:"Should I review my full cholesterol profile?"},
    {id:2,name:"Creatinine",value:0.9,unit:"mg/dL",status:"normal",category:"Kidney health",description:"Creatinine is commonly used when assessing kidney function. A clinician considers it alongside other tests and personal factors.",question:"Does my kidney function need follow-up?"},
    {id:3,name:"Sodium",value:140,unit:"mmol/L",status:"normal",category:"Electrolytes",description:"Sodium helps regulate fluid balance and nerve function. Reference ranges can differ by laboratory.",question:"Do my electrolyte results need review?"},
    {id:4,name:"Potassium",value:4.1,unit:"mmol/L",status:"normal",category:"Electrolytes",description:"Potassium is important for normal muscle and heart function. Individual care decisions require a clinical assessment.",question:"Is this potassium result appropriate for my health needs?"},
    {id:5,name:"Platelets",value:250,unit:"×10⁹/L",status:"normal",category:"Blood count",description:"Platelets help blood clot. This is an illustrative value, not a reading from a patient's report.",question:"Are my blood counts within the expected range?"},
    {id:6,name:"Hemoglobin",value:11.2,unit:"g/dL",status:"borderline",category:"Blood count",description:"Hemoglobin carries oxygen in the blood. The meaning of this sample value depends on age, sex, symptoms and the laboratory reference range.",question:"Is this hemoglobin result relevant to my symptoms?"},
    {id:7,name:"White blood cells",value:11.2,unit:"×10⁹/L",status:"borderline",category:"Blood count",description:"White blood cells are part of the immune system. A health professional considers changes alongside symptoms and other results.",question:"Is this blood count finding important?"},
    {id:8,name:"Blood sugar (fasting)",value:180,unit:"mg/dL",status:"urgent",category:"Glucose",description:"The example fasting glucose value is elevated. This red label reproduces the class wireframe; it does not determine how urgently a real patient needs care.",question:"Do I need another blood sugar test?"}
  ];
  var grid=document.getElementById("results-grid"), search=document.getElementById("result-search"), status=document.getElementById("result-status"), sort=document.getElementById("result-sort"), empty=document.getElementById("results-empty"), feedback=document.getElementById("results-feedback");
  if(!grid) return;
  function renderResults(items) {
    grid.textContent="";
    items.forEach(function(item){
      var card=document.createElement("article"); card.className="result-card";
      var top=document.createElement("div"); top.className="result-card-top";
      var category=document.createElement("span"); category.className="result-category"; category.textContent=item.category;
      var badge=document.createElement("span"); badge.className="status-badge status-"+item.status; badge.textContent=item.status==="normal"?"Normal example":(item.status==="borderline"?"Borderline example":"Red label example");
      top.appendChild(category);top.appendChild(badge);
      var heading=document.createElement("h3");heading.textContent=item.name;
      var value=document.createElement("p");value.className="result-value";value.textContent=item.value+" "+item.unit;
      var details=document.createElement("details");details.className="result-details";details.dataset.resultId=String(item.id);
      var summary=document.createElement("summary");summary.textContent="Read explanation";
      var desc=document.createElement("p");desc.textContent=item.description;
      var question=document.createElement("p");question.className="question-prompt";
      var strong=document.createElement("strong");strong.textContent="Ask your doctor: ";question.appendChild(strong);question.appendChild(document.createTextNode(item.question));
      details.appendChild(summary);details.appendChild(desc);details.appendChild(question);
      card.appendChild(top);card.appendChild(heading);card.appendChild(value);card.appendChild(details);grid.appendChild(card);
    });
    empty.hidden=items.length!==0;
    feedback.textContent="Showing "+items.length+" of "+sampleResults.length+" sample tests.";
  }
  function applyFilters(){
    var term=search.value.toLowerCase().trim();
    var selectedStatus=status.value;
    var filtered=sampleResults.filter((item) => (item.name.toLowerCase().indexOf(term)!==-1 || item.category.toLowerCase().indexOf(term)!==-1 || item.description.toLowerCase().indexOf(term)!==-1) && (selectedStatus==="all" || item.status===selectedStatus));
    var sortMode=sort.value;
    filtered.sort((a,b) => {
      if(sortMode==="name-asc") return a.name.localeCompare(b.name);
      if(sortMode==="name-desc") return b.name.localeCompare(a.name);
      if(sortMode==="value-asc") return a.value-b.value || a.name.localeCompare(b.name);
      return b.value-a.value || a.name.localeCompare(b.name);
    });
    renderResults(filtered);
  }
  search.addEventListener("input",applyFilters);status.addEventListener("change",applyFilters);sort.addEventListener("change",applyFilters);
  document.getElementById("reset-results").addEventListener("click",function(){search.value="";status.value="all";sort.value="name-asc";applyFilters();});
  document.getElementById("normal-count").textContent=sampleResults.filter(function(item){return item.status==="normal";}).length;
  document.getElementById("borderline-count").textContent=sampleResults.filter(function(item){return item.status==="borderline";}).length;
  document.getElementById("urgent-count").textContent=sampleResults.filter(function(item){return item.status==="urgent";}).length;
  document.getElementById("total-count").textContent=sampleResults.length;
  applyFilters();
});
