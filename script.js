const STORAGE_KEY = "wedding-budget-plan-v1";

const weddingData = {
  cities: {
    beijing: {
      name: "北京",
      multiplier: 1.26,
      banquetPerTable: 6388,
      vendors: {
        photography: ["北遇影像工作室", "拾光纪实婚礼电影", "故宫印象旅拍"],
        banquet: ["金茂万丽宴会厅", "国贸大酒店婚宴", "花家怡园宴会中心"],
        planning: ["嘉礼婚礼设计", "白纱会婚礼企划", "Chapter One Wedding"],
        logistics: ["京禧伴手礼", "喜满仓婚庆物料", "京选婚房布置"]
      }
    },
    shanghai: {
      name: "上海",
      multiplier: 1.32,
      banquetPerTable: 6899,
      vendors: {
        photography: ["海上白映像", "MARRY ME FILM", "梧桐里婚纱摄影"],
        banquet: ["宝丽嘉宴会厅", "和平饭店婚宴", "外滩源壹号宴会"],
        planning: ["LUNA Wedding", "喜来婚礼艺术", "拾花社婚礼策划"],
        logistics: ["喜糖研究所", "伴礼岛礼盒", "沪上婚房美陈"]
      }
    },
    guangzhou: {
      name: "广州",
      multiplier: 1.08,
      banquetPerTable: 4699,
      vendors: {
        photography: ["南风婚纱影像", "木棉摄影", "启程纪实跟拍"],
        banquet: ["白云国际会议中心", "花园酒店婚宴", "陶陶居婚礼宴会"],
        planning: ["岭南喜事策划", "VOW 婚礼工作室", "悦禧婚礼设计"],
        logistics: ["满糖伴手礼", "喜礼集市", "婚房花艺速配"]
      }
    },
    shenzhen: {
      name: "深圳",
      multiplier: 1.18,
      banquetPerTable: 5599,
      vendors: {
        photography: ["海湾纪实影像", "拾夏婚纱", "蜜语电影跟拍"],
        banquet: ["深圳湾万丽宴会厅", "东海朗廷婚宴", "华侨城洲际宴会"],
        planning: ["SAY YES 婚礼定制", "港湾婚礼社", "白鹭婚礼设计"],
        logistics: ["深礼伴手礼", "喜果轻礼盒", "湾区婚房布置"]
      }
    },
    chengdu: {
      name: "成都",
      multiplier: 0.94,
      banquetPerTable: 3899,
      vendors: {
        photography: ["蓉城映像", "初喜婚纱摄影", "慢镜头婚礼电影"],
        banquet: ["成都首座万豪酒店", "银杏金阁婚宴", "麓湖草坪婚礼场地"],
        planning: ["花时婚礼美学", "喜悦里婚礼馆", "造梦师婚礼团队"],
        logistics: ["喜糖工坊", "伴礼手作店", "婚房布置速搭"]
      }
    },
    hangzhou: {
      name: "杭州",
      multiplier: 1.03,
      banquetPerTable: 4399,
      vendors: {
        photography: ["西子旅拍社", "青山映画", "拾镜婚礼电影"],
        banquet: ["西湖国宾馆宴会厅", "湘湖婚礼中心", "君悦酒店婚宴"],
        planning: ["山水婚礼定制", "白露婚礼工作室", "拾景 Wedding"],
        logistics: ["西湖喜礼", "伴礼匠心", "婚房花艺轻布置"]
      }
    },
    wuhan: {
      name: "武汉",
      multiplier: 0.98,
      banquetPerTable: 4188,
      vendors: {
        photography: ["江城婚礼电影", "一城一爱摄影", "木樨旅拍"],
        banquet: ["东湖国际会议中心", "香格里拉婚宴", "晴川假日酒店"],
        planning: ["樱花婚礼设计", "一诺婚礼企划", "白桥婚礼工作室"],
        logistics: ["喜盒社", "礼物小站", "婚房美陈速配"]
      }
    },
    xian: {
      name: "西安",
      multiplier: 0.92,
      banquetPerTable: 3688,
      vendors: {
        photography: ["长安映画", "城墙旅拍", "钟楼婚礼跟拍"],
        banquet: ["索菲特传奇婚宴", "唐华华邑婚礼", "大明宫宴会厅"],
        planning: ["长安喜事", "花朝婚礼设计", "言喜婚礼工作室"],
        logistics: ["喜礼仓", "伴糖手作", "婚房鲜花布置"]
      }
    }
  },
  styles: {
    classic: { name: "经典温馨", multiplier: 1 },
    minimal: { name: "简约清新", multiplier: 0.95 },
    garden: { name: "户外花园", multiplier: 1.1 },
    luxury: { name: "宴会高配", multiplier: 1.2 }
  },
  groups: [
    { id: "preparation", kicker: "Before Wedding", title: "婚前筹备", note: "偏前期一次性支出，适合先定大头预算。" },
    { id: "attire", kicker: "Look & Style", title: "服饰与造型", note: "新娘新郎以及父母仪容相关费用。" },
    { id: "banquet", kicker: "Banquet & Reception", title: "婚宴接待", note: "与来宾人数、桌数强相关，是预算大头。" },
    { id: "ceremony", kicker: "Ceremony & Mood", title: "仪式与氛围", note: "影响现场体验和照片效果的重点项目。" },
    { id: "gift", kicker: "Gift & Logistics", title: "礼品与后勤", note: "容易被忽略，但实际很常见的婚礼支出。" }
  ],
  checklist: [
    "彩礼、三金、婚戒是否单独预留预算",
    "婚纱照和婚礼当天摄影摄像是否都考虑到了",
    "酒席、烟酒饮料、喜糖甜品是否按桌数或人数核算",
    "主持、化妆、布置、灯光音响是否都包含在内",
    "婚车、婚房布置、酒店房间、父母服装是否遗漏",
    "伴手礼、红包、游戏道具、应急杂费是否有预留"
  ],
  categories: [
    { id: "betrothal", group: "preparation", badge: "礼金", name: "彩礼", note: "传统礼金，可按双方家庭协商范围预估。", unit: "fixed", defaultMultiplier: 1, multipliers: { label: "份数", min: 1, step: 1 }, supplierType: "planning", tiers: [{ key: "budget", label: "省钱版", price: 68000 }, { key: "mainstream", label: "主流版", price: 108000 }, { key: "premium", label: "高配版", price: 168000 }] },
    { id: "goldJewelry", group: "preparation", badge: "首饰", name: "三金 / 五金", note: "金饰、手镯、项链、耳饰等，通常和婚戒分开考虑。", unit: "fixed", defaultMultiplier: 1, multipliers: { label: "套数", min: 1, step: 1 }, supplierType: "planning", tiers: [{ key: "budget", label: "省钱版", price: 12000 }, { key: "mainstream", label: "主流版", price: 26000 }, { key: "premium", label: "高配版", price: 52000 }] },
    { id: "rings", group: "preparation", badge: "对戒", name: "婚戒", note: "婚礼现场佩戴和日常长期使用的对戒费用。", unit: "fixed", defaultMultiplier: 1, multipliers: { label: "对数", min: 1, step: 1 }, supplierType: "planning", tiers: [{ key: "budget", label: "省钱版", price: 9000 }, { key: "mainstream", label: "主流版", price: 18800 }, { key: "premium", label: "高配版", price: 42000 }] },
    { id: "photos", group: "preparation", badge: "拍摄", name: "婚纱照", note: "含服装、内外景拍摄和基础精修。", unit: "fixed", defaultMultiplier: 1, multipliers: { label: "套系", min: 1, step: 1 }, supplierType: "photography", tiers: [{ key: "budget", label: "省钱版", price: 4999 }, { key: "mainstream", label: "主流版", price: 8999 }, { key: "premium", label: "高配版", price: 15800 }] },
    { id: "brideDress", group: "attire", badge: "新娘", name: "婚纱礼服", note: "新娘主纱、敬酒服、出门纱等服饰。", unit: "fixed", defaultMultiplier: 1, multipliers: { label: "套数", min: 1, step: 1 }, supplierType: "planning", tiers: [{ key: "budget", label: "省钱版", price: 3800 }, { key: "mainstream", label: "主流版", price: 8800 }, { key: "premium", label: "高配版", price: 16800 }] },
    { id: "groomSuit", group: "attire", badge: "新郎", name: "西装皮鞋", note: "新郎西装、衬衫、皮鞋和配饰。", unit: "fixed", defaultMultiplier: 1, multipliers: { label: "套数", min: 1, step: 1 }, supplierType: "planning", tiers: [{ key: "budget", label: "省钱版", price: 2200 }, { key: "mainstream", label: "主流版", price: 5200 }, { key: "premium", label: "高配版", price: 9800 }] },
    { id: "parentClothes", group: "attire", badge: "父母", name: "父母服装", note: "父母礼服、旗袍、西装或配套服饰。", unit: "fixed", defaultMultiplier: 2, multipliers: { label: "人数", min: 2, step: 1 }, supplierType: "planning", tiers: [{ key: "budget", label: "省钱版", price: 1200 }, { key: "mainstream", label: "主流版", price: 2600 }, { key: "premium", label: "高配版", price: 4600 }] },
    { id: "makeup", group: "attire", badge: "妆造", name: "化妆造型", note: "含新娘妆、新郎造型与婚礼当天跟妆。", unit: "fixed", defaultMultiplier: 1, multipliers: { label: "团队", min: 1, step: 1 }, supplierType: "planning", tiers: [{ key: "budget", label: "省钱版", price: 2600 }, { key: "mainstream", label: "主流版", price: 5200 }, { key: "premium", label: "高配版", price: 9800 }] },
    { id: "banquet", group: "banquet", badge: "大头", name: "酒席", note: "按桌数估算，会结合城市婚宴均价自动变化。", unit: "perTable", defaultMultiplier: 18, multipliers: { label: "桌数", min: 2, step: 1 }, supplierType: "banquet", tiers: [{ key: "budget", label: "省钱版", factor: 0.88 }, { key: "mainstream", label: "主流版", factor: 1 }, { key: "premium", label: "高配版", factor: 1.28 }] },
    { id: "smokeWine", group: "banquet", badge: "酒水", name: "烟酒饮料", note: "每桌配套烟酒、水果、饮料等常规配置。", unit: "perTable", defaultMultiplier: 18, multipliers: { label: "桌数", min: 2, step: 1 }, supplierType: "banquet", tiers: [{ key: "budget", label: "省钱版", price: 580 }, { key: "mainstream", label: "主流版", price: 980 }, { key: "premium", label: "高配版", price: 1580 }] },
    { id: "dessert", group: "banquet", badge: "甜品", name: "甜品台 / 茶歇", note: "适合迎宾区加分，也常用于户外婚礼。", unit: "fixed", defaultMultiplier: 1, multipliers: { label: "套数", min: 1, step: 1 }, supplierType: "banquet", tiers: [{ key: "budget", label: "省钱版", price: 1800 }, { key: "mainstream", label: "主流版", price: 4200 }, { key: "premium", label: "高配版", price: 8600 }] },
    { id: "hotelRooms", group: "banquet", badge: "住宿", name: "接亲 / 客房", note: "婚房、接亲房、外地亲友住宿等常见房间费用。", unit: "fixed", defaultMultiplier: 2, multipliers: { label: "间数", min: 1, step: 1 }, supplierType: "logistics", tiers: [{ key: "budget", label: "省钱版", price: 600 }, { key: "mainstream", label: "主流版", price: 1200 }, { key: "premium", label: "高配版", price: 2200 }] },
    { id: "photoVideo", group: "ceremony", badge: "影像", name: "跟拍跟摄", note: "婚礼当天摄影摄像团队，是出片关键项目。", unit: "fixed", defaultMultiplier: 1, multipliers: { label: "团队", min: 1, step: 1 }, supplierType: "photography", tiers: [{ key: "budget", label: "省钱版", price: 3800 }, { key: "mainstream", label: "主流版", price: 6800 }, { key: "premium", label: "高配版", price: 12800 }] },
    { id: "host", group: "ceremony", badge: "主持", name: "司仪主持", note: "负责婚礼流程把控与现场节奏。", unit: "fixed", defaultMultiplier: 1, multipliers: { label: "场次", min: 1, step: 1 }, supplierType: "planning", tiers: [{ key: "budget", label: "省钱版", price: 2000 }, { key: "mainstream", label: "主流版", price: 4800 }, { key: "premium", label: "高配版", price: 8800 }] },
    { id: "decor", group: "ceremony", badge: "布置", name: "现场布置", note: "主舞台、迎宾区、花艺、签到区等整体设计。", unit: "fixed", defaultMultiplier: 1, multipliers: { label: "方案", min: 1, step: 1 }, supplierType: "planning", tiers: [{ key: "budget", label: "省钱版", price: 8000 }, { key: "mainstream", label: "主流版", price: 18000 }, { key: "premium", label: "高配版", price: 36000 }] },
    { id: "lighting", group: "ceremony", badge: "舞美", name: "灯光音响", note: "适合宴会厅婚礼或舞台感更强的婚礼形式。", unit: "fixed", defaultMultiplier: 1, multipliers: { label: "套数", min: 1, step: 1 }, supplierType: "planning", tiers: [{ key: "budget", label: "省钱版", price: 2600 }, { key: "mainstream", label: "主流版", price: 6800 }, { key: "premium", label: "高配版", price: 13800 }] },
    { id: "fleet", group: "ceremony", badge: "婚车", name: "车队", note: "头车加跟车组合，按套组估算。", unit: "fixed", defaultMultiplier: 1, multipliers: { label: "套组", min: 1, step: 1 }, supplierType: "planning", tiers: [{ key: "budget", label: "省钱版", price: 3200 }, { key: "mainstream", label: "主流版", price: 6800 }, { key: "premium", label: "高配版", price: 15800 }] },
    { id: "returnGift", group: "gift", badge: "伴手礼", name: "回礼伴手礼", note: "按来宾人数计算，是婚礼非常常见的一项支出。", unit: "perGuest", defaultMultiplier: 180, multipliers: { label: "人数", min: 20, step: 10 }, supplierType: "logistics", tiers: [{ key: "budget", label: "省钱版", price: 28 }, { key: "mainstream", label: "主流版", price: 58 }, { key: "premium", label: "高配版", price: 118 }] },
    { id: "candyBox", group: "gift", badge: "喜糖", name: "喜糖 / 请帖 / 红包袋", note: "请帖、桌卡、签到卡、喜糖盒等纸品与小物料。", unit: "perGuest", defaultMultiplier: 180, multipliers: { label: "人数", min: 20, step: 10 }, supplierType: "logistics", tiers: [{ key: "budget", label: "省钱版", price: 12 }, { key: "mainstream", label: "主流版", price: 22 }, { key: "premium", label: "高配版", price: 38 }] },
    { id: "roomDecor", group: "gift", badge: "婚房", name: "婚房布置", note: "气球、鲜花、床品小景和接亲房间布置。", unit: "fixed", defaultMultiplier: 1, multipliers: { label: "方案", min: 1, step: 1 }, supplierType: "logistics", tiers: [{ key: "budget", label: "省钱版", price: 1200 }, { key: "mainstream", label: "主流版", price: 3200 }, { key: "premium", label: "高配版", price: 6800 }] },
    { id: "games", group: "gift", badge: "接亲", name: "接亲游戏 / 道具 / 应急杂费", note: "接亲道具、誓词卡、急救包、流程小用品等。", unit: "fixed", defaultMultiplier: 1, multipliers: { label: "套数", min: 1, step: 1 }, supplierType: "logistics", tiers: [{ key: "budget", label: "省钱版", price: 500 }, { key: "mainstream", label: "主流版", price: 1200 }, { key: "premium", label: "高配版", price: 2800 }] }
  ]
};

const defaultState = {
  city: "shanghai",
  guestCount: 180,
  tableCount: 18,
  style: "classic"
};

const state = {
  ...defaultState,
  categories: {}
};

const el = {
  citySelect: document.getElementById("citySelect"),
  guestCount: document.getElementById("guestCount"),
  tableCount: document.getElementById("tableCount"),
  styleSelect: document.getElementById("styleSelect"),
  coverageTags: document.getElementById("coverageTags"),
  groupedCategories: document.getElementById("groupedCategories"),
  groupTemplate: document.getElementById("groupTemplate"),
  categoryTemplate: document.getElementById("categoryTemplate"),
  grandTotal: document.getElementById("grandTotal"),
  selectedCount: document.getElementById("selectedCount"),
  perTableCost: document.getElementById("perTableCost"),
  summaryTableBody: document.getElementById("summaryTableBody"),
  supplierList: document.getElementById("supplierList"),
  topCostList: document.getElementById("topCostList"),
  allocationList: document.getElementById("allocationList"),
  checklistList: document.getElementById("checklistList"),
  exportButton: document.getElementById("exportButton"),
  resetButton: document.getElementById("resetButton"),
  savePlanButton: document.getElementById("savePlanButton"),
  loadPlanButton: document.getElementById("loadPlanButton"),
  printButton: document.getElementById("printButton"),
  scrollToPlanner: document.getElementById("scrollToPlanner"),
  planner: document.getElementById("planner"),
  quickCity: document.getElementById("quickCity"),
  quickTotal: document.getElementById("quickTotal"),
  quickItems: document.getElementById("quickItems"),
  quickBudgetBand: document.getElementById("quickBudgetBand"),
  budgetHint: document.getElementById("budgetHint"),
  categoryCount: document.getElementById("categoryCount"),
  cityCount: document.getElementById("cityCount"),
  presetButtons: Array.from(document.querySelectorAll(".preset-button"))
};

function formatCurrency(value) {
  return new Intl.NumberFormat("zh-CN", {
    style: "currency",
    currency: "CNY",
    maximumFractionDigits: 0
  }).format(Math.round(value));
}

function getCity() {
  return weddingData.cities[state.city];
}

function getStyle() {
  return weddingData.styles[state.style];
}

function getGroupById(groupId) {
  return weddingData.groups.find((group) => group.id === groupId);
}

function getBudgetBand(total) {
  if (total < 120000) return "轻量婚礼";
  if (total < 260000) return "主流婚礼";
  if (total < 420000) return "高配婚礼";
  return "豪华婚礼";
}

function calculateCategoryCost(category) {
  const categoryState = state.categories[category.id];
  if (!categoryState?.enabled) return 0;

  const city = getCity();
  const styleMultiplier = getStyle().multiplier;
  const selectedTier = category.tiers.find((tier) => tier.key === categoryState.tier) ?? category.tiers[0];
  const multiplier = Number(categoryState.multiplier) || 1;
  const unitPrice = category.id === "banquet"
    ? city.banquetPerTable * (selectedTier.factor ?? 1)
    : selectedTier.price ?? 0;

  return unitPrice * city.multiplier * styleMultiplier * multiplier;
}

function getTierPriceLabel(category, tier) {
  const city = getCity();
  const styleMultiplier = getStyle().multiplier;
  const unitSuffix = category.unit === "perTable" ? "/桌" : category.unit === "perGuest" ? "/人" : "/项";
  const base = category.id === "banquet" ? city.banquetPerTable * (tier.factor ?? 1) : tier.price ?? 0;
  const adjusted = base * city.multiplier * styleMultiplier;
  return `${tier.label} · 约 ${formatCurrency(adjusted)}${unitSuffix}`;
}

function getPricingHint(category) {
  if (category.unit === "perGuest") return "按人数估算，适合回礼、喜糖等按人发放项目。";
  if (category.unit === "perTable") return "按桌数估算，婚宴类项目通常会跟桌数联动。";
  return "固定项费用，可按套数或方案数量调整。";
}

function applyDefaultCategoryState() {
  weddingData.categories.forEach((category) => {
    state.categories[category.id] = {
      enabled: true,
      tier: category.tiers[1]?.key ?? category.tiers[0].key,
      multiplier: category.unit === "perGuest" ? state.guestCount : category.unit === "perTable" ? state.tableCount : category.defaultMultiplier
    };
  });
}

function renderBaseOptions() {
  el.citySelect.innerHTML = Object.entries(weddingData.cities)
    .map(([key, city]) => `<option value="${key}">${city.name}</option>`)
    .join("");
  el.citySelect.value = state.city;

  el.styleSelect.innerHTML = Object.entries(weddingData.styles)
    .map(([key, style]) => `<option value="${key}">${style.name}</option>`)
    .join("");
  el.styleSelect.value = state.style;

  el.guestCount.value = String(state.guestCount);
  el.tableCount.value = String(state.tableCount);
}

function renderCoverageTags() {
  const tags = ["彩礼", "婚戒", "婚纱照", "酒席", "烟酒饮料", "布置", "跟拍跟摄", "车队", "伴手礼", "婚房布置"];
  el.coverageTags.innerHTML = tags.map((tag) => `<span class="coverage-tag">${tag}</span>`).join("");
}

function renderChecklist() {
  el.checklistList.innerHTML = weddingData.checklist
    .map((item) => `<div class="checklist-item"><span class="check-mark">✓</span><p>${item}</p></div>`)
    .join("");
}

function renderCategories() {
  el.groupedCategories.innerHTML = "";

  weddingData.groups.forEach((group) => {
    const groupNode = el.groupTemplate.content.cloneNode(true);
    const kicker = groupNode.querySelector(".group-kicker");
    const title = groupNode.querySelector(".group-title");
    const note = groupNode.querySelector(".group-note");
    const grid = groupNode.querySelector(".category-grid");

    kicker.textContent = group.kicker;
    title.textContent = group.title;
    note.textContent = group.note;

    weddingData.categories.filter((category) => category.group === group.id).forEach((category) => {
      const fragment = el.categoryTemplate.content.cloneNode(true);
      const card = fragment.querySelector(".category-card");
      const titleEl = fragment.querySelector(".category-title");
      const badge = fragment.querySelector(".category-badge");
      const noteEl = fragment.querySelector(".category-note");
      const toggle = fragment.querySelector(".category-toggle");
      const tierSelect = fragment.querySelector(".tier-select");
      const multiplierField = fragment.querySelector(".multiplier-field span");
      const multiplierInput = fragment.querySelector(".multiplier-input");
      const pricingHint = fragment.querySelector(".pricing-hint");
      const subtotal = fragment.querySelector(".category-subtotal");

      titleEl.textContent = category.name;
      badge.textContent = category.badge;
      noteEl.textContent = category.note;
      toggle.checked = state.categories[category.id].enabled;
      multiplierField.textContent = category.multipliers.label;
      multiplierInput.min = String(category.multipliers.min);
      multiplierInput.step = String(category.multipliers.step);
      multiplierInput.value = String(state.categories[category.id].multiplier);
      tierSelect.innerHTML = category.tiers.map((tier) => `<option value="${tier.key}">${getTierPriceLabel(category, tier)}</option>`).join("");
      tierSelect.value = state.categories[category.id].tier;

      const refreshCard = () => {
        const categoryState = state.categories[category.id];
        card.classList.toggle("is-disabled", !categoryState.enabled);
        tierSelect.disabled = !categoryState.enabled;
        multiplierInput.disabled = !categoryState.enabled;
        pricingHint.textContent = getPricingHint(category);
        subtotal.textContent = formatCurrency(calculateCategoryCost(category));
      };

      toggle.addEventListener("change", (event) => {
        state.categories[category.id].enabled = event.target.checked;
        refreshCard();
        renderSummary();
      });

      tierSelect.addEventListener("change", (event) => {
        state.categories[category.id].tier = event.target.value;
        refreshCard();
        renderSummary();
      });

      multiplierInput.addEventListener("input", (event) => {
        state.categories[category.id].multiplier = Math.max(Number(category.multipliers.min), Number(event.target.value) || category.multipliers.min);
        event.target.value = String(state.categories[category.id].multiplier);
        refreshCard();
        renderSummary();
      });

      refreshCard();
      grid.appendChild(fragment);
    });

    el.groupedCategories.appendChild(groupNode);
  });
}

function syncMultipliersFromBaseInputs() {
  weddingData.categories.forEach((category) => {
    if (category.unit === "perTable") state.categories[category.id].multiplier = state.tableCount;
    if (category.unit === "perGuest") state.categories[category.id].multiplier = state.guestCount;
  });
}

function renderTopCosts(rows) {
  const topRows = [...rows].sort((a, b) => b.subtotal - a.subtotal).slice(0, 3);
  el.topCostList.innerHTML = topRows.length
    ? topRows.map((row, index) => `
      <div class="top-cost-item">
        <span class="top-cost-rank">${index + 1}</span>
        <div>
          <strong>${row.name}</strong>
          <p>${row.tier}</p>
        </div>
        <strong class="top-cost-value">${formatCurrency(row.subtotal)}</strong>
      </div>
    `).join("")
    : `<p class="empty-copy">启用项目后，这里会自动显示最花钱的 3 项。</p>`;
}

function renderAllocation(rows, total) {
  const groupMap = new Map();
  rows.forEach((row) => {
    groupMap.set(row.groupTitle, (groupMap.get(row.groupTitle) ?? 0) + row.subtotal);
  });
  const allocationRows = [...groupMap.entries()].sort((a, b) => b[1] - a[1]);
  el.allocationList.innerHTML = allocationRows.length
    ? allocationRows.map(([title, amount]) => {
      const percent = total ? Math.round((amount / total) * 100) : 0;
      return `
        <div class="allocation-item">
          <div class="allocation-head">
            <strong>${title}</strong>
            <span>${formatCurrency(amount)} · ${percent}%</span>
          </div>
          <div class="allocation-track">
            <div class="allocation-fill" style="width:${percent}%"></div>
          </div>
        </div>
      `;
    }).join("")
    : `<p class="empty-copy">启用项目后，这里会显示各分组的预算占比。</p>`;
}

function renderSuppliers(enabledCategories) {
  const city = getCity();
  const selectedGroups = new Set(enabledCategories.map((category) => category.supplierType));
  const supplierCards = [];

  if (selectedGroups.has("photography")) supplierCards.push({ type: "摄影 / 跟拍", title: `${city.name} 影像服务参考`, items: city.vendors.photography });
  if (selectedGroups.has("banquet")) supplierCards.push({ type: "婚宴 / 场地", title: `${city.name} 宴会场地参考`, items: city.vendors.banquet });
  if (selectedGroups.has("planning")) supplierCards.push({ type: "策划 / 统筹", title: `${city.name} 婚礼服务参考`, items: city.vendors.planning });
  if (selectedGroups.has("logistics")) supplierCards.push({ type: "礼盒 / 物料", title: `${city.name} 后勤物料参考`, items: city.vendors.logistics });

  el.supplierList.innerHTML = supplierCards.length
    ? supplierCards.map((card) => `
      <article class="supplier-card">
        <span class="tag">${card.type}</span>
        <h3>${card.title}</h3>
        ${card.items.map((item) => `<p>${item}</p>`).join("")}
      </article>
    `).join("")
    : `<article class="supplier-card"><h3>暂无供应商参考</h3><p>启用至少一个费用项目后，这里会根据城市和项目类型显示参考方向。</p></article>`;
}

function renderSummary() {
  const rows = [];
  const enabledCategories = [];
  let total = 0;

  weddingData.categories.forEach((category) => {
    const categoryState = state.categories[category.id];
    if (!categoryState.enabled) return;
    const tier = category.tiers.find((item) => item.key === categoryState.tier) ?? category.tiers[0];
    const subtotal = calculateCategoryCost(category);
    const groupTitle = getGroupById(category.group)?.title ?? "";
    total += subtotal;
    enabledCategories.push(category);
    rows.push({ name: category.name, tier: tier.label, subtotal, groupTitle });
  });

  el.summaryTableBody.innerHTML = rows.length
    ? rows.map((row) => `<tr><td>${row.name}</td><td>${row.tier}</td><td>${formatCurrency(row.subtotal)}</td></tr>`).join("")
    : `<tr><td colspan="3">当前还没有启用任何费用项。</td></tr>`;

  const band = getBudgetBand(total);
  const city = getCity();
  el.grandTotal.textContent = formatCurrency(total);
  el.selectedCount.textContent = `${rows.length} 项`;
  el.perTableCost.textContent = formatCurrency(total / Math.max(1, state.tableCount));
  el.quickCity.textContent = city.name;
  el.quickTotal.textContent = formatCurrency(total);
  el.quickItems.textContent = `${rows.length} 项`;
  el.quickBudgetBand.textContent = band;
  el.budgetHint.textContent = `当前预算属于${band}，已叠加${city.name}城市系数和“${getStyle().name}”风格系数。`;

  renderTopCosts(rows);
  renderAllocation(rows, total);
  renderSuppliers(enabledCategories);
}

function exportCsv() {
  const city = getCity();
  const rows = [
    ["城市", city.name],
    ["来宾人数", state.guestCount],
    ["婚礼桌数", state.tableCount],
    ["婚礼风格", getStyle().name],
    [],
    ["分组", "项目", "档位", "数量/系数", "小计"]
  ];

  weddingData.categories.forEach((category) => {
    const categoryState = state.categories[category.id];
    if (!categoryState.enabled) return;
    const tier = category.tiers.find((item) => item.key === categoryState.tier) ?? category.tiers[0];
    rows.push([
      getGroupById(category.group)?.title ?? "",
      category.name,
      tier.label,
      categoryState.multiplier,
      Math.round(calculateCategoryCost(category))
    ]);
  });

  const total = weddingData.categories.reduce((sum, category) => sum + calculateCategoryCost(category), 0);
  rows.push([]);
  rows.push(["总预算", "", "", "", Math.round(total)]);

  const csv = rows.map((row) => row.map((cell) => `"${String(cell ?? "").replaceAll('"', '""')}"`).join(",")).join("\n");
  const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `婚礼预算清单-${city.name}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

function savePlan() {
  const data = {
    city: state.city,
    guestCount: state.guestCount,
    tableCount: state.tableCount,
    style: state.style,
    categories: state.categories
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  alert("当前预算方案已保存到本地浏览器。");
}

function loadPlan() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    alert("还没有已保存的方案。");
    return;
  }

  try {
    const data = JSON.parse(raw);
    state.city = data.city ?? defaultState.city;
    state.guestCount = data.guestCount ?? defaultState.guestCount;
    state.tableCount = data.tableCount ?? defaultState.tableCount;
    state.style = data.style ?? defaultState.style;
    applyDefaultCategoryState();
    weddingData.categories.forEach((category) => {
      if (data.categories?.[category.id]) {
        state.categories[category.id] = { ...state.categories[category.id], ...data.categories[category.id] };
      }
    });
    renderBaseOptions();
    renderCategories();
    renderSummary();
    alert("已读取保存的预算方案。");
  } catch {
    alert("读取失败，保存的数据格式可能已损坏。");
  }
}

function resetAll() {
  state.city = defaultState.city;
  state.guestCount = defaultState.guestCount;
  state.tableCount = defaultState.tableCount;
  state.style = defaultState.style;
  applyDefaultCategoryState();
  renderBaseOptions();
  renderCategories();
  renderSummary();
}

function applyPreset(presetKey) {
  weddingData.categories.forEach((category) => {
    state.categories[category.id].tier = category.tiers.some((tier) => tier.key === presetKey) ? presetKey : category.tiers[1]?.key ?? category.tiers[0].key;
    state.categories[category.id].enabled = true;
  });
  renderCategories();
  renderSummary();
}

function bindEvents() {
  el.citySelect.addEventListener("change", (event) => {
    state.city = event.target.value;
    renderCategories();
    renderSummary();
  });

  el.guestCount.addEventListener("input", (event) => {
    state.guestCount = Math.max(20, Number(event.target.value) || 20);
    event.target.value = String(state.guestCount);
    syncMultipliersFromBaseInputs();
    renderCategories();
    renderSummary();
  });

  el.tableCount.addEventListener("input", (event) => {
    state.tableCount = Math.max(2, Number(event.target.value) || 2);
    event.target.value = String(state.tableCount);
    syncMultipliersFromBaseInputs();
    renderCategories();
    renderSummary();
  });

  el.styleSelect.addEventListener("change", (event) => {
    state.style = event.target.value;
    renderCategories();
    renderSummary();
  });

  el.exportButton.addEventListener("click", exportCsv);
  el.resetButton.addEventListener("click", resetAll);
  el.savePlanButton.addEventListener("click", savePlan);
  el.loadPlanButton.addEventListener("click", loadPlan);
  el.printButton.addEventListener("click", () => window.print());
  el.scrollToPlanner.addEventListener("click", () => el.planner.scrollIntoView({ behavior: "smooth", block: "start" }));
  el.presetButtons.forEach((button) => button.addEventListener("click", () => applyPreset(button.dataset.preset)));
}

function init() {
  applyDefaultCategoryState();
  renderBaseOptions();
  renderCoverageTags();
  renderChecklist();
  renderCategories();
  renderSummary();
  bindEvents();
  el.categoryCount.textContent = `${weddingData.categories.length} 项`;
  el.cityCount.textContent = `${Object.keys(weddingData.cities).length} 城`;
}

init();
