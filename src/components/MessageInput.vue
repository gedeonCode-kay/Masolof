<template>
  <div class="message-input-container">
    <div class="input-wrapper">
      <button class="attachment-btn">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M16.5 6v11.5c0 2.21-1.79 4-4 4s-4-1.79-4-4V5a2.5 2.5 0 0 1 5 0v10.5c0 .55-.45 1-1 1s-1-.45-1-1V6H10v9.5a2.5 2.5 0 0 0 5 0V5c0-2.21-1.79-4-4-4S7 2.79 7 5v12.5c0 3.31 2.69 6 6 6s6-2.69 6-6V6h-2.5z"/>
        </svg>
      </button>
      
      <div class="text-input-container">
        <textarea
          ref="textareaRef"
          v-model="messageText"
          @keydown="handleKeydown"
          @input="adjustHeight"
          placeholder="Tapez votre message..."
          class="message-textarea"
          rows="1"
        ></textarea>
      </div>

      <button class="emoji-btn">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z"/>
        </svg>
      </button>

      <button 
        class="send-btn" 
        :class="{ 'send-btn-active': messageText.trim() }"
        @click="sendMessage"
        :disabled="!messageText.trim()"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick } from 'vue';

const emit = defineEmits<{
  sendMessage: [text: string];
}>();

const messageText = ref('');
const textareaRef = ref<HTMLTextAreaElement>();

const adjustHeight = async () => {
  await nextTick();
  if (textareaRef.value) {
    textareaRef.value.style.height = 'auto';
    textareaRef.value.style.height = Math.min(textareaRef.value.scrollHeight, 120) + 'px';
  }
};

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    sendMessage();
  }
};

const sendMessage = () => {
  if (messageText.value.trim()) {
    emit('sendMessage', messageText.value.trim());
    messageText.value = '';
    adjustHeight();
  }
};
</script>

<style scoped>
.message-input-container {
  background: rgba(18, 18, 18, 0.9);
  backdrop-filter: blur(20px);
  padding: 12px 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.input-wrapper {
  display: flex;
  align-items: flex-end;
  gap: 8px;
  background: rgba(30, 30, 30, 0.8);
  border-radius: 24px;
  padding: 8px 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.2s ease;
}

.input-wrapper:focus-within {
  border-color: rgba(25, 118, 210, 0.5);
  box-shadow: 0 0 0 2px rgba(25, 118, 210, 0.1);
}

.attachment-btn,
.emoji-btn {
  background: none;
  border: none;
  color: rgba(255, 255, 255, 0.6);
  cursor: pointer;
  padding: 8px;
  border-radius: 50%;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.attachment-btn:hover,
.emoji-btn:hover {
  color: #1976D2;
  background: rgba(25, 118, 210, 0.1);
  transform: scale(1.1);
}

.text-input-container {
  flex: 1;
  display: flex;
  align-items: center;
}

.message-textarea {
  width: 100%;
  background: transparent;
  border: none;
  outline: none;
  color: #ffffff;
  font-size: 15px;
  line-height: 1.4;
  resize: none;
  min-height: 20px;
  max-height: 120px;
  font-family: inherit;
  padding: 4px 0;
}

.message-textarea::placeholder {
  color: rgba(255, 255, 255, 0.5);
}

.send-btn {
  background: rgba(25, 118, 210, 0.3);
  border: none;
  color: rgba(255, 255, 255, 0.6);
  cursor: pointer;
  padding: 8px;
  border-radius: 50%;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transform: scale(0.9);
}

.send-btn-active {
  background: linear-gradient(135deg, #1976D2 0%, #2196F3 100%);
  color: white;
  transform: scale(1);
  box-shadow: 0 2px 8px rgba(25, 118, 210, 0.3);
}

.send-btn:hover:not(:disabled) {
  transform: scale(1.1);
}

.send-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>