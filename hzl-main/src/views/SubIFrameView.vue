<template>
  <iframe :src="from"
  width="100%"
  height="100%"
  frameborder="0"
  @load="onLoad"
  @error="onLoadError"
  />
</template>

<script setup lang="ts">

import { onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router';
import { menuApi } from '@/api/MenuApi.ts'
type FramePros = {
  menuId?: string | null,
}
const props = defineProps<FramePros>()
//const route = useRoute();

const from = ref('')

const onLoad = () => {

}

const onLoadError = () => {

}

watch(
  () => props.menuId,
  (nv) => {
    console.log("props: ", props)
    from.value = nv? String(nv) : '';
  }
)

onMounted(() => {
  if (props.menuId){
    menuApi.findMenu(props.menuId).then(res => {
      from.value = res.menuRoute??''
    })
  }
})
</script>



<style scoped></style>
