const DEFAULT_CANDIDATES = [
  { id: 1, nome: "Nico Arezzo", brano: "Volo", genere: "Cantautorato Pop", bio: "Cantautore siciliano con uno stile intimo, chitarra acustica e testi diretti.", votes: 142, img: "foto/NicoArezzo.jpg", spec: "1080p • 184MB", link: "https://youtu.be/k2j8epBO6EA?is=mgD1HQ1y8yxrpQjQ" },
  { id: 2, nome: "Sarah Toscano", brano: "Tacchi (fra le dita)", genere: "Dance Pop", bio: "Giovane voce pop italiana dal sound moderno, ritmato e perfetto per il palco.", votes: 158, img: "foto/SarahToscano.jpg", spec: "4K • 390MB", link: "https://youtu.be/QZTSvReFMdo?is=PG3cY03JDMmi0_kN" },
  { id: 3, nome: "Sethu", brano: "Cause perse", genere: "Alt Urban", bio: "Artista ligure che mescola sonorità urban, chitarre distorte ed energia punk.", votes: 131, img: "foto/Sethu.jpg", spec: "1080p • 120MB", link: "https://youtu.be/ulJU59X4KB4?is=C-az1BUBbWj5ddy5" },
  { id: 4, nome: "ISIDE", brano: "Paradiso", genere: "Elettropop", bio: "Progetto bergamasco caratterizzato da sintetizzatori sognanti e beat elettronici.", votes: 119, img: "foto/Iside.jpg", spec: "1080p • 215MB", link: "https://www.youtube.com/watch?v=K-sTVJXObbw&list=RDK-sTVJXObbw&start_radio=1" },
  { id: 5, nome: "Tony Boy", brano: "Leanin'", genere: "Melodic Urban", bio: "Rapper padovano tra i nomi più seguiti della nuova onda urban introspettiva.", votes: 165, img: "foto/TonyBoy.jpg", spec: "1080p • 260MB", link: "https://youtu.be/wPcb7rrKkkA?is=KlybP5h9I-25C2sY" },
  { id: 6, nome: "Birthh", brano: "Supermarket", genere: "Alt Pop", bio: "Cantautrice e producer toscana dal respiro internazionale con beat ricercati.", votes: 111, img: "foto/Birthh.jpg", spec: "1080p • 150MB", link: "https://www.youtube.com/watch?v=JDxsBoeJ5EM&list=RDJDxsBoeJ5EM&start_radio=1" },
  { id: 7, nome: "bnkr44", brano: "Governo Punk", genere: "Alt Pop / Punk", bio: "Collettivo toscano esplosivo che unisce pop punk, elettronica e club culture.", votes: 150, img: "foto/bnkr44.jpg", spec: "4K • 440MB", link: "https://www.youtube.com/watch?v=0SlTuKd8qLA&list=RD0SlTuKd8qLA&start_radio=1" },
  { id: 8, nome: "GINEVRA", brano: "Club Metro", genere: "Nu-Soul / Electro", bio: "Cantautrice e producer torinese dalle atmosfere notturne, R&B ed elettroniche.", votes: 128, img: "foto/Ginevra.jpg", spec: "1080p • 175MB", link: "https://youtu.be/wqoicvhnKpY?is=Tx48e0dliVn8IA4n" },
  { id: 9, nome: "Chiara Cami", brano: "Alibi", genere: "Indie Pop", bio: "Giovane cantautrice selezionata tra le nuove promesse della scena indie.", votes: 98, img: "foto/ChiaraCami.jpg", spec: "1080p • 290MB", link: "https://youtu.be/EoOzZ2vFKZA?is=sPNvaslwQy-EJFw9" },
  { id: 10, nome: "Delia", brano: "Sicilia Bedda", genere: "Folk / World Pop", bio: "Artista siciliana che fonde tradizione vocale mediterranea e suoni moderni.", votes: 137, img: "foto/Delia.jpg", spec: "1080p • 140MB", link: "https://www.youtube.com/watch?v=W-sHgSBy82o&list=RDW-sHgSBy82o&start_radio=1" }
];

function getCandidates() {
  const stored = localStorage.getItem('neonote_candidates_v7');
  if (!stored) {
    localStorage.setItem('neonote_candidates_v7', JSON.stringify(DEFAULT_CANDIDATES));
    return DEFAULT_CANDIDATES;
  }
  return JSON.parse(stored);
}

function getVotedList() {
  return JSON.parse(localStorage.getItem('neonote_voted_v7')) || [];
}

function getCurrentUser() {
  return JSON.parse(localStorage.getItem('neonote_user_v2'));
}

function renderNavbarAuth() {
  const box = document.getElementById('navAuthArea');
  if (!box) return;
  const user = getCurrentUser();
  if (user) {
    box.innerHTML = `
      <span style="font-size:0.82rem; color:var(--lime-neon); font-weight:600;">● ${user.nome}</span>
      <button onclick="logoutUser()" class="btn btn-outline">Logout</button>
    `;
  } else {
    box.innerHTML = `
      <a href="registrazione.html?tab=login" class="btn btn-purple">Login</a>
      <a href="registrazione.html?tab=utente" class="btn btn-lime">Sign up</a>
    `;
  }
}

function logoutUser() {
  localStorage.removeItem('neonote_user_v2');
  window.location.reload();
}

function voteForCandidate(id, callback) {
  const user = getCurrentUser();
  if (!user) {
    alert("Devi effettuare il Login o registrarti per poter votare!");
    window.location.href = "registrazione.html?tab=login";
    return;
  }
  const voted = getVotedList();
  if (voted.includes(id)) {
    alert("Hai già votato questo candidato!");
    return;
  }
  const list = getCandidates().map(c => c.id === id ? { ...c, votes: c.votes + 1 } : c);
  voted.push(id);
  localStorage.setItem('neonote_candidates_v7', JSON.stringify(list));
  localStorage.setItem('neonote_voted_v7', JSON.stringify(voted));
  if (callback) callback();
}

function injectGlobalLayout() {
  const nav = document.querySelector('.nav-links');
  if (nav) {
    const current = window.location.pathname.split('/').pop() || 'index.html';
    const pages = [
      { href: 'index.html', label: 'Home' },
      { href: 'candidati.html', label: 'Candidati' },
      { href: 'votazioni.html', label: 'Classifica' },
      { href: 'biglietti.html', label: 'Biglietti' },
      { href: 'challenge.html', label: 'Challenge' },
      { href: 'galleria.html', label: 'Eventi Precedenti' },
      { href: 'regolamento.html', label: 'Regolamento & Video' },
      { href: 'legale.html', label: 'Info & Contatti' }
    ];
    nav.innerHTML = pages.map(p =>
      `<a href="${p.href}" class="${current === p.href ? 'active' : ''}">${p.label}</a>`
    ).join('');
  }

  let footer = document.querySelector('footer');
  if (!footer) {
    footer = document.createElement('footer');
    document.body.appendChild(footer);
  }
  footer.innerHTML = `
    <div class="footer-wrap">
      <div class="footer-col">
        <div class="logo" style="display:flex; align-items:center; gap:10px;">
  <img src="foto/neoNote.jpg" alt="neoNote Logo" style="width:40px; height:40px; border-radius:50%; object-fit:cover;">
  <span>neoNote</span>
</div>
        <p style="color:var(--lime-neon); font-size:0.84rem; font-weight:700; margin-top:0.6rem;">"NeoNote Turn Up the Neon, Rock the Boat!"</p>
        <p style="color:var(--text-muted); font-size:0.82rem; margin-top:0.4rem;">Roma, Piazza S. Giovanni in Laterano<br>Email: neonotemusiccontest@gmail.com</p>
      </div>
      <div class="footer-col">
        <h4>Esplora</h4>
        <ul>
          <li><a href="index.html">Home Page</a></li>
          <li><a href="candidati.html">Pagina Candidati</a></li>
          <li><a href="votazioni.html">Classifica</a></li>
          <li><a href="biglietti.html">Vendita Biglietti</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Evento & Regole</h4>
        <ul>
          <li><a href="challenge.html">Fan Challenges & Sponsor</a></li>
          <li><a href="galleria.html">Eventi Precedenti</a></li>
          <li><a href="regolamento.html">Regolamento & Formato Video</a></li>
          <li><a href="legale.html">Informative & Contatti</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Area Utenti</h4>
        <ul>
          <li><a href="registrazione.html?tab=login">Login / Logout</a></li>
          <li><a href="registrazione.html?tab=utente">Registrazione Utente</a></li>
          <li><a href="registrazione.html?tab=artista">Candida Artista</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Community Ufficiale</h4>
        <ul>
          <li><a href="https://t.me/+NQBwgEVVpE84NDlk" target="_blank">Canale Telegram ↗</a></li>
          <li><a href="https://whatsapp.com/channel/0029VbDxUZD2v1Irr0lQc72j" target="_blank">Canale WhatsApp ↗</a></li>
          <li><a href="https://www.facebook.com/people/NeoNote/61596574957034/" target="_blank" rel="noopener noreferrer">Pagina Facebook ↗</a></li>
          <li><a href="https://www.tiktok.com/@neonote4" target="_blank">TikTok @neonote4 ↗</a></li>
        </ul>
      </div>
    </div>
  `;
}

document.addEventListener('DOMContentLoaded', () => {
  injectGlobalLayout();
  renderNavbarAuth();
});

/* SCORRIMENTO AUTOMATICO FLUIDO E INFINITO SENZA BLOCCHI */
function startAutoCarousel(trackId, speed = 1) {
  const track = document.getElementById(trackId);
  if (!track) return;

  // Disattiva lo scroll-behavior smooth del CSS durante il movimento automatico
  track.style.scrollBehavior = 'auto';

  let isPaused = false;
  let resumeTimer = null;
  let exactScroll = 0;

  // Pausa al passaggio del mouse o al tocco
  track.addEventListener('mouseenter', () => { isPaused = true; });
  track.addEventListener('mouseleave', () => {
    exactScroll = track.scrollLeft;
    isPaused = false;
  });
  track.addEventListener('touchstart', () => { isPaused = true; }, { passive: true });
  track.addEventListener('touchend', () => {
    clearTimeout(resumeTimer);
    resumeTimer = setTimeout(() => {
      exactScroll = track.scrollLeft;
      isPaused = false;
    }, 1500);
  });

  // Pausa quando si cliccano le frecce ‹ › e riattiva lo scorrimento fluido dopo
  const wrapper = track.closest('.carousel-wrapper');
  if (wrapper) {
    wrapper.querySelectorAll('.arrow-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        isPaused = true;
        track.style.scrollBehavior = 'smooth';
        clearTimeout(resumeTimer);
        resumeTimer = setTimeout(() => {
          track.style.scrollBehavior = 'auto';
          exactScroll = track.scrollLeft;
          isPaused = false;
        }, 2000);
      });
    });
  }

  // Avvia dopo che le card sono state generate da index.html
  setTimeout(() => {
    if (track.children.length === 0) return;

    // Duplica le card per creare un loop continuo senza scatti
    track.innerHTML += track.innerHTML;
    const halfWidth = track.scrollWidth / 2;

    function step() {
      if (!isPaused) {
        exactScroll += speed;
        if (exactScroll >= halfWidth) {
          exactScroll = 0;
        }
        track.scrollLeft = exactScroll;
      }
      requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }, 800);
}

document.addEventListener('DOMContentLoaded', () => {
  startAutoCarousel('artistsTrack', 0.8); // Velocità concorrenti
  startAutoCarousel('votesTrack', 0.5);   // Velocità canzoni / votazioni
});

/* PLAYER AUDIO MP3 CON BOTTONE PLAY / PAUSA */
document.addEventListener('DOMContentLoaded', () => {
  const audio = new Audio('foto/volo.mp3'); // <--- Cambia in 'foto/volo.mp3' se lo metti nella cartella foto
  audio.loop = true;
  audio.volume = 0.5;

  let isPlaying = false;
  let userPaused = false;

  const musicBtn = document.createElement('button');
  musicBtn.innerHTML = '▶ Play • Volo';
  musicBtn.style.cssText = `
    position: fixed;
    bottom: 22px;
    right: 22px;
    z-index: 9999;
    background: rgba(20, 20, 20, 0.94);
    color: var(--lime-neon, #AAFF00);
    border: 2px solid var(--lime-neon, #AAFF00);
    border-radius: 999px;
    padding: 0.7rem 1.3rem;
    font-family: 'Encode Sans', sans-serif;
    font-size: 0.88rem;
    font-weight: 700;
    cursor: pointer;
    box-shadow: 0 0 24px rgba(170, 255, 0, 0.45);
    backdrop-filter: blur(8px);
    display: flex;
    align-items: center;
    gap: 8px;
    transition: all 0.25s ease;
  `;
  document.body.appendChild(musicBtn);

  function updateUI(playing) {
    isPlaying = playing;
    if (playing) {
      musicBtn.innerHTML = '⏸ Pausa • Volo';
      musicBtn.style.background = 'var(--purple-neon, #7D51FE)';
      musicBtn.style.color = '#FFFFFF';
    } else {
      musicBtn.innerHTML = '▶ Play • Volo';
      musicBtn.style.background = 'rgba(20, 20, 20, 0.94)';
      musicBtn.style.color = 'var(--lime-neon, #AAFF00)';
    }
  }

  // Tenta avvio automatico immediato o al primo clic sulla pagina
  audio.play().then(() => updateUI(true)).catch(() => {
    const unlock = () => {
      if (!userPaused && !isPlaying) {
        audio.play().then(() => updateUI(true)).catch(() => {});
      }
      document.removeEventListener('click', unlock);
      document.removeEventListener('touchstart', unlock);
    };
    document.addEventListener('click', unlock);
    document.addEventListener('touchstart', unlock, { passive: true });
  });

  musicBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (isPlaying) {
      userPaused = true;
      audio.pause();
      updateUI(false);
    } else {
      userPaused = false;
      audio.play().then(() => updateUI(true));
    }
  });
});
