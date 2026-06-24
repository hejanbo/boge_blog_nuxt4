<template>
  <div class="article-list flex flex-col gap-4">
    <ArticlePageItem v-for="(article, index) in articles" :article="article" />
  </div>
  <div class="bg-white mt-4 rounded-lg py-2" v-if="totalPages > 1">
    <Pagination v-slot="{ page }" :items-per-page="pageSize" :total="total">
      <PaginationContent v-slot="{ items }">
        <PaginationPrevious v-if="page > 1" as-child>
          <NuxtLink :to="getPageUrl(page - 1, route)">上一页</NuxtLink>
        </PaginationPrevious>
        <template v-for="(item, index) in items" :key="index">
          <PaginationItem
            v-if="item.type === 'page'"
            :value="item.value"
            :is-active="item.value === page"
            as-child
          >
            <NuxtLink :to="getPageUrl(item.value, route)">{{
              item.value
            }}</NuxtLink>
          </PaginationItem>
        </template>
        <PaginationNext v-if="page < totalPages" as-child>
          <NuxtLink :to="getPageUrl(page + 1, route)">下一页</NuxtLink>
        </PaginationNext>
      </PaginationContent>
    </Pagination>
  </div>
</template>
<script setup lang="ts">
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { getPageUrl } from "#shared/utils/url_util";

const route = useRoute();

const categoryId = computed(() => Number(route.params.id));
const page = computed(() => Number(route.query.page) || 1);
const pageSize = ref(10);

const asyncKey = computed(() => `actiles-${categoryId.value}-${page.value}`);

const { data } = await useAsyncData(asyncKey, async () => {
  const result = await $fetch<ApiPageResult<ArticlePageItem>>(
    "/api/articles/page_list",
    {
      query: {
        category_id: categoryId.value,
        page: page.value,
        page_size: pageSize.value,
      },
    },
  );

  return result;
});

const articles = computed(() => data.value?.data || []);
const total = computed(() => data.value?.total || 0);
const totalPages = computed(() => data.value?.total_pages || 0);
</script>
