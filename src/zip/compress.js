import { createReadStream, createWriteStream } from 'node:fs';
import { createGzip } from 'node:zlib';

const dirname = import.meta.dirname;

const compress = async () => {
  const readStream = createReadStream(`${dirname}/files/fileToCompress.txt`);
  const writeStream = createWriteStream(`${dirname}/files/archive.gz`);
  readStream.pipe(createGzip()).pipe(writeStream);
  console.log('File compressed successfully!');
};

await compress();
