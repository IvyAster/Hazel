<template>
  <div class="hzl-system-container micro-app-view">
    <el-form inline style="display: flex; align-items: center">
      <el-form-item label="子应用名称">
        <el-input placeholder="请输入子应用名称" v-model="queryReq.serviceName" clearable />
      </el-form-item>
      <el-form-item label="微服务状态" prop="microAppState">
        <el-select
          style="width: 150px"
          clearable
          v-model="queryReq.serviceStatus"
          @change="onAppStatusChange"
        >
          <el-option
            v-for="item in appStatusOptions"
            :key="item.key"
            :value="item.key"
            :label="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" :icon="Search" @click="onQuery">查询</el-button>
        <el-button @click="onReset" :icon="Refresh">重置</el-button>
      </el-form-item>
      <el-form-item style="margin-left: auto">
        <el-button type="primary" :icon="Plus" @click="onAdd">新增</el-button>
      </el-form-item>
    </el-form>
    <div class="micro-apps-table">
      <el-table :data="apps" style="min-height: 80vh">
        <el-table-column prop="index" label="序号" width="80" align="center" />
        <el-table-column prop="appId" label="应用ID" width="140" align="center" />
        <el-table-column
          prop="serviceId"
          label="微应用ID"
          align="center"
          show-overflow-tooltip
          width="180"
        />
        <el-table-column
          prop="serviceName"
          label="微应用名称"
          align="center"
          width="180"
          show-overflow-tooltip
        />
        <el-table-column prop="serviceEntry" label="微应用入口" align="center" width="160" />
        <el-table-column prop="mountPoint" label="微应用挂载点" align="center" width="120" />
        <el-table-column prop="routePattern" label="微应用路由规则" align="center" />
        <el-table-column prop="cts" label="创建时间" align="center" width="180" />
        <el-table-column prop="uts" label="更新时间" align="center" width="180" />
        <el-table-column prop="serviceStatus" label="微应用状态" align="center" width="100">
          <template #default="scope">
            <el-tag :type="scope.row.serviceStatus === 'open' ? 'success' : 'danger'" size="small">
              {{ scope.row.serviceStatusName }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" align="center">
          <template #default="{ row }">
            <el-button
              :type="row.serviceStatus === 'closed' ? 'success' : 'danger'"
              size="small"
              @click="onUpdateStatus(row)"
            >
              {{ row.serviceStatus === 'closed' ? '开启' : '关闭' }}
            </el-button>
            <el-button type="primary" size="small" @click="onEdit(row)">编辑</el-button>
            <el-button type="danger" size="small" @click="onDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <div class="page-footer">
        <el-pagination
          v-model:current-page="queryReq.page"
          v-model:page-size="queryReq.size"
          :page-sizes="[15, 30, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          :total="total"
          @size-change="onSizeChange"
          @current-change="onPageChange"
        />
      </div>
    </div>
    <EditMicroAppDialog
      :visible="editAppProps.visible"
      :title="editAppProps.title"
      :micro-service="editAppProps.microService"
      @update-done="onMicroServiceUpdateDone"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import {
  MicroServiceApi,
  type MicroServiceQueryReq,
  type MicroServiceUpdateReq,
  type MicroServiceVo,
} from '@/api/MicroServiceApi.ts'
import { Plus, Refresh, Search } from '@element-plus/icons-vue'
import type { Meta } from '@/model/CommonModel.ts'
import EditMicroAppDialog from '@/views/micro_app/components/EditMicroAppDialog.vue'

import { useAuthStore } from '@/stores/AuthStore.ts'
import { ElMessage, ElMessageBox } from 'element-plus'
const authStore = useAuthStore()

const queryReq = ref({
  page: 1,
  size: 15,
  serviceStatus: null,
  //appId: authStore.getAppId(), //'data-map',
  serviceName: null,
} as MicroServiceQueryReq)

const editAppProps = ref({
  visible: false,
  title: '新增微服务',
  microService: {
    appId: authStore.getAppId(), //'data-map',
  } as MicroServiceVo,
})

const appStatusOptions = ref([] as Meta<string, string>[])

const apps = ref([] as MicroServiceVo[])

const total = ref(0)

const onQuery = () => {
  queryReq.value.appId = authStore.getAppId() || '' as string;
  MicroServiceApi.pageService(queryReq.value).then((res) => {
    total.value = res.total
    apps.value = res.data ?? []
  })
}

const onReset = () => {
  queryReq.value = {
    page: 1,
    size: 15,
    appId: authStore.getAppId(), //'data-map',
  } as MicroServiceQueryReq
  onQuery()
}

const onAppStatusChange = () => {
  onQuery()
}

const onSizeChange = (size: number) => {
  queryReq.value.size = size
  onQuery()
}

const onPageChange = (page: number) => {
  queryReq.value.page = page
  onQuery()
}

const onAdd = () => {
  editAppProps.value.microService = {
    appId: authStore.getAppId(), //'data-map',
  } as MicroServiceVo
  editAppProps.value.title = '新增微服务'
  editAppProps.value.visible = true
}

const onUpdateStatus = (service: MicroServiceVo) => {
  MicroServiceApi.updateService({
    serviceId: service.serviceId,
    serviceStatus: service.serviceStatus === 'open' ? 'closed' : 'open'
  } as MicroServiceUpdateReq).then(res => {
    if (res){
      service.serviceStatus = res.serviceStatus
      service.serviceStatusName = res.serviceStatusName
    }
  })
}

const onEdit = (service: MicroServiceVo) => {
  editAppProps.value.microService = service
  editAppProps.value.title = '编辑微服务'
  editAppProps.value.visible = true
}

const onDelete = (service: MicroServiceVo) => {
  ElMessageBox.confirm(`是否确定删除微应用`, '', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(() => {
    MicroServiceApi.updateService({
      serviceId: service.serviceId,
      serviceStatus: 'deleted'
    } as MicroServiceUpdateReq).then(() => {
      ElMessage({
        message: `${service.serviceName} 微服务删除成功`,
        type: 'success',
      })
      onQuery()
    })
  })
}

const onMicroServiceUpdateDone = (success: boolean) => {
  editAppProps.value.visible = false
  if (success) {
    onQuery()
  }
}

onMounted(() => {
  MicroServiceApi.listServiceStateOptions().then((res) => {
    appStatusOptions.value = res ?? []
  })
  onQuery()
})
</script>

<style scoped>
.micro-app-view {
  width: 100%;
  padding: 15px;
  height: 100%;
  box-sizing: border-box;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
}

.micro-apps-table {
  width: 100%;
  height: 100%;
  flex: 1;
}
:deep(.el-table__body) {
  height: 100% !important;
  width: 100% !important;
}
</style>
