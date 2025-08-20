<template>
  <div class="chat-list">
    <div class="chat-list-header">
      <div class="user-profile">
        <div class="avatar">
          <img src="https://images.pexels.com/photos/1040881/pexels-photo-1040881.jpeg?w=100&h=100&fit=crop&crop=face" alt="Profile" />
        </div>
        <div class="user-info">
          <h3>Masolo</h3>
          <span class="status">En ligne</span>
        </div>
      </div>
      <div class="header-actions">
        <button class="action-btn" @click="showSearch = !showSearch">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
          </svg>
        </button>
        <button class="action-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
          </svg>
        </button>
      </div>
    </div>

    <div class="search-container" v-if="showSearch">
      <input 
        type="text" 
        v-model="searchQuery"
        placeholder="Rechercher une conversation..."
        class="search-input"
        @keyup.esc="showSearch = false"
      />
    </div>

    <div class="chats-container">
      <div 
        v-for="chat in filteredChats" 
        :key="chat.id"
        class="chat-item"
        :class="{ active: selectedChatId === chat.id }"
        @click="$emit('selectChat', chat.id)"
      >
        <div class="chat-avatar">
          <img :src="chat.avatar" :alt="chat.name" />
          <div class="online-indicator" v-if="chat.online"></div>
        </div>
        <div class="chat-content">
          <div class="chat-header">
            <h4 class="chat-name">{{ chat.name }}</h4>
            <span class="chat-time">{{ formatTime(chat.timestamp) }}</span>
          </div>
          <div class="chat-preview">
            <p class="last-message">{{ chat.lastMessage }}</p>
            <div class="chat-badges" v-if="chat.unreadCount > 0">
              <span class="unread-badge">{{ chat.unreadCount }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import type { Chat } from '../types';

// Déclaration des props
interface Props {
  chats: Chat[];
  selectedChatId: string | null;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  selectChat: [chatId: string];
}>();

const showSearch = ref(false);
const searchQuery = ref('');

// computed doit utiliser props.chats
const filteredChats = computed(() => {
  if (!searchQuery.value) return props.chats;
  return props.chats.filter(chat => 
    chat.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
    chat.lastMessage.toLowerCase().includes(searchQuery.value.toLowerCase())
  );
});

const formatTime = (date: Date) => {
  return date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
};
</script>


<style scoped>
.chat-list {
  height: 100%;
  background: linear-gradient(135deg, rgba(25, 118, 210, 0.1) 0%, rgba(18, 18, 18, 0.9) 100%);
  backdrop-filter: blur(10px);
  border-right: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  flex-direction: column;
}

.chat-list-header {
  padding: 16px;
  background: rgba(30, 30, 30, 0.8);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.user-profile {
  display: flex;
  align-items: center;
  gap: 12px;
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  overflow: hidden;
  border: 2px solid rgba(25, 118, 210, 0.5);
}

.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.user-info h3 {
  margin: 0;
  color: #ffffff;
  font-size: 16px;
  font-weight: 600;
}

.status {
  color: rgba(255, 255, 255, 0.7);
  font-size: 12px;
}

.header-actions {
  display: flex;
  gap: 8px;
}

.action-btn {
  background: rgba(25, 118, 210, 0.2);
  border: none;
  border-radius: 50%;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #1976D2;
  transition: all 0.2s ease;
}

.action-btn:hover {
  background: rgba(25, 118, 210, 0.3);
  transform: scale(1.05);
}

.search-container {
  padding: 12px 16px;
  background: rgba(18, 18, 18, 0.5);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.search-input {
  width: 100%;
  background: rgba(30, 30, 30, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  padding: 8px 16px;
  color: #ffffff;
  font-size: 14px;
  outline: none;
  transition: all 0.2s ease;
}

.search-input:focus {
  border-color: #1976D2;
  box-shadow: 0 0 0 2px rgba(25, 118, 210, 0.2);
}

.search-input::placeholder {
  color: rgba(255, 255, 255, 0.5);
}

.chats-container {
  flex: 1;
  overflow-y: auto;
  padding: 8px 0;
}

.chat-item {
  padding: 12px 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  position: relative;
}

.chat-item:hover {
  background: rgba(25, 118, 210, 0.1);
}

.chat-item.active {
  background: rgba(25, 118, 210, 0.2);
  border-left: 3px solid #1976D2;
}

.chat-avatar {
  position: relative;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  overflow: hidden;
  border: 2px solid rgba(255, 255, 255, 0.1);
}

.chat-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.online-indicator {
  position: absolute;
  bottom: 2px;
  right: 2px;
  width: 12px;
  height: 12px;
  background: #4CAF50;
  border-radius: 50%;
  border: 2px solid rgba(18, 18, 18, 0.8);
}

.chat-content {
  flex: 1;
  min-width: 0;
}

.chat-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
}

.chat-name {
  margin: 0;
  color: #ffffff;
  font-size: 16px;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.chat-time {
  color: rgba(255, 255, 255, 0.6);
  font-size: 12px;
  white-space: nowrap;
}

.chat-preview {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.last-message {
  margin: 0;
  color: rgba(255, 255, 255, 0.7);
  font-size: 14px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 1;
}

.unread-badge {
  background: #1976D2;
  color: white;
  border-radius: 10px;
  padding: 2px 8px;
  font-size: 12px;
  font-weight: 600;
  min-width: 20px;
  text-align: center;
}
</style>