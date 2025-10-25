import { readFile } from 'node:fs/promises';

const dirname = import.meta.dirname;

const read = async () => {
  try {
    const fileContent = await readFile(`${dirname}/files/fileToRead.txt`, {
      encoding: 'utf8'
    });
    console.log(fileContent);
  } catch {
    throw new Error('FS operation failed');
  }
  console.log('File content printed successfully!');
};

await read();
