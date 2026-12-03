const formField = document.getElementById("website-url");
const form = document.getElementById("url-form");
const errorField = document.getElementById("error-text");
const hstsHeader = document.getElementById("hsts-header");
const hstsHeaderIcon = document.getElementById("hsts-header-q");
const cspHeader = document.getElementById("csp-header");
const cspHeaderIcon = document.getElementById("csp-header-q");
const xctoHeader = document.getElementById("xcto-header");
const xctoHeaderIcon = document.getElementById("xcto-header-q");
const xframeHeader = document.getElementById("xframe-header");
const xframeHeaderIcon = document.getElementById("xframe-header-q");
const rpHeader = document.getElementById("rp-header");
const rpHeaderIcon = document.getElementById("rp-header-q");
const ppHeader = document.getElementById("pp-header");
const ppHeaderIcon = document.getElementById("pp-header-q");
const headerBoxes = document.getElementById("quick-headers");
let lastSearchedURL = "";
const submitDiv = document.getElementById("submit-div");

headerBoxes.addEventListener("animationend", () => {
  headerBoxes.classList.remove("shake");
});

errorField.addEventListener("animationend", () => {
  errorField.classList.remove("shake");
});

formField.addEventListener("click", () => {
  if (!formField.value) {
    formField.value = "https://";
  }
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const url = formField.value.trim();

  try {
    errorField.innerHTML = "";

    if (lastSearchedURL === url) {
      headerBoxes.classList.remove("shake");
      void headerBoxes.offsetWidth;
      headerBoxes.classList.add("shake");
      return;
    }

    const response = await fetch(`/api/scan?url=${encodeURIComponent(url)}`);

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const result = await response.json();
    if (result["strict-transport-security"].value) {
      hstsHeader.innerText = result["strict-transport-security"].value;
      hstsHeaderIcon.innerHTML = `<svg class="found" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check preview-icon"><path d="M20 6 9 17l-5-5"/></svg>`;
      hstsHeader.parentElement.classList.add("success");
      hstsHeader.parentElement.classList.remove("fail");
    } else {
      hstsHeader.innerText = "Missing!";
      hstsHeaderIcon.innerHTML = `<svg class="missing" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x preview-icon"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`;
      hstsHeader.parentElement.classList.add("fail");
      hstsHeader.parentElement.classList.remove("success");
    }
    if (result["content-security-policy"].value) {
      cspHeader.innerText = result["content-security-policy"].value;
      cspHeaderIcon.innerHTML = `<svg class="found" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check preview-icon"><path d="M20 6 9 17l-5-5"/></svg>`;
      cspHeader.parentElement.classList.add("success");
      cspHeader.parentElement.classList.remove("fail");
    } else {
      cspHeader.innerText = "Missing!";
      cspHeaderIcon.innerHTML = `<svg class="missing" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x preview-icon"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`;
      cspHeader.parentElement.classList.add("fail");
      cspHeader.parentElement.classList.remove("success");
    }
    if (result["x-content-type-options"].value) {
      xctoHeader.innerText = result["x-content-type-options"].value;
      xctoHeaderIcon.innerHTML = `<svg class="found" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check preview-icon"><path d="M20 6 9 17l-5-5"/></svg>`;
      xctoHeader.parentElement.classList.add("success");
      xctoHeader.parentElement.classList.remove("fail");
    } else {
      xctoHeader.innerText = "Missing!";
      xctoHeaderIcon.innerHTML = `<svg class="missing" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x preview-icon"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`;
      xctoHeader.parentElement.classList.add("fail");
      xctoHeader.parentElement.classList.remove("success");
    }
    if (result["x-frame-options"].value) {
      xframeHeader.innerText = result["x-frame-options"].value;
      xframeHeaderIcon.innerHTML = `<svg class="found" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check preview-icon"><path d="M20 6 9 17l-5-5"/></svg>`;
      xframeHeader.parentElement.classList.add("success");
      xframeHeader.parentElement.classList.remove("fail");
    } else {
      xframeHeader.innerText = "Missing!";
      xframeHeaderIcon.innerHTML = `<svg class="missing" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x preview-icon"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`;
      xframeHeader.parentElement.classList.add("fail");
      xframeHeader.parentElement.classList.remove("success");
    }
    if (result["referrer-policy"].value) {
      rpHeader.innerText = result["referrer-policy"].value;
      rpHeaderIcon.innerHTML = `<svg class="found" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check preview-icon"><path d="M20 6 9 17l-5-5"/></svg>`;
      rpHeader.parentElement.classList.add("success");
      rpHeader.parentElement.classList.remove("fail");
    } else {
      rpHeader.innerText = "Missing!";
      rpHeaderIcon.innerHTML = `<svg class="missing" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x preview-icon"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`;
      rpHeader.parentElement.classList.add("fail");
      rpHeader.parentElement.classList.remove("success");
    }
    if (result["permissions-policy"].value) {
      ppHeader.innerText = result["permissions-policy"].value;
      ppHeaderIcon.innerHTML = `<svg class="found" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check preview-icon"><path d="M20 6 9 17l-5-5"/></svg>`;
      ppHeader.parentElement.classList.add("success");
      ppHeader.parentElement.classList.remove("fail");
    } else {
      ppHeader.innerText = "Missing!";
      ppHeaderIcon.innerHTML = `<svg class="missing" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x preview-icon"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`;
      ppHeader.parentElement.classList.add("fail");
      ppHeader.parentElement.classList.remove("success");
    }

    lastSearchedURL = url;

    headerBoxes.classList.add("enabled");
    // documentResults.innerText = JSON.stringify(result, null, 2);
  } catch (error) {
    if (
      !formField.value ||
      formField.value == "https://" ||
      formField.value == "http://"
    ) {
      errorField.innerText = "Please enter a URL";
    } else {
      errorField.innerHTML = error.message;
    }
    errorField.classList.add("shake");
  }
});

submitDiv.addEventListener("click", (event) => {
  if (event.target.type !== "submit") {
    form.requestSubmit();
  }
});

formField.addEventListener("input", () => {
  formField.classList.toggle(
    "invalid",
    formField.value === "https://" || formField.value === "http://",
  );
});
