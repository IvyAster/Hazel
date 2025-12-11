<template>
    <el-drawer :model-value="visible" :title="title" :show-close="false" @close="onClose" size="50%">
        <div>
            <el-form inline>
                <el-form-item label="字典值ID">
                    <el-input v-model="req.valueId" placeholder="请输入字典值标识ID" />
                </el-form-item>
                <el-form-item label="字典值名称">
                    <el-input v-model="req.valueName" placeholder="请输入字典值名称" />
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="onQuery">查询</el-button>
                    <el-button type="primary" @click="onEdit(null)">新增字典值</el-button>
                </el-form-item>
            </el-form>
            <el-table :data="values">
                <el-table-column prop="valueId" label="ID" width="180" align="center"></el-table-column>
                <el-table-column prop="valueName" label="字典值名称" align="center"></el-table-column>
                <el-table-column prop="valueMark" label="字典值标识" align="center" show-overflow-tooltip></el-table-column>
                <el-table-column prop="weight" label="排序权重" align="center"></el-table-column>
                <el-table-column prop="cts" label="创建时间" align="center"></el-table-column>
                <el-table-column label="操作">
                    <template #default="{ row }">
                        <el-button type="primary" size="small" @click="onEdit(row)" :disabled="row.dictType === 'default'">编辑</el-button>
                        <el-button type="danger" size="small" @click="onDelete(row)" :disabled="row.dictType === 'default'">删除</el-button>
                    </template>
                </el-table-column>
            </el-table>
            <div class="page-footer">
                <el-pagination v-model:current-page="req.page" v-model:page-size="req.size"
                    :page-sizes="[30, 50, 80, 100]" layout="total, sizes, prev, pager, next, jumper" :total="total"
                    @size-change="onSizeChange" @current-change="onPageChange" />
            </div>
        </div>
    </el-drawer>
    <DictValueEditDialog :visible="editDialog.visible" :dict-value="editDialog.dictValue" :title="editDialog.title"
        @updateDone="onUpdateDone" />
</template>
<script lang="ts" setup>
    import { DictApi, type DictValueDeleteReq, type DictValueQueryReq, type DictValueVo } from '@/api/DictApi';
    import { ElMessage, ElMessageBox } from 'element-plus';
    import DictValueEditDialog from './DictValueEditDialog.vue';
    import { computed, onMounted, ref, watch } from 'vue';


    type DictValueDrawerProps = {
        visible: boolean,
        dictId: string,
        dictName: string,
    }
    const props = defineProps<DictValueDrawerProps>();

    const onClose = () => {
        emit('updateDone');
    };
    const emit = defineEmits(['updateDone']);

    const title = computed(() => `字典值管理 - ${props.dictName}`);

    const values = ref<DictValueVo[]>([]);

    const req = ref<DictValueQueryReq>({
        page: 1,
        size: 30,
    });
    const total = ref(0);
    const onQuery = () => {
        DictApi.pageValues(req.value).then(res => {
            values.value = res.data ?? [];
            total.value = res.total;
        });
    };

    const onEdit = (row: DictValueVo | null) => {
        editDialog.value.dictValue = row || {
            dictId: props.dictId,
            valueId: '',
            valueName: '',
            valueMark: '',
            weight: 1,
        } as DictValueVo;
        editDialog.value.title = row ? '编辑字典值' : '新增字典值';
        editDialog.value.visible = true;
    };
    const onDelete = (row: DictValueVo) => {
        ElMessageBox.confirm(`此操作将永久删除该字典值 ${row.valueId}, 是否继续?`, '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
        }).then(() => {
            DictApi.deleteValue({ id: row.id, valueId: row.valueId } as DictValueDeleteReq).then((res) => {
                if (res) {
                    ElMessage({
                        message: `字典值 ${row.valueId} 删除成功`,
                        type: 'success',
                    });
                }
                onQuery();
            });
        });
    };

    const onSizeChange = (size: number) => {
        req.value.size = size;
        onQuery();
    };
    const onPageChange = (page: number) => {
        req.value.page = page;
        onQuery();
    };

    const editDialog = ref({
        visible: false,
        title: '',
        dictValue: {
            dictId: props.dictId,
            valueId: '',
            valueName: '',
            valueMark: '',
            weight: 1,
        } as DictValueVo
    });

    const onUpdateDone = () => {
        editDialog.value.visible = false;
        editDialog.value.title = '';
        editDialog.value.dictValue = {} as DictValueVo;
        onQuery();
    };
    watch(
        () => props.dictId,
        (nv) => {
            req.value.dictId = nv;
            onQuery();
        }
    )
</script>
<style scoped></style>
