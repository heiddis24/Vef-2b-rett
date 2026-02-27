import axios from "axios";

/* =========================
   CONFIG
========================= */
const API_BASE = "http://localhost:3000/api/v1/";
const QUOTES_API = "https://veff-2026-quotes.netlify.app/api/v1";

/* =========================
   QUOTE FEATURE
========================= */

/**
 * Fetch a quote from the API
 * @param {string} category - quote category
 */
const loadQuote = async (category = "general") => {
  try {
    const response = await axios.get(`${QUOTES_API}/quotes`, {
      params: { category }
    });


    const { quote, author } = response.data;

    const quoteText = document.querySelector("#quote-text");
    const quoteAuthor = document.querySelector("#quote-author");

    if (quoteText) quoteText.textContent = `"${quote}"`;
    if (quoteAuthor) quoteAuthor.textContent = author;

  } catch (error) {
    console.error("Error fetching quote:", error);
  }
};


/**
 * Attach event listeners for quote feature
 */
const quoteEvents = () => {
  const select = document.querySelector("select");
  const newQuoteBtn = document.querySelector("#new-quote-btn");

  if (select) {
    select.addEventListener("change", () => {
      loadQuote(select.value);
  });
  }

  if (newQuoteBtn){
    newQuoteBtn.addEventListener("click", () => {
    loadQuote(select.value);
  });
  }
};

/* =========================
  DISPLAY TASKS
========================= */

const getTasksAndDisplay = async () => {
  try {
    const response = await axios.get(`${API_Base}/tasks`,);
    
    const tasks = response.data; 
    const taskWidget = document.getElementById('task-widget'); // reference the section
    const taskList = taskWidget.querySelector('.task-list');   
    

    tasks.forEach(task => {
      // 1. Create a list item element
      const li = document.createElement('li'); 
      
      // 2. Create a checkbox
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = task.finished ===1;
      checkbox.id = `task-${task.id}`;

      // 3. Add task text
      const label = document.createElement('label');
      label.htmlFor = `task-${task.id}`; //Linkar label við checkbox 
      label.textContent = task.task; // Gerir textann sýnilegan 

      // 4. Append checkbox and text to <li>
      li.appendChild(checkbox);
      li.appendChild(label);
      // 5. Append <li> to listTasks
      taskList.appendChild(li);
    });
  }
  catch (error) {
    console.error("Error fetching tasks:", error);
  }
}
/* =========================
   ADD NEW TASK
========================= */
const AddTask = () => {
  const taskWidget = document.getElementById('task-widget');
  const taskList = taskWidget.querySelector('.task-list');
  const input = document.getElementById('new-task');
  const addBtn = document.getElementById('add-task-btn');

  if (!input||!addBtn||!taskList) return;

  const addTask = async () => {
    const taskText = input.value.trim();
    if (!taskText) return; // ignore empty input

    try {
      await axios.post(API_BASE, { task: taskText });
      console.log(`Task added: ${taskText}`);

      input.value = "";

      // Refresh task list
      taskList.innerHTML = ""; // clear existing
      await getTasksAndDisplay(); // re-fetch tasks
    } catch (error) {
      console.error("Error adding task:", error);
    }
  };

  addBtn.addEventListener('click', addTask);

  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addTask();
    }
  });
};


/* =========================
  DISPLAY NOTES
========================= */
const displayNotes = async () => {

  try {
    const response = await axios.get(`${API_Base}/notes`,);
    const notes = response.data.notes; 
    const notesTextarea = document.getElementById('notes-text');
    const saveBtn = document.getElementById('save-notes-btn');
    notesTextarea.value = notes; 

    if (!notesTextarea||!saveBtn) return;
    saveBtn.disabled = true;

  } catch (error) {
    console.error("Error fetching notes:", error);
}
};

const saveNotes = async() => {

  const textarea = document.getElementById("notes-text");
  const saveBtn = document.getElementById("save-notes-btn");
  if (!textarea||!saveBtn) return;

  const save = async() => {
    const notesText = textarea.value.trim(); // remove leading/trailing spaces
    if (!notesText) return;

  try {
    const response = await axios.put(`${API_Base}/notes`, { notes: notesText });
    console.log("Notes saved successfully!", response.data);

    saveBtn.disabled = true;

  } catch (error) {
    console.error("Error saving notes:", error);
  }
  }
  saveBtn.addEventListener("click", save);
};

const notesChangeButton = async() => {
  const textarea = document.getElementById("notes-text");
  const saveBtn = document.getElementById("save-notes-btn");

  if (!textarea || !saveBtn) return;

  textarea.addEventListener("input", () => {
    saveBtn.disabled = false;   // enables button when text changes
  });
}


  

/* =========================
   INIT
========================= */

/**
 * Initialize application
 */
const init = async () => {
  quoteEvents();

  const select = document.getElementById("quote-category-select");
  const category = select?.value || "general";

  await loadQuote(category);
  await getTasksAndDisplay();
  AddTask();
  await displayNotes();
  saveNotes();
  notesChangeButton();

  
};

/* =========================
   EXPORT (DO NOT REMOVE)
========================= */

export { init, loadQuote, quoteEvents, getTasksAndDisplay, AddTask, displayNotes, saveNotes, notesChangeButton };

init();
