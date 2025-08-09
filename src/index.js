import prompt from 'prompt';

import mainPrompt from './prompts/prompt-main.js';
import creatQRcode from './services/qr-code/creat.js';
import creatPassword from './services/password/creat.js';
async function main() {
    prompt.get(mainPrompt, async (err, choose) => {
        if(err) console.log(err)
        if(choose.select == 1) await creatQRcode();
        if(choose.select == 2) await creatPassword();
    });
    prompt.start();
}

main();