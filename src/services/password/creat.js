import handle from "./handle.js";
import chalk from "chalk";

async function creatPassword(){
    console.log(chalk.green("password"));
    const pass = await handle();
    console.log(pass);
}
export default creatPassword;