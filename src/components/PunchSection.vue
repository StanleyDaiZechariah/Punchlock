<template>
  <div :class="['punch-section', { 'has-punched': isTodayPunched }]">
    <div class="today-label">📌 今日打卡 · {{ displayDate }}</div>
    <button :class="['punch-btn', { punched: isTodayPunched }]" @click="handleClick">
      <span class="btn-icon">{{ isTodayPunched ? '✅' : '✊' }}</span>
      {{ isTodayPunched ? '今日已打卡 · 点击取消' : '点击打卡' }}
    </button>
    <div class="note-row">
      <input
        v-model="note"
        class="note-input"
        placeholder="写一句备注吧（可选）💬"
        maxlength="60"
        @keyup.enter="handleClick"
      />
    </div>
  </div >
</template >

<script setup>
import { ref } from 'vue'
import { usePunchRecords } from '../composables/usePunchRecords.js'

const { isTodayPunched, formatDateDisplay, todayStr } = usePunchRecords()
const note = ref('')
const displayDate = formatDateDisplay(todayStr.value)

const emit = defineEmits(['punch'])
function handleClick(event) {
  emit('punch', { note: note.value, clientX: event.clientX, clientY: event.clientY })
  note.value = ''
}
</script>

<style scoped>
.punch-section { background: var(--card-bg); border-radius: var(--radius); padding: 18px; box-shadow: var(--shadow); }
.today-label { font-size: 0.8rem; color: var(--text-secondary); margin-bottom: 12px; }
.punch-btn {
  width: 100%; padding: 16px; border: none; border-radius: 8px;
  background: linear-gradient(135deg, var(--primary), var(--primary-light));
  color: #fff; font-size: 1.15rem; font-weight: 700; cursor: pointer;
}
.punch-btn.punched { background: linear-gradient(135deg, #51cf66, #69db7c); }
.note-row { margin-top: 12px; }
.note-input {
  width: 100%; padding: 10px; border: 1px solid var(--border); border-radius: 8px;
}
</style>