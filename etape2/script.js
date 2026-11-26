const btn = document.getElementById('btn');

btn.addEventListener("click",function() {
    doInsertRowTable(99, "nom", "prenom", 10);
})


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