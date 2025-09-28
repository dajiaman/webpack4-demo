import Vue from "vue";

import "normalize.css";

// element-ui
import ElementUI from "element-ui";
import "element-ui/lib/theme-chalk/index.css";
import zhLocale from "element-ui/lib/locale/lang/zh-CN";

import App from "./App.vue";

import router from "./router";

// enable element zh-cn
Vue.use(ElementUI, { zhLocale });

new Vue({
  el: "#app",
  router,
  render: (h) => h(App),
});
