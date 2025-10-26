import { rename as renameFile, stat } from 'node:fs/promises';

const dirname = import.meta.dirname;

const rename = async () => {
  try {
    await stat(`${dirname}/files/properFilename.md`);
    const error = new Error;
    error.code = 'EEXIST';
    throw error;
  } catch (error) {
    if (error.code === 'ENOENT') {
      try {
          await renameFile(`${dirname}/files/wrongFilename.txt`, `${dirname}/files/properFilename.md`);
        } catch {
          throw new Error('FS operation failed');
        }
    } else if (error.code === 'EEXIST') {
      throw new Error('FS operation failed');
    }
  }
  console.log('File renamed successfully!');
};

await rename();
