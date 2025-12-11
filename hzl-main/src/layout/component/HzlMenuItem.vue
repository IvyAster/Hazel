<template>
  <el-sub-menu v-if="menu.children && menu.children.length" :index="menu.menuRoute??menu.menuId" :key="`group-${menu.menuId}`">
    <template #title>
      <HzlDynIcon v-if="menu.menuIcon" :icon="menu.menuIcon" />
      {{ menu.menuName }}
    </template>
    <HzlMenuItem v-for="item in menu.children" :key="item.menuId" :menu="item"/>
  </el-sub-menu>
  <el-menu-item v-else :index="menu.menuRoute" :key="`item-${menu.menuId}`" @click="onClick(menu)" >
    <HzlDynIcon v-if="menu.menuIcon" :icon="menu.menuIcon" />
    <span>{{ menu.menuName }}</span>
    <!--<template #title>{{ menu.label }} </template>-->
  </el-menu-item>
</template>
<script setup lang="ts">
//import type { MenuVo } from '@/model/CommonModel.ts'
import HzlDynIcon from '@/components/HzlDynIcon.ts'
import { useRouter } from 'vue-router'
import type { MenuVo } from '@/api/MenuApi.ts'
defineProps<{ menu: MenuVo }>()

const router = useRouter();

const onClick = (menu: MenuVo) => {
  if (menu.menuActionType === 'iframe'){
    router.push({
      name: 'IFrame',
      params: {
        menuId: menu.menuId,
      },
    })
  }else if (menu.menuActionType === 'link'){
    window.open(menu.menuRoute, '_blank')
  }else{
    router.push({
      path: menu.menuRoute,
    })
  }
}

</script>

<style scoped></style>
