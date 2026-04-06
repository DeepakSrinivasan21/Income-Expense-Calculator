let data = JSON.parse(localStorage.getItem("data")) || [];
let editIndex = -1;

let textInput = document.getElementById("text");
let amountInput = document.getElementById("amount");
let dateInput = document.getElementById("date");

function addData() {
    let text = textInput.value;
    let amount = Number(amountInput.value);
    let date = dateInput.value;
    let type = document.querySelector("input[name='type']:checked").value;

    if(text === "" || amount === 0 || date === "") return;

    let item = {
        text: text, 
        amount: amount, 
        type: type, 
        date: date
    };

    if(editIndex === -1){
        data.push(item);
    }else{
        data[editIndex] = item;
        editIndex = -1;
    }

    saveData();
    showData();
    resetForm();
}

function showData(filter = "all") {
    let list = document.getElementById("list");
    list.innerHTML = "";

    data.forEach(function(item, index){

    if(filter !== "all" && item.type !== filter) return;

    let li = document.createElement("li");
    li.innerHTML = `
    <div>
        <strong>${item.text}</strong><br>
        ₹${item.amount} (${item.date})
    </div>
    <div>
     <button onclick="editData(${index})">🖍</button>
     <button onclick="deleteData(${index})">🗑</button>
    </div>
    `;

        list.appendChild(li);
    });

    updateSummary();
}

function editData(index) {
    let item = data[index];

    textInput.value = item.text;
    amountInput.value = item.amount;
    dateInput.value = item.date;

    document.querySelector(`input[name='type'][value='${item.type}']`).checked = true;

    editIndex = index;
}

function deleteData(index){
    data.splice(index, 1);
    saveData();
    showData();
}

function resetForm() {
    document.getElementById("text").value = "";
    document.getElementById("amount").value = "";
    document.getElementById("date").value = "";
    editIndex = -1;
}

function saveData(){
    localStorage.setItem("data", JSON.stringify(data));
}

function updateSummary(){
    let income = 0;
    let expense = 0;

    data.forEach(function(item){
        if(item.type === "income") income += item.amount;
        else expense += item.amount;
    });

    document.getElementById("income").innerText = income;
    document.getElementById("expense").innerText = expense;
    document.getElementById("balance").innerText = income - expense;
}

document.querySelectorAll("input[name='filter']").forEach(function(radio) {
    radio.addEventListener("change", function(event){
        showData(event.target.value);
    });
});

showData();
