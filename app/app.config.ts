export default defineAppConfig({
  api: {
    gateway: '', // 网关路径
    authentication: '/api/authentication-center', // 认证中心路径
    user: '/api/user-center', // 用户中心路径
    system: '/api/system-center', // 系统中心路径
  },
  page: {
    defaultTotalVisible: 6, // 总可见页码数
    defaultPageSize: 10, // 默认每页大小
    defaultCurrentPage: 1, // 默认当前页
    maxPageSize: 9999, // 最大条数
  },
  rsa: {
    publicKey: '-----BEGIN PUBLIC KEY-----\n'
      + 'MIICIjANBgkqhkiG9w0BAQEFAAOCAg8AMIICCgKCAgEAjw2Qfzx+xQFlx0f+2H/+\n'
      + 'rtAv4uQP/2Fxn2mC0AEcwdqBPut8uChZkwaF4esRHRD1DNG5u9fy62bYCa/ZL98G\n'
      + '9D3PmW3TcUnAVbLfmQFIBCk2Wisbh66W+ol4u+vJUh46Q9rgMMbeoHv+6ADogIst\n'
      + 'ENmP3YY4whitHOFhm0w1G/hRIyIpBqAZVMU17ynuPCH3WR8an99jxYrFh9k6sfSo\n'
      + 'i7Ovcqy68qsQsYdFg46nlzHUFQbKhNIiDOtZgGCjmQson8TaB2IvXal6nLKVmqTl\n'
      + '276F7QyP767xm59LCux/KTsnGaQRYRVxz42g3TKQgZukGM0/eiv0x20H9CjH6cgW\n'
      + 'NFxnq/gaJwy4MOKvGneHwmrxe0Kv4cA9Gd+47se4aHdrFr6RHOGtsWc8+wARyxaX\n'
      + 'TFW+KAC4sT1qoenl4PLQhB+RjbjamC3ncUykV9yJBp1tvWu/WLUM41FoARu5V4GN\n'
      + 'iL5qq6fq2e1u/blWtjs43MJgGaq1ZxobVD5v4UW7CL4jK5P2VsolZd9vbTMv55ZM\n'
      + 'E5nHt7BwuGoFLGFruO3DFi5CEZZ3a06doKHSDwqgQ1rtUWEKfqzTBXwZjwGE6WR9\n'
      + 'TjxyztNEQqX6a+PVLlnLKDAplSR3Fqo3/7StPsqJqT7Ucd1USxsIp6IzPtpYKFr3\n'
      + 'SLlHmkeyRDdDAbYtRNsKLu8CAwEAAQ==\n'
      + '-----END PUBLIC KEY-----\n', // 公钥
  },
})
