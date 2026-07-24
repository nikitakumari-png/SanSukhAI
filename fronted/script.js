// Chatbot API Call
async function sendMessage(userId, message) {
  const response = await fetch("http://localhost:5000/api/chatbot", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId, message })
  });
  const data = await response.json();
  document.getElementById("chatbox").innerHTML += `<p><b>You:</b> ${message}</p>`;
  document.getElementById("chatbox").innerHTML += `<p><b>Bot:</b> ${data.reply}</p>`;
}

// Contact Form Submit
async function submitContactForm(name, email, message) {
  const response = await fetch("http://localhost:5000/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, message })
  });
  const data = await response.json();
  alert(data.msg || "Message sent successfully!");
}

// Pricing API Call
async function getPrice(service) {
  const response = await fetch(`http://localhost:5000/api/pricing?service=${service}`);
  const data = await response.json();
  document.getElementById("priceBox").innerText = `${service} price: ₹${data.price}`;
}

// Chat History Fetch
async function getChatHistory(userId) {
  const response = await fetch(`http://localhost:5000/api/chatHistory/${userId}`);
  const history = await response.json();
  const historyBox = document.getElementById("historyBox");
  historyBox.innerHTML = "";
  history.forEach(chat => {
    historyBox.innerHTML += `<p><b>You:</b> ${chat.message}</p>`;
    historyBox.innerHTML += `<p><b>Bot:</b> ${chat.reply}</p>`;
  });
}

// Clear Chat History
async function clearChatHistory(userId) {
  await fetch(`http://localhost:5000/api/chatHistory/${userId}`, { method: "DELETE" });
  document.getElementById("historyBox").innerHTML = "History cleared!";
}
