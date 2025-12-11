<template>
  <el-container class="main-layout">
    <el-aside class="aside-layout">
      <el-scrollbar>
        <HzlMenu />
      </el-scrollbar>
    </el-aside>
    <el-container >
      <!--<el-header>Header</el-header>-->
      <el-main>
        <div class="main-header">
          <HzlHeader />
        </div>
        <router-view/>
        <!--<div id="sub-app-view"/>-->
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import HzlMenu from '@/layout/component/HzlMenu.vue'
import HzlHeader from '@/layout/component/HzlHeader.vue'
</script>

<style scoped>
:deep(.el-main){
  padding: 0;
  height: 100%;
}
.main-header{
  height: 64px;
  background-color: #fff;
}
</style>
