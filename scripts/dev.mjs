import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const viteBin = path.join(rootDir, 'node_modules', 'vite', 'bin', 'vite.js');

const hasHashInPath = rootDir.includes('#');

if (!hasHashInPath) {
  // Normal Vite dev server with HMR when folder name has no "#"
  const dev = spawn(process.execPath, [viteBin, '--port', '5173'], {
    cwd: rootDir,
    stdio: 'inherit',
  });
  dev.on('exit', (code) => process.exit(code ?? 0));
} else {
  // Workaround for Vite dev-server "#" folder bug: watch-build + preview on port 5173
  console.log('Detected "#" in project folder path — running watch-build + server on http://localhost:5173');

  const initialBuild = spawn(process.execPath, [viteBin, 'build'], {
    cwd: rootDir,
    stdio: 'inherit',
  });

  initialBuild.on('exit', (code) => {
    if (code !== 0) {
      process.exit(code ?? 1);
    }

    const watcher = spawn(process.execPath, [viteBin, 'build', '--watch'], {
      cwd: rootDir,
      stdio: 'inherit',
    });

    const preview = spawn(process.execPath, [viteBin, 'preview', '--port', '5173', '--host'], {
      cwd: rootDir,
      stdio: 'inherit',
    });

    const cleanup = () => {
      watcher.kill();
      preview.kill();
      process.exit(0);
    };

    process.on('SIGINT', cleanup);
    process.on('SIGTERM', cleanup);
  });
}
