(function () {
  const names = {
    title: 'เปิดเรื่อง', what: 'ธานีพิทักษ์คืออะไร', db: 'ฐานข้อมูลกลาง',
    'feat-intro': 'จุดเด่น', f1: 'แบ่งสิทธิ์ตามพื้นที่', f2: 'แบ่งสิทธิ์ตามหน้าที่',
    f3: 'ญาติรายงานอาการ', f4: 'แชร์ข้อมูล', f5: 'ข้อมูลคดี', f6: 'โครงการพิเศษ',
    f7: 'เชื่อมต่อ API', f8: 'ปรับแต่งได้', sec: 'ความปลอดภัย', tip: 'แจ้งเบาะแส',
    status: 'สถานะการใช้งาน', sandbox: '1 สภ. 1 ตำบล', city3d: 'เมืองจำลอง 3 มิติ',
    app: 'Police Shield SOS', close: 'ปิดท้าย',
  };
  const $ = id => document.getElementById(id);
  const audioNotice = $('audio-status');
  const retry = $('audio-retry');
  const clips = new Map();
  let context, media, current;
  let sceneIndex = 0, cueIndex = 0, time = 0, previousFrame = 0;
  let playing = false, sound = true, started = false, ended = false;

  const scene = () => SCENES[sceneIndex];
  const cues = index => narrationFor(SCENES[index].name);
  const caption = text => {
    if ($('sub').textContent !== text) $('sub').textContent = text;
  };

  function notice(text = '', canRetry = false) {
    if ($('audio-message').textContent !== text) $('audio-message').textContent = text;
    audioNotice.hidden = !text;
    retry.hidden = !canRetry;
  }

  function resumeContext() {
    const AudioPlayer = window.AudioContext || window.webkitAudioContext;
    if (AudioPlayer) {
      if (!context) context = new AudioPlayer();
      if (context.state !== 'running') context.resume().catch(() => {});
    } else if (!media) {
      // Keep the same element after unlocking playback in the user's click.
      media = new Audio('data:audio/wav;base64,UklGRkwAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YSgAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA');
      media.play().catch(() => {});
    } else if (playing && current?.mediaUrl && current.phase !== 'error') {
      playElement(current);
    }
  }

  async function readClip(cue, cache) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);
    try {
      const version = cue.version ? '?v=' + cue.version : '';
      const response = await fetch('narration/' + cue.file + '.mp3' + version, {
        signal: controller.signal, cache,
      });
      if (!response.ok) throw new Error('Audio HTTP ' + response.status);
      const bytes = await response.arrayBuffer();
      if (!context) return response.url;
      const buffer = await context.decodeAudioData(bytes);
      if (Number.isFinite(cue.duration) && Math.abs(buffer.duration - cue.duration) > .25) {
        throw new Error('Unexpected audio duration for ' + cue.file);
      }
      return buffer;
    } finally {
      clearTimeout(timeout);
    }
  }

  function bufferFor(cue) {
    if (!clips.has(cue.file)) {
      const pending = readClip(cue, 'default').catch(() => readClip(cue, 'reload'));
      clips.set(cue.file, pending);
      if (clips.size > 4) clips.delete(clips.keys().next().value);
      pending.catch(() => {
        if (clips.get(cue.file) === pending) clips.delete(cue.file);
      });
    }
    return clips.get(cue.file);
  }

  function prefetchNext() {
    const nextScene = sceneIndex + 1;
    const next = cues(sceneIndex)[cueIndex + 1] ||
      (nextScene < SCENES.length ? cues(nextScene)[0] : undefined);
    if (next) bufferFor(next).catch(() => {});
  }

  function clearElement(active) {
    if (!active?.mediaUrl) return;
    media.onended = media.onerror = media.onloadedmetadata = null;
    media.pause();
    media.removeAttribute('src');
    media.load();
    active.mediaUrl = null;
  }

  function stopVoice() {
    clearElement(current);
    const node = current?.source;
    if (!node) return;
    node.onended = null;
    node.stop();
    node.disconnect();
    current.source = null;
  }

  function finishVoice(active, duration) {
    if (current !== active) return;
    active.playedDuration = duration;
    active.phase = 'finished';
  }

  function playElement(active) {
    active.phase = 'playing';
    media.play().then(() => {
      if (current === active) notice();
    }).catch(error => {
      if (current !== active || error.name === 'AbortError') return;
      active.phase = 'error';
      notice('เปิดเสียงบรรยายไม่สำเร็จ', true);
    });
  }

  function startElement(active) {
    active.mediaUrl = active.buffer;
    media.onended = () => {
      if (current !== active) return;
      finishVoice(active, media.duration);
      clearElement(active);
    };
    media.onerror = () => {
      if (current !== active) return;
      clearElement(active);
      active.phase = 'error';
      notice('เปิดไฟล์เสียงบรรยายไม่สำเร็จ', true);
    };
    media.onloadedmetadata = () => {
      if (Number.isFinite(active.cue.duration) && Math.abs(media.duration - active.cue.duration) > .25) {
        media.onerror();
      }
    };
    media.src = active.mediaUrl;
    playElement(active);
  }

  function startVoice() {
    if (!playing || !sound || current?.phase !== 'ready') return;
    const active = current;
    active.startFrame = time;
    prefetchNext();
    if (!context) {
      startElement(active);
      return;
    }
    const node = context.createBufferSource();
    node.buffer = active.buffer;
    node.connect(context.destination);
    active.source = node;
    active.startTime = context.currentTime;
    active.phase = 'playing';
    node.onended = () => {
      node.disconnect();
      if (current !== active) return;
      active.source = null;
      finishVoice(active, active.buffer.duration);
    };
    node.start();
    notice();
  }

  async function prepareVoice(active) {
    active.phase = 'loading';
    if (playing) notice('กำลังโหลดเสียงบรรยาย…');
    try {
      active.buffer = await bufferFor(active.cue);
      if (current !== active) return;
      active.phase = 'ready';
      notice();
      startVoice();
    } catch {
      if (current !== active) return;
      active.phase = 'error';
      notice('โหลดเสียงบรรยายไม่สำเร็จ', true);
    }
  }

  function selectCue() {
    stopVoice();
    notice();
    const cue = cues(sceneIndex)[cueIndex];
    current = {cue, phase: 'finished', captionOffset: Math.max(0, time - scene().start - (cue?.t || 0))};
    caption(cue?.captions?.[0]?.text ?? cue?.text ?? '');
    if (sound && cue) prepareVoice(current);
  }

  function updateHud() {
    [...$('dots').children].forEach((dot, i) => {
      dot.className = i === sceneIndex ? 'on' : i < sceneIndex ? 'done' : '';
    });
    $('sn').textContent = (sceneIndex + 1) + '/' + SCENES.length + ' · ' + names[scene().name];
    $('pp').textContent = playing ? '⏸ หยุด' : '▶ เล่น';
    $('mute').textContent = sound ? '🔊 เสียง' : '🔇 ปิดเสียง';
  }

  function goto(index) {
    sceneIndex = Math.max(0, Math.min(SCENES.length - 1, index));
    cueIndex = 0;
    ended = false;
    time = scene().start + (sceneIndex ? .5 : 0);
    previousFrame = performance.now();
    window.seek(time);
    selectCue();
    updateHud();
  }

  function setPlaying(enabled) {
    playing = enabled;
    previousFrame = performance.now();
    if (enabled && sound) {
      resumeContext();
      startVoice();
    } else if (!enabled) {
      context?.suspend().catch(() => {});
      media?.pause();
    }
    updateHud();
  }

  function advanceFromAudio(boundary) {
    const elapsed = current.phase === 'finished'
      ? current.playedDuration
      : context ? context.currentTime - current.startTime : media.currentTime;
    // The audio clock and the caption clock use the same decoded recording.
    time = Math.max(time, Math.min(current.startFrame + elapsed, boundary));
    current.captionOffset = elapsed;
  }

  function showCaption() {
    const cue = current.cue;
    if (!cue?.captions?.length) return;
    const at = sound ? current.captionOffset : time - scene().start - cue.t;
    const part = cue.captions.findLast(item => item.t <= at) || cue.captions[0];
    caption(part.text);
  }

  function tick(now) {
    const dt = Math.max(0, Math.min(.1, (now - previousFrame) / 1000));
    previousFrame = now;
    if (playing && current) {
      const next = cues(sceneIndex)[cueIndex + 1];
      const nextScene = SCENES[sceneIndex + 1];
      const boundary = next ? scene().start + next.t : nextScene ? nextScene.start + .5 : TOTAL - .02;
      const finished = !sound || current.phase === 'finished';
      if (sound && (current.phase === 'playing' || (finished && current.startFrame !== undefined))) {
        const hold = next ? boundary - .001 : scene().end - .56;
        advanceFromAudio(finished ? boundary : hold);
      }
      if (finished) time = Math.min(boundary, time + dt);
      showCaption();
      if (finished && time >= boundary) {
        if (next) {
          cueIndex++;
          selectCue();
        } else if (nextScene) {
          goto(sceneIndex + 1);
        } else {
          ended = true;
          setPlaying(false);
        }
      }
      window.seek(time);
    }
    requestAnimationFrame(tick);
  }

  function begin(enabled) {
    sound = enabled;
    started = true;
    $('start').style.display = 'none';
    setPlaying(true);
    goto(0);
  }

  function togglePlay() {
    if (!started) return;
    if (ended) goto(0);
    setPlaying(!playing);
  }

  $('go').onclick = () => begin(true);
  $('goq').onclick = () => begin(false);
  $('prev').onclick = () => goto(sceneIndex - 1);
  $('next').onclick = () => goto(sceneIndex + 1);
  $('pp').onclick = togglePlay;
  $('mute').onclick = () => {
    sound = !sound;
    if (sound) {
      resumeContext();
      selectCue();
    } else {
      stopVoice();
      current = {cue: current?.cue, phase: 'finished', captionOffset: 0};
      notice();
    }
    updateHud();
  };
  retry.onclick = () => {
    if (current?.phase !== 'error') return;
    if (!playing) setPlaying(true);
    if (current.mediaUrl) playElement(current);
    else {
      resumeContext();
      prepareVoice(current);
    }
  };
  $('fs').onclick = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen();
  };
  addEventListener('keydown', event => {
    if (!started || (event.code === 'Space' && event.target.closest?.('button'))) return;
    if (event.code === 'ArrowRight' || event.code === 'ArrowLeft') {
      goto(sceneIndex + (event.code === 'ArrowRight' ? 1 : -1));
    } else if (event.code === 'Space') {
      togglePlay();
      event.preventDefault();
    } else {
      return;
    }
    event.stopImmediatePropagation();
  }, true);

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && playing && sound) resumeContext();
  });

  SCENES.forEach((item, i) => {
    const dot = document.createElement('i');
    dot.title = names[item.name];
    dot.onclick = () => goto(i);
    $('dots').append(dot);
  });
  requestAnimationFrame(tick);
})();
