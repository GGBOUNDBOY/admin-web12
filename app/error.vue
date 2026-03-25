<template>
  <v-container class="align-center justify-center">
    <v-card-text class="align-center justify-center">
      {{ errorMessage }}
    </v-card-text>
  </v-container>
</template>

<script setup lang="ts">
import { LAYOUT_DEFAULT, ROUTE_INDEX, TITLE_MAIN } from '~/resources/constants/common/constant'
import { consola } from 'consola'

const errorMessage = ref<string>('')
const error = useError()
const initImg = () => {
  consola.error('异常', error.value)
  errorMessage.value = error.value?.message
  clearError()
}
initImg()
</script>
