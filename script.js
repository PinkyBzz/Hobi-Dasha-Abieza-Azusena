const app = document.getElementById('app');
const audio = document.getElementById('globalAudio');
const nav = document.querySelector('.main-nav');
const navToggle = document.querySelector('.nav-toggle');
const transitionLayer = document.getElementById('pageTransition');
const yearEl = document.getElementById('year');
const minimizeBtn = document.getElementById('minimizePlayer');
const playPauseBtn = document.getElementById('playPause');
const muteToggleBtn = document.getElementById('muteToggle');
const progressWrap = document.querySelector('.progress-wrap');
const progressFill = document.querySelector('.progress-fill');
const timeLabel = document.getElementById('timeLabel');
const playerShell = minimizeBtn.closest('.player-shell');
const volumeSlider = document.getElementById('volumeSlider');

yearEl.textContent = new Date().getFullYear();

let hasUserInteracted = false;
let currentRoute = '';

const routes = {
  '/': renderHome,
  '/song': renderSong,
  '/band': renderBand
};

function renderHome(){
  return `
  <section class="section" data-animate>
    <div class="hero-intro">
      <div class="hero-badge"><span>Hobi Musik</span> • Profil</div>
      <h1>Halo, saya Dasha Abieza Azusena</h1>
      <p class="lead">saya berusia 18 tahun dan murid aktif kelas 12 RPL di SMKS Nurul iman Jakarta. Musik buat saya bukan sekadar suara — dia jadi ruang ekspresi, pelarian yang sehat, dan cara memahami emosi sendiri.</p>
      <div class="grid-two">
        <div class="highlight-box">
          <strong>Kenapa suka bermusik?</strong>
          <ul>
            <li>Menyalurkan perasaan tanpa harus banyak kata</li>
            <li>Mengurangi stres dan bikin fokus</li>
            <li>Belajar disiplin lewat latihan instrumen</li>
            <li>Bangun kebersamaan saat ngeband</li>
          </ul>
        </div>
        <div class="highlight-box">
          <strong>Apa yang saya pelajari?</strong>
          <ul>
            <li>Struktur lagu & dinamika</li>
            <li>Mendengarkan tim (chemistry band)</li>
            <li>Kreativitas dalam interpretasi</li>
            <li>Komitmen & konsistensi</li>
          </ul>
        </div>
      </div>
      <p>Lewat website ini saya mau berbagi sedikit tentang lagu favorit dan band yang banyak ngasih pengaruh ke cara saya melihat musik. Semoga bisa jadi inspirasi juga!</p>
    </div>
  </section>`;
}

function renderSong(){
  return `
  <section class="section" data-animate>
    <h2>Lagu Favorit: Whatever – Oasis</h2>
    <div class="media-block" aria-label="Pemutar lagu Whatever">
      <video src="whatever.mp4" muted loop playsinline></video>
      <div class="media-caption">Cover album definitely maybe</div>
    </div>
    <div class="prose">
      <p><em>"Whatever"</em> buat saya itu lagu tentang kebebasan jadi diri sendiri. Liriknya sederhana tapi punya vibe optimis dan lega.</p>
      <p>Alasan saya suka:</p>
      <ul>
        <li>Pesan tentang menerima diri & jalani hidup sesuai versi terbaik kita.</li>
        <li>Nuansa orkestrasi ringan yang bikin suasana hangat.</li>
        <li>Melodi vokal yang gampang nempel tapi nggak ngebosenin.</li>
        <li>Bisa jadi mood booster waktu lagi capek atau mentok.</li>
      </ul>
      <p>Setiap dengar lagu ini saya ngerasa lebih santai dan inget kalau nggak apa-apa jalan pelan selama tetap maju.</p>
    </div>
  </section>`;
}

function renderBand(){
  return `
  <section class="section" data-animate>
    <h2>Band Favorit: Oasis</h2>
    <figure class="img-band">
      <img src="oasis.jpg" alt="Foto band Oasis" loading="lazy" />
    </figure>
    <div class="prose">
      <p>Oasis jadi salah satu band Britpop yang paling ngaruh ke perkembangan musik modern, terutama soal attitude dan cara mereka bikin lagu antemik.</p>
      <p>Kenapa saya suka Oasis:</p>
      <ul>
        <li>Lirik apa adanya tapi emosional.</li>
        <li>Chord progression simpel tapi efektif.</li>
        <li>Energi band yang solid dan khas.</li>
        <li>Lagu-lagu mereka relevan buat banyak suasana.</li>
      </ul>
      <p>Lagu-lagu mereka ngajarin saya kalau sederhana itu bukan berarti biasa aja — justru bisa kuat kalau tulus dan tepat rasa.</p>
    </div>
  </section>`;
}

function navigate(){
  const hash = location.hash.replace('#','') || '/';
  if(hash === currentRoute) return; 
  const view = routes[hash] ? routes[hash]() : notFound();
  triggerPageTransition();
  app.innerHTML = view;
  currentRoute = hash;
  updateActiveLink();
  focusMain();
  revealAnimated();
}

function notFound(){
  return `<section class="section"><h2>Halaman tidak ditemukan</h2><p>Link yang kamu tuju belum tersedia.</p></section>`;
}

function updateActiveLink(){
  document.querySelectorAll('[data-link]').forEach(a => {
    const target = a.getAttribute('href').replace('#','');
    a.classList.toggle('active', target === currentRoute);
  });
  if(nav.getAttribute('aria-expanded')==='true') toggleNav();
}

function toggleNav(){
  const expanded = nav.getAttribute('aria-expanded') === 'true';
  nav.setAttribute('aria-expanded', String(!expanded));
  navToggle.setAttribute('aria-expanded', String(!expanded));
}

navToggle.addEventListener('click', toggleNav);

function triggerPageTransition(){
  transitionLayer.classList.add('active');
  setTimeout(()=>transitionLayer.classList.remove('active'), 600);
}

function focusMain(){
  app.focus({preventScroll:true});
}

function revealAnimated(){
  const els = app.querySelectorAll('[data-animate]');
  els.forEach((el,i)=>{
    el.style.animationDelay = (0.05 + i*0.08)+'s';
  });
}

audio.addEventListener('play', ()=>{ hasUserInteracted = true; });

function toggleMinimize(){
  const shell = minimizeBtn.closest('.player-shell');
  const minimizing = !shell.classList.contains('minimized');
  if(minimizing){
    shell.classList.add('minimizing');
    setTimeout(()=>{
      shell.classList.remove('minimizing');
      shell.classList.add('minimized');
      minimizeBtn.setAttribute('data-state','minimized');
      minimizeBtn.textContent='▴';
  minimizeBtn.setAttribute('aria-label','Expand player');
      minimizeBtn.title='Expand (M)';
      minimizeBtn.focus({preventScroll:true});
    },360);
  }else{
    shell.classList.add('expanding');
    shell.classList.remove('minimized');
    requestAnimationFrame(()=>{
      shell.classList.add('expanding-active');
      setTimeout(()=>{
        shell.classList.remove('expanding','expanding-active');
      },520);
    });
    minimizeBtn.setAttribute('data-state','expanded');
    minimizeBtn.textContent='▾';
    minimizeBtn.setAttribute('aria-label','Minimize player');
    minimizeBtn.title='Minimize (M)';
  }
}
minimizeBtn.addEventListener('click', toggleMinimize);
window.addEventListener('keydown', e=>{
  if(e.key.toLowerCase()==='m') toggleMinimize();
});


function formatTime(sec){
  if(isNaN(sec)) return '0:00';
  const m = Math.floor(sec/60);
  const s = Math.floor(sec%60).toString().padStart(2,'0');
  return `${m}:${s}`;
}

function updateTime(){
  timeLabel.textContent = `${formatTime(audio.currentTime)} / ${formatTime(audio.duration||0)}`;
  const pct = audio.duration ? (audio.currentTime / audio.duration)*100 : 0;
  progressFill.style.width = pct + '%';
  progressWrap.setAttribute('aria-valuenow', pct.toFixed(2));
}

audio.addEventListener('timeupdate', updateTime);
audio.addEventListener('loadedmetadata', updateTime);

playPauseBtn.addEventListener('click', ()=>{
  if(audio.paused){
    audio.play().catch(()=>{});
  }else{audio.pause();}
});
audio.addEventListener('play', ()=>{ playPauseBtn.textContent = '❚❚'; playPauseBtn.dataset.state='play'; });
audio.addEventListener('pause', ()=>{ playPauseBtn.textContent = '▶'; playPauseBtn.dataset.state='pause'; });

muteToggleBtn.addEventListener('click', ()=>{
  audio.muted = !audio.muted;
  muteToggleBtn.textContent = audio.muted ? '🔈' : '🔊';
});

if(volumeSlider){
  audio.volume = parseFloat(volumeSlider.value || '1');
  function syncVolFill(){
    const pct = (audio.muted ? 0 : audio.volume)*100;
    volumeSlider.style.setProperty('--p', pct+'%');
    volumeSlider.setAttribute('aria-valuenow', String(Math.round(pct)));
  }
  volumeSlider.addEventListener('input', e=>{
    audio.volume = parseFloat(e.target.value);
    audio.muted = audio.volume === 0; 
    muteToggleBtn.textContent = audio.muted ? '🔈' : '🔊';
    syncVolFill();
  });
  audio.addEventListener('volumechange', syncVolFill);
  syncVolFill();
}

let isSeeking = false;
function seek(event, isKeyboard=false){
  const rect = progressWrap.getBoundingClientRect();
  let ratio = 0;
  if(isKeyboard){
  }else{
    ratio = (event.clientX - rect.left)/rect.width;
    ratio = Math.min(1, Math.max(0, ratio));
    audio.currentTime = ratio * (audio.duration||0);
  }
  updateTime();
}
progressWrap.addEventListener('pointerdown', e=>{isSeeking=true;seek(e);});
window.addEventListener('pointermove', e=>{if(isSeeking) seek(e);});
window.addEventListener('pointerup', ()=>{isSeeking=false;});

progressWrap.addEventListener('keydown', e=>{
  if(!audio.duration) return;
  let delta = 0;
  if(e.key==='ArrowRight') delta = 5;
  if(e.key==='ArrowLeft') delta = -5;
  if(delta!==0){
    audio.currentTime = Math.min(audio.duration, Math.max(0, audio.currentTime + delta));
    updateTime();
    e.preventDefault();
  }
});

if(audio.readyState>=1) updateTime();

audio.addEventListener('play', ()=>{ playPauseBtn.textContent='❚❚'; });
audio.addEventListener('pause', ()=>{ playPauseBtn.textContent='▶'; });

const observer = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    const vid = entry.target;
    if(entry.isIntersecting){
      vid.play().catch(()=>{});
    }else{
      vid.pause();
    }
  });
},{threshold:.35});

function watchInlineVideos(){
  document.querySelectorAll('video[playsinline]').forEach(v=>observer.observe(v));
}

window.addEventListener('hashchange', ()=>{ navigate(); setTimeout(watchInlineVideos,30); });

navigate();
setTimeout(watchInlineVideos,50);

function evaluateCompact(){
  if(!playerShell || playerShell.classList.contains('minimized')){ playerShell.classList.remove('compact'); return; }
  const width = playerShell.getBoundingClientRect().width;
  if(width < 500){
    playerShell.classList.add('compact');
  } else {
    playerShell.classList.remove('compact');
  }
}

window.addEventListener('load', evaluateCompact);
document.fonts && document.fonts.addEventListener && document.fonts.addEventListener('loadingdone', evaluateCompact);

window.scrollTo(0,0);
