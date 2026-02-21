import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Mock Market Data API
  app.get("/api/market/stocks", (req, res) => {
    res.json([
      { id: "RELIANCE", name: "Reliance Industries", price: 2942.50, change: +1.5, trend: [2850, 2880, 2910, 2900, 2930, 2942] },
      { id: "TCS", name: "Tata Consultancy Services", price: 4120.15, change: -0.8, trend: [4150, 4180, 4160, 4140, 4130, 4120] },
      { id: "HDFCBANK", name: "HDFC Bank Ltd.", price: 1425.30, change: +2.1, trend: [1380, 1395, 1410, 1405, 1415, 1425] },
      { id: "INFY", name: "Infosys Ltd.", price: 1685.45, change: +0.5, trend: [1650, 1660, 1675, 1670, 1680, 1685] },
      { id: "ICICIBANK", name: "ICICI Bank Ltd.", price: 1024.90, change: -1.2, trend: [1050, 1040, 1035, 1045, 1030, 1024] },
    ]);
  });

  app.get("/api/market/funds", (req, res) => {
    res.json([
      { id: "SBIBLUE", name: "SBI Bluechip Fund", nav: 74.25, returns: "14.4%", risk: "Moderate" },
      { id: "HDFCTOP", name: "HDFC Top 100 Fund", nav: 912.10, returns: "16.2%", risk: "Moderate" },
      { id: "MIRAECAP", name: "Mirae Asset Large Cap", nav: 128.32, returns: "18.1%", risk: "High" },
      { id: "NIPPONSM", name: "Nippon India Small Cap", nav: 145.82, returns: "32.5%", risk: "High" },
    ]);
  });

  app.get("/api/goals", (req, res) => {
    res.json([
      { 
        id: "g1", 
        title: "Retirement Fund", 
        category: "Retirement", 
        targetAmount: 50000000, 
        currentAmount: 12500000, 
        deadline: "2045-12-31",
        suggestedSchemes: ["NPS", "SBI Bluechip", "PPF"]
      },
      { 
        id: "g2", 
        title: "Child's Education", 
        category: "Education", 
        targetAmount: 2500000, 
        currentAmount: 850000, 
        deadline: "2032-06-01",
        suggestedSchemes: ["Sukanya Samriddhi", "HDFC Top 100"]
      }
    ]);
  });

  app.get("/api/pf", (req, res) => {
    res.json([
      { id: "EPF", name: "Employee Provident Fund", balance: 845000, rate: "8.25%", type: "Retirement" },
      { id: "PPF", name: "Public Provident Fund", balance: 450000, rate: "7.1%", type: "Tax Saving" },
      { id: "VPF", name: "Voluntary Provident Fund", balance: 120000, rate: "8.25%", type: "Retirement" },
    ]);
  });

  app.get("/api/commodities", (req, res) => {
    res.json([
      { id: "GOLD", name: "Gold (24K)", price: 62450, unit: "10g", change: +0.4 },
      { id: "SILVER", name: "Silver", price: 74200, unit: "1kg", change: -0.2 },
      { id: "SGB", name: "Sovereign Gold Bond", price: 6150, unit: "1g", change: +0.1 },
    ]);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.resolve(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
