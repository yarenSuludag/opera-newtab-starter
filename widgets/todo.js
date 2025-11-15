// Simple To-Do
const todoBox = document.createElement("div");
todoBox.id = "todo-box";
todoBox.innerHTML = `
  <div id="todo-header">📝 To-Do <button id="todo-toggle">–</button></div>
  <ul id="todo-list"></ul>
  <form id="todo-form">
    <input id="todo-input" placeholder="New task…" autocomplete="off" />
  </form>
`;
document.body.appendChild(todoBox);

let todos = [];

async function loadTodos() {
  const data = await chrome.storage.local.get(["todos"]);
  todos = data.todos || [];
  renderTodos();
}
function saveTodos() { chrome.storage.local.set({ todos }); }

function renderTodos() {
  const ul = document.getElementById("todo-list");
  ul.innerHTML = "";
  todos.forEach((t, i) => {
    const li = document.createElement("li");
    li.textContent = t.text;
    if (t.done) li.classList.add("done");
    li.addEventListener("click", () => {
      todos[i].done = !todos[i].done;
      saveTodos();
      renderTodos();
    });
    const del = document.createElement("button");
    del.textContent = "×";
    del.className = "del";
    del.addEventListener("click", (e) => {
      e.stopPropagation();
      todos.splice(i, 1);
      saveTodos();
      renderTodos();
    });
    li.appendChild(del);
    ul.appendChild(li);
  });
}
document.getElementById("todo-form").addEventListener("submit", e => {
  e.preventDefault();
  const input = document.getElementById("todo-input");
  const val = input.value.trim();
  if (!val) return;
  todos.push({ text: val, done: false });
  input.value = "";
  saveTodos();
  renderTodos();
});
document.getElementById("todo-toggle").addEventListener("click", () => {
  todoBox.classList.toggle("collapsed");
});
loadTodos();
