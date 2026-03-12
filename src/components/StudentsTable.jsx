export default function StudentsTable({ students, onEdit, onDelete }) {
  if (!students || students.length === 0) {
    return (
      <div className="empty">
        <div className="emptyTitle">No students found</div>
        <div className="emptyHint">Try clearing the filter or add a new student.</div>
      </div>
    )
  }

  return (
    <div className="tableWrap">
      <table className="table">
        <thead>
          <tr>
            <th style={{ width: '30%' }}>Name</th>
            <th>Email</th>
            <th style={{ width: 90 }}>Age</th>
            <th style={{ width: 170, textAlign: 'right' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td className="cellStrong">{s.name}</td>
              <td className="cellMono">{s.email}</td>
              <td>{s.age}</td>
              <td style={{ textAlign: 'right' }}>
                <div className="actions">
                  <button className="btn btnSmall" type="button" onClick={() => onEdit?.(s)}>
                    Edit
                  </button>
                  <button className="btn btnSmall btnDanger" type="button" onClick={() => onDelete?.(s)}>
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

