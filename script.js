(function () {
  'use strict';

  var nav = document.querySelector('nav');
  var navLinks = document.querySelectorAll('.nav-links a');
  var sections = [
    { id: 'home', el: document.getElementById('home') },
    { id: 'producto', el: document.getElementById('producto') },
    { id: 'beneficios', el: document.getElementById('beneficios') },
    { id: 'planes', el: document.getElementById('planes') },
    { id: 'faq', el: document.getElementById('faq') },
    { id: 'contacto', el: document.getElementById('contacto') },
  ].filter(function (s) { return s.el; });

  var I18N = {
    es: {
      'meta.title': 'BluePatitas - Tecnología IoT para el Bienestar Animal',
      'lang.toggleAria': 'Cambiar idioma a inglés',
      'lang.current': 'ES',
      'lang.target': 'EN',
      'nav.home': 'Inicio',
      'nav.product': 'Producto',
      'nav.benefits': 'Beneficios',
      'nav.plans': 'Planes',
      'nav.faq': 'FAQ',
      'nav.contact': 'Contacto',
      'nav.login': 'Login',
      'nav.cta': 'Comenzar',
      'hero.badge': 'STARTUP NETPAW',
      'hero.title': 'Tecnología IoT para<br>el Bienestar Animal',
      'hero.desc': 'Monitoreo remoto y automatización para refugios más seguros y eficientes. Reduzca la carga operativa y mejore la respuesta ante emergencias con telemetría en tiempo real.',
      'hero.imgAlt': 'Perro con collar IoT BluePatitas',
      'hero.gpsStatus': 'Estado GPS',
      'hero.tracking': 'Rastreo: Activo',
      'hero.climateTitle': 'Control climático',
      'hero.climateSub': 'Temp: 22°C &nbsp;|&nbsp; Hum: 48%',
      'hero.stable': 'Estable',
      'product.title': 'Sobre el Producto',
      'product.desc': 'Conoce cómo BluePatitas transforma la gestión de refugios a través de la tecnología IoT. Monitoreo completo del ecosistema del refugio con dispositivos interconectados.',
      'product.videoAria': 'Reproducir vídeo de demostración',
      'product.videoLabel': 'Vídeo de Demostración · Gestión en Tiempo Real',
      'product.cameraTitle': 'Cámaras Inteligentes',
      'product.cameraDesc': 'Vigilancia 24/7 con detección de anomalías y alertas en tiempo real.',
      'product.gpsTitle': 'Collares GPS',
      'product.gpsDesc': 'Rastreo de ubicación precisa y monitorización de actividad física.',
      'product.climateTitle': 'Sensores Climáticos',
      'product.climateDesc': 'Control automático de temperatura y humedad en las instalaciones.',
      'product.feederTitle': 'Dispensadores Automáticos',
      'product.feederDesc': 'Suministro de agua y alimento programable y monitorizado remotamente.',
      'benefits.title': 'Beneficios Clave',
      'benefits.adminTitle': 'Para Administradores',
      'benefits.adminDesc': 'Reducción de costos operativos, optimización de recursos y visión integral del estado del refugio desde un único panel de control centralizado.',
      'benefits.vetTitle': 'Para Veterinarios',
      'benefits.vetDesc': 'Acceso a datos históricos de salud, detección temprana de enfermedades a través de patrones de comportamiento y alertas médicas automatizadas.',
      'testimonials.title': 'Lo que dicen nuestros usuarios',
      'testimonials.desc': 'Conoce cómo BluePatitas está transformando la gestión de refugios.',
      'testimonials.role1': 'Veterinaria Especialista',
      'testimonials.text1': '"La capacidad de monitorear la salud de cada animal en tiempo real ha cambiado las reglas del juego. Detectamos alertas antes de que se vuelvan críticas."',
      'testimonials.role2': 'Director de Refugio',
      'testimonials.text2': '"BluePatitas nos ha permitido reducir los costos operativos en un 35%. La automatización de los dispensadores es simplemente increíble."',
      'testimonials.role3': 'Coordinadora de Rescate',
      'testimonials.text3': '"El rastreo GPS nos da una tranquilidad inmensa. Es la herramienta tecnológica que el bienestar animal estaba esperando."',
      'team.title': 'Sobre el equipo',
      'team.desc': 'Somos un equipo apasionado por la tecnología y el bienestar animal.',
      'team.videoAria': 'Reproducir vídeo del equipo',
      'team.videoLabel': 'Conoce a los creadores de BluePatitas',
      'plans.title': 'Nuestros Planes',
      'plans.desc': 'Encuentra el plan perfecto para las necesidades de tu refugio.',
      'plans.radioAria': 'Planes BluePatitas',
      'plans.basicName': 'Básico',
      'plans.basicSub': 'Gratuito para siempre con funciones esenciales de gestión.',
      'plans.basicNoteMonthly': 'Siempre sin coste',
      'plans.basicNoteYearly': 'Gratis en mensual y anual',
      'plans.basicFeat1': 'Gestión de perfiles básicos',
      'plans.basicFeat2': 'Registro de vacunas',
      'plans.basicButton': 'Comenzar Gratis',
      'plans.recommended': 'Recomendado',
      'plans.proName': 'Pro',
      'plans.proSub': 'Ideal para refugios medianos con necesidades de monitoreo activo.',
      'plans.proSuffixMonthly': '/mes',
      'plans.proSuffixYearly': '/año',
      'plans.proNoteMonthly': 'Facturación mensual · cancela cuando quieras',
      'plans.proNoteYearly': 'Equivale a ~$42/mes · ahorra frente al plan mensual',
      'plans.proFeat1': 'Todo lo del plan Básico',
      'plans.proFeat2': 'Collares GPS (hasta 50)',
      'plans.proFeat3': 'Sensores climáticos',
      'plans.proFeat4': 'Alertas en tiempo real',
      'plans.proButton': 'Seleccionar Pro',
      'plans.entName': 'Enterprise',
      'plans.entSub': 'Automatización completa y soporte premium para grandes instalaciones.',
      'plans.entPrice': 'A medida',
      'plans.entNote': 'Cotización según volumen e integraciones',
      'plans.entFeat1': 'Dispositivos ilimitados',
      'plans.entFeat2': 'Cámaras inteligentes',
      'plans.entFeat3': 'Dispensadores automáticos',
      'plans.entFeat4': 'Soporte 24/7',
      'plans.entButton': 'Contactar Ventas',
      'billing.aria': 'Periodicidad de facturación',
      'billing.monthly': 'Mensual',
      'billing.yearly': 'Anual',
      'billing.hint': 'Mensual o Anual actualiza el precio del plan Pro.',
      'faq.title': 'Preguntas Frecuentes',
      'faq.desc': 'Resuelve tus dudas sobre nuestra plataforma IoT.',
      'faq.q1': '¿Cómo se instalan los dispositivos IoT?',
      'faq.a1': 'Nuestros técnicos realizan la instalación inicial de sensores, cámaras y configuran la red de área local para asegurar la conectividad de los collares y dispensadores.',
      'faq.q2': '¿Qué pasa si se corta el internet en el refugio?',
      'faq.a2': 'El sistema cuenta con almacenamiento local temporal y conectividad celular de respaldo para alertas críticas, garantizando que no se pierdan datos vitales.',
      'faq.q3': '¿Los collares GPS son seguros para los animales?',
      'faq.a3': 'Sí, están diseñados ergonómicamente, son ligeros, resistentes al agua e hipoalergénicos, pensados específicamente para el confort y la seguridad de perros y gatos.',
      'faq.q4': '¿Puedo integrar BluePatitas con mi software de gestión actual?',
      'faq.a4': 'Ofrecemos una API RESTful para el plan Enterprise que permite la integración con los principales sistemas de gestión veterinaria y de refugios.',
      'cta.title': '¿Listo para transformar su refugio?',
      'cta.desc': 'Contáctenos para una demostración personalizada de la plataforma BluePatitas.',
      'cta.nameLabel': 'Nombre Completo',
      'cta.namePlaceholder': 'Ej. Juan Pérez',
      'cta.emailLabel': 'Correo Electrónico',
      'cta.emailPlaceholder': 'correo@refugio.org',
      'cta.shelterLabel': 'Nombre del Refugio',
      'cta.shelterPlaceholder': 'Refugio Esperanza',
      'cta.button': 'Solicitar Información',
      'footer.tagline': 'Soluciones IoT con Compasión Clínica para Refugios de Animales.',
      'footer.right': '© 2026 BluePatitas IoT Solutions.<br>Todos los derechos reservados.',
      'toast.login': 'Login: enlace o modal en construcción.',
      'toast.videoDemo': 'Demostración: vídeo próximamente disponible.',
      'toast.videoTeam': 'Vídeo del equipo próximamente disponible.',
      'toast.planSelected': 'Plan seleccionado: ',
      'toast.billingYearly': 'Vista anual: precio Pro actualizado.',
      'toast.billingMonthly': 'Vista mensual activa.',
      'toast.action': 'Acción: ',
      'toast.formSuccess': 'Gracias. Nos pondremos en contacto pronto.',
      'toast.language': 'Idioma cambiado a español.'
    },
    en: {
      'meta.title': 'BluePatitas - IoT Technology for Animal Welfare',
      'lang.toggleAria': 'Switch language to Spanish',
      'lang.current': 'EN',
      'lang.target': 'ES',
      'nav.home': 'Home',
      'nav.product': 'Product',
      'nav.benefits': 'Benefits',
      'nav.plans': 'Plans',
      'nav.faq': 'FAQ',
      'nav.contact': 'Contact',
      'nav.login': 'Login',
      'nav.cta': 'Get Started',
      'hero.badge': 'STARTUP NETPAW',
      'hero.title': 'IoT Technology for<br>Animal Welfare',
      'hero.desc': 'Remote monitoring and automation for safer, more efficient shelters. Reduce operational workload and improve emergency response with real-time telemetry.',
      'hero.imgAlt': 'Dog wearing a BluePatitas IoT collar',
      'hero.gpsStatus': 'GPS Status',
      'hero.tracking': 'Tracking: Active',
      'hero.climateTitle': 'Climate Control',
      'hero.climateSub': 'Temp: 22°C &nbsp;|&nbsp; Hum: 48%',
      'hero.stable': 'Stable',
      'product.title': 'About the Product',
      'product.desc': 'Discover how BluePatitas transforms shelter management through IoT technology. Complete monitoring of the shelter ecosystem with interconnected devices.',
      'product.videoAria': 'Play demo video',
      'product.videoLabel': 'Demo Video · Real-Time Management',
      'product.cameraTitle': 'Smart Cameras',
      'product.cameraDesc': '24/7 surveillance with anomaly detection and real-time alerts.',
      'product.gpsTitle': 'GPS Collars',
      'product.gpsDesc': 'Precise location tracking and physical activity monitoring.',
      'product.climateTitle': 'Climate Sensors',
      'product.climateDesc': 'Automatic temperature and humidity control across the facilities.',
      'product.feederTitle': 'Automatic Feeders',
      'product.feederDesc': 'Programmable and remotely monitored water and food supply.',
      'benefits.title': 'Key Benefits',
      'benefits.adminTitle': 'For Administrators',
      'benefits.adminDesc': 'Lower operating costs, optimized resources, and a complete view of shelter status from one centralized dashboard.',
      'benefits.vetTitle': 'For Veterinarians',
      'benefits.vetDesc': 'Access to historical health data, early disease detection through behavior patterns, and automated medical alerts.',
      'testimonials.title': 'What Our Users Say',
      'testimonials.desc': 'See how BluePatitas is transforming shelter management.',
      'testimonials.role1': 'Veterinary Specialist',
      'testimonials.text1': '"Being able to monitor each animal’s health in real time has changed the game. We detect alerts before they become critical."',
      'testimonials.role2': 'Shelter Director',
      'testimonials.text2': '"BluePatitas has allowed us to reduce operating costs by 35%. The feeder automation is simply incredible."',
      'testimonials.role3': 'Rescue Coordinator',
      'testimonials.text3': '"GPS tracking gives us enormous peace of mind. It is the technology tool animal welfare was waiting for."',
      'team.title': 'About the Team',
      'team.desc': 'We are a team passionate about technology and animal welfare.',
      'team.videoAria': 'Play team video',
      'team.videoLabel': 'Meet the creators of BluePatitas',
      'plans.title': 'Our Plans',
      'plans.desc': 'Find the perfect plan for your shelter’s needs.',
      'plans.radioAria': 'BluePatitas plans',
      'plans.basicName': 'Basic',
      'plans.basicSub': 'Free forever with essential management features.',
      'plans.basicNoteMonthly': 'Always free',
      'plans.basicNoteYearly': 'Free monthly and yearly',
      'plans.basicFeat1': 'Basic profile management',
      'plans.basicFeat2': 'Vaccine records',
      'plans.basicButton': 'Start Free',
      'plans.recommended': 'Recommended',
      'plans.proName': 'Pro',
      'plans.proSub': 'Ideal for medium-sized shelters with active monitoring needs.',
      'plans.proSuffixMonthly': '/month',
      'plans.proSuffixYearly': '/year',
      'plans.proNoteMonthly': 'Monthly billing · cancel anytime',
      'plans.proNoteYearly': 'Equivalent to ~$42/month · save compared to monthly',
      'plans.proFeat1': 'Everything in Basic',
      'plans.proFeat2': 'GPS collars (up to 50)',
      'plans.proFeat3': 'Climate sensors',
      'plans.proFeat4': 'Real-time alerts',
      'plans.proButton': 'Select Pro',
      'plans.entName': 'Enterprise',
      'plans.entSub': 'Complete automation and premium support for large facilities.',
      'plans.entPrice': 'Custom',
      'plans.entNote': 'Quote based on volume and integrations',
      'plans.entFeat1': 'Unlimited devices',
      'plans.entFeat2': 'Smart cameras',
      'plans.entFeat3': 'Automatic feeders',
      'plans.entFeat4': '24/7 support',
      'plans.entButton': 'Contact Sales',
      'billing.aria': 'Billing frequency',
      'billing.monthly': 'Monthly',
      'billing.yearly': 'Yearly',
      'billing.hint': 'Monthly or Yearly updates the Pro plan price.',
      'faq.title': 'Frequently Asked Questions',
      'faq.desc': 'Clear up your questions about our IoT platform.',
      'faq.q1': 'How are the IoT devices installed?',
      'faq.a1': 'Our technicians perform the initial installation of sensors and cameras and configure the local network to ensure connectivity for collars and feeders.',
      'faq.q2': 'What happens if the shelter loses internet access?',
      'faq.a2': 'The system includes temporary local storage and backup cellular connectivity for critical alerts, ensuring vital data is not lost.',
      'faq.q3': 'Are GPS collars safe for animals?',
      'faq.a3': 'Yes. They are ergonomically designed, lightweight, water resistant, and hypoallergenic, specifically created for the comfort and safety of dogs and cats.',
      'faq.q4': 'Can I integrate BluePatitas with my current management software?',
      'faq.a4': 'We offer a RESTful API for the Enterprise plan, enabling integration with major veterinary and shelter management systems.',
      'cta.title': 'Ready to transform your shelter?',
      'cta.desc': 'Contact us for a personalized demo of the BluePatitas platform.',
      'cta.nameLabel': 'Full Name',
      'cta.namePlaceholder': 'Ex. John Smith',
      'cta.emailLabel': 'Email Address',
      'cta.emailPlaceholder': 'email@shelter.org',
      'cta.shelterLabel': 'Shelter Name',
      'cta.shelterPlaceholder': 'Hope Shelter',
      'cta.button': 'Request Information',
      'footer.tagline': 'Clinical Compassion IoT Solutions for Animal Shelters.',
      'footer.right': '© 2026 BluePatitas IoT Solutions.<br>All rights reserved.',
      'toast.login': 'Login: link or modal under construction.',
      'toast.videoDemo': 'Demo: video coming soon.',
      'toast.videoTeam': 'Team video coming soon.',
      'toast.planSelected': 'Selected plan: ',
      'toast.billingYearly': 'Yearly view: Pro price updated.',
      'toast.billingMonthly': 'Monthly view active.',
      'toast.action': 'Action: ',
      'toast.formSuccess': 'Thank you. We will contact you soon.',
      'toast.language': 'Language changed to English.'
    }
  };

  var currentLang = localStorage.getItem('bluepetitas-lang') || 'es';
  if (!I18N[currentLang]) currentLang = 'es';

  function tx(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.es[key] || key;
  }

  function applyLanguage(lang, showMessage) {
    currentLang = I18N[lang] ? lang : 'es';
    localStorage.setItem('bluepetitas-lang', currentLang);
    document.documentElement.lang = currentLang;
    document.title = tx('meta.title');

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = tx(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      el.innerHTML = tx(el.getAttribute('data-i18n-html'));
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      el.setAttribute('placeholder', tx(el.getAttribute('data-i18n-placeholder')));
    });
    document.querySelectorAll('[data-i18n-aria-label]').forEach(function (el) {
      el.setAttribute('aria-label', tx(el.getAttribute('data-i18n-aria-label')));
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      el.setAttribute('alt', tx(el.getAttribute('data-i18n-alt')));
    });

    var langBtn = document.getElementById('language-toggle');
    if (langBtn) {
      var current = langBtn.querySelector('.lang-current');
      var target = langBtn.querySelector('.lang-target');
      if (current) current.textContent = tx('lang.current');
      if (target) target.textContent = tx('lang.target');
    }

    applyBillingToPrices();
    if (showMessage) showToast(tx('toast.language'));
  }

  function showToast(message) {
    var existing = document.querySelector('.bp-toast');
    if (existing) existing.remove();

    var t = document.createElement('div');
    t.className = 'bp-toast';
    t.setAttribute('role', 'status');
    t.textContent = message;
    document.body.appendChild(t);
    requestAnimationFrame(function () {
      t.classList.add('bp-toast--show');
    });
    window.setTimeout(function () {
      t.classList.remove('bp-toast--show');
      window.setTimeout(function () { t.remove(); }, 300);
    }, 3200);
  }

  function setActiveNav(id) {
    navLinks.forEach(function (a) {
      var li = a.closest('li');
      if (!li) return;
      var href = a.getAttribute('href') || '';
      var target = href.replace('#', '');
      li.classList.toggle('active', target === id);
    });
  }

  function currentSectionId() {
    var navH = nav ? nav.offsetHeight : 58;
    var y = window.scrollY + navH + 40;
    var current = 'home';
    for (var i = 0; i < sections.length; i++) {
      var el = sections[i].el;
      if (el && el.offsetTop <= y) current = sections[i].id;
    }
    return current;
  }

  var scrollTick = false;
  function onScroll() {
    if (scrollTick) return;
    scrollTick = true;
    requestAnimationFrame(function () {
      scrollTick = false;
      setActiveNav(currentSectionId());
    });
  }

  navLinks.forEach(function (a) {
    a.addEventListener('click', function () {
      var href = a.getAttribute('href');
      if (href && href.startsWith('#')) {
        window.setTimeout(function () {
          setActiveNav(href.slice(1));
        }, 100);
      }
    });
  });

  window.addEventListener('scroll', onScroll, { passive: true });
  setActiveNav(currentSectionId());

  document.getElementById('language-toggle')?.addEventListener('click', function () {
    applyLanguage(currentLang === 'es' ? 'en' : 'es', true);
  });

  document.querySelector('.btn-login')?.addEventListener('click', function () {
    window.location.href = 'https://bluepatitas.netlify.app/';
  });

  document.querySelector('.btn-cta')?.addEventListener('click', function () {
    var contacto = document.getElementById('contacto');
    if (contacto) contacto.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(function () { setActiveNav('contacto'); }, 400);
  });

  function bindVideo(block, labelKey) {
    if (!block) return;
    var play = block.querySelector('.play-btn');
    function openDemo() {
      showToast(tx(labelKey));
    }
    play?.addEventListener('click', function (e) {
      e.stopPropagation();
      openDemo();
    });
    block.addEventListener('click', function (e) {
      if (e.target !== play && !play?.contains(e.target)) openDemo();
    });
  }

  bindVideo(document.querySelector('[data-video-demo]'), 'toast.videoDemo');
  bindVideo(document.querySelector('[data-video-team]'), 'toast.videoTeam');

  /* ——— Planes: facturación + selección ——— */
  var billingMode = 'monthly';
  var planCards = document.querySelectorAll('.plan-new[data-plan]');
  var billBtns = document.querySelectorAll('.billing-opt');
  var proMain = document.querySelector('.js-pro-main');
  var proSuffix = document.querySelector('.js-pro-suffix');
  var proNote = document.querySelector('.js-pro-note');
  var basicNote = document.querySelector('.js-basic-note');

  function planLabel(planId) {
    var map = { basic: 'plans.basicName', pro: 'plans.proName', enterprise: 'plans.entName' };
    return tx(map[planId] || planId);
  }

  function applyBillingToPrices() {
    if (!proMain || !proSuffix || !proNote) return;
    if (billingMode === 'monthly') {
      proMain.textContent = '$49';
      proSuffix.textContent = tx('plans.proSuffixMonthly');
      proSuffix.style.display = '';
      proNote.textContent = tx('plans.proNoteMonthly');
    } else {
      proMain.textContent = '$499';
      proSuffix.textContent = tx('plans.proSuffixYearly');
      proSuffix.style.display = '';
      proNote.textContent = tx('plans.proNoteYearly');
    }
    if (basicNote) {
      basicNote.textContent = billingMode === 'yearly'
        ? tx('plans.basicNoteYearly')
        : tx('plans.basicNoteMonthly');
    }
  }

  function selectPlan(planId, silent) {
    planCards.forEach(function (card) {
      var id = card.getAttribute('data-plan');
      var on = id === planId;
      card.classList.toggle('plan-new--selected', on);
      card.setAttribute('aria-checked', on ? 'true' : 'false');
    });
    if (!silent) showToast(tx('toast.planSelected') + planLabel(planId));
  }

  function setBilling(mode) {
    billingMode = mode;
    billBtns.forEach(function (b) {
      var m = b.getAttribute('data-billing');
      var on = m === mode;
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    applyBillingToPrices();
    showToast(mode === 'yearly' ? tx('toast.billingYearly') : tx('toast.billingMonthly'));
  }

  billBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var m = btn.getAttribute('data-billing');
      if (m && m !== billingMode) setBilling(m);
    });
  });

  planCards.forEach(function (card) {
    card.addEventListener('click', function (e) {
      if (e.target.closest('.plan-btn-new')) return;
      var id = card.getAttribute('data-plan');
      if (id) selectPlan(id, true);
    });
    card.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      if (e.target.closest('.plan-btn-new')) return;
      e.preventDefault();
      var id = card.getAttribute('data-plan');
      if (id) selectPlan(id, true);
    });
  });

  document.querySelectorAll('.plan-btn-new').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var card = btn.closest('.plan-new');
      var id = card && card.getAttribute('data-plan');
      if (id) selectPlan(id, true);
      showToast(tx('toast.action') + btn.textContent.trim());
    });
  });

  /* ——— FAQ acordeón ——— */
  document.querySelectorAll('.faq-card').forEach(function (card) {
    var q = card.querySelector('.faq-q');
    if (!q) return;
    q.addEventListener('click', function () {
      var wasOpen = card.classList.contains('is-open');
      document.querySelectorAll('.faq-card.is-open').forEach(function (c) {
        c.classList.remove('is-open');
        var qq = c.querySelector('.faq-q');
        if (qq) qq.setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        card.classList.add('is-open');
        q.setAttribute('aria-expanded', 'true');
      }
    });
  });

  var form = document.getElementById('cta-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      showToast(tx('toast.formSuccess'));
      form.reset();
    });
  }

  applyLanguage(currentLang, false);
})();
