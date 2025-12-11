<template>
  <div class="hzl-system-container">
    <el-form inline style="display: flex; align-items: center">
      <el-form-item>
        <el-button type="primary" :icon="Search" @click="onQuery">查询</el-button>
      </el-form-item>
      <el-form-item style="margin-left: auto">
        <el-button type="primary" :icon="Plus" @click="onEdit(null)">新增</el-button>
      </el-form-item>
    </el-form>
    <div class="micro-menu-table">
      <el-table :data="menus" style="min-height: 80vh" row-key="menuId">
        <el-table-column prop="menuName" label="菜单名称" width="180" align="left" />
        <el-table-column prop="menuIcon" label="图标" header-align="center" align="center" width="80">
          <template #default="{row}">
            <HzlDynIcon v-if="row.menuIcon" :icon="row.menuIcon"/>
          </template>
        </el-table-column>
        <el-table-column prop="menuTypeName" label="类型" align="center" width="80"/>
        <el-table-column prop="menuActionTypeName" label="响应动作" align="center" width="120" />
        <el-table-column prop="menuRoute" label="路由" align="center" show-overflow-tooltip/>
        <el-table-column prop="authority" label="授权标识" align="center" show-overflow-tooltip />
        <el-table-column prop="cts" label="创建时间" align="center" width="180"  />
        <el-table-column prop="uts" label="更新时间" align="center" width="180" />
        <el-table-column prop="menuStatus" label="当前状态" align="center" width="80" >
          <template #default="{ row }">
            <span v-if="!row.menuStatus"></span>
            <el-tag v-else-if="row.menuStatus === 'open'" type="success">开启</el-tag>
            <el-tag v-else type="info">关闭</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" align="center">
          <template #default="{ row }">
            <el-button
              :type="row.menuStatus === 'closed' ? 'success' : 'danger'"
              size="small"
              @click="onUpdateStatus(row)"
            >
              {{ row.menuStatus === 'closed' ? '开启' : '关闭' }}
            </el-button>
            <el-button type="primary" size="small" @click="onEdit(row)">编辑</el-button>
            <el-button type="danger" size="small" @click="onDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <MenuEditDialog
      :title="editMenuPros.title"
      :visible="editMenuPros.visible"
      :edit-menu="editMenuPros.menu"
      :menu-types="editMenuPros.menuTypes"
      :menu-actions="editMenuPros.menuActions"
      :menus="editMenuPros.menus"
      @update-done="onEditDone"
    />
  </div>
</template>
<script setup lang="ts">
import { Plus, Search } from '@element-plus/icons-vue'
import { onMounted, ref } from 'vue'
import {
  MenuApi,
  type MenuQueryReq,
  type MenuUpdateReq,
  type MenuVo,
} from '@/api/MenuApi.ts'
import MenuEditDialog from '@/views/menu/components/MenuEditDialog.vue'
import type { Meta } from '@/model/CommonModel.ts'
import { ElMessageBox } from 'element-plus'
import {ElMessage} from "element-plus";
import HzlDynIcon from '@/components/HzlDynIcon.ts'

import {useAuthStore} from '@/stores/AuthStore.ts';
const authStore = useAuthStore();

const req = ref({
  //appId: authStore.getAppId(), //'data-map',
} as MenuQueryReq)

const menus = ref([] as MenuVo[])

const onQuery = () => {
  req.value.appId = authStore.getAppId() || '' as string;
  MenuApi.treeMenu(req.value).then((res) => {
    menus.value = res || [] as MenuVo[]
  })
}

const onEdit = (item?: MenuVo | null) => {
  if (item) {
    editMenuPros.value.menu = item
  }
  Promise.all([
    MenuApi.listMenuTypeOptions(),
    MenuApi.listMenuActionOptions(),
    MenuApi.treeMenu({ appId: editMenuPros.value.menu.appId } as MenuQueryReq),
  ]).then(([types, actions, menus]) => {
    editMenuPros.value.menuTypes = types
    editMenuPros.value.menuActions = actions
    editMenuPros.value.menus = menus
    editMenuPros.value.visible = true
  })
}

const onUpdateStatus = (menu: MenuVo) => {
  MenuApi.updateMenu({
    menuId: menu.menuId,
    menuStatus: menu.menuStatus === 'open' ? 'closed' : 'open',
  } as MenuUpdateReq).then((res) => {
    menu.menuStatus = res.menuStatus
  })
}

const onDelete = (menu: MenuVo) => {
  ElMessageBox.confirm(`是否确定删除菜单`, '', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(() => {
    MenuApi.updateMenu(
      {menuId: menu.menuId, menuStatus: 'deleted'} as MenuUpdateReq
    ).then(() => {
      ElMessage({
        message: `${menu.menuName} 菜单删除成功`,
        type: 'success',
      })
    })
  })
}

const editMenuPros = ref({
  visible: false,
  title: '新增菜单',
  menu: {
    appId: authStore.getAppId(), //'data-map',
    menuType: 'menu',
    weight: 1,
    menuActionType: 'route',
  } as MenuVo,
  menuTypes: [] as Meta<string, string>[],
  menuActions: [] as Meta<string, string>[],
  menus: [] as MenuVo[],
})

const onEditDone = (action: boolean) => {
  editMenuPros.value.visible = false
  editMenuPros.value.menu = {
    appId: authStore.getAppId(), //'data-map',
  } as MenuVo
  if (action) {
    onQuery()
  }
}

onMounted(() => {
  onQuery()
})
</script>
<style scoped></style>
