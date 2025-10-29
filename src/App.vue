<template>
  <div class="container">
    <header class="header">
      <h1>Panel de gestión — Usuarios</h1>
      <p class="subtitle">Registrar, listar, editar y eliminar — Vue 3 + Vite</p>
    </header>

    <main class="grid">
      <section class="card">
        <h2>{{ editing ? 'Editar usuario' : 'Registrar usuario' }}</h2>
        <UserForm :key="formKey" :initial="editingItem" @saved="onSaved" @cancel="onCancel" />
      </section>

      <section class="card list-card">
        <h2>Usuarios</h2>
        <UserList @edit="onEdit" @deleted="onDeleted" />
      </section>
    </main>

    <footer class="footer">Hecho con ❤️ — Diseño con CSS puro</footer>
  </div>
</template>

<script>
import UserForm from './components/UserForm.vue'
import UserList from './components/UserList.vue'

export default {
  components: { UserForm, UserList },
  data() {
    return {
      editing: false,
      editingItem: null,
      formKey: Date.now()
    }
  },
  methods: {
    onEdit(user) {
      this.editing = true
      this.editingItem = { ...user }
      this.formKey = Date.now()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    onSaved() {
      this.editing = false
      this.editingItem = null
      this.formKey = Date.now()
      window.dispatchEvent(new Event('usuarios:updated'))
    },
    onCancel() {
      this.editing = false
      this.editingItem = null
      this.formKey = Date.now()
    },
    onDeleted() {
      window.dispatchEvent(new Event('usuarios:updated'))
    }
  }
}
</script>
