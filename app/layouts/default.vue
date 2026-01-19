<template>
  <v-container>
    <v-btn variant="text" @click="login">测试2</v-btn>
  </v-container>
</template>
<script setup lang="ts">
import type {Authentication} from "~~/server/types/authentication";
const useAuthentication = useAuthenticationStore();
const login = async () => {
  const response = await usePostEventFetch<Authentication>('/anonymous/oauth/token', {
    body: {}
  })
  if(response && response.accessToken){
    useAuthentication.setAuthentication(response);
  }
}
</script>