import { ref, computed, watch } from 'vue'

const STORAGE_KEY = 'punch-records-v3'

// 全局单例状态，方便组件间共享
const records = ref([])
const calendarYear = ref(new Date().getFullYear())
const calendarMonth = ref(new Date().getMonth() + 1)

// --- 工具函数 ---
function getTodayStr() {
    const d = new Date()
    const y = d.getFullYear()
    const m = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')
    return `${y}-${m}-${day}`
}

function formatDateDisplay(dateStr) {
    const [, month, day] = dateStr.split('-')
    return `${parseInt(month)}月${parseInt(day)}日`
}

function formatTime(ts) {
    const d = new Date(ts)
    const h = String(d.getHours()).padStart(2, '0')
    const m = String(d.getMinutes()).padStart(2, '0')
    return `${h}:${m}`
}

function getDateStr(y, m, d) {
    return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`
}

// --- 数据持久化 ---
function loadRecords() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY)
        if (raw) records.value = JSON.parse(raw)
        if (!Array.isArray(records.value)) records.value = []
    } catch {
        records.value = []
    }
}

function saveRecords() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records.value))
}

watch(records, saveRecords, { deep: true })

// --- 计算属性 ---
const punchedSet = computed(() => new Set(records.value.map(r => r.date)))

const todayStr = computed(() => getTodayStr())
const isTodayPunched = computed(() => punchedSet.value.has(todayStr.value))

const totalDays = computed(() => punchedSet.value.size)

const currentStreak = computed(() => {
    const today = new Date()
    const check = new Date(today)
    if (!isTodayPunched.value) check.setDate(check.getDate() - 1)
    let streak = 0
    while (true) {
        const y = check.getFullYear()
        const m = String(check.getMonth() + 1).padStart(2, '0')
        const d = String(check.getDate()).padStart(2, '0')
        if (punchedSet.value.has(`${y}-${m}-${d}`)) {
            streak++
            check.setDate(check.getDate() - 1)
        } else break
    }
    return streak
})

const monthDays = computed(() => {
    const now = new Date()
    const prefix = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-`
    let count = 0
    punchedSet.value.forEach(date => {
        if (date.startsWith(prefix)) count++
    })
    return count
})

// --- 日历生成 (无年份限制，自然支持8年后) ---
const calendarCells = computed(() => {
    const year = calendarYear.value
    const month = calendarMonth.value
    const firstDay = new Date(year, month - 1, 1)
    const startDayOfWeek = firstDay.getDay()
    const daysInMonth = new Date(year, month, 0).getDate()
    const daysInPrev = new Date(year, month - 1, 0).getDate()

    const cells = []
    // 上月尾巴
    const prevMonth = month === 1 ? 12 : month - 1
    const prevYear = month === 1 ? year - 1 : year
    for (let i = startDayOfWeek - 1; i >= 0; i--) {
        const day = daysInPrev - i
        const ds = getDateStr(prevYear, prevMonth, day)
        cells.push({ day, dateStr: ds, isCurrentMonth: false, isToday: ds === todayStr.value, isPunched: punchedSet.value.has(ds) })
    }
    // 当月
    for (let d = 1; d <= daysInMonth; d++) {
        const ds = getDateStr(year, month, d)
        cells.push({ day: d, dateStr: ds, isCurrentMonth: true, isToday: ds === todayStr.value, isPunched: punchedSet.value.has(ds) })
    }
    // 下月填充至42格
    const remaining = 42 - cells.length
    const nextMonth = month === 12 ? 1 : month + 1
    const nextYear = month === 12 ? year + 1 : year
    for (let d = 1; d <= remaining; d++) {
        const ds = getDateStr(nextYear, nextMonth, d)
        cells.push({ day: d, dateStr: ds, isCurrentMonth: false, isToday: ds === todayStr.value, isPunched: punchedSet.value.has(ds) })
    }
    return cells
})

// --- 操作方法 ---
function addPunch(note) {
    const now = Date.now()
    records.value.unshift({ date: todayStr.value, timestamp: now, note: note.trim() })
}

function removeRecord(dateStr) {
    const idx = records.value.findIndex(r => r.date === dateStr)
    if (idx > -1) records.value.splice(idx, 1)
}

function prevMonth() {
    if (calendarMonth.value === 1) {
        calendarMonth.value = 12
        calendarYear.value--
    } else {
        calendarMonth.value--
    }
}

function nextMonth() {
    if (calendarMonth.value === 12) {
        calendarMonth.value = 1
        calendarYear.value++
    } else {
        calendarMonth.value++
    }
}

function goToToday() {
    const now = new Date()
    calendarYear.value = now.getFullYear()
    calendarMonth.value = now.getMonth() + 1
}

// 导出
export function usePunchRecords() {
    // 初始化加载
    if (records.value.length === 0) loadRecords()

    return {
        records,
        calendarYear,
        calendarMonth,
        todayStr,
        isTodayPunched,
        totalDays,
        currentStreak,
        monthDays,
        calendarCells,
        punchedSet,
        addPunch,
        removeRecord,
        prevMonth,
        nextMonth,
        goToToday,
        formatDateDisplay,
        formatTime
    }
}