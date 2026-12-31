// Daniel Kenji — Sites & Tráfego Pago · page interactions
(function(){
"use strict";
document.documentElement.classList.add('js');
document.getElementById('year').textContent = new Date().getFullYear();

/* marquee */
var words = ["Sites profissionais","Prévia gratuita","Tráfego pago","Tráfego orgânico","Agendamento no WhatsApp","Domínio próprio","Lançamento de janeiro: -50%"];
var half = words.map(function(w){ return "<span>" + w + " ↗</span>"; }).join("");
document.getElementById('marqueeTrack').innerHTML = half + half;

/* reveal ao rolar */
var revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, {threshold:.12});
  revealEls.forEach(function(el){ io.observe(el); });
  setTimeout(function(){ revealEls.forEach(function(el){ el.classList.add('in'); }); }, 2600);
} else {
  revealEls.forEach(function(el){ el.classList.add('in'); });
}

/* barra de progresso */
var progress = document.getElementById('progress');
function onScroll(){
  var max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
}
window.addEventListener('scroll', onScroll, {passive:true});
onScroll();

/* toast */
var toast = document.getElementById('toast'), toastTimer = null;
function showToast(html){
  toast.innerHTML = html;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ toast.classList.remove('show'); }, 4200);
}

/* conceitos ainda sem link hospedado (href="#") */
document.querySelectorAll('[data-conceito]').forEach(function(link){
  link.addEventListener('click', function(ev){
    if (link.getAttribute('href') === '#') {
      ev.preventDefault();
      showToast('O link deste conceito entra aqui em breve. Quer ver um assim pro seu negócio? <b>Peça a prévia gratuita no WhatsApp.</b>');
    }
  });
});

/* QR code do Instagram */
try {
  if (window.QRCode) {
    new QRCode(document.getElementById('qrBox'), {
      text: 'https://instagram.com/devkenji.sites/',
      width: 102, height: 102,
      colorDark: '#050505', colorLight: '#ffffff',
      correctLevel: QRCode.CorrectLevel.M
    });
  }
} catch (e) { /* sem QR, o botão de seguir continua funcionando */ }

/* monte seu projeto */
var state = { segmento:'clínica / estética', objetivo:'receber mais clientes pelo WhatsApp', recursos:['formulário de agendamento no WhatsApp'] };
var msgText = document.getElementById('msgText');
var sendBtn = document.getElementById('sendProject');
var bizName = document.getElementById('bizName');

function buildMessage(){
  var nome = bizName.value.trim();
  var linhas = [];
  linhas.push('Oi Daniel! Quero uma prévia gratuita do site do meu negócio.');
  linhas.push('');
  if (nome) linhas.push('• Negócio: ' + nome);
  linhas.push('• Segmento: ' + state.segmento);
  linhas.push('• Objetivo: ' + state.objetivo);
  if (state.recursos.length) linhas.push('• Recursos: ' + state.recursos.join(', '));
  linhas.push('');
  linhas.push('Vi o preço de lançamento de janeiro (site por R$ 497) e quero aproveitar.');
  return linhas.join('\n');
}
function refreshBuilder(){
  var msg = buildMessage();
  msgText.textContent = msg;
  sendBtn.href = 'https://wa.me/5592988324897?text=' + encodeURIComponent(msg);
}
document.querySelectorAll('.opts').forEach(function(group){
  var key = group.getAttribute('data-group');
  var single = group.getAttribute('data-single') === '1';
  group.querySelectorAll('.opt').forEach(function(btn){
    btn.addEventListener('click', function(){
      if (single) {
        group.querySelectorAll('.opt').forEach(function(b){ b.classList.remove('active'); });
        btn.classList.add('active');
        state[key] = btn.getAttribute('data-value');
      } else {
        btn.classList.toggle('active');
        state[key] = Array.prototype.map.call(
          group.querySelectorAll('.opt.active'),
          function(b){ return b.getAttribute('data-value'); }
        );
      }
      refreshBuilder();
    });
  });
});
bizName.addEventListener('input', refreshBuilder);
refreshBuilder();

document.getElementById('copyProject').addEventListener('click', function(){
  var msg = buildMessage();
  function done(){ showToast('<b>Mensagem copiada.</b> É só colar no WhatsApp ou onde quiser.'); }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(msg).then(done, function(){ fallbackCopy(msg, done); });
  } else {
    fallbackCopy(msg, done);
  }
});
function fallbackCopy(text, done){
  var ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); done(); }
  catch (e) { showToast('Não consegui copiar automaticamente — use o botão verde pra enviar direto.'); }
  document.body.removeChild(ta);
}
})();
