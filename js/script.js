// Header scroll effect
const header = document.getElementById('site-header');
const onScroll = () => {
  header.classList.toggle('scrolled', window.scrollY > 20);
};
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Intersection Observer for reveal animations
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('active');
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Statistics counter animation
const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target.querySelector('.value');
    const target = parseInt(el.getAttribute('data-target'), 10);
    let start = 0;
    const step = Math.ceil(target / 60);
    const tick = () => {
      start += step;
      if (start >= target) {
        el.textContent = target + '+';
      } else {
        el.textContent = start;
        requestAnimationFrame(tick);
      }
    };
    tick();
    statObserver.unobserve(e.target);
  });
}, { threshold: 0.4 });
document.querySelectorAll('.stat').forEach(el => statObserver.observe(el));

// Modal functions
const modal = document.getElementById('contact-modal');
function openModal() {
  modal.classList.add('active');
}
function closeModal() {
  modal.classList.remove('active');
}

// Make functions globally available
window.openModal = openModal;
window.closeModal = closeModal;

// Hero title animation (if element exists)
const title = document.getElementById('hero-title');
if (title) {
  const t = title.textContent;
  title.textContent = '';
  [...t].forEach((ch, i) => {
    const s = document.createElement('span');
    s.textContent = ch;
    s.style.display = 'inline-block';
    s.style.opacity = '0';
    s.style.transform = 'translateY(20px) scale(0.98)';
    s.style.transition = 'opacity .6s ease ' + (i * 60) + 'ms, transform .6s ease ' + (i * 60) + 'ms';
    title.appendChild(s);
  });
  const ro = new IntersectionObserver((es) => {
    es.forEach(x => {
      if (x.isIntersecting) {
        [...title.children].forEach(c => {
          c.style.opacity = '1';
          c.style.transform = 'none';
        });
      }
    });
  }, { threshold: 0.3 });
  ro.observe(title);
}

// Parallax effect
const px = document.querySelector('.parallax');
const parallax = () => {
  if (!px) return;
  const y = window.scrollY || document.documentElement.scrollTop;
  px.style.transform = 'translateY(' + y * 0.08 + 'px) scale(1.05)';
};
parallax();
window.addEventListener('scroll', parallax, { passive: true });

// Contact section particles
const canvas = document.getElementById('particles');
if (canvas) {
  const ctx = canvas.getContext('2d');
  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  window.addEventListener('resize', resize);
  resize();
  const dots = new Array(60).fill(0).map(() => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.3,
    vy: (Math.random() - 0.5) * 0.3,
    r: Math.random() * 2 + 1
  }));
  function step() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'rgba(201,163,94,.6)';
    dots.forEach(d => {
      d.x += d.vx;
      d.y += d.vy;
      if (d.x < 0 || d.x > canvas.width) d.vx *= -1;
      if (d.y < 0 || d.y > canvas.height) d.vy *= -1;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(step);
  }
  step();
}

// Contact section bubbles
const bubbleContainer = document.querySelector('#contact .bubble-container');
if (bubbleContainer) {
  const count = window.innerWidth < 640 ? 10 : 14;
  const colors = ['rgba(201,163,94,0.1)', 'rgba(193,122,74,0.08)', 'rgba(184,169,154,0.05)'];
  const rect = () => bubbleContainer.getBoundingClientRect();
  const make = () => {
    bubbleContainer.innerHTML = '';
    const r = rect();
    for (let i = 0; i < count; i++) {
      const b = document.createElement('span');
      b.className = 'bubble';
      const size = 40 + Math.random() * 60;
      b.style.width = size + 'px';
      b.style.height = size + 'px';
      b.style.left = Math.max(0, Math.random() * (r.width - size)) + 'px';
      b.style.top = Math.max(0, Math.random() * (r.height - size)) + 'px';
      b.style.background = colors[Math.floor(Math.random() * colors.length)];
      b.style.setProperty('--dx', (Math.random() * 60 - 30) + 'px');
      b.style.setProperty('--dy', (Math.random() * 40 - 20) + 'px');
      const dur = (15 + Math.random() * 10).toFixed(2) + 's';
      const delay = (Math.random() * 8).toFixed(2) + 's';
      b.style.animation = 'float ' + dur + ' ease-in-out ' + delay + ' infinite';
      bubbleContainer.appendChild(b);
    }
  };
  make();
  let to;
  window.addEventListener('resize', () => {
    clearTimeout(to);
    to = setTimeout(make, 200);
  });
}

// Color consistency checker
function checkColorConsistency() {
  const bodyColor = getComputedStyle(document.body).backgroundColor;
  const targetColor = 'rgb(255, 255, 255)';
  
  if (bodyColor !== targetColor && bodyColor !== 'rgba(0, 0, 0, 0)') {
    console.warn('Background color mismatch detected. Fixing...');
    document.body.style.backgroundColor = '#ffffff';
  }
}

// Initialize theme
function initializeTheme() {
  // Set CSS variable
  document.documentElement.style.setProperty('--primary-bg', '#ffffff');
  
  // Update meta theme-color for mobile browsers
  const metaThemeColor = document.querySelector("meta[name=theme-color]");
  if (metaThemeColor) {
    metaThemeColor.setAttribute("content", "#ffffff");
  } else {
    const meta = document.createElement('meta');
    meta.name = 'theme-color';
    meta.content = '#ffffff';
    document.head.appendChild(meta);
  }
  
  // Check all sections
  document.querySelectorAll('section').forEach(section => {
    const bg = getComputedStyle(section).backgroundColor;
    if (bg === 'rgba(0, 0, 0, 0)' || bg === 'transparent') {
      section.style.backgroundColor = 'transparent';
    }
  });
}

// Smooth color transition
function smoothBackgroundTransition() {
  document.body.style.transition = 'background-color 0.8s ease';
  
  // Apply to all elements
  document.querySelectorAll('*').forEach(el => {
    const bg = getComputedStyle(el).backgroundColor;
    if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') {
      el.style.transition = 'background-color 0.8s ease';
    }
  });
}

// Run on load
document.addEventListener('DOMContentLoaded', () => {
  initializeTheme();
  smoothBackgroundTransition();
  
  // Verify after animations
  setTimeout(checkColorConsistency, 1000);

  (function initTransparentHero(){
    const section = document.querySelector('.hero-transparent');
    if (!section) return;
    const lines = section.querySelectorAll('.line');
    const logo = section.querySelector('.logo');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          lines.forEach((el, idx) => {
            setTimeout(() => {
              el.classList.add('animate');
            }, 300 + idx * 250);
          });
          if (logo) {
            setTimeout(() => {
              logo.classList.add('animate');
            }, 1000);
          }
        }
      });
    }, { threshold: 0.2 });
    io.observe(section);
  })();
});

// Watch for dynamic content
const observer = new MutationObserver(() => {
  checkColorConsistency();
});

observer.observe(document.body, {
  childList: true,
  subtree: true
});

// Hero video setup - Works on both desktop and mobile
function setupHeroVideo() {
  const section = document.querySelector('.hero-section');
  const video = document.getElementById('hero-video');
  if (!section || !video) return;
  
  // Ensure mobile-friendly attributes are set (already in HTML, but ensure via JS)
  video.muted = true;
  video.playsInline = true;
  video.loop = true;
  video.autoplay = true;
  video.preload = 'auto';
  
  // Function to attempt video playback
  const tryPlay = () => {
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // If autoplay fails, try again on user interaction
        document.addEventListener('touchstart', () => video.play().catch(() => {}), { once: true });
        document.addEventListener('click', () => video.play().catch(() => {}), { once: true });
      });
    }
  };
  
  // Try to play when video metadata is loaded
  if (video.readyState >= 2) {
    tryPlay();
  } else {
    video.addEventListener('loadedmetadata', tryPlay, { once: true });
    video.addEventListener('canplay', tryPlay, { once: true });
  }
  
  // Handle video loop (fallback if loop attribute doesn't work)
  video.addEventListener('timeupdate', () => {
    if (video.duration && video.currentTime >= video.duration - 0.05) {
      video.currentTime = 0;
      tryPlay();
    }
  });
  
  // Handle video when section comes into view
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        video.currentTime = 0;
        tryPlay();
      }
    });
  }, { threshold: 0.5 });
  io.observe(section);
  
  // Resume video when page becomes visible
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      tryPlay();
    }
  });
  
  // Fallback: If video fails to load, show poster image as background
  video.addEventListener('error', () => {
    const poster = video.getAttribute('poster');
    if (poster && section) {
      section.style.backgroundImage = `url(${poster})`;
      section.style.backgroundSize = 'cover';
      section.style.backgroundPosition = 'center';
    }
  });
}

// Hero section staggered line-by-line animations
(function initHeroAnimations() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  const heroSection = document.querySelector('.hero-section');
  if (!heroSection) return;

  const glassCard = heroSection.querySelector('.hero-glass-card');
  const line1 = heroSection.querySelector('.hero-line.line-1');
  const line2 = heroSection.querySelector('.hero-line.line-2');
  const subtitle = heroSection.querySelector('.hero-subtitle.line-3');
  const button = heroSection.querySelector('.hero-btn.line-4');
  const logo = heroSection.querySelector('.hero-logo');

  // Handle logo error (hide if image doesn't load, no fallback)
  if (logo) {
    logo.addEventListener('error', function() {
      this.style.display = 'none';
    });
  }

  // Intersection Observer to trigger animations when section is in view
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
        entry.target.classList.add('animated');
        
        // Staggered line-by-line animations
        if (line1) {
          setTimeout(() => {
            line1.classList.add('animate');
          }, 300);
        }
        
        if (line2) {
          setTimeout(() => {
            line2.classList.add('animate');
          }, 600);
        }
        
        if (subtitle) {
          setTimeout(() => {
            subtitle.classList.add('animate');
          }, 900);
        }
        
        if (button) {
          setTimeout(() => {
            button.classList.add('animate');
          }, 1200);
        }
        
        // Logo animation with 1s delay
        if (logo) {
          setTimeout(() => {
            logo.classList.add('animate');
          }, 1000);
        }
      }
    });
  }, { threshold: 0.2 });

  observer.observe(heroSection);
})();

document.addEventListener('DOMContentLoaded', setupHeroVideo);

// Dynamic ABOUT section animations (GSAP + SplitType)
(function() {
  if (typeof gsap === 'undefined' || typeof SplitType === 'undefined') {
    return;
  }
  if (typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  const aboutSection = document.querySelector('#about.dynamic-about');
  if (!aboutSection) {
    return;
  }

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const titleText = aboutSection.querySelector('.animated-title .title-text');
  const slashes = aboutSection.querySelector('.animated-title .slashes');
  const bodyText = aboutSection.querySelector('.animated-text');
  const replayBtn = aboutSection.querySelector('.about-replay');

  if (!titleText || !bodyText) {
    return;
  }

  const splitTitle = new SplitType(titleText, { types: 'chars' });
  const splitText = new SplitType(bodyText, { types: 'words' });

  const year2002 = aboutSection.querySelector('.year-2002');
  const years23 = aboutSection.querySelector('.years-23');
  const globalBrands = aboutSection.querySelector('.global-brands');

  if (prefersReduced) {
    // Respect reduced motion: just make everything visible with no animation.
    aboutSection.classList.add('no-motion');
    return;
  }

  gsap.set(aboutSection.querySelector('.about-paper'), { opacity: 0, y: 24, willChange: 'transform,opacity' });
  if (slashes) {
    gsap.set(slashes, { opacity: 0, scale: 0.7 });
  }
  gsap.set(splitTitle.chars, { y: 32, opacity: 0 });
  gsap.set(splitText.words, { y: 20, opacity: 0 });

  const tl = gsap.timeline({
    paused: true,
    defaults: { ease: 'expo.out' },
    scrollTrigger: ScrollTrigger ? {
      trigger: aboutSection,
      start: 'top 75%',
      end: 'bottom 40%',
      toggleActions: 'play none none reverse',
      onEnter: () => tl.play(),
      onEnterBack: () => {
        tl.restart();
      },
      onLeave: () => {
        tl.timeScale(1.2).reverse();
      },
      onLeaveBack: () => {
        tl.timeScale(1.2).reverse();
      }
    } : null
  });

  tl.to(aboutSection.querySelector('.about-paper'), { opacity: 1, y: 0, duration: 0.6 })
    .to(slashes, { opacity: 1, scale: 1, duration: 0.5, onStart: () => slashes.classList.add('draw-line') }, '-=.3')
    .to(splitTitle.chars, { y: 0, opacity: 1, stagger: 0.05, duration: 0.6 }, '-=.15')
    .to(splitText.words, { y: 0, opacity: 1, stagger: 0.03, duration: 0.7 }, '-=.15');

  if (year2002) {
    const counter2002 = { value: 0 };
    tl.to(counter2002, {
      value: 2002,
      duration: 1.2,
      ease: 'expo.out',
      onStart: () => year2002.classList.add('glow'),
      onUpdate: () => {
        year2002.textContent = Math.round(counter2002.value);
      }
    }, '-=.6');
  }

  if (years23) {
    const counter23 = { value: 0 };
    tl.to(counter23, {
      value: 23,
      duration: 1,
      ease: 'expo.out',
      onStart: () => years23.classList.add('glow'),
      onUpdate: () => {
        years23.textContent = Math.round(counter23.value) + ' years';
      }
    }, '-=.8');
  }

  if (globalBrands) {
    globalBrands.addEventListener('mouseenter', () => {
      gsap.to(globalBrands, { letterSpacing: '0.18em', duration: 0.45, ease: 'back.out(2)' });
    });
    globalBrands.addEventListener('mouseleave', () => {
      gsap.to(globalBrands, { letterSpacing: '0.04em', duration: 0.4, ease: 'expo.out' });
    });
  }

  const stats = aboutSection.querySelectorAll('.year-2002,.years-23,[data-tooltip]');
  stats.forEach(el => {
    el.addEventListener('mouseenter', () => {
      el.style.animation = 'wordGlow .7s ease-out';
    });
    el.addEventListener('mouseleave', () => {
      el.style.animation = 'none';
    });
  });

  if (replayBtn) {
    const replay = () => {
      tl.restart();
      window.scrollTo({ top: aboutSection.offsetTop - 100, behavior: 'smooth' });
    };
    replayBtn.addEventListener('click', replay);
    replayBtn.addEventListener('touchstart', replay, { passive: true });
  }

  if (!ScrollTrigger) {
    tl.play();
  }
})();

// About section background particles
(function initAboutBackground() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const canvas = document.getElementById('about-particles');
  if (!canvas) return;
  const section = document.querySelector('#about.dynamic-about');
  if (!section) return;
  const ctx = canvas.getContext('2d', { alpha: true, desynchronized: true });
  if (!ctx) return;
  let particles = [], animating = false, lastFrame = 0, rafId = null;
  const particleCount = Math.min(8, Math.floor(window.innerWidth / 150));
  const colors = ['rgba(212,175,55,0.18)', 'rgba(201,163,94,0.15)', 'rgba(184,115,51,0.12)'];
  function resize() {
    const rect = section.getBoundingClientRect();
    const computedStyle = window.getComputedStyle(section);
    const w = Math.max(rect.width || section.offsetWidth || 800, 800);
    const h = Math.max(rect.height || section.offsetHeight || 400, 400);
    const dpr = window.devicePixelRatio || 1;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.scale(dpr, dpr);
    if (particles.length === 0) initParticles();
  }
  function initParticles() {
    particles = [];
    const w = canvas.width / (window.devicePixelRatio || 1) || 800;
    const h = canvas.height / (window.devicePixelRatio || 1) || 400;
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.08,
        r: 3 + Math.random() * 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        phase: Math.random() * Math.PI * 2
      });
    }
  }
  function animate(currentTime) {
    if (!animating) return;
    const delta = currentTime - (lastFrame || currentTime);
    if (delta < 16 && lastFrame > 0) {
      rafId = requestAnimationFrame(animate);
      return;
    }
    lastFrame = currentTime;
    const w = canvas.width / (window.devicePixelRatio || 1);
    const h = canvas.height / (window.devicePixelRatio || 1);
    ctx.clearRect(0, 0, w, h);
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      const pulse = 0.75 + 0.25 * Math.sin(currentTime * 0.001 + p.phase);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * pulse, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
    });
    rafId = requestAnimationFrame(animate);
  }
  function startAnimation() {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          if (!animating) {
            animating = true;
            lastFrame = 0;
            rafId = requestAnimationFrame(animate);
          }
        } else {
          if (animating) {
            animating = false;
            if (rafId) cancelAnimationFrame(rafId);
            ctx.clearRect(0, 0, canvas.width, canvas.height);
          }
        }
      });
    }, { threshold: 0.05, rootMargin: '50px' });
    io.observe(section);
    if (section.getBoundingClientRect().top < window.innerHeight) {
      animating = true;
      rafId = requestAnimationFrame(animate);
    }
  }
  function handleResize() {
    resize();
    if (animating) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      initParticles();
    }
  }
  setTimeout(() => {
    resize();
    startAnimation();
  }, 100);
  window.addEventListener('resize', handleResize);
})();

class InfiniteAutoCarousel{
  constructor(){
    this.track=document.querySelector('.carousel-track');
    this.cards=Array.from(document.querySelectorAll('.product-card'));
    this.prevBtn=document.querySelector('.carousel-btn.prev');
    this.nextBtn=document.querySelector('.carousel-btn.next');
    this.dots=document.querySelectorAll('.dot');
    this.section=document.querySelector('.product-carousel-section');
    this.currentIndex=0;
    this.totalCards=this.cards.length;
    this.visibleCards=3;
    this.isMobile=window.innerWidth<=768;
    this.slideIndices=this.isMobile?[0,1,3,4,5]:null;
    this.totalSlides=this.isMobile?(this.slideIndices?this.slideIndices.length:5):(this.dots.length||Math.ceil(this.totalCards/this.visibleCards));
    this.cardWidth=0;
    this.gap=0;
    this.autoPlayInterval=null;
    this.speed=5000;
    this.isInViewport=false;
    if(this.track&&this.cards.length>0){this.init();}
  }
  init(){
    this.measure();
    this.buildDots();
    this.ensureCloneForSlides();
    if(this.prevBtn){this.prevBtn.addEventListener('click',()=>this.move(-1));}
    if(this.nextBtn){this.nextBtn.addEventListener('click',()=>this.move(1));}
    this.dots.forEach((dot,index)=>{dot.addEventListener('click',()=>this.goToSlide(index));});
    window.addEventListener('resize',()=>{this.measure();this.buildDots();this.updateCarousel();});
    this.setupViewportObserver();
    this.addTouchSupport();
  }
  measure(){
    if(!this.track||this.cards.length===0)return;
    const styles=getComputedStyle(this.track);
    this.gap=parseFloat(styles.gap)||0;
    const firstWidth=this.cards[0].getBoundingClientRect().width||300;
    this.cardWidth=firstWidth+this.gap;
    this.totalCards=this.cards.length;
    this.isMobile=window.innerWidth<=768;
    this.visibleCards=this.isMobile?1:3;
    this.slideIndices=this.isMobile?[0,1,3,4,5]:null;
    this.totalSlides=this.isMobile?(this.slideIndices?this.slideIndices.length:5):Math.max(1,Math.ceil(this.totalCards/this.visibleCards));
  }
  buildDots(){
    const dotsContainer=document.querySelector('.carousel-dots');
    if(!dotsContainer)return;
    dotsContainer.innerHTML='';
    const count=this.totalSlides;
    for(let i=0;i<count;i++){
      const span=document.createElement('span');
      span.className='dot'+(i===this.currentIndex?' active':'');
      span.setAttribute('data-index',String(i));
      if(this.isMobile){
        const labels=['Perfumes','Skincare','Salon Products','Tools & Accessories','Professional Salon Tools'];
        span.setAttribute('aria-label',labels[i]||`Slide ${i+1}`);
      }
      span.addEventListener('click',()=>this.goToSlide(i));
      dotsContainer.appendChild(span);
    }
    this.dots=dotsContainer.querySelectorAll('.dot');
  }
  ensureCloneForSlides(){
    if(!this.track)return;
    const needed=this.visibleCards; // clone first N cards so last slide has content
    const currentClones=this.track.querySelectorAll('.product-card.__clone').length;
    if(currentClones>=needed)return;
    const toClone=this.cards.slice(0,needed);
    toClone.forEach(card=>{
      const clone=card.cloneNode(true);
      clone.classList.add('__clone');
      this.track.appendChild(clone);
    });
    this.cards=Array.from(this.track.querySelectorAll('.product-card'));
    this.totalCards=this.cards.length;
  }
  setupViewportObserver(){
    if(!this.section)return;
    const observer=new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        this.isInViewport=entry.isIntersecting;
        if(this.isInViewport){this.startAutoPlay();}else{this.stopAutoPlay();}
      });
    },{threshold:0.3});
    observer.observe(this.section);
  }
  startAutoPlay(){
    if(this.autoPlayInterval)return;
    this.autoPlayInterval=setInterval(()=>{this.move(1);},this.speed);
  }
  stopAutoPlay(){
    if(this.autoPlayInterval){clearInterval(this.autoPlayInterval);this.autoPlayInterval=null;}
  }
  move(direction){
    this.currentIndex+=direction;
    if(this.currentIndex>=this.totalSlides){this.currentIndex=0;}
    if(this.currentIndex<0){this.currentIndex=this.totalSlides-1;}
    this.updateCarousel();
  }
  goToSlide(index){
    this.currentIndex=index;
    this.updateCarousel();
    this.restartAutoPlay();
  }
  updateCarousel(){
    if(!this.track)return;
    let translateX;
    if(this.isMobile&&this.slideIndices){
      const baseIndex=this.slideIndices[this.currentIndex]||0;
      translateX=-baseIndex*this.cardWidth;
    }else{
      translateX=-this.currentIndex*(this.cardWidth*this.visibleCards);
    }
    this.track.style.transform=`translateX(${translateX}px)`;
    this.track.style.transition='transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
    this.dots.forEach((dot,index)=>{dot.classList.toggle('active',index===this.currentIndex);});
  }
  restartAutoPlay(){
    this.stopAutoPlay();
    if(this.isInViewport){setTimeout(()=>this.startAutoPlay(),1000);}
  }
  addTouchSupport(){
    if(!this.track)return;
    let startX=0,isDragging=false;
    this.track.addEventListener('touchstart',(e)=>{startX=e.touches[0].clientX;isDragging=true;this.stopAutoPlay();},{passive:true});
    this.track.addEventListener('touchmove',(e)=>{if(!isDragging)return;},{passive:false});
    this.track.addEventListener('touchend',(e)=>{
      if(!isDragging)return;
      isDragging=false;
      const endX=e.changedTouches[0].clientX;
      const diff=startX-endX;
      if(Math.abs(diff)>50){diff>0?this.move(1):this.move(-1);}
      setTimeout(()=>{if(this.isInViewport)this.startAutoPlay();},1000);
    });
  }
}
(function initCarousel(){
  function startCarousel(){
    const carousel=new InfiniteAutoCarousel();
    if(!carousel.track){console.error('Carousel track not found, retrying...');setTimeout(startCarousel,500);return;}
    setTimeout(()=>{
      if(carousel.section){
        const rect=carousel.section.getBoundingClientRect();
        const isVisible=rect.top>=0&&rect.left>=0&&rect.bottom<=(window.innerHeight||document.documentElement.clientHeight)&&rect.right<=(window.innerWidth||document.documentElement.clientWidth);
        if(isVisible){carousel.startAutoPlay();}
      }
    },1000);
  }
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',startCarousel);}else{startCarousel();}
})();

// Infrastructure section character-by-character animation
(function initInfrastructureAnimation() {
  if (typeof gsap === 'undefined' || typeof SplitType === 'undefined') {
    return;
  }
  if (typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  const infrastructureSection = document.querySelector('#infrastructure.infrastructure');
  if (!infrastructureSection) {
    return;
  }

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    return;
  }

  const title = infrastructureSection.querySelector('.infra-title');
  const stats = infrastructureSection.querySelector('.infra-stats p');
  const valueTitles = infrastructureSection.querySelectorAll('.infra-value-title');

  // Split text into characters
  let splitTitle, splitStats, splitValueTitles = [];

  if (title) {
    splitTitle = new SplitType(title, { types: 'chars' });
    gsap.set(splitTitle.chars, { y: 20, opacity: 0 });
  }

  if (stats) {
    splitStats = new SplitType(stats, { types: 'chars' });
    gsap.set(splitStats.chars, { y: 15, opacity: 0 });
  }

  valueTitles.forEach((titleEl, index) => {
    const split = new SplitType(titleEl, { types: 'chars' });
    splitValueTitles.push(split);
    gsap.set(split.chars, { y: 15, opacity: 0 });
  });

  // Create timeline with ScrollTrigger
  const tl = gsap.timeline({
    paused: true,
    defaults: { ease: 'power2.out' },
    scrollTrigger: ScrollTrigger ? {
      trigger: infrastructureSection,
      start: 'top 75%',
      end: 'bottom 40%',
      toggleActions: 'play none none reverse',
      onEnter: () => tl.play(),
      onEnterBack: () => tl.restart(),
      onLeave: () => {
        tl.timeScale(1.2).reverse();
      },
      onLeaveBack: () => {
        tl.timeScale(1.2).reverse();
      }
    } : null
  });

  // Animate title
  if (splitTitle && splitTitle.chars) {
    tl.to(splitTitle.chars, {
      y: 0,
      opacity: 1,
      stagger: 0.03,
      duration: 0.5
    }, 0);
  }

  // Animate stats text
  if (splitStats && splitStats.chars) {
    tl.to(splitStats.chars, {
      y: 0,
      opacity: 1,
      stagger: 0.02,
      duration: 0.4
    }, '-=0.2');
  }

  // Animate value titles with stagger
  splitValueTitles.forEach((split, index) => {
    if (split && split.chars) {
      tl.to(split.chars, {
        y: 0,
        opacity: 1,
        stagger: 0.03,
        duration: 0.4
      }, `-=${0.3 - index * 0.1}`);
    }
  });

  if (!ScrollTrigger) {
    tl.play();
  }
})();

// Coverage/Nationwide Distribution section character-by-character animation
(function initCoverageAnimation() {
  if (typeof gsap === 'undefined' || typeof SplitType === 'undefined') {
    return;
  }
  if (typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  const coverageSection = document.querySelector('#nationwide-distribution.coverage-map');
  if (!coverageSection) {
    return;
  }

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    return;
  }

  const title = coverageSection.querySelector('.coverage-title');
  const description = coverageSection.querySelector('.coverage-description p');

  // Split text into characters
  let splitTitle, splitDescription;

  if (title) {
    splitTitle = new SplitType(title, { types: 'chars' });
    gsap.set(splitTitle.chars, { y: 20, opacity: 0 });
  }

  if (description) {
    // Split description into words to avoid mid-word breaking and uneven spacing
    splitDescription = new SplitType(description, { types: 'words' });
    gsap.set(splitDescription.words, { y: 15, opacity: 0 });
  }

  // Create timeline with ScrollTrigger
  const tl = gsap.timeline({
    paused: true,
    defaults: { ease: 'power2.out' },
    scrollTrigger: ScrollTrigger ? {
      trigger: coverageSection,
      start: 'top 75%',
      end: 'bottom 40%',
      toggleActions: 'play none none reverse',
      onEnter: () => tl.play(),
      onEnterBack: () => tl.restart(),
      onLeave: () => {
        tl.timeScale(1.2).reverse();
      },
      onLeaveBack: () => {
        tl.timeScale(1.2).reverse();
      }
    } : null
  });

  // Animate title
  if (splitTitle && splitTitle.chars) {
    tl.to(splitTitle.chars, {
      y: 0,
      opacity: 1,
      stagger: 0.01,
      duration: 0.3
    }, 0);
  }

  // Animate description text
  if (splitDescription && splitDescription.words) {
    tl.to(splitDescription.words, {
      y: 0,
      opacity: 1,
      stagger: 0.02,
      duration: 0.35
    }, '-=0.1');
  }

  if (!ScrollTrigger) {
    tl.play();
  }
})();

// Contact section character-by-character animation
(function initContactAnimation() {
  if (typeof gsap === 'undefined' || typeof SplitType === 'undefined') {
    return;
  }
  if (typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  const contactSection = document.querySelector('#contact.contact-section');
  if (!contactSection) {
    return;
  }

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    return;
  }

  const title = contactSection.querySelector('.contact-title');
  const subtitle = contactSection.querySelector('.contact-subtitle');
  const description = contactSection.querySelector('.contact-description');
  const formTitle = contactSection.querySelector('.form-title');

  // Split text into characters
  let splitTitle, splitSubtitle, splitDescription, splitFormTitle;

  if (title) {
    splitTitle = new SplitType(title, { types: 'chars' });
    gsap.set(splitTitle.chars, { y: 20, opacity: 0 });
  }

  if (subtitle) {
    splitSubtitle = new SplitType(subtitle, { types: 'chars' });
    gsap.set(splitSubtitle.chars, { y: 15, opacity: 0 });
  }

  if (description) {
    splitDescription = new SplitType(description, { types: 'chars' });
    gsap.set(splitDescription.chars, { y: 15, opacity: 0 });
  }

  if (formTitle) {
    splitFormTitle = new SplitType(formTitle, { types: 'chars' });
    gsap.set(splitFormTitle.chars, { y: 15, opacity: 0 });
  }

  // Create timeline with ScrollTrigger
  const tl = gsap.timeline({
    paused: true,
    defaults: { ease: 'power2.out' },
    scrollTrigger: ScrollTrigger ? {
      trigger: contactSection,
      start: 'top 75%',
      end: 'bottom 40%',
      toggleActions: 'play none none reverse',
      onEnter: () => tl.play(),
      onEnterBack: () => tl.restart(),
      onLeave: () => {
        tl.timeScale(1.2).reverse();
      },
      onLeaveBack: () => {
        tl.timeScale(1.2).reverse();
      }
    } : null
  });

  // Animate title
  if (splitTitle && splitTitle.chars) {
    tl.to(splitTitle.chars, {
      y: 0,
      opacity: 1,
      stagger: 0.03,
      duration: 0.5
    }, 0);
  }

  // Animate subtitle
  if (splitSubtitle && splitSubtitle.chars) {
    tl.to(splitSubtitle.chars, {
      y: 0,
      opacity: 1,
      stagger: 0.02,
      duration: 0.4
    }, '-=0.2');
  }

  // Animate description
  if (splitDescription && splitDescription.chars) {
    tl.to(splitDescription.chars, {
      y: 0,
      opacity: 1,
      stagger: 0.015,
      duration: 0.4
    }, '-=0.1');
  }

  // Animate form title
  if (splitFormTitle && splitFormTitle.chars) {
    tl.to(splitFormTitle.chars, {
      y: 0,
      opacity: 1,
      stagger: 0.02,
      duration: 0.4
    }, '-=0.3');
  }

  if (!ScrollTrigger) {
    tl.play();
  }
})();

// Partners carousel touch control for mobile
(function initPartnersCarousel() {
  const carouselWrapper = document.querySelector('.partners-carousel-wrapper');
  const carouselTrack = document.querySelector('.partners-carousel-track');
  
  if (!carouselWrapper || !carouselTrack) {
    return;
  }

  let touchStartX = 0;
  let touchEndX = 0;
  let isPaused = false;
  let resumeTimeout = null;

  // Pause on touch start
  carouselWrapper.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
    if (!isPaused) {
      carouselTrack.style.animationPlayState = 'paused';
      isPaused = true;
    }
  }, { passive: true });

  // Resume after delay when touch ends
  carouselWrapper.addEventListener('touchend', () => {
    if (resumeTimeout) {
      clearTimeout(resumeTimeout);
    }
    resumeTimeout = setTimeout(() => {
      if (isPaused) {
        carouselTrack.style.animationPlayState = 'running';
        isPaused = false;
      }
    }, 2000); // Resume after 2 seconds
  }, { passive: true });

  // Also handle mouse leave to ensure animation resumes
  carouselWrapper.addEventListener('mouseleave', () => {
    if (isPaused) {
      carouselTrack.style.animationPlayState = 'running';
      isPaused = false;
    }
  });
})();
