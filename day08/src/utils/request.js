// 导入axios
import axios from 'axios'
import { Toast } from 'vant'
import store from '@/store';

// 创建了一个axios实例对象
const request = axios.create({
  baseURL: 'http://smart-shop.itheima.net/index.php?s=/api',
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',// 👈 必须有！
    'platform': 'H5' // 👈 必填！根据你的客户端类型填写
  }
});

// 添加请求拦截器
request.interceptors.request.use(function (config) {
  const token=store.state.user.userInfo.token
  if (token){
    config.headers['Access-Token']=token
    config.headers.platform='H5'
  }

  return config
}, function (error) {
  // 对请求错误做些什么
  return Promise.reject(error)
})

// 添加一个响应拦截器
request.interceptors.response.use(function (respones) {
  const res = respones.data
  if (res.status !== 200) {
    Toast(res.message)
    return Promise.reject(res.message)
  }
  // 对响应数据做点什么
  return res
}, function (error) {
  // 对响应错误做点什么
  return Promise.reject(error);
});

// 导出axios的实力对象
export default request
