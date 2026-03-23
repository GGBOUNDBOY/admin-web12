<template>
  <v-container fluid class="fill-height login-bg pa-0">
    <v-row class="fill-height ma-0" align="center" justify="end">
      <v-col cols="12" sm="8" md="5" lg="4" xl="3" class="pr-10">
        <v-card class="login-card pa-8" rounded="xl" elevation="8">
          <div class="text-h5 font-weight-bold mb-1">欢迎回来</div>
          <div class="text-body-2 text-medium-emphasis mb-4">
            还没有账号？
            <a href="#" class="text-primary text-decoration-none">联系管理员</a>
          </div>

          <!-- 密码登录 -->
          <template v-if="loginType === 'password'">
            <v-text-field
                v-model="passwordForm.username"
                label="用户名"
                placeholder="请输入用户名"
                variant="outlined"
                density="comfortable"
                class="mb-3"
                hide-details="auto"
            />
            <v-text-field
                v-model="passwordForm.password"
                label="密码"
                placeholder="请输入密码"
                :type="showPassword ? 'text' : 'password'"
                :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
                @click:append-inner="showPassword = !showPassword"
                variant="outlined"
                density="comfortable"
                hide-details="auto"
            />
            <div class="text-right mb-6 mt-1">
              <a href="#" class="text-body-2 text-primary text-decoration-none">忘记密码？</a>
            </div>
          </template>

          <!-- 验证码登录 -->
          <template v-else>
            <v-text-field
                v-model="smsForm.phone"
                label="手机号"
                placeholder="请输入手机号"
                variant="outlined"
                density="comfortable"
                class="mb-3"
                hide-details="auto"
                maxlength="11"
            />
            <v-number-input
                v-model="smsForm.code"
                label="验证码"
                placeholder="请输入验证码"
                variant="outlined"
                density="comfortable"
                hide-details="auto"
                :max-length="6"
                control-variant="hidden"
                class="mb-6"
            >
              <template #append-inner>
                <v-btn
                    variant="text"
                    color="primary"
                    :disabled="!!countdown || !smsForm.phone"
                    :loading="sendingCode"
                    @click.stop="sendCode"
                >
                  {{ countdown ? `${countdown}s 后重发` : '获取验证码' }}
                </v-btn>
              </template>
            </v-number-input>
          </template>

          <v-btn
              block
              color="primary"
              size="large"
              rounded="lg"
              :loading="loading"
              @click="handleLogin"
          >
            登 录
          </v-btn>

          <!-- 切换登录方式 -->
          <div class="d-flex align-center my-4 text-medium-emphasis">
            <v-divider />
            <span class="mx-3 text-caption">或</span>
            <v-divider />
          </div>
          <v-btn
              block
              variant="outlined"
              rounded="lg"
              size="large"
              @click="loginType = loginType === 'password' ? 'sms' : 'password'"
          >
            <v-icon start>{{ loginType === 'password' ? 'mdi-cellphone-message' : 'mdi-lock-outline' }}</v-icon>
            {{ loginType === 'password' ? '使用手机验证码登录' : '使用密码登录' }}
          </v-btn>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import type {Authentication} from '~~/server/types/authentication'
import {useResponseSuccess} from '~/utils/use-response-result'

const emit = defineEmits<{
  success: []
}>()

const useAuthentication = useAuthenticationStore()
const loading = ref(false)
const loginType = ref<'password' | 'sms'>('password')

// 密码登录
const showPassword = ref(false)
const passwordForm = reactive({username: '', password: ''})

// 验证码登录
const smsForm = reactive({phone: '', code: ''})
const sendingCode = ref(false)
const countdown = ref(0)
let countdownTimer: ReturnType<typeof setInterval> | null = null

const sendCode = async () => {
  sendingCode.value = true
  try {
    // TODO: 接入发送验证码接口
    countdown.value = 60
    countdownTimer = setInterval(() => {
      countdown.value--
      if (countdown.value <= 0) {
        clearInterval(countdownTimer!)
        countdownTimer = null
      }
    }, 1000)
  } finally {
    sendingCode.value = false
  }
}

onUnmounted(() => {
  if (countdownTimer) clearInterval(countdownTimer)
})

const handleLogin = async () => {
  if (loading.value) return
  loading.value = true
  try {
    const body = loginType.value === 'password'
        ? {username: passwordForm.username, password: passwordForm.password}
        : {phone: smsForm.phone, code: smsForm.code}
    const response = await usePostEventFetchNotification<Authentication>('/anonymous/oauth/token', {body})
    if (useResponseSuccess(response)) {
      useAuthentication.setAuthentication(response)
      emit('success')
    }
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-bg {
  background: linear-gradient(135deg, #e8e8f8 0%, #d4d4ee 40%, #c8c8e8 100%);
  min-height: 100vh;
}

.login-card {
  background: #ffffff;
}
</style>
