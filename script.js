// Load saved tasks from the browser, or start with an empty list
let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");

const form = document.getElementById("form");
const input = document.getElementById("task");
const list = document.getElementById("list");
const count = document.getElementById("count");

// Save the tasks and redraw the screen
function update() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  list.innerHTML = "";

  tasks.forEach((task, i) => {
    const li = document.createElement("li");
    if (task.done) li.className = "done";

    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = task.done;
    box.onchange = () => { task.done = box.checked; update(); };

    const name = document.createElement("span");
    name.textContent = task.name;

    const del = document.createElement("button");
    del.textContent = "Delete";
    del.onclick = () => { tasks.splice(i, 1); update(); };

    li.append(box, name, del);
    list.append(li);
  });

  const left = tasks.filter(t => !t.done).length;
  count.textContent = "Tasks left: " + left;
}

// Runs when you click "Add task" or press Enter
form.onsubmit = (event) => {
  event.preventDefault();
  const name = input.value.trim();
  if (name) tasks.push({ name: name, done: false });
  input.value = "";
  update();
};

update();
