function scrollToOrder() {
    document.getElementById("order").scrollIntoView();
}

function placeOrder(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let item = document.getElementById("item").value;
    let quantity = document.getElementById("quantity").value;

    let message = document.getElementById("message");

    message.innerHTML = `✅ Thank you ${name}! Your order for ${quantity} ${item}(s) has been placed.`;

    message.style.color = "lightgreen";
}