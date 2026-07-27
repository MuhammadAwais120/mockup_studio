const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

async function renderSlides() {
  const outputDir = path.join(__dirname, 'exported_slides');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  console.log('Launching headless Chrome to render 6 mockup slides...');
  const browser = await puppeteer.launch({
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 2800, height: 1600, deviceScaleFactor: 2 });
  
  const fileUrl = `file://${path.join(__dirname, 'index.html')}`;
  await page.goto(fileUrl, { waitUntil: 'networkidle0' });

  // Wait extra time for web fonts and icons to load cleanly
  await new Promise(resolve => setTimeout(resolve, 2500));

  const slides = [
    { id: '#slide1', name: 'Slide_1_Hero_Vision.png' },
    { id: '#slide2', name: 'Slide_2_Focus_Pomodoro.png' },
    { id: '#slide3', name: 'Slide_3_World_Clock.png' },
    { id: '#slide4', name: 'Slide_4_Smart_Alarms.png' },
    { id: '#slide5', name: 'Slide_5_Add_Alarm.png' },
    { id: '#slide6', name: 'Slide_6_City_Search.png' },
  ];

  for (const slide of slides) {
    const element = await page.$(slide.id);
    if (element) {
      const outputPath = path.join(outputDir, slide.name);
      await element.screenshot({ path: outputPath, omitBackground: true });
      console.log(`Saved: ${slide.name}`);
    }
  }

  await browser.close();
  console.log('All 6 slides successfully rendered and exported!');
}

renderSlides().catch(err => {
  console.error('Error rendering slides:', err);
  process.exit(1);
});
