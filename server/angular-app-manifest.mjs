
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: 'https://gudupuriganesh.github.io/simple-angular/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/simple-angular"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 485, hash: 'c1a657e00d427de9bfc6a42e87242f0b22e4e58b3e4cbea1f5fe4a6cf630d0d5', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 998, hash: '43832134cbc97e888cd9decd3e8066dac70fe4f7608207eb6749cc580a941326', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 21622, hash: 'a4ac3c41581b01a19d366277af4a24e93cf8590e6f2e89d632d70a8f5c41f11d', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-5INURTSO.css': {size: 0, hash: 'menYUTfbRu8', text: () => import('./assets-chunks/styles-5INURTSO_css.mjs').then(m => m.default)}
  },
};
