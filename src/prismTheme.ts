import type { PrismTheme } from "prism-react-renderer";

/** Code colours: the activity colours of the website and the app, from src/css/tokens.css. */
const theme: PrismTheme = {
  plain: { color: "var(--text-header)", backgroundColor: "transparent" },
  styles: [
    { types: ["comment", "prolog", "cdata"], style: { color: "var(--text-quiet)" } },
    { types: ["punctuation", "operator"], style: { color: "var(--text-body)" } },
    { types: ["keyword", "builtin", "important", "atrule"], style: { color: "var(--act-create)" } },
    { types: ["string", "char", "url", "attr-value", "inserted"], style: { color: "var(--act-friends)" } },
    { types: ["number", "boolean", "constant", "symbol", "null"], style: { color: "var(--act-meals)" } },
    { types: ["function", "class-name", "maybe-class-name"], style: { color: "var(--act-meditate)" } },
    { types: ["property", "attr-name", "variable", "parameter"], style: { color: "var(--act-family)" } },
    { types: ["tag", "selector", "deleted"], style: { color: "var(--act-work)" } },
  ],
};

export default theme;
