// selcting popup box popupoverlay button
var popupoverlay = document.querySelector(".popup-overlay")
var popupbox = document.querySelector(".popup-box")
var addpopupbutton = document.getElementById("add-popup-button")

// addpopupbutton.addEventListener("click", function () {
//     popupoverlay.style.display = "block"
//     popupbox.style.display = "block"
// })

function add() {
    popupoverlay.style.display = "block"
    popupbox.style.display = "block"
}

// select cancel button
var cancelpopup = document.getElementById("cancel-popup")

// cancelpopup.addEventListener("click", function (event) {
//     event.preventDefault()
//     popupoverlay.style.display = "none"
//     popupbox.style.display = "none"
// })

function cpu(event) {
    event.preventDefault()
    popupoverlay.style.display = "none"
    popupbox.style.display = "none"
}

// select container,addbookbutton,booktitle,bookauthor,description

var container=document.querySelector(".container")
var addbook=document.getElementById("add-book")
var booktilteinput=document.getElementById("book-title-input")
var bookauthorinput=document.getElementById("book-author-input")
var bookdescriptioninput=document.getElementById("book-description-input")

// function addclck(event){
//     event.preventDefault()
//     var div=document.createElement("div")
//     div.setAttribute("class","book-container")
//     div.innerHTML=`<h2>${booktilteinput.value}</h2>
//             <h5>${bookauthorinput.value}</h5>
//             <p>${bookdescriptioninput.value}Lorem ipsum, Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni, at! dolor sit amet consectetur adipisicing elit. Reiciendis, animi.orem ipsum dolor sit amet consectetur adipisicing elit. Incidunt, dolor? Lorem ipsum dolor, sit amet consectetur adipisicing elit. Perferendis, quos!</p>
//             <button onclick="deletebook(event)" >Delete</button>`
//     container.append(div)
//     popupoverlay.style.display = "none"
//     popupbox.style.display = "none"
// }

function addclck(event){
    event.preventDefault()
    var div=document.createElement("div")
    div.setAttribute("class","book-container")
    div.innerHTML = `
        <h2>${booktilteinput.value}</h2>
        <h5>${bookauthorinput.value}</h5>
        <p>${bookdescriptioninput.value}</p>
        <button onclick="deletebook(event)">Delete</button>`
    container.append(div)
    popupoverlay.style.display = "none"
    popupbox.style.display = "none"
    // ✅ SAVE TO localStorage
    saveBooksToStorage()
    // popupoverlay.style.display = "none"
    // popupbox.style.display = "none"
    // ✅ CLEAR INPUT AFTER SAVE
    booktilteinput.value = ""
    bookauthorinput.value = ""
    bookdescriptioninput.value = ""
}


// function deletebook(event){
//     event.target.parentElement.remove()
// }

function deletebook(event){
    event.target.parentElement.remove()

    // ✅ UPDATE localStorage AFTER DELETE
    saveBooksToStorage()
}


// ✅ SAVE BOOKS TO localStorage
function saveBooksToStorage() {
    localStorage.setItem("books", container.innerHTML)
}
// ✅ LOAD BOOKS FROM localStorage WHEN PAGE LOADS
window.onload = function () {
    var savedBooks = localStorage.getItem("books")
    if (savedBooks != null) {
        container.innerHTML = savedBooks
    }
}

