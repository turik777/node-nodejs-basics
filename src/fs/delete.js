import { rm } from 'node:fs/promises';

const dirname = import.meta.dirname;

const remove = async () => {
  try {
    await rm(`${dirname}/files/fileToRemove.txt`);
  } catch {
    throw new Error('FS operation failed');
  }
  console.log('File deleted successfully!');
};

await remove();
