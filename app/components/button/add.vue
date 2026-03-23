<template>
  <v-btn
      append-icon="mdi-clipboard-plus" @click.stop="addEvent()" variant="text" :loading="loading">点击
  </v-btn>
</template>
<script setup lang="ts">
const props = defineProps<{
  title?: string
  action?: () => Promise<void> | void
}>()

const loading = ref(false)

const addEvent = async () => {
  if (loading.value) {
    return
  }
  loading.value = true
  try {
    await props.action?.()
  } finally {
    loading.value = false
  }
}
</script>