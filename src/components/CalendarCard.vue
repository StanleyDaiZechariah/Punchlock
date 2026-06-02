<template>
  <div class="calendar-card">
    <div class="calendar-header">
      <button class="nav-btn" @click="prevMonth">◀</button>
      <span class="month-label" @click="goToToday">
        {{ calendarYear }} 年 {{ calendarMonth }} 月
      </span>
      <button class="nav-btn" @click="nextMonth">▶</button>
      <button
        :class="['today-btn', { hidden: isCurrentMonth }]"
        @click="goToToday"
      >
        回到今天
      </button>
    </div>
    <div class="weekdays">
      <span>日</span><span>一</span><span>二</span><span>三</span>
      <span>四</span><span>五</span><span>六</span>
    </div>
    <div class="calendar-grid">
      <div
        v-for="(cell, idx) in cells"
        :key="idx"
        :class="['cell', {
          'other-month': !cell.isCurrentMonth,
          'today': cell.isToday,
          'punched': cell.isPunched
        }]"
        :title="cell.dateStr"
        @click="handleCellClick(cell)"
      >
        {{ cell.day }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { inject, computed } from 'vue'

const punch = inject('punchState')

const {
  calendarYear,
  calendarMonth,
  calendarCells,
  prevMonth,
  nextMonth,
  goToToday,
  removeRecord,
  todayStr,
  isTodayPunched
} = punch

const cells = computed(() => calendarCells.value)

const isCurrentMonth = computed(() => {
  const now = new Date()
  return calendarYear.value === now.getFullYear() &&
         calendarMonth.value === now.getMonth() + 1
})

const emit = defineEmits(['punch'])

function handleCellClick(cell) {
  if (!cell.isCurrentMonth && !cell.isToday) return

  // 已打卡的日期 → 删除确认
  if (cell.isPunched) {
    const msg = cell.isToday
      ? '确定要取消今天的打卡记录吗？'
      : `确定要删除 ${cell.dateStr} 的记录吗？`
    if (window.confirm(msg)) {
      removeRecord(cell.dateStr)
      window.dispatchEvent(
        new CustomEvent('show-toast', {
          detail: { msg: cell.isToday ? '已取消今日打卡' : '已删除记录', type: 'info' }
        })
      )
    }
    return
  }

  // 未打卡且是今天 → 触发打卡（通过父组件）
  if (cell.isToday) {
    emit('punch')
  }
}
</script>

<style scoped>
.calendar-card {
  background: var(--card-bg);
  border-radius: var(--radius);
  padding: 16px;
  box-shadow: var(--shadow);
}
.calendar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}
.month-label {
  font-weight: 700;
  font-size: 1rem;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 6px;
  transition: 0.2s;
}
.month-label:hover { background: #f8f9fa; }
.nav-btn {
  width: 34px; height: 34px;
  border-radius: 50%;
  border: 1.5px solid var(--border);
  background: #fff;
  cursor: pointer;
  font-size: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
}
.nav-btn:hover { background: #f8f9fa; }
.today-btn {
  font-size: 0.75rem;
  padding: 5px 12px;
  border-radius: 14px;
  border: 1.5px solid var(--primary-light);
  background: #fff;
  color: var(--primary-dark);
  cursor: pointer;
  font-weight: 600;
  white-space: nowrap;
}
.today-btn.hidden { opacity: 0; pointer-events: none; }
.weekdays {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  text-align: center;
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--text-muted);
  margin-bottom: 4px;
}
.weekdays span:first-child,
.weekdays span:last-child { color: #ff8787; }
.calendar-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 3px;
  text-align: center;
}
.cell {
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  color: var(--text);
  max-width: 44px;
  max-height: 44px;
  margin: 0 auto;
}
.cell:hover { background: #f1f3f5; }
.cell.other-month {
  color: #d5d8dc;
  pointer-events: none;
}
.cell.today {
  font-weight: 800;
  color: var(--primary);
  box-shadow: inset 0 0 0 2.5px var(--primary-light);
  background: #fff5f5;
}
.cell.punched {
  background: var(--success-light);
  color: #2b8a3e;
  font-weight: 700;
  position: relative;
}
.cell.punched::after {
  content: '';
  position: absolute;
  bottom: 3px;
  width: 5px; height: 5px;
  border-radius: 50%;
  background: #40c057;
}
.cell.today.punched {
  background: #40c057;
  color: #fff;
  box-shadow: 0 0 0 3px rgba(81,207,102,0.35);
}
.cell.today.punched::after {
  background: #fff;
  bottom: 2px;
  width: 4px; height: 4px;
}
</style>