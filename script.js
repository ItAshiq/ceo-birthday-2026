const $ = (id) => document.getElementById(id);

// Gentle reveal as sections enter the screen
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(section => revealObserver.observe(section));

$('beginButton').addEventListener('click', () => {
  $('hello').scrollIntoView({ behavior: 'smooth' });
});

$('giftButton').addEventListener('click', () => {
  $('giftButton').classList.add('open');
  $('giftMessage').classList.add('show');
  $('giftMessage').textContent = 'Surprise! You deserve all the beautiful things life has to offer. ♡';
});

// Six photo albums with a full-size photo viewer.
const albumData = {
  childhood: { title: "Childhood", files: ["photo-01.webp","photo-02.webp","photo-03.webp","photo-04.webp","photo-05.webp","photo-06.webp","photo-07.webp","photo-08.webp","photo-09.webp","photo-10.webp","numbered-01.webp","numbered-02.webp","numbered-03.webp","numbered-04.webp","numbered-05.webp","numbered-06.webp","numbered-07.webp","numbered-08.webp"] },
  "special-movements": { title: "Special Movements", files: ["photo-01.webp","photo-02.webp","photo-03.webp","photo-04.webp","photo-05.webp","photo-06.webp","photo-07.webp","photo-08.webp","photo-09.webp","photo-10.webp","photo-11.webp","photo-12.webp","photo-13.webp","photo-14.webp","photo-15.webp","photo-16.webp","photo-17.webp","numbered-01.webp","numbered-02.webp","numbered-03.webp","numbered-04.webp","numbered-05.webp","numbered-06.webp","numbered-07.webp"], videos: ["video-01.mp4"] },
  college: { title: "College life", files: ["photo-01.webp","photo-02.webp","photo-03.webp","photo-04.webp","photo-05.webp","photo-06.webp","photo-07.webp","photo-08.webp","photo-09.webp","photo-10.webp","photo-11.webp","photo-12.webp","photo-13.webp","photo-14.webp","photo-15.webp","photo-16.webp","photo-17.webp","photo-18.webp","photo-19.webp","numbered-01.webp","numbered-02.webp","numbered-03.webp","numbered-04.webp","numbered-05.webp","numbered-06.webp"] },
  uk: { title: "UK life", files: ["photo-01.webp","photo-02.webp","photo-03.webp","photo-04.webp","photo-05.webp","photo-06.webp","photo-07.webp","photo-08.webp","photo-09.webp","photo-10.webp","photo-11.webp","photo-12.webp","photo-13.webp","numbered-01.webp","numbered-02.webp","numbered-03.webp","numbered-04.webp","numbered-05.webp"] },
  adventures: { title: "Adventures", files: ["photo-01.webp","photo-02.webp","photo-03.webp","numbered-01.webp","numbered-02.webp","numbered-03.webp"] },
  achievements: { title: "Achievements", files: ["photo-01.jpg","photo-02.jpg","photo-03.jpg","photo-04.jpg"] }
};
const albumModal = $('albumModal');
const albumPhotoGrid = $('albumPhotoGrid');
const albumEmpty = $('albumEmpty');
const photoViewer = $('photoViewer');

function closeAlbum() {
  albumModal.classList.remove('open');
  document.body.style.overflow = '';
}
function openPhoto(src) {
  $('viewerPhoto').src = src;
  photoViewer.classList.add('open');
}
function closePhoto() {
  photoViewer.classList.remove('open');
  $('viewerPhoto').src = '';
}
const achievementReveal = $('achievementReveal');
const achievementClose = $('achievementClose');
const achievementHeroImage = document.querySelector('.achievement-photo-frame img');
const achievementScrollButton = $('achievementScrollButton');
const graduationGallery = $('graduationGallery');

function revealGraduationScrollButton() {
  if (achievementScrollButton) achievementScrollButton.hidden = false;
}
if (achievementHeroImage) {
  if (achievementHeroImage.complete && achievementHeroImage.naturalWidth > 0) {
    revealGraduationScrollButton();
  } else {
    achievementHeroImage.addEventListener('load', revealGraduationScrollButton, { once: true });
  }
}
if (achievementScrollButton && graduationGallery) {
  achievementScrollButton.addEventListener('click', () => {
    graduationGallery.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}
function closeAchievementReveal() {
  if (!achievementReveal) return;
  achievementReveal.classList.remove('open');
  achievementReveal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
if (achievementClose) achievementClose.addEventListener('click', closeAchievementReveal);
if (achievementReveal) {
  achievementReveal.addEventListener('click', e => {
    if (e.target === achievementReveal) closeAchievementReveal();
  });
}

document.querySelectorAll('.album-card').forEach(card => {
  card.addEventListener('click', () => {
    if (card.dataset.album === 'achievements') {
      achievementReveal.classList.add('open');
      achievementReveal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      return;
    }
    const album = albumData[card.dataset.album];
    if (!album) return;
    $('albumTitle').textContent = album.title;
    albumPhotoGrid.innerHTML = '';
    albumEmpty.hidden = true;
    let loadedCount = 0;
    album.files.forEach(filename => {
      const img = document.createElement('img');
      img.src = `images/${card.dataset.album}/${filename}`;
      img.alt = `${album.title} photograph`;
      img.loading = 'lazy';
      img.addEventListener('click', () => openPhoto(img.src));
      img.addEventListener('load', () => { loadedCount++; albumEmpty.hidden = true; });
      img.addEventListener('error', () => {
        img.remove();
        if (albumPhotoGrid.children.length === 0) albumEmpty.hidden = false;
      });
      albumPhotoGrid.appendChild(img);
    });
    (album.videos || []).forEach(filename => {
      const video = document.createElement('video');
      video.src = `images/${card.dataset.album}/${filename}`;
      video.controls = true;
      video.playsInline = true;
      video.preload = 'metadata';
      video.setAttribute('aria-label', `${album.title} video`);
      video.addEventListener('loadedmetadata', () => { albumEmpty.hidden = true; });
      video.addEventListener('error', () => video.remove());
      albumPhotoGrid.appendChild(video);
    });
    albumModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});
$('albumClose').addEventListener('click', closeAlbum);
$('viewerClose').addEventListener('click', closePhoto);
albumModal.addEventListener('click', e => { if (e.target === albumModal) closeAlbum(); });
photoViewer.addEventListener('click', e => { if (e.target === photoViewer) closePhoto(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closePhoto(); closeAlbum(); closeAchievementReveal(); }
});
// Use a cover photo when supplied; otherwise keep the designed placeholder artwork visible.
document.querySelectorAll('.album-cover img').forEach(img => {
  img.addEventListener('error', () => { img.style.display = 'none'; });
});

// Comedy-horror countdown: reveal the elderly portrait after the three-second tease.
const thirtyButton = $('thirtyRevealButton');
if (thirtyButton) {
  thirtyButton.addEventListener('click', () => {
    const stage = $('thirtyRevealStage');
    const countdown = $('thirtyCountdown');
    const portraitWrap = $('thirtyPortraitWrap');
    const portrait = $('thirtyPortrait');
    const punchline = $('thirtyPunchline');
    const photoNote = $('thirtyPhotoNote');

    thirtyButton.disabled = true;
    thirtyButton.textContent = 'TOO LATE. THE FUTURE IS COMING…';
    stage.hidden = false;
    portraitWrap.hidden = true;
    punchline.hidden = true;
    photoNote.hidden = true;

    let number = 3;
    countdown.textContent = '3…';
    const tick = () => {
      number -= 1;
      if (number > 0) {
        countdown.textContent = `${number}…`;
        window.setTimeout(tick, 850);
        return;
      }

      countdown.textContent = 'BEHOLD. YOUR FUTURE. 💀';
      portraitWrap.hidden = false;
      punchline.hidden = false;
      portrait.onerror = () => {
        portraitWrap.hidden = true;
        photoNote.hidden = false;
      };
      // If the image is not in the folder yet, show the setup note instead.
      if (portrait.complete && portrait.naturalWidth === 0) {
        portraitWrap.hidden = true;
        photoNote.hidden = false;
      }
    };
    window.setTimeout(tick, 850);
    stage.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}

// Candle interaction + birthday confetti celebration
function launchWishConfetti() {
  const layer = $('wishConfetti');
  if (!layer) return;
  layer.replaceChildren();
  const colors = ['#b97978', '#d9b99b', '#8f7580', '#e8c9bd', '#c6aa83', '#f4e9df'];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pieces = reducedMotion ? 18 : 58;
  for (let i = 0; i < pieces; i++) {
    const piece = document.createElement('span');
    const angle = (Math.PI * 2 * i / pieces) + (Math.random() - .5) * .42;
    const distance = 90 + Math.random() * 260;
    piece.className = 'confetti-piece';
    piece.style.background = colors[i % colors.length];
    piece.style.setProperty('--dx', `${Math.cos(angle) * distance}px`);
    piece.style.setProperty('--dy', `${Math.sin(angle) * distance - 45}px`);
    piece.style.setProperty('--spin', `${Math.random() * 900 - 450}deg`);
    piece.style.animationDelay = `${Math.random() * .18}s`;
    if (i % 3 === 0) piece.style.borderRadius = '50%';
    layer.appendChild(piece);
  }
  window.setTimeout(() => layer.replaceChildren(), 2400);
}

$('blowButton').addEventListener('click', () => {
  document.querySelectorAll('.candle').forEach(candle => candle.classList.add('out'));
  $('wishResult').textContent = 'Wish sent to the universe. May it find its way to you. ✨';
  $('blowButton').textContent = 'Your wish is on its way ♡';
  launchWishConfetti();
});
// Tap a timeline photo to see it large
document.querySelectorAll('.life-journey .life-milestone img').forEach(img => {
  img.tabIndex = 0;
  img.setAttribute('role', 'button');
  img.addEventListener('click', () => openPhoto(img.src));
  img.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openPhoto(img.src);
    }
  });
});
// Letter cards
document.querySelectorAll('.letter-card').forEach(card => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.letter-card').forEach(c => c.classList.remove('active'));
    card.classList.add('active');
    $('letterReveal').textContent = card.dataset.letter;
  });
});

// Restart experience
$('restartButton').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
  $('giftButton').classList.remove('open');
  $('giftMessage').classList.remove('show');
  document.querySelectorAll('.candle').forEach(c => c.classList.remove('out'));
  $('wishResult').textContent = '';
  $('blowButton').innerHTML = 'Blow out the candles <span>♡</span>';
  document.querySelectorAll('.letter-card').forEach(c => c.classList.remove('active'));
  $('letterReveal').textContent = 'Choose an envelope. A little note is waiting inside.';
  if ($('thirtyRevealButton')) {
    $('thirtyRevealButton').disabled = false;
    $('thirtyRevealButton').innerHTML = 'I\'M BRAVE ENOUGH — SHOW ME <span>↗</span>';
    $('thirtyRevealStage').hidden = true;
    $('thirtyPortraitWrap').hidden = true;
    $('thirtyPunchline').hidden = true;
    $('thirtyPhotoNote').hidden = true;
  }
});

//claude_code
// Shimmer while a photo loads, then fade it in
function softLoad(img) {
  if (img.complete && img.naturalWidth) return;
  img.classList.add('is-loading');
  img.addEventListener('load', () => img.classList.replace('is-loading', 'is-loaded'), { once: true });
  img.addEventListener('error', () => img.classList.remove('is-loading'), { once: true });
}
document.querySelectorAll('main img, .achievement-reveal img').forEach(softLoad);

// Album photos are created on click, so watch for them
new MutationObserver(changes => {
  changes.forEach(change => change.addedNodes.forEach(node => {
    if (node.tagName === 'IMG') softLoad(node);
  }));
}).observe(albumPhotoGrid, { childList: true });
// Purple theme toggle, remembered on this device
const themeButton = $('themeToggle');
function setPurple(on) {
  document.body.classList.toggle('purple', on);
  themeButton.setAttribute('aria-pressed', on);
  themeButton.querySelector('span').textContent = on ? 'Rose' : 'Purple';
}
try { setPurple(localStorage.getItem('theme') === 'purple'); } catch (e) {}
themeButton.addEventListener('click', () => {
  const on = !document.body.classList.contains('purple');
  setPurple(on);
  try { localStorage.setItem('theme', on ? 'purple' : 'rose'); } catch (e) {}
});
// Three-photo collage on each chapter card
const coverPhotos = {
  achievements: ['bsc-degree-01.webp', 'mba-degree-01.webp', 'graduation-01.webp']
};

document.querySelectorAll('.album-card').forEach(card => {
  const name = card.dataset.album;
  const cover = card.querySelector('.album-cover');
  const files = coverPhotos[name] || albumData[name].files.slice(0, 3);
  cover.querySelectorAll('img').forEach(img => img.remove());

  files.forEach(file => {
    const img = document.createElement('img');
    img.alt = '';
    img.addEventListener('load', () => cover.classList.add('has-photos'));
    img.addEventListener('error', () => img.remove());
    img.src = `images/${name}/${file}`;
    cover.insertBefore(img, cover.querySelector('.album-symbol'));
  });
});
// Three-photo collage on each chapter card
const coverPhotos = {
  achievements: ['bsc-degree-01.webp', 'mba-degree-01.webp', 'graduation-01.webp']
};

document.querySelectorAll('.album-card').forEach(card => {
  const name = card.dataset.album;
  const cover = card.querySelector('.album-cover');
  const files = coverPhotos[name] || albumData[name].files.slice(0, 3);
  cover.querySelectorAll('img').forEach(img => img.remove());

  files.forEach(file => {
    const img = document.createElement('img');
    img.alt = '';
    img.addEventListener('load', () => cover.classList.add('has-photos'));
    img.addEventListener('error', () => img.remove());
    img.src = `images/${name}/${file}`;
    cover.insertBefore(img, cover.querySelector('.album-symbol'));
  });
});
