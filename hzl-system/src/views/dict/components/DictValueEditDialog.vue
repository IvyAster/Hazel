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
        <el-form-item prop="valueId" label="字典值ID">
            <el-input v-model="req.valueId" placeholder="请输入字典值ID" />
        </el-form-item>
        <el-form-item prop="valueName" label="字典值名称">
            <el-input v-model="req.valueName" placeholder="请输入字典值名称" />
        </el-form-item>
        <el-form-item label="字典值标记">
            <el-input v-model="req.valueMark" 
            :rows="4"
            type="textarea"
            placeholder="请输入字典标记" />
        </el-form-item>
        <el-form-item prop="weight" label="字典值权重">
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
import { DictApi, type DictUpdateReq, type DictValueUpdateReq, type DictValueVo} from '@/api/DictApi';
import type { FormInstance, FormRules } from 'element-plus';
import { reactive, ref, watch } from 'vue';

const props = defineProps<DictEditProps>();
const emit = defineEmits(['updateDone'])

type DictEditProps = {
    visible: boolean;
    title: string;
    dictValue: DictValueVo;
};

const req = ref<DictValueUpdateReq>({

});

const ruleFormRef = ref<FormInstance>()
const rules = reactive<FormRules>({
  valueId: [{ required: true, message: '字典值ID不能为空', trigger: 'blur' }],
  valueName: [{ required: true, message: '字典值名称不能为空', trigger: 'blur' }],
  weight: [{ required: true, message: '权重不能为空', trigger: 'blur' }],
})

const onClose = () => {
    emit('updateDone', false);
    ruleFormRef.value?.resetFields();
};

const onSubmit = () => {
    ruleFormRef.value?.validate((v, f) => {
        if (v) {
            //emit('updateDone');
            console.log(req.value);
            if (req.value.id) {
                DictApi.updateValue(req.value).then(() => {
                    emit('updateDone', true);
                });
            } else {
                DictApi.createValue(req.value).then(() => {
                    emit('updateDone', true);
                });
            }
        }
    });
};

watch(
    () => props.dictValue, 
    (v) => {
        req.value = { ...v } as DictValueUpdateReq;
    },
    { deep: true, immediate: true }
);

</script>

<style scoped lang="less">
</style>
