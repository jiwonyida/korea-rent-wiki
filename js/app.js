// Korea Rent Wiki - Main Application Controller
// Supports 7 Languages: English (en), Simplified Chinese (zh), Traditional Chinese (zh-tw), Korean (ko), Japanese (ja), Vietnamese (vi), Thai (th)

const SUPPORTED_LANGS = ["en", "zh", "zh-tw", "ko", "ja", "vi", "th"];

const _initialPageLang = document.documentElement.getAttribute("data-page-lang");

const appState = {
  lang: (_initialPageLang && SUPPORTED_LANGS.includes(_initialPageLang))
    ? _initialPageLang
    : (localStorage.getItem("living_korea_lang") || "en"),
  currentCategory: "all",
  searchQuery: "",
  activeArticle: null,
  activeFaqIndex: null
};

// FAQ Data with rich 4-language answers
const faqData = [
  {
    q: {
      en: "Can I legally sign a rental contract before receiving my Alien Registration Card (ARC)?",
      zh: "还没有拿到外国人登录证（ARC），可以合法签署韩国租房合同吗？",
      ko: "외국인등록증(ARC)이 아직 발급되지 않은 상태에서도 합법적으로 임대차 계약을 체결할 수 있나요?",
      ja: "外国人登録証（ARC）がまだ手元にない状態でも、合法的に賃貸契約を結べますか？",
      "zh-tw": "還沒拿到外國人登錄證（ARC），可以合法簽署韓國租屋合約嗎？",
      vi: "Tôi có thể ký hợp đồng thuê nhà hợp pháp trước khi nhận Thẻ cư trú người nước ngoài (ARC) không?",
      th: "สามารถทำสัญญาเช่าบ้านอย่างถูกกฎหมายก่อนได้รับบัตรคนต่างด้าว (ARC) ได้หรือไม่?"
    },
    a: {
      en: "<strong>Yes, absolutely.</strong> Under the Korean Civil Act and Housing Lease Protection Act, foreign passport holders can legally enter into real estate contracts using their valid Passport Number. Once your physical ARC arrives (typically 3 to 4 weeks after entry), you simply visit the local Community Center to update your registered residence record.",
      zh: "<strong>完全合法且普遍适用。</strong> 依据韩国《民法》与《住宅租赁保护法》，外国人仅凭本人有效护照即可与房东签署正式的不动产租赁合同。合同中的承租人身份识别码将填写你的护照号。待入境 3~4 周后取得实体外国人登录证，再前往管辖居民中心办理居留地变更登记即可。",
      ko: "<strong>네, 100% 합법적이며 실제로 매우 흔한 방식입니다.</strong> 대한민국 민법과 주택임대차보호법에 따라, 외국인은 유효한 여권 원본과 여권 번호만으로 법적 효력을 갖는 정식 임대차 계약을 체결할 수 있습니다. 입국 후 약 3~4주 뒤 실물 외국인등록증을 수령하면 관할 주민센터를 방문하여 체류지 변경 신고를 완료하시면 됩니다.",
      ja: "<strong>はい、完全に合法であり、実際によく行われる手続きです。</strong> 韓国の民法および住宅賃貸借保護法に基づき、外国人は有効なパスポート原本とその番号だけで、法的効力を持つ正規の賃貸借契約を締結できます。入国後3〜4週間ほどで実物の外国人登録証が届いたら、管轄の住民センターで滞在地変更届を行えば完了です。",
      "zh-tw": "<strong>完全合法且非常普遍。</strong> 依據韓國《民法》與《住宅租賃保護法》，外國人僅憑本人有效護照即可與房東簽署正式的不動產租賃合約，合約中的承租人證件號碼可先填寫護照號碼。待入境 3~4 週取得實體外國人登錄證（ARC）後，再前往管轄居民中心辦理滯留地變更申報即可。",
      vi: "<strong>Có, hoàn toàn hợp pháp.</strong> Theo Bộ luật Dân sự và Luật Bảo vệ Thuê nhà Hàn Quốc, người nước ngoài có thể ký hợp đồng thuê nhà chính thức bằng số hộ chiếu còn hiệu lực. Sau khi nhận thẻ cư trú ARC (thường sau 3–4 tuần nhập cảnh), bạn chỉ cần đến trung tâm dân cư địa phương để cập nhật đăng ký nơi cư trú.",
      th: "<strong>ได้ ถูกกฎหมาย 100% ครับ</strong> ภายใต้กฎหมายแพ่งและกฎหมายคุ้มครองการเช่าบ้านของเกาหลีใต้ ชาวต่างชาติสามารถทำสัญญาเช่าอย่างถูกต้องตามกฎหมายโดยใช้หนังสือเดินทาง (Passport) ที่ยังไม่หมดอายุได้ เมื่อได้รับบัตร ARC จริงหลังเข้าประเทศประมาณ 3–4 สัปดาห์ จึงไปแจ้งเปลี่ยนที่อยู่ที่สำนักงานเขต (주민센터)"
    }
  },
  {
    q: {
      en: "What is the key difference between Jeonse (전세) and Wolse (월세)? Which is better for foreigners?",
      zh: "全租（Jeonse）与月租（Wolse）的核心区别是什么？外国人更推荐哪种？",
      ko: "전세와 월세의 결정적인 차이점은 무엇이며, 외국인에게는 어떤 방식이 더 안전한가요?",
      ja: "チョンセ（伝税）とウォルセ（月税）の決定的な違いは何ですか？外国人にはどちらが安全ですか？",
      "zh-tw": "全租（Jeonse）與月租（Wolse）的核心差別是什麼？外國人較推薦哪一種？",
      vi: "Sự khác biệt chính giữa Jeonse (전세) và Wolse (월세) là gì? Hình thức nào an toàn hơn cho người nước ngoài?",
      th: "Jeonse (전세) กับ Wolse (월세) ต่างกันอย่างไร และแบบไหนเหมาะกับชาวต่างชาติมากกว่า?"
    },
    a: {
      en: "<strong>Wolse (월세)</strong> is monthly rent with a moderate key money deposit (typically 5M~20M KRW). You pay rent each month, and the deposit is returned when moving out. <br><br><strong>Jeonse (전세)</strong> requires a massive lump-sum deposit (50%~80% of property market value, often 150M~300M+ KRW) with 0 KRW monthly rent. For international students and non-permanent foreign workers, <strong>Wolse is strongly recommended</strong> because Jeonse exposes tenants to severe fraud and liquidity risk (깡통전세).",
      zh: "<strong>月租（Wolse）</strong>为支付基准押金（通常 500万~2000万韩元）并按月交纳租金，退租时全额退回押金。<br><br><strong>全租（Jeonse）</strong>则需一次性给房东支付房屋市值的 50%~80%（常在 1.5亿~3亿韩元以上），租期内月租为 0。<strong>强烈建议留学生和中短期外籍工作者选择月租！</strong>全租若遭遇房东破产或债务爆雷，维权极其耗时漫长。",
      ko: "<strong>월세(보증부 월세)</strong>는 통상 500만~2,000만 원 선의 보증금을 맡기고 매월 고정 월세를 내는 방식으로, 계약 종료 시 보증금을 전액 돌려받습니다.<br><br><strong>전세</strong>는 집값의 50~80%에 달하는 목돈(1억~3억 이상)을 집주인에게 예치하고 월세를 내지 않는 제도입니다. <strong>외국인 유학생과 일반 직장인에게는 월세를 강력히 추천합니다.</strong> 전세는 집주인의 과다 부채나 주택 시세 하락으로 보증금을 돌려받지 못하는 '깡통전세' 위험이 크기 때문입니다.",
      ja: "<strong>ウォルセ（月税）</strong>は通常500万〜2,000万ウォンの保証金を預け、毎月決まった家賃を支払う方式で、退去時に保証金が全額返還されます。<br><br><strong>チョンセ（伝税）</strong>は住宅価格の50〜80%に相当するまとまった大金（1億〜3億ウォン以上）を預けることで月々の家賃がゼロになる制度です。<strong>外国人留学生や一般的な駐在員・社会人には「ウォルセ」を強くおすすめします。</strong>チョンセは家主の債務超過などによる返還拒否（カンチョンセ詐欺）のリスクがあるためです。",
      "zh-tw": "<strong>月租（Wolse）</strong>是支付適中押金（通常 500萬~2,000萬韓元）並按月繳租，退租時全額退還押金。<br><br><strong>全租（Jeonse）</strong>則需一次交付房屋市價 50%~80% 的高額押金（常達 1.5億~3億韓元以上）換取免月租。<strong>強烈建議留學生與外籍上班族選擇月租（Wolse）</strong>，以免承受房東債務違約或「空罐全租」押金無法收回的風險。",
      vi: "<strong>Wolse (월세)</strong> là thuê trả theo tháng kèm tiền cọc vừa phải (thường 5–20 triệu KRW), và tiền cọc được hoàn lại khi hết hạn hợp đồng.<br><br><strong>Jeonse (전세)</strong> yêu cầu đặt cọc một khoản tiền rất lớn (50%–80% giá trị nhà, thường 150–300+ triệu KRW) để không phải trả tiền thuê hàng tháng. Với du học sinh và người lao động nước ngoài, <strong>Wolse được khuyến nghị mạnh mẽ</strong> để tránh rủi ro lừa đảo 'jeonse rỗng' (깡통전세).",
      th: "<strong>Wolse (월세)</strong> คือการเช่าจ่ายรายเดือนพร้อมวางเงินมัดจำปานกลาง (ปกติ 5–20 ล้านวอน) และได้เงินมัดจำคืนเมื่อย้ายออก<br><br><strong>Jeonse (전세)</strong> คือการวางเงินก้อนใหญ่มาก (50%–80% ของราคาบ้าน มักสูงถึง 150–300+ ล้านวอน) โดยไม่ต้องจ่ายค่าเช่ารายเดือน สำหรับนักศึกษาและชาวต่างชาติ <strong>แนะนำให้เลือก Wolse</strong> เพื่อหลีกเลี่ยงความเสี่ยงจากกลโกง Kkangtong Jeonse (깡통전세)"
    }
  },
  {
    q: {
      en: "What is 'Fixed Date' (확정일자) and why must I get it on the day of move-in?",
      zh: "什么是‘确定日字（확정일자）’？为什么入住当天必须去办理？",
      ko: "확정일자(確定日字)란 무엇이며, 왜 입주 당일 주민센터에서 반드시 받아야 하나요?",
      ja: "「確定日付（ファクチョンイルチャ）」とは何ですか？なぜ入居当日に住民センターへ行く必要があるのですか？",
      "zh-tw": "什麼是「確定日期（확정일자）」？為什麼入住當天一定要去辦理？",
      vi: "'Ngày Xác Định' (확정일자) là gì và tại sao phải làm ngay trong ngày chuyển vào?",
      th: "'วันที่แน่นอน' (확정일자) คืออะไร และทำไมต้องไปขอในวันที่ย้ายเข้า?"
    },
    a: {
      en: "The Fixed Date (확정일자) is an official government stamp placed on your lease contract at the local Community Center (주민센터). Together with taking physical possession of the room, it establishes your legal <strong>Preferential Payment Right (우선변제권)</strong>. If the landlord defaults and the building is auctioned, your deposit legally takes precedence over future debts.",
      zh: "‘确定日字（확정일자）’是由韩国社区居民中心（주민센터）在你的租赁合同原件上加盖的官方生效防伪印章。与实际搬入同日完成，它将赋予你法定的<strong>‘优先受偿权（우선변제권）’</strong>。未来即使房东遭遇经济纠纷导致房产被法院强制拍卖，你的押金清偿顺序也将优先于后续设立的银行抵押权！",
      ko: "확정일자는 관할 주민센터나 법원 등기소에서 임대차계약서 원본에 당일의 날짜가 찍힌 공식 공증 도장을 받는 절차입니다. 실제 주택의 인도(열쇠 수령)와 함께 확정일자를 받으면 법적인 <strong>'우선변제권(優先辨濟權)'</strong>을 획득하게 됩니다. 만약 거주 중인 건물이 집주인의 채무로 인해 경매로 넘어가더라도, 후순위 채권자보다 나의 소중한 보증금을 법적으로 먼저 배당받을 수 있는 가장 중요한 안전장치입니다.",
      ja: "確定日付とは、管轄の住民センター（役場）で賃貸借契約書の原本に公式の日付印を押してもらう公証手続きです。実際の部屋の引き渡し（鍵の受取）と同時にこの印を受けることで、法律上の<strong>「優先弁済権」</strong>が付与されます。万が一住んでいる建物が家主の借金で競売にかけられた場合でも、後から設定された金融機関の抵当権より優先して保証金を返還してもらえる最も重要な防御策です。",
      "zh-tw": "「確定日期（확정일자）」是由管轄居民中心（주민센터）在您的租賃合約正本上加蓋的官方日期公證印章。搭配實際入住與地址登記，您將依法取得<strong>「優先受償權（우선변제권）」</strong>；萬一房屋日後遭法院拍賣，您的押金受償順位將優先於之後設定的銀行抵押權。",
      vi: "Ngày Xác Định (확정일자) là con dấu ngày chính thức do Trung tâm Dân cư (주민센터) đóng lên bản gốc hợp đồng thuê. Kết hợp với việc nhận nhà thực tế và đăng ký cư trú, nó tạo lập <strong>Quyền ưu tiên hoàn trả (우선변제권)</strong> nếu chủ nhà vỡ nợ và tài sản bị đấu giá.",
      th: "วันที่แน่นอน (확정일자) คือตราประทับวันที่อย่างเป็นทางการจากสำนักงานเขต (주민센터) บนสัญญาเช่าฉบับจริง เมื่อทำควบคู่กับการย้ายเข้าอยู่จริงและแจ้งย้ายที่อยู่ จะทำให้คุณได้รับ <strong>สิทธิได้รับเงินคืนก่อนเจ้าหนี้รายหลัง (우선변제권)</strong> หากบ้านถูกนำออกขายทอดตลาด"
    }
  },
  {
    q: {
      en: "What items are typically covered by the monthly maintenance fee (관리비)?",
      zh: "每月的物业管理费（관리비）通常包含哪些项目？",
      ko: "매달 청구되는 관리비(Maintenance Fee)에는 구체적으로 어떤 항목들이 포함되나요?",
      ja: "毎月請求される「管理費」には具体的にどのような項目が含まれますか？",
      "zh-tw": "每月的管理費（관리비）通常包含哪些項目？",
      vi: "Phí quản lý hàng tháng (관리비) thường bao gồm những khoản nào?",
      th: "ค่าส่วนกลางรายเดือน (관리비) มักครอบคลุมรายการใดบ้าง?"
    },
    a: {
      en: "In traditional student <strong>One-Rooms</strong>, the maintenance fee (30,000~60,000 KRW) usually covers building cleaning, hallway lighting, water, and building internet/Wi-Fi. In <strong>Officetels</strong>, the fee (100,000~200,000 KRW) covers 24/7 security and elevator maintenance, while water, electricity, and city heating gas are billed separately based on your personal meter.",
      zh: "在大学城周边的 <strong>One-room 单间</strong>，管理费（通常 3万~6万韩元）大多已包含公区保洁、水费及楼栋公用宽带 Wi-Fi；而在现代化 <strong>Officetel</strong>，基础管理费（10万~20万韩元）通常仅涵盖保安巡视、电梯维保和公摊电费，个人的水费、电费和地暖燃气费每月按独立水电气表另行缴费。",
      ko: "일반 대학가 <strong>원룸</strong>의 경우, 관리비(약 3만~6만 원)에 복도 청소, 건물 수도세, 건물 공동 인터넷/Wi-Fi가 포함된 경우가 많습니다. 반면 <strong>오피스텔</strong>은 관리비(10만~20만 원 이상)에 24시간 경비 인건비와 엘리베이터 유지비, 공용 전기가 주로 포함되며, 개별 세대의 수도세, 전기세, 난방 도시가스는 사용량 계량기에 따라 매달 별도로 고지됩니다.",
      ja: "一般的な学生向け<strong>ワンルーム</strong>の場合、管理費（月3万〜6万ウォン程度）に共用部の清掃、水道代、インターネット/Wi-Fi代が含まれているケースが多いです。一方、<strong>オフィステル</strong>の管理費（月10万〜20万ウォン以上）は24時間警備員の人件費やエレベーター保守費が主であり、各部屋の水道代・電気代・オンドル用都市ガス代は毎月のメーター検針に応じて別途実費請求されます。",
      "zh-tw": "在大學周邊的 <strong>One-Room 套房</strong>，管理費（約 3萬~6萬韓元）通常已包含公共清潔、水費及大樓網路 Wi-Fi；而在現代 <strong>Officetel</strong>，管理費（10萬~20萬韓元以上）主要涵蓋 24 小時保全與電梯維護，個人水費、電費與地暖瓦斯則依獨立電水錶每月另計。",
      vi: "Với phòng <strong>One-Room</strong> sinh viên, phí quản lý (30.000~60.000 KRW) thường bao gồm vệ sinh chung, tiền nước và Wi-Fi tòa nhà. Còn ở <strong>Officetel</strong>, phí quản lý (100.000~200.000 KRW) trả cho bảo vệ 24/7 và thang máy, còn điện, nước và gas sưởi sẽ tính riêng theo đồng hồ.",
      th: "สำหรับ <strong>One-Room</strong> นักศึกษา ค่าส่วนกลาง (30,000~60,000 วอน) มักรวมค่าทำความสะอาด ค่าน้ำ และ Wi-Fi ของตึกแล้ว ส่วน <strong>Officetel</strong> (100,000~200,000 วอน) จะครอบคลุมค่ารปภ. 24 ชม. และค่าลิฟต์ โดยค่าน้ำ ค่าไฟ และแก๊สจะคิดแยกตามมิเตอร์"
    }
  },
  {
    q: {
      en: "How do I protect myself from 'Can-Jeonse' (깡통전세) and deposit fraud?",
      zh: "如何防范‘空罐全租’（깡통전세）与押金无法退还的诈骗风险？",
      ko: "깡통전세 사기나 보증금 미반환 사고를 예방하려면 어떤 점을 가장 먼저 확인해야 하나요?",
      ja: "「カンチョンセ（空き缶伝税）詐欺」や保証金未返還トラブルを防ぐには何を一番に確認すべきですか？",
      "zh-tw": "如何防範「空罐全租（깡통전세）」與押金無法退還的詐騙風險？",
      vi: "Làm sao để tự bảo vệ khỏi lừa đảo 'Can-Jeonse' (깡통전세) và mất tiền cọc?",
      th: "จะป้องกันตัวเองจากกลโกง Kkangtong Jeonse (깡통전세) และการโกงเงินมัดจำได้อย่างไร?"
    },
    a: {
      en: "1) Always pull a certified Real Estate Register (등기부등본) on the morning of contract signing. <br>2) Ensure the bank account owner receiving the deposit matches the registered owner in section Gap-gu (갑구) 100%. <br>3) Never accept private unauthorized subleasing (전대차). <br>4) Get your Fixed Date on day 1.",
      zh: "1) 签约与入住当天，必须要求中介当场重新打印最新的《不动产登记簿（등기부등본）》；<br>2) 仔细核实甲区（갑구）产权人姓名与你转账收款的银行账户名 100% 一致；<br>3) 坚决不参与任何未经大房东书面签字的二手转租（전대차）；<br>4) 入住当天立即前往居民中心加盖确定日字。",
      ko: "1) 계약서 작성 당일 및 잔금 입금 직전, 공인중개사에게 당일 열람된 최신 <strong>등기부등본</strong> 출력을 요구하세요.<br>2) 등기부등본 갑구의 소유자 명의와 보증금을 이체하는 은행 통장 예금주가 100% 일치해야 합니다.<br>3) 등기부 을구의 근저당권 채권최고액과 건물 전체 세입자 보증금 합이 시세의 70%를 넘지 않아야 합니다.<br>4) 집주인 동의 없는 개인 간 무단 전대차(지인 양도)를 피하고 입주 당일 확정일자를 받으세요.",
      ja: "1) 契約日および残金振込当日の朝に発行された最新の<strong>登記簿謄本（등기부등본）</strong>の提示を不動産屋に求めましょう。<br>2) 登記簿謄本の甲区（所有者）の名前と、保証金を振り込む受取人口座名義が100%一致しているか照合します。<br>3) 乙区の抵当権融資額＋全入居者の保証金総額が物件価格の70%を超える物件は避けましょう。<br>4) 個人間の無断転貸（サブリース）は避け、入居初日に必ず確定日付を取得してください。",
      "zh-tw": "1) 簽約與匯尾款當天，務必請房仲當場印出當日最新《不動產登記簿謄本（등기부등본）》；<br>2) 核對甲區（갑구）登記所有權人姓名與收款銀行帳戶戶名 100% 一致；<br>3) 乙區（을구）抵押設定總額加全棟租客押金合計勿超過市價 70%；<br>4) 切勿私下接受未經屋主書面同意的二房東轉租，並於入住首日辦理確定日期。",
      vi: "1) Luôn kiểm tra Sổ đăng ký bất động sản (등기부등본) cấp mới ngay trong sáng ngày ký hợp đồng và ngày chuyển tiền.<br>2) Tên chủ tài khoản nhận cọc phải khớp 100% với tên chủ sở hữu ở mục Gap-gu (갑구).<br>3) Không ký hợp đồng sang nhượng (전대차) thiếu sự đồng ý bằng văn bản của chủ nhà.<br>4) Xin dấu Ngày Xác Định (확정일자) ngay ngày đầu tiên.",
      th: "1) ขอตรวจเอกสารทะเบียนอสังหาริมทรัพย์ (등기부등본) ฉบับอัปเดตในเช้าวันทำสัญญาและวันโอนเงิน<br>2) ตรวจสอบว่าชื่อเจ้าของบัญชีธนาคารผู้รับเงินมัดจำตรงกับชื่อเจ้าของกรรมสิทธิ์ในส่วน Gap-gu (갑구) 100%<br>3) หลีกเลี่ยงการเช่าช่วงที่ไม่มีหนังสือยินยอมจากเจ้าของบ้านตัวจริง<br>4) ขอตราวันที่แน่นอน (확정일자) ทันทีในวันแรก"
    }
  },
  {
    q: {
      en: "How much is the standard real estate agent commission in Korea?",
      zh: "在韩国租房，正规房产中介费（복비）的法定收费标准是多少？",
      ko: "한국에서 부동산 공인중개사에게 지불해야 하는 법정 중개수수료(복비) 기준은 어떻게 되나요?",
      ja: "韓国で正規の不動産仲介業者（不動産屋）に支払う法定仲介手数料の基準はいくらですか？",
      "zh-tw": "在韓國租屋，合法房仲手續費（복비）的法定收費標準是多少？",
      vi: "Phí môi giới bất động sản tiêu chuẩn theo luật ở Hàn Quốc là bao nhiêu?",
      th: "ค่านายหน้าอสังหาริมทรัพย์ตามกฎหมายในเกาหลีใต้คิดอัตราเท่าไร?"
    },
    a: {
      en: "Brokerage commission in Korea is strictly capped by the Ministry of Land, Infrastructure and Transport. For rentals under 50M KRW in converted value [Deposit + (Rent × 70 or 100)], the maximum cap is 200,000 KRW. For 50M to 100M KRW, the cap is 300,000 KRW. Use our built-in calculator above to see your exact statutory rate!",
      zh: "韩国不动产中介费受国土交通部严格限额管控。住宅租赁按‘换算交易基数’核算：折算额在 5000 万韩元以下最高封顶 20 万韩元；5000万~1亿韩元最高封顶 30 万韩元。你可以直接使用本站上方的费用计算器查看你所租房屋的法定中介费上限！",
      ko: "한국의 주택 임대차 중개보수는 국토교통부 법정 요율 상한이 법적으로 정해져 있습니다. 월세 환산금액[보증금 + (월세 × 100 또는 70)] 기준 5,000만 원 미만은 최대 20만 원, 5,000만~1억 원 미만은 최대 30만 원으로 상한선이 정해져 있습니다. 본 사이트 상단의 계산기를 통해 내 조건의 정확한 법정 중개수수료를 즉시 계산해 볼 수 있습니다.",
      ja: "韓国の住宅賃貸の仲介手数料は、国土交通省の法令により上限が厳格に定められています。家賃の換算取引額［保証金 ＋（家賃 × 100または70）］が5,000万ウォン未満なら上限20万ウォン、5,000万〜1億ウォン未満なら上限30万ウォンと決まっています。当サイト上部の計算機で瞬時に法定手数料をシミュレーションできます。",
      "zh-tw": "韓國住宅租賃仲介費受國土交通部法定上限規範。依換算交易金額［押金 ＋（月租 × 100 或 70）］計算，未滿 5,000 萬韓元上限為 20 萬韓元，5,000 萬~1 億韓元未滿上限為 30 萬韓元。您可直接使用本頁上方的計算機立即試算！",
      vi: "Phí môi giới tại Hàn Quốc bị giới hạn chặt bởi Bộ Đất đai & Giao thông. Với giá trị quy đổi [Tiền cọc + (Tiền thuê × 70 hoặc 100)] dưới 50 triệu KRW, mức trần là 200.000 KRW; từ 50 đến dưới 100 triệu KRW, mức trần là 300.000 KRW. Hãy dùng máy tính phía trên để xem mức chính xác!",
      th: "ค่านายหน้าในเกาหลีใต้ถูกจำกัดเพดานตามกฎหมายกระทรวงที่ดิน โดยคำนวณจากมูลค่าแปลง [เงินมัดจำ + (ค่าเช่า × 70 หรือ 100)] หากต่ำกว่า 50 ล้านวอน เพดานสูงสุด 200,000 วอน และ 50–100 ล้านวอน เพดานสูงสุด 300,000 วอน สามารถคำนวณได้ทันทีในเครื่องมือด้านบน"
    }
  },
  {
    q: {
      en: "Can I negotiate the deposit or monthly rent with the landlord?",
      zh: "可以和韩国房东协商调整押金金额或砍房租吗？",
      ko: "집주인과 보증금을 올리고 월세를 깎거나, 월세 가격 자체를 협상하는 것이 가능한가요?",
      ja: "家主と保証金の金額を増やして家賃を下げたり、家賃の値下げ交渉をすることは可能ですか？",
      "zh-tw": "可以和韓國房東協商提高押金以降低月租，或直接議價嗎？",
      vi: "Tôi có thể thương lượng tăng tiền cọc để giảm tiền thuê tháng với chủ nhà không?",
      th: "สามารถต่อรองเพิ่มเงินมัดจำเพื่อลดค่าเช่ารายเดือนกับเจ้าของบ้านได้ไหม?"
    },
    a: {
      en: "<strong>Yes!</strong> In Korea, the conversion convention (전월세 전환율) allows you to negotiate: offering an extra 10,000,000 KRW in deposit typically discounts monthly rent by 40,000 to 50,000 KRW/month. If moving in immediately or signing a 2-year lease, landlords are often willing to lower rent by 20,000~50,000 KRW.",
      zh: "<strong>完全可以！</strong> 韩国存在‘全月税换算率’惯例：如果你能多提供 1000 万韩元押金，通常可以换取每月房租减免 4万~5万韩元。此外，如果能够迅速入住或同意签订 2 年长约，房东通常也愿意在月租上让步 2万~5万韩元。",
      ko: "<strong>네, 충분히 가능합니다.</strong> 한국에는 '전월세 전환율'이라는 문화적 관례가 있어, 보증금을 1,000만 원 올리면 매월 내는 월세를 약 4만~5만 원 할인해 주는 협상이 널리 통용됩니다. 또한 공실 기간을 줄여 바로 입주할 수 있거나 2년 장기 계약을 제안하면 월세 2만~5만 원 할인을 수락하는 임대인이 많습니다.",
      ja: "<strong>はい、十分に可能です。</strong> 韓国には「チョンウォルセ転換率」という慣習があり、保証金を1,000万ウォン上乗せして預けることで、毎月の家賃を約4万〜5万ウォン値引きしてもらう交渉が広く行われています。また即時入居や2年契約を条件に家賃自体の値下げに応じてくれる家主も少なくありません。",
      "zh-tw": "<strong>完全可以！</strong> 韓國普遍存在「全月租換算率（전월세 전환율）」慣例：每多支付 1,000 萬韓元押金，通常可議價減免每月房租約 4萬~5萬韓元；若能立即入住或簽訂 2 年長約，房東也常願意再折讓月租 2萬~5萬韓元。",
      vi: "<strong>Hoàn toàn có thể!</strong> Theo thông lệ quy đổi tại Hàn Quốc (전월세 전환율), đặt cọc thêm 10 triệu KRW thường giúp giảm 40.000~50.000 KRW tiền thuê mỗi tháng. Nếu chuyển vào sớm hoặc ký hợp đồng 2 năm, chủ nhà cũng thường đồng ý giảm nhẹ tiền thuê.",
      th: "<strong>ได้แน่นอน!</strong> ตามธรรมเนียมอัตราแปลงในเกาหลี (전월세 전환율) การเพิ่มเงินมัดจำ 10 ล้านวอนมักช่วยลดค่าเช่ารายเดือนได้ประมาณ 40,000–50,000 วอน หรือหากย้ายเข้าเร็ว/ทำสัญญา 2 ปี เจ้าของบ้านมักยินดีลดค่าเช่าให้ 20,000–50,000 วอน"
    }
  },
  {
    q: {
      en: "What should I do if the landlord delays or refuses to return my deposit upon moving out?",
      zh: "租约到期准备退房时，若房东故意拖延或找借口扣除押金该如何维权？",
      ko: "계약 만기가 다 되었는데 집주인이 다음 세입자가 안 들어왔다며 보증금 반환을 미루면 어떻게 대처해야 하나요?",
      ja: "契約満了で退去する際、家主が「次の入居者が決まらない」などの理由で保証金の返還を引き延ばしたらどう対処すべきですか？",
      "zh-tw": "合約到期準備退租時，若房東拖延退還押金該如何維護權益？",
      vi: "Tôi nên làm gì nếu chủ nhà trì hoãn hoặc từ chối trả tiền cọc khi hết hợp đồng?",
      th: "ควรทำอย่างไรหากเจ้าของบ้านยืดเวลาหรือไม่ยอมคืนเงินมัดจำเมื่อครบสัญญา?"
    },
    a: {
      en: "1) Give written notice at least 2 months prior to lease expiration via KakaoTalk or registered mail. <br>2) If the landlord delays returning the deposit, file an <strong>Imcha-gwon Deung-gi Myeong-ryeong (임차권등기명령 - Leasehold Registration Order)</strong> before moving out. This places a public freeze on the property's title, compelling the landlord to pay interest.",
      zh: "1) 务必在租约期满前至少 2 个月通过 KakaoTalk、短信等可留存凭证的方式书面通知房东到期不续约；<br>2) 若退租时房东拖延付款，千万不要直接迁出户籍！应立即向管辖法院申请<strong>‘租聘权登记命令（임차권등기명령）’</strong>，该登记将被公开记录在房屋登记簿上使其无法出租出售，并依法向房东主张延迟利息。",
      ko: "1) 만기일 최소 2개월 전, 카카오톡이나 문자메시지, 내용증명 등으로 반드시 계약 만료 및 퇴거 의사를 서면 통지해 증거를 남겨야 합니다.<br>2) 만기일이 지났음에도 보증금을 돌려주지 않을 경우 절대로 짐을 다 빼거나 주소를 다른 곳으로 전출하지 마세요. 관할 법원에 <strong>'임차권등기명령(賃借權登記命令)'</strong>을 신청해야 대항력과 우선변제권을 유지하면서 지연이자(집을 비워준 날부터 민법상 연 5%, 소송 제기 후 소장 송달 다음 날부터 연 12%)를 청구할 수 있습니다.",
      ja: "1) 契約満了の少なくとも2ヶ月前までに、カカオトークやSMS、内容証明など証拠が残る形で契約解除と退去の意思を書面通知します。<br>2) 満了日になっても返還されない場合、絶対に住民票を抜いて引っ越してはいけません。管轄裁判所に<strong>「賃借権登記命令（임차권등기명령）」</strong>を申し立てることで、別の場所に転入した後も優先弁済権を維持し、遅延損害金を請求することができます。",
      "zh-tw": "1) 務必於合約到期前至少 2 個月，透過 KakaoTalk、簡訊或存證信函書面通知房東不再續約；<br>2) 若期滿後房東仍未返還押金，切勿直接遷出戶籍！應先向管轄法院聲請<strong>「租賃權登記命令（임차권등기명령）」</strong>，保留對抗力與優先受償權並依法請求遲延利息。",
      vi: "1) Thông báo bằng văn bản (KakaoTalk, SMS hoặc thư bảo đảm) ít nhất 2 tháng trước khi hết hạn hợp đồng.<br>2) Nếu chủ nhà chậm trả cọc, tuyệt đối không chuyển đăng ký cư trú đi nơi khác trước khi nộp đơn xin <strong>Lệnh đăng ký quyền thuê (임차권등기명령)</strong> tại tòa án địa phương để bảo vệ quyền ưu tiên đòi cọc và lãi chậm trả.",
      th: "1) แจ้งความประสงค์ไม่ต่อสัญญาเป็นลายลักษณ์อักษร (ทาง KakaoTalk, SMS หรือจดหมายลงทะเบียน) ล่วงหน้าอย่างน้อย 2 เดือนก่อนหมดสัญญา<br>2) หากเจ้าของบ้านยังไม่คืนเงินมัดจำ ห้ามย้ายทะเบียนที่อยู่ออกก่อนยื่นขอ <strong>คำสั่งจดทะเบียนสิทธิการเช่า (임차권등기명령)</strong> ต่อศาล เพื่อรักษาสิทธิได้รับเงินคืนและเรียกดอกเบี้ยล่าช้า"
    }
  }
];

// Initialize on DOM Ready
document.addEventListener("DOMContentLoaded", () => {
  initLanguage();
  initCalculator();
  initArticleFilters();
  initArticlesGrid();
  initFaqAccordion();
  initMobileMenu();
  lucide.createIcons();
});

// Switch language among supported languages (navigates to language URL on Case B pages)
function getLanguageTargetUrl(lang) {
  const depth = Number(document.documentElement.getAttribute("data-base-depth") || "0");
  const up = "../".repeat(depth);
  if (window.location.protocol === "file:") {
    return lang === "en" ? `${up}index.html` : `${up}${lang}/index.html`;
  }
  return lang === "en" ? `${up || "./"}` : `${up}${lang}/`;
}

function setLanguage(lang) {
  if (!SUPPORTED_LANGS.includes(lang)) lang = "ko";
  localStorage.setItem("living_korea_lang", lang);
  const pageLang = document.documentElement.getAttribute("data-page-lang");
  if (pageLang && lang !== pageLang) {
    window.location.href = getLanguageTargetUrl(lang);
    return;
  }
  appState.lang = lang;
  updateStaticTexts();
  updateCalculatorUI();
  initArticlesGrid();
  initFaqAccordion();
  if (appState.activeArticle) {
    renderArticleModal(appState.activeArticle);
  }
  lucide.createIcons();
}

const LANG_CONFIG = {
  ko: { label: "한국어", flag: "🇰🇷" },
  en: { label: "English", flag: "🇺🇸" },
  zh: { label: "简体中文", flag: "🇨🇳" },
  "zh-tw": { label: "繁體中文", flag: "🇹🇼" },
  ja: { label: "日本語", flag: "🇯🇵" },
  vi: { label: "Tiếng Việt", flag: "🇻🇳" },
  th: { label: "ภาษาไทย", flag: "🇹🇭" }
};

function initLanguage() {
  const currentLang = appState.lang;
  updateLanguageDropdownLabels(currentLang);

  // Desktop dropdown listener (allow native <a href> navigation across Case B directories)
  document.querySelectorAll(".lang-select-option").forEach(item => {
    item.addEventListener("click", (e) => {
      const targetLang = item.getAttribute("data-lang");
      localStorage.setItem("living_korea_lang", targetLang);
      const href = item.getAttribute("href");
      if (!href || href === "#") {
        e.preventDefault();
        setLanguage(targetLang);
        updateLanguageDropdownLabels(targetLang);
      }
      closeLanguageDropdown();
    });
  });

  // Toggle button click to open/close popover dropdown
  const langDropdownBtn = document.getElementById("langDropdownBtn");
  const langDropdownMenu = document.getElementById("langDropdownMenu");
  if (langDropdownBtn && langDropdownMenu) {
    langDropdownBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      langDropdownMenu.classList.toggle("hidden");
    });
    document.addEventListener("click", () => {
      closeLanguageDropdown();
    });
  }

  // Mobile language select
  const mobileLangSelect = document.getElementById("mobileLangSelect");
  if (mobileLangSelect) {
    mobileLangSelect.value = currentLang;
    mobileLangSelect.addEventListener("change", (e) => {
      setLanguage(e.target.value);
      updateLanguageDropdownLabels(e.target.value);
    });
  }

  updateStaticTexts();
}

function closeLanguageDropdown() {
  const langDropdownMenu = document.getElementById("langDropdownMenu");
  if (langDropdownMenu) langDropdownMenu.classList.add("hidden");
}

function updateLanguageDropdownLabels(lang) {
  const cfg = LANG_CONFIG[lang] || LANG_CONFIG.ko;
  const desktopLabel = document.getElementById("currentLangLabel");
  const desktopFlag = document.getElementById("currentLangFlag");
  if (desktopLabel) desktopLabel.textContent = cfg.label;
  if (desktopFlag) desktopFlag.textContent = cfg.flag;

  const mobileLangSelect = document.getElementById("mobileLangSelect");
  if (mobileLangSelect) mobileLangSelect.value = lang;
}

function updateStaticTexts() {
  const t = window.translations[appState.lang];
  if (!t) return;

  // Update elements with data-i18n
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (t[key]) {
      el.innerHTML = t[key];
    }
  });

  // Update placeholder attributes
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (t[key]) {
      el.setAttribute("placeholder", t[key]);
    }
  });
}

// ----------------------------------------------------
// Rental Cost Calculator Integration
// ----------------------------------------------------
const LANG_DEFAULT_CURRENCY = {
  en: "USD",
  ko: "USD",
  zh: "CNY",
  "zh-tw": "TWD",
  ja: "JPY",
  vi: "VND",
  th: "THB"
};

function syncCalculatorInputsFromState() {
  const depositRange = document.getElementById("calcDepositRange");
  const depositNumber = document.getElementById("calcDepositNumber");
  const rentRange = document.getElementById("calcRentRange");
  const rentNumber = document.getElementById("calcRentNumber");
  const maintRange = document.getElementById("calcMaintRange");
  const maintNumber = document.getElementById("calcMaintNumber");

  if (depositRange) depositRange.value = window.calculator.state.deposit;
  if (depositNumber) depositNumber.value = window.calculator.state.deposit;
  if (rentRange) rentRange.value = window.calculator.state.rent;
  if (rentNumber) rentNumber.value = window.calculator.state.rent;
  if (maintRange) maintRange.value = window.calculator.state.maintenance;
  if (maintNumber) maintNumber.value = window.calculator.state.maintenance;

  document.querySelectorAll(".util-checkbox").forEach(cb => {
    const utilKey = cb.getAttribute("data-util");
    cb.checked = !!window.calculator.state.utilities[utilKey];
  });
}

function initCalculator() {
  const depositRange = document.getElementById("calcDepositRange");
  const depositNumber = document.getElementById("calcDepositNumber");
  const rentRange = document.getElementById("calcRentRange");
  const rentNumber = document.getElementById("calcRentNumber");
  const maintRange = document.getElementById("calcMaintRange");
  const maintNumber = document.getElementById("calcMaintNumber");
  const currencySelect = document.getElementById("calcCurrencySelect");

  // Default currency from active page language (or user-saved selection)
  const savedCurrency = localStorage.getItem("korea_rent_currency");
  const defaultCurrency = (savedCurrency && window.calculator.currencies[savedCurrency])
    ? savedCurrency
    : (LANG_DEFAULT_CURRENCY[appState.lang] || "USD");
  window.calculator.fx.selectedCurrency = defaultCurrency;
  if (currencySelect) {
    currencySelect.value = defaultCurrency;
    currencySelect.addEventListener("change", (e) => {
      const code = e.target.value;
      window.calculator.fx.selectedCurrency = code;
      localStorage.setItem("korea_rent_currency", code);
      updateCalculatorUI();
    });
  }

  // Ensure initial DOM values match calculatorState 100%
  syncCalculatorInputsFromState();

  syncInputAndSlider(depositRange, depositNumber, val => {
    window.calculator.state.deposit = val;
    updateCalculatorUI();
  });

  syncInputAndSlider(rentRange, rentNumber, val => {
    window.calculator.state.rent = val;
    updateCalculatorUI();
  });

  syncInputAndSlider(maintRange, maintNumber, val => {
    window.calculator.state.maintenance = val;
    updateCalculatorUI();
  });

  // Presets
  document.querySelectorAll(".calc-preset-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const presetType = btn.getAttribute("data-preset");
      window.calculator.applyPreset(presetType);
      syncCalculatorInputsFromState();

      document.querySelectorAll(".calc-preset-btn").forEach(b => {
        b.classList.remove("ring-2", "ring-emerald-600", "bg-emerald-50", "border-emerald-500", "text-emerald-900");
      });
      btn.classList.add("ring-2", "ring-emerald-600", "bg-emerald-50", "border-emerald-500", "text-emerald-900");

      updateCalculatorUI();
    });
  });

  // Utilities checkboxes
  document.querySelectorAll(".util-checkbox").forEach(cb => {
    cb.addEventListener("change", () => {
      const utilKey = cb.getAttribute("data-util");
      window.calculator.state.utilities[utilKey] = cb.checked;
      updateCalculatorUI();
    });
  });

  // Realtor Fee toggle
  const realtorModeAuto = document.getElementById("realtorModeAuto");
  const realtorModeManual = document.getElementById("realtorModeManual");
  const manualRealtorFeeInput = document.getElementById("manualRealtorFeeInput");

  if (realtorModeAuto && realtorModeManual) {
    realtorModeAuto.addEventListener("change", () => {
      window.calculator.state.realtorFeeMode = "auto";
      if (manualRealtorFeeInput) manualRealtorFeeInput.disabled = true;
      updateCalculatorUI();
    });
    realtorModeManual.addEventListener("change", () => {
      window.calculator.state.realtorFeeMode = "manual";
      if (manualRealtorFeeInput) {
        manualRealtorFeeInput.disabled = false;
        window.calculator.state.manualRealtorFee = Number(manualRealtorFeeInput.value) || 0;
      }
      updateCalculatorUI();
    });
  }

  if (manualRealtorFeeInput) {
    manualRealtorFeeInput.addEventListener("input", (e) => {
      window.calculator.state.manualRealtorFee = Number(e.target.value) || 0;
      updateCalculatorUI();
    });
  }

  updateCalculatorUI();

  // Fetch today's live daily KRW exchange rates asynchronously
  if (window.calculator.fetchLiveExchangeRates) {
    window.calculator.fetchLiveExchangeRates(() => {
      updateCalculatorUI();
    });
  }
}

function syncInputAndSlider(slider, numberInput, onChange) {
  if (!slider || !numberInput) return;
  slider.addEventListener("input", (e) => {
    const val = Math.max(0, Number(e.target.value) || 0);
    numberInput.value = val;
    onChange(val);
  });
  numberInput.addEventListener("input", (e) => {
    const val = Math.max(0, Number(e.target.value) || 0);
    slider.value = Math.min(Number(slider.max) || val, val);
    onChange(val);
  });
}

function updateCalculatorUI() {
  const calc = window.calculator;
  const result = calc.computeRentalCosts();
  const selCode = calc.fx.selectedCurrency || "USD";

  // Primary KRW numbers
  setElementText("outTotalMoveIn", calc.formatKRW(result.totalMoveIn));
  setElementText("outTrueMonthly", calc.formatKRW(result.trueMonthly));

  // Primary selected foreign currency highlight
  const selMoveIn = calc.formatCurrency(calc.convertFromKRW(result.totalMoveIn, selCode), selCode);
  const selMonthly = calc.formatCurrency(calc.convertFromKRW(result.trueMonthly, selCode), selCode);
  setElementText("outMoveInSelectedCurrency", `≈ ${selMoveIn} (${selCode})`);
  setElementText("outMonthlySelectedCurrency", `≈ ${selMonthly} / mo (${selCode})`);

  // Live exchange rate badge
  const fxPrefix = calc.fx.source === "live" ? "Live FX" : "Est. FX";
  setElementText("outFxRateBadge", `${fxPrefix} (${calc.fx.date}): ${calc.getUnitRateText(selCode)}`);

  // Multi-currency reference strip
  const outMoveInCurrencies = document.getElementById("outMoveInCurrencies");
  const outMonthlyCurrencies = document.getElementById("outMonthlyCurrencies");
  if (outMoveInCurrencies) {
    outMoveInCurrencies.textContent = `USD ${calc.formatCurrency(result.currencyEstimates.moveInUSD, "USD")} · CNY ${calc.formatCurrency(result.currencyEstimates.moveInCNY, "CNY")} · TWD ${calc.formatCurrency(result.currencyEstimates.moveInTWD, "TWD")} · JPY ${calc.formatCurrency(result.currencyEstimates.moveInJPY, "JPY")} · VND ${calc.formatCurrency(result.currencyEstimates.moveInVND, "VND")} · THB ${calc.formatCurrency(result.currencyEstimates.moveInTHB, "THB")}`;
  }
  if (outMonthlyCurrencies) {
    outMonthlyCurrencies.textContent = `USD ${calc.formatCurrency(result.currencyEstimates.monthlyUSD, "USD")} · CNY ${calc.formatCurrency(result.currencyEstimates.monthlyCNY, "CNY")} · TWD ${calc.formatCurrency(result.currencyEstimates.monthlyTWD, "TWD")} · JPY ${calc.formatCurrency(result.currencyEstimates.monthlyJPY, "JPY")} · VND ${calc.formatCurrency(result.currencyEstimates.monthlyVND, "VND")} · THB ${calc.formatCurrency(result.currencyEstimates.monthlyTHB, "THB")}`;
  }

  // Move-in cash breakdown values
  setElementText("outDepositItem", calc.formatKRW(result.deposit));
  const selDeposit = calc.formatCurrency(calc.convertFromKRW(result.deposit, selCode), selCode);
  setElementText("outDepositCurrency", `≈ ${selDeposit} (${selCode}) · ${calc.formatUSD(result.currencyEstimates.depositUSD)} / ${calc.formatCNY(result.currencyEstimates.depositCNY)} / ${calc.formatJPY(result.currencyEstimates.depositJPY)}`);
  setElementText("outFirstRentItem", calc.formatKRW(result.rent));
  setElementText("outFirstMaintItem", calc.formatKRW(result.maintenance));
  setElementText("outRealtorFeeItem", calc.formatKRW(result.effectiveRealtorFee));
  const capText = result.statutory.hasCap ? `, cap ${calc.formatKRW(result.statutory.capAmount)}` : "";
  setElementText("outRealtorDetails", `${result.statutory.ratePercent}${capText} + 10% VAT (${calc.formatKRW(result.statutory.convertedAmount)})`);
  setElementText("outSetupBufferItem", calc.formatKRW(result.setupBuffer));

  // Monthly ongoing breakdown values
  setElementText("outBaseRentItem", calc.formatKRW(result.rent));
  setElementText("outBaseMaintItem", calc.formatKRW(result.maintenance));
  setElementText("outExtraUtilsItem", calc.formatKRW(result.estimatedExtraUtilities));

  // Update visual progress proportions (always sums cleanly to 100%)
  const total = result.totalMoveIn || 1;
  const depPct = Math.min(100, Math.round((result.deposit / total) * 100));
  const rentPct = Math.min(100 - depPct, Math.round((result.rent / total) * 100));
  const otherPct = Math.max(0, 100 - depPct - rentPct);

  const barDeposit = document.getElementById("barDeposit");
  const barRent = document.getElementById("barRent");
  const barOther = document.getElementById("barOther");
  if (barDeposit) barDeposit.style.width = `${depPct}%`;
  if (barRent) barRent.style.width = `${rentPct}%`;
  if (barOther) barOther.style.width = `${otherPct}%`;
}

function setElementText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

// ----------------------------------------------------
// Rental Guides Filter & Grid
// ----------------------------------------------------
function initArticleFilters() {
  document.querySelectorAll(".guide-tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".guide-tab-btn").forEach(b => {
        b.classList.remove("bg-slate-900", "text-white");
        b.classList.add("bg-white", "text-slate-600", "hover:bg-slate-100");
      });
      btn.classList.add("bg-slate-900", "text-white");
      btn.classList.remove("bg-white", "text-slate-600", "hover:bg-slate-100");

      appState.currentCategory = btn.getAttribute("data-category");
      initArticlesGrid();
    });
  });

  const searchInput = document.getElementById("guideSearchInput");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      appState.searchQuery = e.target.value.toLowerCase().trim();
      initArticlesGrid();
    });
  }
}

function initArticlesGrid() {
  const grid = document.getElementById("articlesGrid");
  if (!grid) return;

  const currentLang = appState.lang;
  const filtered = window.articlesData.filter(article => {
    const matchesCategory = appState.currentCategory === "all" || article.category === appState.currentCategory;
    if (!matchesCategory) return false;

    if (!appState.searchQuery) return true;
    const q = appState.searchQuery;
    const title = (article.title[currentLang] || article.title.ko || article.title.en).toLowerCase();
    const excerpt = (article.excerpt[currentLang] || article.excerpt.ko || article.excerpt.en).toLowerCase();
    const tags = article.tags.join(" ").toLowerCase();
    return title.includes(q) || excerpt.includes(q) || tags.includes(q);
  });

  if (filtered.length === 0) {
    const noResultsText = {
      en: "No rental guides found matching your search.",
      zh: "未找到匹配该关键词的租房攻略。",
      "zh-tw": "找不到符合該關鍵字的租屋攻略。",
      ko: "검색 조건에 맞는 가이드 아티클이 없습니다.",
      ja: "検索条件に一致する賃貸ガイドが見つかりませんでした。",
      vi: "Không tìm thấy cẩm nang phù hợp với từ khóa.",
      th: "ไม่พบคู่มือที่ตรงกับคำค้นหาของคุณ"
    }[currentLang] || "No guides found.";

    grid.innerHTML = `
      <div class="col-span-full py-16 text-center text-slate-500">
        <i data-lucide="search-x" class="w-12 h-12 mx-auto text-slate-300 mb-3"></i>
        <p class="text-lg font-medium">${noResultsText}</p>
      </div>
    `;
    lucide.createIcons();
    return;
  }

  grid.innerHTML = filtered.map(article => {
    const title = article.title[currentLang] || article.title.ko || article.title.en;
    const excerpt = article.excerpt[currentLang] || article.excerpt.ko || article.excerpt.en;
    const readTimeText = `${article.readTime} ${window.translations[currentLang].readTime}`;

    return `
      <div class="group relative flex flex-col bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-xl hover:border-slate-300 transition-all duration-300">
        <div class="h-44 bg-gradient-to-br ${article.accentColor} p-6 flex flex-col justify-between text-white relative overflow-hidden">
          <div class="absolute -right-6 -bottom-6 w-32 h-32 bg-white/10 rounded-full blur-xl pointer-events-none"></div>
          <div class="flex items-center justify-between z-10">
            <span class="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-md uppercase tracking-wide">
              ${article.category}
            </span>
            <span class="text-xs flex items-center space-x-1 opacity-90">
              <i data-lucide="clock" class="w-3.5 h-3.5 inline"></i>
              <span>${readTimeText}</span>
            </span>
          </div>
          <div class="z-10">
            <p class="text-xs text-white/80 font-medium">${article.publishDate} · ${article.author.name}</p>
          </div>
        </div>

        <div class="p-6 flex-1 flex flex-col justify-between">
          <div>
            <div class="flex flex-wrap gap-1.5 mb-3">
              ${article.tags.slice(0, 3).map(tag => `
                <span class="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">
                  #${tag}
                </span>
              `).join("")}
            </div>
            <h3 class="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors line-clamp-2 mb-2">
              <a href="guides/${article.id}.html" class="hover:underline">${title}</a>
            </h3>
            <p class="text-sm text-slate-600 line-clamp-3 mb-4 leading-relaxed">
              ${excerpt}
            </p>
          </div>

          <a 
            href="guides/${article.id}.html"
            class="inline-flex items-center justify-between w-full pt-4 border-t border-slate-100 text-sm font-semibold text-emerald-800 hover:text-emerald-950 transition-colors">
            <span>${window.translations[currentLang].btnReadArticle}</span>
            <i data-lucide="arrow-right" class="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"></i>
          </a>
        </div>
      </div>
    `;
  }).join("");

  lucide.createIcons();
}

// ----------------------------------------------------
// Article Reader Modal
// ----------------------------------------------------
function openArticleModal(articleId) {
  const article = window.articlesData.find(a => a.id === articleId);
  if (!article) return;

  appState.activeArticle = article;
  renderArticleModal(article);

  const modal = document.getElementById("articleModal");
  if (modal) {
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }
  lucide.createIcons();
}

function closeArticleModal() {
  appState.activeArticle = null;
  const modal = document.getElementById("articleModal");
  if (modal) {
    modal.classList.add("hidden");
    document.body.style.overflow = "";
  }
}

function renderArticleModal(article) {
  const modalContent = document.getElementById("articleModalBody");
  if (!modalContent) return;

  const currentLang = appState.lang;
  const title = article.title[currentLang] || article.title.ko || article.title.en;
  const content = article.content[currentLang] || article.content.ko || article.content.en;
  const t = window.translations[currentLang];

  modalContent.innerHTML = `
    <div class="sticky top-0 z-20 flex items-center justify-between bg-white/95 backdrop-blur-md px-6 py-4 border-b border-slate-200">
      <div class="flex items-center space-x-2 text-sm text-slate-500">
        <span class="uppercase font-semibold tracking-wider text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-700">${article.category}</span>
        <span>·</span>
        <span>${article.publishDate}</span>
      </div>
      <button 
        onclick="closeArticleModal()"
        class="p-2 rounded-full hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition-colors"
        aria-label="Close modal">
        <i data-lucide="x" class="w-5 h-5"></i>
      </button>
    </div>

    <div class="p-6 md:p-10 max-w-4xl mx-auto">
      <h1 class="text-2xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
        ${title}
      </h1>

      <div class="flex items-center space-x-4 pb-6 border-b border-slate-200 text-sm text-slate-600">
        <div class="w-10 h-10 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
          ${article.author.name.charAt(0)}
        </div>
        <div>
          <p class="font-semibold text-slate-800">${article.author.name}</p>
          <p class="text-xs text-slate-500">${article.author.role}</p>
        </div>
      </div>

      <!-- Article Rich Body Content -->
      <div class="article-body-content text-slate-700 leading-relaxed space-y-6">
        ${content}
      </div>

      <!-- Next Action CTA -->
      <div class="mt-10 p-6 rounded-2xl bg-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h4 class="text-lg font-bold">${t.calcTitle}</h4>
          <p class="text-sm text-slate-300 mt-1">${t.calcSubtitle}</p>
        </div>
        <div class="flex items-center space-x-3">
          <button 
            onclick="closeArticleModal(); document.getElementById('calculator').scrollIntoView({behavior: 'smooth'})"
            class="whitespace-nowrap px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition-colors shadow-lg">
            ${t.btnHeroCalculator}
          </button>
          <button 
            onclick="closeArticleModal()"
            class="whitespace-nowrap px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm transition-colors">
            ${t.btnBackToGuides}
          </button>
        </div>
      </div>
    </div>
  `;
}

// ----------------------------------------------------
// FAQ Accordion
// ----------------------------------------------------
function initFaqAccordion() {
  const container = document.getElementById("faqContainer");
  if (!container) return;

  const currentLang = appState.lang;

  container.innerHTML = faqData.map((item, idx) => {
    const q = item.q[currentLang] || item.q.ko || item.q.en;
    const a = item.a[currentLang] || item.a.ko || item.a.en;
    const isOpen = appState.activeFaqIndex === idx;

    return `
      <div class="border border-slate-200 rounded-2xl overflow-hidden transition-all duration-200 ${isOpen ? 'ring-2 ring-emerald-600 bg-white shadow-md' : 'bg-white hover:border-slate-300'}">
        <button 
          onclick="toggleFaq(${idx})"
          class="w-full px-6 py-5 text-left flex items-center justify-between space-x-4 focus:outline-none">
          <span class="font-bold text-slate-900 text-base md:text-lg flex-1">
            ${q}
          </span>
          <span class="p-2 rounded-full ${isOpen ? 'bg-emerald-100 text-emerald-800 rotate-180' : 'bg-slate-100 text-slate-500'} transition-transform duration-200">
            <i data-lucide="chevron-down" class="w-5 h-5"></i>
          </span>
        </button>
        <div class="px-6 pb-6 text-slate-600 text-sm md:text-base leading-relaxed ${isOpen ? 'block' : 'hidden'}">
          <div class="pt-2 border-t border-slate-100">
            ${a}
          </div>
        </div>
      </div>
    `;
  }).join("");

  lucide.createIcons();
}

function toggleFaq(index) {
  if (appState.activeFaqIndex === index) {
    appState.activeFaqIndex = null;
  } else {
    appState.activeFaqIndex = index;
  }
  initFaqAccordion();
}

// ----------------------------------------------------
// Mobile Menu Drawer
// ----------------------------------------------------
function initMobileMenu() {
  const openBtn = document.getElementById("mobileMenuOpenBtn");
  const closeBtn = document.getElementById("mobileMenuCloseBtn");
  const drawer = document.getElementById("mobileMenuDrawer");

  if (openBtn && drawer) {
    openBtn.addEventListener("click", () => {
      drawer.classList.remove("hidden");
    });
  }
  if (closeBtn && drawer) {
    closeBtn.addEventListener("click", () => {
      drawer.classList.add("hidden");
    });
  }

  document.querySelectorAll(".mobile-nav-link").forEach(link => {
    link.addEventListener("click", () => {
      if (drawer) drawer.classList.add("hidden");
    });
  });
}

// Expose functions globally
window.setLanguage = setLanguage;
window.openArticleModal = openArticleModal;
window.closeArticleModal = closeArticleModal;
window.toggleFaq = toggleFaq;
