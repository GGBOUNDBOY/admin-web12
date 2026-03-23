<template>
    <login-form v-if="!useAuthentication.isAuthentication" @success="onLoginSuccess" />
</template>

<script setup lang="ts">
import type {Authentication} from "~~/server/types/authentication";
import {useResponseSuccess} from "../utils/use-response-result";

const useAuthentication = useAuthenticationStore()

const onLoginSuccess = () => {
  // 登录成功后的跳转或刷新逻辑可在此处理
}

const login = async () => {
  const response = await usePostEventFetchNotification<Authentication>('/anonymous/oauth/token', {
    body: {}
  })
  if (useResponseSuccess(response)) {
    useAuthentication.setAuthentication(response)
  }
}
</script>