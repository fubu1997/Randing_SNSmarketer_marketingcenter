document.addEventListener('DOMContentLoaded', () => {
  const year = document.getElementById('y');
  if (year) year.textContent = new Date().getFullYear();
  const motion = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
  // Keep the original consultation links and their conversion events.
  const compact = matchMedia('(max-width: 1260px)');
  const dock = document.querySelector('.float-contact');
  const telegram = dock.querySelector('.fc-tg');
  const kakao = document.querySelector('.kakao-top-btn');
  function positionContact() {
    if (compact.matches) kakao.before(telegram);
    else dock.prepend(telegram);
    dock.hidden = compact.matches;
  }
  positionContact();
  compact.addEventListener('change',positionContact);
  const guide = document.getElementById('platform-guide');
  document.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener('click', event => {
    const href = link.getAttribute('href');
    if (href === '#top') {
      event.preventDefault();
      window.scrollTo({top:0,left:0,behavior:motion()});
      if (location.hash) history.replaceState(null,'',location.pathname+location.search);
      return;
    }
    const target = document.getElementById(href.slice(1));
    if (!target) return;
    event.preventDefault();
    if (href === '#services' && guide) {
      guide.hidden = !link.dataset.guide;
      if (!guide.hidden) {
        guide.querySelector('h3').textContent = link.querySelector('span:not(.asset-fallback)').textContent.trim() + ' 상담 준비';
        guide.querySelector('p').textContent = link.dataset.guide;
        guide.focus({preventScroll:true});
      }
    }
    if (link.closest('#platform-guide')) {
      document.querySelector('#platform-list a').focus({preventScroll:true});
    }
    target.scrollIntoView({behavior:motion(),block:'start'});
    if (location.hash !== href) history.replaceState(null,'',href);
  }));
  const platforms = document.querySelector('#platforms');
  const toggle = platforms?.querySelector('.platform-toggle');
  if (toggle) {
    platforms.classList.add('is-enhanced');
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      const expanded = platforms.classList.toggle('is-expanded');
      toggle.setAttribute('aria-expanded',String(expanded));
      toggle.textContent = expanded ? '플랫폼 접기 −' : '전체 플랫폼 보기 +';
    });
  }
  const items = [...document.querySelectorAll('.qa')];
  function setFAQ(item, open) {
    item.classList.toggle('open',open);
    item.querySelector('.qa-btn')?.setAttribute('aria-expanded',String(open));
    const answer = item.querySelector('.ans');
    if (answer) answer.hidden = !open;
  }
  items.forEach(item => {
    setFAQ(item,false);
    item.querySelector('.qa-btn')?.addEventListener('click', () => {
      const open = !item.classList.contains('open');
      items.forEach(other => setFAQ(other,other===item && open));
    });
  });
  function fallback(img) {
    if (img.dataset.fallbackApplied) return;
    img.dataset.fallbackApplied = 'true';
    let cls, label;
    const platform = img.closest('.pl-item');
    if (platform) {
      cls='asset-fallback';
      const names={'인스타그램':'IG','유튜브':'YT','틱톡':'TT','텔레그램':'TG','페이스북':'FB','트위터(X)':'X','스레드':'TH','트위치':'TW','디스코드':'DC','스포티파이':'SP','사운드클라우드':'SC','웹사이트':'WEB'};
      label=names[platform.querySelector('span')?.textContent.trim()]||'SNS';
    } else if (img.closest('.logo,.footer-logo')) { cls='brand-fallback'; label='SNS마케터'; }
    else if (img.classList.contains('hero-illust')) { cls='visual-fallback'; label='SNS마케터'; }
    else if (img.closest('.service-icon')) { cls='feature-fallback'; label='SNS'; }
    else if (img.closest('.fc-btn')) { cls='contact-fallback'; label=img.closest('.fc-tg')?'TG':'카톡'; }
    else { img.hidden=true; return; }
    const replacement=document.createElement('span'); replacement.className=cls; replacement.textContent=label;
    if (platform || cls==='feature-fallback' || cls==='contact-fallback') replacement.setAttribute('aria-hidden','true');
    img.replaceWith(replacement);
  }
  document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error',()=>fallback(img));
    if (img.complete && !img.naturalWidth) fallback(img);
  });
});
