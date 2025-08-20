// clearing the storage for usage 
if (!localStorage.getItem("hasVisited")) {
    localStorage.clear(); // Clear all localStorage data
    localStorage.setItem("hasVisited", "true"); // Set flag so this only happens once
}  

// function to update the date 
function updateDate(){
    const dateElement = document.getElementById("date");
    const today = new Date();
    const formattedDate = today.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });
    if (dateElement){
    dateElement.textContent="TODAY'S >"+formattedDate;
    }
}
updateDate();


const button = document.getElementById("addbutton");
if(button){
button.onclick = function() {
    window.location.href = "addcontent.html"; // Change to your target HTML file
}
}


   