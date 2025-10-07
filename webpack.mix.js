const mix = require('laravel-mix');

mix.js('resources/js/app.js', 'public/js')
    // Compile the main SCSS (imports Bootstrap, variables) so the CSS output isn't empty
    .sass('resources/sass/app.scss', 'public/css')
    // If you later need PostCSS for Tailwind or other plugins, add .postCss() here.
    ;
