
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/simple-angular/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/simple-angular"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 453, hash: '7bc0165a833fe851bcead8d19cefd4c6052d44d7a2016b8dc2af2269e073a3d4', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 966, hash: '4144e3e77ecf12d38bb99b7e4fb34797d3b93e56d81b2bfd62ce23da5408dc16', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 21590, hash: 'b97e66e7034ab38030afc2bb66952726559892aa71e6a8ca740e78238e6ab0c0', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-5INURTSO.css': {size: 0, hash: 'menYUTfbRu8', text: () => import('./assets-chunks/styles-5INURTSO_css.mjs').then(m => m.default)}
  },
};
