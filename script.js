let tasksData = {};
const todo = document.querySelector("#todo");
const progress = document.querySelector("#progress");
const done = document.querySelector("#done");
const tasks = document.querySelectorAll(".task");
const modal = document.querySelector(".modal");
const columns = [todo, progress, done];
const addNewTaskbtn = document.querySelector(".add-task");
const openTaskModal = document.querySelector("#add-new-task-btn");
const closeTaskModal = document.querySelector(".modal .overlay");
const deleteTask = document.querySelector(".task button");

let dragelement = null;

dragevent(progress);
dragevent(todo);
dragevent(done);
modalController();
TaskManagement();

if (localStorage.getItem("tasks")) {
  const data = JSON.parse(localStorage.getItem("tasks"));
  console.log(data);
  for (const dt in data) {
    const datas = document.querySelector(`#${dt}`); //for fetch id
    data[dt].forEach((task) => {
      const div = document.createElement("div");
      div.classList.add("task");
      div.setAttribute("draggable", "true");

      div.innerHTML = ` <h2>${task.title}</h2>
                    <div>${task.desc}</div>
                    <button>Delete</button>`;
      todo.appendChild(div);

      div.addEventListener("drag", (e) => {
        dragelement = div;
      });
    });
    const tasks = datas.querySelectorAll(".task");
    const count = datas.querySelector(".right");
    count.innerText = tasks.length;
  }
}

//fetch all tasks and apply event each of task

tasks.forEach((task) => {
  task.addEventListener("drag", (e) => {
    dragelement = task;
  });
});

//drag Enter and leave function
function dragevent(column) {
  // drag task enter in another task
  column.addEventListener("dragenter", (e) => {
    e.preventDefault();
    column.classList.add("hover-column");
  });

  // drag task leave from another task
  column.addEventListener("dragleave", (e) => {
    e.preventDefault();
    column.classList.remove("hover-column");
  });

  column.addEventListener("dragover", (e) => {
    e.preventDefault();
  });
  column.addEventListener("drop", (e) => {
    e.preventDefault();

    column.appendChild(dragelement);
    column.classList.remove("hover-column");

    //count task using loop to use for each TaskColumn
    columns.forEach((col) => {
      const tasks = col.querySelectorAll(".task");
      const count = col.querySelector(".right");

      tasksData[col.id] = Array.from(tasks).map((t) => {
        return {
          title: t.querySelector("h2")?.innerText || "",
          desc: t.querySelector("p")?.innerText || "",
        };
      });

      localStorage.setItem("tasks", JSON.stringify(tasksData));
      count.innerText = tasks.length;
    });
  });
}

//modal Handling Function
function modalController() {
  //open Modal
  openTaskModal.addEventListener("click", () => {
    modal.classList.toggle("active");
  });
  //close Modal
  closeTaskModal.addEventListener("click", () => {
    modal.classList.remove("active");
  });
}

function TaskManagement() {
  //Task Add Logic
  addNewTaskbtn.addEventListener("click", (e) => {
    e.preventDefault();
    const taskTitle = document.querySelector("#add-title").value;
    const taskDesc = document.querySelector("#add-title").value;

    //create a Element by DOM
    const div = document.createElement("div");
    div.classList.add("task");
    div.setAttribute("draggable", "true");
    div.innerHTML = ` <h2>${taskTitle}</h2>
                    <div>${taskDesc}</div>
                    <button>Delete</button>`;
    todo.appendChild(div);

    columns.forEach((col) => {
      const tasks = col.querySelectorAll(".task");
      const count = col.querySelector(".right");

      tasksData[col.id] = Array.from(tasks).map((t) => {
        return {
          title: t.querySelector("h2")?.innerText || "",
          desc: t.querySelector("p")?.innerText || "",
        };
      });
      localStorage.setItem("tasks", JSON.stringify(tasksData));
      count.innerText = tasks.length;
    });
    div.addEventListener("drag", () => {
      dragelement = div;
    });
    modal.classList.remove("active");
  });
}
