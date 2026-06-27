// ═══════════════════════════════════════
//  gemini.js — Direct fetch without API key
// ═══════════════════════════════════════

// NOTE: This version removes all API key authentication.
// It uses a demo/public endpoint or mock responses.
// Replace `API_URL` with your chosen Gemini/public endpoint.

const Gemini = {
  API_URL: "https://api.gemini-demo.com/v1/generate", 
  // 👆 Replace with actual endpoint you want to hit.
  // For demo purposes, this is a placeholder.

  // Generic fetch wrapper
  async request(prompt) {
    try {
      const res = await fetch(this.API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
          // 🔑 No Authorization header needed anymore
        },
        body: JSON.stringify({
          model: "gemini-1.5-flash", // or whichever model you want
          input: prompt
        })
      });

      const data = await res.json();
      // Adjust parsing depending on endpoint response format
      return data.output || "⚡ AI response unavailable (demo mode)";
    } catch (err) {
      console.error("Gemini request failed:", err);
      return "⚠️ Error: Unable to fetch AI response.";
    }
  },

  // Example helper functions
  async getDailyTip(profile) {
    const prompt = `Generate a motivational tip for a student preparing for ${profile.exam}.`;
    return await this.request(prompt);
  },

  async analyzeJournal(entry) {
    const prompt = `Analyze this journal entry for emotional depth and hidden stress triggers:\n\n${entry}`;
    return await this.request(prompt);
  },

  async getCopingStrategies(profile) {
    const prompt = `Suggest 3 coping strategies for a student preparing for ${profile.exam}, considering stress patterns: ${profile.stress}.`;
    return await this.request(prompt);
  },

  async motivationalBoost(name) {
    const prompt = `Give a motivational quote and message for ${name}.`;
    return await this.request(prompt);
  },

  async companionChat(message, context) {
    const prompt = `Student context: ${JSON.stringify(context)}\nMessage: ${message}\nRespond empathetically.`;
    return await this.request(prompt);
  }
};

export default Gemini;
