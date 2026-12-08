const dragItem = document.getElementById("dragItem");
const dropArea = document.getElementById("dropArea");

dragItem.addEventListener("dragstart", function(event) {
    event.dataTransfer.setData("text", event.target.id);
});

dropArea.addEventListener("dragover", function(event) {
    event.preventDefault();
});

dropArea.addEventListener("drop", function(event) {

    event.preventDefault();

    const id = event.dataTransfer.getData("text");

    const item = document.getElementById(id);

    dropArea.appendChild(item);

    dropArea.textContent = "";
    dropArea.appendChild(item);
});