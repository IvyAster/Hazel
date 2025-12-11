<template>
    <div class="hzl-system-container">
        <el-form inline style="display: flex; align-items: center">
            <el-form-item label="字典ID">
                <el-input v-model="req.dictId" placeholder="请输入字典ID" />
            </el-form-item>
            <el-form-item label="字典名称">
                <el-input v-model="req.dictName" placeholder="请输入字典名称" />
            </el-form-item>
            <el-form-item label="字典标记">
                <el-input v-model="req.dictMark" placeholder="请输入字典标记" />
            </el-form-item>
            <el-form-item>
                <el-button type="primary" :icon="Search" @click="onQuery">查询</el-button>
            </el-form-item>
            <el-form-item>
                <el-button :icon="Refresh" @click="onReset">重置</el-button>
            </el-form-item>
            <el-form-item>
                <el-button type="primary" :icon="Plus" @click="onEdit(null)">新增</el-button>
            </el-form-item>
        </el-form>
        <div class="dict-table">
            <el-table :data="dicts" style="width: 100%; min-height: 80vh">
                <el-table-column prop="dictId" label="字典ID" />
                <el-table-column prop="dictName" label="字典名称" />
                <el-table-column prop="dictMark" label="字典标记" />
                <el-table-column prop="weight" label="排序权重" />
                <el-table-column prop="cts" label="创建时间" />
                <el-table-column prop="uts" label="更新时间" />
                <el-table-column label="操作" align="center">
                    <template #default="{ row }">
                        <el-button type="primary" size="small" @click="onConfig(row)">配置</el-button>
                        <el-button type="primary" size="small" @click="onEdit(row)" :disabled="row.dictType === 'default'">编辑</el-button>
                        <el-button type="danger" size="small" @click="onDelete(row)":disabled="row.dictType === 'default'">删除</el-button>
                    </template>
                </el-table-column>
            </el-table>
            <div class="page-footer">
                <el-pagination v-model:current-page="req.page" v-model:page-size="req.size"
                    :page-sizes="[15, 30, 50, 100]" layout="total, sizes, prev, pager, next, jumper" :total="total"
                    @size-change="onSizeChange" @current-change="onPageChange" />
            </div>
        </div>
        <DictEditDialog :visible="editDialog.visible" :title="editDialog.title" :dict="editDialog.dict"
            @updateDone="onUpdateDone" />
        <DictValueDrawer :visible="editValueDrawer.visible" :dict-id="editValueDrawer.dictId"
            :dict-name="editValueDrawer.dictName" @update-done="onValueUpdateDone" />
    </div>
</template>

<script setup lang="ts">
    import { DictApi, type DictQueryReq, type DictVo } from '@/api/DictApi';
    import { onMounted, ref } from 'vue';
    import { Search } from '@element-plus/icons-vue'
    import { Refresh } from '@element-plus/icons-vue'
    import { Plus } from '@element-plus/icons-vue'
    import DictEditDialog from './components/DictEditDialog.vue';
    import DictValueDrawer from './components/DictValueDrawer.vue';
    import { ElMessage, ElMessageBox } from 'element-plus';

    const req = ref<DictQueryReq>({
        page: 1,
        size: 15,
    });

    const dicts = ref<DictVo[]>([]);
    const total = ref(0);

    const editDialog = ref({
        visible: false,
        title: '',
        dict: {} as DictVo,
    });

    const editValueDrawer = ref({
        visible: false,
        dictId: '',
        dictName: '',
    });

    const onUpdateDone = () => {
        editDialog.value.visible = false;
        editDialog.value.dict = {} as DictVo;
        onQuery();
    };

    const onQuery = () => {
        DictApi.pageDict(req.value).then(res => {
            dicts.value = res.data ?? [];
            total.value = res.total;
        });
    };

    const onReset = () => {
        req.value = {
            page: 1,
            size: 15,
        };
    };


    const onSizeChange = (size: number) => {
        req.value.size = size
        onQuery()
    }

    const onPageChange = (page: number) => {
        req.value.page = page
        onQuery()
    }

    const onConfig = (row: DictVo) => {
        editValueDrawer.value.visible = true;
        editValueDrawer.value.dictId = row.dictId;
        editValueDrawer.value.dictName = row.dictName;
    }

    const onValueUpdateDone = () => {
        editValueDrawer.value.visible = false;
        editValueDrawer.value.dictId = '';
        editValueDrawer.value.dictName = '';
    };


    const onDelete = (row: DictVo) => {
        ElMessageBox.confirm('此操作将永久删除该字典, 是否继续?', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning',
        }).then(() => {
            DictApi.deleteDict({ id: row.id, dictId: row.dictId }).then((res) => {
                if (res) {
                    ElMessage({
                        message: `字典 ${row.dictId} 删除成功`,
                        type: 'success',
                    });
                }
                onQuery();
            });
        });
    }

    const onEdit = (dict?: DictVo | null) => {
        if (dict) {
            editDialog.value.title = '编辑字典';
            editDialog.value.dict = { ...dict };
        } else {
            editDialog.value.title = '新增字典';
            editDialog.value.dict = {} as DictVo;
        }
        editDialog.value.visible = true;
    }

    onMounted(() => {
        onQuery();
    });
</script>


<style scoped></style>