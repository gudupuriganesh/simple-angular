
export default {
  basePath: 'https://gudupuriganesh.github.io/simple-angular',
  supportedLocales: {
  "en-US": ""
},
  entryPoints: {
    '': () => import('./main.server.mjs')
  },
};
