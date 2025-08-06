export default {
  path: "/test",
  redirect: "/test/index",
  meta: {
    // icon: "ri/ancient-gate-line",
    icon: "iconamoon:3d-fill", // 在线icon
    // showLink: false,
    title: "只有一个二级菜单",
    rank: 9
  },
  children: [
    {
      path: "/test/index",
      name: "Test",
      component: () => import("@/views/test.vue"),
      meta: {
        title: "测试静态路由页面"
        // 只有一个二级菜单的时候，默认一级菜单不显示。设置为true，则显示。
        // showParent: true
      }
    }
    // {
    //   path: "/test2/index",
    //   name: "Test2",
    //   component: () => import("@/views/test.vue"),
    //   meta: {
    //     title: "测试静态路由页面2"
    //   }
    // }
  ]
} satisfies RouteConfigsTable;
