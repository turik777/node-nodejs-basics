import { cp } from 'node:fs/promises';

const dirname = import.meta.dirname;

const copy = async () => {
  try {
    await cp(`${dirname}/files`, `${dirname}/files-copy`, {
      recursive: true,
      force: false,
      errorOnExist: true
    });
  } catch {
    throw new Error('FS operation failed');
  }
  console.log('Folder copied successfully!');
};

await copy();
