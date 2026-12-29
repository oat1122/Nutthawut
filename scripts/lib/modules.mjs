import { join, posix } from 'node:path';
import { read, source } from './files.mjs';

/**
 * The modules that `entries` need, and the modules that those need. Without this list the browser would find
 * out about each one only after it has read the one before.
 */
export function modulesFor(entries) {
  const found = new Set();
  const visit = (file) => {
    if (found.has(file)) return;
    found.add(file);
    for (const [, path] of read(join(source, 'js', file)).matchAll(
      /^(?:import|export) (?:[^'"]*? from )?'(\..+?)';$/gms,
    )) {
      visit(posix.join(posix.dirname(file), path));
    }
  };
  entries.forEach(visit);
  return [...found];
}
