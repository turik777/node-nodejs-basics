import { createReadStream, createWriteStream } from 'node:fs';
import { createGunzip } from 'node:zlib';

const dirname = import.meta.dirname;

const decompress = async () => {
  const readStream = createReadStream(`${dirname}/files/archive.gz`);
  const writeStream = createWriteStream(`${dirname}/files/fileToCompress.txt`);
  readStream.pipe(createGunzip()).pipe(writeStream);
  console.log('File decompressed successfully!');
};

await decompress();
