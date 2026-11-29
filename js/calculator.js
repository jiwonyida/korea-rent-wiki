// Korea Rent Wiki - Rental Cost Calculator
// Korean Statutory Brokerage Commission, Move-in Cash, True Monthly Cost & Live Daily FX Simulator

const FX_CACHE_KEY = "krw_fx_cache_v1";
const FX_CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours

const CURRENCY_META = {
  USD: { code: "USD", symbol: "$", locale: "en-US", decimals: 0, label: "🇺🇸 USD ($)" },
  CNY: { code: "CNY", symbol: "¥", locale: "zh-CN", decimals: 0, label: "🇨🇳 CNY (¥)" },
  TWD: { code: "TWD", symbol: "NT$", locale: "zh-TW", decimals: 0, label: "🇹🇼 TWD (NT$)" },
  JPY: { code: "JPY", symbol: "¥", locale: "ja-JP", decimals: 0, label: "🇯🇵 JPY (¥)" },
  VND: { code: "VND", symbol: "₫", locale: "vi-VN", decimals: 0, label: "🇻🇳 VND (₫)" },
  THB: { code: "THB", symbol: "฿", locale: "th-TH", decimals: 0, label: "🇹🇭 THB (฿)" },
  EUR: { code: "EUR", symbol: "€", locale: "de-DE", decimals: 0, label: "🇪🇺 EUR (€)" }
};

// Baseline daily KRW -> target rates (updated automatically via live FX API on page load)
const fxState = {
  rates: {
    USD: 0.000749,
    CNY: 0.004965,
    TWD: 0.0247,
    JPY: 0.119349,
    VND: 19.304439,
    THB: 0.025415,
    EUR: 0.000683
  },
  date: "2026-11-29",
  source: "baseline", // "live" | "cached" | "baseline"
  selectedCurrency: "USD"
};

// Default state aligned 100% with the active "officetel" preset
const calculatorState = {
  deposit: 10000000,    // 10,000,000 KRW
  rent: 800000,         // 800,000 KRW
  maintenance: 120000,  // 120,000 KRW
  realtorFeeMode: "auto", // "auto" or "manual"
  manualRealtorFee: 330000,
  utilities: {
    water: false,
    internet: false,
    cleaning: true,
    elevator: true,
    gas: false,
    electricity: false
  },
  setupBuffer: 150000 // Move-in cleaning / garbage bags / basic supplies
};

/**
 * Calculates the statutory maximum brokerage commission in Korea (주택 임대차 중개보수 법정 요율 상한 + 부가세 10%)
 */
function calculateStatutoryRealtorFee(deposit, rent) {
  let convertedAmount = deposit + (rent * 100);
  if (convertedAmount < 50000000) {
    convertedAmount = deposit + (rent * 70);
  }

  let rate = 0;
  let cap = Infinity;

  if (convertedAmount < 50000000) {
    rate = 0.005;
    cap = 200000;
  } else if (convertedAmount < 100000000) {
    rate = 0.004;
    cap = 300000;
  } else if (convertedAmount < 600000000) {
    rate = 0.003;
  } else if (convertedAmount < 1200000000) {
    rate = 0.004;
  } else if (convertedAmount < 1500000000) {
    rate = 0.005;
  } else {
    rate = 0.006;
  }

  const baseFee = Math.min(Math.round(convertedAmount * rate), cap);
  const vat = Math.round(baseFee * 0.1);
  const total = baseFee + vat;

  return {
    convertedAmount,
    baseFee,
    vat,
    total,
    ratePercent: (rate * 100).toFixed(1) + "%",
    hasCap: cap !== Infinity,
    capAmount: cap
  };
}

function convertFromKRW(krwAmount, currencyCode) {
  const rate = fxState.rates[currencyCode];
  if (!rate) return 0;
  return Math.round(krwAmount * rate);
}

function formatCurrency(amount, currencyCode) {
  const meta = CURRENCY_META[currencyCode] || CURRENCY_META.USD;
  const formatted = new Intl.NumberFormat(meta.locale, {
    maximumFractionDigits: meta.decimals
  }).format(amount);
  return currencyCode === "VND" ? `${formatted} ${meta.symbol}` : `${meta.symbol}${formatted}`;
}

function getUnitRateText(currencyCode) {
  const rate = fxState.rates[currencyCode];
  if (!rate) return "";
  if (currencyCode === "JPY") {
    const krwPer100Jpy = Math.round(100 / rate);
    return `100 JPY ≈ ${new Intl.NumberFormat("ko-KR").format(krwPer100Jpy)} ₩`;
  }
  if (currencyCode === "VND") {
    const vndPer1000Krw = Math.round(1000 * rate);
    return `1,000 ₩ ≈ ${new Intl.NumberFormat("vi-VN").format(vndPer1000Krw)} ₫`;
  }
  const krwPerUnit = Math.round(1 / rate);
  return `1 ${currencyCode} ≈ ${new Intl.NumberFormat("ko-KR").format(krwPerUnit)} ₩`;
}

/**
 * Calculates the entire cost model so every breakdown row sums cleanly to totals
 */
function computeRentalCosts() {
  const deposit = Math.max(0, Number(calculatorState.deposit) || 0);
  const rent = Math.max(0, Number(calculatorState.rent) || 0);
  const maintenance = Math.max(0, Number(calculatorState.maintenance) || 0);

  const statutory = calculateStatutoryRealtorFee(deposit, rent);
  const effectiveRealtorFee = calculatorState.realtorFeeMode === "auto"
    ? statutory.total
    : Math.max(0, Number(calculatorState.manualRealtorFee) || 0);

  let estimatedExtraUtilities = 0;
  if (!calculatorState.utilities.electricity) estimatedExtraUtilities += 25000;
  if (!calculatorState.utilities.gas) estimatedExtraUtilities += 30000;
  if (!calculatorState.utilities.water) estimatedExtraUtilities += 12000;
  if (!calculatorState.utilities.internet) estimatedExtraUtilities += 25000;

  const totalMoveIn = deposit + rent + maintenance + effectiveRealtorFee + calculatorState.setupBuffer;
  const trueMonthly = rent + maintenance + estimatedExtraUtilities;

  return {
    deposit,
    rent,
    maintenance,
    effectiveRealtorFee,
    statutory,
    setupBuffer: calculatorState.setupBuffer,
    estimatedExtraUtilities,
    totalMoveIn,
    trueMonthly,
    currencyEstimates: {
      moveInUSD: convertFromKRW(totalMoveIn, "USD"),
      moveInCNY: convertFromKRW(totalMoveIn, "CNY"),
      moveInTWD: convertFromKRW(totalMoveIn, "TWD"),
      moveInJPY: convertFromKRW(totalMoveIn, "JPY"),
      moveInVND: convertFromKRW(totalMoveIn, "VND"),
      moveInTHB: convertFromKRW(totalMoveIn, "THB"),
      moveInEUR: convertFromKRW(totalMoveIn, "EUR"),
      monthlyUSD: convertFromKRW(trueMonthly, "USD"),
      monthlyCNY: convertFromKRW(trueMonthly, "CNY"),
      monthlyTWD: convertFromKRW(trueMonthly, "TWD"),
      monthlyJPY: convertFromKRW(trueMonthly, "JPY"),
      monthlyVND: convertFromKRW(trueMonthly, "VND"),
      monthlyTHB: convertFromKRW(trueMonthly, "THB"),
      monthlyEUR: convertFromKRW(trueMonthly, "EUR"),
      depositUSD: convertFromKRW(deposit, "USD"),
      depositCNY: convertFromKRW(deposit, "CNY"),
      depositJPY: convertFromKRW(deposit, "JPY")
    }
  };
}

function formatKRW(val) {
  return new Intl.NumberFormat("ko-KR").format(val) + " ₩";
}

function formatUSD(val) { return formatCurrency(val, "USD"); }
function formatCNY(val) { return formatCurrency(val, "CNY"); }
function formatJPY(val) { return formatCurrency(val, "JPY"); }

function applyPreset(presetType) {
  if (presetType === "student") {
    calculatorState.deposit = 5000000;
    calculatorState.rent = 500000;
    calculatorState.maintenance = 50000;
    calculatorState.utilities = {
      water: true,
      internet: true,
      cleaning: true,
      elevator: false,
      gas: false,
      electricity: false
    };
  } else if (presetType === "officetel") {
    calculatorState.deposit = 10000000;
    calculatorState.rent = 800000;
    calculatorState.maintenance = 120000;
    calculatorState.utilities = {
      water: false,
      internet: false,
      cleaning: true,
      elevator: true,
      gas: false,
      electricity: false
    };
  } else if (presetType === "tworoom") {
    calculatorState.deposit = 20000000;
    calculatorState.rent = 1250000;
    calculatorState.maintenance = 150000;
    calculatorState.utilities = {
      water: false,
      internet: false,
      cleaning: true,
      elevator: true,
      gas: false,
      electricity: false
    };
  }
}

function normalizeRatePayload(ratesObj) {
  const normalized = {};
  for (const code of Object.keys(CURRENCY_META)) {
    const val = ratesObj[code] ?? ratesObj[code.toLowerCase()];
    if (typeof val === "number" && val > 0) {
      normalized[code] = val;
    }
  }
  return Object.keys(normalized).length >= 5 ? normalized : null;
}

async function fetchLiveExchangeRates(onUpdated) {
  try {
    const cachedRaw = localStorage.getItem(FX_CACHE_KEY);
    if (cachedRaw) {
      const cached = JSON.parse(cachedRaw);
      if (cached && cached.fetchedAt && Date.now() - cached.fetchedAt < FX_CACHE_TTL_MS && cached.rates) {
        fxState.rates = { ...fxState.rates, ...cached.rates };
        fxState.date = cached.date || fxState.date;
        fxState.source = "live";
        if (onUpdated) onUpdated(fxState);
        return fxState;
      }
    }
  } catch (_) {}

  const sources = [
    {
      url: "https://open.er-api.com/v6/latest/KRW",
      parse: (d) => ({
        rates: normalizeRatePayload(d.rates || {}),
        date: d.time_last_update_utc ? new Date(d.time_last_update_utc).toISOString().slice(0, 10) : new Date().toISOString().slice(0, 10)
      })
    },
    {
      url: "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/krw.json",
      parse: (d) => ({
        rates: normalizeRatePayload(d.krw || {}),
        date: d.date || new Date().toISOString().slice(0, 10)
      })
    }
  ];

  for (const src of sources) {
    try {
      const res = await fetch(src.url, { cache: "no-store" });
      if (!res.ok) continue;
      const data = await res.json();
      const parsed = src.parse(data);
      if (parsed.rates) {
        fxState.rates = { ...fxState.rates, ...parsed.rates };
        fxState.date = parsed.date;
        fxState.source = "live";
        try {
          localStorage.setItem(FX_CACHE_KEY, JSON.stringify({
            rates: fxState.rates,
            date: fxState.date,
            fetchedAt: Date.now()
          }));
        } catch (_) {}
        if (onUpdated) onUpdated(fxState);
        return fxState;
      }
    } catch (_) {}
  }

  return fxState;
}

window.calculator = {
  state: calculatorState,
  fx: fxState,
  currencies: CURRENCY_META,
  computeRentalCosts,
  calculateStatutoryRealtorFee,
  convertFromKRW,
  formatCurrency,
  getUnitRateText,
  fetchLiveExchangeRates,
  applyPreset,
  formatKRW,
  formatUSD,
  formatCNY,
  formatJPY
};
