// Loads the 3D dinosaur only when someone asks for it.
(() => {
  const btn = document.getElementById('roar'); if (!btn) return;
  const stage = document.getElementById('stage'), note = document.getElementById('roar-note');
  const base = document.currentScript.src.replace(/site\.js.*$/, '');
  const once = f => new Promise((ok, no) => { const s = document.createElement('script'); s.src = base + f; s.onload = ok; s.onerror = no; document.head.append(s); });
  // One retry, so a brief network error doesn't cost the visitor the model.
  const load = f => once(f).catch(() => new Promise(r => setTimeout(r, 1200)).then(() => once(f)));
  const sound = new Audio(base + 'roar.mp3'); sound.preload = 'none';
  let dino;
  const play = () => { dino.roar(); sound.currentTime = 0; sound.play().catch(() => {}); };
  btn.addEventListener('click', async () => {
    if (dino) return play();
    btn.disabled = true; btn.textContent = 'Loading 3D model';
    try {
      await Promise.all([load('viewer.js'), load('dino-data.js')]);
      dino = window.__dino = await window.startDino(stage); stage.classList.add('live');
      btn.textContent = 'Roar again'; note.textContent = 'Drag the skeleton to turn it.'; play();
    } catch (e) {
      console.error(e); btn.style.display = 'none'; note.textContent = "3D didn't start in this browser. The case study has a video instead.";
    }
    btn.disabled = false;
  });
})();
