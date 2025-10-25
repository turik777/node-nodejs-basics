import { createReadStream } from 'node:fs';

const dirname = import.meta.dirname;

const read = async () => {
  const stream = createReadStream(`${dirname}/files/fileToRead.txt`);
  stream.on('data', chunk => process.stdout.write(`${chunk}\n`));
};

await read();
