//variables usando los ids
const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");
const typing = document.getElementById("typing");
const themeToggle = document.getElementById("theme-toggle");




let qaData = [];

//utilizo el feth para cargar los mensaje que defini
fetch("data.json")
  .then(res => res.json())
  .then(data => qaData = data);






//contesto el mensaje que le envio
function addMessage(message, sender) {
  const div = document.createElement("div");
  div.classList.add("message", sender === "user" ? "user-message" : "bot-message");
  div.innerText = message;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}




//hago esto para que de la el dia y la fecha de hoy
function getBotResponse(input) {
  input = input.toLowerCase().trim(); 

  let found = qaData.find(q => input.includes(q.question.toLowerCase()));//para que acepte minusculas

  if (found) {
  
    if (found.question.toLowerCase().includes("¿que dia es hoy?")) {
      const today = new Date().toLocaleDateString("es-ES", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
      });
      return found.answer + today;
    }

    return found.answer;

  } else {
    return "Lo siento, no entendí 😭. Prueba con otra de las consultas sugeridas abajo.";
  }
}






//Muestra el mensaje que le envio
//Activo el  “Estoy escribiendo...”.
//Cuando pasa un 1s responde el bot
function sendMessage() {
  const text = userInput.value.trim();
  if (!text) return;
  
  addMessage(text, "user");
  userInput.value = "";

  typing.classList.remove("hidden"); // muestro las palabras estoy escribiendo...
  setTimeout(() => {
    const response = getBotResponse(text);
    typing.classList.add("hidden");
    addMessage(response, "bot");
  }, 1200);
}



//para qyue tambien sirva dandole enter
sendBtn.addEventListener("click", sendMessage);
userInput.addEventListener("keypress", e => {
  if (e.key === "Enter") sendMessage();
});



//Permite que al presionar un botón de sugerencia el mensaje se envíe directo al chat
function quickReply(text) {
  userInput.value = text;
  sendMessage();
}

// cambio el tema ya sea de claro a oscuro o de oscuro a claro
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent = document.body.classList.contains("dark") ? "Claro" : "Oscuro";
});
