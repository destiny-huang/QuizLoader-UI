<template>
  <div>
    <h1>Quiz自动录题系统</h1>

    <div class="topic-box">
      <label>主题内容（可编辑）</label>
      <textarea
        v-model="topic"
        placeholder="在这里输入你的主题说明或备注..."
      />
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue"

const topic = ref("")
</script>

<style scoped>
.topic-box {
  margin-top: 20px;
}

textarea {
  width: 100%;
  height: 160px;
  padding: 12px;
  font-size: 14px;
  resize: vertical;
}
</style>
