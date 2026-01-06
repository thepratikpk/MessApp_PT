const API_URL = 'http://localhost:8000/simulation/chat';
let customerName = '';

function startChat() {
    const input = document.getElementById('customerName');
    if (input.value.trim() === '') return alert('Please enter a name');
    customerName = input.value.trim();

    document.getElementById('loginHeader').classList.add('hidden');
    document.getElementById('chatContainer').classList.remove('hidden');
}

function handleKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

async function sendMessage(manualText = null) {
    const input = document.getElementById('messageInput');
    const text = manualText || input.value.trim();

    if (!text) return;

    // Add User Message
    addMessage(text, 'sent');
    if (!manualText) input.value = '';

    // Call API
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                customer_name: customerName,
                message: text
            })
        });

        const data = await response.json();

        if (data.reply) {
            addMessage(data.reply, 'received', data.options);
        }
    } catch (error) {
        console.error("Error:", error);
        addMessage("⚠️ System Error: Is the backend running?", 'received');
    }
}

function addMessage(text, type, options = null) {
    const chatBody = document.getElementById('chatBody');
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${type}`;

    let contentHtml = `<div class="text">${text.replace(/\n/g, '<br>')}</div><div class="time">${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>`;

    if (options && options.length > 0) {
        contentHtml += `<div class="btn-options">`;
        options.forEach(opt => {
            // Mapping basic IDs to readable text for button labels if needed, or using text from backend
            // For this sim, we trust the backend text or use the key. 
            // Updated backend maps "cancel_meal" etc. 
            let label = opt.replace('_', ' ').toUpperCase();
            contentHtml += `<button class="option-btn" onclick="sendMessage('${opt}')">${label}</button>`;
        });
        contentHtml += `</div>`;
    }

    msgDiv.innerHTML = contentHtml;
    chatBody.appendChild(msgDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
}
