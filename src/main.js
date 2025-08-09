document.addEventListener('DOMContentLoaded', () => {
    const promptInput = document.getElementById('prompt-input');
    const sendButton = document.getElementById('send-button');
    const chatContainer = document.getElementById('chat-container');
    const initialGreeting = document.getElementById('initial-greeting');

    const sendPrompt = () => {
        const prompt = promptInput.value.trim();
        if (prompt === '') return;

        // Hide initial greeting
        if (initialGreeting) {
            initialGreeting.style.display = 'none';
        }

        // Display user's prompt
        appendMessage(prompt, 'user');
        promptInput.value = '';

        // Simulate Nyai's response
        setTimeout(() => {
            const nyaiResponse = generateNyaiResponse(prompt);
            appendMessage(nyaiResponse, 'nyai');
        }, 1500);
    };

    const appendMessage = (content, sender) => {
        const messageWrapper = document.createElement('div');
        messageWrapper.className = `flex items-start gap-4 my-6 ${sender === 'user' ? 'justify-end' : ''}`;

        const avatar = document.createElement('img');
        avatar.src = sender === 'user' ? '/images/user-avatar.svg' : '/images/logo.svg';
        avatar.alt = `${sender} avatar`;
        avatar.className = 'w-8 h-8 rounded-full';
        
        const messageContent = document.createElement('div');
        messageContent.className = `p-4 rounded-lg max-w-xl ${sender === 'user' ? 'bg-user-prompt' : 'bg-nyai-response'}`;
        
        // Basic markdown-like formatting
        let formattedContent = content.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
        messageContent.innerHTML = formattedContent;


        if (sender === 'user') {
            messageWrapper.appendChild(messageContent);
            messageWrapper.appendChild(avatar);
        } else {
            messageWrapper.appendChild(avatar);
            messageWrapper.appendChild(messageContent);
        }
        
        chatContainer.appendChild(messageWrapper);
        chatContainer.scrollTop = chatContainer.scrollHeight;
    };

    const generateNyaiResponse = (prompt) => {
        const lowerCasePrompt = prompt.toLowerCase();
        if (lowerCasePrompt.includes('strategi marketing')) {
            return "Tentu! Untuk **strategi marketing** UMKM, kita bisa mulai dengan 3 hal: <br>1. **Optimalkan Media Sosial**: Gunakan Instagram & TikTok untuk pamerkan produk. <br>2. **Program Loyalitas**: Beri diskon untuk pelanggan setia. <br>3. **Kolaborasi**: Ajak influencer lokal atau UMKM lain untuk promosi bersama. <br><br>Mana yang ingin kita bahas lebih dalam?";
        } else if (lowerCasePrompt.includes('nama brand')) {
            return "Ide nama brand yang bagus harus singkat, mudah diingat, dan relevan. Contoh untuk brand fashion: <br>- **Kainara** (Kain Nusantara Raya) <br>- **Wastra Elegan** <br>- **Benang Merah Style** <br><br>Untuk membantu lebih spesifik, apa ciri khas produk fashion Anda?";
        } else if (lowerCasePrompt.includes('nfe') || lowerCasePrompt.includes('nib')) {
            return "Mengurus **NIB (Nomor Induk Berusaha)** sekarang sangat mudah melalui sistem OSS (Online Single Submission). Anda hanya perlu menyiapkan KTP dan NPWP. <br><br>Prosesnya online dan bisa selesai dalam hitungan jam. Mau saya pandu langkah-langkahnya di website OSS?";
        } else if (lowerCasePrompt.includes('halo') || lowerCasePrompt.includes('hai')) {
            return "Halo juga! Ada yang bisa saya bantu untuk mengembangkan bisnis Anda hari ini?";
        }
        return "Maaf, saya masih dalam tahap belajar. Tapi saya siap membantu Anda mencari informasi seputar pendaftaran usaha, strategi pemasaran digital, atau ide-ide kreatif untuk produk Anda. Coba tanya saya sesuatu yang lain!";
    };

    sendButton.addEventListener('click', sendPrompt);
    promptInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            sendPrompt();
        }
    });
});