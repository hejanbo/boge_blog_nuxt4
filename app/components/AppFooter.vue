<template>
  <footer class="bg-white">
    <div class="max-w-7xl m-auto text-center p-4 text-gray-500">
      ©{{ runtimeConfig.public.siteYear }} {{ runtimeConfig.public.siteName }}
    </div>
  </footer>
</template>
<script setup lang="ts">
const runtimeConfig = useRuntimeConfig();
</script>
