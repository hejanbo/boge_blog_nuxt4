<template>
  <div class="article-list flex flex-col gap-4">
    <ArticlePageItem v-for="(article, index) in articles" :article="article" />
  </div>
</template>

<script setup lang="ts">
const articles = ref<ArticlePageItem[]>([]);

const page = ref(1);
const page_size = ref(10);

const result = await useFetch<ApiPageResult<ArticlePageItem>>(
  "/api/articles/latest",
  {
    query: {
      page: page.value,
      page_size: page_size.value,
    },
  },
);
if (result.data.value?.code === 200) {
  articles.value = result.data.value.data || [];
}
</script>
