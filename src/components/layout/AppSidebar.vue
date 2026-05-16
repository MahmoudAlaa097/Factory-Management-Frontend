<template>
  <aside
    :class="[
      'fixed mt-16 flex flex-col lg:mt-0 top-0 px-5 left-0 bg-white dark:bg-gray-900 dark:border-gray-800 text-gray-900 h-screen transition-all duration-300 ease-in-out z-99999 border-r border-gray-200',
      {
        'lg:w-[290px]': isExpanded || isMobileOpen || isHovered,
        'lg:w-[90px]': !isExpanded && !isHovered,
        'translate-x-0 w-[290px]': isMobileOpen,
        '-translate-x-full': !isMobileOpen,
        'lg:translate-x-0': true,
      },
    ]"
    @mouseenter="!isExpanded && (isHovered = true)"
    @mouseleave="isHovered = false"
  >
    <div
      :class="[
        'py-8 flex',
        !isExpanded && !isHovered ? 'lg:justify-center' : 'justify-start',
      ]"
    >
      <router-link to="/">
        <span
          v-if="isExpanded || isHovered || isMobileOpen"
          class="text-lg font-bold text-gray-800 dark:text-white tracking-tight"
        >
          FMS
        </span>
        <span v-else class="text-sm font-bold text-gray-800 dark:text-white">
          F
        </span>
      </router-link>
    </div>
    <div
      class="flex flex-col overflow-y-auto duration-300 ease-linear no-scrollbar"
    >
      <nav class="mb-6">
        <div class="flex flex-col gap-4">
          <div v-for="(menuGroup, groupIndex) in visibleMenuGroups" :key="groupIndex">
            <h2
              :class="[
                'mb-4 text-xs uppercase flex leading-[20px] text-gray-400',
                !isExpanded && !isHovered
                  ? 'lg:justify-center'
                  : 'justify-start',
              ]"
            >
              <template v-if="isExpanded || isHovered || isMobileOpen">
                {{ menuGroup.title }}
              </template>
              <HorizontalDots v-else />
            </h2>
            <ul class="flex flex-col gap-4">
              <li v-for="(item, index) in menuGroup.items" :key="item.name">
                <router-link
                  :to="item.path"
                  :class="[
                    'menu-item group',
                    {
                      'menu-item-active': isActive(item.path),
                      'menu-item-inactive': !isActive(item.path),
                    },
                  ]"
                >
                  <span
                    :class="[
                      isActive(item.path)
                        ? 'menu-item-icon-active'
                        : 'menu-item-icon-inactive',
                    ]"
                  >
                    <component :is="item.icon" />
                  </span>
                  <span
                    v-if="isExpanded || isHovered || isMobileOpen"
                    class="menu-item-text"
                    >{{ item.name }}</span
                  >
                </router-link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  </aside>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { GridIcon, BoxCubeIcon, ErrorIcon, UserGroupIcon, BoxIcon, PieChartIcon, DocsIcon, BellIcon, TableIcon, SettingsIcon } from '@/icons'
import { useSidebar } from '@/composables/useSidebar'
import HorizontalDots from '@/icons/HorizontalDots.vue'

const route = useRoute()
const auth = useAuthStore()
const { isExpanded, isMobileOpen, isHovered } = useSidebar()

const menuGroups = [
  {
    title: 'Main',
    items: [
      { name: 'Dashboard',          path: '/',                    icon: GridIcon       },
      { name: 'Maintenance Entry',  path: '/maintenance-entry',   icon: SettingsIcon   },
      { name: 'Machines',           path: '/machines',            icon: BoxCubeIcon    },
      { name: 'Faults',             path: '/faults',              icon: ErrorIcon      },
      { name: 'Technicians',        path: '/technicians',         icon: UserGroupIcon  },
      { name: 'Inventory',          path: '/inventory',           icon: BoxIcon        },
    ],
  },
  {
    title: 'Analysis',
    items: [
      { name: 'Analysis',     path: '/analysis',      icon: PieChartIcon   },
      { name: 'Reports',      path: '/reports',       icon: DocsIcon       },
    ],
  },
  {
    title: 'System',
    items: [
      { name: 'Notifications', path: '/notifications', icon: BellIcon      },
      { name: 'Audit Logs',    path: '/audit-logs',    icon: TableIcon,    roles: ['admin'] },
      { name: 'Settings',      path: '/settings',      icon: SettingsIcon, roles: ['admin'] },
    ],
  },
]

// Filter items by role
const visibleMenuGroups = computed(() =>
  menuGroups.map((group) => ({
    ...group,
    items: group.items.filter(
      (item) => !item.roles || item.roles.includes(auth.userRole)
    ),
  })).filter((group) => group.items.length > 0)
)

const isActive = (path) => route.path === path
</script>
