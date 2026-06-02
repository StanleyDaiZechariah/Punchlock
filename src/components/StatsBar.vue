<template>
  <div class="stats-row">
    <div class="stat-card">
      <span class="stat-icon">📊</span>
      <div class="stat-number">{{ totalDays }}</div>
      <div class="stat-label">总打卡天数</div>
    </div>
    <div class="stat-card accent-green">
      <span class="stat-icon">🔥</span>
      <div class="stat-number">{{ currentStreak }}</div>
      <div class="stat-label">连续打卡</div>
    </div>
    <div class="stat-card accent-blue">
      <span class="stat-icon">📅</span>
      <div class="stat-number">{{ monthDays }}</div>
      <div class="stat-label">本月打卡</div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  totalDays: { type: Number, required: true },
  currentStreak: { type: Number, required: true },
  monthDays: { type: Number, required: true }
})
</script>

<style scoped>
.stats-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}
.stat-card {
  background: var(--card-bg);
  border-radius: var(--radius-sm);
  padding: 14px 10px;
  text-align: center;
  box-shadow: var(--shadow);
  transition: 0.25s;
  border: 1.5px solid transparent;
}
.stat-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}
.stat-number {
  font-size: 1.8rem;
  font-weight: 800;
  color: var(--primary);
  line-height: 1.2;
}
.stat-label {
  font-size: 0.75rem;
  color: var(--text-secondary);
  margin-top: 4px;
}
.accent-green .stat-number { color: #40c057; }
.accent-blue .stat-number { color: #4dabf7; }
.stat-icon { font-size: 1.4rem; display: block; margin-bottom: 2px; }
</style>