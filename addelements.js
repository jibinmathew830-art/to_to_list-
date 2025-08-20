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
// function to take input

function takeInput() {
    if(window.location.pathname.endsWith('addcontent.html')) {
        const taskInput = document.getElementById("taskInput");// taking input from lable 
        const checked_box  = document.getElementById("check");// taking the docunmnt task 
        if(taskInput&&checked_box){
            
            taskInput.addEventListener("keyup",function(event) {
                if(event){
                    if(event.key==="Enter"){
                        if(taskInput){
                            var input_new_task=taskInput.value.trim(); // Get the input value and trim whitespace
                            alert ("input recived"+input_new_task);
                            showdata(input_new_task); // Call the function to show data
                        }

                    }
                }
        })
        }
           
    }
}

// function for checking reminders 
function check_reminder(){
    if(window.location.pathname.endsWith('addcontent.html')) {
        const reminderInput = document.getElementById("check");// taking input from lable 
        if(reminderInput){

            reminderInput.onclick = function() {
                if(reminderInput.src.includes("unchecked.png")){

                    reminderInput.src = "check.png"; // Change to checked image
                }else{reminderInput.src="unchecked.png";}// Change to unchecked image
                // taking input from tehe time box;
                const time_input = document.getElementById("time");
                if(time_input){
                    time_input.addEventListener("change", function() {
                        if(time_input.value){
                            var t_ime = time_input.value; // Get the input value
                            alert("Reminder set for: " + t_ime);
                            showTime(t_ime);// passes the object ot tother system 
                        }
                        
                    });
                }

            }
        }
    }
}
loadData(); // Load existing tasks                 
takeInput();
check_reminder();    
var text="";
function showdata(task_in){
 text =task_in;
}
var time="";
function showTime(t_ime) {
 time=t_ime;
}

// function to create the object for task 
function task_add(id,new_taks,remind_time){
    let task={
        id: id,
        task: new_taks,
        remind: remind_time,
        status: false,
        reminder_status:false

    };
    return task;
}

// button save 

let saveButton = document.getElementById("save");
if(saveButton){ 
    saveButton.onclick = function(){
        if(text){
            if(taks.length>0){
                counter=( taks.length + 1); // Increment counter based on existing tasks
                taks.push(task_add(counter, text, time));
            }else{
                counter =1;
                taks.push(task_add(counter, text, time));
            }
            localStorage.setItem("tasks", JSON.stringify(taks)); // Save tasks to localStorage
            alert("Task added successfully!");
            console.log("Tasks loaded: ", taks);
            window.location.href = "hellow.html"; // Redirect to hellow.html    


            
        }
    }
}
  


            
       
        
            