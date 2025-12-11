<template>
  <el-dialog
    :model-value="props.visible"
    :show-close="false"
    :close-on-click-modal="false"
    width="600px"
    @close="onClose"
    :title="title"
  >
    <el-form
      label-position="left"
      :model="req"
      :rules="rules"
      ref="ruleFormRef"
      label-width="120px"
      @submit.prevent="onSubmit"
    >
      <el-form-item prop="serviceName" label="微服务名称">
        <el-input v-model="req.serviceName" placeholder="请输入名称"></el-input>
      </el-form-item>
      <el-form-item prop="serviceEntry" label="微服务入口">
        <el-input v-model="req.serviceEntry" placeholder="请输入入口"></el-input>
      </el-form-item>
      <el-form-item prop="mountPoint" label="微服务挂载点">
        <el-input v-model="req.mountPoint" placeholder="请输入挂载点"></el-input>
      </el-form-item>
      <el-form-item prop="routePattern" label="微服务路由规则">
        <el-input v-model="req.routePattern" placeholder="请输入规则"></el-input>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="onClose">取消</el-button>
      <el-button type="primary" @click="onSubmit">确定</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import {
  MicroServiceApi,
  type MicroServiceUpdateReq,
  type MicroServiceVo,
} from '@/api/MicroServiceApi.ts'
import { reactive, ref, watch } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'

type EditMicroAppProps = {
  visible: boolean
  title: string
  microService: MicroServiceVo
}

const req = ref({} as MicroServiceUpdateReq)

const props = defineProps<EditMicroAppProps>()

const emit = defineEmits(['updateDone'])

const onClose = () => {
  ruleFormRef.value?.resetFields()
  emit('updateDone', false)
}

const onSubmit = () => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  ruleFormRef.value?.validate((v, f) => {
    if (!v){
      return;
    }
    if(req.value.serviceId){
      MicroServiceApi.updateService(req.value).then(() => {
        emit('updateDone', true)
      })
    }else{
      MicroServiceApi.createService(req.value).then(() => {
        emit('updateDone', true)
      })
    }
  })

}

const ruleFormRef = ref<FormInstance>()
const rules = reactive<FormRules>({
  serviceName: [{ required: true, message: '微服务名称不能为空', trigger: 'blur' }],
  serviceEntry: [{ required: true, message: '微服务名称入口不能为空', trigger: 'blur' }],
  mountPoint: [{ required: true, message: '微服务挂载点不能为空', trigger: 'blur' }],
  routePattern: [{ required: true, message: '微服务路由匹配规则不能为空', trigger: 'blur' }],
})

watch(
  () => props.microService,
  (nv) => {
    req.value = { ...nv }
  },
  { deep: true, immediate: true },
)
</script>
<style scoped></style>
