const input=document.getElementById("title");
const description=document.getElementById("description");
const saveBtn=document.getElementById("save-btn");
const searchInput=document.getElementById("search-input");
const notesList=document.getElementById("notes-list");

let notes=JSON.parse(localStorage.getItem("notes"))||[];

function updateStorage(){
    localStorage.setItem("notes",JSON.stringify(notes));
}

function displayNotes(filter=""){
    notesList.innerHTML="";
    notes.forEach((note,index)=>{
        if(note.title.toLowerCase().includes(filter.toLowerCase())){
            const li=document.createElement("li");
            li.classList.add("note");
            li.innerHTML=`
            <h3>${note.title}</h3>
            <p>${note.description}</p>
            <div class="btn-group">
            <button class="edit-btn" onclick="editNote(${index})">Edit</button>
            <button class="delete-btn" onclick="deleteNote(${index})">Delete</button>
            </div>
            `;
            notesList.appendChild(li);
        }
    });
}

saveBtn.addEventListener("click",()=>{
    const titleText=input.value.trim();
    const descriptionText=description.value.trim();
    if(titleText&&descriptionText){
        notes.push({title:titleText,description:descriptionText});
        updateStorage();
        input.value="";
        description.value="";
        displayNotes();
    }
});

function deleteNote(index){
    notes.splice(index,1);
    updateStorage();
    displayNotes();
}

function editNote(index){
    const newTitle=prompt("Edit title:",notes[index].title);
    const newDesc=prompt("Edit description:",notes[index].description);
    if(newTitle&&newDesc){
        notes[index].title=newTitle;
        notes[index].description=newDesc;
        updateStorage();
        displayNotes();
    }
}

searchInput.addEventListener("input",()=>{
    displayNotes(searchInput.value);
});

displayNotes();
