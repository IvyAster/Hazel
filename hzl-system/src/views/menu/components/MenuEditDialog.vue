<template>
  <el-dialog
    :model-value="props.visible"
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
      <el-form-item>
        <el-radio-group v-model="req.menuType" :disabled="!!req.menuId">
          <el-radio v-for="item in menuTypes" :key="item.key" :value="item.key">
            {{ item.value }}
          </el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item prop="menuName" label="名称">
        <el-input v-model="req.menuName" placeholder="请输入名称"></el-input>
      </el-form-item>
      <el-form-item prop="parentName" label="上级菜单" class="popover-list">
        <el-popover ref="menuListPopover" placement="bottom-start" trigger="click" :width="400">
          <template #reference>
            <el-input v-model="menuParentName" :readonly="true" placeholder="顶级菜单" clearable />
          </template>
          <div>
            <el-tree
              ref="menuListTree"
              v-model="req.parentId"
              :data="menus"
              :props="{ label: 'menuName', children: 'children' }"
              node-key="menuId"
              :highlight-current="true"
              :expand-on-click-node="false"
              accordion
              @current-change="onTreeNodeChange"
            >
            </el-tree>
          </div>
        </el-popover>
      </el-form-item>
      <el-form-item v-if="req.menuType === 'menu'" prop="menuRoute" label="路由">
        <el-input v-model="req.menuRoute" placeholder="路由"></el-input>
        <el-checkbox v-model="useRouteParam" @change="onParamChanged">启用路由参数</el-checkbox>
      </el-form-item>
      <el-form-item v-if="useRouteParam" prop="routeParam" label="路由参数设置">
        <el-input
          v-model="req.routeParam"
          :rows="4"
          type="textarea"
          placeholder="设置路由参数, 具体参数使用协议由路由加载时决定, 本参数原样返回, 推荐json"
        />
      </el-form-item>
      <el-form-item prop="weight" label="排序权重">
        <el-input-number v-model="req.weight" controls-position="right" :min="0" label="排序权重" />
      </el-form-item>
      <el-form-item v-if="req.menuType === 'menu'" prop="menuActionType" label="打开方式">
        <el-radio-group v-model="req.menuActionType">
          <el-radio v-for="item in menuActions" :key="item.key" :value="item.key">
            {{ item.value }}
          </el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item prop="authority" label="授权标识">
        <el-input
          v-model="req.authority"
          placeholder="多个用逗号分隔，如：sys:menu:save,sys:menu:update"
        ></el-input>
      </el-form-item>
      <el-form-item v-if="req.menuType === 'menu'" prop="icon" label="图标" class="popover-list">
        <el-popover ref="iconListPopover" placement="top-start" trigger="click" :width="800" popper-class="mod__menu-icon-popover">
          <template #reference>
            <el-input v-model="req.menuIcon" :readonly="true" placeholder="图标"> </el-input>
          </template>
          <div class="mod__menu-icon-inner">
            <div class="icon-list-container">
              <el-button v-for="(item, index) in icons" :key="index" :class="{ 'is-active': req.menuIcon === item }" @click="onIconClick(item)">
                <!--<svg-icon :icon="item"></svg-icon>-->
                <HzlDynIcon :icon="item"/>
              </el-button>
            </div>
          </div>
        </el-popover>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="onClose">取消</el-button>
      <el-button type="primary" @click="onSubmit">确定</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref, watch } from 'vue'
import { type FormInstance, type FormRules } from 'element-plus'
import type { Meta } from '@/model/CommonModel.ts'
import { MenuApi, type MenuUpdateReq, type MenuVo } from '@/api/MenuApi.ts'
import { ElMessageBox } from 'element-plus'
import HzlDynIcon from '@/components/HzlDynIcon.ts'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

type MenuEditProps = {
  visible: boolean
  title: string
  editMenu: MenuVo
  menuTypes: Meta<string, string>[]
  menuActions: Meta<string, string>[]
  menus: MenuVo[]
}

const menuListTree = ref()

// const listIcons = (): string[] => {
//   return ICON_LIST.value
// }

const props = defineProps<MenuEditProps>()
const emit = defineEmits(['updateDone'])

const req = ref({} as MenuUpdateReq)

const menuParentName = ref('顶级菜单')

const ruleFormRef = ref<FormInstance>()
const rules = reactive<FormRules>({
  appId: [{ required: true, message: '菜单所属应用不能为空', trigger: 'blur' }],
  menuName: [{ required: true, message: '菜单名称不能为空', trigger: 'blur' }],
  menuType: [{ required: true, message: '菜单类型不能为空', trigger: 'blur' }],
  menuActionType: [{ required: true, message: '菜单动作响应类型不能为空', trigger: 'blur' }],
  weight: [{ required: true, message: '菜单排序权重不能为空', trigger: 'blur' }],
})

const onClose = () => {
  ruleFormRef.value?.resetFields()
  emit('updateDone', false)
}

const menuListPopover = ref()

const icons = ref([] as string[])

const iconListPopover = ref()

const onIconClick = (icon: string) =>{
  req.value.menuIcon = icon
  iconListPopover.value?.hide()
}

const onTreeNodeChange = (node: MenuVo) => {
  console.log('onTreeNodeChange: ', node)
  menuParentName.value = node.menuName
  req.value.parentId = node.menuId
  menuListPopover.value.hide()
}

const useRouteParam = ref(false)

const onParamChanged = (checked: boolean) => {
  if (!checked && req.value.routeParam) {
    ElMessageBox.confirm(`是否关闭路由参数? 关闭后路由参数将重置`, '', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        req.value.routeParam = undefined
      })
      .catch(() => {
        useRouteParam.value = true
      })
  }
}

const onSubmit = () => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  ruleFormRef.value?.validate((v, f) => {
    if (v) {
      if (req.value.menuId) {
        MenuApi.updateMenu(req.value).then(() => {
          emit('updateDone', true)
        })
      } else {
        MenuApi.createMenu(req.value).then(() => {
          emit('updateDone', true)
        })
      }
    }
  })
}

watch(
  () => props.editMenu,
  (nv) => {
    if (nv.routeParam) {
      useRouteParam.value = true
    }
    if (nv.menuId && nv.menuId === nv.parentId) {
      menuParentName.value = ''
    } else {
      menuParentName.value = nv.parentName ?? ''
    }

    req.value = { ...nv }
  },
  { deep: true, immediate: true },
)

onMounted(() => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  for (const [key, _component] of Object.entries(ElementPlusIconsVue)) {
    icons.value.push(key)
  }
})
</script>

<style scoped>
.icon-list-container{
  width: 100%;
  overflow-y: auto;
}
</style>
