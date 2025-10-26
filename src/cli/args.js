const parseArgs = () => {
  const args = process.argv.slice(2);
  const result = args
    .filter((arg) => arg.startsWith('--'))
    .map((arg, index) => `${arg.replace('--', '')} is ${args[index * 2 + 1]}`)
    .join(', ');
  console.log(result);
};

parseArgs();
