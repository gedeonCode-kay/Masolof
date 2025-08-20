<template>
  <div class="app">
    <div class="app-container">
      <!-- Sidebar avec liste des chats -->
      <div class="sidebar" :class="{ 'sidebar-hidden': selectedChatId && isMobile }">
        <ChatList 
          :chats="chats" 
          :selectedChatId="selectedChatId"
          @selectChat="selectChat"
        />
      </div>

      <!-- Fenêtre de chat principale -->
      <div class="main-chat" :class="{ 'main-chat-hidden': !selectedChatId && isMobile }">
        <div v-if="selectedChatId && currentChat" class="chat-area">
          <ChatWindow 
            :currentChat="currentChat"
            :messages="currentMessages"
            :showBackButton="isMobile"
            @sendMessage="sendMessage"
            @back="goBack"
          />
        </div>
        <div v-else class="welcome-screen">
          <div class="welcome-content">
            <div class="logo-container">
              <div class="app-logo">
                <svg width="80" height="80" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20,2H4A2,2 0 0,0 2,4V22L6,18H20A2,2 0 0,0 22,16V4A2,2 0 0,0 20,2M6,9V7H18V9H6M14,11V13H6V11H14M18,15H6V13H18V15Z"/>
                </svg>
              </div>
            </div>
            <h1>Masolo</h1>
            <p>Envoyez et recevez des messages sans garder votre téléphone connecté.</p>
            <p class="subtitle">Sélectionnez une conversation pour commencer.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import ChatList from './components/ChatList.vue';
import ChatWindow from './components/ChatWindow.vue';
import type { Chat, Message } from './types';

const selectedChatId = ref<string | null>(null);
const isMobile = ref(false);

// Données exemple
const chats = ref<Chat[]>([
  {
    id: '1',
    name: 'Sarah Martin',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?w=100&h=100&fit=crop&crop=face',
    lastMessage: 'Salut ! Comment ça va ?',
    timestamp: new Date(Date.now() - 1000 * 60 * 5), // 5 minutes ago
    unreadCount: 2,
    online: true
  },
  {
    id: '2',
    name: 'Thomas Dubois',
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?w=100&h=100&fit=crop&crop=face',
    lastMessage: 'Perfect! À demain alors 👋',
    timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
    unreadCount: 0,
    online: false
  },
  {
    id: '3',
    name: 'Emma Rousseau',
    avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?w=100&h=100&fit=crop&crop=face',
    lastMessage: 'Tu as vu le nouveau projet ?',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
    unreadCount: 1,
    online: true
  },
  {
    id: '4',
    name: 'Équipe Dev',
    avatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?w=100&h=100&fit=crop&crop=face',
    lastMessage: 'La réunion est reportée à 15h',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4), // 4 hours ago
    unreadCount: 3,
    online: false
  }
]);

const messages = ref<{[key: string]: Message[]}>({
  '1': [
    {
      id: '1',
      text: 'Salut ! Comment ça va ?',
      timestamp: new Date(Date.now() - 1000 * 60 * 10),
      sender: 'other',
      status: 'delivered'
    },
    {
      id: '2',
      text: 'Ça va très bien merci ! Et toi ?',
      timestamp: new Date(Date.now() - 1000 * 60 * 8),
      sender: 'me',
      status: 'read'
    },
    {
      id: '3',
      text: 'Super ! Tu es libre ce soir pour un café ?',
      timestamp: new Date(Date.now() - 1000 * 60 * 5),
      sender: 'other',
      status: 'delivered'
    }
  ],
  '2': [
    {
      id: '4',
      text: 'Salut Thomas ! On se voit demain ?',
      timestamp: new Date(Date.now() - 1000 * 60 * 35),
      sender: 'me',
      status: 'read'
    },
    {
      id: '5',
      text: 'Oui bien sûr ! À quelle heure ?',
      timestamp: new Date(Date.now() - 1000 * 60 * 32),
      sender: 'other',
      status: 'delivered'
    },
    {
      id: '6',
      text: 'Vers 14h ça te va ?',
      timestamp: new Date(Date.now() - 1000 * 60 * 31),
      sender: 'me',
      status: 'read'
    },
    {
      id: '7',
      text: 'Perfect! À demain alors 👋',
      timestamp: new Date(Date.now() - 1000 * 60 * 30),
      sender: 'other',
      status: 'delivered'
    }
  ]
});

const currentChat = computed(() => 
  selectedChatId.value ? chats.value.find(chat => chat.id === selectedChatId.value) : null
);

const currentMessages = computed(() => 
  selectedChatId.value ? messages.value[selectedChatId.value] || [] : []
);

const selectChat = (chatId: string) => {
  selectedChatId.value = chatId;
  // Marquer les messages comme lus
  const chat = chats.value.find(c => c.id === chatId);
  if (chat) {
    chat.unreadCount = 0;
  }
};

const sendMessage = (text: string) => {
  if (!selectedChatId.value) return;
  
  const newMessage: Message = {
    id: Date.now().toString(),
    text,
    timestamp: new Date(),
    sender: 'me',
    status: 'sent'
  };
  
  if (!messages.value[selectedChatId.value]) {
    messages.value[selectedChatId.value] = [];
  }
  
  messages.value[selectedChatId.value].push(newMessage);
  
  // Mettre à jour le dernier message dans la liste des chats
  const chat = chats.value.find(c => c.id === selectedChatId.value);
  if (chat) {
    chat.lastMessage = text;
    chat.timestamp = new Date();
  }
  
  // Simuler la livraison après 1 seconde
  setTimeout(() => {
    newMessage.status = 'delivered';
  }, 1000);
  
  // Simuler la lecture après 3 secondes
  setTimeout(() => {
    newMessage.status = 'read';
  }, 3000);
};

const goBack = () => {
  selectedChatId.value = null;
};

const checkMobile = () => {
  isMobile.value = window.innerWidth <= 768;
};

onMounted(() => {
  checkMobile();
  window.addEventListener('resize', checkMobile);
});

onUnmounted(() => {
  window.removeEventListener('resize', checkMobile);
});
</script>

<style scoped>
.app {
  height: 100vh;
  background: linear-gradient(135deg, 
    rgba(18, 18, 18, 1) 0%, 
    rgba(30, 30, 30, 0.95) 30%,
    rgba(25, 118, 210, 0.1) 70%,
    rgba(18, 18, 18, 1) 100%
  );
  overflow: hidden;
}

.app-container { 
  height: 100%;
  display: flex;
  margin: 0 auto;
  box-shadow: 0 0 40px rgba(0, 0, 0, 0.3);
}

.sidebar {
  width: 340px;
  min-width: 340px;
  transition: transform 0.3s ease;
}

.main-chat {
  flex: 1;
  transition: transform 0.3s ease;
}

.chat-area {
  height: 100%;
}

.welcome-screen {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, 
    rgba(18, 18, 18, 0.9) 0%, 
    rgba(30, 30, 30, 0.8) 50%, 
    rgba(25, 118, 210, 0.05) 100%
  );
  backdrop-filter: blur(15px);
}

.welcome-content {
  text-align: center;
  max-width: 500px;
  padding: 40px;
}

.logo-container {
  margin-bottom: 24px;
}

.app-logo {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 120px;
  height: 120px;
  background: linear-gradient(135deg, #1976D2 0%, #2196F3 100%);
  border-radius: 50%;
  color: white;
  box-shadow: 0 8px 32px rgba(25, 118, 210, 0.3);
  margin: 0 auto 24px;
}

.welcome-content h1 {
  color: #ffffff;
  font-size: 32px;
  font-weight: 300;
  margin: 0 0 16px 0;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}

.welcome-content p {
  color: rgba(255, 255, 255, 0.7);
  font-size: 16px;
  line-height: 1.5;
  margin: 0 0 12px 0;
}

.subtitle {
  color: rgba(255, 255, 255, 0.5) !important;
  font-size: 14px !important;
}

/* Mobile responsive */
@media (max-width: 768px) {

  
  .sidebar {
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
    z-index: 10;
    transform: translateX(0);
  }
  
  .sidebar-hidden {
    transform: translateX(-100%);
  }
  
  
  
  .main-chat-hidden {
    transform: translateX(100%);
  }
  
  .sidebar:not(.sidebar-hidden) + .main-chat {
    transform: translateX(0);
  }
}
</style>