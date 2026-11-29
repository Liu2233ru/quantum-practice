const asset = path => new URL("../vendor/pdfjs/" + path, import.meta.url).href;
let renderRequest = 0;
let loading;
let rendering;
let activeUrl = "";

export async function refreshPdfPreview() {
  const request = ++renderRequest;
  rendering?.cancel();
  rendering = undefined;
  const preview = document.querySelector(".book-render");
  const url = preview?.dataset.url ?? "";
  if (url !== activeUrl) {
    loading?.destroy().catch(() => {});
    loading = undefined;
    activeUrl = url;
  }
  if (!preview) return;
  const canvas = preview.querySelector("canvas");
  const status = preview.querySelector("[role=status]");
  const pageNumber = Number(preview.dataset.page);
  try {
    const pdfjs = await import("../vendor/pdfjs/pdf.min.mjs");
    if (request !== renderRequest) return;
    if (!loading) {
      pdfjs.GlobalWorkerOptions.workerSrc = asset("pdf.worker.min.mjs");
      loading = pdfjs.getDocument({
        url,
        wasmUrl: asset("wasm/"),
        iccUrl: asset("iccs/"),
        standardFontDataUrl: asset("standard_fonts/"),
        isEvalSupported: false,
        enableXfa: false,
      });
    }
    const doc = await loading.promise;
    const page = await doc.getPage(pageNumber);
    if (request !== renderRequest) return;
    const width = Math.max(260, preview.clientWidth - 2);
    const pixelRatio = Math.min(2, Math.max(1.5, window.devicePixelRatio || 1));
    const unit = page.getViewport({scale: 1});
    const viewport = page.getViewport({scale: pixelRatio * width / unit.width});
    canvas.width = Math.ceil(viewport.width);
    canvas.height = Math.ceil(viewport.height);
    rendering = page.render({canvas, viewport});
    await rendering.promise;
    if (request !== renderRequest) return;
    canvas.hidden = false;
    status.hidden = true;
    preview.dataset.ready = "true";
  } catch {
    if (request !== renderRequest) return;
    status.textContent = "当前页暂时无法预览，可在新标签打开原 PDF。";
  }
}
