/* CREAR CHATBOT */

document.body.innerHTML += `

<div class="chatbot-btn" onclick="toggleChat()">

    <img src="img/robot.png">

</div>

<div class="chat-window" id="chatWindow">

    <div class="chat-header">

        <h3>
            🤖 IA Educativa
        </h3>

        <button onclick="toggleChat()">

            ✖

        </button>

    </div>

    <div class="chat-body" id="chatBody">

        <div class="bot-msg">

            👋 ¡Hola!
            Soy tu asistente virtual.

            <br><br>

            Pregúntame sobre:

            <br>

            🤖 IA<br>
            🧠 Pensamiento crítico<br>
            🔍 Verificación<br>
            ⚖️ Ética digital

        </div>

    </div>

    <div class="chat-input">

        <input
        type="text"
        id="userInput"
        placeholder="Escribe aquí...">

        <button onclick="sendMessage()">

            ➤

        </button>

    </div>

</div>

`;

/* ABRIR CHAT */

function toggleChat(){

    document
    .getElementById("chatWindow")
    .classList
    .toggle("active");
}

/* ENVIAR MENSAJE */

function sendMessage(){

    const input =
    document.getElementById("userInput");

    const text = input.value.toLowerCase();

    if(text === "") return;

    const chat =
    document.getElementById("chatBody");

    chat.innerHTML += `

        <div class="user-msg">

            ${input.value}

        </div>

    `;

    let response = "";

    if(text.includes("ia")){

        response =
        "🤖 La inteligencia artificial ayuda a crear, responder y aprender.";

    }

    else if(text.includes("pensamiento")){

        response =
        "🧠 El pensamiento crítico ayuda a analizar antes de creer.";

    }

    else if(text.includes("verificar")){

        response =
        "🔍 Verificar información permite saber si una fuente es confiable.";

    }

    else if(text.includes("ética")){

        response =
        "⚖️ La ética digital consiste en usar la tecnología responsablemente.";

    }

    else{

        response =
        "✨ Estoy aprendiendo. Pregunta sobre IA, ética o verificación.";

    }

    setTimeout(() => {

        chat.innerHTML += `

            <div class="bot-msg">

                ${response}

            </div>

        `;

        chat.scrollTop =
        chat.scrollHeight;

    }, 500);

    input.value = "";
}