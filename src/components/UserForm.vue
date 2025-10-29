<template>
  <form class="form" @submit.prevent="submit">
    <label>
      Nombre
      <input v-model="form.nombre" required placeholder="Nombre completo" />
    </label>

    <label>
      Email
      <input v-model="form.email" type="email" required placeholder="usuario@ejemplo.com" />
    </label>

    <label>
      Rol
      <select v-model="form.rol" required>
        <option value="User">User</option>
        <option value="Admin">Admin</option>
      </select>
    </label>

    <div class="actions">
      <button class="btn primary" type="submit" :disabled="loading">
        {{ loading ? 'Guardando...' : (isEdit ? 'Actualizar' : 'Crear') }}
      </button>
      <button class="btn ghost" type="button" @click="$emit('cancel')" :disabled="loading">Cancelar</button>
    </div>
  </form>
</template>

<script>
import api from '../api'

export default {
  props: {
    initial: { type: Object, default: null }
  },
  data() {
    return {
      form: {
        nombre: '',
        email: '',
        rol: 'User'
      },
      loading: false
    }
  },
  computed: {
    isEdit() {
      return !!(this.initial && this.initial.id)
    }
  },
  created() {
    if (this.initial) {
      this.form = {
        nombre: this.initial.nombre || '',
        email: this.initial.email || '',
        rol: this.initial.rol || 'User'
      }
    }
  },
  methods: {
    async submit() {
      this.loading = true
      try {
        if (this.isEdit) {
          await api.update(this.initial.id, this.form)
        } else {
          await api.create(this.form)
        }
        this.$emit('saved')
      } catch (e) {
        console.error(e)
        alert('Ocurrió un error')
      } finally {
        this.loading = false
      }
    }
  }
}
</script>
