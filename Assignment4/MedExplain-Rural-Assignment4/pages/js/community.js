// Community library demonstrates filter, sort, event delegation, find and reduce.
document.addEventListener("DOMContentLoaded",function(){
  var healthTips=[
    {id:1,title:"Eating for iron",category:"Nutrition",rating:4.8,image:"nutrition.jpg",description:"Learn about everyday foods that contain iron and why a varied diet matters.",detail:"Beans, lentils, meat and leafy vegetables can contribute iron to meals. A health professional can advise you if an iron deficiency is suspected."},
    {id:2,title:"Safe pregnancy basics",category:"Mother & Child",rating:4.9,image:"mother-child.jpg",description:"Keep appointments, discuss symptoms early, and take medicines only as advised.",detail:"Regular prenatal visits support the health of parent and baby. Seek prompt clinical care for severe or concerning symptoms."},
    {id:3,title:"Understanding blood sugar",category:"Diabetes",rating:4.7,image:"diabetes.jpg",description:"See why test timing, meals and medical context matter when reading glucose values.",detail:"A fasting glucose test and a non-fasting test measure glucose under different conditions. Ask a clinician what your test was intended to assess."},
    {id:4,title:"Burns: first steps",category:"First aid",rating:4.6,image:"first-aid.jpg",description:"Simple safety reminders and when it is important to seek medical attention.",detail:"Cool a minor thermal burn under cool running water and avoid home remedies. Severe burns or burns involving the face, hands or major joints need urgent professional care."},
    {id:5,title:"Building a varied plate",category:"Nutrition",rating:4.5,image:"nutPlate.jpg",description:"A varied diet can include different food groups across meals.",detail:"Food needs differ between people. Ask a qualified professional for advice that fits your circumstances."},
    {id:6,title:"Preparing for a clinic visit",category:"Mother & Child",rating:4.4,image:"clinic.jpg",description:"Write down questions and bring relevant health information to appointments.",detail:"A written list can help you remember what you want to discuss with a healthcare professional."}
  ];
  var selectedIds=[],list=document.getElementById("tip-list"),search=document.getElementById("tip-search"),category=document.getElementById("category-filter"),sort=document.getElementById("tip-sort"),empty=document.getElementById("no-results"),summary=document.getElementById("reading-summary"),selectedList=document.getElementById("selected-list");
  function updateSummary(){
    var selected=healthTips.filter((tip) => selectedIds.indexOf(tip.id)!==-1);
    var total=selected.reduce(function(sum,tip){return sum+tip.rating;},0);
    var average=selected.length?(total/selected.length).toFixed(1):"0";
    summary.textContent="Selected topics: "+selected.length+" | Average rating: "+average;
    selectedList.textContent="";
    selected.forEach(function(tip){var li=document.createElement("li");li.textContent=tip.title+" — "+tip.category;selectedList.appendChild(li);});
  }
  function renderTips(items){
    list.textContent="";
    items.forEach(function(tip){
      var card=document.createElement("article");card.className="tip-card";
      var image=document.createElement("img");image.alt="Illustration for "+tip.category;image.width=420;image.height=250;image.setAttribute("data-src","../../assets/images/"+tip.image);image.src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='420' height='250'%3E%3Crect width='100%25' height='100%25' fill='%23eaf5ef'/%3E%3C/svg%3E";
      var body=document.createElement("div");body.className="tip-card-body";
      var label=document.createElement("p");label.className="eyebrow";label.textContent=tip.category;
      var title=document.createElement("h3");title.textContent=tip.title;
      var desc=document.createElement("p");desc.textContent=tip.description;
      var details=document.createElement("details");var summaryText=document.createElement("summary");summaryText.textContent="Read more";var detail=document.createElement("p");detail.textContent=tip.detail;details.appendChild(summaryText);details.appendChild(detail);
      var bottom=document.createElement("div");bottom.className="tip-card-bottom";var rating=document.createElement("span");rating.textContent="Example rating: "+tip.rating.toFixed(1)+" / 5";
      var button=document.createElement("button");button.type="button";button.className="button small-button";button.dataset.tipId=String(tip.id);button.textContent=selectedIds.indexOf(tip.id)!==-1?"Remove from list":"Add to reading list";
      bottom.appendChild(rating);bottom.appendChild(button);body.appendChild(label);body.appendChild(title);body.appendChild(desc);body.appendChild(details);body.appendChild(bottom);card.appendChild(image);card.appendChild(body);list.appendChild(card);
    });
    empty.hidden=items.length!==0;
    document.getElementById("tip-count").textContent=items.length+" topics shown";
    // Ask the shared lazy-loader to check images added by this render.
    if(window.loadVisibleImages){window.loadVisibleImages();}
  }
  function applyControls(){
    var term=search.value.toLowerCase().trim();
    var filtered=healthTips.filter((tip) => (tip.title.toLowerCase().indexOf(term)!==-1||tip.description.toLowerCase().indexOf(term)!==-1||tip.category.toLowerCase().indexOf(term)!==-1)&&(category.value==="all"||tip.category===category.value));
    filtered.sort((a,b) => {if(sort.value==="title-asc")return a.title.localeCompare(b.title);if(sort.value==="title-desc")return b.title.localeCompare(a.title);if(sort.value==="rating-asc")return a.rating-b.rating||a.title.localeCompare(b.title);return b.rating-a.rating||a.title.localeCompare(b.title);});
    renderTips(filtered);
  }
  // One listener on the parent handles buttons created later by renderTips().
  list.addEventListener("click",function(event){
    if(event.target.tagName!=="BUTTON")return;
    var id=Number(event.target.dataset.tipId);
    var foundTip=healthTips.find(function(tip){return tip.id===id;});
    if(!foundTip)return;
    var position=selectedIds.indexOf(foundTip.id);
    if(position===-1)selectedIds.push(foundTip.id);else selectedIds.splice(position,1);
    updateSummary();applyControls();
  });
  search.addEventListener("input",applyControls);category.addEventListener("change",applyControls);sort.addEventListener("change",applyControls);
  document.getElementById("clear-reading").addEventListener("click",function(){selectedIds=[];updateSummary();applyControls();});
  var question=document.getElementById("question");
  question.addEventListener("input",function(){document.getElementById("question-count").textContent=question.value.length+" / 500 characters";});
  document.getElementById("clear-question").addEventListener("click",function(){question.value="";document.getElementById("question-count").textContent="0 / 500 characters";});
  document.getElementById("clinic-form").addEventListener("submit",function(event){event.preventDefault();var place=document.getElementById("district").value;window.open("https://www.google.com/maps/search/clinics+in+"+encodeURIComponent(place),"_blank","noopener");});
  updateSummary();applyControls();
});
