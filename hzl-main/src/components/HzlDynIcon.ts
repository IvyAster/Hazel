import { createVNode, defineComponent } from 'vue'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import { ElIcon } from 'element-plus'

const HzlDynIcon = defineComponent({
  name: 'HzlDynIcon',
  props: {
    icon: {
      type: String,
      required: true
    },
    size: {
      type: Number,
      default: undefined
    },
    color: {
      type: String,
      default: undefined
    }
  },
  setup(props) {
    return () => {
      const { icon, size, color } = props
      if (!ElementPlusIconsVue[icon as keyof typeof ElementPlusIconsVue]) {
        console.warn(`HzlDynIcon "${icon}" does not exist`)
        return null
      }
      return createVNode(
        ElIcon,
        { size, color },
        { default: () => createVNode(ElementPlusIconsVue[icon as keyof typeof ElementPlusIconsVue]) }
      )
    }
  }
})
HzlDynIcon.props = ['icon', 'size', 'color'] as const
export default HzlDynIcon
