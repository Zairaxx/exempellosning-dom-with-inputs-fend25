const todoList = document.querySelector("#todoList");
const todoInput = document.querySelector("#todo");
const addTodoBtn = document.querySelector("#addTodo");
const addBtn = document.querySelector("#add")
const multiplyBtn = document.querySelector("#multiply")
const subtractBtn = document.querySelector("#subtract")
const answer = document.querySelector("#answer");
//Kalkylator
const inputTal1 = document.querySelector("#tal1")
const inputTal2 = document.querySelector("#tal2")
//
const uniqueNumberInput = document.querySelector("#unique-number");
addTodoBtn.addEventListener("click", () => {
    if(todoList.children.length < 5){

        let li = document.createElement("li");
        li.innerText = todoInput.value;

        //Delete-button
        let deleteBtn = document.createElement("button");
        deleteBtn.innerText = "X"
        li.append(deleteBtn);

        deleteBtn.addEventListener("click", () => {
            li.remove();
        })

        todoList.append(li);
    } else {
        alert("Too many todos! Finish some before adding new ones.")
    }
})

//Uppgift 2

const calculate = (operator) => {
    //Alternativ 1
    if(operator === "+"){
        answer.innerText = Number(inputTal1.value) + Number(inputTal2.value)
    } else if (operator === "*") {
         answer.innerText = Number(inputTal1.value) *  Number(inputTal2.value)
     } else {
         answer.innerText = Number(inputTal1.value) - Number(inputTal2.value)
    }
    //Alternativ 2
    // answer.innerText = eval(`${Number(inputTal1.value)}${operator}${inputTal2.value}`)
}

addBtn.addEventListener("click",() => {calculate("+")})

multiplyBtn.addEventListener("click",() => {calculate("*")})

subtractBtn.addEventListener("click",() => {calculate("-")}) 

//Uppgift 3

uniqueNumberInput.addEventListener("change", () => {
    let value = uniqueNumberInput.value; 

    if(value < 0 || value > 10){
        alert("Invalid value. Please enter a value between 0-10")
        uniqueNumberInput.value = 0;
        uniqueNumberInput.style.color = "black";
    }
    else if(value < 4 ){
    uniqueNumberInput.style.color = "red";}
    else if (value <= 7 ){
        uniqueNumberInput.style.color = "orange";
    } else if (value > 7){
        uniqueNumberInput.style.color = "green";
    }
})