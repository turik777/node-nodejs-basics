import { cpus } from 'node:os';
import { Worker } from 'node:worker_threads';

const dirname = import.meta.dirname;

const performCalculations = async () => {
  console.log(
    await Promise.all(
      [...Array(cpus().length)].map((_, index) =>
        {
          return new Promise((resolve) =>
            new Worker(`${dirname}/worker.js`, { workerData: 10 + index })
             .on("message", (data) => resolve(data))
          );
        }
      )
    )
  );
};



await performCalculations();
