import { fork } from "node:child_process";

const dirname = import.meta.dirname;

const spawnChildProcess = async (args) => {
  fork(`${dirname}/files/script.js`, args);
};

spawnChildProcess(['someArgument1', 'someArgument2', '...']);
