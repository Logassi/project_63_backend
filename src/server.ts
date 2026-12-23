import app from "./app.js";

// ==========================================
// SERVER CONFIGURATION
// ==========================================

const PORT = Number(process.env.PORT) || 3001;

// ==========================================
// START SERVER
// ==========================================

app.listen(PORT, () => {
  console.log("----------------------------------");
  console.log(" Dental Clinic API");
  console.log("----------------------------------");
  console.log(` Server running: http://localhost:${PORT}`);
  console.log(` Health check:   http://localhost:${PORT}/api/health`);
  console.log("----------------------------------");
});
