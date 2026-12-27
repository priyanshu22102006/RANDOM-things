// Compare the production HTML (including closed dialogs) with the pre-edit inventory.
import { readFileSync } from "node:fs";
import { deepStrictEqual } from "node:assert";
import parser from "next/dist/compiled/node-html-parser/index.js";
const doc = parser.parse(readFileSync(".next/server/app/index.html", "utf8"));
const sections = [
  ".skip",
  "header",
  "#menu",
  "#registration",
  "#home",
  "#hall",
  "#tracks",
  "#timeline",
  "#prizes",
  "#grounds",
  "#faq",
  "footer",
];
const content = Object.fromEntries(
  sections.map((key) => {
    const section = doc.querySelector(key);
    const text = section.text.replace(
      /© \d{4} InnoFusion/,
      "© {year} InnoFusion",
    );
    const labels = section
      .querySelectorAll("[alt],[aria-label],a")
      .flatMap((node) =>
        ["alt", "aria-label", "href"]
          .map((attr) => node.getAttribute(attr))
          .filter(Boolean),
      );
    return [key, { text, labels }];
  }),
);
deepStrictEqual(
  content,
  JSON.parse(readFileSync("tests/page-copy.json", "utf8")),
);
console.log(
  "Matched all 12 page regions, including labels, dialog content and destinations.",
);
