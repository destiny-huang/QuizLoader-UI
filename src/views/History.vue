<template>
  <div>
    <h2>待处理业务</h2>

    <table border="1" cellpadding="6">
      <tr>
        <th>ID</th>
        <th>学科</th>
        <th>题型</th>
        <th>状态</th>
        <th>操作</th>
      </tr>

      <tr v-for="t in tasks" :key="t.id">
        <td>{{ t.id }}</td>
        <td>{{ t.subject_id }}</td>
        <td>{{ t.question_type }}</td>
        <td>{{ t.status }}</td>
        <td>
          <button @click="show(t)">查看</button>
        </td>
      </tr>
    </table>

    <div v-if="current">
      <h3>Markdown</h3>
      <pre>{{ current.markdown }}</pre>
      <button @click="current=null">关闭</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '@/utils/api'

const tasks = ref([])
const current = ref(null)

function load() {
  api.get('/tasks')
    .then(res => tasks.value = res.data)
    .catch(err => console.error(err))
}

function show(t) {
  current.value = t
}

onMounted(load)
</script>
