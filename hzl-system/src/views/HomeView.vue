<script setup lang="ts">
import TheWelcome from '../components/TheWelcome.vue'
import { Loading } from '@element-plus/icons-vue'
</script>

<template>
  <main>
    <!--<DynIcon icon="Loading" size="16"/>-->
    <div style="width: 32px; height: 32px">
      <HzlDynIcon icon="Loading" class="is-loading" size="24" color="white"/>
      <el-icon class="is-loading">
        <Loading />
      </el-icon>
    </div>
    <TheWelcome />
  </main>
</template>

<style scoped>
</style>
