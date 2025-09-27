import Vue from 'vue'
import App from './App.vue'

// 引入VueRouter插件
import VueRouter from 'vue-router'
Vue.use(VueRouter)


const router=new VueRouter()

Vue.directive('focus',{
  inserted(el){
    el.focus()
  }
})

Vue.config.productionTip = false

new Vue({
  render: h => h(App),
  router
}).$mount('#app')
