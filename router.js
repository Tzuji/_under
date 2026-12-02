import { createRouter, createWebHashHistory } from 'vue-router';

import Top from './src/pages/Top.vue';
import About from './src/pages/About.vue';
import Utau from './src/pages/Utau.vue';
import Ust from './src/pages/Ust.vue';
import Rule from './src/pages/Rule.vue';
import Link from './src/pages/Link.vue';

const routes = [
    {
        path: "/",
        component: () => import("./src/pages/Top.vue")
    },
    {
        path: "/about",
        component: () => import("./src/pages/About.vue")
    },
    {
        path: "/utau",
        component: () => import("./src/pages/Utau.vue")
    },
    {
        path: "/ust",
        component: () => import("./src/pages/Ust.vue")
    },
    {
        path: "/rule",
        component: () => import("./src/pages/Rule.vue")
    },
    {
        path: "/link",
        component: () => import("./src/pages/Link.vue")
    }
];

const router = createRouter({
    history: createWebHashHistory(),
    routes
});

export default router;