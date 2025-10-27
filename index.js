const form = document.getElementById("studentForm");
const nameInput = document.getElementById("name");
const educationInput = document.getElementById("education");
const placeInput = document.getElementById("place");
const tableBody = document.querySelector("#studentTable tbody");
const addBtn = document.getElementById("addBtn");
const editBtn = document.getElementById("editBtn");

let editRow = null;

form.addEventListener("submit", function(e){
    e.preventDefault();

    const name = nameInput.value.trim();
    const education = educationInput.value.trim();
    const place = placeInput.value.trim();

    if(!name || !education || !place) return;

    const newRow = tableBody.insertRow();
    newRow.insertCell(0).textContent = name;
    newRow.insertCell(1).textContent = education;
    newRow.insertCell(2).textContent = place;


    newRow.addEventListener("click", function(){
        if(editRow) editRow.classList.remove("selected");
        editRow = this;
        editRow.classList.add("selected");

        nameInput.value = editRow.cells[0].textContent;
        educationInput.value = editRow.cells[1].textContent;
        placeInput.value = editRow.cells[2].textContent;

        addBtn.classList.add("hidden");
        editBtn.classList.remove("hidden");
    });

    form.reset();
});


editBtn.addEventListener("click", function(){
    if(editRow){
        editRow.cells[0].textContent = nameInput.value.trim();
        editRow.cells[1].textContent = educationInput.value.trim();
        editRow.cells[2].textContent = placeInput.value.trim();
        editRow.classList.remove("selected");
        editRow = null;
    }

    addBtn.classList.remove("hidden");
    editBtn.classList.add("hidden");
    form.reset();
});
