const dropArea = document.getElementById("dropArea");
const fileInput = document.getElementById("file-upload");
const fileName = document.querySelector(".file-name");
const fileSize = document.querySelector(".file-size");
const cancelBtn = document.getElementById("cancelBtn");
const previewBtn = document.getElementById("previewBtn");
const modal = document.getElementById("previewModal");
const previewArea = document.getElementById("previewArea");
const closeModal = document.getElementById("closeModal");

function updateFileDetails(file) {
    fileName.textContent = file.name;
    fileSize.textContent = (file.size / (1024 * 1024)).toFixed(2) + " MB";
}

dropArea.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropArea.classList.add("dragover");
});

dropArea.addEventListener("dragleave", () => {
    dropArea.classList.remove("dragover");
});

dropArea.addEventListener("drop", (e) => {
    e.preventDefault();
    dropArea.classList.remove("dragover");
    const file = e.dataTransfer.files[0];
    if (file) {
        fileInput.files = e.dataTransfer.files;
        updateFileDetails(file);
    }
});

fileInput.addEventListener("change", () => {
    const file = fileInput.files[0];
    if (file) updateFileDetails(file);
});

cancelBtn.addEventListener("click", () => {
    fileInput.value = "";
    fileName.textContent = "None";
    fileSize.textContent = "0 MB";
});

previewBtn.addEventListener("click", () => {
    const file = fileInput.files[0];
    if (!file) {
        alert("Please select a file to preview.");
        return;
    }

    const fileURL = URL.createObjectURL(file);
    const fileType = file.type;
    previewArea.innerHTML = "";

    if (fileType.startsWith("image/")) {
        const img = document.createElement("img");
        img.src = fileURL;
        previewArea.appendChild(img);
    } else if (fileType === "application/pdf") {
        const iframe = document.createElement("iframe");
        iframe.src = fileURL;
        previewArea.appendChild(iframe);
    } else {
        previewArea.innerHTML = `<p style="text-align:center;">Preview not available for this file type.</p>`;
    }

    modal.style.display = "flex";
});

closeModal.addEventListener("click", () => (modal.style.display = "none"));
window.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
});

document.getElementById("uploadForm").addEventListener("submit", (e) => {
    e.preventDefault();
    alert("File posted successfully!");
});
