<template>
  <section id="app">
    <TodoHeader @add="handleAdd"></TodoHeader>
    <TodoMain :list="list" @del="handleDel"></TodoMain>
    <TodoFooter :list="list" @clear="handelClear"></TodoFooter>
  </section>

</template>

<script>
import TodoFooter from './components/TodoFooter.vue';
import TodoHeader from './components/TodoHeader.vue';
import TodoMain from './components/TodoMain.vue';

export default {
  data() {
    return {
      // 定义需要展示的任务项列表
      // list: [
      //   { id: "1001", content: "吃饭" },
      //   { id: "1002", content: "追剧" },
      //   { id: "1003", content: "学习" },
      //   { id: "1004", content: "看电影" },
      //   { id: "1005", content: "晨跑" },
      // ]
      list:JSON.parse(localStorage.getItem('list'))||[
          { id: "1001", content: "吃饭" },
        { id: "1002", content: "追剧" },
        { id: "1003", content: "学习" },
        { id: "1004", content: "看电影" },
        { id: "1005", content: "晨跑" }
      ]
    }
  },
  watch:{
    list:{
      deep:true,
      handler(newValue){
        localStorage.setItem('list',JSON.stringify(newValue))
      }
    }
  },
  methods: {
    handleAdd(newValue) {
      this.list.unshift({
        id: +new Date(),
        content: newValue
      })
    },
    handleDel(newValue){
      this.list=this.list.filter(item=>item.id!==newValue)
    },
    handelClear(){
      this.list=[]
    }
  },
  components: {
    TodoFooter,
    TodoHeader,
    TodoMain
  }
}

</script>

<style></style>