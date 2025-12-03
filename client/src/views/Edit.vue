<template>
  <div class="form-container">
    <div class="form-card">
      <h2>Edit Term</h2>
      <form @submit.prevent="onSubmit" class="ui form">
        <div class="field">
          <label>English</label>
          <input type="text" v-model="word.english" required />
        </div>
        <div class="field">
          <label>Vietnamese</label>
          <input type="text" v-model="word.vietnam" required />
        </div>
        <div class="actions">
          <button type="button" class="ui button basic fluid" @click="$router.push('/words')">Cancel</button>
          <button class="ui button primary fluid big-btn" :class="{loading: isLoading}">Save</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { viewWordById, editWord } from "../helpers/api";

const word = ref({ english: '', vietnam: '' });
const isLoading = ref(false);
const route = useRoute();
const router = useRouter();

onMounted(async () => {
  const result = await viewWordById(route.params.id);
  if (result) word.value = result;
});

const onSubmit = async () => {
  isLoading.value = true;
  await editWord(route.params.id, word.value);
  isLoading.value = false;
  router.push('/words');
};
</script>

<style scoped>
/* Dùng chung style với New.vue */
.form-container { display: flex; justify-content: center; padding-top: 40px; }
.form-card { background: white; padding: 40px; border-radius: 16px; box-shadow: 0 10px 25px -5px rgba(0,0,0,0.05); width: 100%; max-width: 450px; }
h2 { text-align: center; color: #2e3856; margin-bottom: 30px; font-weight: 800; }
.field { margin-bottom: 20px !important; }
.field label { font-size: 0.95rem; color: #586380 !important; font-weight: 600 !important; margin-bottom: 8px !important; }
.ui.form input { border-radius: 8px !important; padding: 12px !important; background: #f6f7fb !important; border: 2px solid #edeff4 !important; }
.ui.form input:focus { border-color: #4255ff !important; background: white !important; }
.actions { display: flex; gap: 10px; margin-top: 20px; }
.big-btn { background-color: #4255ff !important; border-radius: 8px !important; font-weight: 700; flex: 2; }
.ui.button.basic { border-radius: 8px !important; flex: 1; }
</style>