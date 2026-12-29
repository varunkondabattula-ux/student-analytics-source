import { useEffect, useState } from 'react'
import { DeptBar, PassPie, SemesterLine } from './components/Charts.jsx'
import StudentTable from './components/StudentTable.jsx'
import { PASS_MARK, filterStudents, byDepartment, bySemester, passFail } from './stats.js'

export default function App({ url = '/students.json' }) {
  const [students, setStudents] = useState([])
  const [status, setStatus] = useState('loading')
  const [dept, setDept] = useState('All')
  const [sem, setSem] = useState('All')
  const [drill, setDrill] = useState(null)

  useEffect(() => {
    fetch(url)
      .then((res) => { if (!res.ok) throw new Error(res.status); return res.json() })
      .then((data) => { setStudents(data); setStatus('success') })
      .catch(() => setStatus('error'))
  }, [url])

  if (status === 'loading') return <p className="msg">Loading student data...</p>
  if (status === 'error') return <p className="msg">Error: could not load student data.</p>

  const rows = filterStudents(students, dept, sem)
  const picker = (label, value, set, key) => (
    <label>{label} <select value={value} onChange={(e) => { set(e.target.value); setDrill(null) }}>
      <option>All</option>
      {[...new Set(students.map((s) => s[key]))].map((o) => <option key={o}>{o}</option>)}
    </select></label>)
  const choose = (label, test) => setDrill({ label, test })
  const shown = drill ? rows.filter(drill.test) : rows

  return (<main><h1>Student Performance Analytics</h1>
    {picker('Department', dept, setDept, 'department')}
    {picker('Semester', sem, setSem, 'semester')}
    {rows.length === 0 ? <p className="msg">No records found.</p> : (<>
      <div className="grid">
        <DeptBar data={byDepartment(rows)}
          onSelect={(n) => choose('Department ' + n, (s) => s.department === n)} />
        <PassPie data={passFail(rows)}
          onSelect={(n) => choose(n + ' students', (s) => (s.marks >= PASS_MARK) === (n === 'Pass'))} />
        <SemesterLine data={bySemester(rows)}
          onSelect={(n) => choose('Semester ' + n, (s) => s.semester === n)} />
      </div>
      <h2>{drill ? 'Drill-down: ' + drill.label : 'All records'} ({shown.length})</h2>
      {drill && <button onClick={() => setDrill(null)}>Clear drill-down</button>}
      <StudentTable rows={shown} />
    </>)}
  </main>)
}
