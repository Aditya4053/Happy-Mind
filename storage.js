// ═══════════════════════════════════════
//  storage.js — LocalStorage helper
// ═══════════════════════════════════════

const Storage = {
  KEY_PROFILE:  'hm_profile',
  KEY_JOURNALS: 'hm_journals',
  KEY_MOODS:    'hm_moods',
  KEY_STREAK:   'hm_streak',
  KEY_APIKEY:   'hm_apikey',

  get(key) {
    try { return JSON.parse(localStorage.getItem(key)); }
    catch { return null; }
  },
  set(key, val) {
    localStorage.setItem(key, JSON.stringify(val));
  },

  getProfile()  { return this.get(this.KEY_PROFILE); },
  setProfile(p) { this.set(this.KEY_PROFILE, p); },

  getJournals()  { return this.get(this.KEY_JOURNALS) || []; },
  addJournal(entry) {
    const list = this.getJournals();
    list.unshift(entry);
    this.set(this.KEY_JOURNALS, list.slice(0, 60));
  },

  getMoods()  { return this.get(this.KEY_MOODS) || []; },
  addMood(m)  {
    const list = this.getMoods();
    list.unshift(m);
    this.set(this.KEY_MOODS, list.slice(0, 30));
  },

  getStreak() { return this.get(this.KEY_STREAK) || { count:0, last:null }; },
  updateStreak() {
    const s = this.getStreak();
    const today = new Date().toDateString();
    if (s.last === today) return s.count;
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    s.count = s.last === yesterday ? s.count + 1 : 1;
    s.last = today;
    this.set(this.KEY_STREAK, s);
    return s.count;
  },

  getApiKey()  { return localStorage.getItem(this.KEY_APIKEY) || ''; },
  setApiKey(k) { localStorage.setItem(this.KEY_APIKEY, k); },

  clear() {
    [this.KEY_PROFILE, this.KEY_JOURNALS, this.KEY_MOODS,
     this.KEY_STREAK, this.KEY_APIKEY].forEach(k => localStorage.removeItem(k));
  }
};
