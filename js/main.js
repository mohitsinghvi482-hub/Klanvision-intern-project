// Sticky header and mobile menu
var header = document.getElementById("siteHeader");
var navToggle = document.getElementById("navToggle");
var mainNav = document.getElementById("mainNav");
var navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", function () {
  if (window.scrollY > 12) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

navToggle.addEventListener("click", function () {
  mainNav.classList.toggle("open");
});

for (var i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", function () {
    mainNav.classList.remove("open");
    for (var j = 0; j < navLinks.length; j++) {
      navLinks[j].classList.remove("active");
    }
    this.classList.add("active");
  });
}

// Hero background slider
var slides = document.querySelectorAll(".hero-slide");
var dots = document.querySelectorAll(".slide-dot");
var slideLabel = document.getElementById("slideLabel");
var slideNames = [
  "01 / International Container Port",
  "02 / Global Multi-Modal Freight",
  "03 / Warehousing & Cargo Consolidation"
];
var currentSlide = 0;

function goToSlide(index) {
  currentSlide = index;
  for (var i = 0; i < slides.length; i++) {
    slides[i].classList.remove("active");
    dots[i].classList.remove("active");
  }
  slides[index].classList.add("active");
  dots[index].classList.add("active");
  slideLabel.textContent = slideNames[index];
}

setInterval(function () {
  currentSlide = currentSlide + 1;
  if (currentSlide >= slides.length) {
    currentSlide = 0;
  }
  goToSlide(currentSlide);
}, 6000);

// Transport mode tabs in Hero form
function selectTransportMode(clickedBtn, modeName) {
  var tabs = document.querySelectorAll(".mode-tab");
  for (var i = 0; i < tabs.length; i++) {
    tabs[i].classList.remove("active");
  }
  clickedBtn.classList.add("active");

  document.getElementById("heroTransportMode").value = modeName;
  document.getElementById("heroSubmitBtn").textContent = "Submit " + modeName + " Enquiry";
}

// Product portfolio filter
function filterProducts(clickedBtn, category) {
  var filterBtns = document.querySelectorAll(".filter-btn");
  for (var i = 0; i < filterBtns.length; i++) {
    filterBtns[i].classList.remove("active");
  }
  clickedBtn.classList.add("active");

  var cards = document.querySelectorAll(".product-card");
  for (var j = 0; j < cards.length; j++) {
    var cardCat = cards[j].getAttribute("data-category");
    if (category === "all" || cardCat === category) {
      cards[j].classList.remove("hidden");
    } else {
      cards[j].classList.add("hidden");
    }
  }
}

// 6-step process timeline
var processSteps = [
  {
    title: "Step 01: Submit Business Enquiry",
    desc: "Reach out via our enquiry panel or quote form with your product category, origin/destination lane, and whether you need sourcing, shipping, or full-service trade coordination."
  },
  {
    title: "Step 02: Share Product Requirements",
    desc: "Provide technical specifications, target quantities, packaging expectations, preferred Incoterms (EXW, FOB, CIF, DDP), and required delivery timelines."
  },
  {
    title: "Step 03: Supplier / Buyer Coordination",
    desc: "Our trade desk matches requirements with vetted suppliers or buyers, aligns sampling and specification checks, and confirms production capacity."
  },
  {
    title: "Step 04: Quotation & Confirmation",
    desc: "Review a clear commercial quotation covering unit pricing, freight options, customs duties guidance, and milestone schedules before order confirmation."
  },
  {
    title: "Step 05: Documentation & Shipment",
    desc: "We coordinate pre-shipment quality inspection, Commercial Invoice, Packing List, Certificate of Origin, customs filings, and carrier booking."
  },
  {
    title: "Step 06: Delivery & Business Follow-up",
    desc: "Track cargo through destination customs clearance, warehousing, and final delivery, followed by post-delivery review for repeat trade."
  }
];

function selectProcessStep(clickedBtn, stepIndex) {
  var stepBtns = document.querySelectorAll(".timeline-step");
  for (var i = 0; i < stepBtns.length; i++) {
    stepBtns[i].classList.remove("active");
  }
  clickedBtn.classList.add("active");

  document.getElementById("timelineDetailTitle").textContent = processSteps[stepIndex].title;
  document.getElementById("timelineDetailDesc").textContent = processSteps[stepIndex].desc;
}

// Enquiry mode switcher
function changeEnquiryMode(modeText) {
  document.getElementById("enquiryFormTitle").textContent = modeText;
  document.getElementById("enquiryTypeInput").value = modeText;

  var ctaBtns = document.querySelectorAll(".cta-action-btn");
  for (var i = 0; i < ctaBtns.length; i++) {
    var btnText = ctaBtns[i].querySelector("span").textContent;
    if (btnText === modeText) {
      ctaBtns[i].classList.add("active");
    } else {
      ctaBtns[i].classList.remove("active");
    }
  }
}

// Form validation and toast message
function checkFormFields(form) {
  var isValid = true;
  var fields = form.querySelectorAll("input[required], select[required], textarea[required]");

  for (var i = 0; i < fields.length; i++) {
    var field = fields[i];
    var errorSpan = field.parentElement.querySelector(".form-error");
    var value = field.value.trim();

    if (value === "") {
      field.classList.add("invalid");
      errorSpan.textContent = "This field is required.";
      isValid = false;
    } else if (field.type === "email" && (value.indexOf("@") === -1 || value.indexOf(".") === -1)) {
      field.classList.add("invalid");
      errorSpan.textContent = "Please enter a valid email address.";
      isValid = false;
    } else {
      field.classList.remove("invalid");
      errorSpan.textContent = "";
    }
  }

  return isValid;
}

var toastTimer;
function showToast(message) {
  var toast = document.getElementById("toastNotification");
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.remove("show");
  }, 4000);
}

document.getElementById("heroEnquiryForm").addEventListener("submit", function (e) {
  e.preventDefault();
  if (checkFormFields(this)) {
    var mode = document.getElementById("heroTransportMode").value;
    showToast(mode + " enquiry received. Our trade desk will respond shortly.");
    this.reset();
  }
});

document.getElementById("feedbackForm").addEventListener("submit", function (e) {
  e.preventDefault();
  if (checkFormFields(this)) {
    showToast("Thank you. Your partner feedback has been submitted for verification.");
    this.reset();
  }
});

document.getElementById("mainEnquiryForm").addEventListener("submit", function (e) {
  e.preventDefault();
  if (checkFormFields(this)) {
    var type = document.getElementById("enquiryTypeInput").value;
    showToast(type + " submitted successfully. We will follow up by email.");
    this.reset();
  }
});

// Footer year
document.getElementById("currentYear").textContent = new Date().getFullYear();
