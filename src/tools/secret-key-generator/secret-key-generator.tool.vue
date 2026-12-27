<script setup lang="ts">
import { shallowRef } from 'vue';
import { encodeKey, encodings, generateKey, sizes } from './secret-key-generator.service';
import { useCopy } from '@/composable/copy';

const { t } = useI18n();
const bits = ref<typeof sizes[number]>(256);
const encoding = ref<typeof encodings[number]>('Hex');
const docker = ref(false);
const bytes = shallowRef(generateKey(bits.value));

function regenerate() {
  bytes.value = generateKey(bits.value);
}

watch(bits, regenerate);

const output = computed(() => (docker.value ? 'SECRET_KEY=' : '') + encodeKey(bytes.value, encoding.value));
const { copy } = useCopy({ source: output, text: t('tools.secret-key-generator.copied') });
</script>

<template>
  <c-card>
    <n-form-item :label="t('tools.secret-key-generator.size')">
      <n-radio-group v-model:value="bits">
        <n-radio-button v-for="size in sizes" :key="size" :value="size">
          {{ size }}
        </n-radio-button>
      </n-radio-group>
    </n-form-item>
    <n-form-item :label="t('tools.secret-key-generator.encoding')">
      <n-radio-group v-model:value="encoding">
        <n-radio-button v-for="format in encodings" :key="format" :value="format">
          {{ format }}
        </n-radio-button>
      </n-radio-group>
    </n-form-item>
    <n-checkbox v-model:checked="docker" mb-4>
      Docker .env (SECRET_KEY=…)
    </n-checkbox>
    <c-input-text :value="output" readonly autosize multiline />
    <div mt-5 flex flex-wrap justify-center gap-3>
      <c-button @click="copy()">
        {{ t('tools.secret-key-generator.copy') }}
      </c-button>
      <c-button @click="regenerate">
        {{ t('tools.secret-key-generator.generate') }}
      </c-button>
    </div>
  </c-card>
</template>
