const esbuild = require('esbuild');

esbuild.build({
  entryPoints: ['node_modules/jose/dist/webapi/index.js'],
  bundle: true,
  format: 'iife',
  globalName: 'jose',
  outfile: 'jose.min.js',
  minify: true,
  target: ['chrome58'],
}).catch(() => process.exit(1));
