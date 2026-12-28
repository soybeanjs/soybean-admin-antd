import type { ElegantConstRoute } from '@elegant-router/types';
import { HttpResponse } from 'msw';

/** 请求响应信封，与 Apifox 返回结构保持一致 */
export function mockSuccess<T>(data: T) {
  return HttpResponse.json({
    code: import.meta.env.VITE_SERVICE_SUCCESS_CODE || '0000',
    msg: '请求成功',
    data
  });
}

/** 错误响应信封 */
export function mockFail(code: string, msg: string) {
  return HttpResponse.json({
    code,
    msg,
    data: null
  });
}

/** 读取 JSON body，解析失败时返回空对象 */
export async function readJsonBody(request: Request): Promise<Record<string, unknown>> {
  try {
    const body = await request.json();

    return body && typeof body === 'object' ? (body as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}

/** Mock 账号，数据取自 Apifox 实际响应 */
export interface MockAccount {
  loginName: string;
  password: string;
  userId: string;
  userName: string;
  roles: string[];
  buttons: string[];
}

export const mockAccounts: MockAccount[] = [
  {
    loginName: 'Soybean',
    password: '123456',
    userId: '0',
    userName: 'Soybean',
    roles: ['R_SUPER'],
    buttons: ['B_CODE1', 'B_CODE2', 'B_CODE3']
  },
  {
    loginName: 'Admin',
    password: '123456',
    userId: '2',
    userName: 'Admin',
    roles: ['R_ADMIN'],
    buttons: ['B_CODE2', 'B_CODE3']
  },
  {
    loginName: 'User',
    password: '123456',
    userId: '3',
    userName: 'User01',
    roles: ['R_USER_COMMON'],
    buttons: ['B_CODE3']
  }
];

const TOKEN_PREFIX = 'mock-token-';
const REFRESH_TOKEN_PREFIX = 'mock-refresh-token-';

export function findAccountByLoginName(loginName: string): MockAccount | undefined {
  return mockAccounts.find(account => account.loginName === loginName);
}

export function createLoginToken(account: MockAccount): Api.Auth.LoginToken {
  return {
    token: `${TOKEN_PREFIX}${account.loginName}`,
    refreshToken: `${REFRESH_TOKEN_PREFIX}${account.loginName}`
  };
}

/** 刷新 token 时带时间戳生成新 token，旧 token 仍可通过前缀解析出账号 */
export function createRefreshedToken(account: MockAccount): Api.Auth.LoginToken {
  const timestamp = Date.now();

  return {
    token: `${TOKEN_PREFIX}${account.loginName}-${timestamp}`,
    refreshToken: `${REFRESH_TOKEN_PREFIX}${account.loginName}-${timestamp}`
  };
}

function parseAccountName(value: string | null | undefined, prefix: string): string | undefined {
  if (!value?.startsWith(prefix)) return undefined;

  return value.slice(prefix.length).split('-')[0] || undefined;
}

export function findAccountByAuthorization(authorization: string | null): MockAccount | undefined {
  const token = authorization?.replace(/^Bearer\s+/i, '') ?? null;
  const loginName = parseAccountName(token, TOKEN_PREFIX);

  return loginName ? findAccountByLoginName(loginName) : undefined;
}

export function findAccountByRefreshToken(refreshToken: unknown): MockAccount | undefined {
  const loginName = typeof refreshToken === 'string' ? parseAccountName(refreshToken, REFRESH_TOKEN_PREFIX) : undefined;

  return loginName ? findAccountByLoginName(loginName) : undefined;
}

/** 常量路由，包含 example 分支全部 constant 路由 */
/** 常量路由，取自本仓库 constant 路由 */
export const mockConstantRoutes: Api.Route.MenuRoute[] = [
  {
    id: '403',
    name: '403',
    path: '/403',
    component: 'layout.blank$view.403',
    meta: {
      title: '403',
      i18nKey: 'route.403',
      constant: true,
      hideInMenu: true
    }
  },
  {
    id: '404',
    name: '404',
    path: '/404',
    component: 'layout.blank$view.404',
    meta: {
      title: '404',
      i18nKey: 'route.404',
      constant: true,
      hideInMenu: true
    }
  },
  {
    id: '500',
    name: '500',
    path: '/500',
    component: 'layout.blank$view.500',
    meta: {
      title: '500',
      i18nKey: 'route.500',
      constant: true,
      hideInMenu: true
    }
  },
  {
    id: 'iframe-page',
    name: 'iframe-page',
    path: '/iframe-page/:url',
    component: 'layout.base$view.iframe-page',
    props: true,
    meta: {
      title: 'iframe-page',
      i18nKey: 'route.iframe-page',
      constant: true,
      hideInMenu: true,
      keepAlive: true
    }
  },
  {
    id: 'login',
    name: 'login',
    path: '/login/:module(pwd-login|code-login|register|reset-pwd|bind-wechat)?',
    component: 'layout.blank$view.login',
    props: true,
    meta: {
      title: 'login',
      i18nKey: 'route.login',
      constant: true,
      hideInMenu: true
    }
  }
];

/** 用户路由，包含本仓库全部页面菜单，meta.roles 控制角色可见性 */
export const mockUserRoutes: Api.Route.MenuRoute[] = [
  {
    id: 'exception',
    name: 'exception',
    path: '/exception',
    component: 'layout.base',
    meta: {
      title: 'exception',
      i18nKey: 'route.exception',
      icon: 'ant-design:exception-outlined',
      order: 7
    },
    children: [
      {
        name: 'exception_403',
        path: '/exception/403',
        component: 'view.403',
        meta: {
          title: 'exception_403',
          i18nKey: 'route.exception_403',
          icon: 'ic:baseline-block'
        }
      },
      {
        name: 'exception_404',
        path: '/exception/404',
        component: 'view.404',
        meta: {
          title: 'exception_404',
          i18nKey: 'route.exception_404',
          icon: 'ic:baseline-web-asset-off'
        }
      },
      {
        name: 'exception_500',
        path: '/exception/500',
        component: 'view.500',
        meta: {
          title: 'exception_500',
          i18nKey: 'route.exception_500',
          icon: 'ic:baseline-wifi-off'
        }
      }
    ]
  },
  {
    id: 'document',
    name: 'document',
    path: '/document',
    component: 'layout.base',
    meta: {
      title: 'document',
      i18nKey: 'route.document',
      order: 2,
      icon: 'mdi:file-document-multiple-outline'
    },
    children: [
      {
        name: 'document_antd',
        path: '/document/antd',
        component: 'view.iframe-page',
        props: {
          url: 'https://antdv.com/components/overview-cn'
        },
        meta: {
          title: 'document_antd',
          i18nKey: 'route.document_antd',
          order: 7,
          icon: 'logos:ant-design'
        }
      },
      {
        name: 'document_naive',
        path: '/document/naive',
        component: 'view.iframe-page',
        props: {
          url: 'https://www.naiveui.com/zh-CN/os-theme/docs/introduction'
        },
        meta: {
          title: 'document_naive',
          i18nKey: 'route.document_naive',
          order: 6,
          icon: 'logos:naiveui'
        }
      },
      {
        name: 'document_project',
        path: '/document/project',
        component: 'view.iframe-page',
        props: {
          url: 'https://docs.soybeanjs.cn/zh'
        },
        meta: {
          title: 'document_project',
          i18nKey: 'route.document_project',
          order: 1,
          localIcon: 'logo'
        }
      },
      {
        name: 'document_project-link',
        path: '/document/project-link',
        component: 'view.iframe-page',
        meta: {
          title: 'document_project-link',
          i18nKey: 'route.document_project-link',
          order: 2,
          localIcon: 'logo',
          href: 'https://docs.soybeanjs.cn/zh'
        }
      },
      {
        name: 'document_unocss',
        path: '/document/unocss',
        component: 'view.iframe-page',
        props: {
          url: 'https://unocss.dev/'
        },
        meta: {
          title: 'document_unocss',
          i18nKey: 'route.document_unocss',
          order: 5,
          icon: 'logos:unocss'
        }
      },
      {
        name: 'document_vite',
        path: '/document/vite',
        component: 'view.iframe-page',
        props: {
          url: 'https://cn.vitejs.dev/'
        },
        meta: {
          title: 'document_vite',
          i18nKey: 'route.document_vite',
          order: 4,
          icon: 'logos:vitejs'
        }
      },
      {
        name: 'document_vue',
        path: '/document/vue',
        component: 'view.iframe-page',
        props: {
          url: 'https://cn.vuejs.org/'
        },
        meta: {
          title: 'document_vue',
          i18nKey: 'route.document_vue',
          order: 3,
          icon: 'logos:vue'
        }
      }
    ]
  },
  {
    id: 'about',
    name: 'about',
    path: '/about',
    component: 'layout.base$view.about',
    meta: {
      title: 'about',
      i18nKey: 'route.about',
      icon: 'fluent:book-information-24-regular',
      order: 10
    }
  },
  {
    id: 'function',
    name: 'function',
    path: '/function',
    component: 'layout.base',
    meta: {
      title: 'function',
      i18nKey: 'route.function',
      icon: 'icon-park-outline:all-application',
      order: 6
    },
    children: [
      {
        name: 'function_hide-child',
        path: '/function/hide-child',
        meta: {
          title: 'function_hide-child',
          i18nKey: 'route.function_hide-child',
          icon: 'material-symbols:filter-list-off',
          order: 2
        },
        redirect: '/function/hide-child/one',
        children: [
          {
            name: 'function_hide-child_one',
            path: '/function/hide-child/one',
            component: 'view.function_hide-child_one',
            meta: {
              title: 'function_hide-child_one',
              i18nKey: 'route.function_hide-child_one',
              icon: 'material-symbols:filter-list-off',
              hideInMenu: true,
              activeMenu: 'function_hide-child'
            }
          },
          {
            name: 'function_hide-child_three',
            path: '/function/hide-child/three',
            component: 'view.function_hide-child_three',
            meta: {
              title: 'function_hide-child_three',
              i18nKey: 'route.function_hide-child_three',
              hideInMenu: true,
              activeMenu: 'function_hide-child'
            }
          },
          {
            name: 'function_hide-child_two',
            path: '/function/hide-child/two',
            component: 'view.function_hide-child_two',
            meta: {
              title: 'function_hide-child_two',
              i18nKey: 'route.function_hide-child_two',
              hideInMenu: true,
              activeMenu: 'function_hide-child'
            }
          }
        ]
      },
      {
        name: 'function_multi-tab',
        path: '/function/multi-tab',
        component: 'view.function_multi-tab',
        meta: {
          title: 'function_multi-tab',
          i18nKey: 'route.function_multi-tab',
          icon: 'ic:round-tab',
          multiTab: true,
          hideInMenu: true,
          activeMenu: 'function_tab'
        }
      },
      {
        name: 'function_request',
        path: '/function/request',
        component: 'view.function_request',
        meta: {
          title: 'function_request',
          i18nKey: 'route.function_request',
          icon: 'carbon:network-overlay',
          order: 3
        }
      },
      {
        name: 'function_super-page',
        path: '/function/super-page',
        component: 'view.function_super-page',
        meta: {
          title: 'function_super-page',
          i18nKey: 'route.function_super-page',
          icon: 'ic:round-supervisor-account',
          order: 5,
          roles: ['R_SUPER']
        }
      },
      {
        name: 'function_tab',
        path: '/function/tab',
        component: 'view.function_tab',
        meta: {
          title: 'function_tab',
          i18nKey: 'route.function_tab',
          icon: 'ic:round-tab',
          order: 1
        }
      },
      {
        name: 'function_toggle-auth',
        path: '/function/toggle-auth',
        component: 'view.function_toggle-auth',
        meta: {
          title: 'function_toggle-auth',
          i18nKey: 'route.function_toggle-auth',
          icon: 'ic:round-construction',
          order: 4
        }
      }
    ]
  },
  {
    id: 'home',
    name: 'home',
    path: '/home',
    component: 'layout.base$view.home',
    meta: {
      title: 'home',
      i18nKey: 'route.home',
      icon: 'mdi:monitor-dashboard',
      order: 1
    }
  },
  {
    id: 'manage',
    name: 'manage',
    path: '/manage',
    component: 'layout.base',
    meta: {
      title: 'manage',
      i18nKey: 'route.manage',
      icon: 'carbon:cloud-service-management',
      order: 9,
      roles: ['R_ADMIN']
    },
    children: [
      {
        name: 'manage_menu',
        path: '/manage/menu',
        component: 'view.manage_menu',
        meta: {
          title: 'manage_menu',
          i18nKey: 'route.manage_menu',
          icon: 'material-symbols:route',
          order: 3,
          roles: ['R_ADMIN'],
          keepAlive: true
        }
      },
      {
        name: 'manage_role',
        path: '/manage/role',
        component: 'view.manage_role',
        meta: {
          title: 'manage_role',
          i18nKey: 'route.manage_role',
          icon: 'carbon:user-role',
          order: 2,
          roles: ['R_SUPER']
        }
      },
      {
        name: 'manage_user',
        path: '/manage/user',
        component: 'view.manage_user',
        meta: {
          title: 'manage_user',
          i18nKey: 'route.manage_user',
          icon: 'ic:round-manage-accounts',
          order: 1,
          roles: ['R_ADMIN']
        }
      },
      {
        name: 'manage_user-detail',
        path: '/manage/user-detail/:id',
        component: 'view.manage_user-detail',
        props: true,
        meta: {
          title: 'manage_user-detail',
          i18nKey: 'route.manage_user-detail',
          hideInMenu: true,
          roles: ['R_ADMIN'],
          activeMenu: 'manage_user'
        }
      }
    ]
  },
  {
    id: 'multi-menu',
    name: 'multi-menu',
    path: '/multi-menu',
    component: 'layout.base',
    meta: {
      title: 'multi-menu',
      i18nKey: 'route.multi-menu',
      order: 8
    },
    children: [
      {
        name: 'multi-menu_first',
        path: '/multi-menu/first',
        meta: {
          title: 'multi-menu_first',
          i18nKey: 'route.multi-menu_first',
          order: 1
        },
        children: [
          {
            name: 'multi-menu_first_child',
            path: '/multi-menu/first/child',
            component: 'view.multi-menu_first_child',
            meta: {
              title: 'multi-menu_first_child',
              i18nKey: 'route.multi-menu_first_child'
            }
          }
        ]
      },
      {
        name: 'multi-menu_second',
        path: '/multi-menu/second',
        meta: {
          title: 'multi-menu_second',
          i18nKey: 'route.multi-menu_second',
          order: 2
        },
        children: [
          {
            name: 'multi-menu_second_child',
            path: '/multi-menu/second/child',
            meta: {
              title: 'multi-menu_second_child',
              i18nKey: 'route.multi-menu_second_child'
            },
            children: [
              {
                name: 'multi-menu_second_child_home',
                path: '/multi-menu/second/child/home',
                component: 'view.multi-menu_second_child_home',
                meta: {
                  title: 'multi-menu_second_child_home',
                  i18nKey: 'route.multi-menu_second_child_home'
                }
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'user-center',
    name: 'user-center',
    path: '/user-center',
    component: 'layout.base$view.user-center',
    meta: {
      title: 'user-center',
      i18nKey: 'route.user-center',
      hideInMenu: true
    }
  }
];

/** 按角色过滤用户路由，R_SUPER 可见全部 */
export function getMockUserRoutesByRoles(roles: string[]): Api.Route.MenuRoute[] {
  if (roles.includes('R_SUPER')) return mockUserRoutes;

  const filter = (routes: ElegantConstRoute[]): ElegantConstRoute[] =>
    routes.flatMap(route => {
      const allowed = !route.meta?.roles?.length || route.meta.roles.some(role => roles.includes(role));
      const children = route.children ? filter(route.children) : undefined;

      if (children && !children.length) return [];
      if (!allowed) return [];

      return [{ ...route, ...(children ? { children } : {}) }];
    });

  return filter(mockUserRoutes) as Api.Route.MenuRoute[];
}

function collectRouteNames(routes: Api.Route.MenuRoute[]): string[] {
  return routes.flatMap(route => [
    String(route.name ?? ''),
    ...collectRouteNames((route.children ?? []) as Api.Route.MenuRoute[])
  ]);
}

export const mockHomeRoute: Api.Route.UserRoute['home'] = 'home';

export const mockRouteNames: string[] = Array.from(
  new Set([...collectRouteNames(mockConstantRoutes), ...collectRouteNames(mockUserRoutes)].filter(Boolean))
);
