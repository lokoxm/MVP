import fs from 'fs/promises';
import path from 'path';

const dataDir = path.resolve(process.cwd(), 'data');

function collectionPath(collection) {
  return path.join(dataDir, `${collection}.json`);
}

// Read a collection file and return parsed JSON (array/object)
export async function read(collection) {
  const file = collectionPath(collection);
  try {
    const raw = await fs.readFile(file, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    if (err.code === 'ENOENT') return null;
    throw err;
  }
}

// Atomic write: write to temp file then rename
export async function write(collection, data) {
  const file = collectionPath(collection);
  const tmp = `${file}.tmp`;
  const content = JSON.stringify(data, null, 2);
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(tmp, content, 'utf8');
  await fs.rename(tmp, file);
}
