<template>

    <el-menu
      default-active="/"
      text-color="#fff"
      background-color="#1e2d3e"
      active-text-color="#165DFF"
      class="custom-menu"
      router
    >
      <HzlMenuItem v-for="item in menus" :menu="item" :key="item.menuId" />
    </el-menu>
</template>

<!-- iframe页面进入跳转时传递参数-->
<!--const routes = [-->
<!--{-->
<!--path: '/target',-->
<!--name: 'Target',-->
<!--component: TargetView,-->
<!--meta: {-->
<!--menuId: 5, // 静态参数：菜单ID-->
<!--auth: ['admin'] // 静态参数：所需权限-->
<!--}-->
<!--},-->
<!--];-->

<!--<script setup>-->
<!--import { useRoute } from 'vue-router';-->
<!--const route = useRoute();-->
<!--console.log(route.meta.menuId); // 5-->
<!--console.log(route.meta.auth); // ['admin']-->
<!--</script>-->

<script setup lang="ts">
//import type { MenuVo } from '@/model/CommonModel.ts'
import HzlMenuItem from '@/layout/component/HzlMenuItem.vue'
import { onMounted, ref } from 'vue'
import type { MenuVo } from '@/api/MenuApi.ts'
import {menuApi } from '@/api/MenuApi'

const menus = ref(
  [] as MenuVo[]
)

onMounted(() => {
  menuApi.usedTreeMenu('data-map').then(res => {
    menus.value = res??[]
  })
})

/*
const menus = [
  {
    label: '数据集成',
    path: '/data-integration',
    icon: 'Lock',
    children: [
      {
        label: '数据库管理',
        path: '/hzl-system/micro-apps/manage',
        icon: 'Hide',
        children: [],
      },
      {
        label: '数据库管理0',
        path: '/hzl-main/sub-app/frame',
        icon: 'Hide',
        children: [],
        meta: {
          from: 'https://blog.csdn.net'
        }
      },
    ],
  },
  {
    label: '数据开发',
    path: '/data-develop',
    icon: 'User',
    children: [],
  },
] as MenuVo[]*/
</script>

<style scoped>
.hazel-menu {
  width: 100%;
  height: 100%;
}
</style>
