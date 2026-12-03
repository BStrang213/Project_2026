import { readFile, writeFile } from "fs/promises";

const fileName = "questions.txt";

async function readQuestions() {
    const str = await readFile(fileName, "utf8");
    return JSON.parse(str);
}

async function writeQuestions(data) {
    await writeFile(fileName, JSON.stringify(data));
}

export async function getQuestions(request, response) {
    const data = await readQuestions();
}