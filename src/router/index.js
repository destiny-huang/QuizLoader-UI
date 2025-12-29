import { createRouter, createWebHistory } from "vue-router"
import Home from "../views/Home.vue"
import InputQuestion from "../views/InputQuestion.vue"
import History from "../views/History.vue"
import StyleConfig from "../views/StyleConfig.vue"

const routes = [
  {
    path: "/",
    component: () => import("../layout/MainLayout.vue"),
    children: [
      { path: "", component: Home },
      { path: "input", component: InputQuestion },
      { path: "history", component: History },
      { path: "style", component: StyleConfig }
    ]
  }
]

export default createRouter({
  history: createWebHistory(),
  routes
})
