<template>
    <el-dialog
    :model-value="visible"
    :show-close="false"
    @close="onClose"
    :close-on-click-modal="false"
    draggable
    :title="title"
    >
    <el-form
    label-position="right"
      :model="req"
      :rules="rules"
      ref="ruleFormRef"
      label-width="120px"
      @submit.prevent="onSubmit"
    >
        <el-form-item prop="dictId" label="字典ID">
            <el-input v-model="req.dictId" placeholder="请输入字典ID" />
        </el-form-item>
        <el-form-item prop="dictName" label="字典名称">
            <el-input v-model="req.dictName" placeholder="请输入字典名称" />
        </el-form-item>
        <el-form-item label="字典标记">
            <el-input v-model="req.dictMark" 
            :rows="4"
            type="textarea"
            placeholder="请输入字典标记" />
        </el-form-item>
        <el-form-item prop="weight" label="字典权重">
            <el-input-number v-model="req.weight" controls-position="right" :min="0" placeholder="请输入权重" />
        </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="onClose">取消</el-button>
      <el-button type="primary" @click="onSubmit">确定</el-button>
    </template>
    </el-dialog>
</template>

<script setup lang="ts">
import { DictApi, type DictUpdateReq, type DictVo } from '@/api/DictApi';
import type { FormInstance, FormRules } from 'element-plus';
import { reactive, ref, watch } from 'vue';

const props = defineProps<DictEditProps>();
const emit = defineEmits(['updateDone'])

type DictEditProps = {
    visible: boolean;
    title: string;
    dict: DictVo;
};

const req = ref<DictUpdateReq>({

});

const ruleFormRef = ref<FormInstance>()
const rules = reactive<FormRules>({
  dictId: [{ required: true, message: '字典ID不能为空', trigger: 'blur' }],
  dictName: [{ required: true, message: '字典名称不能为空', trigger: 'blur' }],
  weight: [{ required: true, message: '权重不能为空', trigger: 'blur' }],
})

const onClose = () => {
    ruleFormRef.value?.resetFields();
    emit('updateDone', false);
};

const onSubmit = () => {
    ruleFormRef.value?.validate((v, f) => {
        if (v) {
            //emit('updateDone');
            if (req.value.id) {
                DictApi.updateDict(req.value).then(() => {
                    emit('updateDone', true);
                });
            } else {
                DictApi.createDict(req.value).then(() => {
                    emit('updateDone', true);
                });
            }
        }
    });
};

watch(
    () => props.dict, 
    (v) => {
        req.value = { ...v } as DictUpdateReq;
    },
    { deep: true, immediate: true }
);

</script>

<style scoped lang="less">
</style>
