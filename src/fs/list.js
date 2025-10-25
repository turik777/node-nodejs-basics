import { readdir } from 'node:fs/promises';

const dirname = import.meta.dirname;

const list = async () => {
  try {
    const files = await readdir(`${dirname}/files`);
    console.log(files);
  } catch {
    throw new Error('FS operation failed');
  }
  console.log('Filenames printed successfully!');
};

await list();
