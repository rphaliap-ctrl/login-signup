import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';


export default function initToastContainer() {
    let toastContainer = document.getElementById("toastContainer");
    if (!toastContainer) {
        toastContainer = document.createElement("div");
        toastContainer.id = "toastContainer";
        toastContainer.style.position = "fixed";
        toastContainer.style.top = "2rem";
        toastContainer.style.right = "1rem";
        toastContainer.style.zIndex = "1050";
        document.body.appendChild(toastContainer);
    }
    return toastContainer;
}

export function showToast(message, type = "success ", duration = 5000) {
    const toastContainer = initToastContainer();
    const toast = document.createElement("div");
    toast.className = `alert alert-${type} alert-dismissible fade show`;
    toast.style.minWidth = "250px";
    toast.style.marginBottom = "0.5rem";
    toast.style.textAlign = "left"
    toast.role = "alert";
    toast.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;
    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.classList.remove("show");
        toast.classList.add("hide");
        setTimeout(() => toast.remove(), 300); 
    }, duration);
}
