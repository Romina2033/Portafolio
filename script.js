
const tabLinks = document.querySelectorAll('.tab-link');
const tabContents = document.querySelectorAll('.tab-content');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

tabLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const targetTab = link.dataset.tab;


    tabLinks.forEach(l => l.classList.remove('active'));
    link.classList.add('active');

    tabContents.forEach(section => {
      section.classList.toggle('active', section.id === targetTab);
    });


    if(navMenu.classList.contains('open')){
      navMenu.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });
});


hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navMenu.classList.toggle('open');
  const expanded = hamburger.classList.contains('open');
  hamburger.setAttribute('aria-expanded', expanded.toString());
});




document.addEventListener('DOMContentLoaded', () => {
  tsParticles.load('tsparticles', {
    fpsLimit: 60,
    background: {
      color: "transparent" 
    },
    interactivity: {
      events: {
        onHover: {
          enable: true,
          mode: 'repulse' 
        },
        onClick: {
          enable: true,
          mode: 'push' 
        },
        resize: true
      },
      modes: {
        repulse: {
          distance: 100, 
          duration: 0.4
        },
        push: {
          quantity: 4 
        }
      }
    },
    particles: {
      color: {
        value: '#A3BFE6' 
      },
      links: {
        color: '#A3BFE6', 
        distance: 150,
        enable: true,
        opacity: 0.2,
        width: 1
      },
      collisions: {
        enable: true
      },
      move: {
        direction: 'none',
        enable: true,
        outModes: {
          default: 'bounce'
        },
        random: false,
        speed: 1, 
        straight: false
      },
      number: {
        density: {
          enable: true,
          area: 800
        },
        value: 60 
      },
      opacity: {
        value: 0.4,
        random: true
      },
      shape: {
        type: 'circle' 
      },
      size: {
        value: { min: 1, max: 4 },
        random: true
      }
    },
    detectRetina: true
  });
});