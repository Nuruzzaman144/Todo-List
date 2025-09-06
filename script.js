

const inputBox = document.querySelector("#inputbtn");
const addBtn = document.querySelector("#addBtn");
const todoList = document.querySelector("#todoList");


let editTodo = null;




const addTodo = () => {
    const inputText = inputBox.value.trim();
    if (inputText.length <= 0) {
        alert("You must have to write something");
        return false;
    }

    // li and p tag

    //edit button value check
    if (addBtn.value === "Edit") {
    let oldValue = editTodo.target.previousElementSibling.innerHTML; // পুরনো value
    editTodo.target.previousElementSibling.innerHTML = inputText;    // UI তে নতুন দেখানো
    editLocalStorage(oldValue, inputText); // localStorage এ আপডেট
    addBtn.value = "Add";
    inputBox.value = "";
}else {



        const li = document.createElement("li");
        const p = document.createElement("p");
        p.innerHTML = inputText;
        li.appendChild(p);


        //edit button
        const editBtn = document.createElement("button");
        editBtn.classList.add("btn", "editBtn");
        editBtn.innerText = "Edit";
        li.appendChild(editBtn);

        //delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.classList.add("btn", "delBtn");

        deleteBtn.innerText = "Remove";
        li.appendChild(deleteBtn);

        todoList.appendChild(li);
        inputBox.value = "";

        saveLocalTodo(inputText)


    }
}


const updateTodo = (e) => {
    // console.log(e.target.innerHTML);
    if (e.target.innerHTML === "Remove") {
        todoList.removeChild(e.target.parentElement);
        deleteLocalStorage(e.target.parentElement);

    }
    //edit 
    if (e.target.innerHTML === "Edit") {
        inputBox.value = e.target.previousSibling.innerHTML;
        inputBox.focus();
        addBtn.value = "Edit";
        editTodo = e;

    }

}

// local storage save 
const saveLocalTodo = (todo) => {
    // local storage save 
    let todos = localStorage.getItem("todos") ? JSON.parse(localStorage.getItem("todos")) : [];

    todos.push(todo);
    localStorage.setItem("todos", JSON.stringify(todos))
}





//get localstorage and showig in the display

const getLocalStorage = () => {

    let todo;

    if (localStorage.getItem("todos") == null) {
        todo = [];
    } else {


        todo = JSON.parse(localStorage.getItem("todos"));



        todo.forEach(todo => {

            const li = document.createElement("li");
            const p = document.createElement("p");
            p.innerHTML = todo;
            li.appendChild(p);


            //edit button
            const editBtn = document.createElement("button");
            editBtn.classList.add("btn", "editBtn");
            editBtn.innerText = "Edit";
            li.appendChild(editBtn);

            //delete button
            const deleteBtn = document.createElement("button");
            deleteBtn.classList.add("btn", "delBtn");

            deleteBtn.innerText = "Remove";
            li.appendChild(deleteBtn);

            todoList.appendChild(li);
        });
    }


}


//delete todo from local storage 
const deleteLocalStorage=(todo)=>{
    let todos;

    if (localStorage.getItem("todos") == null) {
        todos = [];
    } else {


        todos = JSON.parse(localStorage.getItem("todos"));

    }

    let todoText=todo.children[0].innerHTML
   let todoIdx=todos.indexOf(todoText);
   todos.splice(todoIdx,1);
   localStorage.setItem("todos",JSON.stringify(todos));
   //slice / splice

}



//edit local storage


const editLocalStorage=(todo)=>{


    // let todos=JSON.parse(localStorage.getItem("todos"));

    // let todoIdx=todos.indexOf(todo);
    // todos[todoIdx]=inputBox.value;
    // localStorage.setItem("todos",JSON.stringify(todos));


    // editLocalStorage ঠিক করা

    let todos = JSON.parse(localStorage.getItem("todos"));
    let todoIndex = todos.indexOf(todo);
    todos[todoIndex] = inputBox.value;
    localStorage.setItem("todos", JSON.stringify(todos));


};







document.addEventListener('DOMContentLoaded',getLocalStorage);



addBtn.addEventListener("click", addTodo);
todoList.addEventListener("click", updateTodo);