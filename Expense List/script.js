let btn = document.querySelector("button")
let form = document.querySelector("form")
let list = []
let container = document.querySelector(".container")

function createExpense(){
    let name = document.querySelector("#name").value
    let amount = document.querySelector("#amount").value
    let date = document.querySelector("#date").value

    let expense = {
        name,
        amount,
        date,
        id: Date.now()
    }
    list.push(expense)
}

btn.addEventListener("click",e=>{
    e.preventDefault()
    let name = document.querySelector("#name").value
    let amount = document.querySelector("#amount").value
    let date = document.querySelector("#date").value
    // if(name && amount && date){
    createExpense()
    display()
    // form.reset()
    // }
})

function display(){
    container.innerHTML = ""
    list.map(el=>{
        let div = document.createElement("div")
        div.innerHTML = `Expense name: ${el.name} Expense Amount: ${el.amount} Expense Date: ${el.date} <button onClick="deleteTask(${el.id})"> DELETE </button>`

        container.appendChild(div)
    })
}


function deleteTask(id){
    list = list.filter((el)=>{
        if(el.id != id){
            return el
        }
    })
    display()
}








  