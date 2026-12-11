// eslint.config.js
const inlineScriptProcessor = {
  meta: {
    name: "inline-script-processor",
    version: "1.0.0"
  },
  preprocess(text) {
    const blocks = [];
    const scriptRegex = /<script\b[^>]*>([\s\S]*?)<\/script>/gi;
    let match;

    while ((match = scriptRegex.exec(text)) !== null) {
      const fullMatch = match[0];
      const code = match[1];
      const scriptTagEnd = fullMatch.indexOf(">") + 1;
      const codeStartIndex = match.index + scriptTagEnd;
      const startLine = text.slice(0, codeStartIndex).split("\n").length;

      blocks.push({
        text: code,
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
