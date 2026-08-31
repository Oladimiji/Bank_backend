const reveals = document.querySelectorAll('.reveal');
reveals.forEach(el => el.classList.add('animate'));
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
}, { threshold: 0.12 });
reveals.forEach(el => observer.observe(el));

const cursor = document.querySelector('.cursor');
if (cursor && window.matchMedia('(pointer:fine)').matches) {
  window.addEventListener('mousemove', e => {
    cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
  });
}

const menu = document.querySelector('.menu');
const nav = document.querySelector('.nav nav');
if (menu && nav) menu.addEventListener('click', () => nav.classList.toggle('open'));
document.querySelectorAll('.nav nav a').forEach(link => link.addEventListener('click', () => nav?.classList.remove('open')));

document.querySelectorAll('.metric-float').forEach(card => card.setAttribute('aria-label', 'Illustrative portfolio metric, not a claimed client result'));

// Email contact: default mail app + major webmail fallbacks + copy.
const EMAIL = 'Oloruntonoah@gmail.com';
const SUBJECT = 'Klaviyo project inquiry';
const modal = document.getElementById('mailModal');
const defaultMail = `mailto:${EMAIL}?subject=${encodeURIComponent(SUBJECT)}`;

function openMailChooser(){
  if (!modal) return;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden','false');
  document.body.classList.add('modal-open');
  modal.querySelector('.mail-close')?.focus();
}
function closeMailChooser(){
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden','true');
  document.body.classList.remove('modal-open');
}
function copyEmail(button){
  const done = () => {
    const old = button.innerHTML;
    button.innerHTML = '<strong>COPIED ✓</strong><span>Email address copied to clipboard</span>';
    setTimeout(() => button.innerHTML = old, 1800);
  };
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(EMAIL).then(done).catch(() => fallbackCopy(button));
  } else fallbackCopy(button);
}
function fallbackCopy(button){
  const ta = document.createElement('textarea');
  ta.value = EMAIL; ta.style.position='fixed'; ta.style.opacity='0';
  document.body.appendChild(ta); ta.select();
  try { document.execCommand('copy'); } catch(e) {}
  ta.remove();
  const old = button.innerHTML;
  button.innerHTML = '<strong>COPIED ✓</strong><span>Email address copied to clipboard</span>';
  setTimeout(() => button.innerHTML = old, 1800);
}

// Main contact CTAs open the chooser so nobody is stranded by an unconfigured mail client.
document.querySelectorAll('.email-action').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    openMailChooser();
  });
});

document.querySelectorAll('[data-open-email]').forEach(btn => btn.addEventListener('click', () => {
  window.location.href = defaultMail;
}));
document.querySelectorAll('[data-copy-email]').forEach(btn => btn.addEventListener('click', () => copyEmail(btn)));
document.querySelectorAll('[data-close-mail]').forEach(el => el.addEventListener('click', closeMailChooser));
modal?.querySelector('[data-direct-mail]')?.addEventListener('click', () => closeMailChooser());
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMailChooser(); });
