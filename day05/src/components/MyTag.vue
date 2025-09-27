<template>
    <div class="my-tag">
        <input 
            v-if="isEdit"
            ref="inp"
            class="input" 
            type="text" 
            placeholder="输入标签"
            :value="value"
            @blur="isEdit=false"
            @keyup.enter="handleEnter"/>
        <div v-else
            class="text"
            @dblclick="handleClick">{{ value }}</div>
    </div>
</template>

<script>
export default{
    props:{
        value:String
    },
    data(){
        return{
            isEdit:false
        }
    },
    methods:{
        handleClick(){
            this.isEdit=true
        },
        handleEnter(e){
            // console.log(e.target.value)
            this.$emit('input',e.target.value)
            this.isEdit=false
        }
    }

}
</script>

<style lang="less" scoped>
.my-tag {
  cursor: pointer;
  .input {
    appearance: none;
    outline: none;
    border: 1px solid #ccc;
    width: 100px;
    height: 40px;
    box-sizing: border-box;
    padding: 10px;
    color: #666;
    &::placeholder {
      color: #666;
    }
  }
}
</style>