/* =========================================================
   speech.js — áudio (TTS) e reconhecimento de fala (STT)
   Usa a Web Speech API do próprio navegador: sem arquivos,
   sem servidor, sem chave de API. Vozes AmE e BrE quando
   disponíveis no sistema (Doc 4 §3: duas variedades mínimas).
   ========================================================= */
(function (global) {
  'use strict';

  const synth = global.speechSynthesis;
  let voices = [];
  let ready = false;

  function loadVoices() {
    if (!synth) return;
    voices = synth.getVoices() || [];
    ready = voices.length > 0;
  }
  if (synth) {
    loadVoices();
    synth.onvoiceschanged = loadVoices;
  }

  const enVoices = () => voices.filter(v => /^en/i.test(v.lang));
  function voicesByAccent(acc) {
    const map = { AmE: /en[-_]US/i, BrE: /en[-_]GB/i, AuE: /en[-_]AU/i, IrE: /en[-_]IE/i, IndE: /en[-_]IN/i, ZAE: /en[-_]ZA/i, CanE: /en[-_]CA/i };
    const re = map[acc] || /^en/i;
    return voices.filter(v => re.test(v.lang));
  }

  function chooseVoice(accent) {
    const pref = Store.S.profile.voiceURI;
    if (pref) { const v = voices.find(x => x.voiceURI === pref); if (v && !accent) return v; }
    const acc = accent || Store.S.profile.accentPref || 'AmE';
    const pool = voicesByAccent(acc);
    if (pool.length) {
      // prefere vozes locais e "natural/neural" quando existirem
      const nat = pool.find(v => /natural|neural|premium|enhanced/i.test(v.name));
      return nat || pool.find(v => v.localService) || pool[0];
    }
    const any = enVoices();
    return any[0] || voices[0] || null;
  }

  let currentUtt = null;

  /* speak(text, opts) → Promise resolvida no fim da fala */
  function speak(text, opts) {
    opts = opts || {};
    return new Promise(resolve => {
      if (!synth || !text) return resolve(false);
      try { synth.cancel(); } catch (e) { }
      const u = new SpeechSynthesisUtterance(String(text));
      const v = chooseVoice(opts.accent);
      if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-US';
      u.rate = opts.rate != null ? opts.rate : (Store.S.profile.voiceRate || 0.95);
      u.pitch = opts.pitch != null ? opts.pitch : 1;
      u.volume = 1;
      u.onend = () => { currentUtt = null; resolve(true); };
      u.onerror = () => { currentUtt = null; resolve(false); };
      currentUtt = u;
      synth.speak(u);
      // Chrome às vezes engasga em falas longas: cutuca a fila
      if (opts.long) {
        const kick = setInterval(() => {
          if (!synth.speaking) return clearInterval(kick);
          synth.pause(); synth.resume();
        }, 9000);
      }
    });
  }

  function stop() { try { synth && synth.cancel(); } catch (e) { } currentUtt = null; }
  const speaking = () => !!(synth && synth.speaking);

  /* Fala uma sequência de linhas (diálogo), alternando vozes por falante */
  async function speakLines(lines, opts) {
    opts = opts || {};
    const speakers = {};
    let alt = 0;
    for (const l of lines) {
      if (!speakers[l.speaker]) {
        const pool = voicesByAccent(opts.accent || 'AmE');
        speakers[l.speaker] = pool.length > 1 ? pool[alt % pool.length] : null;
        alt++;
      }
      if (opts.onLine) opts.onLine(l);
      if (opts.stopped && opts.stopped()) return;
      await new Promise(res => {
        if (!synth) return res();
        const u = new SpeechSynthesisUtterance(l.text);
        const v = speakers[l.speaker] || chooseVoice(opts.accent);
        if (v) { u.voice = v; u.lang = v.lang; }
        u.rate = opts.rate != null ? opts.rate : (Store.S.profile.voiceRate || 0.95);
        u.onend = res; u.onerror = res;
        synth.speak(u);
      });
      await U.sleep(180);
    }
    if (opts.onEnd) opts.onEnd();
  }

  /* ---------- Reconhecimento de fala (opcional; Chrome/Edge) ---------- */
  const SR = global.SpeechRecognition || global.webkitSpeechRecognition;
  const sttAvailable = !!SR;

  function listen(opts) {
    opts = opts || {};
    return new Promise((resolve, reject) => {
      if (!SR) return reject(new Error('sem-stt'));
      const r = new SR();
      r.lang = opts.lang || (Store.S.profile.accentPref === 'BrE' ? 'en-GB' : 'en-US');
      r.interimResults = !!opts.interim;
      r.continuous = !!opts.continuous;
      r.maxAlternatives = 3;
      let final = '';
      r.onresult = e => {
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const t = e.results[i][0].transcript;
          if (e.results[i].isFinal) final += t + ' ';
          else if (opts.onInterim) opts.onInterim(t);
        }
        if (opts.onInterim && final) opts.onInterim(final);
      };
      r.onerror = ev => reject(new Error(ev.error || 'erro'));
      r.onend = () => resolve(final.trim());
      try { r.start(); } catch (e) { reject(e); }
      if (opts.holder) opts.holder.rec = r;
    });
  }

  /* ---------- Gravação de áudio (shadowing: ouvir a si mesmo) ---------- */
  async function record(seconds, onStop) {
    if (!navigator.mediaDevices || !global.MediaRecorder) throw new Error('sem-gravacao');
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const rec = new MediaRecorder(stream);
    const chunks = [];
    rec.ondataavailable = e => chunks.push(e.data);
    rec.onstop = () => {
      stream.getTracks().forEach(t => t.stop());
      const blob = new Blob(chunks, { type: rec.mimeType || 'audio/webm' });
      onStop(URL.createObjectURL(blob), blob);
    };
    rec.start();
    if (seconds) setTimeout(() => { try { rec.stop(); } catch (e) { } }, seconds * 1000);
    return rec;
  }

  global.Speech = {
    speak, stop, speaking, speakLines, listen, record,
    get voices() { return voices; },
    enVoices, voicesByAccent, chooseVoice,
    get available() { return !!synth; },
    sttAvailable,
    get ready() { return ready; }
  };
})(window);
