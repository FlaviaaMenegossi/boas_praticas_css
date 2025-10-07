// ==============================
// 📦 Importação dos pacotes
// ==============================
const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const uglify = require('gulp-uglify');
const sourcemaps = require('gulp-sourcemaps');
const cleanCSS = require('gulp-clean-css');

// ==============================
// 🎨 Compila SCSS → CSS
// ==============================
function compilaSass() {
  return gulp.src('./src/styles/main.scss')      // arquivo principal SCSS
    .pipe(sourcemaps.init())                     // inicia sourcemap
    .pipe(sass().on('error', sass.logError))     // compila SCSS
    .pipe(cleanCSS({ compatibility: 'ie8' }))    // minifica CSS
    .pipe(sourcemaps.write('./maps'))            // salva sourcemap na pasta ./maps
    .pipe(gulp.dest('./build/styles'));          // exporta o CSS final para build/styles
}

// ==============================
// ⚙️ Copia e minifica TODOS os JS
// ==============================
function scripts() {
  return gulp.src('./src/scripts/**/*.js')       // pega todos os arquivos JS dentro de src/scripts
    .pipe(uglify())                              // minifica JS
    .pipe(gulp.dest('./build/scripts'));         // salva os minificados em build/scripts
}

// ==============================
// 👀 Observa alterações automáticas
// ==============================
function watchFiles() {
  gulp.watch('./src/styles/**/*.scss', compilaSass); // observa mudanças nos SCSS
  gulp.watch('./src/scripts/**/*.js', scripts);       // observa mudanças nos JS
}

// ==============================
// 🚀 Tarefas principais do Gulp
// ==============================
exports.default = gulp.series(
  gulp.parallel(compilaSass, scripts), // executa as duas tarefas em paralelo
  watchFiles                           // depois inicia o watcher
);

// Exportações individuais (caso queira rodar separadamente)
exports.compilaSass = compilaSass;
exports.scripts = scripts;
exports.watch = watchFiles;
