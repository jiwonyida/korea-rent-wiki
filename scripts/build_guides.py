"""Generate Case B multi-language static site (index pages, 70 guide pages, and multilingual sitemap.xml)."""

from __future__ import annotations

import html
import json
import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
I18N_JS = ROOT / "js" / "i18n.js"
ARTICLES_JS = ROOT / "js" / "articles.js"
APP_JS = ROOT / "js" / "app.js"
BASE_URL = "https://korearentwiki.com"
ASSET_VERSION = "20261215a"
LAST_VERIFIED = "2026-12-15"

LANGS = [
    {"code": "en", "html_lang": "en", "hreflang": "en", "dir": "", "label": "English", "short": "EN", "flag": "🇺🇸"},
    {"code": "ko", "html_lang": "ko", "hreflang": "ko", "dir": "ko", "label": "한국어", "short": "KO", "flag": "🇰🇷"},
    {"code": "zh", "html_lang": "zh-Hans", "hreflang": "zh-Hans", "dir": "zh", "label": "简体中文", "short": "简体", "flag": "🇨🇳"},
    {"code": "zh-tw", "html_lang": "zh-Hant", "hreflang": "zh-Hant", "dir": "zh-tw", "label": "繁體中文", "short": "繁體", "flag": "🇹🇼"},
    {"code": "ja", "html_lang": "ja", "hreflang": "ja", "dir": "ja", "label": "日本語", "short": "日本語", "flag": "🇯🇵"},
    {"code": "vi", "html_lang": "vi", "hreflang": "vi", "dir": "vi", "label": "Tiếng Việt", "short": "VI", "flag": "🇻🇳"},
    {"code": "th", "html_lang": "th", "hreflang": "th", "dir": "th", "label": "ภาษาไทย", "short": "ไทย", "flag": "🇹🇭"},
]

SEO_META = {
    "ko": {
        "title": "코리아 렌트 위키 (Korea Rent Wiki) | 외국인 한국 임대차 정보 & 정착 가이드",
        "description": "한국 부동산 실무 지식과 임대차보호법, 공식 행정 절차를 바탕으로 외국인 거주자에게 정확한 임대차 정보와 정착 가이드를 제공하는 비영리 정보 아카이브.",
        "og_title": "Korea Rent Wiki (코리아 렌트 위키) - 한국 임대차 & 정착 정보 아카이브",
        "og_desc": "외국인 유학생·직장인을 위한 한국 전월세 비용 계산기 및 임대차보호법 검증 가이드 아카이브.",
        "guide_title_suffix": "코리아 렌트 위키 | Korea Rent Wiki",
    },
    "en": {
        "title": "Korea Rent Wiki | Foreigner Housing, Lease & Rental Cost Guide",
        "description": "Non-profit Korean housing & rental information archive verified against the Housing Lease Protection Act, featuring move-in cost & brokerage fee calculators.",
        "og_title": "Korea Rent Wiki - Korean Housing & Rental Guide for Foreigners",
        "og_desc": "Calculate true Korean rental move-in costs, understand Jeonse vs. Wolse, and protect your deposit with law-verified guides.",
        "guide_title_suffix": "Korea Rent Wiki",
    },
    "zh": {
        "title": "韩国租房百科 (Korea Rent Wiki) | 在韩外国人租房指南与费用计算器",
        "description": "依据韩国《住宅租赁保护法》及官方行政流程核实的非营利韩国租房信息档案库，提供押金月租费用模拟与防诈骗指南。",
        "og_title": "韩国租房百科 (Korea Rent Wiki) - 在韩租房与定居指南",
        "og_desc": "免费计算韩国租房初期资金与法定中介费，掌握转入申报、确定日期与防全租诈骗攻略。",
        "guide_title_suffix": "韩国租房百科 | Korea Rent Wiki",
    },
    "zh-tw": {
        "title": "韓國租屋百科 (Korea Rent Wiki) | 在韓台灣・港澳租屋指南與費用計算機",
        "description": "依據韓國《住宅租賃保護法》與官方行政程序核實的非營利韓國租屋資料庫，提供保證金與月租試算、簽約特約與防詐攻略。",
        "og_title": "韓國租屋百科 (Korea Rent Wiki) - 在韓租屋與定居指南",
        "og_desc": "免費試算韓國租屋初期現金與法定仲介費，完整掌握轉入申報、確定日期與防詐騙清單。",
        "guide_title_suffix": "韓國租屋百科 | Korea Rent Wiki",
    },
    "ja": {
        "title": "韓国賃貸ウィキ (Korea Rent Wiki) | 在韓外国人向け韓国住まい・賃貸ガイド",
        "description": "韓国の住宅賃貸借保護法および公式行政手続きに基づき検証した在韓外国人向けの非営利賃貸情報アーカイブと初期費用計算機。",
        "og_title": "韓国賃貸ウィキ (Korea Rent Wiki) - 韓国賃貸＆定着ガイド",
        "og_desc": "韓国のウォルセ・チョンセ初期費用や法定仲介手数料の試算、確定日付・転入届のやり方をわかりやすく解説。",
        "guide_title_suffix": "韓国賃貸ウィキ | Korea Rent Wiki",
    },
    "vi": {
        "title": "Korea Rent Wiki | Cẩm nang Thuê nhà & Tính chi phí tại Hàn Quốc",
        "description": "Kho thông tin thuê nhà phi lợi nhuận tại Hàn Quốc kiểm chứng theo Luật Bảo vệ Thuê nhà, kèm công cụ tính tiền cọc và phí môi giới.",
        "og_title": "Korea Rent Wiki - Cẩm nang Thuê nhà Hàn Quốc cho Người nước ngoài",
        "og_desc": "Mô phỏng tổng tiền mặt cần chuẩn bị khi nhận nhà, phân biệt Jeonse và Wolse, và bảo vệ tiền cọc hợp pháp.",
        "guide_title_suffix": "Korea Rent Wiki",
    },
    "th": {
        "title": "Korea Rent Wiki | คู่มือเช่าบ้านในเกาหลีใต้ & เครื่องคำนวณค่าใช้จ่าย",
        "description": "คลังข้อมูลการเช่าบ้านในเกาหลีใต้ไม่แสวงหาผลกำไร ตรวจสอบตามกฎหมายคุ้มครองผู้เช่า พร้อมเครื่องคำนวณเงินมัดจำและค่านายหน้า",
        "og_title": "Korea Rent Wiki - คู่มือเช่าบ้านในเกาหลีใต้สำหรับชาวต่างชาติ",
        "og_desc": "คำนวณเงินแรกเข้าและค่าเช่ารายเดือนจริงในเกาหลี เข้าใจระบบ Jeonse และ Wolse พร้อมวิธีปกป้องเงินมัดจำ",
        "guide_title_suffix": "Korea Rent Wiki",
    },
}

UI_EXTRA = {
    "ko": {
        "mode_auto": "법정 자동 계산 (Auto)",
        "mode_manual": "직접 입력 (Custom)",
        "manual_ph": "직접 입력 금액 (원)",
        "bar_deposit": "보증금",
        "bar_rent": "첫 달 월세",
        "bar_other": "관리비·수수료 등",
        "dir_heading": "전체 주거 가이드 아카이브 목차",
        "glossary_label": "용어사전",
        "written_label": "작성일",
        "verified_label": "법령·행정 기준 검증",
        "ref_heading": "검증 기준 및 공식 참고 기관 (Official References)",
        "related_heading": "함께 읽으면 좋은 주거 가이드",
        "min_read": "분 소요",
        "cat": {
            "finding": "집 구하기 기초",
            "lease": "임대차 계약",
            "safety": "안전 & 법률",
            "living": "한국 생활 정착",
            "chinese": "유학생·특화 가이드",
        },
    },
    "en": {
        "mode_auto": "Statutory Auto",
        "mode_manual": "Custom Input",
        "manual_ph": "Enter custom amount (KRW)",
        "bar_deposit": "Deposit",
        "bar_rent": "1st Rent",
        "bar_other": "Maint. & Fees",
        "dir_heading": "Complete Rental Guide Directory",
        "glossary_label": "Glossary",
        "written_label": "Published",
        "verified_label": "Law & Admin Verified",
        "ref_heading": "Verification Standard & Official Sources",
        "related_heading": "Related Rental Guides",
        "min_read": "min read",
        "cat": {
            "finding": "Finding a Home",
            "lease": "Lease & Contracts",
            "safety": "Safety & Legal",
            "living": "Living in Korea",
            "chinese": "Student Special",
        },
    },
    "zh": {
        "mode_auto": "法定自动计算",
        "mode_manual": "手动输入",
        "manual_ph": "输入金额（韩元）",
        "bar_deposit": "押金",
        "bar_rent": "首月月租",
        "bar_other": "管理费与中介费",
        "dir_heading": "租房指南完整目录",
        "glossary_label": "术语词典",
        "written_label": "发布日期",
        "verified_label": "法规流程核实",
        "ref_heading": "核实标准与韩国官方机构参考",
        "related_heading": "延伸阅读租房攻略",
        "min_read": "分钟阅读",
        "cat": {
            "finding": "找房攻略",
            "lease": "租赁合同",
            "safety": "法律与安全",
            "living": "韩国生活",
            "chinese": "留学生专区",
        },
    },
    "zh-tw": {
        "mode_auto": "法定自動計算",
        "mode_manual": "手動輸入",
        "manual_ph": "輸入金額（韓元）",
        "bar_deposit": "押金",
        "bar_rent": "首月月租",
        "bar_other": "管理費與仲介費",
        "dir_heading": "租屋指南完整目錄",
        "glossary_label": "術語詞典",
        "written_label": "發佈日期",
        "verified_label": "法規流程核實",
        "ref_heading": "核實標準與韓國官方機構參考",
        "related_heading": "延伸閱讀租屋攻略",
        "min_read": "分鐘閱讀",
        "cat": {
            "finding": "找房入門",
            "lease": "租賃合約",
            "safety": "法律與防詐",
            "living": "韓國生活",
            "chinese": "留學生專區",
        },
    },
    "ja": {
        "mode_auto": "法定自動計算",
        "mode_manual": "直接入力",
        "manual_ph": "金額を入力（ウォン）",
        "bar_deposit": "保証金",
        "bar_rent": "初月家賃",
        "bar_other": "管理費・手数料",
        "dir_heading": "賃貸ガイド全アーカイブ目次",
        "glossary_label": "用語辞典",
        "written_label": "公開日",
        "verified_label": "法令・行政確認",
        "ref_heading": "検証基準および公式機関リファレンス",
        "related_heading": "あわせて読みたい賃貸ガイド",
        "min_read": "分で読める",
        "cat": {
            "finding": "部屋探しの基本",
            "lease": "賃貸契約の知識",
            "safety": "法律と安全対策",
            "living": "韓国での生活定着",
            "chinese": "留学生向け特化",
        },
    },
    "vi": {
        "mode_auto": "Tính tự động theo luật",
        "mode_manual": "Nhập thủ công",
        "manual_ph": "Nhập số tiền (KRW)",
        "bar_deposit": "Tiền cọc",
        "bar_rent": "Thuê tháng đầu",
        "bar_other": "Phí quản lý & môi giới",
        "dir_heading": "Danh mục Toàn bộ Cẩm nang",
        "glossary_label": "Từ điển",
        "written_label": "Ngày đăng",
        "verified_label": "Kiểm chứng pháp lý",
        "ref_heading": "Tiêu chuẩn Kiểm chứng & Nguồn Chính thức",
        "related_heading": "Cẩm nang Liên quan",
        "min_read": "phút đọc",
        "cat": {
            "finding": "Tìm nhà cơ bản",
            "lease": "Hợp đồng thuê",
            "safety": "An toàn & Pháp lý",
            "living": "Đời sống Hàn Quốc",
            "chinese": "Cẩm nang du học sinh",
        },
    },
    "th": {
        "mode_auto": "คำนวณอัตโนมัติตามกฎหมาย",
        "mode_manual": "กรอกเอง",
        "manual_ph": "ระบุจำนวนเงิน (วอน)",
        "bar_deposit": "เงินมัดจำ",
        "bar_rent": "ค่าเช่าเดือนแรก",
        "bar_other": "ค่าส่วนกลางและค่านายหน้า",
        "dir_heading": "สารบัญคู่มือทั้งหมด",
        "glossary_label": "คำศัพท์",
        "written_label": "วันที่เผยแพร่",
        "verified_label": "ตรวจสอบตามกฎหมาย",
        "ref_heading": "มาตรฐานการตรวจสอบและแหล่งอ้างอิงทางการ",
        "related_heading": "คู่มือที่เกี่ยวข้อง",
        "min_read": "นาทีในการอ่าน",
        "cat": {
            "finding": "พื้นฐานการหาบ้าน",
            "lease": "สัญญาเช่า",
            "safety": "กฎหมายและความปลอดภัย",
            "living": "การใช้ชีวิตในเกาหลี",
            "chinese": "คู่มือนักศึกษา",
        },
    },
}

OFFICIAL_SOURCES_BY_CATEGORY = {
    "lease": [
        ("대한민국 법제처 — 주택임대차보호법 (Housing Lease Protection Act)", "https://www.law.go.kr/법령/주택임대차보호법"),
        ("대한민국 법제처 — 공인중개사법 (Licensed Real Estate Agents Act)", "https://www.law.go.kr/법령/공인중개사법"),
        ("국토교통부 — Ministry of Land, Infrastructure and Transport", "https://www.molit.go.kr"),
    ],
    "safety": [
        ("대한민국 법제처 — 주택임대차보호법 (Housing Lease Protection Act)", "https://www.law.go.kr/법령/주택임대차보호법"),
        ("대법원 인터넷등기소 (Supreme Court Real Estate Registry)", "https://www.iros.go.kr"),
        ("정부24 (Gov24 Fixed Date & Residence Report)", "https://www.gov.kr"),
        ("하이코리아 HiKorea (Immigration Residence Change)", "https://www.hikorea.go.kr"),
    ],
    "finding": [
        ("국토교통부 실거래가 공개시스템 (MOLIT Real Transaction Price)", "https://rt.molit.go.kr"),
        ("서울특별시 전월세 정보 (Seoul Metropolitan Housing Info)", "https://housing.seoul.go.kr"),
        ("대한민국 법제처 — 주택임대차보호법 (Housing Lease Protection Act)", "https://www.law.go.kr/법령/주택임대차보호법"),
    ],
    "living": [
        ("정부24 — Gov24 Public Civil Guidance", "https://www.gov.kr"),
        ("하이코리아 HiKorea — Foreign Resident Portal", "https://www.hikorea.go.kr"),
    ],
    "chinese": [
        ("대한민국 법제처 — 주택임대차보호법 (Housing Lease Protection Act)", "https://www.law.go.kr/법령/주택임대차보호법"),
        ("대법원 인터넷등기소 (Supreme Court Real Estate Registry)", "https://www.iros.go.kr"),
        ("하이코리아 HiKorea (Immigration Residence Change)", "https://www.hikorea.go.kr"),
    ],
}


def find_matching_brace(text: str, open_pos: int) -> int:
    """Return index of the '}' matching the '{' at open_pos, ignoring strings/comments."""
    depth = 0
    i = open_pos
    n = len(text)
    while i < n:
        ch = text[i]
        if ch in ('"', "'", "`"):
            quote = ch
            i += 1
            while i < n:
                if text[i] == "\\":
                    i += 2
                    continue
                if text[i] == quote:
                    break
                i += 1
        elif ch == "/" and i + 1 < n and text[i + 1] == "/":
            nl = text.find("\n", i)
            i = n if nl == -1 else nl
        elif ch == "{":
            depth += 1
        elif ch == "}":
            depth -= 1
            if depth == 0:
                return i
        i += 1
    raise ValueError(f"Unmatched brace starting at {open_pos}")


def parse_string_kv(block: str) -> dict[str, str]:
    """Parse key: "value" or key: `value` entries from a JS object body."""
    out: dict[str, str] = {}
    pat = re.compile(r'(?:^|\n)\s*(?:"([A-Za-z0-9_-]+)"|([A-Za-z0-9_]+))\s*:\s*(?:"((?:\\.|[^"\\])*)"|`([\s\S]*?)`)')
    for m in pat.finditer(block):
        k = m.group(1) or m.group(2)
        if m.group(3) is not None:
            val = bytes(m.group(3), "utf-8").decode("unicode_escape")
            # Preserve proper UTF-8 characters if unicode_escape mangled non-ASCII
            val = m.group(3).replace('\\"', '"').replace("\\n", "\n").replace("\\\\", "\\")
        else:
            val = m.group(4).strip()
        out[k] = val
    return out


def parse_i18n(source: str) -> dict[str, dict[str, str]]:
    result: dict[str, dict[str, str]] = {}
    for lang in LANGS:
        code = lang["code"]
        pat = re.compile(rf'^\s{{2}}(?:"{re.escape(code)}"|{re.escape(code)}):\s*\{{', re.M)
        m = pat.search(source)
        if not m:
            raise RuntimeError(f"Missing language block '{code}' in i18n.js")
        brace_open = source.index("{", m.start())
        brace_close = find_matching_brace(source, brace_open)
        result[code] = parse_string_kv(source[brace_open + 1 : brace_close])
    return result


def parse_articles(source: str) -> list[dict]:
    chunks = re.split(r'\n  \{\s*\n\s*id:\s*"', source)
    articles = []
    lang_codes = [l["code"] for l in LANGS]
    for chunk in chunks[1:]:
        art_id = re.match(r'([^"]+)"', chunk).group(1)

        def grab(pattern: str) -> str:
            m = re.search(pattern, chunk)
            return m.group(1).strip() if m else ""

        def grab_lang_obj(prop: str) -> dict[str, str]:
            m = re.search(rf'\b{prop}:\s*\{{', chunk)
            if not m:
                raise RuntimeError(f"Missing {prop} in article {art_id}")
            open_pos = chunk.index("{", m.start())
            close_pos = find_matching_brace(chunk, open_pos)
            parsed = parse_string_kv(chunk[open_pos + 1 : close_pos])
            missing = [c for c in lang_codes if c not in parsed]
            if missing:
                raise RuntimeError(f"Article {art_id}.{prop} missing langs: {missing}")
            return parsed

        tags_m = re.search(r'tags:\s*\[([^\]]+)\]', chunk)
        tags = [t.strip().strip('"') for t in tags_m.group(1).split(",")] if tags_m else []

        articles.append({
            "id": art_id,
            "category": grab(r'category:\s*"([^"]+)"'),
            "readTime": grab(r'readTime:\s*(\d+)') or "5",
            "publishDate": grab(r'publishDate:\s*"([^"]+)"') or LAST_VERIFIED,
            "authorName": grab(r'author:\s*\{\s*name:\s*"([^"]+)"') or "Korea Rent Wiki Editorial",
            "authorRole": grab(r'role:\s*"([^"]+)"') or "Korean Housing Information Archive",
            "accentColor": grab(r'accentColor:\s*"([^"]+)"') or "from-emerald-600 to-teal-800",
            "tags": tags,
            "title": grab_lang_obj("title"),
            "excerpt": grab_lang_obj("excerpt"),
            "content": grab_lang_obj("content"),
        })
    if len(articles) < 10:
        raise RuntimeError(f"Expected at least 10 articles, parsed {len(articles)}")
    return articles


def parse_faqs(source: str) -> list[dict]:
    m = re.search(r'const faqData = \[', source)
    if not m:
        raise RuntimeError("Missing faqData in app.js")
    arr_start = source.index("[", m.start())
    arr_end = source.index("\n];", arr_start)
    arr_body = source[arr_start:arr_end]

    faqs = []
    pos = 0
    lang_codes = [l["code"] for l in LANGS]
    while True:
        q_m = re.search(r'\bq:\s*\{', arr_body[pos:])
        if not q_m:
            break
        q_open = pos + q_m.start() + arr_body[pos + q_m.start() :].index("{")
        q_close = find_matching_brace(arr_body, q_open)
        q_dict = parse_string_kv(arr_body[q_open + 1 : q_close])

        a_m = re.search(r'\ba:\s*\{', arr_body[q_close:])
        if not a_m:
            raise RuntimeError("Missing a: block in faqData")
        a_open = q_close + a_m.start() + arr_body[q_close + a_m.start() :].index("{")
        a_close = find_matching_brace(arr_body, a_open)
        a_dict = parse_string_kv(arr_body[a_open + 1 : a_close])

        for lc in lang_codes:
            if lc not in q_dict or lc not in a_dict:
                raise RuntimeError(f"FAQ missing lang '{lc}'")
        faqs.append({"q": q_dict, "a": a_dict})
        pos = a_close + 1
    if len(faqs) != 8:
        raise RuntimeError(f"Expected 8 FAQs, parsed {len(faqs)}")
    return faqs


def lang_url(code: str, subpath: str = "") -> str:
    """Return full clean URL (no .html) for a language page. subpath is '' or 'guides/slug.html'."""
    lang = next(l for l in LANGS if l["code"] == code)
    prefix = f"{BASE_URL}/{lang['dir']}" if lang["dir"] else BASE_URL
    if subpath:
        clean = re.sub(r"\.html$", "", subpath.lstrip("/"))
        return f"{prefix}/{clean}"
    return f"{prefix}/"


def strip_html_tags(raw: str) -> str:
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", raw))).strip()


def build_index_jsonld(lang_cfg: dict, seo: dict, canonical: str, faqs: list[dict]) -> str:
    code = lang_cfg["code"]
    org = {
        "@type": "Organization",
        "@id": f"{BASE_URL}/#organization",
        "name": "Korea Rent Wiki",
        "url": f"{BASE_URL}/",
        "logo": f"{BASE_URL}/favicon.svg",
        "description": "Non-profit Korean housing, lease protection, and settlement information archive for foreign residents in South Korea.",
    }
    website = {
        "@type": "WebSite",
        "@id": f"{BASE_URL}/#website",
        "url": canonical,
        "name": seo["og_title"],
        "description": seo["description"],
        "inLanguage": lang_cfg["html_lang"],
        "publisher": {"@id": f"{BASE_URL}/#organization"},
    }
    faq_page = {
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": strip_html_tags(fq["q"][code]),
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": strip_html_tags(fq["a"][code]),
                },
            }
            for fq in faqs
        ],
    }
    payload = {"@context": "https://schema.org", "@graph": [org, website, faq_page]}
    return json.dumps(payload, ensure_ascii=False, indent=2).replace("</", "<\\/")


def build_guide_jsonld(lang_cfg: dict, t: dict, article: dict, canonical: str) -> str:
    code = lang_cfg["code"]
    home_url = lang_url(code)
    article_schema = {
        "@type": "Article",
        "headline": article["title"][code],
        "description": article["excerpt"][code],
        "image": f"{BASE_URL}/assets/og-image.png",
        "datePublished": article["publishDate"],
        "dateModified": LAST_VERIFIED,
        "inLanguage": lang_cfg["html_lang"],
        "keywords": ", ".join(article.get("tags", [])),
        "author": {
            "@type": "Organization",
            "name": "Korea Rent Wiki Editorial Team",
            "url": f"{BASE_URL}/about",
        },
        "publisher": {
            "@type": "Organization",
            "name": "Korea Rent Wiki",
            "url": f"{BASE_URL}/",
            "logo": {
                "@type": "ImageObject",
                "url": f"{BASE_URL}/favicon.svg",
            },
        },
        "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": canonical,
        },
    }
    breadcrumb_schema = {
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": t["navHome"],
                "item": home_url,
            },
            {
                "@type": "ListItem",
                "position": 2,
                "name": t["navGuides"],
                "item": f"{home_url}#guides",
            },
            {
                "@type": "ListItem",
                "position": 3,
                "name": article["title"][code],
                "item": canonical,
            },
        ],
    }
    payload = {"@context": "https://schema.org", "@graph": [article_schema, breadcrumb_schema]}
    return json.dumps(payload, ensure_ascii=False, indent=2).replace("</", "<\\/")


def lang_href(code: str, depth: int, subpath: str = "") -> str:
    """Return relative link from current page depth (0=root, 1=/en/ or /guides/, 2=/en/guides/)."""
    up = "../" * depth
    lang = next(l for l in LANGS if l["code"] == code)
    if lang["dir"]:
        target = f"{lang['dir']}/{subpath.lstrip('/')}" if subpath else f"{lang['dir']}/index.html"
    else:
        target = subpath.lstrip("/") if subpath else "index.html"
    return f"{up}{target}"


def build_hreflang_links(subpath: str = "") -> str:
    lines = []
    for l in LANGS:
        href = lang_url(l["code"], subpath)
        lines.append(f'  <link rel="alternate" hreflang="{l["hreflang"]}" href="{href}">')
    lines.append(f'  <link rel="alternate" hreflang="x-default" href="{lang_url("en", subpath)}">')
    return "\n".join(lines)


def render_index_html(
    lang_cfg: dict,
    t: dict[str, str],
    articles: list[dict],
    faqs: list[dict],
) -> str:
    code = lang_cfg["code"]
    seo = SEO_META[code]
    extra = UI_EXTRA[code]
    depth = 1 if lang_cfg["dir"] else 0
    up = "../" * depth
    lang_q = "" if code == "en" else f"?lang={code}"
    canonical = lang_url(code)
    hreflangs = build_hreflang_links()

    desktop_lang_items = "\n".join(
        f'            <a href="{lang_href(l["code"], depth)}" data-lang="{l["code"]}" class="lang-select-option flex items-center space-x-2 px-4 py-2 hover:bg-emerald-50 hover:text-emerald-800 transition-colors">\n'
        f'              <span>{l["flag"]}</span>\n'
        f'              <span>{l["label"]}</span>\n'
        f'            </a>'
        for l in LANGS
    )
    mobile_lang_options = "\n".join(
        f'          <option value="{l["code"]}"{" selected" if l["code"] == code else ""}>{l["flag"]} {l["short"]}</option>'
        for l in LANGS
    )

    cards_html = "\n".join(
        f'''        <div class="group relative flex flex-col bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-xl hover:border-slate-300 transition-all duration-300">
          <div class="h-44 bg-gradient-to-br {art["accentColor"]} p-6 flex flex-col justify-between text-white relative overflow-hidden">
            <div class="absolute -right-6 -bottom-6 w-32 h-32 bg-white/10 rounded-full blur-xl pointer-events-none"></div>
            <div class="flex items-center justify-between z-10">
              <span class="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-md uppercase tracking-wide">
                {html.escape(art["category"])}
              </span>
              <span class="text-xs flex items-center space-x-1 opacity-90">
                <i data-lucide="clock" class="w-3.5 h-3.5 inline"></i>
                <span>{art["readTime"]} {html.escape(t["readTime"])}</span>
              </span>
            </div>
            <div class="z-10">
              <p class="text-xs text-white/80 font-medium">{art["publishDate"]} · {html.escape(art["authorName"])}</p>
            </div>
          </div>
          <div class="p-6 flex-1 flex flex-col justify-between">
            <div>
              <div class="flex flex-wrap gap-1.5 mb-3">
                {"".join(f'<span class="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">#{html.escape(tg)}</span>' for tg in art["tags"][:3])}
              </div>
              <h3 class="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors line-clamp-2 mb-2">
                <a href="guides/{art["id"]}.html" class="hover:underline">{html.escape(art["title"][code])}</a>
              </h3>
              <p class="text-sm text-slate-600 line-clamp-3 mb-4 leading-relaxed">
                {html.escape(art["excerpt"][code])}
              </p>
            </div>
            <a href="guides/{art["id"]}.html" class="inline-flex items-center justify-between w-full pt-4 border-t border-slate-100 text-sm font-semibold text-emerald-800 hover:text-emerald-950 transition-colors">
              <span>{html.escape(t["btnReadArticle"])}</span>
              <i data-lucide="arrow-right" class="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"></i>
            </a>
          </div>
        </div>'''
        for art in articles
    )

    dir_links_html = "\n".join(
        f'          <li><a href="guides/{art["id"]}.html" class="hover:text-emerald-700 hover:underline">{idx}. {html.escape(art["title"][code])}</a></li>'
        for idx, art in enumerate(articles, 1)
    )

    faq_html = "\n".join(
        f'''      <div class="border border-slate-200 rounded-2xl overflow-hidden transition-all duration-200 bg-white hover:border-slate-300">
        <button onclick="toggleFaq({idx})" class="w-full px-6 py-5 text-left flex items-center justify-between space-x-4 focus:outline-none">
          <span class="font-bold text-slate-900 text-base md:text-lg flex-1">{html.escape(fq["q"][code])}</span>
          <span class="p-2 rounded-full bg-slate-100 text-slate-500 transition-transform duration-200">
            <i data-lucide="chevron-down" class="w-5 h-5"></i>
          </span>
        </button>
        <div class="px-6 pb-6 text-slate-600 text-sm md:text-base leading-relaxed hidden">
          <div class="pt-2 border-t border-slate-100">{fq["a"][code]}</div>
        </div>
      </div>'''
        for idx, fq in enumerate(faqs)
    )

    return f'''<!DOCTYPE html>
<html lang="{lang_cfg["html_lang"]}" data-page-lang="{code}" data-base-depth="{depth}" class="scroll-smooth">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{html.escape(seo["title"])}</title>
  <meta name="description" content="{html.escape(seo["description"])}">
  <link rel="canonical" href="{canonical}">
{hreflangs}
  <meta name="naver-site-verification" content="f2b8e55d4c7ce2a207bc5b00bd3d2e945d7a438f" />

  <!-- OpenGraph / Social Meta -->
  <meta property="og:title" content="{html.escape(seo["og_title"])}">
  <meta property="og:description" content="{html.escape(seo["og_desc"])}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="{canonical}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="{html.escape(seo["og_title"])}">
  <meta name="twitter:description" content="{html.escape(seo["og_desc"])}">
  <meta name="twitter:image" content="{BASE_URL}/assets/og-image.png">

  <!-- Structured Data (SEO & GEO) -->
  <script type="application/ld+json">
{build_index_jsonld(lang_cfg, seo, canonical, faqs)}
  </script>

  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {{
      theme: {{
        extend: {{
          colors: {{
            brand: {{
              50: '#f0fdf4',
              100: '#dcfce7',
              500: '#22c55e',
              600: '#16a34a',
              700: '#15803d',
              800: '#166534',
              900: '#14532d',
            }},
            navy: {{
              800: '#0f172a',
              900: '#0a0f1d',
              950: '#060a14',
            }}
          }}
        }}
      }}
    }}
  </script>

  <!-- Lucide Icons -->
  <script src="https://unpkg.com/lucide@latest"></script>

  <!-- Custom Stylesheet & Icons -->
  <link rel="icon" type="image/svg+xml" href="{up}favicon.svg">
  <meta property="og:image" content="{BASE_URL}/assets/og-image.png">
  <meta name="google-adsense-account" content="ca-pub-9178467904391459">
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9178467904391459" crossorigin="anonymous"></script>
  <link rel="stylesheet" href="{up}styles.css?v={ASSET_VERSION}">
</head>
<body class="bg-slate-50 text-slate-800 antialiased selection:bg-emerald-500 selection:text-white">

  <!-- 1. NAVIGATION HEADER -->
  <header class="sticky top-0 z-40 w-full glass-nav border-b border-slate-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
      <a href="#hero" class="flex items-center space-x-3 group min-w-0 shrink">
        <div class="w-10 h-10 sm:w-11 sm:h-11 shrink-0 rounded-2xl bg-gradient-to-tr from-emerald-800 to-teal-600 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
          <i data-lucide="home" class="w-5 h-5 sm:w-6 sm:h-6"></i>
        </div>
        <div class="min-w-0">
          <span class="block text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight leading-none whitespace-nowrap truncate" data-i18n="brandName">
            {html.escape(t["brandName"])}
          </span>
          <span class="hidden sm:block text-xs text-slate-500 font-medium mt-1 truncate max-w-[220px] xl:max-w-[300px]" data-i18n="brandSubtitle">
            {html.escape(t["brandSubtitle"])}
          </span>
        </div>
      </a>

      <nav class="hidden lg:flex items-center space-x-5 xl:space-x-7 text-sm font-semibold text-slate-600 whitespace-nowrap shrink-0">
        <a href="#hero" class="hover:text-emerald-700 transition-colors" data-i18n="navHome">{html.escape(t["navHome"])}</a>
        <a href="#calculator" class="hover:text-emerald-700 transition-colors" data-i18n="navCalculator">{html.escape(t["navCalculator"])}</a>
        <a href="#guides" class="hover:text-emerald-700 transition-colors" data-i18n="navGuides">{html.escape(t["navGuides"])}</a>
        <a href="{up}glossary.html{lang_q}" class="hover:text-emerald-700 transition-colors">{html.escape(extra["glossary_label"])}</a>
        <a href="#about" class="hover:text-emerald-700 transition-colors" data-i18n="navFaq">{html.escape(t["navFaq"])}</a>
        <a href="{up}contact.html{lang_q}" class="hover:text-emerald-700 transition-colors" data-i18n="navContact">{html.escape(t["navContact"])}</a>
      </nav>

      <!-- Desktop Language Switcher -->
      <div class="hidden lg:flex items-center space-x-4 shrink-0">
        <div class="relative">
          <button
            id="langDropdownBtn"
            class="flex items-center space-x-2 px-3.5 py-2 rounded-xl border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 transition-all shadow-sm whitespace-nowrap">
            <span id="currentLangFlag">{lang_cfg["flag"]}</span>
            <span id="currentLangLabel">{lang_cfg["label"]}</span>
            <i data-lucide="chevron-down" class="w-3.5 h-3.5 text-slate-400"></i>
          </button>

          <div
            id="langDropdownMenu"
            class="absolute right-0 mt-2 w-44 bg-white border border-slate-200 rounded-2xl shadow-xl py-2 hidden z-50 text-xs font-semibold">
{desktop_lang_items}
          </div>
        </div>
      </div>

      <!-- Mobile Menu & Language Selector -->
      <div class="lg:hidden flex items-center space-x-2 shrink-0">
        <select
          id="mobileLangSelect"
          aria-label="Language"
          class="px-2 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-bold text-slate-700 focus:outline-none">
{mobile_lang_options}
        </select>
        <button
          id="mobileMenuOpenBtn"
          aria-label="Menu"
          class="p-2 rounded-xl text-slate-600 hover:bg-slate-100 focus:outline-none">
          <i data-lucide="menu" class="w-6 h-6"></i>
        </button>
      </div>
    </div>
  </header>

  <!-- Mobile Drawer Menu -->
  <div id="mobileMenuDrawer" class="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm hidden">
    <div class="absolute right-0 top-0 bottom-0 w-3/4 max-w-xs bg-white p-6 shadow-2xl flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between pb-6 border-b border-slate-100">
          <span class="font-extrabold text-slate-900 text-lg">Menu</span>
          <button id="mobileMenuCloseBtn" class="p-2 text-slate-400 hover:text-slate-700">
            <i data-lucide="x" class="w-6 h-6"></i>
          </button>
        </div>
        <div class="flex flex-col space-y-4 mt-6 text-base font-semibold text-slate-700">
          <a href="#hero" class="mobile-nav-link hover:text-emerald-700" data-i18n="navHome">{html.escape(t["navHome"])}</a>
          <a href="#calculator" class="mobile-nav-link hover:text-emerald-700" data-i18n="navCalculator">{html.escape(t["navCalculator"])}</a>
          <a href="#guides" class="mobile-nav-link hover:text-emerald-700" data-i18n="navGuides">{html.escape(t["navGuides"])}</a>
          <a href="{up}glossary.html{lang_q}" class="mobile-nav-link hover:text-emerald-700">{html.escape(extra["glossary_label"])}</a>
          <a href="#about" class="mobile-nav-link hover:text-emerald-700" data-i18n="navFaq">{html.escape(t["navFaq"])}</a>
          <a href="{up}contact.html{lang_q}" class="mobile-nav-link hover:text-emerald-700" data-i18n="navContact">{html.escape(t["navContact"])}</a>
        </div>
      </div>
      <div>
        <a
          href="#guides"
          class="mobile-nav-link block w-full py-3 text-center rounded-xl bg-emerald-700 text-white font-bold text-sm shadow-md"
          data-i18n="btnHeroGuides">
          {html.escape(t["btnHeroGuides"])}
        </a>
      </div>
    </div>
  </div>

  <!-- 2. HERO SECTION -->
  <section id="hero" class="relative pt-12 pb-20 md:pt-20 md:pb-28 overflow-hidden bg-gradient-to-b from-white via-slate-50 to-slate-100">
    <div class="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-emerald-50 rounded-full blur-3xl pointer-events-none -z-10"></div>
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <div class="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-emerald-100/70 border border-emerald-200 text-emerald-900 text-xs font-bold tracking-wide uppercase mb-6 shadow-sm">
        <i data-lucide="shield-check" class="w-4 h-4 text-emerald-700"></i>
        <span data-i18n="heroBadge">{html.escape(t["heroBadge"])}</span>
      </div>

      <h1 class="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.3] sm:leading-[1.28] max-w-5xl mx-auto break-keep text-balance" data-i18n="heroTitle">
        {t["heroTitle"]}
      </h1>

      <p class="mt-4 text-lg sm:text-xl font-semibold text-slate-700 max-w-3xl mx-auto leading-relaxed break-keep text-balance" data-i18n="heroSubtitle">
        {html.escape(t["heroSubtitle"])}
      </p>

      <p class="mt-4 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed break-keep" data-i18n="heroDescription">
        {html.escape(t["heroDescription"])}
      </p>

      <div class="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
        <a
          href="#guides"
          class="w-full sm:w-auto px-8 py-4 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm sm:text-base shadow-lg hover:shadow-xl transition-all flex items-center justify-center space-x-2">
          <i data-lucide="book-open" class="w-5 h-5"></i>
          <span data-i18n="btnHeroGuides">{html.escape(t["btnHeroGuides"])}</span>
        </a>
        <a
          href="#calculator"
          class="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 font-bold text-sm sm:text-base shadow-sm hover:shadow transition-all flex items-center justify-center space-x-2">
          <i data-lucide="calculator" class="w-5 h-5 text-emerald-700"></i>
          <span data-i18n="btnHeroCalculator">{html.escape(t["btnHeroCalculator"])}</span>
        </a>
      </div>

      <div class="mt-14 pt-10 border-t border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        <div class="flex items-center justify-center space-x-3 text-left">
          <div class="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-800">
            <i data-lucide="globe" class="w-5 h-5 text-emerald-700"></i>
          </div>
          <div>
            <p class="text-lg font-extrabold text-slate-900 leading-none">7 Languages</p>
            <p class="text-xs text-slate-500 font-medium mt-1" data-i18n="statStudents">{html.escape(t["statStudents"])}</p>
          </div>
        </div>
        <div class="flex items-center justify-center space-x-3 text-left">
          <div class="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-800">
            <i data-lucide="file-check" class="w-5 h-5 text-emerald-700"></i>
          </div>
          <div>
            <p class="text-lg font-extrabold text-slate-900 leading-none">All Guides</p>
            <p class="text-xs text-slate-500 font-medium mt-1" data-i18n="statGuides">{html.escape(t["statGuides"])}</p>
          </div>
        </div>
        <div class="flex items-center justify-center space-x-3 text-left">
          <div class="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-800">
            <i data-lucide="check-circle-2" class="w-5 h-5 text-emerald-700"></i>
          </div>
          <div>
            <p class="text-lg font-extrabold text-slate-900 leading-none">100%</p>
            <p class="text-xs text-slate-500 font-medium mt-1" data-i18n="statTransparency">{html.escape(t["statTransparency"])}</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 3. THREE CORE DIFFERENTIATORS -->
  <section class="py-16 md:py-24 bg-white border-y border-slate-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center max-w-4xl mx-auto mb-14">
        <h2 class="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-[1.35] break-keep text-balance" data-i18n="diffTitle">
          {html.escape(t["diffTitle"])}
        </h2>
        <p class="mt-4 text-base md:text-lg text-slate-600 leading-relaxed break-keep text-balance max-w-3xl mx-auto" data-i18n="diffSubtitle">
          {html.escape(t["diffSubtitle"])}
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div class="p-8 rounded-3xl bg-slate-50 border border-slate-200/80 hover:shadow-xl hover:border-slate-300 transition-all duration-300 flex flex-col justify-between group">
          <div>
            <div class="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <i data-lucide="coins" class="w-7 h-7"></i>
            </div>
            <span class="inline-block text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 uppercase tracking-wide mb-3" data-i18n="diff1Tag">
              {html.escape(t["diff1Tag"])}
            </span>
            <h3 class="text-xl font-bold text-slate-900 mb-3" data-i18n="diff1Title">
              {html.escape(t["diff1Title"])}
            </h3>
            <p class="text-sm text-slate-600 leading-relaxed" data-i18n="diff1Desc">
              {html.escape(t["diff1Desc"])}
            </p>
          </div>
          <div class="mt-6 pt-4 border-t border-slate-200/60">
            <a href="#calculator" class="text-xs font-bold text-emerald-800 hover:text-emerald-950 flex items-center space-x-1">
              <span data-i18n="btnHeroCalculator">{html.escape(t["btnHeroCalculator"])}</span>
              <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
            </a>
          </div>
        </div>

        <div class="p-8 rounded-3xl bg-slate-50 border border-slate-200/80 hover:shadow-xl hover:border-slate-300 transition-all duration-300 flex flex-col justify-between group">
          <div>
            <div class="w-14 h-14 rounded-2xl bg-blue-100 text-blue-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <i data-lucide="stamp" class="w-7 h-7"></i>
            </div>
            <span class="inline-block text-xs font-bold px-3 py-1 rounded-full bg-blue-100 text-blue-900 uppercase tracking-wide mb-3" data-i18n="diff2Tag">
              {html.escape(t["diff2Tag"])}
            </span>
            <h3 class="text-xl font-bold text-slate-900 mb-3" data-i18n="diff2Title">
              {html.escape(t["diff2Title"])}
            </h3>
            <p class="text-sm text-slate-600 leading-relaxed" data-i18n="diff2Desc">
              {html.escape(t["diff2Desc"])}
            </p>
          </div>
          <div class="mt-6 pt-4 border-t border-slate-200/60">
            <a href="guides/fixed-date-and-address-registration.html" class="text-xs font-bold text-blue-800 hover:text-blue-950 flex items-center space-x-1">
              <span data-i18n="btnReadArticle">{html.escape(t["btnReadArticle"])}</span>
              <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
            </a>
          </div>
        </div>

        <div class="p-8 rounded-3xl bg-slate-50 border border-slate-200/80 hover:shadow-xl hover:border-slate-300 transition-all duration-300 flex flex-col justify-between group">
          <div>
            <div class="w-14 h-14 rounded-2xl bg-rose-100 text-rose-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <i data-lucide="shield-alert" class="w-7 h-7"></i>
            </div>
            <span class="inline-block text-xs font-bold px-3 py-1 rounded-full bg-rose-100 text-rose-900 uppercase tracking-wide mb-3" data-i18n="diff3Tag">
              {html.escape(t["diff3Tag"])}
            </span>
            <h3 class="text-xl font-bold text-slate-900 mb-3" data-i18n="diff3Title">
              {html.escape(t["diff3Title"])}
            </h3>
            <p class="text-sm text-slate-600 leading-relaxed" data-i18n="diff3Desc">
              {html.escape(t["diff3Desc"])}
            </p>
          </div>
          <div class="mt-6 pt-4 border-t border-slate-200/60">
            <a href="guides/preventing-jeonse-scams.html" class="text-xs font-bold text-rose-800 hover:text-rose-950 flex items-center space-x-1">
              <span data-i18n="btnReadArticle">{html.escape(t["btnReadArticle"])}</span>
              <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 4. RENTAL COST CALCULATOR -->
  <section id="calculator" class="py-16 md:py-24 bg-slate-100 relative">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center max-w-3xl mx-auto mb-12">
        <span class="text-xs font-extrabold uppercase tracking-widest text-emerald-800 px-3 py-1 rounded-full bg-emerald-100" data-i18n="calcBadge">
          {html.escape(t["calcBadge"])}
        </span>
        <h2 class="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mt-3" data-i18n="calcTitle">
          {html.escape(t["calcTitle"])}
        </h2>
        <p class="mt-3 text-base text-slate-600" data-i18n="calcSubtitle">
          {html.escape(t["calcSubtitle"])}
        </p>

        <div class="mt-6 flex flex-wrap items-center justify-center gap-2">
          <span class="text-xs font-bold text-slate-500 mr-2" data-i18n="calcHousingTypeLabel">{html.escape(t["calcHousingTypeLabel"])}</span>
          <button data-preset="student" class="calc-preset-btn text-xs font-semibold px-4 py-2 rounded-xl bg-white border border-slate-200 hover:border-slate-300 text-slate-700 transition-all shadow-sm">
            <span data-i18n="presetStudent">{html.escape(t["presetStudent"])}</span>
          </button>
          <button data-preset="officetel" class="calc-preset-btn text-xs font-semibold px-4 py-2 rounded-xl bg-white border border-slate-200 hover:border-slate-300 text-slate-700 transition-all shadow-sm ring-2 ring-emerald-600 bg-emerald-50 border-emerald-500 text-emerald-900">
            <span data-i18n="presetOfficetel">{html.escape(t["presetOfficetel"])}</span>
          </button>
          <button data-preset="tworoom" class="calc-preset-btn text-xs font-semibold px-4 py-2 rounded-xl bg-white border border-slate-200 hover:border-slate-300 text-slate-700 transition-all shadow-sm">
            <span data-i18n="presetTwoRoom">{html.escape(t["presetTwoRoom"])}</span>
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div class="lg:col-span-7 bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-md space-y-6">
          <div>
            <div class="flex items-center justify-between mb-2">
              <label for="calcDepositNumber" class="text-sm font-bold text-slate-800" data-i18n="labelDeposit">
                {html.escape(t["labelDeposit"])}
              </label>
              <input type="number" id="calcDepositNumber" min="0" max="500000000" step="500000" value="10000000"
                class="w-36 text-right font-mono font-bold text-slate-900 border border-slate-200 rounded-lg px-2 py-1 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none">
            </div>
            <input type="range" id="calcDepositRange" min="1000000" max="100000000" step="500000" value="10000000" class="w-full h-2 bg-slate-200 rounded-lg cursor-pointer">
            <div class="flex justify-between text-[11px] text-slate-400 font-mono mt-1">
              <span>1,000,000 ₩</span><span>50,000,000 ₩</span><span>100,000,000 ₩</span>
            </div>
          </div>

          <div>
            <div class="flex items-center justify-between mb-2">
              <label for="calcRentNumber" class="text-sm font-bold text-slate-800" data-i18n="labelRent">
                {html.escape(t["labelRent"])}
              </label>
              <input type="number" id="calcRentNumber" min="0" max="10000000" step="50000" value="800000"
                class="w-36 text-right font-mono font-bold text-slate-900 border border-slate-200 rounded-lg px-2 py-1 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none">
            </div>
            <input type="range" id="calcRentRange" min="0" max="3000000" step="50000" value="800000" class="w-full h-2 bg-slate-200 rounded-lg cursor-pointer">
            <div class="flex justify-between text-[11px] text-slate-400 font-mono mt-1">
              <span>0 ₩</span><span>1,500,000 ₩</span><span>3,000,000 ₩</span>
            </div>
          </div>

          <div>
            <div class="flex items-center justify-between mb-2">
              <label for="calcMaintNumber" class="text-sm font-bold text-slate-800" data-i18n="labelMaintenance">
                {html.escape(t["labelMaintenance"])}
              </label>
              <input type="number" id="calcMaintNumber" min="0" max="1000000" step="10000" value="120000"
                class="w-36 text-right font-mono font-bold text-slate-900 border border-slate-200 rounded-lg px-2 py-1 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none">
            </div>
            <input type="range" id="calcMaintRange" min="0" max="500000" step="10000" value="120000" class="w-full h-2 bg-slate-200 rounded-lg cursor-pointer">
            <div class="flex justify-between text-[11px] text-slate-400 font-mono mt-1">
              <span>0 ₩</span><span>250,000 ₩</span><span>500,000 ₩</span>
            </div>
          </div>

          <div class="pt-4 border-t border-slate-100">
            <label class="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-3" data-i18n="labelUtilitiesIncluded">
              {html.escape(t["labelUtilitiesIncluded"])}
            </label>
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs font-medium text-slate-700">
              <label class="flex items-center space-x-2 cursor-pointer p-2 rounded-lg hover:bg-slate-50 border border-slate-200">
                <input type="checkbox" data-util="water" class="util-checkbox rounded text-emerald-600 focus:ring-emerald-500">
                <span data-i18n="utilWater">{html.escape(t["utilWater"])}</span>
              </label>
              <label class="flex items-center space-x-2 cursor-pointer p-2 rounded-lg hover:bg-slate-50 border border-slate-200">
                <input type="checkbox" data-util="internet" class="util-checkbox rounded text-emerald-600 focus:ring-emerald-500">
                <span data-i18n="utilInternet">{html.escape(t["utilInternet"])}</span>
              </label>
              <label class="flex items-center space-x-2 cursor-pointer p-2 rounded-lg hover:bg-slate-50 border border-slate-200">
                <input type="checkbox" data-util="cleaning" checked class="util-checkbox rounded text-emerald-600 focus:ring-emerald-500">
                <span data-i18n="utilCleaning">{html.escape(t["utilCleaning"])}</span>
              </label>
              <label class="flex items-center space-x-2 cursor-pointer p-2 rounded-lg hover:bg-slate-50 border border-slate-200">
                <input type="checkbox" data-util="elevator" checked class="util-checkbox rounded text-emerald-600 focus:ring-emerald-500">
                <span data-i18n="utilElevator">{html.escape(t["utilElevator"])}</span>
              </label>
              <label class="flex items-center space-x-2 cursor-pointer p-2 rounded-lg hover:bg-slate-50 border border-slate-200">
                <input type="checkbox" data-util="gas" class="util-checkbox rounded text-emerald-600 focus:ring-emerald-500">
                <span data-i18n="utilGas">{html.escape(t["utilGas"])}</span>
              </label>
              <label class="flex items-center space-x-2 cursor-pointer p-2 rounded-lg hover:bg-slate-50 border border-slate-200">
                <input type="checkbox" data-util="electricity" class="util-checkbox rounded text-emerald-600 focus:ring-emerald-500">
                <span data-i18n="utilElectricity">{html.escape(t["utilElectricity"])}</span>
              </label>
            </div>
          </div>

          <div class="pt-4 border-t border-slate-100">
            <div class="flex items-center justify-between mb-2">
              <label class="text-xs font-bold uppercase tracking-wider text-slate-500" data-i18n="labelRealtorFee">
                {html.escape(t["labelRealtorFee"])}
              </label>
              <div class="flex items-center space-x-3 text-xs">
                <label class="flex items-center space-x-1 cursor-pointer">
                  <input type="radio" name="realtorMode" id="realtorModeAuto" value="auto" checked class="text-emerald-600">
                  <span class="font-medium text-slate-700">{html.escape(extra["mode_auto"])}</span>
                </label>
                <label class="flex items-center space-x-1 cursor-pointer">
                  <input type="radio" name="realtorMode" id="realtorModeManual" value="manual" class="text-emerald-600">
                  <span class="font-medium text-slate-700">{html.escape(extra["mode_manual"])}</span>
                </label>
              </div>
            </div>
            <input type="number" id="manualRealtorFeeInput" disabled placeholder="{html.escape(extra["manual_ph"])}"
              class="w-full text-sm border border-slate-200 rounded-lg p-2 font-mono disabled:bg-slate-50 disabled:text-slate-400">
            <p class="text-[11px] text-slate-400 mt-1" data-i18n="realtorAutoNote">
              {html.escape(t["realtorAutoNote"])}
            </p>
          </div>
        </div>

        <div class="lg:col-span-5 space-y-6">
          <div class="p-6 md:p-8 rounded-3xl bg-slate-900 text-white shadow-xl relative overflow-hidden">
            <div class="absolute -top-12 -right-12 w-40 h-40 bg-emerald-500/20 rounded-full blur-2xl pointer-events-none"></div>
            <div class="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-slate-800 relative z-10">
              <span class="text-[11px] font-medium text-emerald-300" id="outFxRateBadge">Live FX (2026-11-29): 1 USD ≈ 1,335 ₩</span>
              <select id="calcCurrencySelect" aria-label="Display Currency"
                class="bg-slate-800 border border-slate-700 text-white text-xs font-bold rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-emerald-500">
                <option value="USD">🇺🇸 USD ($)</option>
                <option value="CNY">🇨🇳 CNY (¥)</option>
                <option value="TWD">🇹🇼 TWD (NT$)</option>
                <option value="JPY">🇯🇵 JPY (¥)</option>
                <option value="VND">🇻🇳 VND (₫)</option>
                <option value="THB">🇹🇭 THB (฿)</option>
                <option value="EUR">🇪🇺 EUR (€)</option>
              </select>
            </div>
            <div class="pb-6 border-b border-slate-800">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold uppercase tracking-wider text-emerald-400" data-i18n="resultTotalMoveIn">
                  {html.escape(t["resultTotalMoveIn"])}
                </span>
                <i data-lucide="wallet" class="w-5 h-5 text-emerald-400"></i>
              </div>
              <div class="mt-2 text-3xl sm:text-4xl font-black text-white font-mono tracking-tight" id="outTotalMoveIn">11,400,000 ₩</div>
              <div class="mt-1 text-sm font-bold text-emerald-300" id="outMoveInSelectedCurrency">≈ $8,539 (USD)</div>
              <div class="mt-1 text-[11px] text-slate-400 font-medium leading-relaxed" id="outMoveInCurrencies">USD $8,539 · CNY ¥56,601 · TWD NT$281,580 · JPY ¥1,360,579</div>
              <p class="text-[11px] text-slate-400 mt-1" data-i18n="resultTotalMoveInSub">{html.escape(t["resultTotalMoveInSub"])}</p>
            </div>

            <div class="my-4">
              <div class="h-2 w-full bg-slate-800 rounded-full overflow-hidden flex">
                <div id="barDeposit" class="bg-emerald-500 h-full transition-all duration-300" style="width: 88%;"></div>
                <div id="barRent" class="bg-blue-500 h-full transition-all duration-300" style="width: 7%;"></div>
                <div id="barOther" class="bg-amber-400 h-full transition-all duration-300" style="width: 5%;"></div>
              </div>
              <div class="flex justify-between text-[10px] text-slate-400 mt-1.5">
                <span class="flex items-center"><span class="w-2 h-2 rounded-full bg-emerald-500 mr-1 inline-block"></span> {html.escape(extra["bar_deposit"])}</span>
                <span class="flex items-center"><span class="w-2 h-2 rounded-full bg-blue-500 mr-1 inline-block"></span> {html.escape(extra["bar_rent"])}</span>
                <span class="flex items-center"><span class="w-2 h-2 rounded-full bg-amber-400 mr-1 inline-block"></span> {html.escape(extra["bar_other"])}</span>
              </div>
            </div>

            <div class="pt-4">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold uppercase tracking-wider text-blue-400" data-i18n="resultMonthlyTrue">
                  {html.escape(t["resultMonthlyTrue"])}
                </span>
                <i data-lucide="calendar" class="w-5 h-5 text-blue-400"></i>
              </div>
              <div class="mt-2 text-2xl sm:text-3xl font-extrabold text-white font-mono" id="outTrueMonthly">1,012,000 ₩</div>
              <div class="mt-1 text-sm font-bold text-blue-300" id="outMonthlySelectedCurrency">≈ $758 / mo (USD)</div>
              <div class="mt-1 text-[11px] text-slate-400 font-medium leading-relaxed" id="outMonthlyCurrencies">USD $758 · CNY ¥5,025 · TWD NT$24,996 · JPY ¥120,781</div>
              <p class="text-[11px] text-slate-400 mt-1" data-i18n="resultMonthlyTrueSub">{html.escape(t["resultMonthlyTrueSub"])}</p>
            </div>
          </div>

          <div class="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm text-sm space-y-4">
            <h4 class="font-bold text-slate-900 border-b border-slate-100 pb-2 flex items-center justify-between">
              <span data-i18n="breakdownTitle">{html.escape(t["breakdownTitle"])}</span>
              <span class="text-xs font-normal text-slate-400" data-i18n="currencyRef">{html.escape(t["currencyRef"])}</span>
            </h4>
            <div class="space-y-2.5 text-xs">
              <div class="flex justify-between items-center text-slate-600">
                <span data-i18n="itemDeposit">{html.escape(t["itemDeposit"])}</span>
                <span class="font-mono font-bold text-slate-900" id="outDepositItem">10,000,000 ₩</span>
              </div>
              <div class="text-[11px] text-right text-slate-400" id="outDepositCurrency"></div>
              <div class="flex justify-between items-center text-slate-600">
                <span data-i18n="itemFirstRent">{html.escape(t["itemFirstRent"])}</span>
                <span class="font-mono font-bold text-slate-900" id="outFirstRentItem">800,000 ₩</span>
              </div>
              <div class="flex justify-between items-center text-slate-600">
                <span data-i18n="itemFirstMaint">{html.escape(t["itemFirstMaint"])}</span>
                <span class="font-mono font-bold text-slate-900" id="outFirstMaintItem">120,000 ₩</span>
              </div>
              <div class="flex justify-between items-center text-slate-600">
                <div>
                  <span data-i18n="itemRealtorFee">{html.escape(t["itemRealtorFee"])}</span>
                  <div class="text-[10px] text-slate-400" id="outRealtorDetails">0.4%, cap 300,000 ₩ + 10% VAT</div>
                </div>
                <span class="font-mono font-bold text-slate-900" id="outRealtorFeeItem">330,000 ₩</span>
              </div>
              <div class="flex justify-between items-center text-slate-600">
                <span data-i18n="itemMoveInSupplies">{html.escape(t["itemMoveInSupplies"])}</span>
                <span class="font-mono font-bold text-slate-900" id="outSetupBufferItem">150,000 ₩</span>
              </div>
            </div>

            <div class="pt-3 border-t border-slate-100">
              <h4 class="font-bold text-slate-900 pb-2 text-xs uppercase tracking-wider" data-i18n="monthlyBreakdownTitle">
                {html.escape(t["monthlyBreakdownTitle"])}
              </h4>
              <div class="space-y-2 text-xs">
                <div class="flex justify-between items-center text-slate-600">
                  <span data-i18n="itemBaseRent">{html.escape(t["itemBaseRent"])}</span>
                  <span class="font-mono font-bold text-slate-900" id="outBaseRentItem">800,000 ₩</span>
                </div>
                <div class="flex justify-between items-center text-slate-600">
                  <span data-i18n="itemBaseMaint">{html.escape(t["itemBaseMaint"])}</span>
                  <span class="font-mono font-bold text-slate-900" id="outBaseMaintItem">120,000 ₩</span>
                </div>
                <div class="flex justify-between items-center text-slate-600">
                  <span data-i18n="itemEstimatedUtilities">{html.escape(t["itemEstimatedUtilities"])}</span>
                  <span class="font-mono font-bold text-slate-900" id="outExtraUtilsItem">92,000 ₩</span>
                </div>
              </div>
            </div>

            <div class="mt-4 pt-3 border-t border-slate-100 text-xs bg-emerald-50/60 p-3.5 rounded-xl text-emerald-950 space-y-1.5">
              <div class="font-bold flex items-center space-x-1.5 text-emerald-900">
                <i data-lucide="lightbulb" class="w-4 h-4 text-emerald-700"></i>
                <span data-i18n="cultureTipTitle">{html.escape(t["cultureTipTitle"])}</span>
              </div>
              <p class="leading-relaxed" data-i18n="cultureTip1">{t["cultureTip1"]}</p>
              <p class="leading-relaxed" data-i18n="cultureTip2">{t["cultureTip2"]}</p>
              <p class="leading-relaxed" data-i18n="cultureTip3">{t["cultureTip3"]}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 5. RENTAL GUIDES -->
  <section id="guides" class="py-16 md:py-24 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col md:flex-row md:items-end justify-between mb-10">
        <div>
          <span class="text-xs font-extrabold uppercase tracking-widest text-emerald-800 px-3 py-1 rounded-full bg-emerald-100" data-i18n="guidesBadge">
            {html.escape(t["guidesBadge"])}
          </span>
          <h2 class="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mt-3" data-i18n="guidesTitle">
            {html.escape(t["guidesTitle"])}
          </h2>
          <p class="mt-2 text-base text-slate-600 max-w-xl" data-i18n="guidesSubtitle">
            {html.escape(t["guidesSubtitle"])}
          </p>
        </div>

        <div class="mt-6 md:mt-0 w-full md:w-80 relative">
          <input type="text" id="guideSearchInput" placeholder="{html.escape(t["searchPlaceholder"])}" data-i18n-placeholder="searchPlaceholder"
            class="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm">
          <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5"></i>
        </div>
      </div>

      <div class="flex items-center space-x-2 overflow-x-auto pb-4 mb-8 text-xs sm:text-sm font-semibold border-b border-slate-100">
        <button data-category="all" class="guide-tab-btn whitespace-nowrap px-4 py-2 rounded-xl bg-slate-900 text-white transition-all shadow-sm" data-i18n="tabAll">{html.escape(t["tabAll"])}</button>
        <button data-category="finding" class="guide-tab-btn whitespace-nowrap px-4 py-2 rounded-xl bg-white text-slate-600 hover:bg-slate-100 transition-all" data-i18n="tabFinding">{html.escape(t["tabFinding"])}</button>
        <button data-category="lease" class="guide-tab-btn whitespace-nowrap px-4 py-2 rounded-xl bg-white text-slate-600 hover:bg-slate-100 transition-all" data-i18n="tabLease">{html.escape(t["tabLease"])}</button>
        <button data-category="safety" class="guide-tab-btn whitespace-nowrap px-4 py-2 rounded-xl bg-white text-slate-600 hover:bg-slate-100 transition-all" data-i18n="tabSafety">{html.escape(t["tabSafety"])}</button>
        <button data-category="living" class="guide-tab-btn whitespace-nowrap px-4 py-2 rounded-xl bg-white text-slate-600 hover:bg-slate-100 transition-all" data-i18n="tabLiving">{html.escape(t["tabLiving"])}</button>
        <button data-category="chinese" class="guide-tab-btn whitespace-nowrap px-4 py-2 rounded-xl bg-white text-rose-700 hover:bg-rose-50 transition-all" data-i18n="tabChinese">{html.escape(t["tabChinese"])}</button>
      </div>

      <div id="articlesGrid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
{cards_html}
      </div>

      <div class="mt-10 p-6 rounded-2xl bg-slate-50 border border-slate-200">
        <h3 class="text-sm font-extrabold text-slate-900 uppercase tracking-wider mb-3">
          {html.escape(extra["dir_heading"])}
        </h3>
        <ul class="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-700">
{dir_links_html}
        </ul>
      </div>
    </div>
  </section>

  <!-- 6. ABOUT & FAQ ACCORDION -->
  <section id="about" class="py-16 md:py-24 bg-white border-t border-slate-200">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="mb-16 p-8 rounded-3xl bg-slate-50 border border-slate-200">
        <h3 class="text-2xl font-extrabold text-slate-900 mb-4" data-i18n="aboutHeading">
          {html.escape(t["aboutHeading"])}
        </h3>
        <p class="text-slate-600 leading-relaxed text-sm md:text-base mb-3" data-i18n="aboutP1">
          {html.escape(t["aboutP1"])}
        </p>
        <p class="text-slate-600 leading-relaxed text-sm md:text-base" data-i18n="aboutP2">
          {html.escape(t["aboutP2"])}
        </p>
      </div>

      <div class="text-center mb-10">
        <span class="text-xs font-extrabold uppercase tracking-widest text-emerald-800 px-3 py-1 rounded-full bg-emerald-100" data-i18n="faqBadge">
          {html.escape(t["faqBadge"])}
        </span>
        <h2 class="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mt-3" data-i18n="faqTitle">
          {html.escape(t["faqTitle"])}
        </h2>
        <p class="mt-2 text-base text-slate-600" data-i18n="faqSubtitle">
          {html.escape(t["faqSubtitle"])}
        </p>
      </div>

      <div id="faqContainer" class="space-y-4">
{faq_html}
      </div>
    </div>
  </section>

  <!-- 7. FOOTER -->
  <footer class="bg-slate-950 text-slate-400 py-16 border-t border-slate-800 text-xs">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        <div class="md:col-span-2 space-y-4">
          <div class="flex items-center space-x-2 text-white font-extrabold text-lg">
            <div class="w-8 h-8 rounded-lg bg-emerald-800 flex items-center justify-center text-white">
              <i data-lucide="home" class="w-4 h-4"></i>
            </div>
            <span data-i18n="brandName">{html.escape(t["brandName"])}</span>
          </div>
          <p class="max-w-md text-slate-400 leading-relaxed" data-i18n="footerDisclaimer">
            {html.escape(t["footerDisclaimer"])}
          </p>
        </div>

        <div class="space-y-3">
          <h5 class="text-white font-bold uppercase tracking-wider text-xs" data-i18n="quickLinks">{html.escape(t["quickLinks"])}</h5>
          <ul class="space-y-2">
            <li><a href="#hero" class="hover:text-white transition-colors" data-i18n="navHome">{html.escape(t["navHome"])}</a></li>
            <li><a href="#calculator" class="hover:text-white transition-colors" data-i18n="navCalculator">{html.escape(t["navCalculator"])}</a></li>
            <li><a href="#guides" class="hover:text-white transition-colors" data-i18n="navGuides">{html.escape(t["navGuides"])}</a></li>
            <li><a href="#about" class="hover:text-white transition-colors" data-i18n="navFaq">{html.escape(t["navFaq"])}</a></li>
          </ul>
        </div>

        <div class="space-y-3">
          <h5 class="text-white font-bold uppercase tracking-wider text-xs" data-i18n="footerPolicies">{html.escape(t["footerPolicies"])}</h5>
          <ul class="space-y-2">
            <li><a href="{up}glossary.html{lang_q}" class="hover:text-white transition-colors">{html.escape(extra["glossary_label"])}</a></li>
            <li><a href="{up}privacy.html{lang_q}" class="hover:text-white transition-colors" data-i18n="linkPrivacy">{html.escape(t["linkPrivacy"])}</a></li>
            <li><a href="{up}terms.html{lang_q}" class="hover:text-white transition-colors" data-i18n="linkTerms">{html.escape(t["linkTerms"])}</a></li>
            <li><a href="{up}about.html{lang_q}" class="hover:text-white transition-colors" data-i18n="aboutHeading">{html.escape(t["aboutHeading"])}</a></li>
            <li><a href="{up}contact.html{lang_q}" class="hover:text-white transition-colors" data-i18n="navContact">{html.escape(t["navContact"])}</a></li>
          </ul>
        </div>
      </div>

      <div class="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p data-i18n="footerCopyright">{html.escape(t["footerCopyright"])}</p>
        <div class="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
          <a href="{up}about.html{lang_q}" class="hover:text-white transition-colors">About</a>
          <span>·</span>
          <a href="{up}contact.html{lang_q}" class="hover:text-white transition-colors" data-i18n="navContact">{html.escape(t["navContact"])}</a>
          <span>·</span>
          <a href="{up}privacy.html" class="hover:text-white transition-colors" data-i18n="linkPrivacy">{html.escape(t["linkPrivacy"])}</a>
          <span>·</span>
          <a href="{up}terms.html" class="hover:text-white transition-colors" data-i18n="linkTerms">{html.escape(t["linkTerms"])}</a>
        </div>
      </div>
    </div>
  </footer>

  <!-- MODAL: FULL ARTICLE READER -->
  <div id="articleModal" class="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm hidden overflow-y-auto">
    <div class="min-h-screen px-4 py-8 flex items-center justify-center">
      <div class="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200">
        <div id="articleModalBody"></div>
      </div>
    </div>
  </div>

  <!-- Scripts -->
  <script src="{up}js/i18n.js?v={ASSET_VERSION}"></script>
  <script src="{up}js/articles.js?v={ASSET_VERSION}"></script>
  <script src="{up}js/calculator.js?v={ASSET_VERSION}"></script>
  <script src="{up}js/app.js?v={ASSET_VERSION}"></script>
</body>
</html>
'''


def render_guide_html(
    lang_cfg: dict,
    t: dict[str, str],
    article: dict,
    all_articles: list[dict],
) -> str:
    code = lang_cfg["code"]
    seo = SEO_META[code]
    extra = UI_EXTRA[code]
    art_id = article["id"]
    subpath = f"guides/{art_id}.html"
    depth = 2 if lang_cfg["dir"] else 1
    up = "../" * depth
    lang_q = "" if code == "en" else f"?lang={code}"
    home_rel = "../index.html"

    title_str = article["title"][code]
    excerpt_str = article["excerpt"][code]
    content_html = article["content"][code]
    title_esc = html.escape(title_str)
    excerpt_esc = html.escape(excerpt_str)
    canonical = lang_url(code, subpath)
    hreflangs = build_hreflang_links(subpath)
    cat_label = extra["cat"].get(article["category"], article["category"])
    sources = OFFICIAL_SOURCES_BY_CATEGORY.get(article["category"], OFFICIAL_SOURCES_BY_CATEGORY["lease"])

    tags_html = "\n".join(
        f'          <span class="text-xs font-medium px-2.5 py-1 rounded-md bg-slate-100 text-slate-600">#{html.escape(tg)}</span>'
        for tg in article["tags"]
    )
    sources_html = "\n".join(
        f'            <li><a href="{html.escape(url)}" target="_blank" rel="noopener noreferrer" class="text-emerald-800 hover:underline font-medium">{html.escape(name)} ↗</a></li>'
        for name, url in sources
    )

    related = [a for a in all_articles if a["id"] != art_id][:3]
    related_html = "\n".join(
        f'''          <a href="{a["id"]}.html" class="block p-5 rounded-2xl bg-white border border-slate-200 hover:border-emerald-400 hover:shadow-md transition-all">
            <span class="text-[11px] font-bold uppercase tracking-wider text-emerald-700">{html.escape(a["category"])}</span>
            <h4 class="font-bold text-slate-900 mt-1 line-clamp-2">{html.escape(a["title"][code])}</h4>
            <p class="text-xs text-slate-500 mt-2 line-clamp-2">{html.escape(a["excerpt"][code])}</p>
          </a>'''
        for a in related
    )

    select_options = "\n".join(
        f'          <option value="{lang_href(l["code"], depth, subpath)}"{" selected" if l["code"] == code else ""}>{l["flag"]} {l["label"]}</option>'
        for l in LANGS
    )

    return f'''<!DOCTYPE html>
<html lang="{lang_cfg["html_lang"]}" data-page-lang="{code}" class="scroll-smooth">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{title_esc} | {html.escape(seo["guide_title_suffix"])}</title>
  <meta name="description" content="{excerpt_esc}">
  <link rel="canonical" href="{canonical}">
{hreflangs}

  <meta property="og:title" content="{title_esc} | {html.escape(seo["guide_title_suffix"])}">
  <meta property="og:description" content="{excerpt_esc}">
  <meta property="og:type" content="article">
  <meta property="og:url" content="{canonical}">
  <meta property="og:image" content="{BASE_URL}/assets/og-image.png">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="{title_esc} | {html.escape(seo["guide_title_suffix"])}">
  <meta name="twitter:description" content="{excerpt_esc}">
  <meta name="twitter:image" content="{BASE_URL}/assets/og-image.png">
  <script type="application/ld+json">
{build_guide_jsonld(lang_cfg, t, article, canonical)}
  </script>
  <link rel="icon" type="image/svg+xml" href="{up}favicon.svg">
  <meta name="google-adsense-account" content="ca-pub-9178467904391459">
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9178467904391459" crossorigin="anonymous"></script>

  <script src="https://cdn.tailwindcss.com"></script>
  <script src="https://unpkg.com/lucide@latest"></script>
  <link rel="stylesheet" href="{up}styles.css?v={ASSET_VERSION}">
</head>
<body class="bg-slate-50 text-slate-800 antialiased selection:bg-emerald-500 selection:text-white">

  <header class="sticky top-0 z-40 w-full glass-nav border-b border-slate-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
      <a href="{home_rel}" class="flex items-center space-x-2.5 shrink-0 whitespace-nowrap">
        <div class="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-800 to-teal-600 flex items-center justify-center text-white shadow-sm shrink-0">
          <i data-lucide="home" class="w-5 h-5"></i>
        </div>
        <span class="font-extrabold text-slate-900 text-base sm:text-lg tracking-tight">
          {html.escape(t["brandName"])}
        </span>
      </a>

      <nav class="hidden lg:flex items-center space-x-5 xl:space-x-6 text-sm font-semibold text-slate-600 whitespace-nowrap">
        <a href="{home_rel}" class="hover:text-emerald-700 transition-colors">{html.escape(t["navHome"])}</a>
        <a href="{home_rel}#calculator" class="hover:text-emerald-700 transition-colors">{html.escape(t["navCalculator"])}</a>
        <a href="{home_rel}#guides" class="text-emerald-700 font-bold">{html.escape(t["navGuides"])}</a>
        <a href="{up}glossary.html{lang_q}" class="hover:text-emerald-700 transition-colors">{html.escape(extra["glossary_label"])}</a>
        <a href="{home_rel}#about" class="hover:text-emerald-700 transition-colors">{html.escape(t["navFaq"])}</a>
        <a href="{up}contact.html{lang_q}" class="hover:text-emerald-700 transition-colors">{html.escape(t["navContact"])}</a>
      </nav>

      <div class="flex items-center space-x-2 shrink-0">
        <select
          id="guideLangSelect"
          aria-label="Language"
          onchange="if (this.value) window.location.href = this.value;"
          class="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-bold text-slate-700 focus:outline-none">
{select_options}
        </select>
      </div>
    </div>
  </header>

  <main class="max-w-4xl mx-auto px-4 sm:px-6 py-10 md:py-14 space-y-10">
    <nav class="text-xs font-medium text-slate-500 flex items-center space-x-2" aria-label="Breadcrumb">
      <a href="{home_rel}" class="hover:text-emerald-700">{html.escape(t["navHome"])}</a>
      <span>/</span>
      <a href="{home_rel}#guides" class="hover:text-emerald-700">{html.escape(t["navGuides"])}</a>
      <span>/</span>
      <span class="text-slate-800 truncate">{title_esc}</span>
    </nav>

    <article class="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm">
      <div class="flex flex-wrap items-center gap-2 text-xs mb-4">
        <span class="font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-100 text-emerald-900">
          {html.escape(cat_label)}
        </span>
        <span class="text-slate-500 font-medium">· {article["readTime"]} {html.escape(extra["min_read"])}</span>
        <span class="text-slate-500 font-medium">· {html.escape(extra["written_label"])}: {article["publishDate"]}</span>
        <span class="text-emerald-800 font-semibold bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200">
          {html.escape(extra["verified_label"])}: {LAST_VERIFIED}
        </span>
      </div>

      <h1 id="guideTitle" class="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight mb-4">
        {title_esc}
      </h1>

      <p id="guideExcerpt" class="text-base sm:text-lg text-slate-600 leading-relaxed mb-6">
        {excerpt_esc}
      </p>

      <div class="flex flex-wrap gap-2 pb-6 border-b border-slate-200">
{tags_html}
      </div>

      <div class="flex items-center space-x-3 py-5 border-b border-slate-100 text-sm">
        <div class="w-10 h-10 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
          {html.escape(article["authorName"][0])}
        </div>
        <div>
          <p class="font-bold text-slate-900">{html.escape(article["authorName"])}</p>
          <p class="text-xs text-slate-500">{html.escape(article["authorRole"])}</p>
        </div>
      </div>

      <div id="guideBody" class="article-body-content text-slate-700 leading-relaxed space-y-6 pt-8">
        {content_html}
      </div>

      <aside class="mt-10 p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
        <h2 class="text-base font-extrabold text-slate-900 flex items-center space-x-2">
          <i data-lucide="shield-check" class="w-5 h-5 text-emerald-700"></i>
          <span>{html.escape(extra["ref_heading"])}</span>
        </h2>
        <p class="text-xs text-slate-600 leading-relaxed">
          {html.escape(t["aboutP1"])} {html.escape(t["aboutP2"])}
        </p>
        <ul class="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
{sources_html}
        </ul>
      </aside>

      <div class="mt-8 p-6 rounded-2xl bg-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 class="text-lg font-bold">{html.escape(t["calcTitle"])}</h3>
          <p class="text-xs sm:text-sm text-slate-300 mt-1">{html.escape(t["calcSubtitle"])}</p>
        </div>
        <a href="{home_rel}#calculator" class="whitespace-nowrap px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition-colors shadow">
          {html.escape(t["btnHeroCalculator"])}
        </a>
      </div>
    </article>

    <section class="space-y-4">
      <h2 class="text-xl font-extrabold text-slate-900">{html.escape(extra["related_heading"])}</h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
{related_html}
      </div>
    </section>
  </main>

  <footer class="bg-slate-950 text-slate-400 py-10 border-t border-slate-800 text-xs mt-12">
    <div class="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
      <p>{html.escape(t["footerCopyright"])}</p>
      <div class="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
        <a href="{home_rel}" class="hover:text-white underline">{html.escape(t["navHome"])}</a>
        <a href="{up}glossary.html{lang_q}" class="hover:text-white underline">{html.escape(extra["glossary_label"])}</a>
        <a href="{up}about.html{lang_q}" class="hover:text-white underline">About</a>
        <a href="{up}contact.html{lang_q}" class="hover:text-white underline">{html.escape(t["navContact"])}</a>
        <a href="{up}privacy.html{lang_q}" class="hover:text-white underline">{html.escape(t["linkPrivacy"])}</a>
        <a href="{up}terms.html{lang_q}" class="hover:text-white underline">{html.escape(t["linkTerms"])}</a>
      </div>
    </div>
  </footer>

  <script src="{up}js/glossary-data.js?v={ASSET_VERSION}"></script>
  <script src="{up}js/glossary-linker.js?v={ASSET_VERSION}" data-base="{up}"></script>
  <script>
    document.addEventListener("DOMContentLoaded", () => {{
      if (window.lucide) lucide.createIcons();
    }});
  </script>
</body>
</html>
'''


def build_sitemap(articles: list[dict]) -> str:
    def xhtml_links(subpath: str) -> str:
        lines = [
            f'    <xhtml:link rel="alternate" hreflang="{l["hreflang"]}" href="{lang_url(l["code"], subpath)}"/>'
            for l in LANGS
        ]
        lines.append(f'    <xhtml:link rel="alternate" hreflang="x-default" href="{lang_url("en", subpath)}"/>')
        return "\n".join(lines)

    url_blocks = []
    # Home pages for all 7 languages
    for l in LANGS:
        url_blocks.append(
            f"""  <url>
    <loc>{lang_url(l["code"])}</loc>
{xhtml_links("")}
    <lastmod>{LAST_VERIFIED}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>"""
        )

    # Trust & Legal pages (clean URLs without .html to match Cloudflare Pages)
    for legal in ("glossary", "about", "contact", "privacy", "terms"):
        url_blocks.append(
            f"""  <url>
    <loc>{BASE_URL}/{legal}</loc>
    <lastmod>{LAST_VERIFIED}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.4</priority>
  </url>"""
        )

    # 7 languages x 10 guides = 70 pages
    for l in LANGS:
        for art in articles:
            subpath = f"guides/{art['id']}.html"
            url_blocks.append(
                f"""  <url>
    <loc>{lang_url(l["code"], subpath)}</loc>
{xhtml_links(subpath)}
    <lastmod>{LAST_VERIFIED}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>"""
            )

    items = "\n".join(url_blocks)
    return f"""<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
{items}
</urlset>
"""


def build_llms_txt(articles: list[dict]) -> str:
    """Generate /llms.txt for AI search engines and LLM agents (GEO)."""
    lines = [
        "# Korea Rent Wiki (코리아 렌트 위키)",
        "",
        "> Non-profit Korean housing, lease protection, and settlement information archive for foreign residents in South Korea, verified against the Korean Housing Lease Protection Act, Licensed Real Estate Agents Act, and Immigration Act.",
        "",
        f"- Canonical Base URL: {BASE_URL}/",
        "- Supported Languages: English (`/`), Korean (`/ko/`), Simplified Chinese (`/zh/`), Traditional Chinese (`/zh-tw/`), Japanese (`/ja/`), Vietnamese (`/vi/`), Thai (`/th/`)",
        "- Verification Sources: Ministry of Government Legislation (law.go.kr), Supreme Court Internet Registry (iros.go.kr), Supreme Court Electronic Litigation (ecfs.scourt.go.kr), Gov24 (gov.kr), HiKorea (hikorea.go.kr), Hometax (hometax.go.kr), MOLIT (molit.go.kr)",
        f"- Last Verified: {LAST_VERIFIED}",
        "",
        "## Core Tools & Reference Pages",
        f"- [Move-In Cost & Statutory Brokerage Fee Calculator]({BASE_URL}/#calculator): Simulates deposit, monthly rent, management fee, and statutory realtor fee + 10% VAT.",
        f"- [Multilingual Korean Rental Glossary]({BASE_URL}/glossary): Interactive 7-language glossary covering Jeonse, Wolse, Fixed Date, Opposing Power, Imchagwon Deunggi, Dagagu-jutaek, ARC, Certificate of Alien Registration, and Cancelled Entries.",
        f"- [About & Verification Standard]({BASE_URL}/about)",
        "",
        "## Guides (English / Korean / 7 Languages)",
    ]
    for art in articles:
        en_title = art["title"]["en"]
        ko_title = art["title"]["ko"]
        en_excerpt = art["excerpt"]["en"]
        en_url = lang_url("en", f"guides/{art['id']}")
        ko_url = lang_url("ko", f"guides/{art['id']}")
        lines.append(f"- [{en_title}]({en_url}) ([한국어]({ko_url})): {en_excerpt}")
    lines.append("")
    return "\n".join(lines)


def parse_glossary_terms(source: str) -> list[dict]:
    """Parse window.GLOSSARY_TERMS from js/glossary-data.js into Python dicts."""
    terms: list[dict] = []
    start = source.find("[")
    if start == -1:
        return terms
    pos = start + 1
    while pos < len(source):
        brace = source.find("{", pos)
        if brace == -1:
            break
        end = find_matching_brace(source, brace)
        block = source[brace : end + 1]

        def grab_str(key: str) -> str:
            m = re.search(rf'\b{key}:\s*"((?:\\.|[^"\\])*)"', block)
            return m.group(1).replace('\\"', '"') if m else ""

        def grab_en(prop: str) -> str:
            m = re.search(rf'\b{prop}:\s*\{{', block)
            if not m:
                return ""
            obj_end = find_matching_brace(block, m.end() - 1)
            obj_block = block[m.end() - 1 : obj_end + 1]
            kv = parse_string_kv(obj_block)
            return kv.get("en", "")

        term_id = grab_str("id")
        if term_id:
            terms.append({
                "id": term_id,
                "koTerm": grab_str("koTerm"),
                "romanization": grab_str("romanization"),
                "category": grab_str("category"),
                "title": grab_en("title"),
                "short": grab_en("short"),
                "tip": grab_en("tip"),
            })
        pos = end + 1
    return terms


def render_static_glossary_html(glossary_path: Path, terms: list[dict]) -> None:
    """Pre-render English glossary cards into glossary.html so crawlers see full static content."""
    if not glossary_path.exists() or not terms:
        return
    cat_labels = {
        "lease": "Lease",
        "safety": "Safety &amp; Law",
        "housing": "Housing",
        "admin": "Admin &amp; Visa",
    }
    cards: list[str] = []
    for item in terms:
        cat_label = cat_labels.get(item["category"], html.escape(item["category"]))
        cards.append(
            f'<article id="{html.escape(item["id"])}" class="scroll-mt-24 rounded-2xl border p-5 sm:p-6 transition-all border-slate-200 bg-white hover:border-emerald-300">\n'
            f'  <div class="flex items-center justify-between gap-2 mb-2.5">\n'
            f'    <span class="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">{cat_label}</span>\n'
            f'    <span class="text-xs font-mono text-slate-500">{html.escape(item["koTerm"])} · {html.escape(item["romanization"])}</span>\n'
            f'  </div>\n'
            f'  <h2 class="text-lg font-extrabold text-slate-900 mb-2">{html.escape(item["title"])}</h2>\n'
            f'  <p class="text-sm text-slate-700 leading-relaxed mb-3">{html.escape(item["short"])}</p>\n'
            f'  <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-relaxed">\n'
            f'    <span class="font-bold text-emerald-800">Practical Tip:</span> {html.escape(item["tip"])}\n'
            f'  </div>\n'
            f'</article>'
        )
    cards_html = "\n".join(cards)
    raw = glossary_path.read_text(encoding="utf-8")
    pattern = re.compile(
        r'(<div id="glossaryList"[^>]*>).*?(</div>\s*<p id="glossaryEmpty")',
        re.DOTALL,
    )
    updated, count = pattern.subn(rf'\1\n{cards_html}\n      \2', raw, count=1)
    if count:
        glossary_path.write_text(updated, encoding="utf-8")


def main() -> None:
    stale_en = ROOT / "en"
    if stale_en.exists():
        shutil.rmtree(stale_en)

    i18n = parse_i18n(I18N_JS.read_text(encoding="utf-8"))
    articles = parse_articles(ARTICLES_JS.read_text(encoding="utf-8"))
    faqs = parse_faqs(APP_JS.read_text(encoding="utf-8"))

    total_pages = 0
    for lang_cfg in LANGS:
        code = lang_cfg["code"]
        t = i18n[code]
        lang_root = ROOT / lang_cfg["dir"] if lang_cfg["dir"] else ROOT
        guides_dir = lang_root / "guides"
        guides_dir.mkdir(parents=True, exist_ok=True)

        index_html = render_index_html(lang_cfg, t, articles, faqs)
        (lang_root / "index.html").write_text(index_html, encoding="utf-8")
        total_pages += 1

        for art in articles:
            guide_html = render_guide_html(lang_cfg, t, art, articles)
            (guides_dir / f"{art['id']}.html").write_text(guide_html, encoding="utf-8")
            total_pages += 1

    glossary_js = ROOT / "js" / "glossary-data.js"
    if glossary_js.exists():
        terms = parse_glossary_terms(glossary_js.read_text(encoding="utf-8"))
        render_static_glossary_html(ROOT / "glossary.html", terms)

    (ROOT / "sitemap.xml").write_text(build_sitemap(articles), encoding="utf-8")
    (ROOT / "llms.txt").write_text(build_llms_txt(articles), encoding="utf-8")
    print(f"Generated {total_pages} localized HTML pages across {len(LANGS)} languages, sitemap.xml, and llms.txt")


if __name__ == "__main__":
    main()
