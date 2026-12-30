<template>
  <form class="composer" @submit.prevent="submit">
    <label class="sr-only" for="app-composer">{{ $t('app.composer.placeholder') }}</label>
    <textarea
      id="app-composer"
      v-model="text"
      rows="2"
      maxlength="500"
      :placeholder="$t('app.composer.placeholder')"
    ></textarea>

    <div class="row">
      <div class="kinds" role="group" :aria-label="$t('app.composer.kind_label')">
        <button
          v-for="k in POST_KINDS"
          :key="k"
          type="button"
          class="kind"
          :aria-pressed="kind === k"
          @click="kind = k"
        >
          {{ $t(`app.kinds.${k}`) }}
        </button>
      </div>
      <button type="submit" class="send" :disabled="!text.trim()">{{ $t('app.composer.submit') }}</button>
    </div>
  </form>
</template>

<script setup lang="ts">
import { POST_KINDS, type PostKind } from '../../../types/feed'

const { addPost } = useAppFeed()
const text = ref('')
const kind = ref<PostKind>('launch')

const submit = () => {
  if (!text.value.trim()) return
  addPost(text.value.trim(), kind.value)
  text.value = ''
}
</script>

<style scoped>
.composer {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  padding: var(--card-pad);
  border-radius: var(--card-round);
  background: var(--sc-color);
}

textarea {
  width: 100%;
  padding: 0;
  border: 0;
  background: none;
  color: var(--text-color);
  font: inherit;
  resize: none;
  field-sizing: content;
}

.composer textarea:focus-visible { outline: none; }
.composer:focus-within { box-shadow: 0 0 0 1px var(--border-color); }
textarea::placeholder { color: var(--text-color3); }

.row,
.kinds {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.row {
  align-items: center;
  justify-content: space-between;
}

.kind,
.send {
  min-height: 36px;
  padding: var(--space-1) var(--space-3);
  border: 1px solid var(--line-color);
  background: none;
  color: var(--text-color3);
  font-size: 0.875rem;
}

.kind[aria-pressed='true'] {
  border-color: var(--main1-color);
  color: var(--text-color);
}

.send {
  margin-left: auto;
  padding-inline: var(--control-x);
  border-color: transparent;
  background: #fff;
  color: var(--bg-color);
}

.send:disabled {
  background: var(--trd-color);
  color: var(--text-color3);
  cursor: default;
}
</style>
