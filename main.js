const backgrounds = document.querySelectorAll('.background');
const images = Array.from(document.querySelectorAll('#sliderImages img'));
const dotsWrap = document.getElementById('dots');
let idx = 0;
let timer;

// Build dots
images.forEach((_, i) => {
  const d = document.createElement('div');
  d.className = 'dot' + (i === 0 ? ' active' : '');
  d.addEventListener('click', () => { goTo(i); resetTimer(); });
  dotsWrap.appendChild(d);
});

const dots = Array.from(dotsWrap.children);

function goTo(i) {
  idx = i;
  update();
}

function update() {
  const n = images.length;
  images.forEach(img => img.className = '');
  backgrounds.forEach(bg => bg.classList.remove('active'));
  dots.forEach(d => d.classList.remove('active'));

  const prevIdx = (idx - 1 + n) % n;
  const nextIdx = (idx + 1) % n;

  images[idx].className = 'active';
  images[prevIdx].className = 'previous';
  images[nextIdx].className = 'next';
  images.forEach((_, i) => {
    if (i !== idx && i !== prevIdx && i !== nextIdx)
      images[i].className = 'inactive';
  });

  backgrounds[idx].classList.add('active');
  dots[idx].classList.add('active');
}

function advance() {
  idx = (idx + 1) % images.length;
  update();
}

function resetTimer() {
  clearInterval(timer);
  timer = setInterval(advance, 3200);
}

update();
resetTimer();