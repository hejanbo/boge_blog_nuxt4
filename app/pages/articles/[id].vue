<template>
  <NuxtLayout name="article">
    <template v-slot:aside-extend>
      <div class="card bg-white rounded-lg border p-4">
        <div
          class="card-header font-bold pb-1 border-l-4 border-blue-600 pl-2 mb-4"
        >
          文章导航
        </div>
        <div class="card-content flex flex-col gap-1 border-t pt-4">
          <MdCatalog :editorId="`article-${articleId}`" scrollElement="html" />
        </div>
      </div>
    </template>
    <div class="article-page bg-white rounded-lg border p-4">
      <div v-if="article">
        <div class="article-header">
          <h1 class="font-semibold text-3xl">{{ article.title }}</h1>
        </div>
        <div
          class="article-meta flex gap-4 text-gray-500 text-xs py-3 border-b"
        >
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
        <div class="article-content">
          <MdPreview
            :id="`article-${articleId}`"
            :modelValue="article?.content"
          />
        </div>
      </div>
    </div>
  </NuxtLayout>
</template>
<script setup lang="ts">
import { Clock, Eye, Folder, MoveRight } from "@lucide/vue";
import { MdPreview, MdCatalog } from "md-editor-v3";
import "md-editor-v3/lib/preview.css";

definePageMeta({
  layout: false,
});
const runtimeConfig = useRuntimeConfig();
const route = useRoute();
const articleId = route.params.id;
const article = ref<ArticleDetailResult | null>();

const { data } = await useFetch<ApiResult<ArticleDetailResult>>(
  `/api/articles/${articleId}`,
);

if (data.value?.code === 200) {
  article.value = data.value.data;

  useSeoMeta({
    title: `${article.value?.title} - ${runtimeConfig.public.siteName}`,
    description: article.value?.seo_description,
    ogTitle: `${article.value?.title} - ${useRuntimeConfig().public.siteName}`,
    ogDescription: article.value?.seo_description,
  });
}
</script>
