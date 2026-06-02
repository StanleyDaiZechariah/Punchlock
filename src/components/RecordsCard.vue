<template>
  <div class="records-card">
    <div class="title-row">
      <span class="title">📝 最近打卡记录</span>
      <span class="count">{{ recentList.length }}条</span>
    </div>
    <div v-if="recentList.length === 0" class="empty-state">
      <span class="empty-icon">🌱</span>
      <p>还没有打卡记录<br>点击上方按钮开始打卡吧！</p>
    </div>
    <div
      v-for="item in recentList"
      :key="item.date"
      class="record-item"
    >
      <span class="date">{{ item.displayDate }}</span>
      <span :class="['note', { empty: !item.note }]">
        {{ item.note || '无备注' }}
      </span>
      <span class="time">{{ item.time }}</span>
      <button class="delete-btn" @click="handleDelete(item.date)">🗑️</button>
    </div>
  </div>
</template>

<script setup>
import { inject, computed } from 'vue'

const punch = inject('punchState')
const { records, removeRecord, formatDateDisplay, formatTime } = punch

const recentList = computed(() => {
  return records.value
    .slice()
    .sort((a, b) => b.timestamp - a.timestamp)
    .slice(0, 20)
    .map(r => ({
      date: r.date,
      displayDate: formatDateDisplay(r.date),
      time: formatTime(r.timestamp),
      note: r.note
    }))
})

function handleDelete(dateStr) {
  if (confirm('确定要删除这条打卡记录吗？')) {
    removeRecord(dateStr)
    window.dispatchEvent(
      new CustomEvent('show-toast', {
        detail: { msg: '记录已删除', type: 'info' }
      })
    )
  }
}
</script>

<style scoped>
.records-card {
  background: var(--card-bg);
  border-radius: var(--radius);
  padding: 16px;
  box-shadow: var(--shadow);
}
.title-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}
.title {
  font-weight: 700;
  font-size: 0.9rem;
  color: var(--text);
}
.count {
  font-size: 0.7rem;
  background: #f1f3f5;
  padding: 2px 10px;
  border-radius: 10px;
  color: var(--text-secondary);
}
.record-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  border-radius: 8px;
  transition: 0.2s;
  border: 1.5px solid transparent;
  margin-bottom: 4px;
}
.record-item:hover {
  background: #fafbfc;
  border-color: #f1f3f5;
}
.date {
  font-weight: 600;
  font-size: 0.85rem;
  color: var(--text);
  min-width: 60px;
}
.note {
  flex: 1;
  font-size: 0.85rem;
  color: var(--text-secondary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.note.empty {
  color: #d5d8dc;
  font-style: italic;
}
.time {
  font-size: 0.7rem;
  color: var(--text-muted);
}
.delete-btn {
  width: 30px; height: 30px;
  border-radius: 50%;
  border: none;
  background: transparent;
  cursor: pointer;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #c0c7cc;
}
.delete-btn:hover {
  background: #fff5f5;
  color: var(--primary);
}
.empty-state {
  text-align: center;
  padding: 30px 20px;
  color: var(--text-muted);
}
.empty-icon { font-size: 3rem; display: block; margin-bottom: 10px; }
</style>