// document.addEventListener("DOMContentLoaded",function(){
//  var form=document.getElementById("member-form");
//  var fields=["full-name","email","age","phone","district"];
//  function clearField(id){var field=document.getElementById(id);if(field){field.classList.remove("invalid");field.classList.remove("valid");}var errorIds={"full-name":"name-error","email":"email-error","age":"age-error","phone":"phone-error","district":"district-error"};var error=document.getElementById(errorIds[id]);if(error)error.textContent="";}
//  function validateName(){var value=document.getElementById("full-name").value.trim();var pattern=/^[A-Za-z][A-Za-z .'-]{1,49}$/;var error=document.getElementById("name-error");if(!pattern.test(value)){document.getElementById("full-name").classList.add("invalid");error.textContent="Enter a name using letters and valid separators (2–50 characters).";return false;}clearField("full-name");document.getElementById("full-name").classList.add("valid");return true;}
//  function validateEmail(){var value=document.getElementById("email").value.trim();var pattern=/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;var error=document.getElementById("email-error");if(!pattern.test(value)){document.getElementById("email").classList.add("invalid");error.textContent="Enter a valid email address.";return false;}clearField("email");document.getElementById("email").classList.add("valid");return true;}
//  function validateAge(){var value=Number(document.getElementById("age").value);var error=document.getElementById("age-error");if(!document.getElementById("age").value||value<1||value>120||value%1!==0){document.getElementById("age").classList.add("invalid");error.textContent="Enter a whole number from 1 to 120.";return false;}clearField("age");document.getElementById("age").classList.add("valid");return true;}
//  function validatePhone(){var value=document.getElementById("phone").value.trim();var pattern=/^03[0-9]{9}$/;var error=document.getElementById("phone-error");if(!pattern.test(value)){document.getElementById("phone").classList.add("invalid");error.textContent="Enter an 11-digit mobile number starting with 03.";return false;}clearField("phone");document.getElementById("phone").classList.add("valid");return true;}
//  function validateContact(){var choices=document.querySelectorAll('input[name="contact"]');var selected=false;choices.forEach(function(choice){if(choice.checked)selected=true;});document.getElementById("contact-error").textContent=selected?"":"Choose a contact method.";return selected;}
//  function validateDistrict(){var valid=document.getElementById("district").value!=="";document.getElementById("district-error").textContent=valid?"":"Choose a district.";return valid;}
//  function validateConsent(){var valid=document.getElementById("consent").checked;document.getElementById("consent-error").textContent=valid?"":"Please confirm the statement.";return valid;}
//  document.getElementById("full-name").addEventListener("blur",validateName);document.getElementById("email").addEventListener("blur",validateEmail);document.getElementById("age").addEventListener("blur",validateAge);document.getElementById("phone").addEventListener("blur",validatePhone);
//  document.getElementById("district").addEventListener("change",validateDistrict);document.getElementById("consent").addEventListener("change",validateConsent);
//  document.querySelectorAll('input[name="contact"]').forEach(function(choice){choice.addEventListener("change",validateContact);});
//  fields.forEach(function(id){var element=document.getElementById(id);element.addEventListener("focus",function(){element.classList.remove("invalid");});});
//  form.addEventListener("submit",function(event){event.preventDefault();var results=[validateName(),validateEmail(),validateAge(),validatePhone(),validateContact(),validateDistrict(),validateConsent()];var valid=true;results.forEach(function(result){if(result===false)valid=false;});var message=document.getElementById("form-message");if(valid){message.textContent="All fields are valid. This demonstration has not sent or stored your information.";message.className="form-message success";alert("Form validation successful!");}else{message.textContent="Please correct the highlighted fields and submit again.";message.className="form-message failure";alert("Please check the form errors.");}});
//  form.addEventListener("reset",function(){fields.forEach(clearField);document.getElementById("contact-error").textContent="";document.getElementById("consent-error").textContent="";document.getElementById("form-message").textContent="";document.getElementById("form-message").className="form-message";});
// });

document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("member-form");
  var fields = ["full-name", "email", "age", "gender", "phone", "district"];
  var errorIds = {
    "full-name": "name-error",
    "email": "email-error",
    "age": "age-error",
    "gender": "gender-error",
    "phone": "phone-error",
    "district": "district-error"
  };

  var GENDER_NOTES = {
    female: "Reference note: Typical adult hemoglobin is 12.0–15.5 g/dL; confirm pregnancy context if applicable.",
    male: "Reference note: Typical adult hemoglobin is 13.5–17.5 g/dL; confirm lab-specific intervals.",
    other: "Reference note: Reference ranges vary by individual physiology; share context with a clinician."
  };

  function clearField(id) {
    var field = document.getElementById(id);
    if (field) {
      field.classList.remove("invalid");
      field.classList.remove("valid");
    }
    var error = document.getElementById(errorIds[id]);
    if (error) error.textContent = "";
  }

  function syncGenderNote() {
    var genderEl = document.getElementById("gender");
    var noteEl = document.getElementById("gender-note");
    if (!genderEl || !noteEl) return;
    var note = GENDER_NOTES[genderEl.value];
    if (note) {
      noteEl.textContent = note;
      noteEl.hidden = false;
    } else {
      noteEl.textContent = "";
      noteEl.hidden = true;
    }
  }

  function validateName() {
    var el = document.getElementById("full-name");
    var value = el.value.trim();
    var pattern = /^[A-Za-z][A-Za-z .'-]{1,49}$/;
    var error = document.getElementById("name-error");
    if (!pattern.test(value)) {
      el.classList.remove("valid");
      el.classList.add("invalid");
      error.textContent = "Enter a name using letters and valid separators (2–50 characters).";
      return false;
    }
    clearField("full-name");
    el.classList.add("valid");
    return true;
  }

  function validateEmail() {
    var el = document.getElementById("email");
    var value = el.value.trim();
    var pattern = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;
    var error = document.getElementById("email-error");
    if (!pattern.test(value)) {
      el.classList.remove("valid");
      el.classList.add("invalid");
      error.textContent = "Enter a valid email address.";
      return false;
    }
    clearField("email");
    el.classList.add("valid");
    return true;
  }

  function validateAge() {
    var el = document.getElementById("age");
    var value = Number(el.value);
    var error = document.getElementById("age-error");
    if (!el.value || value < 1 || value > 120 || value % 1 !== 0) {
      el.classList.remove("valid");
      el.classList.add("invalid");
      error.textContent = "Enter a whole number from 1 to 120.";
      return false;
    }
    clearField("age");
    el.classList.add("valid");
    return true;
  }

  function validateGender() {
    var el = document.getElementById("gender");
    var error = document.getElementById("gender-error");
    if (!el.value) {
      el.classList.remove("valid");
      el.classList.add("invalid");
      error.textContent = "Select a gender.";
      syncGenderNote();
      return false;
    }
    clearField("gender");
    el.classList.add("valid");
    syncGenderNote();
    return true;
  }

  function validatePhone() {
    var el = document.getElementById("phone");
    var value = el.value.trim();
    var pattern = /^03[0-9]{9}$/;
    var error = document.getElementById("phone-error");
    if (!pattern.test(value)) {
      el.classList.remove("valid");
      el.classList.add("invalid");
      error.textContent = "Enter an 11-digit mobile number starting with 03.";
      return false;
    }
    clearField("phone");
    el.classList.add("valid");
    return true;
  }

  function validateContact() {
    var choices = document.querySelectorAll('input[name="contact"]');
    var selected = false;
    choices.forEach(function (choice) {
      if (choice.checked) selected = true;
    });
    document.getElementById("contact-error").textContent = selected ? "" : "Choose a contact method.";
    return selected;
  }

  function validateDistrict() {
    var el = document.getElementById("district");
    var valid = el.value !== "";
    el.classList.toggle("invalid", !valid);
    el.classList.toggle("valid", valid);
    document.getElementById("district-error").textContent = valid ? "" : "Choose a district.";
    return valid;
  }

  function validateConsent() {
    var valid = document.getElementById("consent").checked;
    document.getElementById("consent-error").textContent = valid ? "" : "Please confirm the statement.";
    return valid;
  }

  document.getElementById("full-name").addEventListener("blur", validateName);
  document.getElementById("email").addEventListener("blur", validateEmail);
  document.getElementById("age").addEventListener("blur", validateAge);
  document.getElementById("gender").addEventListener("change", validateGender);
  document.getElementById("phone").addEventListener("blur", validatePhone);
  document.getElementById("district").addEventListener("change", validateDistrict);
  document.getElementById("consent").addEventListener("change", validateConsent);

  document.querySelectorAll('input[name="contact"]').forEach(function (choice) {
    choice.addEventListener("change", validateContact);
  });

  fields.forEach(function (id) {
    var element = document.getElementById(id);
    if (element) {
      element.addEventListener("focus", function () {
        element.classList.remove("invalid");
      });
    }
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var results = [
      validateName(),
      validateEmail(),
      validateAge(),
      validateGender(),
      validatePhone(),
      validateContact(),
      validateDistrict(),
      validateConsent()
    ];
    var valid = results.every(Boolean);
    var message = document.getElementById("form-message");
    if (valid) {
      message.textContent = "All fields are valid. This demonstration has not sent or stored your information.";
      message.className = "form-message success";
      alert("Form validation successful!");
    } else {
      message.textContent = "Please correct the highlighted fields and submit again.";
      message.className = "form-message failure";
      alert("Please check the form errors.");
    }
  });

  form.addEventListener("reset", function () {
    fields.forEach(clearField);
    syncGenderNote();
    document.getElementById("contact-error").textContent = "";
    document.getElementById("consent-error").textContent = "";
    document.getElementById("form-message").textContent = "";
    document.getElementById("form-message").className = "form-message";
  });
});