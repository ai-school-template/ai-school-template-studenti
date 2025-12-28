(function () {
  const path = window.location.pathname;

  const isPages = path.includes("/pages/");

  const header = document.createElement("header");
  header.className = "global-header";

  const basePath = path.includes("/pages/") ? "../" : "";

  const navLinks = `
    <a href="${basePath}index.html">Home</a>
  `;

  const logoLink = `${basePath}index.html`;

  header.innerHTML = `
    <div class="global-header-content">
      <a href="${logoLink}" class="global-logo">
        <img src="${basePath}assets/brand/logo_edubot_horizontal.png" alt="Logo AI co-tutor">
      </a>
      <nav class="global-nav">
        ${navLinks}
      </nav>
    </div>
  `;

  document.body.insertBefore(header, document.body.firstChild);

  document.body.classList.add("with-global-header");

  function syncGlobalHeaderPadding() {
    const header = document.querySelector('header.global-header');
    if (!header) return;

    const h = header.offsetHeight || 60;
    document.body.style.paddingTop = (h + 4) + 'px'; // +4px tolleranza
  }

  // Sincronizza immediatamente
  syncGlobalHeaderPadding();

  // Aggiorna su resize
  window.addEventListener('resize', syncGlobalHeaderPadding);

  // Aggiorna su cambio orientamento
  window.addEventListener('orientationchange', syncGlobalHeaderPadding);

  // ========================================
  // PULSANTE "TORNA SU" (SCROLL-TO-TOP) — FIX MINIMO SAFE
  // ========================================
  (function initScrollTopButtonSafe(){

    function setup(){

      try{

        // Evita duplicati
        if (document.getElementById('scrollTopBtn')) return;



        // Inietta CSS per il pulsante (1 sola volta)
        if (!document.getElementById('scrollTopStyle')) {

          const style = document.createElement('style');
          style.id = 'scrollTopStyle';
          style.textContent = `
            #scrollTopBtn {
              position: fixed;
              bottom: 88px;
              right: 20px;
              width: 48px;
              height: 48px;
              background: #085078;
              color: #F1F1F1;
              border: none;
              border-radius: 999px;
              box-shadow: 0 4px 16px rgba(8, 80, 120, 0.3);
              cursor: pointer;
              z-index: 9999;
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: 1.5rem;
              line-height: 1;
              transition: opacity 0.3s ease, visibility 0.3s ease, transform 0.2s ease;
              opacity: 0;
              visibility: hidden;
              transform: scale(0.8);
            }
            #scrollTopBtn.visible {
              opacity: 1;
              visibility: visible;
              transform: scale(1);
            }
            #scrollTopBtn:hover {
              background: #003B5C;
              transform: scale(1.05);
              box-shadow: 0 6px 20px rgba(8, 80, 120, 0.4);
            }
            #scrollTopBtn:focus {
              outline: 3px solid rgba(241, 241, 241, 0.6);
              outline-offset: 2px;
            }
            #scrollTopBtn:active {
              transform: scale(0.95);
            }
          `;
          document.head.appendChild(style);
        }



        // Se body non è ancora pronto, esci (verrà richiamato dopo DOMContentLoaded)
        if (!document.body) return;



        // Crea il pulsante
        const scrollTopBtn = document.createElement('button');
        scrollTopBtn.id = 'scrollTopBtn';
        scrollTopBtn.setAttribute('aria-label', 'Torna su');
        scrollTopBtn.setAttribute('title', 'Torna su');
        scrollTopBtn.setAttribute('type', 'button');
        scrollTopBtn.textContent = '↑';
        document.body.appendChild(scrollTopBtn);



        // Funzione per mostrare/nascondere il pulsante
        function toggleScrollTopButton() {
          if (window.scrollY > 250) scrollTopBtn.classList.add('visible');
          else scrollTopBtn.classList.remove('visible');
        }



        // Listener scroll (passive per performance)
        window.addEventListener('scroll', toggleScrollTopButton, { passive: true });



        // Listener click per tornare su
        scrollTopBtn.addEventListener('click', function() {
          try {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } catch(e) {
            window.scrollTo(0, 0);
          }
        });



        // Stato iniziale
        toggleScrollTopButton();
      }catch(e){
        // silenzioso: non deve rompere nulla
      }
    }



    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', setup);
    } else {
      setup();
    }

  })();
})();
