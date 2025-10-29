const STORAGE_KEY = 'usuarios_mock_v1'

function readStorage() {
  const raw = localStorage.getItem(STORAGE_KEY)
  return raw ? JSON.parse(raw) : [
    { id: 1, nombre: 'Carlos Pérez', email: 'carlos@example.com', rol: 'Admin' },
    { id: 2, nombre: 'María Gómez', email: 'maria@example.com', rol: 'User' }
  ]
}

function writeStorage(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

function delay(result, ms = 300) {
  return new Promise(resolve => setTimeout(() => resolve(result), ms))
}

export default {
  list() {
    return delay(Array.from(readStorage()))
  },
  get(id) {
    const item = readStorage().find(u => u.id === Number(id)) || null
    return delay(item)
  },
  create(payload) {
    const data = readStorage()
    const id = data.length ? Math.max(...data.map(u => u.id)) + 1 : 1
    const newUser = { id, ...payload }
    data.push(newUser)
    writeStorage(data)
    return delay(newUser)
  },
  update(id, payload) {
    const data = readStorage()
    const idx = data.findIndex(u => u.id === Number(id))
    if (idx === -1) return delay(null)
    data[idx] = { ...data[idx], ...payload }
    writeStorage(data)
    return delay(data[idx])
  },
  remove(id) {
    let data = readStorage()
    const exists = data.some(u => u.id === Number(id))
    if (!exists) return delay(false)
    data = data.filter(u => u.id !== Number(id))
    writeStorage(data)
    return delay(true)
  }
}
