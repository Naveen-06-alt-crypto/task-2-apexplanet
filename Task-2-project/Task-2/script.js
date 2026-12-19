// Contact form validation
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

contactForm.addEventListener('submit', function (event) {
  event.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let isValid = true;

  document.getElementById('nameError').textContent = '';
  document.getElementById('emailError').textContent = '';
  document.getElementById('messageError').textContent = '';
  document.getElementById('formSuccess').textContent = '';

  if (name === '') {
    document.getElementById('nameError').textContent = 'Please enter your name.';
    isValid = false;
  }

  if (email === '') {
    document.getElementById('emailError').textContent = 'Please enter your email.';
    isValid = false;
  } else if (!emailPattern.test(email)) {
    document.getElementById('emailError').textContent = 'Please enter a valid email address.';
    isValid = false;
  }

  if (message === '') {
    document.getElementById('messageError').textContent = 'Please enter a message.';
    isValid = false;
  }

  if (isValid) {
    document.getElementById('formSuccess').textContent = 'Thank you! Your form has been validated successfully.';
    contactForm.reset();
  }
});

// Dynamic To-Do List
const todoForm = document.getElementById('todoForm');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const taskError = document.getElementById('taskError');
const emptyState = document.getElementById('emptyState');

function updateEmptyState() {
  const hasTasks = taskList.querySelectorAll('li[data-task="true"]').length > 0;
  emptyState.hidden = hasTasks;
}

todoForm.addEventListener('submit', function (event) {
  event.preventDefault();
  const taskName = taskInput.value.trim();

  if (taskName === '') {
    taskError.textContent = 'Please type a task before adding.';
    taskInput.focus();
    return;
  }

  taskError.textContent = '';
  const item = document.createElement('li');
  item.dataset.task = 'true';

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.setAttribute('aria-label', 'Mark task as completed');

  const taskText = document.createElement('span');
  taskText.className = 'task-text';
  taskText.textContent = taskName;

  checkbox.addEventListener('change', function () {
    taskText.classList.toggle('completed', checkbox.checked);
  });
  taskText.addEventListener('click', function () {
    checkbox.checked = !checkbox.checked;
    taskText.classList.toggle('completed', checkbox.checked);
  });

  const deleteButton = document.createElement('button');
  deleteButton.type = 'button';
  deleteButton.className = 'delete-button';
  deleteButton.textContent = 'Delete';
  deleteButton.setAttribute('aria-label', `Delete task: ${taskName}`);
  deleteButton.addEventListener('click', function () {
    item.remove();
    updateEmptyState();
  });

  item.append(checkbox, taskText, deleteButton);
  taskList.appendChild(item);
  taskInput.value = '';
  taskInput.focus();
  updateEmptyState();
});
