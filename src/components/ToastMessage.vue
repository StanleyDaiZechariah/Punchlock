<template>
  <div class="toast-container">
    <div
      v-for="(toast, i) in toasts"
      :key="i"
      :class="['toast', toast.type]"
    >
      {{ toast.msg }}
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const toasts = ref([])

function showToast(e) {
  const { msg, type = 'info' } = e.detail
  toasts.value.push({ msg, type })
  setTimeout(() => {
    toasts.value.shift()
  }, 2000)
}

onMounted(() => {
  window.addEventListener('show-toast', showToast)
})

onUnmounted(() => {
  window.removeEventListener('show-toast', showToast)
})
</script>

<style scoped>
.toast-container {
  position: fixed;
  top: 30px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1000;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  pointer-events: none;
}
.toast {
  padding: 10px 20px;
  border-radius: 22px;
  font-weight: 600;
  font-size: 0.85rem;
  box-shadow: 0 8px 24px rgba(0,0,0,0.15);
  background: #2d3436;
  color: #fff;
  animation: toast-in 0.35s ease-out, toast-out 0.35s ease-in forwards;
  animation-delay: 0s, 1.6s;
}
.toast.success {
  background: #40c057;
}
.toast.info {
  background: #4dabf7;
}
@keyframes toast-in {
  from { opacity: 0; transform: translateY(-20px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes toast-out {
  from { opacity: 1; transform: translateY(0); }
  to   { opacity: 0; transform: translateY(-15px); }
}
</style>