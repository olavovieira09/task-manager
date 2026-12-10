const formulario = document.querySelector('form');
const taskInput = document.querySelector('#taskInput');
const taskList = document.querySelector('#taskList');

formulario.addEventListener('submit', (event) => {
    event.preventDefault();
    
    const tasktext = taskInput.value.trim();
    console.log(tasktext);
    if(tasktext === '') {
        return;
    }
 const novaTarefa = document.createElement('li');

const checkbox = document.createElement('input');
checkbox.type = 'checkbox';

const span = document.createElement('span');
span.textContent = tasktext;
const deleteButton = document.createElement('button');

deleteButton.type = 'button';
deleteButton.textContent = 'X';
deleteButton.classList.add('delete-button');
novaTarefa.appendChild(checkbox);
novaTarefa.appendChild(span);
novaTarefa.appendChild(deleteButton);

taskList.appendChild(novaTarefa);

taskInput.value = '';


});
taskList.addEventListener('click', (event) => {
    if (event.target.classList.contains('delete-button')) {
        const tarefa = event.target.closest('li');
        tarefa.remove();
    }
});
