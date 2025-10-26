import { createReadStream } from 'node:fs';
import { createHash } from 'node:crypto';

const dirname = import.meta.dirname;

const calculateHash = async () => {
  const stream = createReadStream(`${dirname}/files/fileToCalculateHashFor.txt`);
  const hash = createHash('sha256');
  stream.pipe(hash);
  hash.on('finish', () => console.log(hash.digest('hex')));
};

await calculateHash();
