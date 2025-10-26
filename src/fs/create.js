import { writeFile } from 'node:fs/promises';

const dirname = import.meta.dirname;

const create = async () => {
  try {
    await writeFile(`${dirname}/files/fresh.txt`, 'I am fresh and young', { flag: 'wx' });
  } catch {
    throw new Error('FS operation failed');
  }
  console.log('File created successfully!');
};

await create();
