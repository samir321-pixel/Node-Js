const val=require('validator')
const chalk=require('chalk');
console.log(chalk.blue("Hello"))
console.log(chalk.blueBright("Hello"))
console.log(chalk.bold("Hello"))
console.log(chalk.green("Hello"))
console.log(chalk.greenBright("Hello"))
console.log(chalk.gray("Hello"))
console.log(chalk.cyanBright("Hello"))
console.log(chalk.cyanBright.dim("Hello"))
console.log(chalk.cyanBright.underline.inverse("Hello"))
console.log(chalk.cyanBright.underline("Hello"))

console.log(chalk.cyanBright.underline("Samir"))

const res=val.isEmail("samir@gmail.com");

console.log(chalk.red(res))


console.log(res ? chalk.green.inverse(res): chalk.red.inverse(res))