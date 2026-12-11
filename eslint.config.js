// eslint.config.js
function findInlineScriptBlocks(text) {
  const lowerText = text.toLowerCase();
  const blocks = [];
  let searchIndex = 0;

  while (searchIndex < text.length) {
    const openingIndex = lowerText.indexOf("<script", searchIndex);
    if (openingIndex === -1) break;

    const openingNameEnd = openingIndex + "<script".length;
    const openingBoundary = lowerText[openingNameEnd];
    if (
      openingBoundary !== undefined &&
      openingBoundary !== ">" &&
      openingBoundary !== "/" &&
      !/\s/.test(openingBoundary)
    ) {
      searchIndex = openingNameEnd;
      continue;
    }

    const openingTagEnd = text.indexOf(">", openingNameEnd);
    if (openingTagEnd === -1) break;

    const codeStartIndex = openingTagEnd + 1;
    const closingIndex = lowerText.indexOf("</script", codeStartIndex);
    if (closingIndex === -1) break;

    const closingNameEnd = closingIndex + "</script".length;
    const closingBoundary = lowerText[closingNameEnd];
    if (
      closingBoundary !== undefined &&
      closingBoundary !== ">" &&
      closingBoundary !== "/" &&
      !/\s/.test(closingBoundary)
    ) {
      searchIndex = closingNameEnd;
      continue;
    }

    const closingTagEnd = text.indexOf(">", closingNameEnd);
    if (closingTagEnd === -1) break;

    blocks.push({
      text: text.slice(codeStartIndex, closingIndex),
      codeStartIndex,
    });
    searchIndex = closingTagEnd + 1;
  }

  return blocks;
}

const inlineScriptProcessor = {
  meta: {
    name: "inline-script-processor",
    version: "1.0.0"
  },
  preprocess(text) {
    const blocks = [];
    for (const block of findInlineScriptBlocks(text)) {
      const startLine = text.slice(0, block.codeStartIndex).split("\n").length;

      blocks.push({
        text: block.text,
        filename: `inline-script-${blocks.length + 1}.js`,
        mapLine(line) {
          return line + startLine - 1;
        }
      });
    }

    return blocks;
  },
  postprocess(messages) {
    const flat = [];
    for (const blockMessages of messages) {
      for (const msg of blockMessages) {
        flat.push(msg);
      }
    }
    return flat;
  },
  supportsAutofix: true
};

const baseHtmlGlobals = {
  window: "readonly",
  document: "readonly",
  navigator: "readonly",
  confirm: "readonly",
  Set: "readonly",
  Number: "readonly",
  String: "readonly",
  Array: "readonly"
};

export default [
  {
    files: ["**/*.html"],
    processor: inlineScriptProcessor,
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "script",
      globals: baseHtmlGlobals
    },
    rules: {
      "no-unused-vars": ["warn", { args: "none" }],
      "no-undef": "error"
    }
  },
  {
    files: ["**/tests/test-runner.html"],
    languageOptions: {
      globals: {
        ...baseHtmlGlobals,
        test: "readonly",
        assert: "readonly",
        win: "readonly",
        app: "readonly",
        click: "readonly",
        addSelection: "readonly",
        createOnePlay: "readonly",
        getTopTags: "readonly",
        setTimeout: "readonly",
        clearTimeout: "readonly",
        Promise: "readonly",
        Error: "readonly"
      }
    }
  }
];
