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
  let playing = false, sound = true, started = false, ended = false, captionsOn = true, scrubbing = false;
  const scrub = $('scrub'), scrubTip = $('scrub-tip');

  const formatTime = sec => {
    const s = Math.max(0, Math.floor(sec || 0));
    return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  };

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
        return;
      }
      const offset = Math.max(0, Math.min(active.startOffset || 0, Math.max(0, media.duration - 0.05)));
      active.baseOffset = offset;
      if (offset > 0) media.currentTime = offset;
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
    const offset = Math.max(0, Math.min(active.startOffset || 0, Math.max(0, active.buffer.duration - 0.05)));
    active.baseOffset = offset;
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
    node.start(0, offset);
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

  function selectCue(startOffset = 0) {
    stopVoice();
    notice();
    const cue = cues(sceneIndex)[cueIndex];
    const atCueEnd = cue && Number.isFinite(cue.duration) && startOffset >= Math.max(0, cue.duration - 0.08);
    current = {
      cue,
      phase: 'finished',
      startOffset,
      baseOffset: startOffset,
      playedDuration: cue?.duration || 0,
      captionOffset: startOffset,
    };
    showCaption();
    if (!cue) caption('');
    if (sound && cue && !atCueEnd) prepareVoice(current);
  }

  function updateTimeUI() {
    const pct = TOTAL > 0 ? Math.max(0, Math.min(100, (time / TOTAL) * 100)) : 0;
    $('time-cur').textContent = formatTime(time);
    $('time-tot').textContent = formatTime(TOTAL);
    $('scrub-fill').style.width = pct.toFixed(3) + '%';
    $('scrub-thumb').style.left = pct.toFixed(3) + '%';
    scrub.setAttribute('aria-valuenow', Math.round(pct));
  }

  function updateHud() {
    [...$('dots').children].forEach((dot, i) => {
      dot.className = i === sceneIndex ? 'on' : i < sceneIndex ? 'done' : '';
    });
    $('sn').textContent = (sceneIndex + 1) + '/' + SCENES.length + ' · ' + names[scene().name];
    $('pp').textContent = playing ? '⏸ หยุด' : '▶ เล่น';
    $('cc').setAttribute('aria-pressed', String(captionsOn));
    $('cc').textContent = captionsOn ? '💬 คำบรรยาย' : '💬 ปิดคำบรรยาย';
    $('mute').textContent = sound ? '🔊 เสียง' : '🔇 ปิดเสียง';
    updateTimeUI();
  }

  function goto(index) {
    sceneIndex = Math.max(0, Math.min(SCENES.length - 1, index));
    cueIndex = 0;
    ended = false;
    time = scene().start + (sceneIndex ? .5 : 0);
    previousFrame = performance.now();
    window.seek(time);
    selectCue(0);
    updateHud();
  }

  function locateTime(targetT) {
    const clamped = Math.max(0, Math.min(TOTAL - 0.05, targetT));
    let si = 0;
    for (let i = 0; i < SCENES.length; i++) {
      const th = i === 0 ? 0 : SCENES[i].start + .5;
      if (clamped >= th) si = i;
    }
    const localT = Math.max(0, clamped - SCENES[si].start);
    const list = cues(si);
    let ci = 0;
    for (let j = 0; j < list.length; j++) {
      if (localT >= list[j].t) ci = j;
    }
    const cue = list[ci];
    const offsetInCue = cue ? Math.max(0, localT - cue.t) : 0;
    return { t: clamped, si, ci, cue, offsetInCue };
  }

  function seekToTime(targetT, { commitAudio = true } = {}) {
    const loc = locateTime(targetT);
    sceneIndex = loc.si;
    cueIndex = loc.ci;
    time = loc.t;
    ended = false;
    previousFrame = performance.now();
    window.seek(time);
    if (commitAudio) {
      selectCue(loc.offsetInCue);
    } else {
      stopVoice();
      notice();
      current = {
        cue: loc.cue,
        phase: 'paused',
        startOffset: loc.offsetInCue,
        baseOffset: loc.offsetInCue,
        captionOffset: loc.offsetInCue,
      };
      showCaption();
      if (!loc.cue) caption('');
    }
    updateHud();
  }
  window.seekPlayer = t => seekToTime(t, { commitAudio: true });

  function setPlaying(enabled) {
    playing = enabled;
    previousFrame = performance.now();
    if (enabled && sound) {
      resumeContext();
      if (current?.phase === 'paused') selectCue(current.startOffset || 0);
      else startVoice();
    } else if (!enabled) {
      context?.suspend().catch(() => {});
      media?.pause();
    }
    updateHud();
  }

  function advanceFromAudio(boundary) {
    const elapsedSinceStart = context
      ? context.currentTime - current.startTime
      : Math.max(0, media.currentTime - (current.baseOffset || 0));
    const totalCueElapsed = current.phase === 'finished'
      ? current.playedDuration
      : (current.baseOffset || 0) + elapsedSinceStart;
    const frameDelta = current.phase === 'finished'
      ? Math.max(0, (current.playedDuration || 0) - (current.baseOffset || 0))
      : elapsedSinceStart;
    // The audio clock and the caption clock use the same decoded recording.
    time = Math.max(time, Math.min((current.startFrame ?? time) + frameDelta, boundary));
    current.captionOffset = totalCueElapsed;
  }

  function showCaption() {
    const cue = current?.cue;
    if (!cue?.captions?.length) return;
    const at = (sound && playing && current.phase === 'playing') || current.captionOffset != null
      ? current.captionOffset
      : time - scene().start - cue.t;
    const part = cue.captions.findLast(item => item.t <= at) || cue.captions[0];
    caption(part.text);
  }

  function tick(now) {
    const dt = Math.max(0, Math.min(.1, (now - previousFrame) / 1000));
    previousFrame = now;
    if (playing && current && !scrubbing) {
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
          selectCue(0);
        } else if (nextScene) {
          goto(sceneIndex + 1);
        } else {
          ended = true;
          setPlaying(false);
        }
      }
      window.seek(time);
      updateTimeUI();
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
  $('cc').onclick = () => {
    captionsOn = !captionsOn;
    $('sub').classList.toggle('cc-off', !captionsOn);
    updateHud();
  };
  $('mute').onclick = () => {
    sound = !sound;
    if (sound) {
      resumeContext();
      const cue = cues(sceneIndex)[cueIndex];
      const offsetInCue = cue ? Math.max(0, time - scene().start - cue.t) : 0;
      selectCue(offsetInCue);
    } else {
      stopVoice();
      current = {cue: current?.cue, phase: 'finished', captionOffset: current?.captionOffset || 0};
      notice();
    }
    updateHud();
  };

  function scrubTimeFromClientX(clientX) {
    const rect = scrub.getBoundingClientRect();
    const frac = rect.width > 0 ? Math.max(0, Math.min(1, (clientX - rect.left) / rect.width)) : 0;
    return { frac, t: frac * Math.max(0, TOTAL - 0.05) };
  }
  function updateScrubTip(clientX) {
    const { frac, t } = scrubTimeFromClientX(clientX);
    const loc = locateTime(t);
    scrubTip.textContent = formatTime(t) + ' · ' + names[SCENES[loc.si].name];
    scrubTip.style.left = (frac * 100).toFixed(2) + '%';
    scrubTip.hidden = false;
  }
  scrub.addEventListener('pointerdown', e => {
    if (!started) return;
    scrubbing = true;
    scrub.classList.add('dragging');
    scrub.setPointerCapture(e.pointerId);
    const { t } = scrubTimeFromClientX(e.clientX);
    seekToTime(t, { commitAudio: false });
    updateScrubTip(e.clientX);
  });
  scrub.addEventListener('pointermove', e => {
    if (!started) return;
    updateScrubTip(e.clientX);
    if (scrubbing) {
      const { t } = scrubTimeFromClientX(e.clientX);
      seekToTime(t, { commitAudio: false });
    }
  });
  scrub.addEventListener('pointerleave', () => {
    if (!scrubbing) scrubTip.hidden = true;
  });
  const endScrub = e => {
    if (!scrubbing) return;
    scrubbing = false;
    scrub.classList.remove('dragging');
    if (scrub.hasPointerCapture?.(e.pointerId)) scrub.releasePointerCapture(e.pointerId);
    const { t } = scrubTimeFromClientX(e.clientX);
    seekToTime(t, { commitAudio: true });
    scrubTip.hidden = true;
  };
  scrub.addEventListener('pointerup', endScrub);
  scrub.addEventListener('pointercancel', endScrub);
  scrub.addEventListener('keydown', e => {
    if (!started) return;
    if (e.key === 'ArrowRight') seekToTime(time + 5, { commitAudio: true });
    else if (e.key === 'ArrowLeft') seekToTime(time - 5, { commitAudio: true });
    else if (e.key === 'Home') seekToTime(0, { commitAudio: true });
    else if (e.key === 'End') seekToTime(TOTAL - 0.1, { commitAudio: true });
    else return;
    e.preventDefault();
    e.stopImmediatePropagation();
  });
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
