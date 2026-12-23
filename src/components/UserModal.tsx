import { useState, type FormEvent } from 'react'
import type { User } from '../domain/User'
import { createUser, updateUser } from '../services/userService'

interface UserModalProps {
  isOpen: boolean
  onClose: () => void
  onUserSaved: () => void
  userToEdit?: User | null
}

export function UserModal({ isOpen, onClose, onUserSaved, userToEdit }: UserModalProps) {
  const [formData, setFormData] = useState<User>(() => userToEdit || {
    nombre: '',
    fecha_nacimiento: '',
    profesion: '',
    nacionalidad: '',
    telefono: '',
    correo: '',
    sueldo: 0,
  })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  if (!isOpen) return null

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setError(null)
    try {
      if (userToEdit && userToEdit.id !== undefined) {
        await updateUser(userToEdit.id, formData)
      } else {
        await createUser(formData)
      }
      setSubmitting(false)
      onUserSaved()
      onClose()
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Error al guardar usuario'
      setError(message)
      setSubmitting(false)
    }
  }

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>{userToEdit ? 'Actualizar Usuario' : 'Crear Nuevo Usuario'}</h2>
        {error && <p className="error-text">{error}</p>}
        <form onSubmit={handleSubmit} className="user-form">
          <div className="form-group">
            <label>Nombre:</label>
            <input
              type="text"
              required
              value={formData.nombre || ''}
              onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Fecha de Nacimiento:</label>
            <input
              type="date"
              value={formData.fecha_nacimiento || ''}
              onChange={(e) => setFormData({ ...formData, fecha_nacimiento: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Profesión:</label>
            <input
              type="text"
              value={formData.profesion || ''}
              onChange={(e) => setFormData({ ...formData, profesion: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Nacionalidad:</label>
            <input
              type="text"
              value={formData.nacionalidad || ''}
              onChange={(e) => setFormData({ ...formData, nacionalidad: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Teléfono:</label>
            <input
              type="text"
              value={formData.telefono || ''}
              onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Correo:</label>
            <input
              type="email"
              required
              value={formData.correo || ''}
              onChange={(e) => setFormData({ ...formData, correo: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Sueldo:</label>
            <input
              type="number"
              step="0.01"
              value={formData.sueldo ?? 0}
              onChange={(e) => setFormData({ ...formData, sueldo: parseFloat(e.target.value) || 0 })}
            />
          </div>
          <div className="modal-actions">
            <button type="button" onClick={onClose} className="btn-secondary">
              Cancelar
            </button>
            <button type="submit" disabled={submitting} className="btn-primary">
              {submitting ? 'Guardando...' : 'Guardar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
