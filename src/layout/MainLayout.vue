<template>
  <div class="layout">
    <aside class="sidebar">
      <h2 class="logo">Quiz Tool</h2>
      <nav>
        <router-link to="/">首页</router-link>
        <router-link to="/input">录入题目</router-link>
        <router-link to="/history">历史记录</router-link>
        <router-link to="/style">自定义风格</router-link>
      </nav>
    </aside>

    <main class="content">
      <router-view />
    </main>
  </div>
</template>

<style scoped>
.layout {
  display: flex;
  height: 100vh;
}

.sidebar {
  width: 220px;
  background: #1f2937;
  color: white;
  padding: 20px;
}

.sidebar h2 {
  margin-bottom: 20px;
}

.sidebar a {
  display: block;
  color: #d1d5db;
  text-decoration: none;
  margin: 12px 0;
}

.sidebar a.router-link-active {
  color: #ffffff;
  font-weight: bold;
}

.content {
  flex: 1;
  padding: 24px;
  background: #f9fafb;
}
</style>
