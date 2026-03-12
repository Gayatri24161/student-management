import './App.css'
import { useEffect, useMemo, useState } from 'react'
import Modal from './components/Modal'
import StudentForm from './components/StudentForm'
import StudentsTable from './components/StudentsTable'
import { seedStudents } from './data/seedStudents'
import { exportStudentsToExcel } from './utils/exportExcel'

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [students, setStudents] = useState([])
  const [filterText, setFilterText] = useState('')

  const [addOpen, setAddOpen] = useState(false)
  const [editStudent, setEditStudent] = useState(null)
  const [deleteStudent, setDeleteStudent] = useState(null)

  useEffect(() => {
    const t = setTimeout(() => {
      setStudents(seedStudents)
      setIsLoading(false)
    }, 900)
    return () => clearTimeout(t)
  }, [])

  const filtered = useMemo(() => {
    const q = filterText.trim().toLowerCase()
    if (!q) return students
    return students.filter((s) => (s.name + ' ' + s.email).toLowerCase().includes(q))
  }, [students, filterText])

  const createId = () => {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID()
    return `s-${Date.now()}-${Math.random().toString(16).slice(2)}`
  }

  const addStudent = (values) => {
    const next = { id: createId(), ...values }
    setStudents((s) => [next, ...s])
    setAddOpen(false)
  }

  const updateStudent = (values) => {
    setStudents((list) => list.map((s) => (s.id === editStudent.id ? { ...s, ...values } : s)))
    setEditStudent(null)
  }

  const confirmDelete = () => {
    setStudents((list) => list.filter((s) => s.id !== deleteStudent.id))
    setDeleteStudent(null)
  }

  return (
    <>
      <div className="page">
        <header className="topbar">
          <div>
            <div className="title">Students</div>
            <div className="subtitle">Frontend-only CRUD (in-memory) with Excel export</div>
          </div>

          <div className="toolbar">
            <div className="search">
              <input
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
                placeholder="Filter by name or email…"
              />
              {filterText ? (
                <button className="btn btnGhost btnSmall" type="button" onClick={() => setFilterText('')}>
                  Clear
                </button>
              ) : null}
            </div>

            <div className="btnGroup">
              <button
                className="btn btnSmall"
                type="button"
                onClick={() => exportStudentsToExcel(filtered, { fileBaseName: 'students-filtered' })}
                disabled={filtered.length === 0}
              >
                Download filtered
              </button>
              <button
                className="btn btnSmall"
                type="button"
                onClick={() => exportStudentsToExcel(students, { fileBaseName: 'students-all' })}
                disabled={students.length === 0}
              >
                Download all
              </button>
              <button className="btn btnPrimary" type="button" onClick={() => setAddOpen(true)}>
                + Add student
              </button>
            </div>
          </div>
        </header>

        <main className="card">
          {isLoading ? (
            <div className="loading">
              <div className="spinner" />
              <div>
                <div className="loadingTitle">Loading students…</div>
                <div className="loadingHint">Simulating an API call.</div>
              </div>
            </div>
          ) : (
            <>
              <div className="metaRow">
                <div className="meta">
                  Showing <b>{filtered.length}</b> of <b>{students.length}</b>
                </div>
              </div>

              <StudentsTable
                students={filtered}
                onEdit={(s) => setEditStudent(s)}
                onDelete={(s) => setDeleteStudent(s)}
              />
            </>
          )}
        </main>
      </div>

      <Modal title="Add student" open={addOpen} onClose={() => setAddOpen(false)}>
        <StudentForm submitLabel="Add" onSubmit={addStudent} onCancel={() => setAddOpen(false)} />
      </Modal>

      <Modal title="Edit student" open={Boolean(editStudent)} onClose={() => setEditStudent(null)}>
        <StudentForm
          initialValues={editStudent}
          submitLabel="Save changes"
          onSubmit={updateStudent}
          onCancel={() => setEditStudent(null)}
        />
      </Modal>

      <Modal
        title="Confirm delete"
        open={Boolean(deleteStudent)}
        onClose={() => setDeleteStudent(null)}
        footer={
          <div className="rowEnd">
            <button className="btn btnGhost" type="button" onClick={() => setDeleteStudent(null)}>
              Cancel
            </button>
            <button className="btn btnDanger" type="button" onClick={confirmDelete}>
              Delete
            </button>
          </div>
        }
      >
        <div className="confirm">
          <div className="confirmTitle">Delete this student?</div>
          <div className="confirmBody">
            This will permanently remove <b>{deleteStudent?.name}</b> ({deleteStudent?.email}) from the table.
          </div>
        </div>
      </Modal>
    </>
  )
}

export default App
