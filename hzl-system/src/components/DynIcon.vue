<template>
    <el-icon :class="className" :color="color" :size="size">
      <component :is="icon" :size="size"/>
      <Loading/>
    </el-icon>
</template>

<script setup lang="ts">
import { Loading } from '@element-plus/icons-vue'

defineProps({
  icon: {
    type: String,
    required: true
  },
  color: {
    type: String,
    default: ''
  },
  className: {
    type: String,
    default: ''
  },
  size:{
    type: String,
    default: '24'
  }
})
</script>


<style scoped>
.hzl-dyn-icon{
  width: 1em;
  height: 1em;
  vertical-align: -0.15em;
  fill: currentColor;
  overflow: hidden;
  flex-shrink: 0;
}
</style>
