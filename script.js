//Лабораторна робота №5, варіант 18
//Цифрове дерево пошуку слів

function createNode(){
    return {children: {}, isWord: false};
}

let root = createNode();

const words = [
    "театр", "темперамент", "тезис", "творчість", "текст",
    "конференція", "конфлікт", "концерт", "копати", "корінь",
    "жара", "жанр", "жест", "життя", "жури"
];

function addWord(word){
    let current = root;
    for(const letter of word.toLowerCase()){
        if(!current.children[letter]){
            current.children[letter] = createNode();
        }
        current = current.children[letter];
    }
    current.isWord = true;
}

function findWord(word){
    let current = root;
    for(const letter of word.toLowerCase()){
        if(!current.children[letter]) return false;
        current = current.children[letter];
    }
    return current.isWord;
}

function printTree(node, prefix){
    for(const letter of Object.keys(node.children).sort()){
        const child = node.children[letter];
        const word = prefix + letter;
        if(child.isWord) console.log(word);
        printTree(child, word);
    }
}

function showMenu(){
    console.log("\nЛабораторна робота №5 — цифрове дерево пошуку");
    console.log("1. Створити порожнє дерево");
    console.log("2. Додати слово в дерево");
    console.log("3. Знайти слово в дереві");
    console.log("4. Показати слова дерева");
    console.log("0. Вихід");
}

const readline = require("readline");
const input = readline.createInterface({input: process.stdin, output: process.stdout});

function ask(question){
    return new Promise(resolve => input.question(question, resolve));
}

async function main(){
    //Початкові слова варіанта додаються до дерева під час запуску.
    for(const word of words) addWord(word);
    console.log("Початкові слова варіанта 18 додано до дерева.");

    while(true){
        showMenu();
        const choice = (await ask("Ваш вибір: ")).trim();

        if(choice === "1"){
            root = createNode();
            console.log("Створено порожнє дерево.");
        } else if(choice === "2"){
            const word = (await ask("Введіть слово: ")).trim();
            if(word.length === 0) console.log("Слово не може бути порожнім.");
            else {
                addWord(word);
                console.log("Слово додано.");
            }
        } else if(choice === "3"){
            const word = (await ask("Введіть слово для пошуку: ")).trim();
            console.log(findWord(word) ? "Слово знайдено." : "Слова немає в дереві.");
        } else if(choice === "4"){
            console.log("Слова в дереві:");
            printTree(root, "");
        } else if(choice === "0"){
            input.close();
            return;
        } else {
            console.log("Оберіть пункт меню від 0 до 4.");
        }
    }
}

main();
