import React, { useState } from "react";
import {
  TrendingUp,
  DollarSign,
  Activity,
  PieChart,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  Target,
} from "lucide-react";

const financials = [
  {
    year: "FY27",
    grossSales: 284.72,
    gst: 81.35,
    turnover: 203.37,
    cogs: 88.68,
    grossMargin: 114.69,
    sndExp: 164.66,
    sndLogistics: 25.28,
    sndMarketing: 50.0,
    sndOther: 89.38,
    gaExp: 43.0,
    gaSalaries: 25.0,
    gaOther: 18.0,
    ebitda: -92.97,
    pat: -93.97,
  },
  {
    year: "FY28",
    grossSales: 1192.92,
    gst: 340.83,
    turnover: 852.09,
    cogs: 280.84,
    grossMargin: 571.25,
    sndExp: 406.47,
    sndLogistics: 73.08,
    sndMarketing: 75.0,
    sndOther: 258.39,
    gaExp: 79.8,
    gaSalaries: 60.0,
    gaOther: 19.8,
    ebitda: 84.98,
    pat: 35.33,
  },
  {
    year: "FY29",
    grossSales: 2893.64,
    gst: 826.75,
    turnover: 2066.89,
    cogs: 727.88,
    grossMargin: 1339.01,
    sndExp: 865.55,
    sndLogistics: 170.16,
    sndMarketing: 93.75,
    sndOther: 601.64,
    gaExp: 165.78,
    gaSalaries: 144.0,
    gaOther: 21.78,
    ebitda: 307.68,
    pat: 203.56,
  },
  {
    year: "FY30",
    grossSales: 5057.04,
    gst: 1444.87,
    turnover: 3612.17,
    cogs: 1198.0,
    grossMargin: 2414.17,
    sndExp: 1282.44,
    sndLogistics: 195.84,
    sndMarketing: 117.19,
    sndOther: 969.41,
    gaExp: 355.16,
    gaSalaries: 331.2,
    gaOther: 23.96,
    ebitda: 776.58,
    pat: 556.17,
  },
  {
    year: "FY31",
    grossSales: 7858.0,
    gst: 2245.14,
    turnover: 5612.86,
    cogs: 1862.0,
    grossMargin: 3750.86,
    sndExp: 1718.06,
    sndLogistics: 228.0,
    sndMarketing: 146.48,
    sndOther: 1343.58,
    gaExp: 788.11,
    gaSalaries: 761.76,
    gaOther: 26.35,
    ebitda: 1244.69,
    pat: 908.37,
  },
];

export default function App() {
  const [hoveredData, setHoveredData] = useState(null);
  const [hoveredOpEx, setHoveredOpEx] = useState(null);

  // Custom Chart Constraints
  const maxVal = 6000;
  const minVal = -200;
  const range = maxVal - minVal;
  const zeroLine = (maxVal / range) * 100; // Percentage from Top

  const formatCurrency = (val) => `₹${val.toFixed(2)} L`;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans p-4 sm:p-8">
      {/* Header */}
      <header className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2">
            <Activity className="w-8 h-8 text-blue-600" />
            Vyra Financial Projections
          </h1>
          <p className="text-slate-500 mt-1">
            5-Year Projected Profit & Loss Dashboard (₹ in Lakhs)
          </p>
        </div>
        <div className="mt-4 sm:mt-0 px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold flex items-center gap-2">
          <Target className="w-4 h-4" />
          FY27 - FY31 Outlook
        </div>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">
              FY31 Target Turnover
            </p>
            <p className="text-2xl font-bold text-slate-900 mt-1">₹56.12 Cr</p>
            <div className="flex items-center text-xs mt-2 text-emerald-600 font-medium">
              <TrendingUp className="w-3 h-3 mr-1" />
              <span>Massive scale-up</span>
            </div>
          </div>
          <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
            <DollarSign className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">
              Gross Margin (FY31)
            </p>
            <p className="text-2xl font-bold text-slate-900 mt-1">66.8%</p>
            <div className="flex items-center text-xs mt-2 text-emerald-600 font-medium">
              <TrendingUp className="w-3 h-3 mr-1" />
              <span>Highly profitable unit economics</span>
            </div>
          </div>
          <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600">
            <PieChart className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">
              EBITDA Break-even
            </p>
            <p className="text-2xl font-bold text-slate-900 mt-1">FY28</p>
            <div className="flex items-center text-xs mt-2 text-blue-600 font-medium">
              <Activity className="w-3 h-3 mr-1" />
              <span>Positive in Year 2</span>
            </div>
          </div>
          <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center text-purple-600">
            <BarChart3 className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">
              Net Profit Target (FY31)
            </p>
            <p className="text-2xl font-bold text-slate-900 mt-1">₹908.37 L</p>
            <div className="flex items-center text-xs mt-2 text-emerald-600 font-medium">
              <ArrowUpRight className="w-3 h-3 mr-1" />
              <span>Sustained bottom-line growth</span>
            </div>
          </div>
          <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center text-orange-600">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Custom Interactive Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-slate-800">
              Growth Trajectory
            </h2>
            <div className="flex gap-4 text-xs font-medium">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-blue-500 rounded-sm"></div>Net
                Revenue
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-emerald-400 rounded-sm"></div>Gross
                Margin
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-purple-500 rounded-sm"></div>EBITDA
              </div>
            </div>
          </div>

          <div className="relative w-full h-80 pt-4 pr-4">
            {/* Tooltip */}
            {hoveredData && (
              <div className="absolute z-10 bg-slate-900 text-white text-xs p-3 rounded-lg shadow-xl -top-4 right-4 pointer-events-none transition-all">
                <p className="font-bold mb-1 border-b border-slate-700 pb-1">
                  {hoveredData.year} Snapshot
                </p>
                <p className="flex justify-between gap-4 py-0.5">
                  <span className="text-blue-300">Net Revenue:</span>{" "}
                  <span>{formatCurrency(hoveredData.turnover)}</span>
                </p>
                <p className="flex justify-between gap-4 py-0.5">
                  <span className="text-emerald-300">Gross Margin:</span>{" "}
                  <span>{formatCurrency(hoveredData.grossMargin)}</span>
                </p>
                <p className="flex justify-between gap-4 py-0.5">
                  <span className="text-purple-300">EBITDA:</span>{" "}
                  <span>{formatCurrency(hoveredData.ebitda)}</span>
                </p>
              </div>
            )}

            {/* Y-Axis Grid Lines */}
            {[...Array(6)].map((_, i) => {
              const val = maxVal - i * (maxVal / 5);
              const topPos = (i / 5) * zeroLine;
              return (
                <div
                  key={i}
                  className="absolute w-full border-t border-dashed border-slate-200 flex items-center z-0"
                  style={{ top: `${topPos}%` }}
                >
                  <span className="absolute -left-2 text-[10px] text-slate-400 -translate-x-full bg-white pr-2">
                    {val}
                  </span>
                </div>
              );
            })}

            {/* Zero Line */}
            <div
              className="absolute w-full border-t-2 border-slate-300 z-0"
              style={{ top: `${zeroLine}%` }}
            >
              <span className="absolute -left-2 text-[10px] text-slate-400 -translate-x-full bg-white pr-2 -mt-1.5">
                0
              </span>
            </div>

            {/* Chart Bars */}
            <div className="relative w-full h-full flex justify-around items-stretch pl-12 z-10 pb-4">
              {financials.map((d) => (
                <div
                  key={d.year}
                  className="w-1/5 relative flex justify-center group cursor-pointer"
                  onMouseEnter={() => setHoveredData(d)}
                  onMouseLeave={() => setHoveredData(null)}
                >
                  <div className="w-full max-w-[80px] relative flex justify-center opacity-90 group-hover:opacity-100 transition-opacity">
                    {/* Net Revenue */}
                    <div
                      className="absolute w-1/3 max-w-[20px] bg-blue-500 rounded-t-sm shadow-sm transition-all duration-500 ease-out"
                      style={{
                        height: `${(Math.max(0, d.turnover) / range) * 100}%`,
                        bottom: `${100 - zeroLine}%`,
                        left: "10%",
                      }}
                    />
                    {/* Gross Margin */}
                    <div
                      className="absolute w-1/3 max-w-[20px] bg-emerald-400 rounded-t-sm shadow-sm transition-all duration-500 ease-out"
                      style={{
                        height: `${
                          (Math.max(0, d.grossMargin) / range) * 100
                        }%`,
                        bottom: `${100 - zeroLine}%`,
                        left: "40%",
                      }}
                    />
                    {/* EBITDA */}
                    <div
                      className={`absolute w-1/3 max-w-[20px] bg-purple-500 shadow-sm transition-all duration-500 ease-out ${
                        d.ebitda >= 0 ? "rounded-t-sm" : "rounded-b-sm"
                      }`}
                      style={{
                        height: `${(Math.abs(d.ebitda) / range) * 100}%`,
                        ...(d.ebitda >= 0
                          ? { bottom: `${100 - zeroLine}%` }
                          : { top: `${zeroLine}%` }),
                        left: "70%",
                      }}
                    />
                  </div>
                  {/* X-Axis Label */}
                  <span className="absolute -bottom-6 text-xs font-semibold text-slate-500">
                    {d.year}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* P&L Snapshot Card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-800 mb-6">
              P&L Quick Snapshot
            </h2>
            <div className="space-y-6">
              <div>
                <p className="text-sm font-medium text-slate-500 flex justify-between">
                  <span>Revenue CAGR (FY27-FY31)</span>
                  <span className="text-emerald-600 font-bold">~128%</span>
                </p>
                <div className="w-full bg-slate-100 h-2 rounded-full mt-2">
                  <div className="bg-emerald-500 h-2 rounded-full w-full"></div>
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-slate-500 flex justify-between">
                  <span>COGS % of Revenue (FY31)</span>
                  <span className="text-slate-800 font-bold">33.1%</span>
                </p>
                <div className="w-full bg-slate-100 h-2 rounded-full mt-2">
                  <div
                    className="bg-blue-400 h-2 rounded-full"
                    style={{ width: "33.1%" }}
                  ></div>
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-slate-500 flex justify-between">
                  <span>OpEx % of Revenue (FY31)</span>
                  <span className="text-slate-800 font-bold">44.6%</span>
                </p>
                <div className="w-full bg-slate-100 h-2 rounded-full mt-2">
                  <div
                    className="bg-orange-400 h-2 rounded-full"
                    style={{ width: "44.6%" }}
                  ></div>
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-slate-500 flex justify-between">
                  <span>EBITDA Margin (FY31)</span>
                  <span className="text-purple-600 font-bold">22.1%</span>
                </p>
                <div className="w-full bg-slate-100 h-2 rounded-full mt-2">
                  <div
                    className="bg-purple-500 h-2 rounded-full"
                    style={{ width: "22.1%" }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 p-4 bg-slate-50 rounded-xl border border-slate-100 text-sm text-slate-600 leading-relaxed">
            <span className="font-semibold block mb-1">Key Insight:</span>
            Initial losses in FY27 (-₹92L EBITDA) are recovered swiftly by FY28
            (₹84L EBITDA) due to economies of scale and stabilization of Selling
            & Distribution expenses relative to massive top-line growth.
          </div>
        </div>
      </div>

      {/* OpEx as % of Revenue Chart */}
      <div className="mt-8 bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
          <div>
            <h2 className="text-lg font-bold text-slate-800">
              Operating Expenses as % of Revenue
            </h2>
            <p className="text-sm text-slate-500">
              Breakdown of Selling, Distribution, and G&A against Net Revenue
            </p>
          </div>
          <div className="flex flex-wrap gap-3 text-xs font-medium mt-4 sm:mt-0">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-cyan-400 rounded-sm"></div>Logistics
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-blue-500 rounded-sm"></div>Marketing
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-indigo-300 rounded-sm"></div>Other S&D
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-orange-400 rounded-sm"></div>Salaries
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-red-400 rounded-sm"></div>Other G&A
            </div>
          </div>
        </div>

        <div className="relative w-full h-64 pt-4 pr-4">
          {/* Tooltip */}
          {hoveredOpEx && (
            <div className="absolute z-20 bg-slate-900 text-white text-xs p-3 rounded-lg shadow-xl -top-4 right-4 pointer-events-none transition-all">
              <p className="font-bold mb-2 border-b border-slate-700 pb-1">
                {hoveredOpEx.year} OpEx % Breakdown
              </p>
              <div className="grid grid-cols-2 gap-x-6 gap-y-1">
                <span className="text-cyan-300">Logistics:</span>
                <span className="text-right">
                  {(
                    (hoveredOpEx.sndLogistics / hoveredOpEx.turnover) *
                    100
                  ).toFixed(1)}
                  %
                </span>
                <span className="text-blue-300">Marketing:</span>
                <span className="text-right">
                  {(
                    (hoveredOpEx.sndMarketing / hoveredOpEx.turnover) *
                    100
                  ).toFixed(1)}
                  %
                </span>
                <span className="text-indigo-300">Other S&D:</span>
                <span className="text-right">
                  {(
                    (hoveredOpEx.sndOther / hoveredOpEx.turnover) *
                    100
                  ).toFixed(1)}
                  %
                </span>
                <span className="text-orange-300">Salaries:</span>
                <span className="text-right">
                  {(
                    (hoveredOpEx.gaSalaries / hoveredOpEx.turnover) *
                    100
                  ).toFixed(1)}
                  %
                </span>
                <span className="text-red-300">Other G&A:</span>
                <span className="text-right">
                  {((hoveredOpEx.gaOther / hoveredOpEx.turnover) * 100).toFixed(
                    1
                  )}
                  %
                </span>
                <span className="font-bold mt-1 pt-1 border-t border-slate-700">
                  Total OpEx:
                </span>
                <span className="font-bold mt-1 pt-1 border-t border-slate-700 text-right text-emerald-300">
                  {(
                    ((hoveredOpEx.sndExp + hoveredOpEx.gaExp) /
                      hoveredOpEx.turnover) *
                    100
                  ).toFixed(1)}
                  %
                </span>
              </div>
            </div>
          )}

          {/* Y-Axis (Percentage Grid) */}
          {[120, 90, 60, 30, 0].map((val) => {
            const topPos = ((120 - val) / 120) * 100;
            return (
              <div
                key={val}
                className="absolute w-full border-t border-dashed border-slate-200 flex items-center z-0"
                style={{ top: `${topPos}%` }}
              >
                <span className="absolute -left-2 text-[10px] text-slate-400 -translate-x-full bg-white pr-2">
                  {val}%
                </span>
              </div>
            );
          })}

          {/* Chart Stacked Bars */}
          <div className="relative w-full h-full flex justify-around items-stretch pl-12 z-10 pb-0">
            {financials.map((d) => {
              const maxScale = 120; // Maximum grid percentage
              const scaleHeight = (val) => `${(val / maxScale) * 100}%`;

              const pctLogistics = (d.sndLogistics / d.turnover) * 100;
              const pctMarketing = (d.sndMarketing / d.turnover) * 100;
              const pctSndOther = (d.sndOther / d.turnover) * 100;
              const pctSalaries = (d.gaSalaries / d.turnover) * 100;
              const pctGaOther = (d.gaOther / d.turnover) * 100;

              return (
                <div
                  key={d.year}
                  className="w-1/5 relative flex justify-center group cursor-pointer h-full items-end"
                  onMouseEnter={() => setHoveredOpEx(d)}
                  onMouseLeave={() => setHoveredOpEx(null)}
                >
                  <div className="w-full max-w-[60px] flex flex-col justify-end opacity-90 group-hover:opacity-100 transition-opacity h-full">
                    <div className="w-full flex flex-col justify-end h-full">
                      <div
                        className="w-full bg-red-400 border-b border-red-500/20 rounded-t-sm transition-all duration-500"
                        style={{ height: scaleHeight(pctGaOther) }}
                      ></div>
                      <div
                        className="w-full bg-orange-400 border-b border-orange-500/20 transition-all duration-500"
                        style={{ height: scaleHeight(pctSalaries) }}
                      ></div>
                      <div
                        className="w-full bg-indigo-300 border-b border-indigo-400/20 transition-all duration-500"
                        style={{ height: scaleHeight(pctSndOther) }}
                      ></div>
                      <div
                        className="w-full bg-blue-500 border-b border-blue-600/20 transition-all duration-500"
                        style={{ height: scaleHeight(pctMarketing) }}
                      ></div>
                      <div
                        className="w-full bg-cyan-400 transition-all duration-500"
                        style={{ height: scaleHeight(pctLogistics) }}
                      ></div>
                    </div>
                  </div>
                  <span className="absolute -bottom-6 text-xs font-semibold text-slate-500">
                    {d.year}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Detailed Financial Table */}
      <div className="mt-8 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h2 className="text-lg font-bold text-slate-800">
            Detailed Projected Profit & Loss
          </h2>
          <p className="text-sm text-slate-500">All figures in ₹ Lakhs</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="p-4">Particulars</th>
                <th className="p-4 text-right">FY 27 (31.03.2027)</th>
                <th className="p-4 text-right">FY 28 (31.03.2028)</th>
                <th className="p-4 text-right">FY 29 (31.03.2029)</th>
                <th className="p-4 text-right">FY 30 (31.03.2030)</th>
                <th className="p-4 text-right text-blue-700">
                  FY 31 (31.03.2031)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              <tr className="hover:bg-slate-50">
                <td className="p-4">Gross Sales</td>
                {financials.map((f) => (
                  <td key={f.year} className="p-4 text-right">
                    {f.grossSales.toFixed(2)}
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-slate-50 text-slate-500">
                <td className="p-4 pl-8">Less: GST @40%</td>
                {financials.map((f) => (
                  <td key={f.year} className="p-4 text-right">
                    {f.gst.toFixed(2)}
                  </td>
                ))}
              </tr>
              <tr className="bg-slate-50 font-semibold text-slate-900 border-y border-slate-200">
                <td className="p-4">Company Turnover (Net Sales)</td>
                {financials.map((f) => (
                  <td key={f.year} className="p-4 text-right text-blue-700">
                    {f.turnover.toFixed(2)}
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-slate-50 text-red-600">
                <td className="p-4">Less: COGS</td>
                {financials.map((f) => (
                  <td key={f.year} className="p-4 text-right">
                    {f.cogs.toFixed(2)}
                  </td>
                ))}
              </tr>
              <tr className="bg-emerald-50/50 font-semibold text-emerald-800 border-y border-emerald-100">
                <td className="p-4">Gross Margin</td>
                {financials.map((f) => (
                  <td key={f.year} className="p-4 text-right">
                    {f.grossMargin.toFixed(2)}
                  </td>
                ))}
              </tr>

              {/* S&D Expanded Block */}
              <tr className="bg-slate-50 font-medium text-slate-800 border-t border-slate-200">
                <td className="p-4">Selling & Distribution Exp. (Total)</td>
                {financials.map((f) => (
                  <td key={f.year} className="p-4 text-right">
                    {f.sndExp.toFixed(2)}
                  </td>
                ))}
              </tr>
              <tr className="text-slate-500 text-sm hover:bg-slate-50">
                <td className="py-2 px-4 pl-12 relative">
                  <div className="absolute left-6 top-0 bottom-0 border-l-2 border-slate-200"></div>
                  <div className="absolute left-6 top-1/2 w-4 border-t-2 border-slate-200"></div>
                  Freight & Logistics
                </td>
                {financials.map((f) => (
                  <td key={f.year} className="py-2 px-4 text-right">
                    {f.sndLogistics.toFixed(2)}
                  </td>
                ))}
              </tr>
              <tr className="text-slate-500 text-sm hover:bg-slate-50">
                <td className="py-2 px-4 pl-12 relative">
                  <div className="absolute left-6 top-0 bottom-0 border-l-2 border-slate-200"></div>
                  <div className="absolute left-6 top-1/2 w-4 border-t-2 border-slate-200"></div>
                  Marketing Expenses
                </td>
                {financials.map((f) => (
                  <td key={f.year} className="py-2 px-4 text-right">
                    {f.sndMarketing.toFixed(2)}
                  </td>
                ))}
              </tr>
              <tr className="text-slate-500 text-sm hover:bg-slate-50">
                <td className="py-2 px-4 pl-12 relative">
                  {/* Partial line for the last item so it doesn't extend to the next row */}
                  <div className="absolute left-6 top-0 bottom-1/2 border-l-2 border-slate-200"></div>
                  <div className="absolute left-6 top-1/2 w-4 border-t-2 border-slate-200"></div>
                  Other S&D (Margins/Platform Fees)
                </td>
                {financials.map((f) => (
                  <td key={f.year} className="py-2 px-4 text-right">
                    {f.sndOther.toFixed(2)}
                  </td>
                ))}
              </tr>

              {/* G&A Expanded Block */}
              <tr className="bg-slate-50 font-medium text-slate-800 border-t border-slate-200">
                <td className="p-4">General & Admin Exp. (Total)</td>
                {financials.map((f) => (
                  <td key={f.year} className="p-4 text-right">
                    {f.gaExp.toFixed(2)}
                  </td>
                ))}
              </tr>
              <tr className="text-slate-500 text-sm hover:bg-slate-50">
                <td className="py-2 px-4 pl-12 relative">
                  <div className="absolute left-6 top-0 bottom-0 border-l-2 border-slate-200"></div>
                  <div className="absolute left-6 top-1/2 w-4 border-t-2 border-slate-200"></div>
                  Salaries and Wages
                </td>
                {financials.map((f) => (
                  <td key={f.year} className="py-2 px-4 text-right">
                    {f.gaSalaries.toFixed(2)}
                  </td>
                ))}
              </tr>
              <tr className="text-slate-500 text-sm hover:bg-slate-50">
                <td className="py-2 px-4 pl-12 relative">
                  <div className="absolute left-6 top-0 bottom-1/2 border-l-2 border-slate-200"></div>
                  <div className="absolute left-6 top-1/2 w-4 border-t-2 border-slate-200"></div>
                  Other Operating Expenses
                </td>
                {financials.map((f) => (
                  <td key={f.year} className="py-2 px-4 text-right">
                    {f.gaOther.toFixed(2)}
                  </td>
                ))}
              </tr>

              <tr className="bg-purple-50/50 font-bold text-purple-900 border-y border-purple-100">
                <td className="p-4">EBITDA</td>
                {financials.map((f) => (
                  <td
                    key={f.year}
                    className={`p-4 text-right ${
                      f.ebitda < 0 ? "text-red-600" : ""
                    }`}
                  >
                    {f.ebitda.toFixed(2)}
                  </td>
                ))}
              </tr>
              <tr className="bg-slate-900 font-bold text-white">
                <td className="p-4 rounded-bl-lg">
                  Net Profit After Taxes (PAT)
                </td>
                {financials.map((f, i) => (
                  <td
                    key={f.year}
                    className={`p-4 text-right ${
                      i === financials.length - 1 ? "rounded-br-lg" : ""
                    } ${f.pat < 0 ? "text-red-400" : "text-emerald-400"}`}
                  >
                    {f.pat.toFixed(2)}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
