<template>
  <v-container class="google-login-container">
    <v-card class="google-login-card" elevation="0">
      <v-card-text>
        <v-tabs
          v-model="activeTab"
          color="primary"
          class="google-tabs mb-4"
          hide-slider
        >
          <v-tab value="password" class="google-tab">
            密码登录
          </v-tab>
          <v-tab value="sms" class="google-tab">
            手机验证码
          </v-tab>
        </v-tabs>

        <v-divider class="mb-6" />

        <!-- Password Login Form -->
        <v-form v-model="passwordFormValid" v-show="activeTab === 'password'">
          <!-- Phone/Email Input -->
          <v-text-field
            v-model="passwordForm.phone"
            :rules="phoneRules"
            label="手机号或邮箱"
            variant="outlined"
            class="google-input mb-4"
            :prepend-inner-icon="activeTab === 'password' ? 'mdi-account' : 'mdi-phone'"
          />

          <!-- Password Input -->
          <v-text-field
            v-model="passwordForm.password"
            :rules="passwordRules"
            :type="showPassword ? 'text' : 'password'"
            label="密码"
            variant="outlined"
            class="google-input mb-2"
            prepend-inner-icon="mdi-lock"
            :append-inner-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
            @click:append-inner="showPassword = !showPassword"
          />

          <!-- Forgot Password -->
          <div class="text-right mb-6">
            <v-btn variant="text" color="primary" class="google-link-btn" :ripple="false">
              忘记密码?
            </v-btn>
          </div>
        </v-form>

        <!-- SMS Login Form -->
        <v-form v-model="smsFormValid" v-show="activeTab === 'sms'">
          <!-- Phone Input -->
          <v-text-field
            v-model="smsForm.phone"
            :rules="phoneRules"
            label="手机号"
            variant="outlined"
            class="google-input mb-4"
            prepend-inner-icon="mdi-phone"
          />

          <!-- Verification Code Input with Timer -->
          <v-number-input
            v-model="smsForm.code"
            :rules="codeRules"
            label="验证码"
            variant="outlined"
            class="google-input mb-4"
            prepend-inner-icon="mdi-message-text"
          >
            <template v-slot:append-inner>
              <v-btn
                v-if="countdown === 0"
                variant="text"
                color="primary"
                :disabled="!smsForm.phone || smsForm.phone.length !== 11"
                @click="sendCode"
                class="google-send-btn"
              >
                获取验证码
              </v-btn>
              <span v-else class="google-countdown">
                {{ countdown }}秒后重发
              </span>
            </template>
          </v-number-input>
        </v-form>

        <!-- Login Button -->
        <div class="text-center mb-6">
          <v-btn
            color="primary"
            size="large"
            class="google-login-btn"
            :loading="loading"
            :disabled="!isFormValid"
            @click="handleLogin"
          >
            登录
          </v-btn>
        </div>

        <!-- Divider -->
        <div class="google-divider mb-4">
          <v-divider />
          <span class="google-divider-text">或</span>
          <v-divider />
        </div>

        <!-- Other Login Methods -->
        <div class="text-center mb-4">
          <v-btn variant="outlined" class="google-third-party-btn" block>
            <v-icon start>mdi-wechat</v-icon>
            微信登录
          </v-btn>
        </div>

        <!-- Footer Links -->
        <div class="text-center">
          <v-btn variant="text" color="primary" class="google-link-btn" :ripple="false">
            创建账户
          </v-btn>
        </div>
      </v-card-text>
    </v-card>

    <!-- Footer -->
    <div class="google-footer">
      <v-btn variant="text" size="small" class="google-footer-btn">帮助</v-btn>
      <v-btn variant="text" size="small" class="google-footer-btn">隐私</v-btn>
      <v-btn variant="text" size="small" class="google-footer-btn">条款</v-btn>
    </div>
  </v-container>
</template>

<script setup lang="ts">
const emit = defineEmits<{
  success: []
}>()

// State
const activeTab = ref<'password' | 'sms'>('password')
const loading = ref(false)
const showPassword = ref(false)
const countdown = ref(0)
let countdownTimer: number | null = null

// Form Data
const passwordForm = ref({
  phone: '',
  password: '',
})

const smsForm = ref({
  phone: '',
  code: '222',
})

// Form Validation
const passwordFormValid = ref(false)
const smsFormValid = ref(false)

const phoneRules = [
  (v: string) => !!v || '请输入手机号或邮箱',
  (v: string) => {
    if (!v) return true
    const phoneRegex = /^1[3-9]\d{9}$/
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return phoneRegex.test(v) || emailRegex.test(v) || '请输入有效的手机号或邮箱'
  },
]

const passwordRules = [
  (v: string) => !!v || '请输入密码',
  (v: string) => (v && v.length >= 6) || '密码至少6位',
]

const codeRules = [
  (v: string) => !!v || '请输入验证码',
  (v: string) => (v && v.length === 6) || '验证码为6位数字',
]

// Computed
const isFormValid = computed(() => {
  if (activeTab.value === 'password') {
    return passwordFormValid.value
  }
  return smsFormValid.value
})

// Methods
const sendCode = () => {
  if (!smsForm.value.phone || smsForm.value.phone.length !== 11) return

  // 模拟发送验证码
  countdown.value = 60
  countdownTimer = window.setInterval(() => {
    countdown.value--
    if (countdown.value <= 0) {
      if (countdownTimer) {
        clearInterval(countdownTimer)
        countdownTimer = null
      }
    }
  }, 1000)
}

const handleLogin = async () => {
  if (!isFormValid.value) return

  loading.value = true
  try {
    // 模拟登录请求
    await new Promise(resolve => setTimeout(resolve, 1500))

    // 登录成功
    const useAuthentication = useAuthenticationStore()
    useAuthentication.setAuthentication({
      accessToken: 'mock_token_' + Date.now(),
      tokenType: 'Bearer',
      expireDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    })

    emit('success')
  } catch (error) {
    console.error('Login failed:', error)
  } finally {
    loading.value = false
  }
}

// Cleanup
onUnmounted(() => {
  if (countdownTimer) {
    clearInterval(countdownTimer)
  }
})
</script>

<style scoped>
.google-login-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 24px;
}

.google-login-card {
  width: 100%;
  max-width: 450px;
  border-radius: 8px;
  border: 1px solid #dadce0;
}

.google-title {
  font-size: 24px;
  font-weight: 400;
  color: #202124;
  margin: 0 0 8px 0;
}

.google-subtitle {
  font-size: 16px;
  color: #5f6368;
  margin: 0;
}

.google-tabs {
  background: transparent;
}

.google-tab {
  text-transform: none;
  font-size: 14px;
  font-weight: 500;
  color: #5f6368;
  letter-spacing: 0.2px;
}

.google-tab.v-btn--active {
  color: #1a73e8;
}

.google-input :deep(.v-field__outline) {
  border-radius: 4px;
}

.google-input :deep(.v-label) {
  font-size: 16px;
}

.google-input :deep(.v-field__input) {
  font-size: 16px;
  padding: 16px 14px;
}

.google-link-btn {
  text-transform: none;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 0.25px;
}

.google-login-btn {
  text-transform: none;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 0.25px;
  min-width: 88px;
  padding: 0 24px;
  height: 36px;
}

.google-send-btn {
  text-transform: none;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.25px;
  white-space: nowrap;
}

.google-countdown {
  font-size: 13px;
  color: #5f6368;
  white-space: nowrap;
  padding: 0 8px;
}

.google-divider {
  display: flex;
  align-items: center;
  gap: 16px;
  margin: 24px 0;
}

.google-divider > .v-divider {
  flex: 1;
}

.google-divider-text {
  font-size: 14px;
  color: #5f6368;
}

.google-third-party-btn {
  text-transform: none;
  border-color: #dadce0;
  color: #3c4043;
  font-size: 14px;
  font-weight: 500;
  height: 40px;
}

.google-footer {
  margin-top: 24px;
  display: flex;
  gap: 8px;
}

.google-footer-btn {
  text-transform: none;
  font-size: 12px;
  color: #5f6368;
}
</style>