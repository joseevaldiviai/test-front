import { useEffect, useState } from 'react'
import type { User } from './domain/User'
import { getUsers, deleteUser } from './services/userService'
import { UserModal } from './components/UserModal'
import './App.css'

function App() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false)
  const [selectedUser, setSelectedUser] = useState<User | null>(null)

  const loadUsers = () => {
    getUsers()
      .then((data) => {
        setUsers(data)
        setLoading(false)
        setError(null)
      })
      .catch((err) => {
        const message = err instanceof Error ? err.message : 'Error al cargar usuarios'
        setError(message)
        setLoading(false)
      })
  }

  useEffect(() => {
    loadUsers()
  }, [])

  const handleDelete = async (id?: number | string) => {
    if (id === undefined) return
    if (window.confirm('¿Estás seguro de que deseas eliminar este usuario?')) {
      try {
        await deleteUser(id)
        loadUsers()
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Error al eliminar usuario'
        setError(message)
      }
    }
  }

  const handleOpenCreateModal = () => {
    setSelectedUser(null)
    setIsModalOpen(true)
  }

  const handleOpenEditModal = (user: User) => {
    setSelectedUser(user)
    setIsModalOpen(true)
  }

  return (
    <div className="container">
      <h1>Usuarios</h1>
      <button
        type="button"
        className="create-link"
        onClick={handleOpenCreateModal}
      >
        Crear nuevo usuario
      </button>

      {loading && <p>Cargando usuarios...</p>}
      {error && <p className="error-text">Error: {error}</p>}

      {!loading && !error && (
        <div>
          {users.length === 0 ? (
            <p>No hay usuarios registrados.</p>
          ) : (
            <table className="user-table">
              <thead>
                <tr className="table-header-row">
                  <th className="table-header-cell">Nombre</th>
                  <th className="table-header-cell">Correo</th>
                  <th className="table-header-cell">Profesión</th>
                  <th className="table-header-cell">Sueldo</th>
                  <th className="table-header-cell">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user, index) => (
                  <tr key={user.id || index} className="table-row">
                    <td className="user-cell">{user.nombre || 'Sin nombre'}</td>
                    <td className="user-cell">{user.correo || 'N/A'}</td>
                    <td className="user-cell">{user.profesion || 'N/A'}</td>
                    <td className="user-cell">{user.sueldo ?? 'N/A'}</td>
                    <td className="action-links-cell">
                      <button
                        type="button"
                        className="action-link"
                        onClick={() => handleOpenEditModal(user)}
                      >
                        Actualizar
                      </button>
                      <button
                        type="button"
                        className="action-link action-link-danger"
                        onClick={() => handleDelete(user.id)}
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      <UserModal
        key={selectedUser ? selectedUser.id : 'new'}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setSelectedUser(null)
        }}
        onUserSaved={loadUsers}
        userToEdit={selectedUser}
      />
    </div>
  )
}

export default App
