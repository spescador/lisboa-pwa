// Audio via Web Speech API + PWA service worker registration
(function(){
  const synth = window.speechSynthesis;
  const rateInput = document.getElementById('rate');
  const rateVal = document.getElementById('rateVal');
  const stopAllBtn = document.getElementById('stopAll');

  let esVoices = [];
  function loadVoices(){
    esVoices = (synth.getVoices && synth.getVoices() || []).filter(v => v.lang && v.lang.toLowerCase().startsWith('es'));
  }
  loadVoices();
  if (typeof speechSynthesis !== 'undefined' && speechSynthesis.onvoiceschanged !== undefined) {
    speechSynthesis.onvoiceschanged = loadVoices;
  }

  function speak(text, title){
    if(!('speechSynthesis' in window)){
      alert('Tu navegador no soporta síntesis de voz.');
      return;
    }
    try{
      synth.cancel(); // stop any ongoing
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = parseFloat(rateInput.value || '1.0');
      const preferred = esVoices.find(v => v.lang.toLowerCase() === 'es-es') || esVoices[0];
      if(preferred) utter.voice = preferred;
      utter.pitch = 1.0;
      synth.speak(utter);
    }catch(e){
      console.error(e);
      alert('No se ha podido iniciar la locución. En iOS asegúrate de tener voces de Español instaladas en Ajustes > Accesibilidad > Contenido hablado.');
    }
  }

  document.querySelectorAll('.card').forEach(card => {
    const btn = card.querySelector('.speak');
    btn.addEventListener('click', () => {
      const title = card.dataset.title;
      const text = card.dataset.text;
      speak(text, title);
    });
  });

  stopAllBtn.addEventListener('click', () => synth.cancel());
  rateInput.addEventListener('input', () => rateVal.textContent = rateInput.value + 'x');

  // PWA: register service worker
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./service-worker.js').catch(console.error);
    });
  }
})();