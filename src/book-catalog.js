import {griffithsSections} from "./bank/griffiths-index.js";
import {manualSections, verifiedManualLinks} from "./bank/manual-index.js";
import {shankarSections, cohen1Sections, cohen2Sections} from "./bank/supplementary-index.js?v=1.3.1";

export const books = [
  {id: "griffiths", label: "格里菲斯《量子力学概论》", edition: "中文版 · 原书第 3 版",
    pages: 464, bytes: 66718983, sha: "f55c2e9952aa45652d4fcc5226cf37155b026c77d5a16cd0b2988303d86350ef", offset: 12,
    sections: griffithsSections},
  {id: "shankar", label: "Shankar《量子力学原理》", edition: "中文版 · 第 2 版",
    pages: 644, bytes: 48868047, sha: "1102bb2806a39ab415e507fb4bf696f29411dcd48713a583e4bde1ef4235e614", offset: 18,
    sections: shankarSections},
  {id: "cohen1", label: "Cohen-Tannoudji 等《量子力学》", edition: "中文版 · 第一卷",
    pages: 936, bytes: 30247470, sha: "711316069b80301556f424afa18936112b73650f99110b47a9b871ad6af45bf0",
    sections: cohen1Sections},
  {id: "cohen2", label: "Cohen-Tannoudji 等《量子力学》", edition: "中文版 · 第二卷",
    pages: 637, bytes: 26055363, sha: "673e301860a060ee961defe526de028c4747692cca2cc38c43abbf28c43585d7",
    sections: cohen2Sections},
  {id: "manual", label: "格里菲斯英文解答手册", edition: "配套原书第 2 版",
    pages: 304, bytes: 3386566, sha: "3cd0a0cb4424c063725e6c076bb1a862c919d0675d44e14feb909cd98a4b4c6b",
    sections: manualSections},
];
export const bookById = new Map(books.map(book => [book.id, book]));

export function sourceBook(source) {
  if (!source) return;
  if (source.book) return bookById.get(source.book);
  if (source.label.startsWith("格里菲斯")) return bookById.get("griffiths");
  if (source.label.startsWith("Shankar")) return bookById.get("shankar");
  if (source.label.includes("第一卷")) return bookById.get("cohen1");
  if (source.label.includes("第二卷")) return bookById.get("cohen2");
}

export const normalizeRef = value => value.normalize("NFKC").trim().toLowerCase()
  .replace(/^(习题|练习|exercises?|problems?)\s*/, "")
  .replace(/\s*\(含[^()]*\)\s*$/, "")
  .replace(/\s+/g, "");

export function sourcePage(source, book = sourceBook(source)) {
  if (!book) return;
  if (Number.isInteger(book.offset) && Number.isInteger(source.page)) {
    const page = source.page + book.offset;
    if (page >= 1 && page <= book.pages) return page;
  }
  const key = normalizeRef(source.ref);
  for (const section of book.sections) {
    const item = section.items?.find(entry => normalizeRef(entry.ref) === key);
    if (item) return item.page;
  }
}

export function solutionPage(source) {
  if (sourceBook(source)?.id !== "griffiths") return;
  const ref = normalizeRef(source.ref);
  return Object.entries(verifiedManualLinks).find(([key]) => normalizeRef(key) === ref)?.[1];
}

export function readerHref(book, page) {
  return "#books/" + book.id + (page ? "/" + page : "");
}

export function matchingSections(book, value) {
  const query = normalizeRef(value);
  if (!query) return book.sections;
  const exact = book.sections.flatMap(section => {
    const items = section.items?.filter(item => normalizeRef(item.ref) === query);
    return items?.length ? [{...section, items}] : [];
  });
  if (exact.length) return exact;
  const contains = text => normalizeRef(text).includes(query);
  return book.sections.flatMap(section => {
    const items = section.items?.filter(item => contains(item.ref));
    if (contains(section.title)) return [section];
    return items?.length ? [{...section, items}] : [];
  });
}

export function findBookFile(bytes, hash) {
  return books.find(book => book.bytes === bytes && book.sha === hash.toLowerCase());
}
