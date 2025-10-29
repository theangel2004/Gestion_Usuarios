<template>
  <div>
    <div class="table-actions">
      <input v-model="filter" placeholder="Buscar por nombre o email..." />
      <button class="btn" @click="reload">Refrescar</button>
    </div>

    <table class="user-table">
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Email</th>
          <th>Rol</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="u in paginated" :key="u.id">
          <td>{{ u.nombre }}</td>
          <td>{{ u.email }}</td>
          <td>{{ u.rol }}</td>
          <td class="actions-td">
            <button class="btn small" @click="$emit('edit', u)">Editar</button>
            <button class="btn danger small" @click="del(u.id)">Eliminar</button>
          </td>
        </tr>
        <tr v-if="!loading && filtered.length === 0">
          <td colspan="4" class="empty">No hay usuarios.</td>
        </tr>
      </tbody>
    </table>

    <div class="pager" v-if="pages > 1">
      <button class="btn" :disabled="page === 1" @click="page--">«</button>
      <span>Página {{ page }} / {{ pages }}</span>
      <button class="btn" :disabled="page === pages" @click="page++">»</button>
    </div>

    <div class="spinner" v-if="loading">Cargando...</div>
  </div>
</template>

<script>
import api from '../api'
export default {
  data() {
    return {
      users: [],
      loading: false,
      filter: '',
      page: 1,
      per: 6
    }
  },
  computed: {
    filtered() {
      const q = this.filter.trim().toLowerCase()
      if (!q) return this.users
      return this.users.filter(u => u.nombre.toLowerCase().includes(q) || u.email.toLowerCase().includes(q))
    },
    pages() {
      return Math.ceil(this.filtered.length / this.per) || 1
    },
    paginated() {
      const start = (this.page - 1) * this.per
      return this.filtered.slice(start, start + this.per)
    }
  },
  created() {
    this.load()
    window.addEventListener('usuarios:updated', this.load)
  },
  unmounted() {
    window.removeEventListener('usuarios:updated', this.load)
  },
  methods: {
    async load() {
      this.loading = true
      try {
        this.users = await api.list()
        if (this.page > this.pages) this.page = this.pages
      } finally {
        this.loading = false
      }
    },
    async del(id) {
      if (!confirm('Eliminar usuario?')) return
      this.loading = true
      try {
        const ok = await api.remove(id)
        if (ok) {
          this.users = this.users.filter(u => u.id !== id)
          this.$emit('deleted')
        } else {
          alert('No se encontró el usuario')
        }
      } finally {
        this.loading = false
      }
    },
    reload() { this.load() }
  }
}
</script>
