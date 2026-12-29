/* Talks to the Skerrivane app from inside a part. Falls back to in-page storage when opened alone. */
(function () {
  const framed = window.parent !== window;
  const pending = new Map();
  let n = 0, readyPromise = null, memory = null;
  function send(type, data) { window.parent.postMessage({ sk: 1, type, ...data }, '*'); }
  function ask(type, data) {
    return new Promise((res) => {
      const id = ++n; pending.set(id, res); send(type, { id, ...data });
      setTimeout(() => { if (pending.delete(id)) res(undefined); }, 1500);
    });
  }
  window.addEventListener('message', (e) => {
    const m = e.data;
    if (e.source !== window.parent || !m || m.sk !== 1 || !pending.has(m.id)) return;
    const res = pending.get(m.id); pending.delete(m.id); res(m.value);
  });
  const key = 'skerrivane:' + location.pathname;
  const local = {
    get() { try { return JSON.parse(localStorage.getItem(key)); } catch { return memory; } },
    story(v) { const k = 'skerrivane:story'; try { if (v) localStorage.setItem(k, JSON.stringify(v)); return JSON.parse(localStorage.getItem(k)); } catch { return v; } },
    set(v) { memory = v; try { localStorage.setItem(key, JSON.stringify(v)); } catch {} }
  };
  window.Skerrivane = {
    ready() {
      return readyPromise ||= (async () => {
        const hello = framed ? await ask('hello', {}) : undefined;
        const live = !!hello;
        return {
          live,
          player: hello?.player || { name: '' },
          mastery: hello?.mastery || {},
          task: hello?.task || null,
          dragon: live ? hello.dragon || null : { name: 'Pip', stage: 'young', look: { shell: 'dots', c: 'teal', a: 'gold', horns: 'fans', tail: 'leaf', marks: 'stars' }, wear: {} },
          story: (live ? hello.story : local.story()) || {},
          saveStory(o) { Object.assign(this.story, o); live ? send('story', { story: o }) : local.story(this.story); },
          load: async () => live ? (await ask('load', {})) ?? null : local.get(),
          save: (state) => { live ? send('save', { state }) : local.set(state); },
          answer: (a) => { live ? send('answer', { concept: a.concept, correct: !!a.correct, hint: !!a.hint, question: a.question, given: a.given, expected: a.expected, slip: a.slip }) : console.log('answer', a); },
          finish: (r) => { live ? send('finish', { result: r || {} }) : console.log('finish', r); },
          exit: () => { live ? send('exit', {}) : console.log('exit'); }
        };
      })();
    }
  };
})();
