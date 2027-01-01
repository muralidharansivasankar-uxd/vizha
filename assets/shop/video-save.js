/* Saves a video one frame at a time, so a busy computer makes it slower to save but never makes the video stick.
   Used by the team's "Save the video" buttons in video.js. Writes H.264 and AAC, which WhatsApp and Instagram accept. */
VZ.saveVideo = async function (o) { // o: src, paint(ctx, seconds), w, h, fps, music (true or false), step(0 to 1)
  if (!window.VideoEncoder || !window.AudioEncoder) throw new Error('old');
  var W = o.w, H = o.h, fps = o.fps, raw = await (await fetch(o.src)).arrayBuffer(), url = URL.createObjectURL(new Blob([raw], { type: 'video/mp4' }));
  var v = document.createElement('video'); v.muted = true; v.playsInline = true; v.preload = 'auto'; v.src = url;
  await new Promise(function (ok, no) { v.onloadeddata = ok; v.onerror = function () { no(new Error('load')); }; });
  var N = Math.floor(v.duration * fps + .01), fail = null, bad = function (e) { fail = fail || e; }, snd = null, ac = null;
  if (o.music) {
    snd = await new OfflineAudioContext(2, 48000, 48000).decodeAudioData(raw.slice(0));
    ac = { codec: 'mp4a.40.2', sampleRate: snd.sampleRate, numberOfChannels: 2, bitrate: 192000 };
    if (!(await AudioEncoder.isConfigSupported(ac)).supported) { ac.codec = 'opus'; if (!(await AudioEncoder.isConfigSupported(ac)).supported) throw new Error('sound'); }
  }
  var vc = { codec: 'avc1.640028', width: W, height: H, bitrate: 12e6, framerate: fps, latencyMode: 'quality' }; if (!(await VideoEncoder.isConfigSupported(vc)).supported) throw new Error('old');
  var mx = new Mp4Muxer.Muxer({ target: new Mp4Muxer.ArrayBufferTarget(), fastStart: 'in-memory', video: { codec: 'avc', width: W, height: H, frameRate: fps }, audio: snd ? { codec: ac.codec === 'opus' ? 'opus' : 'aac', numberOfChannels: 2, sampleRate: snd.sampleRate } : undefined });
  var ve = new VideoEncoder({ output: function (c, m) { mx.addVideoChunk(c, m); }, error: bad }); ve.configure(vc);
  var c = document.createElement('canvas'); c.width = W; c.height = H; var g = c.getContext('2d', { alpha: false }); g.imageSmoothingQuality = 'high';
  for (var i = 0; i < N && !fail; i++) {
    await new Promise(function (ok, no) { var t = setTimeout(function () { no(new Error('seek')); }, 15000); v.onseeked = function () { clearTimeout(t); ok(); }; v.currentTime = (i + .5) / fps; });
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.drawImage(v, 0, 0, W, H); o.paint(g, i / fps);
    var f = new VideoFrame(c, { timestamp: Math.round(i * 1e6 / fps), duration: Math.round(1e6 / fps) }); ve.encode(f, { keyFrame: i % (fps * 2) === 0 }); f.close();
    while (ve.encodeQueueSize > 6 && !fail) await new Promise(function (r) { setTimeout(r, 4); });
    if (o.step) o.step((i + 1) / N);
  }
  if (!fail) await ve.flush();
  if (snd && !fail) {
    var ae = new AudioEncoder({ output: function (k, m) { mx.addAudioChunk(k, m); }, error: bad }), R = snd.sampleRate, L = Math.min(snd.length, Math.round(N / fps * R)), a = snd.getChannelData(0), b = snd.getChannelData(snd.numberOfChannels > 1 ? 1 : 0); ae.configure(ac);
    for (var s = 0; s < L; s += 4800) { var n = Math.min(4800, L - s), d = new Float32Array(n * 2); d.set(a.subarray(s, s + n), 0); d.set(b.subarray(s, s + n), n); var q = new AudioData({ format: 'f32-planar', sampleRate: R, numberOfFrames: n, numberOfChannels: 2, timestamp: Math.round(s / R * 1e6), data: d }); ae.encode(q); q.close(); }
    await ae.flush();
  }
  URL.revokeObjectURL(url); if (fail) throw fail; mx.finalize(); return new Blob([mx.target.buffer], { type: 'video/mp4' });
};
