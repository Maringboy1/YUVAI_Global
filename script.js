
  // DOM elements
  const createPanel = document.getElementById('createPanel');
  const groupPermissionPanel = document.getElementById('groupPermissionPanel');
  const addMembersPanel = document.getElementById('addMembersPanel');
  const disappearingPanel = document.getElementById('disappearingPanel');
  const komoPanel = document.getElementById('komoPanel');
  const mokoPanel = document.getElementById('mokoPanel');
  const chatInterface = document.getElementById('chatInterface');
  
  const avatarLabel = document.getElementById('avatarLabel');
  const imageInput = document.getElementById('groupImageInput');
  const avatarPreview = document.getElementById('avatarPreview');
  const cameraIcon = document.getElementById('cameraIcon');
  const groupNameInput = document.getElementById('groupName');
  const createBtn = document.getElementById('createBtn');
  
  // Navigation buttons
  const openGroupPermission = document.getElementById('openGroupPermission');
  const openAddMembers = document.getElementById('openAddMembers');
  const openDisappearing = document.getElementById('openDisappearing');
  const openKomo = document.getElementById('openKomo');
  const openMoko = document.getElementById('openMoko');
  
  // Back buttons
  const backFromGroupPermission = document.getElementById('backFromGroupPermission');
  const backFromAddMembers = document.getElementById('backFromAddMembers');
  const backFromDisappearing = document.getElementById('backFromDisappearing');
  const backFromKomo = document.getElementById('backFromKomo');
  const backFromMoko = document.getElementById('backFromMoko');
  const backFromChat = document.getElementById('backFromChat');
  
  const contactList = document.getElementById('contactList');
  const contactSearch = document.getElementById('contactSearch');
  
  const groupIconLarge = document.getElementById('groupIconLarge');
  const groupTitleText = document.getElementById('groupTitleText');
  const groupSubText = document.getElementById('groupSubText');
  const demoMessages = document.getElementById('demoMessages');
  
  const messageInput = document.getElementById('messageInput');
  const sendButton = document.getElementById('sendButton');
  const sendIcon = document.getElementById('sendIcon');

  // State
  let uploadedImageData = "";
  let selectedMembers = [];
  let groupName = "";

  // Real names array
  const realNames = [
    "Disha", "Devansh", "Kunal", "Langdon", "Michael", "Morgan", 
    "Amina", "Bahadur", "Chintan", "Theodora", "Elijah", 
    "Fernando", "Gopal", "Hina", "Ishaan"
  ];

  // Demo messages
  const demoMessageTexts = [
    "Chat with ai using /ai then your message"
  ];

  // Initialize contacts list
  function initializeContacts() {
    contactList.innerHTML = '';
    
    realNames.forEach((name, idx) => {
      const contactItem = document.createElement('div');
      contactItem.className = 'contact-item';
      contactItem.innerHTML = `
        <div class="contact-avatar">
          ${getInitials(name)}
        </div>
        <div class="contact-info">
          <div class="contact-name">${name}</div>
          <div class="contact-status">${name.startsWith('+91') ? name : 'Online'}</div>
        </div>
        <div class="checkbox ${selectedMembers.includes(name) ? 'checked' : ''}">
          <i class="fas fa-check" style="font-size: 12px; display: ${selectedMembers.includes(name) ? 'block' : 'none'}"></i>
        </div>
      `;
      
      const checkbox = contactItem.querySelector('.checkbox');
      checkbox.addEventListener('click', function() {
        if (selectedMembers.includes(name)) {
          selectedMembers = selectedMembers.filter(p => p !== name);
          this.classList.remove('checked');
          this.querySelector('i').style.display = 'none';
        } else {
          selectedMembers.push(name);
          this.classList.add('checked');
          this.querySelector('i').style.display = 'block';
        }
      });
      
      contactList.appendChild(contactItem);
    });
  }

  // Avatar upload functionality
  avatarLabel.addEventListener('click', ()=> imageInput.click());
  imageInput.addEventListener('change', (e)=>{
    const file = e.target.files && e.target.files[0];
    if(!file) return;
    if(!file.type.startsWith('image/')) { 
      alert("Please choose an image file."); 
      return; 
    }
    const reader = new FileReader();
    reader.onload = function(evt){
      uploadedImageData = evt.target.result;
      avatarPreview.src = uploadedImageData;
      avatarPreview.style.display = "block";
      cameraIcon.style.display = "none";
    };
    reader.readAsDataURL(file);
  });

  // Navigation functions
  function showPanel(panel) {
    // Hide all panels
    createPanel.style.display = 'none';
    groupPermissionPanel.style.display = 'none';
    addMembersPanel.style.display = 'none';
    disappearingPanel.style.display = 'none';
    komoPanel.style.display = 'none';
    mokoPanel.style.display = 'none';
    chatInterface.classList.remove('active');
    
    // Show the requested panel
    if (panel === 'create') {
      createPanel.style.display = 'flex';
    } else if (panel === 'groupPermission') {
      groupPermissionPanel.style.display = 'flex';
    } else if (panel === 'addMembers') {
      addMembersPanel.style.display = 'flex';
    } else if (panel === 'disappearing') {
      disappearingPanel.style.display = 'flex';
    } else if (panel === 'komo') {
      komoPanel.style.display = 'flex';
    } else if (panel === 'moko') {
      mokoPanel.style.display = 'flex';
    } else if (panel === 'chat') {
      chatInterface.classList.add('active');
    }
  }

  // Event listeners for navigation
  openGroupPermission.addEventListener('click', () => {
    showPanel('groupPermission');
  });

  openAddMembers.addEventListener('click', () => {
    initializeContacts();
    showPanel('addMembers');
  });

  openDisappearing.addEventListener('click', () => {
    showPanel('disappearing');
  });

  openKomo.addEventListener('click', () => {
    showPanel('komo');
  });

  openMoko.addEventListener('click', () => {
    showPanel('moko');
  });

  // Back button event listeners
  backFromGroupPermission.addEventListener('click', () => {
    showPanel('create');
  });

  backFromAddMembers.addEventListener('click', () => {
    showPanel('create');
  });

  backFromDisappearing.addEventListener('click', () => {
    showPanel('create');
  });

  backFromKomo.addEventListener('click', () => {
    showPanel('create');
  });

  backFromMoko.addEventListener('click', () => {
    showPanel('create');
  });

  backFromChat.addEventListener('click', () => {
    showPanel('create');
  });

  // Disappearing messages selection
  const optionItems = document.querySelectorAll('.option-item');
  optionItems.forEach(item => {
    item.addEventListener('click', function() {
      optionItems.forEach(i => i.classList.remove('selected'));
      this.classList.add('selected');
    });
  });

  // Helper functions
  function getInitials(name){
    if (name.startsWith('+91')) return name.slice(-2);
    return name.split(' ').map(x=>x[0]).slice(0,2).join('').toUpperCase();
  }

  function pickColor(seed){
    const colors = ['#f39c12','#e67e22','#16a085','#27ae60','#2980b9','#8e44ad','#c0392b','#d35400','#2c3e50'];
    let sum = 0;
    for(let i=0;i<seed.length;i++) sum += seed.charCodeAt(i);
    return colors[sum % colors.length];
  }

  // Create group functionality
  createBtn.addEventListener('click', ()=>{
    groupName = groupNameInput.value.trim();
    if(!groupName){
      alert("Please enter a group name.");
      groupNameInput.focus();
      return;
    }

    // Use selected members or default to all if none selected
    if(selectedMembers.length === 0){
      selectedMembers = [...realNames];
    }

    // Set group info in chat interface
    groupTitleText.textContent = groupName;
    groupSubText.textContent = selectedMembers.length + " participants";

    // Set group icon
    groupIconLarge.innerHTML = "";
    if(uploadedImageData){
      const img = document.createElement('img'); 
      img.src = uploadedImageData;
      groupIconLarge.appendChild(img);
    } else {
      const initials = getInitials(groupName);
      const el = document.createElement('div');
      el.style.width = '100%'; 
      el.style.height = '100%'; 
      el.style.display = 'flex'; 
      el.style.alignItems = 'center'; 
      el.style.justifyContent = 'center';
      el.style.fontWeight = '800'; 
      el.style.color = '#fff'; 
      el.style.fontSize = '18px';
      el.style.background = pickColor(groupName);
      el.innerText = initials;
      groupIconLarge.appendChild(el);
    }

    // Initialize chat with demo messages
    initializeChat();
    
    // Show chat interface
    showPanel('chat');
  });

  // Initialize chat with demo messages
  function initializeChat() {
    demoMessages.innerHTML = '';
    
    // Add group creation message
    const creationMessage = document.createElement('div');
    creationMessage.className = 'message';
    creationMessage.innerHTML = `
      <div class="message-text">You created group "${groupName}"</div>
      <div class="message-time">${getCurrentTime()}</div>
    `;
    demoMessages.appendChild(creationMessage);

    // Add demo messages
    demoMessageTexts.forEach((text, index) => {
      setTimeout(() => {
        const messageElement = document.createElement('div');
        messageElement.className = 'message';
        messageElement.innerHTML = `
          <div class="message-text">${text}</div>
          <div class="message-time">${getCurrentTime()}</div>
        `;
        demoMessages.appendChild(messageElement);
        
        // Scroll to bottom
        demoMessages.scrollTop = demoMessages.scrollHeight;
      }, index * 800);
    });
  }

  // AI Response Functionality for /ai command
async function generateAIResponse(userMessage) {
  try {
    // Check if user is asking about identity
    const lowerMessage = userMessage.toLowerCase();
    const identityQuestions = ['who are you', 'what are you', 'your name', 'who is this', 'what is your name', 'what ai model', 'name of your ai model', 'what ai model did you use'];
    
    if (identityQuestions.some(question => lowerMessage.includes(question))) {
      return "I'm Demo AI - an under development AI model by Komo Moko. Here to help your doubt";
    }

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer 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',
        'HTTP-Referer': window.location.origin,
        'X-Title': 'YUVAi_Global_Challenge_Page'
      },
      body: JSON.stringify({
        model: 'google/gemma-4-31b-it:free',
        messages: [
          {
            role: 'system',
            content: 'You are Komo AI.\n1. Keep responses very short and concise sentences maximum 3 lines.\n2. Be direct and avoid unnecessary explanations\n3. Use simple friendly, clear language that everyone can understand'
          },
          {
            role: 'user',
            content: userMessage
          }
        ],
        max_tokens: 200,
        temperature: 0.7
      })
    });

    const data = await response.json();
    let aiResponse = data.choices[0]?.message?.content || 'I\'m sorry for this question🥹 Try other question';
    
    // Make response even shorter if it's too long
    if (aiResponse.length > 200) {
      aiResponse = aiResponse.split('.')[0] + '.';
    }
    
    return aiResponse;
  } catch (error) {
    console.error('AI API Error:', error);
    return 'Sorry, error. Try again.';
  }
}


  async function sendMessage() {
    const text = messageInput.value.trim();
    if (!text) return;
    
    // Add user message to chat
    const messageElement = document.createElement('div');
    messageElement.className = 'message';
    messageElement.innerHTML = `
      <div class="message-text">${text}</div>
      <div class="message-time">${getCurrentTime()}</div>
    `;
    demoMessages.appendChild(messageElement);
    
    // Clear input
    messageInput.value = '';
    
    // Reset send button to microphone
    sendIcon.className = 'fas fa-microphone';
    
    // Scroll to bottom
    demoMessages.scrollTop = demoMessages.scrollHeight;

    // Check for /ai command and generate AI response
    if (text.startsWith('/ai')) {
      const userMessage = text.replace('/ai', '').trim();
      
      if (userMessage) {
        // Show loading message
        const loadingMessage = document.createElement('div');
        loadingMessage.className = 'message ai-message';
        loadingMessage.innerHTML = `
          <div class="message-text">AI is Thinking...</div>
          <div class="message-time">${getCurrentTime()}</div>
        `;
        demoMessages.appendChild(loadingMessage);
        demoMessages.scrollTop = demoMessages.scrollHeight;

        // Generate AI response
        const aiResponse = await generateAIResponse(userMessage);
        
        // Remove loading message
        demoMessages.removeChild(loadingMessage);
        
        // Add AI response
        const aiMessageElement = document.createElement('div');
        aiMessageElement.className = 'message ai-message';
        aiMessageElement.innerHTML = `
          <div class="message-text">${aiResponse}</div>
          <div class="message-time">${getCurrentTime()}</div>
        `;
        demoMessages.appendChild(aiMessageElement);
        
        // Scroll to bottom
        demoMessages.scrollTop = demoMessages.scrollHeight;
      }
    }
  }

  // Get current time
  function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  // Event listeners for chat
  sendButton.addEventListener('click', sendMessage);
  
  messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  });

  // Change send button icon based on input
  messageInput.addEventListener('input', () => {
    if (messageInput.value.trim()) {
      sendIcon.className = 'fas fa-paper-plane';
    } else {
      sendIcon.className = 'fas fa-microphone';
    }
  });

  // Initialize contacts on page load
  initializeContacts();
  


