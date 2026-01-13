const tasks = document.querySelector(".tasks");
const taskInput = document.querySelector(".task-input");
const btnNewTask = document.querySelector(".btn-add-task");

taskInput.addEventListener("keypress", function (e) {
  if (e.keyCode === 13) {

    if (!taskInput.value) return;

    criaTask(taskInput.value);
  }
});

function criaTask(txt) {
  const li = criaLi();
  li.innerText = txt;
  tasks.appendChild(li);

  limpaInput();
  criaBtnApagar(li);
  salvarTarefas();
}

function criaLi() {
  const li = document.createElement("li");
  return li;
}

document.addEventListener("click", function (e) {
  const el = e.target;

  if (el.classList.contains("apagar")) {
    el.parentElement.remove();
    salvarTarefas();
  }
});

function criaBtnApagar(li) {
  const btnApagar = document.createElement("button");
  btnApagar.innerText = "Apagar";
  btnApagar.setAttribute("class", "apagar");
  li.append(btnApagar);
}

btnNewTask.addEventListener("click", function (e) {
  if (!taskInput.value) return;
  criaTask(taskInput.value);
});

function limpaInput() {
  taskInput.value = "";
  taskInput.focus();
}

function salvarTarefas() {
  const liTarefas = tasks.querySelectorAll("li");
  const listaDeTarefas = [];

  for (let tarefas of liTarefas) {
    let tarefaTexto = tarefas.innerText;
    tarefaTexto = tarefaTexto.replace("Apagar", "").trim();
    listaDeTarefas.push(tarefaTexto);
  }

  const tarefasJson = JSON.stringify(listaDeTarefas);
  localStorage.setItem("tarefas", tarefasJson);
}

function adicionaTarefasSalvas() {
  const tarefas = localStorage.getItem('tarefas')
  const tarefasLista = JSON.parse(tarefas)

  for (let tarefa of tarefasLista) {
    criaTask(tarefa)
  }

}
adicionaTarefasSalvas()
