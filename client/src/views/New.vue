<template>
  <div class="form-container">
    <div class="form-card">
      <h2>Add New Term</h2>
      <form @submit.prevent="onSubmit" class="ui form">
        <div class="field">
          <label>English</label>
          <input type="text" v-model="word.english" placeholder="e.g. Hello" required />
        </div>
        <div class="field">
          <label>Vietnamese</label>
          <input type="text" v-model="word.vietnam" placeholder="e.g. Xin chào" required />
        </div>
        <button class="ui button primary fluid big-btn" :class="{loading: isLoading}">
          Create Term
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { addNewWord } from "../helpers/api";

const word = ref({ english: '', vietnam: '' });
const isLoading = ref(false);
const router = useRouter();

const onSubmit = async () => {
  isLoading.value = true;
  await addNewWord(word.value);
  isLoading.value = false;
  router.push('/words');
};
</script>

<style scoped>
.form-container { display: flex; justify-content: center; padding-top: 40px; }
.form-card { background: white; padding: 40px; border-radius: 16px; box-shadow: 0 10px 25px -5px rgba(0,0,0,0.05); width: 100%; max-width: 450px; }
h2 { text-align: center; color: #2e3856; margin-bottom: 30px; font-weight: 800; }
.field { margin-bottom: 20px !important; }
.field label { font-size: 0.95rem; color: #586380 !important; font-weight: 600 !important; margin-bottom: 8px !important; }
.ui.form input { border-radius: 8px !important; padding: 12px !important; background: #f6f7fb !important; border: 2px solid #edeff4 !important; }
.ui.form input:focus { border-color: #4255ff !important; background: white !important; }
.big-btn { background-color: #4255ff !important; border-radius: 8px !important; padding: 14px !important; font-weight: 700; margin-top: 10px; }
</style>