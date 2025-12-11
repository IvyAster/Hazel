<template>
  <div class="hzl-header-view">
    <el-button @click="onLogout">
      <el-icon>
        <User/>
      </el-icon>
      退出登录
    </el-button>
  </div>
</template>

<script setup lang="ts">
import { User } from '@element-plus/icons-vue'
import { useAuthStore } from '@/stores/AuthStore.ts'
import router from '@/router/Router.ts'
const useAuth = useAuthStore()
const onLogout = () => {
  useAuth.reset()
  router.push('/login')
}
</script>

<style scoped>
.hzl-header-view{
  display: flex;
  align-items: center;
  justify-content: flex-end;
}
</style>
