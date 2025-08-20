<template>
  <div class="chat-window">
    <div class="chat-header">
      <button class="back-btn" @click="$emit('back')" v-if="showBackButton">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
        </svg>
      </button>
      
      <div class="contact-info" v-if="currentChat">
        <div class="contact-avatar">
          <img :src="currentChat.avatar" :alt="currentChat.name" />
          <div class="online-indicator" v-if="currentChat.online"></div>
        </div>
        <div class="contact-details">
          <h3 class="contact-name">{{ currentChat.name }}</h3>
          <span class="contact-status">
            {{ currentChat.online ? 'En ligne' : 'Vu pour la dernière fois récemment' }}
          </span>
        </div>
      </div>

      <div class="chat-actions">
        <button class="action-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/>
          </svg>
        </button>
        <button class="action-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"/>
          </svg>
        </button>
        <button class="action-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
          </svg>
        </button>
      </div>
    </div>

    <div class="messages-container" ref="messagesContainer">
      <div class="messages-wrapper">
        <div class="date-separator" v-if="messages.length > 0">
          <span>Aujourd'hui</span>
        </div>
        <Message 
          v-for="message in messages" 
          :key="message.id" 
          :message="message"
        />
      </div>
    </div>

    <MessageInput @sendMessage="handleSendMessage" />
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick, watch } from 'vue';
import Message from './Message.vue';
import MessageInput from './MessageInput.vue';
import type { Chat, Message as MessageType } from '../types';

interface Props {
  currentChat: Chat | null;
  messages: MessageType[];
  showBackButton?: boolean;
}

const props = defineProps<Props>();
const emit = defineEmits<{
  sendMessage: [text: string];
  back: [];
}>();

const messagesContainer = ref<HTMLElement>();

const scrollToBottom = async () => {
  await nextTick();
  if (messagesContainer.value) {
    messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight;
  }
};

const handleSendMessage = (text: string) => {
  emit('sendMessage', text);
  scrollToBottom();
};

watch(() => props.messages, () => {
  scrollToBottom();
}, { deep: true });
</script>

<style scoped>
.chat-window {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: linear-gradient(135deg, 
    rgba(18, 18, 18, 0.95) 0%, 
    rgba(30, 30, 30, 0.9) 50%, 
    rgba(25, 118, 210, 0.1) 100%
  );
  backdrop-filter: blur(15px);
}

.chat-header {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  background: rgba(30, 30, 30, 0.9);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  gap: 12px;
}

.back-btn {
  background: none;
  border: none;
  color: rgba(255, 255, 255, 0.8);
  cursor: pointer;
  padding: 8px;
  border-radius: 50%;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.back-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  color: #1976D2;
}

.contact-info {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
}

.contact-avatar {
  position: relative;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  overflow: hidden;
  border: 2px solid rgba(25, 118, 210, 0.5);
}

.contact-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.online-indicator {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 12px;
  height: 12px;
  background: #4CAF50;
  border-radius: 50%;
  border: 2px solid rgba(30, 30, 30, 0.9);
}

.contact-name {
  margin: 0;
  color: #ffffff;
  font-size: 16px;
  font-weight: 600;
}

.contact-status {
  color: rgba(255, 255, 255, 0.6);
  font-size: 12px;
}

.chat-actions {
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
  color: rgba(255, 255, 255, 0.8);
  transition: all 0.2s ease;
}

.action-btn:hover {
  background: rgba(25, 118, 210, 0.3);
  color: #1976D2;
  transform: scale(1.05);
}

.messages-container {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  position: relative;
}

.messages-wrapper {
  display: flex;
  flex-direction: column;
}

.date-separator {
  display: flex;
  justify-content: center;
  margin: 16px 0;
}

.date-separator span {
  background: rgba(30, 30, 30, 0.8);
  backdrop-filter: blur(10px);
  color: rgba(255, 255, 255, 0.6);
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

/* Scrollbar styling */
.messages-container::-webkit-scrollbar {
  width: 6px;
}

.messages-container::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 3px;
}

.messages-container::-webkit-scrollbar-thumb {
  background: rgba(25, 118, 210, 0.3);
  border-radius: 3px;
}

.messages-container::-webkit-scrollbar-thumb:hover {
  background: rgba(25, 118, 210, 0.5);
}
</style>