// 模拟后端动态生成路由
import { defineFakeRoute } from "vite-plugin-fake-server/client";

/**
 * roles：页面级别权限，这里模拟二种 "admin"、"common"
 * admin：管理员角色
 * common：普通角色
 */
const permissionRouter = {
  path: "/permission",
  meta: {
    title: "权限管理",
    icon: "ep:lollipop",
    rank: 10
  },
  children: [
    {
      path: "/permission/page/index",
      name: "PermissionPage",
      meta: {
        title: "页面权限",
        roles: ["admin", "common"]
      }
    },
    {
      path: "/permission/button",
      meta: {
        title: "按钮权限",
        roles: ["admin", "common"]
      },
      children: [
        {
          path: "/permission/button/router",
          component: "permission/button/index",
          name: "PermissionButtonRouter",
          meta: {
            title: "路由返回按钮权限",
            auths: [
              "permission:btn:add",
              "permission:btn:edit",
              "permission:btn:delete"
            ]
          }
        },
        {
          path: "/permission/button/login",
          component: "permission/button/perms",
          name: "PermissionButtonLogin",
          meta: {
            title: "登录接口返回按钮权限"
          }
        }
      ]
    }
  ]
};

const testRouter = {
  path: "/testAsync",
  redirect: "/testAsync/index",
  meta: {
    // icon: "ri/ancient-gate-line", // 离线
    icon: "ri:alarm-snooze-fill", // 在线icon
    title: "动态一个二级菜单",
    rank: 9
  },
  children: [
    {
      path: "/testAsync/index",
      name: "Test",
      /**
       * 方案1： 不写component，那么根据path去匹配页面。所以路径要正确。
       * 方案2：如后面的路由。component传入页面的路径地址。
       */
      // component: () => import("@/views/testAsync/index.vue"),
      meta: {
        title: "测试动态路由页面"
        // 只有一个二级菜单的时候，默认一级菜单不显示。设置为true，则显示。
        // showParent: true
      }
    },
    {
      path: "/testAsync/index2",
      name: "Test2",
      component: "editPage",
      meta: {
        title: "views下面"
      }
    },
    {
      path: "/testAsync/index3",
      name: "Test3",
      component: "testAsync/AddPage",
      meta: {
        title: "testAsync下面"
      }
    }
  ]
};

export default defineFakeRoute([
  {
    url: "/get-async-routes",
    method: "get",
    response: () => {
      return {
        success: true,
        data: [permissionRouter, testRouter]
      };
    }
  }
]);
