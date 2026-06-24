<template>
  <div class="flex flex-col min-h-screen bg-amber-100">
    <AppHeader />
    <main class="flex-1 my-4">
      <div class="max-w-7xl m-auto">
        <div class="flex gap-4">
          <div class="main flex-1">
            <slot />
          </div>
          <aside class="w-3xs">
            <div class="flex flex-col gap-4">
              <AsideCategory />
              <AsideTag />
            </div>
          </aside>
        </div>
      </div>
    </main>
    <AppFooter />
  </div>
</template>
