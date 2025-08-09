import chalk from 'chalk'


const promptQRcode = [
    {
        name: "link",
        description: chalk.yellow("Digite o link para gerar o QRcode"),
    },

    {
        name: "type",
        description: chalk.yellow("Escolha entre o tipo de", chalk.blue("(-1 Nomal ou (-2 Terminal")),
        pattern: /^[1-2]+$/,
        message: chalk.red.italic("Escolha apenas entre 1 e 2"),
        required: true,
    },

];

export default promptQRcode