import { postcssIsolateStyles } from "vitepress";



// Keeps VitePress's own element styles out of `.vp-raw` — the live previews —
// so components look exactly as they would on a page of yours.
export default {
  plugins: [postcssIsolateStyles({ includeFiles: [/vp-doc\.css/, /base\.css/] })],
};
