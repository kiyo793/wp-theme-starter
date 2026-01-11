import path from 'path';
import { fileURLToPath } from 'url';

import fg from 'fast-glob';
import fs from 'fs-extra';
import { defineConfig, loadEnv } from 'vite';
import sassGlobImports from 'vite-plugin-sass-glob-import';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig(({ mode, command }) => {
  const env = loadEnv(mode, process.cwd(), '');

  const TRIGGER_SCSS_PATH = path.resolve(
    __dirname,
    'src/assets/sass/_trigger.scss',
  );

  return {
    base: './',
    plugins: [
      sassGlobImports(),

      // -----------------------------------------------------------
      // プラグイン 1: ディレクトリの監視
      // 役割: 新規ファイル追加をVite(Rollup)に検知させる
      // -----------------------------------------------------------
      {
        name: 'watch-src-directories',
        buildStart() {
          const dirs = fg.sync('src/**/', { onlyDirectories: true });
          dirs.push('src');
          for (const dir of dirs) {
            this.addWatchFile(path.resolve(__dirname, dir));
          }
        },
      },

      // -----------------------------------------------------------
      // プラグイン 2: SCSS Glob Import対策
      // 役割: SCSSファイルの増減時にトリガーファイルを更新してリビルドを強制する
      // -----------------------------------------------------------
      {
        name: 'scss-glob-fix',
        enforce: 'pre',
        buildStart() {
          if (!fs.existsSync(TRIGGER_SCSS_PATH)) {
            try {
              fs.ensureFileSync(TRIGGER_SCSS_PATH);
              fs.writeFileSync(
                TRIGGER_SCSS_PATH,
                '// [Vite] Auto-generated trigger file for rebuilding.',
              );
            } catch (err) {
              console.error('[SCSS Fix] Error creating _trigger.scss:', err);
            }
          }
        },
        watchChange(id, change) {
          const event = change.event || change;

          if (
            id.endsWith('.scss') &&
            !id.includes('_trigger.scss') &&
            (event === 'create' || event === 'delete')
          ) {
            setTimeout(() => {
              if (fs.existsSync(TRIGGER_SCSS_PATH)) {
                try {
                  const timestamp = Date.now();
                  const content = `// [Vite] Auto-generated trigger file for rebuilding.\n// Last updated: ${timestamp}`;

                  fs.writeFileSync(TRIGGER_SCSS_PATH, content);
                } catch (err) {
                  console.error('[SCSS Fix] Error updating trigger file:', err);
                }
              }
            }, 500);
          }
        },
      },

      // -----------------------------------------------------------
      // プラグイン 3: テーマデプロイ
      // -----------------------------------------------------------
      {
        name: 'deploy-theme',
        enforce: 'post',
        writeBundle() {
          if (fs.existsSync('src/css')) {
            fs.copySync('src/css', 'dist/css');
          }

          if (fs.existsSync('src/img')) {
            fs.copySync('src/img', 'dist/img');
          }

          if (fs.existsSync('src/assets/img')) {
            fs.copySync('src/assets/img', 'dist/assets/img');
          }

          const phpFiles = fg.sync('src/**/*.php');
          for (const file of phpFiles) {
            const destPath = path.join('dist', path.relative('src', file));
            fs.copySync(file, destPath);
          }

          const rootFiles = [
            'src/style.css',
            'src/screenshot.png',
            'src/apple-touch-icon.png',
            'src/favicon.ico',
            'src/favicon.svg',
            'src/ogp.png',
          ];
          for (const file of rootFiles) {
            if (fs.existsSync(file)) {
              fs.copySync(file, path.join('dist', path.basename(file)));
            }
          }

          if (env.THEME_PATH) {
            try {
              fs.emptyDirSync(env.THEME_PATH);
              fs.copySync('dist', env.THEME_PATH);
            } catch (error) {
              console.error('\nDeployment failed:', error);
            }
          }
        },
      },
    ],
    css: {
      devSourcemap: true,
      preprocessorOptions: {
        scss: {
          api: 'modern-compiler',
          loadPaths: [path.resolve(__dirname, 'src/assets/sass')],
          quietDeps: true,
        },
      },
    },
    build: {
      outDir: 'dist',
      emptyOutDir: true,
      minify: mode === 'development' ? false : 'esbuild',
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'src/assets/js/main.js'),
          style: path.resolve(__dirname, 'src/assets/sass/style.scss'),
        },
        output: {
          entryFileNames: 'assets/js/[name].js',
          chunkFileNames: 'assets/js/[name].js',
          assetFileNames: (assetInfo) => {
            if (assetInfo.name && assetInfo.name.endsWith('.css')) {
              return 'assets/css/[name][extname]';
            }
            return 'assets/img/[name][extname]';
          },
        },
      },
    },
  };
});
