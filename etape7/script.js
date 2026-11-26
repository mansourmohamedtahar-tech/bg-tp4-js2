"use strict";
let lignes = 0;
let total_points = 0;

const persons = [
    {Nom:"nom1", Prenom:"prenom1", Points:5},
    {Nom:"nom2", Prenom:"prenom2", Points:10},
    {Nom:"nom3", Prenom:"prenom3", Points:15}
];

init();

function init(){
    for (const a of persons) {
        doInsert(a.Nom, a.Prenom, a.Points);
    }
}

function doInsert(Nom, Prenom, Points){
    total_points = total_points + Points;
    lignes++;
    const num = lignes;
    doInsertRowTable(num, Nom, Prenom, Points);
    update_summary();
}

function update_summary(){
    const element_lignes = document.getElementById("p1");
    const element_points = document.getElementById("p3");
    element_lignes.innerText = lignes + " ligne(s)";
    element_points.innerText = "Totale point(s)= " + total_points;
}

function doNewData(){
    const elt_nom    = document.getElementById("form_nom");
    const elt_prenom = document.getElementById("form_prenom");
    const elt_points = document.getElementById("form_points");

    const Nom    = elt_nom.value.trim();
    const Prenom = elt_prenom.value.trim();
    const Points = parseInt(elt_points.value);

    if (Nom === "" || Prenom === "" || Number.isNaN(Points)) {
        alert("Formulaire incomplet !");
        return;
    }

    doInsert(Nom, Prenom, Points);

    // ✅ correction : on pousse les vraies valeurs
    persons.push({Nom: Nom, Prenom: Prenom, Points: Points});

    elt_nom.value    = "";
    elt_prenom.value = "";
    elt_points.value = "";
}

/* ============================================================
   SUPPRESSION — corrigée ("inbut" → "input")
   ============================================================ */
function deleteRow(){
    if (lignes === 0) {
        alert("Aucune ligne à supprimer !");
        return;
    }

    const table = document.getElementById("table");
    const rows  = table.querySelectorAll("tr.row");

    // compter les cases réellement cochées
    let nbCochees = 0;
    for (const row of rows) {
        const checkBox = row.querySelector(".col_chkbox input");
        if (checkBox && checkBox.checked) nbCochees++;
    }

    if (nbCochees === 0) {
        alert("Sélectionnez au moins une ligne !");
        return;
    }

    if (!confirm("Vous voulez supprimer les lignes sélectionnées ?")) {
        return;
    }

    // parcours en arrière pour supprimer proprement
    for (let i = rows.length - 1; i >= 0; i--) {
        const row = rows[i];
        const checkBox = row.querySelector(".col_chkbox input");
        if (checkBox && checkBox.checked) {
            const points = parseInt(row.cells[3].innerText);
            total_points -= points;
            lignes--;
            row.remove();
            persons.splice(i, 1);
        }
    }

    // renumérote et resynchronise tout
    redessinerTable();
    alert("Suppression réussie");
}

/* ============================================================
   INSERTION D'UNE LIGNE (inchangé + name sur la checkbox)
   ============================================================ */
function doInsertRowTable(num, Nom, Prenom, Points) {
    const table = document.getElementById("table");

    const row = document.createElement("tr");
    row.setAttribute("class", "row");

    const col1 = document.createElement("td");
    const col2 = document.createElement("td");
    const col3 = document.createElement("td");
    const col4 = document.createElement("td");
    const col5 = document.createElement("td");

    col1.innerText = num;
    col2.innerText = Nom;
    col3.innerText = Prenom;
    col4.innerText = Points;

    const checkBox = document.createElement("input");
    checkBox.setAttribute("type", "checkbox");
    checkBox.setAttribute("name", "chk_ligne");
    col5.append(checkBox);

    col1.setAttribute("class", "col_number");
    col2.setAttribute("class", "col_text");
    col3.setAttribute("class", "col_text");
    col4.setAttribute("class", "col_number");
    col5.setAttribute("class", "col_chkbox");

    row.append(col1, col2, col3, col4, col5);
    table.append(row);
}

/* ============================================================
   FONCTIONNALITÉ 1 : Tout sélectionner / désélectionner
   ============================================================ */
function toggleAll(masterCheckbox) {
    const table = document.getElementById("table");
    const rows  = table.querySelectorAll("tr.row");
    for (const row of rows) {
        if (row.classList.contains("hidden")) continue;
        const cb = row.querySelector(".col_chkbox input");
        if (cb) cb.checked = masterCheckbox.checked;
    }
}

/* ============================================================
   FONCTIONNALITÉ 2 : Tri par colonne
   ============================================================ */
let sortState = { colonne: null, ordre: "asc" };

function trierTable(colonne, th) {
    if (sortState.colonne === colonne) {
        sortState.ordre = sortState.ordre === "asc" ? "desc" : "asc";
    } else {
        sortState.colonne = colonne;
        sortState.ordre = "asc";
    }

    document.querySelectorAll("th.sortable").forEach(h => {
        h.classList.remove("asc", "desc");
    });
    th.classList.add(sortState.ordre);

    persons.sort((a, b) => {
        let va, vb;
        if (colonne === "points") {
            va = a.Points; vb = b.Points;
        } else if (colonne === "nom") {
            va = a.Nom.toLowerCase(); vb = b.Nom.toLowerCase();
        } else {
            va = a.Prenom.toLowerCase(); vb = b.Prenom.toLowerCase();
        }
        if (va < vb) return sortState.ordre === "asc" ? -1 : 1;
        if (va > vb) return sortState.ordre === "asc" ?  1 : -1;
        return 0;
    });

    redessinerTable();
}

function redessinerTable() {
    const table = document.getElementById("table");
    table.querySelectorAll("tr.row").forEach(r => r.remove());

    lignes = 0;
    total_points = 0;
    for (const p of persons) {
        lignes++;
        total_points += p.Points;
        doInsertRowTable(lignes, p.Nom, p.Prenom, p.Points);
    }
    update_summary();
    filtrerLignes();
}

/* ============================================================
   FONCTIONNALITÉ 3 : Recherche / filtre en direct
   ============================================================ */
function filtrerLignes() {
    const champ = document.getElementById("form_search");
    if (!champ) return;
    const recherche = champ.value.toLowerCase().trim();

    const table = document.getElementById("table");
    const rows  = table.querySelectorAll("tr.row");

    for (const row of rows) {
        const nom    = row.cells[1].innerText.toLowerCase();
        const prenom = row.cells[2].innerText.toLowerCase();
        const match  = nom.includes(recherche) || prenom.includes(recherche);
        row.classList.toggle("hidden", !match);
    }
}

/* ============================================================
   Console
   ============================================================ */
function ConsoleTableau(){
    console.log(persons);
}