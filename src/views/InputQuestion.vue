<template>
  <div class="input-question">
    <h2>PDF 转题目任务提交</h2>

    <!-- PDF 文件选择 -->
    <div class="form-item">
      <label>选择 PDF 文件：</label>
      <input type="file" accept=".pdf" @change="onFileChange" />
    </div>

    <!-- subject_id -->
    <div class="form-item">
      <label>学科 ID：</label>
      <input type="number" v-model.number="subjectId" />
    </div>

    <!-- group_id -->
    <div class="form-item">
      <label>分组 ID：</label>
      <input type="number" v-model.number="groupId" />
    </div>

    <!-- knowledge_id -->
    <div class="form-item">
      <label>知识点 ID：</label>
      <input type="number" v-model.number="knowledgeId" />
    </div>

    <!-- question_type -->
    <div class="form-item">
      <label>题目类型：</label>
      <input type="number" v-model.number="questionType" />
    </div>

    <!-- 提交按钮 -->
    <div class="form-item">
      <button :disabled="submitting" @click="submit">
        {{ submitting ? '正在提交…' : '提交任务' }}
      </button>
    </div>

    <!-- 结果提示 -->
    <div v-if="result" class="result">
      <p>任务创建成功，Task ID：{{ result.task_id }}</p>
    </div>

    <div v-if="error" class="error">
      <p>提交失败：{{ error }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'

/* =========================
 * 表单状态
 * ========================= */
const file = ref(null)

const subjectId = ref(null)
const groupId = ref(null)
const knowledgeId = ref(null)
const questionType = ref(null)

const submitting = ref(false)
const result = ref(null)
const error = ref(null)

/* =========================
 * 文件选择
 * ========================= */
function onFileChange(e) {
  const files = e.target.files
  if (files && files.length > 0) {
    file.value = files[0]
  }
}

/* =========================
 * 提交逻辑
 * ========================= */
async function submit() {
  error.value = null
  result.value = null

  // —— 基本校验（前端兜底，避免无意义请求）——
  if (!file.value) {
    error.value = '请先选择 PDF 文件'
    return
  }
  if (
    subjectId.value === null ||
    groupId.value === null ||
    knowledgeId.value === null ||
    questionType.value === null
  ) {
    error.value = '请填写完整的题目信息参数'
    return
  }

  const formData = new FormData()
  formData.append('pdf', file.value)                    // ⚠️ 必须叫 pdf
  formData.append('subject_id', subjectId.value)
  formData.append('group_id', groupId.value)
  formData.append('knowledge_id', knowledgeId.value)
  formData.append('question_type', questionType.value)

  submitting.value = true

  try {
    const res = await axios.post(
      'http://119.45.149.168:8000/tasks/from_pdf',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data'
        },
        timeout: 60000
      }
    )

    result.value = res.data
  } catch (err) {
    console.error(err)
    if (err.response) {
      error.value = `后端错误：${err.response.status}`
    } else {
      error.value = '网络或服务器不可达'
    }
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.input-question {
  max-width: 480px;
  margin: 40px auto;
  padding: 24px;
  border: 1px solid #ddd;
  border-radius: 6px;
}

.form-item {
  margin-bottom: 16px;
}

label {
  display: inline-block;
  width: 90px;
}

input[type="number"],
input[type="file"] {
  width: 260px;
}

button {
  padding: 6px 16px;
}

.result {
  margin-top: 16px;
  color: #2e7d32;
}

.error {
  margin-top: 16px;
  color: #c62828;
}
</style>
