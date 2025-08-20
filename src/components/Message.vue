<template>
  <div class="message" :class="{ 'message-sent': message.sender === 'me', 'message-received': message.sender === 'other' }">
    <div class="message-bubble">
      <p class="message-text">{{ message.text }}</p>
      <div class="message-footer">
        <span class="message-time">{{ formatTime(message.timestamp) }}</span>
        <div class="message-status" v-if="message.sender === 'me'">
          <svg v-if="message.status === 'sent'" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
          </svg>
          <svg v-else-if="message.status === 'delivered'" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18 7l-1.41-1.41-6.34 6.34 1.41 1.41L18 7zm4.24-1.41L11.66 16.17 7.48 12l-1.41 1.41L11.66 19l12-12-1.42-1.41zM.41 13.41L6 19l1.41-1.41L1.83 12 .41 13.41z"/>
          </svg>
          <svg v-else-if="message.status === 'read'" width="16" height="16" viewBox="0 0 24 24" fill="#1976D2">
            <path d="M18 7l-1.41-1.41-6.34 6.34 1.41 1.41L18 7zm4.24-1.41L11.66 16.17 7.48 12l-1.41 1.41L11.66 19l12-12-1.42-1.41zM.41 13.41L6 19l1.41-1.41L1.83 12 .41 13.41z"/>
          </svg>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Message } from '../types';

interface Props {
  message: Message;
}

defineProps<Props>();

const formatTime = (date: Date) => {
  return date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
};
</script>

<style scoped>
.message {
  margin-bottom: 16px;
  display: flex;
  animation: messageSlide 0.3s ease-out;
}

@keyframes messageSlide {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.message-sent {
  justify-content: flex-end;
}

.message-received {
  justify-content: flex-start;
}

.message-bubble {
  max-width: 70%;
  min-width: 100px;
  padding: 12px 16px;
  border-radius: 18px;
  position: relative;
  word-wrap: break-word;
}

.message-sent .message-bubble {
  background: linear-gradient(135deg, #1976D2 0%, #2196F3 100%);
  color: white;
  border-bottom-right-radius: 6px;
  box-shadow: 0 2px 8px rgba(25, 118, 210, 0.3);
}

.message-received .message-bubble {
  background: rgba(30, 30, 30, 0.8);
  backdrop-filter: blur(10px);
  color: #ffffff;
  border-bottom-left-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}

.message-text {
  margin: 0 0 8px 0;
  font-size: 15px;
  line-height: 1.4;
}

.message-footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 4px;
}

.message-time {
  font-size: 11px;
  opacity: 0.7;
}

.message-sent .message-time {
  color: rgba(255, 255, 255, 0.8);
}

.message-received .message-time {
  color: rgba(255, 255, 255, 0.6);
}

.message-status {
  display: flex;
  align-items: center;
  opacity: 0.8;
}

.message-status svg {
  width: 14px;
  height: 14px;
}
</style>