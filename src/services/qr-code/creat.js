import prompt from "prompt"
import promptQRcode from "../../prompts/prompt-QRcode.js"
import handle from "./handle.js"

async function creatQRcode() {
    prompt.get(promptQRcode, handle);

    prompt.start();
}

export default creatQRcode