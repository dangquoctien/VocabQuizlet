<template>
  <div class="quizlet-layout">
    <nav class="navbar">
      <div class="nav-container">
        <div class="logo">
          <span class="logo-text">Vocab<span class="highlight">Quizlet</span></span>
        </div>
        
        <div class="nav-links">
          <router-link to="/words" class="nav-item">Home</router-link>
          <router-link to="/words/new" class="nav-item">Create</router-link>
          <router-link to="/test" class="nav-item study-btn">
            <i class="layer group icon"></i> Study
          </router-link>
        </div>
      </div>
    </nav>

    <div class="main-content">
      <router-view />
    </div>
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style>
/* Import Font */
@import url('https://fonts.googleapis.com/css2?family=Hurme+Geometric+Sans+No2:wght@400;600;700&family=Inter:wght@400;600;700;800&display=swap');

/* Global Styles */
body { margin: 0; font-family: 'Inter', sans-serif; background-color: #f6f7fb; color: #2e3856; }

/* Navbar */
.navbar { background: #ffffff; height: 64px; border-bottom: 1px solid #edeff4; position: sticky; top: 0; z-index: 1000; display: flex; align-items: center; box-shadow: 0 0.25rem 1rem 0 rgba(46,56,86,.08); }
.nav-container { width: 100%; max-width: 1200px; margin: 0 auto; padding: 0 20px; display: flex; justify-content: space-between; align-items: center; }

/* Logo */
.logo-text { font-family: 'Inter', sans-serif; font-weight: 800; font-size: 1.5rem; color: #4255ff; letter-spacing: -0.5px; }
.highlight { color: #2e3856; }

/* Links */
.nav-links { display: flex; gap: 10px; align-items: center; }
.nav-item { text-decoration: none; color: #586380; font-weight: 600; font-size: 0.95rem; padding: 8px 12px; transition: color 0.2s; }
.nav-item:hover { color: #2e3856; }
.nav-item.router-link-active { color: #2e3856; border-bottom: 3px solid #4255ff; }


.nav-item.study-btn { background-color: #4255ff; color: white !important; border-radius: 8px; padding: 8px 16px; border: none; border-bottom: none; }
.nav-item.study-btn:hover { background-color: #3b4cce; }

.main-content { max-width: 1000px; margin: 0 auto; padding: 30px 20px; }
</style>