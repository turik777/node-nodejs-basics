import { Transform } from 'node:stream';

const reverse = new Transform({
  transform(chunk, _, callback) {
    callback(null, `${chunk.toString().trimEnd().split('').reverse().join('')}\n`);
  }
});

const transform = async () => {
  process.stdin.pipe(reverse).pipe(process.stdout);
};

await transform();
