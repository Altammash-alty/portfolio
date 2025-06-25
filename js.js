// ======= Element Selectors =======
const body = document.body;

// Images
const main_img = document.getElementById("center-image");
const about_img = document.getElementById("top-left-image");
const skill_img = document.getElementById("top-right-image");
const project_img = document.getElementById("bottom-left-image");
const contact_img = document.getElementById("bottom-right-image");

// Sections
const aboutSection = document.querySelector(".About");
const aboutContent = document.getElementById("About");

const skillSection = document.querySelector(".Skills");
const skillContent = document.getElementById("Skills");

const projectSection = document.querySelector(".Projects");
const project_1 = document.getElementById("Project-1");
const project_2 = document.getElementById("Project-2");
const project_3 = document.getElementById("Project-3");

const contactSection = document.querySelector(".Contact");
const contactContent = document.getElementById("contact");




// ======= Utility Functions =======
function hideAllImages() {
  main_img.style.display = 'none';
  about_img.style.display = 'none';
  skill_img.style.display = 'none';
  project_img.style.display = 'none';
  contact_img.style.display = 'none';
}

function showImage(imageElement) {
  hideAllImages();
  imageElement.style.display = 'block';
}

function resetToMainImage() {
  hideAllSections();
  showImage(main_img);
}

function hideAllSections() {
  aboutContent.style.display = 'none';
  skillContent.style.display = 'none';
  contactContent.style.display = 'none';
  [project_1, project_2, project_3].forEach(p => p.style.display = 'none');
}


const toggle = document.getElementById('toggle');
const light = document.getElementById('light');
const dark = document.getElementById('dark');

toggle.addEventListener('change', () => {
  if (toggle.checked) {
    document.body.classList.add('dark-mode');
    dark.style.display = 'block';
    light.style.display = 'none';
  } else {
    document.body.classList.remove('dark-mode');
    dark.style.display = 'none';
    light.style.display = 'block';
  }
});


// ======= About Section (Hover) =======
aboutSection.addEventListener("mouseenter", () => {
  hideAllSections();
  aboutContent.style.display = 'block';
  showImage(about_img);
});

aboutSection.addEventListener("mouseleave", () => {
  aboutContent.style.display = 'none';
  resetToMainImage();
});


// ======= Skills Section (Hover) =======
skillSection.addEventListener("mouseenter", () => {
  hideAllSections();
  skillContent.style.display = 'block';
  showImage(skill_img);
});

skillSection.addEventListener("mouseleave", () => {
  skillContent.style.display = 'none';
  resetToMainImage();
});


// ======= Projects Section (Hover) =======
projectSection.addEventListener("mouseenter", () => {
  hideAllSections();
  [project_1, project_2, project_3].forEach(p => p.style.display = 'block');
  showImage(project_img);
});

projectSection.addEventListener("mouseleave", () => {
  [project_1, project_2, project_3].forEach(p => p.style.display = 'none');
  resetToMainImage();
});


// ======= Contact Section (Click) =======
contactSection.addEventListener("click", (e) => {
  const isVisible = contactContent.style.display === 'flex';
  hideAllSections();
  
  if (!isVisible) {
    contactContent.style.display = 'flex';
    showImage(contact_img);
  } else {
    resetToMainImage();
  }

  e.stopPropagation();
});

// Close Contact on outside click
document.addEventListener("click", (e) => {
  if (!contactSection.contains(e.target) && !contactContent.contains(e.target)) {
    contactContent.style.display = 'none';
    resetToMainImage();
  }
});
