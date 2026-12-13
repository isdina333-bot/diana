// Распознавание речи прямо на устройстве (Whisper). Работает без интернета после первой загрузки модели.
import { pipeline, env } from './transformers.min.js';
const base = new URL('./', import.meta.url).href;
env.allowLocalModels = false;
env.useBrowserCache = true;
env.backends.onnx.wasm.wasmPaths = base;
env.backends.onnx.wasm.numThreads = 1;
const MODEL = 'onnx-community/whisper-base';
let asr = null;
function load() {
  if (!asr) asr = pipeline('automatic-speech-recognition', MODEL, {
    device: 'wasm',
    dtype: { encoder_model: 'fp32', decoder_model_merged: 'q8' },
    progress_callback: p => { if (p.status === 'progress') postMessage({ t: 'prog', file: p.file, loaded: p.loaded, total: p.total }); }
  }).catch(e => { asr = null; throw e; });
  return asr;
}
onmessage = async e => {
  const d = e.data;
  try {
    if (d.t === 'load') { await load(); postMessage({ t: 'ready', id: d.id }); return; }
    if (d.t === 'run') {
      const f = await load();
      const out = await f(d.audio, { language: d.lang || 'russian', task: 'transcribe', chunk_length_s: 30, stride_length_s: 5, return_timestamps: false });
      postMessage({ t: 'res', id: d.id, text: (out.text || '').trim() });
    }
  } catch (err) { postMessage({ t: 'err', id: d.id, msg: String(err && err.message || err) }); }
};
