/* Shared AI worker for the site: runs transformers.js (tokenizers, Whisper speech recognition, object detection) off the main thread.
   Models come from huggingface.co and the WebAssembly runtime from cdn.jsdelivr.net; both are cached by the browser after the first load. */
import { pipeline, AutoTokenizer, RawImage, env } from "./vendor/transformers/transformers.min.js";
env.allowLocalModels = false;
const cache = new Map();
const progress = key => p => postMessage({ type: "progress", key, status: p.status, file: p.file, loaded: p.loaded, total: p.total, progress: p.progress });
function load(kind, model) {
  const key = kind + "|" + model;
  if (!cache.has(key)) {
    const pr = kind === "tokenizer" ? AutoTokenizer.from_pretrained(model, { progress_callback: progress(key) })
      : pipeline(kind, model, { dtype: "q8", device: "wasm", progress_callback: progress(key) });
    cache.set(key, pr); pr.catch(() => cache.delete(key));
  }
  return cache.get(key);
}
self.onmessage = async e => {
  const { id, kind, model, input, options } = e.data;
  try {
    let out;
    if (kind === "tokenizer") {
      const tok = await load(kind, model);
      const ids = tok.encode(input, { add_special_tokens: false });
      const raw = tok.model.convert_ids_to_tokens ? tok.model.convert_ids_to_tokens(ids) : ids.map(String);
      out = { ids, raw, text: ids.map(i => tok.decode([i], { clean_up_tokenization_spaces: false })) };
    } else if (kind === "automatic-speech-recognition") {
      const p = await load(kind, model);
      const t0 = performance.now();
      out = await p(input, { chunk_length_s: 30, stride_length_s: 5, ...options });
      out.ms = Math.round(performance.now() - t0);
    } else if (kind === "object-detection") {
      const p = await load(kind, model);
      const ip = p.processor && (p.processor.image_processor || p.processor.feature_extractor);
      if (ip && options.shortest_edge) ip.size = { shortest_edge: options.shortest_edge, longest_edge: options.longest_edge || options.shortest_edge * 2 };
      delete options.shortest_edge; delete options.longest_edge;
      const img = new RawImage(new Uint8ClampedArray(input.data), input.width, input.height, 4);
      const t0 = performance.now();
      out = { boxes: await p(img, { threshold: 0.5, percentage: true, ...options }), ms: Math.round(performance.now() - t0) };
    } else if (kind === "preload") {
      await load(options.task, model); out = true;
    } else throw new Error("unknown task " + kind);
    postMessage({ id, type: "result", out });
  } catch (err) {
    postMessage({ id, type: "error", message: String(err && err.message || err) });
  }
};
