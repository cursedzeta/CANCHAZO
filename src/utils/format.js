const MONTH_NAMES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre']
const MONTH_SHORT = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic']
const DAY_NAMES = ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb']

export function formatDate(dateStr) {
  if (!dateStr) return ''
  const [year, month, day] = dateStr.split('-')
  return `${day}/${month}/${year}`
}

export function formatDateShort(dateStr) {
  if (!dateStr) return ''
  const [year, month, day] = dateStr.split('-')
  return `${day}/${month}`
}

export function formatDateLong(dateStr) {
  if (!dateStr) return ''
  const [year, month, day] = dateStr.split('-')
  const d = new Date(parseInt(year), parseInt(month) - 1, parseInt(day))
  return `${DAY_NAMES[d.getDay()]} ${parseInt(day)} de ${MONTH_NAMES[d.getMonth()]} ${year}`
}

export function formatMonthYear(year, month) {
  return `${MONTH_SHORT[month]} ${year}`
}

export function formatPrice(n) {
  return `$${n.toLocaleString('es-AR')}/hs`
}

export function generateBookingCode(courtId) {
  const num = Math.floor(Math.random() * 9000 + 1000)
  return `#CC-${String(courtId).padStart(2, '0')}${num}`
}
