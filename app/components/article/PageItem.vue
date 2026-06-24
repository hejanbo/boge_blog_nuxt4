<template>
  <div class="article bg-white rounded-lg p-3">
    <div class="article-header">
      <h3 class="font-semibold">
        {{ article.title }}
      </h3>
    </div>
    <div class="article-meta flex gap-4 text-gray-500 text-xs py-3">
      <div class="flex items-center gap-1">
        <Clock class="size-4" /> <span>{{ article.created_at }}</span>
      </div>
      <div class="flex items-center gap-1">
        <Eye class="size-4" /> <span>{{ article.view_count }}</span>
      </div>
      <div class="flex items-center gap-1">
        <Folder class="size-4" /> <span>{{ article.category.name }}</span>
      </div>
    </div>
    <div class="article-intro text-sm text-gray-600 text-wrap leading-6">
      {{ article.intro }}
    </div>
    <div class="article-footer text-right pt-4">
      <Button
        class="bg-blue-500 text-white hover:bg-blue-600 hover:text-white"
        as-child
        ><NuxtLink :to="`/articles/${article.id}`"
          >阅读全文 <MoveRight /></NuxtLink
      ></Button>
    </div>
  </div>
</template>
<script setup lang="ts">
import { Clock, Eye, Folder, MoveRight } from "@lucide/vue";

const { article } = defineProps<{ article: ArticlePageItem }>();
</script>
