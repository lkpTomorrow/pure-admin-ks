<template>
  <div>
    <div>
      静态路由: 1.自己配置router/modules即可。路径可以随便指定;
      2.更新icon：src/components/ReIcon/src/offlineIcon.ts
    </div>
    我是Test测试页面
  </div>
</template>
<script setup lang="ts">
defineOptions({
  name: "Test"
});
</script>

<style scoped lang="scss">
.test {
  font-size: 14px;
}
</style>
