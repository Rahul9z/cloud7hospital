document.addEventListener('DOMContentLoaded', () => {
    
    // Sticky Header Shrink Effect
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.padding = '0';
            header.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.padding = '0'; // Kept consistent, but can adjust if needed
            header.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.05)';
        }
    });

    // Intersection Observer for Scroll Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: stop observing once animated
                // observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    // Select elements to animate
    const animateElements = document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right');
    animateElements.forEach(el => observer.observe(el));

    // Staggered animations
    const staggerContainers = [
        document.querySelectorAll('.highlight-card'),
        document.querySelectorAll('.service-card'),
        document.querySelectorAll('.gallery-item')
    ];

    staggerContainers.forEach(nodeList => {
        nodeList.forEach((el, index) => {
            el.style.transitionDelay = `${index * 0.1}s`;
            observer.observe(el);
        });
    });

    // Chatbot Logic
    const chatbotBtn = document.getElementById('openChatbot');
    const closeChatBtn = document.getElementById('closeChatbot');
    const chatModal = document.getElementById('chatModal');
    const chatBody = document.querySelector('.chat-body');
    const chatInput = document.querySelector('.chat-input-area input');
    const chatSendBtn = document.querySelector('.send-btn');

    if(chatbotBtn && closeChatBtn && chatModal) {
        chatbotBtn.addEventListener('click', () => {
            chatModal.classList.toggle('active');
        });

        closeChatBtn.addEventListener('click', () => {
            chatModal.classList.remove('active');
        });
        
        // Handle sending message
        const sendMessage = (textParam) => {
            const text = typeof textParam === 'string' ? textParam : chatInput.value.trim();
            if(!text) return;
            
            // Append user message
            const userMsg = document.createElement('div');
            userMsg.className = 'chat-msg user-msg';
            userMsg.style.background = 'var(--primary-color)';
            userMsg.style.color = 'white';
            userMsg.style.marginLeft = 'auto';
            userMsg.style.borderBottomRightRadius = '0';
            userMsg.innerHTML = `<p>${text}</p>`;
            chatBody.appendChild(userMsg);
            
            chatInput.value = '';
            chatBody.scrollTop = chatBody.scrollHeight;
            
            // Hide quick replies if they exist
            const qrContainer = document.querySelector('.quick-replies');
            if (qrContainer) {
                qrContainer.style.display = 'none';
            }
            
            // Simulate AI reply
            setTimeout(() => {
                const aiMsg = document.createElement('div');
                aiMsg.className = 'chat-msg ai-msg';
                
                // Simple keyword matching for a slightly smarter response
                const lowerText = text.toLowerCase();
                let reply = "I'm the Cloud 7 AI Assistant. We are open 24/7! Whether it's an emergency, a diagnostic test, or a consultation, you can visit us anytime at our Shaikpet branch or call +91 98765 43210.";
                
                if (lowerText.includes('time') || lowerText.includes('open') || lowerText.includes('hours') || lowerText.includes('timing')) {
                    reply = "Cloud 7 Hospitals is open 24 hours a day, 7 days a week, including our emergency trauma center, pharmacy, and diagnostic labs.";
                } else if (lowerText.includes('appointment') || lowerText.includes('book')) {
                    reply = "You can easily book an appointment by calling us directly at +91 98765 43210 or by visiting our reception. We have specialist doctors available throughout the day.";
                } else if (lowerText.includes('location') || lowerText.includes('where')) {
                    reply = "We are conveniently located in Shaikpet, Hyderabad, Telangana. You can use the 'Get Directions' button on our website for an exact map location.";
                } else if (lowerText.includes('service')) {
                    reply = "We offer 24/7 Emergency Care, Advanced Diagnostics (MRI, X-ray, Pathology), Orthopaedics, Cardiology, Women & Child Care, and General Surgery. How can I direct you today?";
                }

                aiMsg.innerHTML = `<p>${reply}</p>`;
                chatBody.appendChild(aiMsg);
                chatBody.scrollTop = chatBody.scrollHeight;
            }, 1000);
        };
        
        chatSendBtn.addEventListener('click', sendMessage);
        chatInput.addEventListener('keypress', (e) => {
            if(e.key === 'Enter') sendMessage();
        });
        
        // Quick Reply Buttons
        document.querySelectorAll('.qr-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                sendMessage(btn.innerText);
            });
        });
    }

    // AI Call Button Interaction (Simulated)
    const callBtn = document.querySelector('.ai-call-btn');
    if(callBtn) {
        callBtn.addEventListener('click', () => {
            alert('Initiating AI Voice Call... Connecting to Cloud 7 Medical Assistant.');
        });
    }

    // Smooth Scrolling for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
