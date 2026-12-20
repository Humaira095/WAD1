// Shared layout, home-page content and custom lazy loading.
// Uses core JavaScript only; no inline handlers, fetch, promises or async functions.
document.addEventListener("DOMContentLoaded", function () {
  var path = window.location.pathname;
  var insidePages = path.indexOf("/pages/html/") !== -1;
  var insideForms = path.indexOf("/formValidation/") !== -1;
  var prefix = insidePages ? "../../" : (insideForms ? "../" : "");

  function buildNavbar() {
    var host = document.getElementById("site-header");
    if (!host) return;
    var wrapper = document.createElement("div");
    wrapper.className = "site-header-wrap";
    var utility = document.createElement("div");
    utility.className = "utility-bar";
    var utilityInner = document.createElement("div");
    utilityInner.className = "utility-inner";
    var utilityLeft = document.createElement("span");
    var utilityBrand = document.createElement("strong");
    utilityBrand.textContent = "MedExplain Rural";
    utilityLeft.appendChild(utilityBrand);
    utilityLeft.appendChild(document.createTextNode("  |  Clearer health information for every community"));
    var utilityRight = document.createElement("span");
    utilityRight.textContent = "Educational resource · Not a diagnostic service";
    utilityInner.appendChild(utilityLeft);
    utilityInner.appendChild(utilityRight);
    utility.appendChild(utilityInner);

    var header = document.createElement("header");
    header.className = "site-header";
    var brand = document.createElement("a");
    brand.className = "brand";
    brand.href = prefix + "index.html";
    var brandMark = document.createElement("span");
    brandMark.className = "brand-mark";
    brandMark.textContent = "+";
    brandMark.setAttribute("aria-hidden", "true");
    var brandText = document.createElement("span");
    brandText.textContent = "MedExplain ";
    var brandAccent = document.createElement("span");
    brandAccent.textContent = "Rural";
    brandText.appendChild(brandAccent);
    brand.appendChild(brandMark);
    brand.appendChild(brandText);

    var toggle = document.createElement("button");
    toggle.className = "nav-toggle";
    toggle.type = "button";
    toggle.textContent = "Menu";
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-controls", "main-navigation");
    var nav = document.createElement("nav");
    nav.className = "site-nav";
    nav.id = "main-navigation";
    nav.setAttribute("aria-label", "Main navigation");
    var links = [
      {name:"Home", href:prefix+"index.html", key:"index.html"},
      {name:"About", href:prefix+"index.html#about", key:"about"},
      {name:"Report Reader", href:prefix+"pages/html/upload.html", key:"upload.html"},
      {name:"Sample Results", href:prefix+"pages/html/results.html", key:"results.html"},
      {name:"Community", href:prefix+"pages/html/community.html", key:"community.html"}
    ];
    var current = path.substring(path.lastIndexOf("/")+1) || "index.html";
    links.forEach(function (item) {
      var link = document.createElement("a");
      link.href = item.href;
      link.textContent = item.name;
      if (current === item.key || (item.key === "about" && current === "index.html" && window.location.hash === "#about")) {
        link.classList.add("active");
        if (current === item.key) link.setAttribute("aria-current", "page");
      }
      nav.appendChild(link);
    });
    var cta = document.createElement("a");
    cta.className = "nav-cta";
    cta.href = prefix + "pages/html/upload.html";
    cta.textContent = "Explore report reader →";
    nav.appendChild(cta);
    toggle.addEventListener("click", function () {
      nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(nav.classList.contains("open")));
    });
    header.appendChild(brand);
    header.appendChild(toggle);
    header.appendChild(nav);
    wrapper.appendChild(utility);
    wrapper.appendChild(header);
    host.appendChild(wrapper);
  }

  function buildFooter() {
    var host = document.getElementById("site-footer");
    if (!host) return;
    var footer = document.createElement("footer");
    footer.className = "site-footer";
    var inner = document.createElement("div");
    inner.className = "footer-inner";
    var brandCol = document.createElement("div");
    var brand = document.createElement("div");
    brand.className = "footer-brand";
    brand.appendChild(document.createTextNode("MedExplain "));
    var brandAccent = document.createElement("span");
    brandAccent.textContent = "Rural";
    brand.appendChild(brandAccent);
    var description = document.createElement("p");
    description.className = "footer-copy";
    description.textContent = "Making medical report language easier to explore, understand and discuss. A learning project designed with rural communities in mind.";
    brandCol.appendChild(brand);
    brandCol.appendChild(description);
    var explore = document.createElement("div");
    explore.className = "footer-col";
    var exploreTitle = document.createElement("h3");
    exploreTitle.textContent = "Explore";
    explore.appendChild(exploreTitle);
    var exploreLinks = [
      {label:"Home",href:prefix+"index.html"},
      {label:"Report reader",href:prefix+"pages/html/upload.html"},
      {label:"Sample results",href:prefix+"pages/html/results.html"},
      {label:"Community library",href:prefix+"pages/html/community.html"}
    ];
    exploreLinks.forEach(function (item) {
      var link = document.createElement("a");
      link.href = item.href;
      link.textContent = item.label;
      explore.appendChild(link);
    });
    var information = document.createElement("div");
    information.className = "footer-col";
    var infoTitle = document.createElement("h3");
    infoTitle.textContent = "Information";
    information.appendChild(infoTitle);
    var infoLinks = [
      {label:"Our purpose",href:prefix+"index.html#about"},
      {label:"Privacy and safety",href:prefix+"index.html#privacy"},
      {label:"Assignment 3 forms",href:prefix+"index.html#group-forms"}
    ];
    infoLinks.forEach(function (item) {
      var link = document.createElement("a");
      link.href = item.href;
      link.textContent = item.label;
      information.appendChild(link);
    });
    inner.appendChild(brandCol);
    inner.appendChild(explore);
    inner.appendChild(information);
    var bottom = document.createElement("div");
    bottom.className = "footer-bottom";
    var copyright = document.createElement("span");
    copyright.textContent = "© MedExplain Rural · Academic learning prototype";
    var disclaimer = document.createElement("span");
    disclaimer.textContent = "Not a substitute for professional medical advice.";
    bottom.appendChild(copyright);
    bottom.appendChild(disclaimer);
    footer.appendChild(inner);
    footer.appendChild(bottom);
    host.appendChild(footer);
  }

  function loadVisibleImages() {
    var images = document.querySelectorAll("img[data-src]");
    images.forEach(function (image) {
      var box = image.getBoundingClientRect();
      if (box.top < window.innerHeight + 140 && box.bottom > -140) {
        image.src = image.getAttribute("data-src");
        image.removeAttribute("data-src");
      }
    });
  }

  window.loadVisibleImages = loadVisibleImages;
  buildNavbar();
  buildFooter();
  window.addEventListener("scroll", loadVisibleImages);
  window.addEventListener("resize", loadVisibleImages);
  loadVisibleImages();

  var languageChoice = document.getElementById("language-choice");
  var preview = document.getElementById("language-preview");
  var languageGrid = document.getElementById("language-grid");
  var stepsGrid = document.getElementById("steps-grid");
  var servicesGrid = document.getElementById("services-grid");
  var languageExamples = [
    {code:"en", name:"English", text:"Clear explanations. Better questions for your doctor."},
    {code:"ur", name:"Urdu", text:"آسان وضاحتیں۔ ڈاکٹر سے بہتر سوالات۔"},
    {code:"ps", name:"Pashto", text:"اسانه تشریح. د ډاکټر لپاره غوره پوښتنې."},
    {code:"pa", name:"Punjabi", text:"سکھیاں وضاحتاں۔ ڈاکٹر نال بہتر سوال۔"}
  ];
  if (languageGrid) {
    languageExamples.forEach(function (item) {
      var tile = document.createElement("article"); tile.className = "language-tile";
      var heading = document.createElement("h3"); heading.textContent = item.name;
      var paragraph = document.createElement("p"); paragraph.textContent = item.text;
      if (item.code !== "en") paragraph.setAttribute("dir", "rtl");
      tile.appendChild(heading); tile.appendChild(paragraph); languageGrid.appendChild(tile);
    });
  }
  if (languageChoice && preview) {
    function showLanguage() {
      var chosen = languageExamples.find(function (item) { return item.code === languageChoice.value; });
      if (!chosen) return;
      preview.textContent = "";
      var heading = document.createElement("h3"); heading.textContent = chosen.name;
      var paragraph = document.createElement("p"); paragraph.textContent = chosen.text;
      if (chosen.code !== "en") paragraph.setAttribute("dir", "rtl");
      preview.appendChild(heading); preview.appendChild(paragraph);
    }
    languageChoice.addEventListener("change", showLanguage);
    showLanguage();
  }

  var steps = [
    {title:"Start with a report", text:"Choose the report type and enter or paste readable report text. The prototype does not extract text from a selected PDF or image."},
    {title:"Review the information", text:"Check the values, units and laboratory reference intervals carefully. Confirm only information that matches your own report."},
    {title:"Learn and prepare", text:"Explore plain-language explanations and use the question prompts to prepare for a conversation with a qualified professional."}
  ];
  if (stepsGrid) {
    steps.forEach(function (item, index) {
      var card = document.createElement("article"); card.className = "step-card";
      var number = document.createElement("div"); number.className = "step-number"; number.textContent = String(index + 1);
      var heading = document.createElement("h3"); heading.textContent = item.title;
      var paragraph = document.createElement("p"); paragraph.textContent = item.text;
      card.appendChild(number); card.appendChild(heading); card.appendChild(paragraph); stepsGrid.appendChild(card);
    });
  }

  var services = [
    {icon:"▤",title:"Report reader",text:"Explore supported copied report text, review recognised rows and manually add values when needed.",link:"pages/html/upload.html",label:"Explore the reader"},
    {icon:"Aa",title:"Plain-language glossary",text:"Learn common laboratory and medical terms with a simple explanation and a more detailed view.",link:"pages/html/upload.html#glossary",label:"Explore explanations"},
    {icon:"⌕",title:"Sample results library",text:"Search, filter and sort fictional examples to understand how report information is presented.",link:"pages/html/results.html",label:"View sample results"},
    {icon:"◉",title:"Community health topics",text:"Browse introductory resources covering nutrition, mother and child, diabetes and first aid.",link:"pages/html/community.html",label:"Visit the library"},
    {icon:"✎",title:"Question preparation",text:"Organise questions about unfamiliar terms or results before speaking with a healthcare professional.",link:"pages/html/community.html#questions",label:"Prepare a question"},
    {icon:"文",title:"Language previews",text:"Preview short learning messages in English, Urdu, Pashto and Punjabi.",link:"#languages",label:"See language options"}
  ];
  if (servicesGrid) {
    services.map(function (item) {
      var card = document.createElement("article"); card.className = "service-card";
      var icon = document.createElement("div"); icon.className = "service-icon"; icon.textContent = item.icon;
      var heading = document.createElement("h3"); heading.textContent = item.title;
      var paragraph = document.createElement("p"); paragraph.textContent = item.text;
      var link = document.createElement("a"); link.href = item.link; link.textContent = item.label + " →";
      card.appendChild(icon); card.appendChild(heading); card.appendChild(paragraph); card.appendChild(link);
      return card;
    }).forEach(function (card) { servicesGrid.appendChild(card); });
  }
});
