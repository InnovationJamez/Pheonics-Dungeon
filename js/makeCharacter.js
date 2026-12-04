const upgradeCon = document.querySelector("#upgradeCon");
const pointText = document.querySelector("#pointText");

const statOut = document.querySelector("#statOut");

const healthText = document.querySelector("#healthText");

const char = new Character("Char", 0, 0, 0, 0, 0);

const nameInput = document.querySelector("#nameInput");
const nameOutput = document.querySelector("#nameOutput");

const imgPickCon = document.querySelector("#imgPickCon");
const imgOutput = document.querySelector("#imgOutput");

const CHAR_IMG = [
    "bianca",
    "DQIV_Hero_Male",
    "Hero_DQVIII_2_Artwork",
    "hero_female",
    "hero",
    "hero1",
    "nera",
    "other",
    "patty",
    "Prince_of_Midenhall",
    "son"
];


const makeInput = (stat, labelString) => {
    // inputs
    const div = document.createElement('div');
    const label = document.createElement('h2');
    const output = document.createElement('p');
    const up = document.createElement('button');
    const down = document.createElement('button');

    // output side of screen
    const outDiv = document.createElement('div');
    const h2 = document.createElement('h2');
    const p = document.createElement('p');

    up.textContent = "+";
    down.textContent = "-";
    output.textContent = stat;
    label.textContent = labelString;

    h2.textContent = labelString;
    p.textContent = stat;

    outDiv.appendChild(h2);
    outDiv.appendChild(p);
    statOut.appendChild(outDiv);

    div.appendChild(label);
    div.append(output);
    div.appendChild(down);
    div.appendChild(up);

    upgradeCon.appendChild(div);

    up.addEventListener('click', () => {
        if (char.points <= 0) {
            return;
        }
        stat++;
        p.textContent = stat;
        output.textContent = stat;
        char.points--;
        pointText.textContent = char.points;
    });

    down.addEventListener('click', () => {
        if (stat <= 0) {
            return;
        }
        stat--;
        p.textContent = stat;
        output.textContent = stat;
        char.points++;
        pointText.textContent = char.points;
    });

}

const makeInputs = () => {
    // for (let index = 0; index < statList.length; index++) {
    //     let stat = statList[index];
    //     let labelString = labels[index];
    //     makeInput(stat, labelString);
    // }

    makeInput(char.dex, "Dex");
}

makeInputs();

nameInput.addEventListener('change', () => {
    nameOutput.textContent = nameInput.value;
});

CHAR_IMG.forEach((path, i) => {
    const div = document.createElement('div');

    const label = document.createElement('label');
    const input = document.createElement('input');
    const img = document.createElement('img');

    label.className = "avatar";
    label.htmlFor = `pic${i}`;

    input.type = "radio";
    input.id = `pic${i}`;
    input.name = "charPick";
    input.className = "charInput";

    img.src = `../img/hero/${path}.png`;

    label.appendChild(img);
    div.appendChild(input);
    div.appendChild(label);
    imgPickCon.appendChild(div);

    label.addEventListener('click', () => {
        imgOutput.src = `../img/hero/${path}.png`;
    });
});

const buildTable = (data, container, action) => {
    if (!data || data.length == 0) return;

    const table = document.createElement("table");

    const thead = document.createElement('thead');
    const headerRow = document.createElement('tr');

    Object.keys(data[0]).forEach(key => {
        const th = document.createElement('th');
        th.textContent = key.toUpperCase();
        headerRow.appendChild(th);
    });

    thead.appendChild(headerRow);
    table.appendChild(thead);

    const tBody = document.createElement('tbody');

    data.forEach(item => {
        const row = document.createElement("tr");
        Object.values(item).forEach(val => {
            const td = document.createElement("td");
            td.textContent = val;
            row.appendChild(td);
        });

        // make button to add to row
        let btn = document.createElement('button');
        btn.textContent = "Action";
        btn.type = "button";
        btn.onclick = () => { action(item) };
        row.appendChild(btn);

        tBody.appendChild(row);
    });

    table.appendChild(tBody);
    container.appendChild(table);
}