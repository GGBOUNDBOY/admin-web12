<template>
  <v-app>
    <NuxtLayout>
      <NuxtPage/>
    </NuxtLayout>
    <NuxtSnackbar/>
  </v-app>
</template>
<script setup lang="ts">
import type {ResponseData} from "../server/types/response-data";
import {useResponseNotification} from "./composables/use-notification";

onMounted(() => {
  const snackbar = useSnackbar();
  const notificationStore = useNotificationStore();
  watch(
      notificationStore.getMessage,
      () => {
        const response = notificationStore.getMessage.pop() as ResponseData;
        if (!response || !response?.code || useResponseSuccess(response)) {
          return;
        }
        snackbar.add(useResponseNotification(response));
      }
  )
})
</script>
