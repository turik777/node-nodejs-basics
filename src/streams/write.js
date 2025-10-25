import { createWriteStream } from 'node:fs';

const dirname = import.meta.dirname;

const write = async () => {
  const stream = createWriteStream(`${dirname}/files/fileToWrite.txt`);
  process.stdin.on("data", (chunk) => stream.write(chunk));
};

await write();
