<script setup>
// Sidebar + Topbar will be built here later
</script>

<template>
    <div class="app-layout">
        <aside class="sidebar"><!-- coming soon --></aside>
        <div class="main">
            <header class="topbar"><!-- coming soon --></header>
            <main class="content">
                <RouterView />
            </main>
        </div>
    </div>
</template>

<style scoped>
.app-layout { display: flex; min-height: 100vh; }
.sidebar    { width: 260px; background: var(--sidebar-bg); border-inline-end: 1px solid var(--sidebar-border); flex-shrink: 0; }
.main       { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
.topbar     { height: 64px; background: var(--topbar-bg); border-bottom: 1px solid var(--topbar-border); }
.content    { flex: 1; padding: 1.5rem; overflow-y: auto; }
</style>