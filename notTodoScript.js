let tasks =[];
function playBeep() {
  const audio = new Audio("https://actions.google.com/sounds/v1/alarms/beep_short.ogg");
  audio.play();
}
function savetasks(){
    localStorage.setItem("myNotTasks", JSON.stringify(tasks));}

function loadTasks(){
    const saved = localStorage.getItem("myNotTasks");
    if (saved){
        tasks =JSON.parse(saved);
    }
}
function renderTasks(){
    tasklist.innerHTML = "";

    tasks.forEach(function(task, index){
        const li = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between align-items-center";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.done;
        checkbox.addEventListener("change", function(){
            tasks[index].done = checkbox.checked;
            savetasks();
        });

        const textSpan = document.createElement("span");
        textSpan.textContent = task.text;
        if (task.done){
            textSpan.classList.add("text-decoration-line-through");
        }
         const timerSpan = document.createElement("span");
        timerSpan.textContent = task.minutes ?"(" + task.minutes + "min left)" :"";
        timerSpan.className = "ms-2 text-muted";

        if (task.minutes){
            const mins = Math.floor(task.secondLeft/60);
            const secs = task.secondLeft % 60;
            timerSpan.textContent = "(" + mins +":" +(secs < 10? "0" : "") + secs +")";
        }
        
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "del";
        deleteBtn.className = "btn btn-sm- btn-danger";
        deleteBtn.addEventListener("click", function(){
            tasks.splice(index, 1);
            savetasks();
            renderTasks();
        });
        li.appendChild(checkbox);
        li.appendChild(textSpan);
        li.appendChild(timerSpan);
        li.appendChild(deleteBtn);
        tasklist.appendChild(li);
    });
}

const tasklist = document.getElementById("tasklist");
const taskinput = document.getElementById("taskinput");
const minutesInput = document.getElementById("minutesInput");
const addBtn = document.getElementById("addBtn");

addBtn.addEventListener("click", function () {
    if (taskinput.value.trim() === "") return;

   tasks.push({ id: Date.now(),text: taskinput.value, done: false, minutes: minutesInput.value , secondLeft : minutesInput.value*60});
    taskinput.value = "";
    minutesInput.value="";
    savetasks();
    renderTasks();
    });

    taskinput.value = "";
    loadTasks();
    renderTasks();

    setInterval(function(){
    let changed = false;

    tasks.forEach(function(tasks){
        if (tasks.minutes && tasks.secondLeft > 0 && !tasks.done) {
            tasks.secondLeft = tasks.secondLeft - 1;
            if (tasks.secondLeft === 0){
                playBeep();
            }
            changed = true;
        }
    });
     
    if (changed){
        savetasks();
        renderTasks();
    }
} , 1000);
