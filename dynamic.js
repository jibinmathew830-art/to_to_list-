
// first check for existing stored data 
let taks = [];
let counter =0;

// function to load data 
function loadData(){
const saved_taks = localStorage.getItem("tasks");

if(saved_taks){
    taks = JSON.parse(saved_taks);
}

}
loadData();
// function loads the data tot the system 

//funtion for dynamic acessing the system
const list = document.getElementById("list");
function addElements(id,text){
    const list_unit = document.createElement("li");// careated a list unit 
    list_unit.classList.add("entr");// class set for element css  
    const tick_button = document.createElement("span");// button 
    tick_button.classList.add("tick");
    tick_button.id="tick"+id;
    //createing the iomage element for the tick button
    const img = document.createElement("img");
    img.src="tick.svg";
    img.alt="tick";
    img.classList.add("tick");
    // button creation complete
    // adding the button to the system 

    img.onclick = function() {
    const index2 = taks.findIndex(task => task.id === id);
    if (img.src.includes("tick.svg")) {
        img.src = "done.svg";
        text_task.classList.add("done");
        if (index2 !== -1 && !taks[index2].status) {
            taks[index2].status = true;
            counter++;
        }
    } else {
        img.src = "tick.svg";
        text_task.classList.remove("done");
        if (index2 !== -1 && taks[index2].status) {
            taks[index2].status = false;
            counter--;
        }
    }
    localStorage.setItem("tasks", JSON.stringify(taks));
    updateCounterDisplay(); // update the counter in the UI
};
    tick_button.appendChild(img);
    //addig the button to the list 
    list_unit.appendChild(tick_button);
    // text line of the system /
    const text_task = document.createElement("span");
    text_task.classList.add("text");
    text_task.textContent=text;
    list_unit.appendChild(text_task);
    

    // adding the delete button on ott he system 

    const delete_button = document.createElement("span");
    delete_button.classList.add("trash");
    delete_button.id="trash";
    const trash = document.createElement("img");
    trash.src="trash.svg";
    trash.alt="trash";
    trash.classList.add("trash");

    //clicking the deletes the system //
    trash.onclick=function(){
        list_unit.remove();

        // Remove from array
         const index = taks.findIndex(task => task.id === id);
        if (index !== -1) {
            taks.splice(index, 1);
            localStorage.setItem("tasks", JSON.stringify(taks));
        }
    };
    // image button added ot he system 
    delete_button.appendChild(trash);
    list_unit.appendChild(delete_button);

    list.appendChild(list_unit);
}

//addElements(1,"hello world"); test elements 
//addElements(2,"exercise"); same as above 
//addElements(3,"go to mall"); same as above 

for (let i = 0; i < taks.length; i++) {
    addElements(taks[i].id, taks[i].task);
}
function updateCounterDisplay() {
    const counterElement = document.getElementById("task_pending");
    if (counterElement) {
        counterElement.textContent = counter.toString()+"/"+taks.length.toString();
    }
}

// now checking for reminders 
function check_reminder(){
    const now=new Date();
    const current_time = now.toTimeString().slice(0,5);
    taks.forEach(task=>{
        if(task.remind===current_time&&!task.reminder_status){
            alert("Reminder : "+task.task);
            task.reminder_status=true;
            localStorage.setItem("tasks",JSON.stringify(taks));

        }
    });
}
check_reminder();
setInterval(check_reminder,1000);
console.log(taks);
    
