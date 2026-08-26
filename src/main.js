import 'bootstrap/scss/bootstrap.scss'
import './scss/editorjs.scss'

import { createApp, h } from 'vue'
import App from './App.vue'

const app = createApp({
    render: () => h(App),
})

app.mount('#app')
