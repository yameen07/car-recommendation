const { GoogleGenAI } = require("@google/genai");
require('dotenv').config();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function list() {
  try {
     
      
      const response = await ai.models.list(); 
      console.log("Models:", response);
  } catch (e) {
      console.error("SDK List Error:", e.message);
      
      // Fallback: REST Call
      console.log("Attempting REST call...");
      const key = process.env.GEMINI_API_KEY;
      const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${key}`;
      
      const fetch = require('node-fetch'); 
      try {
          const res = await fetch(url);
          const data = await res.json();
          console.log("REST Available Models:", JSON.stringify(data.models?.map(m => m.name), null, 2));
      } catch(err) {
          console.error("REST Error:", err);
      }
  }
}

list();
