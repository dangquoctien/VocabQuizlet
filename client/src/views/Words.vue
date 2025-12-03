<template>
  <div class="page-container">
    <div class="set-header">
      <div>
        <h1 class="set-title">Vocabulary Set</h1>
        <div class="set-meta">
          <span class="term-count">{{ words.length }} terms</span>
          <span class="divider">•</span>
          <span class="user-info">You</span>
        </div>
      </div>
      <router-link to="/test" class="ui button primary icon-btn">
        <i class="layer group icon"></i> Study Now
      </router-link>
    </div>

    <div class="options-bar">
      <div class="search-wrapper">
        <i class="search icon"></i>
        <input type="text" v-model="searchText" placeholder="Filter terms..." />
      </div>
      <div class="filter-wrapper">
        <button class="ui button basic icon-btn" :class="{active: showOnlyFavorite}" @click="showOnlyFavorite = !showOnlyFavorite">
          <i class="star icon" :class="showOnlyFavorite ? 'yellow' : 'grey'"></i> Favorites
        </button>
      </div>
    </div>

    <div class="terms-container">
      <div v-for="word in filteredWords" :key="word._id" class="term-card">
        <div class="term-content">
          <div class="term-col english">{{ word.english }}</div>
          <div class="term-divider"></div>
          <div class="term-col vietnam">{{ word.vietnam }}</div>
        </div>
        
        <div class="term-actions">
          <i class="volume up icon action-icon" @click="speak(word.english)"></i>
          <i class="star icon action-icon" :class="favorites.includes(word._id) ? 'active-star' : ''" @click="toggleFavorite(word._id)"></i>
          <router-link :to="{name: 'Edit', params: {id: word._id}}">
            <i class="pencil icon action-icon"></i>
          </router-link>
          <i class="trash alternate outline icon action-icon delete" @click="onDelete(word._id)"></i>
        </div>
      </div>
      
      <div v-if="filteredWords.length === 0" class="empty-state">
        No terms found matching your filter.
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { viewAllWords, deleteWord } from "../helpers/api";

const words = ref([]);
const searchText = ref("");
const favorites = ref(JSON.parse(localStorage.getItem("vocab_favorites") || "[]"));
const showOnlyFavorite = ref(false);

onMounted(async () => { words.value = (await viewAllWords()) || []; });

const onDelete = async (id) => {
  if (confirm("Delete this term?")) {
    await deleteWord(id);
    words.value = words.value.filter((w) => w._id !== id);
  }
};

const toggleFavorite = (id) => {
  const idx = favorites.value.indexOf(id);
  idx === -1 ? favorites.value.push(id) : favorites.value.splice(idx, 1);
  localStorage.setItem("vocab_favorites", JSON.stringify(favorites.value));
};

const speak = (text) => {
  if ("speechSynthesis" in window) {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US"; window.speechSynthesis.speak(u);
  }
};

const filteredWords = computed(() => {
  let arr = words.value.slice();
  if (searchText.value) {
    const k = searchText.value.toLowerCase();
    arr = arr.filter(w => w.english.toLowerCase().includes(k) || w.vietnam.toLowerCase().includes(k));
  }
  if (showOnlyFavorite.value) arr = arr.filter(w => favorites.value.includes(w._id));
  return arr.reverse();
});
</script>

<style scoped>
.page-container { max-width: 960px; margin: 0 auto; padding-bottom: 50px; }
.set-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px; }
.set-title { font-size: 2rem; font-weight: 800; color: #2e3856; margin: 0 0 5px 0; }
.set-meta { color: #586380; font-weight: 600; font-size: 0.95rem; }
.divider { margin: 0 8px; }

.options-bar { background: white; padding: 15px 20px; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.08); display: flex; justify-content: space-between; align-items: center; margin-bottom: 25px; gap: 20px; }
.search-wrapper { position: relative; flex: 1; max-width: 400px; }
.search-wrapper i { position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: #939bb4; }
.search-wrapper input { width: 100%; padding: 10px 10px 10px 36px; border: 2px solid #edeff4; border-radius: 6px; font-weight: 600; color: #2e3856; outline: none; transition: border 0.2s; }
.search-wrapper input:focus { border-color: #6366f1; }

.term-card { background: white; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.06); padding: 15px 20px; margin-bottom: 12px; display: flex; justify-content: space-between; align-items: center; transition: transform 0.2s; }
.term-card:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
.term-content { display: flex; flex: 1; align-items: center; }
.term-col { flex: 1; font-size: 1.05rem; color: #2e3856; }
.term-col.english { font-weight: 500; }
.term-divider { width: 1px; height: 24px; background: #edeff4; margin: 0 20px; }
.term-actions { display: flex; gap: 15px; }
.action-icon { cursor: pointer; color: #939bb4; font-size: 1.1rem; transition: 0.2s; }
.action-icon:hover { color: #586380; }
.action-icon.active-star { color: #ffcd19; }
.action-icon.delete:hover { color: #ef4444; }
.empty-state { text-align: center; padding: 40px; color: #939bb4; font-weight: 600; }
</style>