<template>
  <div class="card bg-white rounded-lg border p-4">
    <div
      class="card-header font-bold pb-1 border-l-4 border-blue-600 pl-2 mb-4"
    >
      标签
    </div>
    <div class="card-content flex flex-col gap-1 border-t pt-4">
      <NuxtLink
        :to="`/tags/${item.id}`"
        class="flex justify-between p-1"
        v-for="(item, index) in tags"
        :class="{ 'border-b': index !== tags.length - 1 }"
      >
        <span>{{ item.name }}</span>
        <span>
          <Badge variant="secondary">
            {{ item.published_article_count }}
          </Badge>
        </span>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { TagStatItem } from "#shared/types";
import type { ApiResult } from "#shared/types/common";

const tags = ref<TagStatItem[]>([]);

const { data: result } =
  await useFetch<ApiResult<TagStatItem[]>>("/api/tags/stat");
if (result.value?.code === 200) {
  tags.value = result.value.data || [];
}
</script>
