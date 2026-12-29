// Where things are, and small helpers for reading and writing files.
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = fileURLToPath(new URL('../../', import.meta.url));
export const source = join(root, 'src');
export const publicFolder = join(root, 'public');
export const output = join(root, 'dist');

export const read = (path) => readFileSync(path, 'utf8');

/** Every file below a folder, as paths from that folder with "/" between. */
export const filesIn = (folder) =>
  readdirSync(folder, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => relative(folder, join(entry.parentPath, entry.name)).split(sep).join('/'))
    .sort();

// dist/ is not emptied before a build. Files that did not change are left alone, and what no longer belongs
// there is removed at the end. A page that is open in the browser keeps working, and OneDrive has less to do.
const written = new Set();

/** Writes a file into dist, and makes the folders for it. */
export function writeOutput(path, content) {
  const file = join(output, path);
  const data = Buffer.from(content);
  written.add(path.replace(/^\//, ''));
  if (existsSync(file) && readFileSync(file).equals(data)) return;
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, data);
}

/** Removes the files in dist that this build did not write. */
export function removeOldOutput() {
  for (const path of filesIn(output)) if (!written.has(path)) rmSync(join(output, path));
}
