<template>
  <div class="app-container">
    <ToastMessage />
    <div class="particles-container" ref="particlesRef"></div>

    <header class="app-header">
      <h1 class="app-title"><span class="icon">📋</span>打卡记录</h1>
      <div :class="['streak-badge', { fire: currentStreak >= 7 }]">
        🔥 {{ currentStreak }} 天连续
      </div>
    </header>

    <StatsBar :totalDays="totalDays" :currentStreak="currentStreak" :monthDays="monthDays" />
    <PunchSection :isTodayPunched="isTodayPunched" @punch="handlePunch" />
    <CalendarCard />
    <RecordsCard />
  </div>
</template>

<script setup>
import { provide, ref } from 'vue'
import ToastMessage from './components/ToastMessage.vue'
import StatsBar from './components/StatsBar.vue'
import PunchSection from './components/PunchSection.vue'
import CalendarCard from './components/CalendarCard.vue'
import RecordsCard from './components/RecordsCard.vue'
import { usePunchRecords } from './composables/usePunchRecords.js'

const {
  totalDays,
  currentStreak,
  monthDays,
  isTodayPunched,
  addPunch,
  removeRecord,
  todayStr
} = usePunchRecords()

const particlesRef = ref(null)

function spawnParticles(x, y) {
  if (!particlesRef.value) return
  const emojis = ['🎉','✨','🌟','💫','🎊','🔥','💪','❤️','🎯','⭐']
  for (let i = 0; i < 14; i++) {
    const p = document.createElement('span')
    p.className = 'particle'
    p.textContent = emojis[Math.floor(Math.random() * emojis.length)]
    p.style.left = x + 'px'
    p.style.top = y + 'px'
    const angle = Math.random() * Math.PI * 2
    const dist = 40 + Math.random() * 80
    p.style.setProperty('--dx', `${Math.cos(angle) * dist}px`)
    p.style.setProperty('--dy', `${Math.sin(angle) * dist - 30}px`)
    particlesRef.value.appendChild(p)
    setTimeout(() => p.remove(), 1000)
  }
}

function handlePunch(event) {
  if (isTodayPunched.value) {
    if (confirm('今天已打卡，确定取消吗？')) {
      removeRecord(todayStr.value)
      window.dispatchEvent(new CustomEvent('show-toast', { detail: { msg: '已取消打卡', type: 'info' } }))
    }
    return
  }
  const note = event?.note || ''
  addPunch(note)
  window.dispatchEvent(new CustomEvent('show-toast', { detail: { msg: '打卡成功！🎉', type: 'success' } }))
  if (event?.clientX) spawnParticles(event.clientX, event.clientY)
  else spawnParticles(window.innerWidth / 2, window.innerHeight / 3)
}

provide('punchState', usePunchRecords())
</script>

<style scoped>

</style>