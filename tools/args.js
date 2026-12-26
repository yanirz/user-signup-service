const program = require("commander");

program.option("-o, --out <folder>").parse(process.argv);
console.log(program.out);
