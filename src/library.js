import {bookById, books, findBookFile, matchingSections, normalizeRef, readerHref, solutionPage, sourceBook} from "./book-catalog.js?v=1.3.1";
import {escape} from "./display.js?v=1.3";
import {button, heading} from "./pages.js?v=1.3.1";

const attached = new Map();
const searches = new Map();
let databasePromise;
let statusText = "";
let attaching = false;

function database() {
  databasePromise ??= new Promise((resolve, reject) => {
    const request = indexedDB.open("quantum-practice-textbooks", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("files");
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  return databasePromise;
}

async function stored(mode, run) {
  const db = await database();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction("files", mode);
    const request = run(transaction.objectStore("files"));
    transaction.oncomplete = () => resolve(request.result);
    transaction.onabort = () => reject(transaction.error ?? new Error("无法访问本地 PDF 存储。"));
  });
}

function putAttachment(id, file) {
  const old = attached.get(id);
  if (old) URL.revokeObjectURL(old.url);
  const pdf = file.type === "application/pdf" ? file : new Blob([file], {type: "application/pdf"});
  attached.set(id, {url: URL.createObjectURL(pdf), saved: old?.saved ?? false});
}

export async function restoreBooks(refresh) {
  let documents;
  try { documents = await stored("readonly", store => store.getAll()); }
  catch { return; }
  for (const {id, file} of documents) {
    if (bookById.has(id) && file instanceof Blob && !attached.has(id)) {
      putAttachment(id, file);
      attached.get(id).saved = true;
    }
  }
  if (documents.length) refresh();
}

export async function attachBooks(files, refresh) {
  if (attaching || !files.length) return;
  attaching = true;
  statusText = "正在核对文件的版本和页码…";
  refresh();
  let accepted = 0;
  let skipped = 0;
  let temporary = 0;
  for (const file of files) {
    try {
      if (!books.some(book => book.bytes === file.size)) {
        skipped++;
        continue;
      }
      const digest = await crypto.subtle.digest("SHA-256", await file.arrayBuffer());
      const hash = [...new Uint8Array(digest)].map(byte => byte.toString(16).padStart(2, "0")).join("");
      const book = findBookFile(file.size, hash);
      if (!book) {
        skipped++;
        continue;
      }
      putAttachment(book.id, file);
      accepted++;
      try {
        await stored("readwrite", store => store.put({id: book.id, file}, book.id));
        attached.get(book.id).saved = true;
      }
      catch { temporary++; }
    } catch {
      skipped++;
    }
  }
  attaching = false;
  statusText = [accepted ? `已打开 ${accepted} 个 PDF。` : "",
    skipped ? `${skipped} 个文件与站内页码所用版本不同。请选择最初提供的 PDF。` : "",
    temporary ? `${temporary} 个文件将在关闭页面后解除挂载。` : ""].filter(Boolean).join(" ");
  refresh();
}

export async function detachBook(id, refresh) {
  const document = attached.get(id);
  if (!document || attaching) return;
  try {
    if (document.saved) await stored("readwrite", store => store.delete(id));
  } catch {
    statusText = "浏览器暂时无法解除挂载。";
    refresh();
    return;
  }
  URL.revokeObjectURL(document.url);
  attached.delete(id);
  statusText = "已解除挂载。";
  refresh();
}

export function parseBookLocation(id, page) {
  const book = bookById.get(id) ?? books[0];
  const parsed = Number(page);
  return {book, page: Number.isInteger(parsed) && parsed >= 1 && parsed <= book.pages ? parsed : book.sections[0]?.from ?? 1};
}

export function bookSearch(book, query) {
  searches.set(book.id, query);
}

function solutionMap(book, bank) {
  return new Map(bank.filter(q => sourceBook(q.source)?.id === book.id)
    .map(q => [normalizeRef(q.source.ref), q.id]));
}

export function directory(book, page, bank) {
  const input = searches.get(book.id) ?? "";
  const sections = matchingSections(book, input);
  const solutions = solutionMap(book, bank);
  if (!sections.length) return '<p class="meta">没有找到题号或章节。可用 PDF 页码直接打开。</p>';
  return sections.map(section => {
    const entries = section.items ?? [];
    const range = `PDF ${section.from}–${section.to} 页`;
    const solved = entries.filter(item => solutions.has(normalizeRef(item.ref))).length;
    const coverage = book.id !== "manual" && entries.length ? ` · 站内详解 ${solved}/${entries.length}` : "";
    return `<details class="book-section" ${input ? "open" : ""}><summary>${escape(section.title)}<span class="book-range">${range}${coverage}</span></summary>
      <div class="book-section-content">
        <a class="btn small" href="${readerHref(book, section.from)}">${section.kind === "chapter" ? "打开章节" : book.id === "manual" ? "打开解答页" : "打开习题页"}</a>
        ${entries.length ? `<ul class="book-exercises">${entries.map(item => {
          const solution = solutions.get(normalizeRef(item.ref));
          const manual = solutionPage({book: book.id, ref: item.ref});
          const selected = item.page === page ? ' aria-current="location"' : "";
          return `<li><a href="${readerHref(book, item.page)}"${selected}>${escape(item.ref)} <span>PDF ${item.page} 页</span></a>
            <span class="actions">${solution ? button("站内解析", "review", solution, "small") : ""}
              ${manual ? `<a class="btn small" href="${readerHref(bookById.get("manual"), manual.page)}">第 2 版解答</a>` : ""}</span></li>`;
        }).join("")}</ul>` : ""}
      </div></details>`;
  }).join("");
}

export function libraryPage(book, page, bank) {
  const document = attached.get(book.id);
  const sourceLocation = document ? `${document.url}#page=${page}` : "";
  const linked = bank.filter(q => sourceBook(q.source)?.id === book.id);
  const located = book.sections.reduce((count, section) => count + (section.items?.length ?? 0), 0);
  return heading("教材习题", "选择你手头的原 PDF，可翻阅全书原题；站内逐步解析可按教材和题号查找。") + `
    <nav class="book-tabs" aria-label="选择教材">${books.map(item => `
      <a href="${readerHref(item)}" class="card book-tab" ${item.id === book.id ? 'aria-current="page"' : ""}><strong>${item.label}</strong><span>${item.edition}</span></a>`).join("")}</nav>
    <div class="book-workspace">
      <section class="panel flow book-reader">
        <div><h2>${book.label}</h2><p class="meta">${book.edition} · 共 ${book.pages} 页${located ? ` · 可按题号定位 ${located} 道` : ""}${linked.length ? ` · ${linked.length} 道有站内解析` : ""}</p></div>
        ${book.id === "manual" ? '<p class="notice">手册对应原书第 2 版。对照第 3 版时，请核对题意与设问。</p>' : ""}
        <div class="actions">${button(attaching ? "正在核对文件…" : "选择本地 PDF", "attach-books", "", "primary")}
          ${document ? button("解除挂载", "detach-book", book.id, "small") : ""}</div>
        <p class="meta">可同时选择多本。文件保存在当前浏览器。</p>
        ${statusText ? `<p class="notice" role="status">${escape(statusText)}</p>` : ""}
        <form id="book-jump" class="book-jump">
          <label class="field"><span>PDF 页码</span><input name="page" type="number" min="1" max="${book.pages}" value="${page}" required></label>
          <button class="btn" type="submit">跳到此页</button>
          ${document ? `<a class="btn" href="${sourceLocation}" target="_blank" rel="noopener">在新标签打开 PDF</a>` : ""}
        </form>
        ${document ? `<div class="actions book-page-nav">
            ${page > 1 ? `<a class="btn small" href="${readerHref(book, page - 1)}">上一页</a>` : ""}
            ${page < book.pages ? `<a class="btn small" href="${readerHref(book, page + 1)}">下一页</a>` : ""}
            <button class="btn small" type="button" data-action="pdf-zoom" aria-pressed="false">放大页面</button>
          </div><div class="book-render" data-url="${document.url}" data-page="${page}">
            <p class="meta" role="status">正在打开 PDF 第 ${page} 页…</p>
            <canvas role="img" aria-label="${book.label} PDF 第 ${page} 页" hidden></canvas>
          </div>`
          : `<div class="book-pdf-empty"><strong>PDF 第 ${page} 页</strong><p class="meta">选择对应原版 PDF 后会打开这一页。</p></div>`}
        ${linked.length ? `<div class="book-answers"><a class="text-button" href="#bank/${book.id}">查看本书站内解析</a></div>` : ""}
      </section>
      <aside class="panel flow book-contents">
        <h2>${book.id === "manual" ? "解答目录" : "习题定位"}</h2>
        <label class="field"><span>搜题号或章节</span><input id="book-search" type="search" value="${escape(searches.get(book.id) ?? "")}" placeholder="例如 1.11"></label>
        <div id="book-directory">${directory(book, page, bank)}</div>
      </aside>
    </div>`;
}
