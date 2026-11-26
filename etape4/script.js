const btn = document.getElementById('btn');


const persons = [
    { nom: "nom-1", prenom: "prenom-1", points: 5 },
    { nom: "nom-2", prenom: "prenom-2", points: 10 },
    { nom: "nom-3", prenom: "prenom-3", points: 15 }
];


function init() {
    for (const person of persons) {
        doInsert(person.nom, person.prenom, person.points);
    }
}

let lignes = 0;
let total_points = 0;

function doInsert(nom, prenom, points) {
    lignes++;
    total_points += points;
    doInsertRowTable(lignes, nom, prenom, points);
    update_summary();
}

function doInsertRowTable(num, nom, prenom, points) {

    const table = document.getElementById("table");

    const row = table.insertRow(-1);

    const col1 = row.insertCell(0);
    const col2 = row.insertCell(1);
    const col3 = row.insertCell(2);
    const col4 = row.insertCell(3);
    const col5 = row.insertCell(4);

    col1.className = "col_number";
    col2.className = "col_text";
    col3.className = "col_text";
    col4.className = "col_number";
    col5.className = "col_chkbox";

    col1.textContent = num;
    col2.textContent = nom;
    col3.textContent = prenom;
    col4.textContent = points;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    col5.appendChild(checkbox);
}

const btnConsole = document.getElementById("btn_console");

btnConsole.addEventListener("click", function() {
    consoleTableau();
});

function consoleTableau() {
    console.log(persons);
}

function update_summary() {

    const element_lignes = document.getElementById("p1");
    const element_points = document.getElementById("p3");

    element_lignes.innerText = lignes + " ligne(s)";
    element_points.innerText = "Totale point(s)= " + total_points;
}

init()
