import type { User } from '../domain/User'

export async function getUsers(): Promise<User[]> {
  const res = await fetch('/api/v1/usuarios/')
  if (!res.ok) {
    throw new Error('Error al cargar usuarios')
  }
  return res.json()
}

export async function createUser(userData: User): Promise<User> {
  const res = await fetch('/api/v1/usuarios/', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userData),
  })
  if (!res.ok) {
    throw new Error('Error al crear usuario')
  }
  return res.json()
}

export async function updateUser(id: number | string, userData: User): Promise<User> {
  const res = await fetch(`/api/v1/usuarios/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userData),
  })
  if (!res.ok) {
    throw new Error('Error al actualizar usuario')
  }
  return res.json()
}

export async function deleteUser(id: number | string): Promise<void> {
  const res = await fetch(`/api/v1/usuarios/${id}`, {
    method: 'DELETE',
  })
  if (!res.ok) {
    throw new Error('Error al eliminar usuario')
  }
}
