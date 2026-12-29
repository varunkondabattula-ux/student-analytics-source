export const PASS_MARK = 40
export const average = (list) =>
  list.length ? Math.round((list.reduce((t, s) => t + s.marks, 0) / list.length) * 10) / 10 : 0
export const filterStudents = (list, dept, sem) =>
  list.filter((s) => (dept === 'All' || s.department === dept) &&
    (sem === 'All' || s.semester === Number(sem)))
const groupAverage = (list, key) =>
  [...new Set(list.map((s) => s[key]))].sort().map((value) => ({
    name: value, average: average(list.filter((s) => s[key] === value)) }))
export const byDepartment = (list) => groupAverage(list, 'department')
export const bySemester = (list) => groupAverage(list, 'semester')
export const passFail = (list) => [
  { name: 'Pass', value: list.filter((s) => s.marks >= PASS_MARK).length },
  { name: 'Fail', value: list.filter((s) => s.marks < PASS_MARK).length }]
