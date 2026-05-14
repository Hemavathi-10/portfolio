// Smooth nav link animation and section highlight support
const navLinks = document.querySelectorAll('.nav-links a');

navLinks.forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    const targetId = link.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Add active link state based on scroll position
const sections = document.querySelectorAll('section[id]');
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      const navLink = document.querySelector(`.nav-links a[href='#${entry.target.id}']`);
      if (navLink) {
        navLink.classList.toggle('active', entry.isIntersecting);
      }
    });
  },
  { threshold: 0.55 }
);

sections.forEach(section => observer.observe(section));

// Resume file upload handler
const resumeUpload = document.getElementById('resume-upload');
const uploadStatus = document.getElementById('upload-status');

if (resumeUpload) {
  resumeUpload.addEventListener('change', function(event) {
    const file = event.target.files[0];
    if (file) {
      if (file.type === 'application/pdf') {
        uploadStatus.textContent = `✓ Resume uploaded: ${file.name}`;
        uploadStatus.style.color = '#4ade80';
        
        // Store file in session storage for download
        const reader = new FileReader();
        reader.onload = function(e) {
          sessionStorage.setItem('uploadedResume', e.target.result);
          sessionStorage.setItem('resumeFileName', file.name);
        };
        reader.readAsArrayBuffer(file);
      } else {
        uploadStatus.textContent = '✗ Please upload a PDF file';
        uploadStatus.style.color = '#ff6b6b';
        resumeUpload.value = '';
      }
    }
  });
}
