const mix = require('laravel-mix');

mix.js('resources/js/app.js', 'public/js')
   .react() // ✅ Make sure React support is enabled
   .sass('resources/sass/app.scss', 'public/css')
   .version();
