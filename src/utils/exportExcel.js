import * as XLSX from 'xlsx'

function safeFileName(name) {
  return String(name).replace(/[\\/:*?"<>|]+/g, '-')
}

export function exportStudentsToExcel(students, { fileBaseName = 'students' } = {}) {
  const rows = (students ?? []).map((s) => ({
    Name: s.name,
    Email: s.email,
    Age: s.age,
  }))

  const wb = XLSX.utils.book_new()
  const ws = XLSX.utils.json_to_sheet(rows)
  XLSX.utils.book_append_sheet(wb, ws, 'Students')

  const stamp = new Date().toISOString().slice(0, 10)
  XLSX.writeFile(wb, `${safeFileName(fileBaseName)}-${stamp}.xlsx`)
}

