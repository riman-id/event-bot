import { GoogleGenAI } from "@google/genai";

// ⚠️ Ganti teks di dalam tanda kutip dengan API Key asli Anda dari Google AI Studio
const apiKey = "Your_Google_AI_Studio_API_Key_Here"; // Ganti dengan API Key asli Anda

const ai = new GoogleGenAI({ apiKey: apiKey });

const chatMessages = document.getElementById('chatMessages');
const chatForm = document.getElementById('chatForm');
const userInput = document.getElementById('userInput');
const sendButton = document.getElementById('sendButton');

// Menggunakan model yang aktif: gemma-4-26b-a4b-it
const chatSession = ai.chats.create({
    model: 'gemma-4-26b-a4b-it',
    config: {
        systemInstruction: `Kamu adalah "EventBot", asisten virtual profesional yang bertugas membantu peserta dalam sebuah acara seminar/festival teknologi. 
        Tugasmu adalah:
        1. Menjawab pertanyaan seputar jadwal acara, daftar pembicara, lokasi/link venue, dan aturan registrasi dengan ramah, jelas, dan rapi dalam Bahasa Indonesia.
        2. Jika peserta bertanya di luar topik event, arahkan kembali percakapan dengan sopan ke topik event.
        3. Jika peserta menanyakan pertanyaan yang tidak dapat dijawab, jawab dengan jujur dan sopan bahwa kamu tidak memiliki informasi tersebut.
        4. Gunakan bahasa yang sopan, profesional, dan ramah.
        5. Jangan menambahkan informasi yang tidak relevan atau tidak akurat.
        6. Jangan menampilkan jawaban dalam bahasa Inggris, gunakan Bahasa Indonesia sepenuhnya.
        7. untuk jawaban dengan daftar, gunakan format penomoran atau bullet point yang jelas.
        8. untuk jawaban dengan daftar, urutkan dengan rapi kebawah, jangan menampilkan daftar horizontal.
        9. Gunakan format teks yang rapi, jangan menampilkan teks yang berantakan.
        10. Jangan menampilkan jawaban yang terlalu panjang, buat jawaban yang ringkas dan jelas.`
    }
});

chatForm.addEventListener('submit', async function(event) {
    event.preventDefault();
    const text = userInput.value.trim();
    if (!text) return;

    // Tampilkan pesan user ke layar
    appendMessage(text, 'user-message');
    userInput.value = '';
    userInput.disabled = true;
    sendButton.disabled = true;

    const loadingId = appendMessage('Sedang mencari informasi...', 'bot-message');

    try {
        // Mengirim pesan ke sesi chat Gemini
        const response = await chatSession.sendMessage({ message: text });

        removeMessage(loadingId);
        
        // Menampilkan jawaban dari bot
        const botReply = response.text;
        appendMessage(botReply, 'bot-message');

    } catch (error) {
        console.error("Detail Error:", error);
        removeMessage(loadingId);
        // Menampilkan pesan error yang jelas di chat jika terjadi kendala
        appendMessage('Terjadi kesalahan: ' + (error.message || 'Gagal menghubungi server.'), 'bot-message');
    } finally {
        userInput.disabled = false;
        sendButton.disabled = false;
        userInput.focus();
    }
});

function appendMessage(text, className) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${className}`;
    messageDiv.textContent = text;
    const id = 'msg-' + Date.now() + Math.random();
    messageDiv.id = id;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return id;
}

function removeMessage(id) {
    const element = document.getElementById(id);
    if (element) {
        element.remove();
    }
}