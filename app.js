/* ==========================================================================
   TEAM CLOCK - MOCKUP STUDIO JAVASCRIPT LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Slide Data Registry
  const slideData = {
    1: {
      title1: 'Master Time.',
      title2: 'Live with Purpose.',
      subtext: 'Space for focus, routine & daily time management',
      customImg: null,
      b1: 'Focus',
      b2: 'Routines',
      b3: 'Productivity'
    },
    2: {
      title1: 'Deep Focus',
      title2: 'Made Simple',
      subtext: 'Customizable focus & rest intervals',
      customImg: null,
      b1: '', b2: '', b3: ''
    },
    3: {
      title1: 'Stay Synced',
      title2: 'Across Time Zones',
      subtext: 'Track global team time differences effortlessly',
      customImg: null,
      b1: '', b2: '', b3: ''
    },
    4: {
      title1: 'Never Miss',
      title2: 'A Moment',
      subtext: 'Flexible alarm schedules with ringtone controls',
      customImg: null,
      b1: '', b2: '', b3: ''
    },
    5: {
      title1: 'Focus & Wake Up',
      title2: 'Your Way',
      subtext: 'Custom alarms, ambient soundscapes & vibration rules',
      customImg: null,
      b1: '', b2: '', b3: ''
    },
    6: {
      title1: 'Personalize',
      title2: 'Your Experience',
      subtext: 'Search and add global cities in seconds',
      customImg: null,
      b1: '', b2: '', b3: ''
    }
  };

  let activeSlideId = 1;

  // DOM Elements
  const tabBtns = document.querySelectorAll('.tab-btn');
  const currentSlideTitle = document.getElementById('currentSlideTitle');
  const titleLine1 = document.getElementById('titleLine1');
  const titleLine2 = document.getElementById('titleLine2');
  const subtextText = document.getElementById('subtextText');
  const screenshotUpload = document.getElementById('screenshotUpload');
  const badge1 = document.getElementById('badge1');
  const badge2 = document.getElementById('badge2');
  const badge3 = document.getElementById('badge3');
  const paletteSelect = document.getElementById('paletteSelect');
  const deviceSelect = document.getElementById('deviceSelect');
  const exportAllBtn = document.getElementById('exportAllBtn');
  const downloadCurrentBtn = document.getElementById('downloadCurrentBtn');

  // Load Form Data for Active Slide
  function loadFormForSlide(slideId) {
    activeSlideId = slideId;
    const data = slideData[slideId];
    currentSlideTitle.innerText = `Edit Slide ${slideId}`;
    titleLine1.value = data.title1;
    titleLine2.value = data.title2;
    subtextText.value = data.subtext;
    badge1.value = data.b1 || '';
    badge2.value = data.b2 || '';
    badge3.value = data.b3 || '';
    screenshotUpload.value = '';

    // Scroll active slide card into view
    const card = document.getElementById(`slide${slideId}`);
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }

  // Update Active Slide Card HTML from Form Input
  function updateActiveSlideCard() {
    const card = document.getElementById(`slide${activeSlideId}`);
    if (!card) return;

    // Save to Registry
    slideData[activeSlideId].title1 = titleLine1.value;
    slideData[activeSlideId].title2 = titleLine2.value;
    slideData[activeSlideId].subtext = subtextText.value;
    slideData[activeSlideId].b1 = badge1.value;
    slideData[activeSlideId].b2 = badge2.value;
    slideData[activeSlideId].b3 = badge3.value;

    // Title Updates
    const t1Elem = card.querySelector('.slide-title .t1');
    const t2Elem = card.querySelector('.slide-title .t2');
    if (t1Elem) t1Elem.innerText = titleLine1.value;
    if (t2Elem) t2Elem.innerText = titleLine2.value;

    // Subtext Banner Update
    const subElem = card.querySelector('.subtext-target');
    if (subElem) subElem.innerText = subtextText.value;

    // Badges Update (Slide 1)
    const b1Elem = card.querySelector('.badge-text-1');
    const b2Elem = card.querySelector('.badge-text-2');
    const b3Elem = card.querySelector('.badge-text-3');
    if (b1Elem) b1Elem.innerText = badge1.value;
    if (b2Elem) b2Elem.innerText = badge2.value;
    if (b3Elem) b3Elem.innerText = badge3.value;
  }

  // Handle Screenshot File Upload
  screenshotUpload.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const imgDataUrl = event.target.result;
      slideData[activeSlideId].customImg = imgDataUrl;

      const card = document.getElementById(`slide${activeSlideId}`);
      if (card) {
        let uploadTarget = card.querySelector('.custom-upload-target');
        if (uploadTarget) {
          // Remove previous overlay if exists
          const existingOverlay = uploadTarget.querySelector('.uploaded-img-overlay');
          if (existingOverlay) existingOverlay.remove();

          // Append new image overlay
          const imgElem = document.createElement('img');
          imgElem.src = imgDataUrl;
          imgElem.className = 'uploaded-img-overlay';
          uploadTarget.appendChild(imgElem);
        }
      }
    };
    reader.readAsDataURL(file);
  });

  // Event Listeners for Tab Navigation
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const slideId = parseInt(btn.getAttribute('data-slide'));
      loadFormForSlide(slideId);
    });
  });

  // Event Listeners for Live Editor Form
  [titleLine1, titleLine2, subtextText, badge1, badge2, badge3].forEach(input => {
    input.addEventListener('input', updateActiveSlideCard);
  });

  // Palette Selector Handler
  paletteSelect.addEventListener('change', (e) => {
    const selectedTheme = e.target.value;
    const slides = document.querySelectorAll('.slide-card');
    slides.forEach(slide => {
      slide.className = `slide-card ${selectedTheme}`;
    });
  });

  // Device Frame Selector Handler
  deviceSelect.addEventListener('change', (e) => {
    const device = e.target.value;
    const frames = document.querySelectorAll('.phone-frame');
    frames.forEach(frame => {
      if (device === 'pixel9') {
        frame.style.borderRadius = '32px';
        frame.style.borderColor = '#1a1a20';
      } else {
        frame.style.borderRadius = '40px';
        frame.style.borderColor = '#2d2d35';
      }
    });
  });

  // PNG Export Engine via html2canvas
  async function exportSlideToPNG(slideId, resolution = '1242x2688') {
    const slideElem = document.getElementById(`slide${slideId}`);
    if (!slideElem) return;

    // Dimensions scaling factor
    const scale = resolution === '1242x2688' ? 3.18 : 2.76;

    try {
      const canvas = await html2canvas(slideElem, {
        scale: scale,
        useCORS: true,
        allowTaint: true,
        backgroundColor: null
      });

      const imageURI = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `TeamClock_AppStore_Slide_${slideId}.png`;
      link.href = imageURI;
      link.click();
    } catch (err) {
      console.error('PNG Export Failed:', err);
    }
  }

  // Single Slide Download Event
  downloadCurrentBtn.addEventListener('click', () => {
    downloadCurrentBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Exporting...';
    const resolution = document.getElementById('resolutionSelect').value;
    setTimeout(async () => {
      await exportSlideToPNG(activeSlideId, resolution);
      downloadCurrentBtn.innerHTML = '<i class="fa-solid fa-download"></i> Download This Slide PNG';
    }, 100);
  });

  // Export All Slides Batch Handler
  exportAllBtn.addEventListener('click', async () => {
    exportAllBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Exporting 6 Slides...';
    const resolution = document.getElementById('resolutionSelect').value;

    for (let i = 1; i <= 6; i++) {
      await exportSlideToPNG(i, resolution);
      await new Promise(r => setTimeout(r, 600));
    }

    exportAllBtn.innerHTML = '<i class="fa-solid fa-file-export"></i> Export All 6 Slides (PNG)';
  });

  // Initial Load
  loadFormForSlide(1);
});
