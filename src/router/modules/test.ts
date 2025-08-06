export default {
  path: "/test",
  redirect: "/test/index",
  meta: {
    icon: "ri/ancient-gate-line",
    // showLink: false,
    title: "测试页面一级菜单",
    rank: 9
  },
  children: [
    {
      path: "/test/index",
      name: "Test",
      component: () => import("@/views/test.vue"),
      meta: {
        title: "测试页面"
      }
    }
  ]
} satisfies RouteConfigsTable;
