"use strict";
let lignes=0;//slide 37
let total_points=0;
//declarer tableau d'objet slide 40
const persons =[
{Nom:"nom1",Prenom:"prenom1",Points:5},
{Nom:"nom2",Prenom:"prenom2",Points:10},
{Nom:"nom3",Prenom:"prenom3",Points:15}
];

init();
//fonction sans parametre slide 46
function init(){
    //boucle for slide 44
    for (const a of persons) {
        //
        doInsert(a.Nom,a.Prenom ,a.Points);   
    }
}
//fonction avec parametre slide 46
function doInsert(Nom,Prenom,Points){
    //slide 41
    total_points=total_points+Points;
    lignes++;
    const num=lignes;
    //slide 45
    doInsertRowTable(num,Nom,Prenom,Points);
    update_summary();
}
//slide 46
function update_summary(){
    //retrouve les element par identifiant (slide 61)
    const element_lignes=document.getElementById("p1");
    const element_points=document.getElementById("p3");
    //utilise innertext pour afficher le nombre des lignes et point slide 91
    element_lignes.innerText=lignes+ "ligne(s)";
    element_points.innerText="Totale point(s)= " + total_points;
    
}
//slide 46
function doNewData(){
    //retrouve les element par identifiant (slide 61)
    const elt_nom=document.getElementById("form_nom");
    const elt_prenom=document.getElementById("form_prenom");
    const elt_points=document.getElementById("form_points");
    //les attributs slide 93
    const Nom=elt_nom.value;
    const Prenom=elt_prenom.value;
    const Points=parseInt(elt_points.value);
    //
    if(Nom===""||Prenom==""||Number.isNaN(Points)){
        alert("Formulaire incomplet !");
    }else{
    //appeler la fonction
    doInsert(Nom,Prenom,Points);
    
    //slide 38
persons.push({Nom: Nom, Prenom: Prenom, Points: Points});
    //les attributs slide 93
    elt_nom.value="";
    elt_prenom.value="";
    elt_points.value="";
    }
}
function deleteRow(){
    if (lignes === 0) {
        alert("Aucune ligne à supprimer !");
        return;
    }

    const table = document.getElementById("table");
    const rows = table.querySelectorAll("tr.row");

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

    alert("Suppression réussie");
    update_summary();
}

//declaration d'une fonction avec parametre (vu slide 46) 
function doInsertRowTable(num,Nom,Prenom,Points) {
    //retrouve les element par identifiant (slide 61)
    const table =document.getElementById("table");
    //cree un element de html et inserer DOM (slide 104)
    const row= document.createElement("tr"); 
    // les attribut slide 107
    row.setAttribute("class","row");
    //cree un element de html et inserer DOM (slide 104)
    const col1=document.createElement("td");
    const col2=document.createElement("td");
    const col3=document.createElement("td");
    const col4=document.createElement("td");
    const col5=document.createElement("td");
    // modification de contenu d'un element (slide 91) 
    col1.innerText= num;
    col2.innerText=Nom;
    col3.innerText=Prenom;
    col4.innerText=Points;
    //cree un element de html et inserer DOM (slide 104)
    const checkBox=document.createElement("input");
    // les attribut slide 107
    checkBox.setAttribute("type","checkBox");
    //rajouter un texte dans un contenu existe (slide 98)
    col5.append(checkBox);
    // les attribut slide 107
    col1.setAttribute("class","col_number");
    col2.setAttribute("class","col_text");
    col3.setAttribute("class","col_text");
    col4.setAttribute("class","col_number");
    col5.setAttribute("class","col_chkbox");
    //rajouter un texte dans un contenu existe (slide 98)
    row.append(col1,col2,col3,col4,col5);
    table.append(row);


    

}

// affichage tableau persons slide 33
function ConsoleTableau(){
    console.log(persons);
    
}

