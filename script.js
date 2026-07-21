// Wait for DOM content to be ready
document.addEventListener('DOMContentLoaded', () => {
    console.log("hello world!"); // Safe!
    
    let text = document.querySelector('.test'); 
    if (text) {
        text.style.color = 'blue'; // Now it works!
    } else {
        console.error("Element not found!");
    }
});
