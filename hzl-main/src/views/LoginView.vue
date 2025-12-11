<template>
  <div class="login" :style="{ backgroundImage: 'url(' + login_bg + ')' }">
    <div class="login-box">
      <div class="login-form">
        <h1></h1>
        <h2>欢迎登录</h2>
        <el-form
          label-position="top"
          label-width="80px"
          :model="loginReq"
          :rules="rules"
          ref="ruleFormRef"
          @submit.prevent="onLogin"
        >
          <el-form-item label="账号" prop="account">
            <el-input v-model="loginReq.account" placeholder="请输入账号">
              <template #prepend
                ><el-icon> <User /> </el-icon></template
            ></el-input>
          </el-form-item>

          <el-form-item label="密码" prop="password">
            <el-input
              v-model="loginReq.password"
              type="password"
              show-password
              placeholder="请输入密码"
            >
              <template #prepend
                ><el-icon>
                  <Key />
                </el-icon> </template
            ></el-input>
          </el-form-item>
          <!--          <el-form-item label="验证码" prop="code">-->
          <!--            <el-input-->
          <!--              v-model="loginReq.code"-->
          <!--              required-->
          <!--              placeholder="请输入验证码"-->
          <!--              style="max-width: 600px"-->
          <!--            >-->
          <!--              <template #prepend-->
          <!--              ><el-icon>-->
          <!--                <PriceTag />-->
          <!--              </el-icon>-->
          <!--              </template>-->
          <!--              <template #append>-->
          <!--                <span>{{ verificationCode }}</span></template-->
          <!--              >-->
          <!--            </el-input>-->
          <!--          </el-form-item>-->

          <el-form-item>
            <el-button type="primary" native-type="submit" style="width: 100%">登 录</el-button>
          </el-form-item>
        </el-form>

        <p class="tips">
          <el-checkbox
            v-model="rememberMeChecked"
            label="记住密码"
            size="large"
            @change="onRememberMe"
          />
        </p>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { User, Key, PriceTag } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import { useRouter } from 'vue-router'
const router = useRouter()

import login_bg from '@/assets/images/login_b3.png'
import { AccountApi, type LoginReq } from '@/api/AccountApi.ts'
import { useAuthStore } from '@/stores/AuthStore.ts'
import { encrypt } from '@/utils/encrypt.ts'
const authStore = useAuthStore()

const loginReq = ref({} as LoginReq)
//const verificationCode = ref();
const ruleFormRef = ref<FormInstance>()
const rememberMeChecked = ref(false)
const rules = reactive<FormRules>({
  account: [{ required: true, message: '请输入账号', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
  //code: [{ required: true, message: '请输入验证码', trigger: 'blur' }],
})

const onLogin = () => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  ruleFormRef.value?.validate((v, _f) => {
    if (v) {
      AccountApi.loginTask().then((task) => {
        const password = encrypt(
          task.key,
          //decodedPublicKey,
          //publicKey.toHex(true),
          //new TextEncoder().encode(loginReq.value.password),
          loginReq.value.password,
        );
        AccountApi.login({
          taskId: task.taskId,
          account: loginReq.value.account,
          password: password,
        } as LoginReq).then((res) => {
          authStore.setToken(res.token)
          router.push('/')
        })
      })

      // if (verificationCode.value !== loginReq.value.code) {
      //   ElMessage.error('验证码错误');
      //   verificationCode.value = Randoms.randomString(6)
      //   return;
      // }
      // PassportApi.login(loginReq.value as LoginVo).then(res => {
      //   if(rememberMeChecked.value){
      //     doRememberMe()
      //   }
      //   localStorage.setItem(PPF_USER, JSON.stringify(res))
      //   router.push('/')
      // })
    }
  })
}

const doRememberMe = () => {
  // if(rememberMeChecked.value){
  //   localStorage.setItem(PPF_REMEMBER_ME, "1")
  //   localStorage.setItem(PPF_ACCOUNT, JSON.stringify(
  //     {
  //       accountName: loginReq.value.phone,
  //       password: loginReq.value.password,
  //     } as RememberMeAccountVo
  //   ))
  // }else{
  //   localStorage.removeItem(PPF_REMEMBER_ME)
  //   localStorage.removeItem(PPF_ACCOUNT)
  // }
}

const onRememberMe = (checked: boolean) => {
  rememberMeChecked.value = checked
  if (!checked) {
    doRememberMe()
  }
}

// const changeBackground = () => {
//   if(currentBackgroundIndex.value === 0){
//     currentBackgroundIndex.value = 1
//   }else{
//     currentBackgroundIndex.value = 0
//   }
// };

onMounted(() => {
  // const rememberMe = localStorage.getItem(PPF_REMEMBER_ME);
  // if(rememberMe){
  //   const account: RememberMeAccountVo = JSON.parse(localStorage.getItem(PPF_ACCOUNT)??'{}')
  //   if(account.accountName && account.password){
  //     loginReq.value.phone = account.accountName
  //     loginReq.value.password = account.password
  //     rememberMeChecked.value = true
  //   }
  // }
  // verificationCode.value = Randoms.randomString(6)
  // setInterval(() => {
  //   changeBackground();
  // }, 10000);
})
</script>
<style lang="scss" scoped>
.login {
  width: 100%;
  height: 100vh;
  background-size: 80% 100%;
  background-repeat: no-repeat;
  background-position: left;
  transition: background-image 0.8s ease; /* 添加这行 */

  // background: url('@/assets/images/login_bg.png') no-repeat center / cover;
}
.login-box {
  width: 42%;
  height: 100%;
  float: right;
  background-color: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  position: relative;
  .login-form {
    // height: 100%;
    max-width: 440px;
    // margin: 30% auto;
    border-radius: 4px;
    background: #ffffff;
    box-shadow: 1px 4px 10px 1px rgba(0, 0, 0, 0.1);
    padding: 20px;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 100%;

    object-fit: cover;

    h1 {
      text-align: center;
      margin-bottom: 30px;
      color: #333;
    }
    h2 {
      text-align: left;
      margin-bottom: 30px;
      color: #333;
    }

    .el-form-item {
      margin-bottom: 15px;
    }

    .tips {
      text-align: left;
      font-size: 12px;
      color: #999;
      cursor: pointer;
    }
  }
}
</style>
