const BELL = "../sound/bell.mp3";
const BUZZER = "../sound/incorrect.mp3";

var bellAudio = new Audio(BELL);
var buzzerAudio = new Audio(BUZZER);

bellAudio.preload = 'auto';
buzzerAudio.preload = 'auto';

let QUEST = getAll();

let text = document.querySelector("#text");
let img = document.querySelector("#gameImg");
let btnCon = document.querySelector("#btnCon");

let index = 0;

function checkAnswer(numb) {
    let select = QUEST[index];
    if (select.opt[numb] == select.answer) {
        index++;
        // reset if at end
        if (index >= QUEST.length) {
            index = 0;
        }

        setQuest();
        bellAudio.currentTime = 0;
        bellAudio.play();

    }
    else {
        buzzerAudio.currentTime = 0;
        buzzerAudio.play();
    }
}

function setQuest() {
    let select = QUEST[index];
    select.opt.sort(() => Math.random() - 0.5);

    text.textContent = select.text;
    img.src = `../img/pheonics/${select.img}.png`;

    btnCon.replaceChildren();

    select.opt.forEach((str, index) => {
        let btn = document.createElement('button');
        btn.textContent = str;
        btnCon.appendChild(btn);

        btn.addEventListener('click', () => {
            checkAnswer(index);
        });
    });
}

setQuest();

img.addEventListener('click', () => {
    let select = QUEST[index];
    speakText(select.img);
});

window.onload = function () {

    let listCon = document.querySelector('#listCon');
    checkList = Array.from({ length: LIST.length }, () => false);

    let random = document.querySelector('#random');
    if(random.checked){
        QUEST = QUEST.sort(()=> Math.random() - 0.5);
    }

    LIST.forEach((obj, index) => {

        let tr = document.createElement('tr');
        let td_label = document.createElement('td');
        let td_input = document.createElement('td');

        let input = document.createElement('input');
        td_input.appendChild(input);


        td_label.textContent = TYPES[index]
        input.type = "checkbox";
        tr.appendChild(td_label);
        tr.appendChild(td_input);
        listCon.appendChild(tr);

        input.addEventListener('click', () => {
            checkList[index] = input.checked ? true : false;
        });
    });

    startBtn.addEventListener('click', () => {
        console.log(checkList);
        QUEST = getSelect(checkList);
        if(QUEST.length == 0){
            QUEST = getAll();
        }
        if(random.checked){
            QUEST = QUEST.sort(()=> Math.random() - 0.5);
        }
        index = 0;
        setQuest();
    });
}
