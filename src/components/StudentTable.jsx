import { PASS_MARK } from '../stats.js'
export default function StudentTable({ rows }) {
  return (<table><thead><tr>
      {['ID', 'Name', 'Department', 'Semester', 'Marks', 'Result'].map((h) => <th key={h}>{h}</th>)}
    </tr></thead><tbody>
      {rows.map((s) => (<tr key={s.id}><td>{s.id}</td><td>{s.name}</td><td>{s.department}</td>
        <td>{s.semester}</td><td>{s.marks}</td><td>{s.marks >= PASS_MARK ? 'Pass' : 'Fail'}</td></tr>))}
    </tbody></table>)
}
