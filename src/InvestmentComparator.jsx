import React, { useMemo, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const brl = (v) =>
  v.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });

const brlCents = (v) =>
  v.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 2,
  });

function irRate(daysInvested) {
  if (daysInvested <= 180) return 0.225;
  if (daysInvested <= 360) return 0.2;
  if (daysInvested <= 720) return 0.175;
  return 0.15;
}

function simulate(months, monthlyContribution, monthlyRate, taxed) {
  const series = [];
  const deposits = [];
  for (let m = 1; m <= months; m++) {
    deposits.push({ depositedAt: m, principal: monthlyContribution });

    let grossTotal = 0;
    let netTotal = 0;
    for (const d of deposits) {
      const periods = m - d.depositedAt;
      const grossValue = d.principal * Math.pow(1 + monthlyRate, periods);
      const yieldAmount = grossValue - d.principal;
      let netValue;
      if (taxed && yieldAmount > 0) {
        const days = periods * 30;
        const rate = irRate(days);
        netValue = d.principal + yieldAmount * (1 - rate);
      } else {
        netValue = grossValue;
      }
      grossTotal += grossValue;
      netTotal += netValue;
    }
    series.push({ month: m, gross: grossTotal, net: netTotal });
  }
  return series;
}

export default function InvestmentComparator() {
  const [contribution, setContribution] = useState(500);
  const [months, setMonths] = useState(36);

  const [poupancaRate, setPoupancaRate] = useState(0.5);
  const [selicRate, setSelicRate] = useState(1.1);
  const [cdiRate, setCdiRate] = useState(1.1);
  const [cdbRate, setCdbRate] = useState(1.21);

  const results = useMemo(() => {
    const poupanca = simulate(months, contribution, poupancaRate / 100, false);
    const selic = simulate(months, contribution, selicRate / 100, true);
    const cdi = simulate(months, contribution, cdiRate / 100, true);
    const cdb = simulate(months, contribution, cdbRate / 100, true);

    const chartData = poupanca.map((row, i) => ({
      month: row.month,
      Poupança: Math.round(poupanca[i].net),
      "Tesouro Selic": Math.round(selic[i].net),
      "CDI (100%)": Math.round(cdi[i].net),
      CDB: Math.round(cdb[i].net),
    }));

    const invested = contribution * months;

    return {
      chartData,
      invested,
      final: {
        Poupança: poupanca[poupanca.length - 1].net,
        "Tesouro Selic": selic[selic.length - 1].net,
        "CDI (100%)": cdi[cdi.length - 1].net,
        CDB: cdb[cdb.length - 1].net,
      },
    };
  }, [contribution, months, poupancaRate, selicRate, cdiRate, cdbRate]);

  const products = [
    { key: "Poupança", color: "#7C8B9A", note: "isenta de IR" },
    { key: "Tesouro Selic", color: "#5FA8D3", note: "≈100% do CDI" },
    { key: "CDI (100%)", color: "#3FBF9C", note: "referência" },
    { key: "CDB", color: "#D98E5F", note: "110% do CDI (comum)" },
  ];

  const best = Object.entries(results.final).sort((a, b) => b[1] - a[1])[0][0];

  return (
    <div
      style={{
        background: "#101915",
        color: "#E9EFEA",
        fontFamily: "Georgia, 'Times New Roman', serif",
        padding: "32px 24px",
        borderRadius: "12px",
        minHeight: "100%",
      }}
    >
      <style>{`
        .num { font-family: 'Courier New', monospace; }
        input[type=range] {
          -webkit-appearance: none;
          height: 4px;
          background: #2A3B33;
          border-radius: 2px;
        }
        input[type=range]::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: #D4A857;
          cursor: pointer;
          border: 2px solid #101915;
        }
        .rate-input {
          background: #1A2620;
          border: 1px solid #2A3B33;
          color: #E9EFEA;
          border-radius: 6px;
          padding: 4px 8px;
          width: 64px;
          font-family: 'Courier New', monospace;
        }
      `}</style>

      <div style={{ marginBottom: 4, fontSize: 12, letterSpacing: 2, color: "#8FA396", textTransform: "uppercase" }}>
        Simulador · onde guardar sua reserva
      </div>
      <h1 style={{ fontSize: 30, margin: "0 0 24px 0", fontWeight: 500, color: "#F4EFE6" }}>
        Poupança × Tesouro Selic × CDI × CDB
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 20,
          background: "#16211C",
          border: "1px solid #24352C",
          borderRadius: 10,
          padding: 20,
          marginBottom: 24,
          fontFamily: "Helvetica, Arial, sans-serif",
        }}
      >
        <div>
          <label style={{ fontSize: 13, color: "#B7C4BB" }}>
            Aporte mensal: <span className="num" style={{ color: "#D4A857" }}>{brl(contribution)}</span>
          </label>
          <input
            type="range"
            min="50"
            max="1500"
            step="10"
            value={contribution}
            onChange={(e) => setContribution(Number(e.target.value))}
            style={{ width: "100%", marginTop: 8 }}
          />
        </div>
        <div>
          <label style={{ fontSize: 13, color: "#B7C4BB" }}>
            Prazo: <span className="num" style={{ color: "#D4A857" }}>{months} meses</span>
          </label>
          <input
            type="range"
            min="3"
            max="60"
            step="1"
            value={months}
            onChange={(e) => setMonths(Number(e.target.value))}
            style={{ width: "100%", marginTop: 8 }}
          />
        </div>

        <div style={{ gridColumn: "1 / -1", display: "flex", gap: 20, flexWrap: "wrap", marginTop: 4 }}>
          <div>
            <div style={{ fontSize: 12, color: "#8FA396" }}>Poupança (% a.m.)</div>
            <input className="rate-input" type="number" step="0.01" value={poupancaRate}
