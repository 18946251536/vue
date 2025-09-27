<template>
    <!-- 输入框 -->
    <header id="header">
        <h1>记事本</h1>
        <input placeholder="请输入任务" class="new-todo" v-model="jobName" @keyup.enter="handleAdd" />
        <button class="add" @click="handleAdd">添加任务</button>
    </header>
</template>

<script>
export default {
    data() {
        return {
            jobName: ''
        }
    },
    methods: {
        handleAdd() {
            // 为空的时候不能输入
            if(this.jobName.trim()===''){
                alert("输入的任务不能为空！")
                return
            }
            this.$emit('add',this.jobName)
            this.jobName=''
        }
    }

}

</script>

<style ></style>