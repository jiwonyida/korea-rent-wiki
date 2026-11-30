// Korea Rent Wiki - Curated Rental Articles
// High-value articles across 5 categories in en, zh, zh-tw, ko, ja, vi, and th

const articlesData = [
  {
    id: "essential-lease-special-clauses",
    category: "lease",
    tags: ["Special Clauses", "Contract", "Deposit Protection", "특약사항"],
    readTime: 5,
    publishDate: "2026-11-26",
    author: {
      name: "Min-jun Kim",
      role: "Licensed Real Estate & Expat Housing Advisor"
    },
    accentColor: "from-emerald-600 to-cyan-800",
    title: {
      en: "5 Must-Have Special Clauses (특약사항) in Your Korean Lease Contract",
      zh: "韩国租房合同必加的5条“特约条款（특약사항）”：守护押金与免除修缮纠纷",
      ko: "외국인 임대차 계약 시 꼭 넣어야 할 필수 특약사항 5가지: 보증금과 수리비 지키는 법",
      ja: "韓国の賃貸契約書に必ず入れるべき特約事項（특약사항）5選：敷金と修繕トラブルを防ぐ",
      "zh-tw": "韓國租屋合約必加的 5 條「特約條款（특약사항）」：守護押金與避免修繕糾紛",
      vi: "5 điều khoản đặc biệt (특약사항) bắt buộc phải có trong hợp đồng thuê nhà Hàn Quốc",
      th: "5 เงื่อนไขพิเศษ (특약사항) ที่ต้องใส่ในสัญญาเช่าบ้านเกาหลีเพื่อปกป้องเงินมัดจำ"
    },
    excerpt: {
      en: "Standard Korean lease forms don't automatically protect you from surprise repair bills or deposit delays. Add these 5 special clauses before signing.",
      zh: "韩国标准租房合同并不能自动保护租客免受高额维修费或押金延迟退还的风险。签约前务必让中介加上这5条核心特约条款。",
      ko: "표준 임대차계약서만 믿고 서명했다가 퇴실 시 도배비·수리비 분쟁이나 보증금 반환 지연을 겪는 경우가 많습니다. 계약 전 꼭 확인해야 할 핵심 특약 5가지를 정리했습니다.",
      ja: "標準賃貸契約書だけでは退去時の原状回復費用や保証金返還の遅延を防げません。契約前に仲介士へ必ず確認・追加すべき5つの特約事項を紹介します。",
      "zh-tw": "韓國標準租賃合約無法自動保障房客免於高額修繕費或押金延遲返還風險，簽約前務必請房仲加入這 5 條核心特約。",
      vi: "Mẫu hợp đồng thuê chuẩn ở Hàn Quốc không tự động bảo vệ bạn khỏi chi phí sửa chữa bất ngờ hay chậm trả cọc. Hãy thêm 5 điều khoản này trước khi ký.",
      th: "สัญญาเช่ามาตรฐานในเกาหลีไม่ได้คุ้มครองค่าซ่อมแซมหรือการคืนเงินมัดจำล่าช้าโดยอัตโนมัติ ควรเพิ่ม 5 เงื่อนไขพิเศษนี้ก่อนเซ็นสัญญา"
    },
    content: {
      en: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">In Korea, the "Special Terms" (특약사항) box at the bottom of a standard lease contract carries strong legal weight. Taking five minutes to request clear wording before signing can save millions of KRW at move-out.</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. Ban New Mortgages Until Move-In &amp; Fixed Date</h3>
          <p>Ensure the landlord agrees not to take out any loans or register new collateral on the property until the day after your balance payment and <em>Jeonip-singo</em> (address registration) take effect. If violated, the contract can be voided with full deposit refund.</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. Pre-Move-In Repair &amp; Cleaning Commitment</h3>
          <p>List every defect spotted during the viewing—such as mold, broken air-conditioner remote, or peeling wallpaper—and state that the landlord will repair them prior to your move-in date.</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3. Normal Wear and Tear Exemption</h3>
          <p>Clarify that natural discoloration of wallpaper, minor floor scuffs from everyday living, and sunlight fading are excluded from tenant restoration charges.</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">4. Clear Appliance Repair Responsibility</h3>
          <p>For furnished ("Full-Option") studios, specify that breakdowns of built-in appliances (boiler, AC, washing machine, fridge) due to aging or normal use are repaired at the landlord's expense.</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">5. Tax &amp; Utility Arrears Confirmation</h3>
          <p>State that the landlord confirms there are no unpaid national/local taxes or prior utility bills on the property, and any outstanding balance before move-in is settled by the landlord.</p>
        </div>
      `,
      zh: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">在韩国签约时，合同底部的“特约事项（특약사항）”往往比标准正文更具决定性。签约前花五分钟要求加入以下5条特约，可大幅降低退房扣押金与维修纠纷风险。</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. 入住登记次日前禁止新增抵押贷款</h3>
          <p>写明房东在租客付清尾款并完成外国人滞留地变更/转入申报（전입신고）及确定日期（확정일자）的次日之前，不得以该房产设定新的抵押权或贷款；若违反，租客有权解除合同并全额退还押金。</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. 入住前瑕疵修复约定</h3>
          <p>看房时发现的墙纸破损、空调故障、漏水或霉斑，务必拍照并写入特约，明确由房东在入住日前完成维修与清洁。</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3. 自然老化与正常磨损免赔</h3>
          <p>明确因正常居住引起的墙纸轻微变色、日照褪色及地板轻微使用痕迹属于自然磨损，退房时不扣除押金。</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">4. 房东负责家电自然故障维修</h3>
          <p>针对精装带家电（풀옵션）房屋，约定锅炉、洗衣机、空调、冰箱等因设备老化而非人为损坏导致的故障由房东承担维修费。</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">5. 结清入住前税费与公用事业欠费</h3>
          <p>注明入住日前产生的水电燃气、管理费及房东国税·地方税欠费均由房东负责结清。</p>
        </div>
      `,
      ko: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">한국 임대차계약서에서 가장 중요한 영역은 본문 하단의 <strong>특약사항</strong>입니다. 표준 조항만으로는 보증금 보호나 퇴실 시 수리비 분쟁을 막기 어렵기 때문에, 계약서에 도장을 찍기 전 아래 5가지 특약을 꼭 요청해 두는 것이 안전합니다.</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. 대항력 발생 익일까지 추가 근저당 설정 금지</h3>
          <p>잔금 지급 및 전입신고(외국인은 체류지 변경신고)·확정일자 효력이 발생하는 다음 날까지 임대인이 해당 주택에 새로운 근저당이나 담보권을 설정하지 않으며, 위반 시 계약을 해지하고 계약금·보증금 전액을 반환한다는 문구를 넣어야 합니다.</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. 입주 전 하자 수리 및 기본 청소 이행</h3>
          <p>방문을 둘러볼 때 발견한 곰팡이, 도배 훼손, 문고리 고장, 누수 흔적 등을 사진으로 찍어두고 입주일 전까지 임대인 부담으로 수리해 준다는 내용을 명시하세요.</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3. 통상적 사용에 의한 자연 마모 면책</h3>
          <p>고의나 중대한 과실이 아닌 일상생활 중 자연스럽게 생기는 벽지 변색, 햇빛 바램, 가구 자국 등에 대해서는 퇴거 시 원상복구 비용을 청구하지 않는다는 특약이 있으면 도배비 분쟁을 줄일 수 있습니다.</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">4. 풀옵션 가전·보일러 노후 고장 수리 책임</h3>
          <p>원룸이나 오피스텔의 기본 옵션(세탁기, 냉장고, 에어컨, 보일러)이 임차인의 과실 없이 노후로 고장 난 경우 임대인이 수리·교체 비용을 부담한다는 점을 분명히 적어두세요.</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">5. 입주 전 미납 공과금 및 세금 정산</h3>
          <p>입주 기준일 이전의 관리비·공과금 체납분과 임대인의 국세·지방세 체납이 없음을 확인하고, 미납금이 발견될 경우 임대인이 즉시 정산한다는 문구를 포함하세요.</p>
        </div>
      `,
      ja: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">韓国の賃貸契約書で最も重要なのが、契約書下部にある<strong>特約事項（특약사항）</strong>です。標準条項だけでは保証金保護や退去時の修繕トラブルを防ぎにくいため、署名・捺印の前に以下の5項目を入れてもらうのが安心です。</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. 対抗力発生の翌日まで新規抵当権設定を禁止</h3>
          <p>残金支払いおよび転入届（外国人は滞留地変更届）・確定日付の効力が発生する翌日までは、家主が物件に新たな抵当権を設定しないことを明記します。</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. 入居前の不具合修繕・クリーニング約束</h3>
          <p>内見時に確認した壁紙の剥がれ、カビ、設備の不具合は写真で記録し、入居日前までに家主負担で修繕する旨を記載しましょう。</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3. 通常使用による自然損耗の免責</h3>
          <p>故意・重過失ではなく日常生活で生じる壁紙の変色や日焼けなどの自然消耗は、退去時の原状回復費用の対象外とすることを明記します。</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">4. 備え付け家電・ボイラーの経年故障対応</h3>
          <p>フルオプション物件の洗濯機・冷蔵庫・エアコン・ボイラーが経年劣化で故障した場合は、家主が修理費を負担する旨を確認しておきます。</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">5. 入居前の未払い管理費・税金の精算</h3>
          <p>入居日以前の公共料金・管理費の未納や家主の税金滞納がないこと、発生時は家主が負担することを明記してください。</p>
        </div>
      `,
      "zh-tw": `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">在韓國簽約時，合約底部的「特約事項（특약사항）」往往比標準條文更具決定性。簽約前花五分鐘要求加入以下 5 條特約，可大幅降低退租扣押金與修繕糾紛風險。</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. 入住登記次日前禁止新增抵押貸款</h3>
          <p>明訂房東在房客付清尾款並完成外國人滯留地變更／轉入申報（전입신고）及確定日期（확정일자）的隔日之前，不得以該房屋設定新的抵押權或貸款；若違反，房客有權解約並全額退還押金。</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. 入住前瑕疵修復約定</h3>
          <p>看房時發現的壁紙破損、冷氣故障、漏水或霉斑，務必拍照並寫入特約，明訂由房東於入住日前完成修繕與清潔。</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3. 自然老化與正常磨損免賠</h3>
          <p>明訂因正常居住產生的壁紙輕微變色、日照褪色及地板日常使用痕跡屬於自然磨損，退租時不扣除押金。</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">4. 房東負責附設家電自然故障修繕</h3>
          <p>針對全配附家電（풀옵션）物件，約定鍋爐、洗衣機、冷氣、冰箱等因設備老化而非人為損壞導致的故障由房東負擔修繕費。</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">5. 結清入住前稅費與水電管理費欠費</h3>
          <p>註明入住日前產生的水電瓦斯、管理費及房東國稅・地方稅欠費均由房東負責結清。</p>
        </div>
      `,
      vi: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">Tại Hàn Quốc, mục "Điều khoản đặc biệt" (특약사항) ở cuối hợp đồng có giá trị pháp lý rất cao. Yêu cầu ghi rõ 5 điều khoản dưới đây trước khi ký sẽ giúp bạn tránh mất hàng triệu won khi trả nhà.</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. Cấm thế chấp mới đến hết ngày sau khi nhập hộ khẩu</h3>
          <p>Yêu cầu chủ nhà cam kết không vay thế chấp mới trên căn nhà cho đến hết ngày sau khi bạn thanh toán đủ, đăng ký cư trú (전입신고) và đóng dấu Ngày Xác Định (확정일자). Nếu vi phạm, hợp đồng có thể hủy và hoàn 100% tiền cọc.</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. Cam kết sửa chữa và dọn dẹp trước khi nhận nhà</h3>
          <p>Liệt kê mọi hư hỏng thấy khi xem nhà (ẩm mốc, điều hòa hỏng, giấy dán tường bong) và ghi rõ chủ nhà sẽ sửa xong trước ngày chuyển vào.</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3. Miễn trừ hao mòn tự nhiên</h3>
          <p>Ghi rõ giấy dán tường ngả màu tự nhiên, vết xước nhẹ do sinh hoạt hằng ngày hay phai màu nắng không bị trừ vào tiền cọc khi trả nhà.</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">4. Trách nhiệm sửa chữa thiết bị có sẵn</h3>
          <p>Với phòng Full-Option, ghi rõ hỏng hóc tự nhiên của bình nóng lạnh, điều hòa, máy giặt, tủ lạnh do cũ hỏng sẽ do chủ nhà chi trả sửa chữa.</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">5. Xác nhận không nợ thuế và hóa đơn cũ</h3>
          <p>Ghi rõ chủ nhà xác nhận không nợ thuế quốc gia/địa phương hoặc hóa đơn điện nước cũ trước ngày chuyển vào.</p>
        </div>
      `,
      th: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">ในสัญญาเช่าเกาหลี ช่อง "เงื่อนไขพิเศษ" (특약사항) ท้ายสัญญามีผลทางกฎหมายสำคัญมาก การขอเพิ่ม 5 ข้อนี้ก่อนเซ็นสัญญาช่วยประหยัดเงินได้หลายล้านวอนตอนย้ายออก</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. ห้ามนำบ้านไปจำนองเพิ่มจนกว่าจะพ้นวันถัดจากวันแจ้งย้ายเข้า</h3>
          <p>ระบุให้เจ้าของบ้านตกลงว่าจะไม่กู้ยืมหรือจดจำนองใหม่จนกว่าจะพ้นวันถัดจากวันที่ผู้เช่าจ่ายเงินครบและทำเรื่องแจ้งย้ายที่อยู่ (전입신고) พร้อมประทับตราวันที่แน่นอน (확정일자) หากฝ่าฝืนสามารถยกเลิกสัญญาและขอคืนเงินมัดจำเต็มจำนวน</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. ซ่อมแซมและทำความสะอาดก่อนวันเข้าอยู่</h3>
          <p>จดบันทึกรอยชำรุดที่พบตอนดูห้อง เช่น เชื้อรา รีโมตแอร์เสีย หรือวอลเปเปอร์หลุด และระบุให้เจ้าของบ้านซ่อมแซมให้เสร็จก่อนวันย้ายเข้า</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3. ยกเว้นความเสียหายจากการใช้งานปกติ</h3>
          <p>ระบุให้ชัดเจนว่าสีวอลเปเปอร์ซีดจากแสงแดดหรือรอยขีดข่วนเล็กน้อยจากการใช้งานประจำวันไม่ถือเป็นความเสียหายที่ต้องหักเงินมัดจำ</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">4. ความรับผิดชอบค่าซ่อมเครื่องใช้ไฟฟ้าในห้อง</h3>
          <p>สำหรับห้อง Full-Option ให้ระบุว่าความเสียหายของบอยเลอร์ แอร์ เครื่องซักผ้า ตู้เย็น จากอายุการใช้งาน เจ้าของบ้านเป็นผู้รับผิดชอบค่าซ่อม</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">5. ยืนยันไม่มีภาษีหรือบิลค้างชำระก่อนเข้าอยู่</h3>
          <p>ระบุว่าเจ้าของบ้านไม่มีหนี้ภาษีค้างชำระ และค่าน้ำไฟค่าส่วนกลางก่อนวันเข้าอยู่เจ้าของบ้านจะเป็นผู้ชำระทั้งหมด</p>
        </div>
      `
    }
  },
  {
    id: "finding-housing-types",
    category: "finding",
    tags: ["Housing Types", "One-Room", "Officetel", "Cost Comparison"],
    readTime: 6,
    publishDate: "2026-03-15",
    author: {
      name: "Min-jun Kim & Sarah Jenkins",
      role: "Seoul Housing Relocation Specialist"
    },
    accentColor: "from-blue-600 to-indigo-800",
    title: {
      en: "One-Room vs. Officetel vs. Villa: Which Korean Housing Type Fits You Best?",
      zh: "One-room、Officetel、Villa：哪种韩国房型最适合你？",
      ko: "원룸 vs 오피스텔 vs 빌라: 나에게 가장 잘 맞는 한국 주거 형태는?",
      ja: "ワンルーム vs オフィステル vs ヴィラ：あなたに最適な韓国の部屋タイプは？",
      "zh-tw": "One-Room vs. Officetel vs. Villa：哪種韓國房型最適合你？",
      vi: "One-Room vs. Officetel vs. Villa: Loại hình nhà ở nào ở Hàn Quốc phù hợp nhất với bạn?",
      th: "One-Room vs. Officetel vs. Villa: ที่พักแบบไหนในเกาหลีเหมาะกับคุณที่สุด?"
    },
    excerpt: {
      en: "From compact student studios to high-rise officetels with commercial facilities, here is an honest breakdown of space, maintenance fees, and soundproofing.",
      zh: "从大学城周边的经济型单间（One-room），到带电梯安保的商务公寓（Officetel），全面对比各房型的押金、管理费、隔音与生活便利度。",
      ko: "대학가 가성비 분리형 원룸부터 24시간 보안과 역세권 인프라를 갖춘 오피스텔, 넓은 면적의 빌라까지 보증금·관리비·방음을 솔직하게 비교 분석합니다.",
      ja: "大学街のコスパ重視ワンルームから、駅近オートロック完備のオフィステル、広々としたヴィラまで、保証金・管理費・防音性を徹底比較。",
      "zh-tw": "從大學城高 CP 值套房（One-Room）到附電梯保全的商住大樓（Officetel），完整比較押金、管理費、隔音與生活機能。",
      vi: "Từ phòng studio sinh viên nhỏ gọn đến cao ốc Officetel đầy đủ tiện ích, bài viết phân tích chi tiết diện tích, phí quản lý và khả năng cách âm.",
      th: "เปรียบเทียบข้อดีข้อเสียเรื่องพื้นที่ ค่าส่วนกลาง เงินมัดจำ และการเก็บเสียงระหว่าง One-Room, Officetel และ Villa อย่างตรงไปตรงมา"
    },
    content: {
      en: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">Moving to Korea for university or work? Before browsing listings, you must understand Korea’s distinct residential categories. What Koreans call a "One-Room" is not the same as an "Officetel," and picking the wrong one can double your monthly maintenance fees.</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. One-Room (원룸) - The Student Standard</h3>
          <p>A One-Room is a studio apartment where bedroom and kitchen are combined. Look for <em>Bunri-hyeong (분리형)</em> with a sliding glass door separating the kitchen to block cooking smells and save heating costs.</p>
          <ul class="list-disc pl-6 space-y-1 text-slate-600">
            <li><strong>Typical Deposit:</strong> 3,000,000 ~ 10,000,000 KRW</li>
            <li><strong>Typical Monthly Rent:</strong> 400,000 ~ 650,000 KRW</li>
            <li><strong>Maintenance Fee:</strong> Low (usually 30k ~ 60k KRW, often covers water & Wi-Fi).</li>
          </ul>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. Officetel (오피스텔) - Modern Urban Living</h3>
          <p>Modern high-rise commercial-residential complexes near subway stations with 24/7 security, elevators, and parcel lockers.</p>
          <ul class="list-disc pl-6 space-y-1 text-slate-600">
            <li><strong>Typical Deposit:</strong> 10,000,000 ~ 30,000,000 KRW</li>
            <li><strong>Typical Monthly Rent:</strong> 750,000 ~ 1,300,000 KRW</li>
            <li><strong>Maintenance Fee:</strong> High (100k ~ 200k KRW + electricity/heating).</li>
          </ul>
        </div>
      `,
      zh: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">无论你是赴韩留学的学生还是在首尔工作的职场人，开始找房前的第一课就是彻底厘清韩国独有的房型分类。韩国人所说的“One-room”和“Officetel”有着天壤之别，选错可能导致你的每月固定支出多出数十万韩元！</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. One-Room (원룸) - 留学生高性价比单间</h3>
          <p>卧室与厨房在同一空间。重点寻找带推拉门的“分离型（분리형）”，能有效阻隔油烟并大幅提升冬季地暖保温效率。</p>
          <ul class="list-disc pl-6 space-y-1 text-slate-600">
            <li><strong>参考押金：</strong> 300万 ~ 1000万 韩元</li>
            <li><strong>参考月租：</strong> 40万 ~ 65万 韩元</li>
            <li><strong>管理费：</strong> 极低（3万 ~ 6万 韩元，大多包水网）</li>
          </ul>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. Officetel (오피스텔) - 现代白领品质公寓</h3>
          <p>地铁站口高层电梯楼，24小时保安、快递柜、CCTV安保齐全，独居女性首选。</p>
        </div>
      `,
      ko: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">한국에 유학이나 취업으로 처음 입국하는 외국인들이 가장 먼저 맞닥뜨리는 질문은 "어떤 주거 형태를 골라야 하는가?"입니다. 원룸과 오피스텔은 외관뿐만 아니라 매달 청구되는 관리비와 보증금 체계가 완전히 다릅니다.</p>
          
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. 원룸 (One-Room) - 가성비 중심의 표준 주거</h3>
          <p>방 하나에 주방과 욕실이 딸려 있는 원룸은 학생들에게 가장 인기가 높습니다. 주방과 침실 사이에 중문이 있는 <strong>분리형 원룸</strong>을 선택하면 요리 냄새를 차단하고 겨울철 난방비를 크게 아낄 수 있습니다.</p>
          <ul class="list-disc pl-6 space-y-1 text-slate-600">
            <li><strong>평균 보증금:</strong> 300만 ~ 1,000만 원</li>
            <li><strong>평균 월세:</strong> 40만 ~ 65만 원</li>
            <li><strong>관리비:</strong> 3만 ~ 6만 원 수준 (수도세 및 인터넷이 포함된 경우가 많음)</li>
            <li><strong>장점:</strong> 대학가 인접, 낮은 보증금 부담, 상대적으로 쉬운 외국인 계약</li>
            <li><strong>단점:</strong> 연식이 오래된 건물의 경우 방음 취약, 엘리베이터 및 주차 공간 부족</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. 오피스텔 (Officetel) - 보안과 생활 인프라 중심</h3>
          <p>지하철역 도보 1~3분 초역세권에 위치한 고층 주상복합 건물입니다. 24시간 경비실, 무인 택배함, CCTV, 상가 편의시설이 완비되어 있어 치안과 청결을 중시하는 직장인 및 여학생에게 적합합니다.</p>
          <ul class="list-disc pl-6 space-y-1 text-slate-600">
            <li><strong>평균 보증금:</strong> 1,000만 ~ 3,000만 원</li>
            <li><strong>평균 월세:</strong> 75만 ~ 130만 원</li>
            <li><strong>관리비:</strong> 10만 ~ 20만 원 + 개별 수도/전기/도시가스 별도 청구</li>
          </ul>
        </div>
      `,
      ja: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">韓国へ留学やワーキングホリデー、就職で来られた方が最初に直面するのが「どの部屋タイプを選ぶべきか」という問題です。ワンルームとオフィステルでは、家賃だけでなく毎月の管理費や光熱費の仕組みが大きく異なります。</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. ワンルーム (원룸) - 留学生定番の高コスパ物件</h3>
          <p>1つの部屋の中にベッドスペースとキッチン、バスルームが収まったタイプです。キッチンと寝室の間に引き戸がある<strong>分離型ワンルーム (분리형)</strong>を選ぶと、料理の匂いを遮断し、冬場のオンドル暖房効率も高まります。</p>
          <ul class="list-disc pl-6 space-y-1 text-slate-600">
            <li><strong>平均保証金：</strong> 300万〜1,000万ウォン（約33万〜110万円）</li>
            <li><strong>平均家賃：</strong> 40万〜65万ウォン（約4.4万〜7.1万円）</li>
            <li><strong>管理費：</strong> 安い（月3万〜6万ウォン、水道代やネット代込みが多い）</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. オフィステル (오피스텔) - 駅近・安心セキュリティ</h3>
          <p>駅の真上や徒歩数分に位置する高層マンションタイプです。24時間管理人常駐、オートロック、防犯カメラ、宅配ボックス完備で、女性の一人暮らしや駐在員に大人気です。</p>
          <ul class="list-disc pl-6 space-y-1 text-slate-600">
            <li><strong>平均保証金：</strong> 1,000万〜3,000万ウォン</li>
            <li><strong>平均家賃：</strong> 75万〜130万ウォン</li>
            <li><strong>管理費：</strong> 高め（10万〜20万ウォン、光熱費別）</li>
          </ul>
        </div>
      `,
      "zh-tw": `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">來韓國留學或工作，找房的第一課就是釐清韓國特有的房型分類。「One-Room」與「Officetel」不只外觀不同，每月的管理費與水電開銷差距非常大。</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. One-Room (원룸) - 學生高 CP 值套房</h3>
          <p>臥室與廚房在同一空間。建議優先挑選廚房與睡房之間有拉門的<strong>分離型（분리형）</strong>，可阻隔油煙並提升冬季地暖保溫效果。</p>
          <ul class="list-disc pl-6 space-y-1 text-slate-600">
            <li><strong>參考押金：</strong> 300萬 ~ 1,000萬韓元</li>
            <li><strong>參考月租：</strong> 40萬 ~ 65萬韓元</li>
            <li><strong>管理費：</strong> 較低（通常 3萬 ~ 6萬韓元，大多含水費與 Wi-Fi）</li>
          </ul>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. Officetel (오피스텔) - 捷運旁現代商住大樓</h3>
          <p>位於地鐵站出口附近的高樓層電梯大樓，配有 24 小時警衛、包裹櫃與監視器，深受上班族與獨居女性青睞。</p>
          <ul class="list-disc pl-6 space-y-1 text-slate-600">
            <li><strong>參考押金：</strong> 1,000萬 ~ 3,000萬韓元</li>
            <li><strong>參考月租：</strong> 75萬 ~ 130萬韓元</li>
            <li><strong>管理費：</strong> 較高（10萬 ~ 20萬韓元，水電瓦斯另計）</li>
          </ul>
        </div>
      `,
      vi: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">Trước khi tìm nhà tại Hàn Quốc, bạn cần phân biệt rõ One-Room và Officetel vì mức tiền cọc và phí quản lý hàng tháng rất khác nhau.</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. One-Room (원룸) - Phòng tiêu chuẩn cho sinh viên</h3>
          <p>Phòng studio gộp phòng ngủ và bếp. Nên ưu tiên loại <em>Bunri-hyeong (분리형)</em> có cửa trượt ngăn bếp để chắn mùi nấu ăn và giữ ấm mùa đông.</p>
          <ul class="list-disc pl-6 space-y-1 text-slate-600">
            <li><strong>Tiền cọc phổ biến:</strong> 3.000.000 ~ 10.000.000 KRW</li>
            <li><strong>Tiền thuê tháng:</strong> 400.000 ~ 650.000 KRW</li>
            <li><strong>Phí quản lý:</strong> Thấp (30k ~ 60k KRW, thường đã gồm nước &amp; Wi-Fi).</li>
          </ul>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. Officetel (오피스텔) - Căn hộ hiện đại gần ga tàu</h3>
          <p>Cao ốc gần ga tàu điện ngầm có bảo vệ 24/7, thang máy và tủ nhận bưu phẩm.</p>
          <ul class="list-disc pl-6 space-y-1 text-slate-600">
            <li><strong>Tiền cọc phổ biến:</strong> 10.000.000 ~ 30.000.000 KRW</li>
            <li><strong>Tiền thuê tháng:</strong> 750.000 ~ 1.300.000 KRW</li>
            <li><strong>Phí quản lý:</strong> Cao (100k ~ 200k KRW + điện/sưởi tính riêng).</li>
          </ul>
        </div>
      `,
      th: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">ก่อนหาที่พักในเกาหลี ควรแยกความต่างระหว่าง One-Room กับ Officetel ให้ชัด เพราะเงินมัดจำและค่าส่วนกลางต่างกันมาก</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. One-Room (원룸) - ห้องยอดนิยมของนักศึกษา</h3>
          <p>ห้องสตูดิโอที่รวมห้องนอนและครัวไว้ด้วยกัน แนะนำให้หาแบบ <em>Bunri-hyeong (분리형)</em> ที่มีประตูกั้นห้องครัวเพื่อกันกลิ่นอาหารและประหยัดค่าฮีตเตอร์</p>
          <ul class="list-disc pl-6 space-y-1 text-slate-600">
            <li><strong>เงินมัดจำโดยทั่วไป:</strong> 3,000,000 ~ 10,000,000 วอน</li>
            <li><strong>ค่าเช่ารายเดือน:</strong> 400,000 ~ 650,000 วอน</li>
            <li><strong>ค่าส่วนกลาง:</strong> ต่ำ (30,000 ~ 60,000 วอน มักรวมค่าน้ำและ Wi-Fi แล้ว)</li>
          </ul>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. Officetel (오피스텔) - คอนโดทันสมัยใกล้รถไฟฟ้า</h3>
          <p>ตึกสูงใกล้สถานีรถไฟใต้ดิน มีรปภ. 24 ชม. ลิฟต์ และตู้รับพัสดุ</p>
          <ul class="list-disc pl-6 space-y-1 text-slate-600">
            <li><strong>เงินมัดจำโดยทั่วไป:</strong> 10,000,000 ~ 30,000,000 วอน</li>
            <li><strong>ค่าเช่ารายเดือน:</strong> 750,000 ~ 1,300,000 วอน</li>
            <li><strong>ค่าส่วนกลาง:</strong> สูง (100,000 ~ 200,000 วอน + ค่าไฟ/แก๊สแยกต่างหาก)</li>
          </ul>
        </div>
      `
    }
  },
  {
    id: "finding-neighborhoods-seoul",
    category: "finding",
    tags: ["Seoul Districts", "Student Areas", "Subway Line 2"],
    readTime: 7,
    publishDate: "2026-03-10",
    author: {
      name: "Eun-ji Park",
      role: "Urban Geographer & Rental Consultant"
    },
    accentColor: "from-emerald-600 to-teal-800",
    title: {
      en: "Where Foreigners Live in Seoul: A District Guide for Students and Expats",
      zh: "首尔外国人居住地图：留学生与职场人热门租房区域深度解析",
      ko: "서울 외국인 거주 지도: 유학생과 직장인을 위한 주요 권역별 분석",
      ja: "ソウルの外国人居住マップ：留学生＆社会人に人気の賃貸エリア徹底解説",
      "zh-tw": "首爾外國人居住地圖：留學生與上班族熱門租屋區域解析",
      vi: "Bản đồ thuê nhà tại Seoul cho du học sinh và người nước ngoài",
      th: "คู่มือเลือกย่านที่พักในโซลสำหรับนักศึกษาและชาวต่างชาติ"
    },
    excerpt: {
      en: "From vibrant Sinchon and Hongdae near Yonsei and Ewha, to Anam near Korea University and high-paced Gangnam, find your ideal neighborhood.",
      zh: "延世/梨大/西江圈的新村弘大、高丽大周边的安岩、成均馆周边的惠化，以及上班族云集的江南，全面盘点各区租金均价与交通生活圈。",
      ko: "연세·이화·서강의 신촌/홍대부터 고려대의 안암, 성균관대의 혜화, 직장인 중심 강남까지 권역별 평균 시세와 생활 인프라를 정리했습니다.",
      ja: "延世大・梨花女子大の新村・弘大、高麗大周辺の安岩、成均館大の恵化、そしてビジネス街の江南まで、家賃相場と住みやすさを比較。",
      "zh-tw": "從延世/梨大/西江的新村弘大、高麗大學旁的安岩，到上班族聚集的江南區，全面整理各區租金行情與生活圈。",
      vi: "Từ khu Sinchon/Hongdae sôi động gần ĐH Yonsei, Ewha đến Anam gần ĐH Korea hay khu tài chính Gangnam—tìm khu vực phù hợp nhất với bạn.",
      th: "เจาะลึกย่านยอดนิยมในโซล ตั้งแต่ชินชน/ฮงแด อานัมใกล้ม.เกาหลี ไปจนถึงกังนัม พร้อมช่วงราคาค่าเช่าและจุดเด่นแต่ละโซน"
    },
    content: {
      en: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">Seoul is a metropolis of 25 autonomous districts (구), and rental prices, building ages, and foreigner-friendliness vary dramatically from one subway line to the next. Choosing the right neighborhood is not just about monthly rent—it also determines your commute time, grocery options, and how easily you can find an agent experienced with passport contracts.</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. Sinchon, Hongdae &amp; Yeonnam (Line 2 West)</h3>
          <p>Centered around Yonsei, Ewha, Sogang, and Hongik Universities, this is Seoul's largest international student hub. Real estate offices here handle foreign passport leases daily, and English/Chinese-friendly services are widely available.</p>
          <ul class="list-disc pl-6 space-y-1 text-slate-600">
            <li><strong>Typical Studio (원룸)</strong>: Deposit 5M–10M KRW / Rent 600,000–850,000 KRW.</li>
            <li><strong>Pros &amp; Cons</strong>: Unbeatable convenience and transit; however, rooms near Hongdae's nightlife streets can be noisy at night, so look one or two blocks inside residential alleys (연남동 / 창천동).</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. Anam, Hoegi &amp; Imun (Northeast University Belt)</h3>
          <p>Home to Korea University (Anam), Kyung Hee University, and Hankuk University of Foreign Studies (Hoegi/Imun). Rents are typically <strong>15%–25% lower</strong> than Sinchon, and neighborhood restaurants offer generous student portions at lower prices.</p>
          <ul class="list-disc pl-6 space-y-1 text-slate-600">
            <li><strong>Typical Studio</strong>: Deposit 5M–10M KRW / Rent 480,000–680,000 KRW.</li>
            <li><strong>Best for</strong>: Budget-conscious students who still want fast subway access (Lines 1 and 6) into central Seoul.</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3. Hyehwa &amp; Jongno (Central Line 4)</h3>
          <p>Surrounding Sungkyunkwan University (SKKU), Hyehwa offers a calmer, theater-district atmosphere with easy access to Gwanghwamun and Euljiro business districts. Expect older multi-family villas alongside renovated studios.</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">4. Itaewon, Haebangchon &amp; Yongsan (Expat Hub)</h3>
          <p>Popular with embassy staff, foreign professionals, and English teachers thanks to international supermarkets, clinics, and restaurants. Be aware that Haebangchon and Gyeongnidan sit on <strong>steep hills</strong>—always check the walking slope from the subway station before signing.</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">5. Gangnam/Yeoksam vs. Sillim/Bongcheon (Line 2 South)</h3>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>Gangnam &amp; Yeoksam</strong>: Korea's IT and corporate hub, dominated by modern high-security officetels (Deposit 10M–20M KRW / Rent 950,000–1,600,000+ KRW).</li>
            <li><strong>Sillim &amp; Bongcheon (Gwanak-gu)</strong>: Just 20 minutes from Gangnam on Line 2 and close to Seoul National University, this is Seoul's largest concentration of affordable single-person studios (450,000–650,000 KRW).</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">Practical Seoul House-Hunting Tips</h3>
          <p>When checking listings on Naver Real Estate or Zigbang, always walk the route from the subway station at night, check for steep hills, and avoid <strong>semi-basement (반지하)</strong> units due to summer humidity/flooding risks and <strong>rooftop rooms (옥탑방)</strong> due to extreme summer heat and winter heating costs.</p>
        </div>
      `,
      zh: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">首尔由 25 个自治区组成，不同地铁沿线的租金水平、房龄新旧、生活便利度以及房仲接待外国人的经验都有很大差异。选对区域不仅影响每月房租，还直接关系到通勤时间与签约是否顺利。</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. 新村 / 弘大 / 延南（地铁 2 号线西北圈）</h3>
          <p>延世大学、梨花女子大学、西江大学、弘益大学聚集于此，是首尔规模最大的国际学生生活圈。周边不动产中介几乎每天都在处理外籍护照签约，部分门店配有中文或英文工作人员。</p>
          <ul class="list-disc pl-6 space-y-1 text-slate-600">
            <li><strong>参考行情</strong>：单间（원룸）押金 500 万~1,000 万韩元 / 月租 60 万~85 万韩元。</li>
            <li><strong>注意要点</strong>：生活极其便利，但弘大主街附近夜间较吵，建议优先考虑延南洞或沧川洞内街的安静住宅区。</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. 安岩 / 回基 / 里门（东北高校圈）</h3>
          <p>以高丽大学（安岩）、庆熙大学、韩国外国语大学（回基·里门）为核心。整体租金比新村低 <strong>15%~25%</strong>，周边学生食堂多、物价亲民，性价比非常高。</p>
          <ul class="list-disc pl-6 space-y-1 text-slate-600">
            <li><strong>参考行情</strong>：押金 500 万~1,000 万韩元 / 月租 48 万~68 万韩元。</li>
            <li><strong>适合人群</strong>：预算有限但希望乘坐 1 号线或 6 号线快速直达市中心的留学生。</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3. 惠化 / 钟路（市中心 4 号线）</h3>
          <p>成均馆大学周边，文化氛围浓厚且相对安静，前往光化门、乙支路等市中心办公区非常方便。房源以翻新单间和多层住宅为主。</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">4. 梨泰院 / 汉南 / 龙山（外籍人士聚居区）</h3>
          <p>各国使馆人员、外企职员青睐的区域，国际超市与异国餐厅密集。但解放村、经理团路一带<strong>坡道非常陡</strong>，看房时一定要亲自从地铁站步行走一遍。</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">5. 江南·驿三 vs 新林·奉天（2 号线南段）</h3>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>江南 / 驿三</strong>：IT 与跨国企业核心区，以安保完善的现代商住公寓（Officetel）为主，押金 1,000 万~2,000 万 / 月租 95 万~160 万韩元以上。</li>
            <li><strong>新林 / 奉天（冠岳区）</strong>：乘 2 号线约 20 分钟直达江南、紧邻首尔大学，是首尔单身套房最密集的高性价比区域（月租约 45 万~65 万韩元）。</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">首尔看房通用避坑建议</h3>
          <p>看房时除了看室内装修，建议晚上也走一遍从地铁站回家的路；尽量避开潮湿且有暴雨内涝风险的<strong>半地下室（반지하）</strong>，以及冬冷夏热、取暖费高昂的<strong>屋塔房（옥탑방）</strong>。</p>
        </div>
      `,
      ko: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">서울은 25개 자치구마다 평균 임대료, 건물 연식, 생활 인프라, 그리고 외국인 임대차 계약 경험이 크게 다릅니다. 단순히 월세만 비교하기보다 학교·직장 통근 노선과 주변 치안, 중개업소의 외국인 계약 숙련도를 함께 고려해야 실패 확률을 줄일 수 있습니다.</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. 신촌 / 홍대 / 연남 (2호선 서북권 대학가)</h3>
          <p>연세대·이화여대·서강대·홍익대가 밀집한 서울 최대의 외국인 유학생 주거지입니다. 인근 공인중개사들이 여권 계약이나 체류지 등록 절차에 매우 익숙해 첫 정착지로 가장 무난합니다.</p>
          <ul class="list-disc pl-6 space-y-1 text-slate-600">
            <li><strong>평균 시세(원룸 기준)</strong>: 보증금 500만~1,000만 원 / 월세 60만~85만 원 선.</li>
            <li><strong>장단점</strong>: 교통과 편의시설이 뛰어나지만, 홍대 상권 바로 옆은 밤늦게까지 소음이 심할 수 있어 연남동·창천동 안쪽 주거 블록을 추천합니다.</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. 안암 / 회기 / 이문 (동북권 대학 벨트)</h3>
          <p>고려대(안암), 경희대, 한국외대(회기·이문) 주변으로, 신촌권 대비 월세가 평균 <strong>15~25% 저렴</strong>하고 학생 식당과 생활 물가가 합리적이어서 가성비가 가장 뛰어납니다.</p>
          <ul class="list-disc pl-6 space-y-1 text-slate-600">
            <li><strong>평균 시세</strong>: 보증금 500만~1,000만 원 / 월세 48만~68만 원 선.</li>
            <li><strong>추천 대상</strong>: 1호선·6호선을 이용해 도심으로 이동하면서도 주거비를 아끼고 싶은 유학생.</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3. 혜화 / 종로 (도심 4호선 권역)</h3>
          <p>성균관대 인근으로 대학로 문화 인프라가 잘 갖춰져 있고 광화문·을지로 업무지구 접근성이 좋습니다. 비교적 조용한 편이지만 구옥 빌라와 신축 원룸이 섞여 있어 건물 상태 확인이 중요합니다.</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">4. 이태원 / 한남 / 용산 (외국인 커뮤니티 중심)</h3>
          <p>외국계 기업 주재원, 대사관 관계자, 원어민 교사 등이 많이 거주하며 해외 식료품점과 영어 가능 병원이 많습니다. 다만 해방촌·경리단길 일대는 <strong>경사가 가파른 언덕</strong>이 많으므로 지하철역에서 집까지 실제 도보 경사를 꼭 확인하세요.</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">5. 강남·역삼 vs 신림·봉천 (2호선 남부권)</h3>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>강남 / 역삼</strong>: IT 기업 및 외국계 법인이 집중된 업무지구로, 보안이 좋은 신축 오피스텔이 많습니다(보증금 1,000만~2,000만 / 월세 95만~160만 원 이상).</li>
            <li><strong>신림 / 봉천(관악구)</strong>: 2호선으로 강남까지 20분대이며 서울대 인근이라 1인 가구 원룸 공급이 서울에서 가장 많고 시세도 합리적입니다(월세 45만~65만 원 선).</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">서울 방 구할 때 공통 체크 포인트</h3>
          <p>지도 앱의 거리만 믿지 말고 낮과 밤에 지하철역에서 집까지 직접 걸어보며 가로등·언덕 경사를 확인하세요. 또한 여름철 침수·결로 위험이 있는 <strong>반지하</strong>와 냉난방비가 많이 나오는 <strong>옥탑방</strong>은 가급적 피하는 것이 안전합니다.</p>
        </div>
      `,
      ja: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">ソウルは25の自治区ごとに家賃相場、築年数、外国人契約への慣れ具合が大きく異なります。通学・通勤路線だけでなく、生活環境や坂道の有無まで確認してエリアを選ぶことが大切です。</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. 新村・弘大・延南エリア（地下鉄2号線）</h3>
          <p>延世大・梨花女子大・西江大・弘益大が集まる最大の学生街で、外国人のパスポート契約に慣れた不動産屋が豊富です。</p>
          <ul class="list-disc pl-6 space-y-1 text-slate-600">
            <li><strong>家賃目安（ワンルーム）</strong>：保証金500万〜1,000万ウォン / 月額60万〜85万ウォン。</li>
            <li><strong>ポイント</strong>：繁華街近くは深夜まで賑やかなため、少し路地に入った延南洞・滄川洞エリアが落ち着いて暮らせます。</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. 安岩・回基エリア（北東部の学生街）</h3>
          <p>高麗大学・慶熙大学・韓国外国語大学の周辺は、新村エリアより家賃が<strong>15〜25%安く</strong>、学生向けの食堂や生活物価も手頃です。</p>
          <ul class="list-disc pl-6 space-y-1 text-slate-600">
            <li><strong>家賃目安</strong>：保証金500万〜1,000万ウォン / 月額48万〜68万ウォン。</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3. 恵化・鍾路エリア（地下鉄4号線）</h3>
          <p>成均館大学周辺で落ち着いた雰囲気があり、光化門や乙支路などのオフィス街への通勤にも便利です。</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">4. 梨泰院・漢南・龍山エリア</h3>
          <p>駐在員や多国籍コミュニティが多く輸入食材店も充実していますが、解放村周辺は<strong>急な坂道が多い</strong>ため内見時に駅から徒歩で確認することをおすすめします。</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">5. 江南・駅三 vs 新林・奉天（2号線南部）</h3>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>江南・駅三</strong>：IT・外資系企業の拠点で、セキュリティの高い近代的オフィステルが主流（月額95万〜160万ウォン以上）。</li>
            <li><strong>新林・奉天（冠岳区）</strong>：江南まで地下鉄で約20分と近く、単身用ワンルームの供給が非常に多いため家賃を抑えやすいエリアです（月額45万〜65万ウォン前後）。</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">ソウル内見時の共通チェックポイント</h3>
          <p>湿気や浸水リスクのある<strong>半地下（반지하）</strong>や、夏暑く冬寒い<strong>屋上部屋（옥탑방）</strong>は避け、駅からの夜道の明るさも確認しておきましょう。</p>
        </div>
      `,
      "zh-tw": `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">首爾 25 個自治區在租金行情、屋齡與外國人簽約友善度上差異甚大，建議搭配地鐵通勤路線與生活機能挑選區域。</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. 新村 / 弘大 / 延南（地鐵 2 號線）</h3>
          <p>延世、梨大、西江、弘益大學聚集地，房仲極為熟悉外國人護照簽約流程。套房押金約 500萬～1,000萬韓元、月租 60萬～85萬韓元；建議避開主街夜生活吵雜區，選擇延南洞等內巷住宅。</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. 安岩 / 回基（東北大學生活圈）</h3>
          <p>高麗大學、慶熙大學、韓國外大周邊，租金比新村低 <strong>15%～25%</strong>（月租約 48萬～68萬韓元），外食平價、CP 值最高。</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3. 惠化 / 鍾路（市中心 4 號線）</h3>
          <p>成均館大學周邊，文藝氣息濃厚且通勤光化門、乙支路非常便利。</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">4. 梨泰院 / 漢南 / 龍山</h3>
          <p>外籍上班族與大使館人員聚居區，異國超市豐富，但解放村一帶<strong>坡度較陡</strong>，看房務必實地走一遍。</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">5. 江南·驛三 vs 新林·奉天（2 號線南段）</h3>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>江南 / 驛三</strong>：商務與 IT 核心區，以高保全現代商住大樓為主（月租 95萬～160萬韓元以上）。</li>
            <li><strong>新林 / 奉天（冠岳區）</strong>：搭 2 號線約 20 分鐘可達江南、鄰近首爾大學，單人套房選擇最多且平價（月租約 45萬～65萬韓元）。</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">首爾看房避雷提醒</h3>
          <p>請盡量避開潮濕且有積水風險的<strong>半地下室（반지하）</strong>與冷暖氣耗電高的<strong>頂樓加蓋屋塔房（옥탑방）</strong>，並留意夜間從地鐵站步行的路燈照明。</p>
        </div>
      `,
      vi: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">Seoul gồm 25 quận với mức giá thuê, tuổi thọ tòa nhà và mức độ quen thuộc với hợp đồng cho người nước ngoài rất khác nhau. Chọn đúng khu vực giúp bạn tiết kiệm đáng kể chi phí và thời gian di chuyển.</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. Sinchon, Hongdae &amp; Yeonnam (Tuyến số 2 phía Tây)</h3>
          <p>Khu tập trung sinh viên quốc tế lớn nhất (ĐH Yonsei, Ewha, Sogang, Hongik). Môi giới ở đây xử lý hợp đồng hộ chiếu mỗi ngày. Giá tham khảo: Cọc 5–10 triệu KRW / Thuê 600.000–850.000 KRW. Nên chọn các ngõ yên tĩnh ở Yeonnam-dong thay vì sát phố giải trí.</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. Anam &amp; Hoegi (Khu đại học phía Đông Bắc)</h3>
          <p>Xung quanh ĐH Korea, ĐH Kyung Hee và ĐH Ngoại ngữ Hankuk. Giá thuê rẻ hơn Sinchon <strong>15%–25%</strong> (khoảng 480.000–680.000 KRW/tháng) với nhiều quán ăn sinh viên giá rẻ.</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3. Hyehwa &amp; Jongno (Tuyến số 4 trung tâm)</h3>
          <p>Gần ĐH Sungkyunkwan, không khí yên bình và rất thuận tiện đi làm tại khu trung tâm Gwanghwamun, Euljiro.</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">4. Itaewon, Hannam &amp; Yongsan</h3>
          <p>Khu cộng đồng người nước ngoài với nhiều siêu thị quốc tế. Lưu ý khu Haebangchon có nhiều <strong>dốc cao</strong>, hãy đi bộ thử từ ga tàu điện ngầm trước khi quyết định.</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">5. Gangnam/Yeoksam vs. Sillim/Bongcheon (Tuyến số 2 phía Nam)</h3>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>Gangnam &amp; Yeoksam</strong>: Trung tâm văn phòng với Officetel hiện đại, an ninh cao (950.000–1.600.000+ KRW/tháng).</li>
            <li><strong>Sillim &amp; Bongcheon (Gwanak-gu)</strong>: Cách Gangnam chỉ 20 phút đi tuyến 2, tập trung nhiều phòng studio giá hợp lý nhất Seoul (450.000–650.000 KRW/tháng).</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">Mẹo thực tế khi đi xem nhà ở Seoul</h3>
          <p>Nên đi bộ thử đường từ ga tàu vào buổi tối và tránh các phòng <strong>bán hầm (반지하)</strong> dễ ẩm mốc/ngập nước cũng như <strong>phòng sân thượng (옥탑방)</strong> tốn tiền điều hòa, sưởi ấm.</p>
        </div>
      `,
      th: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">กรุงโซลมี 25 เขต ซึ่งราคาค่าเช่า อายุอาคาร และประสบการณ์ของนายหน้าในการทำสัญญากับชาวต่างชาติแตกต่างกันมาก การเลือกทำเลให้เหมาะกับเส้นทางรถไฟใต้ดินจะช่วยให้ชีวิตในเกาหลีง่ายขึ้นมาก</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. ชินชน ฮงแด และยอนนัม (รถไฟสาย 2)</h3>
          <p>ศูนย์กลางนักศึกษาต่างชาติรอบ ม.ยอนเซ อีฮวา ซอกัง และฮงอิก นายหน้าคุ้นเคยกับการทำสัญญาด้วยพาสปอร์ตเป็นอย่างดี ค่าเช่าราว 600,000–850,000 วอน (มัดจำ 5–10 ล้านวอน) แนะนำให้เลือกซอยที่พักอาศัยอย่างยอนนัมดงเพื่อเลี่ยงเสียงดังยามค่ำคืน</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. อานัม และฮเวกี (โซนมหาวิทยาลัยตะวันออกเฉียงเหนือ)</h3>
          <p>รอบ ม.เกาหลี (Korea Univ.) ม.คยองฮี และ ม.ภาษาต่างประเทศฮันกุก ค่าเช่าถูกกว่าชินชนราว <strong>15%–25%</strong> (ประมาณ 480,000–680,000 วอน/เดือน) และค่าครองชีพประหยัดมาก</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3. ฮเยฮวา และจงโน (รถไฟสาย 4)</h3>
          <p>ใกล้ ม.ซองกยุนกวาน บรรยากาศสงบ เดินทางเข้าย่านธุรกิจควังฮวามุนและอึลจิโรได้สะดวก</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">4. อิแทวอน ฮันนัม และยงซาน</h3>
          <p>ย่านชาวต่างชาติที่มีซูเปอร์มาร์เก็ตนำเข้าและร้านอาหารนานาชาติครบครัน แต่โซนแฮบังชนมี<strong>ทางลาดชันมาก</strong> ควรลองเดินจากสถานีรถไฟใต้ดินก่อนตัดสินใจ</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">5. กังนัม/ยอกซัม vs ชิลลิม/บงชอน (สาย 2 ตอนใต้)</h3>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>กังนัม &amp; ยอกซัม</strong>: ย่านธุรกิจและไอที มีออฟฟิศเทลทันสมัยระบบความปลอดภัยสูง (950,000–1,600,000+ วอน/เดือน)</li>
            <li><strong>ชิลลิม &amp; บงชอน (ควันอักกู)</strong>: ห่างกังนัมเพียง 20 นาทีด้วยสาย 2 และใกล้ม.โซล มีห้องสตูดิโอราคาย่อมเยาให้เลือกมากที่สุดในโซล (450,000–650,000 วอน/เดือน)</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">ข้อควรระวังเมื่อไปดูห้องในโซล</h3>
          <p>ควรลองเดินสำรวจเส้นทางจากสถานีรถไฟในตอนกลางคืน และหลีกเลี่ยงห้อง<strong>กึ่งใต้ดิน (반지하)</strong> ที่เสี่ยงความชื้น/น้ำท่วม รวมถึง<strong>ห้องดาดฟ้า (옥탑방)</strong> ที่เปลืองค่าแอร์และฮีตเตอร์</p>
        </div>
      `
    }
  },
  {
    id: "jeonse-vs-wolse-guide",
    category: "lease",
    tags: ["Jeonse", "Wolse", "Key Money", "Korean Lease"],
    readTime: 8,
    publishDate: "2026-11-30",
    author: {
      name: "Daniel Cho, Esq.",
      role: "Certified Real Estate Broker & Legal Advisor"
    },
    accentColor: "from-amber-600 to-rose-700",
    title: {
      en: "Jeonse vs. Wolse: Demystifying Korea's Unique Key-Money Rental System",
      zh: "全租（Jeonse）与月租（Wolse）：揭开韩国独特高额押金租赁制度的秘密",
      ko: "전세 vs 월세: 한국 고유의 고액 보증금 임대차 제도 완벽 이해",
      ja: "チョンセ vs ウォルセ：韓国独自の超高額保証金賃貸システムを完全解剖",
      "zh-tw": "全租（Jeonse）與月租（Wolse）：看懂韓國獨特高額押金租屋制度",
      vi: "Jeonse vs. Wolse: Giải mã hệ thống thuê nhà đặt cọc độc đáo của Hàn Quốc",
      th: "Jeonse vs. Wolse: เจาะลึกระบบเช่าบ้านวางเงินมัดจำก้อนใหญ่ของเกาหลี"
    },
    excerpt: {
      en: "Why do Korean landlords ask for $50,000+ as a deposit for zero monthly rent? Understand how Jeonse works, the conversion rate, and whether you should do it.",
      zh: "为什么房东会要求支付数千万甚至上亿韩元的大额押金而免除每月租金？全面解析全租与月租的运行底层逻辑与风险收益比。",
      ko: "수천만 원 이상의 목돈을 맡기고 월세를 내지 않는 전세(Jeonse)와 보증부 월세의 원리, 전월세 전환율 협상법과 외국인의 위험 관리법을 설명합니다.",
      ja: "家賃ゼロで数千万円の保証金を預ける「チョンセ」とは何か？外国人にウォルセ（月払い）を強くおすすめする理由とリスク管理を解説。",
      "zh-tw": "為何韓國房東會要求數千萬甚至上億韓元押金換取免月租？完整解析全租與月租運作邏輯及外國人風險管理。",
      vi: "Vì sao chủ nhà Hàn Quốc yêu cầu tiền cọc hàng chục nghìn USD để miễn tiền thuê tháng? Hiểu rõ cơ chế Jeonse và lý do người nước ngoài nên cẩn trọng.",
      th: "ทำไมเจ้าของบ้านเกาหลีถึงขอเงินมัดจำหลักล้านบาทแลกกับการไม่เก็บค่าเช่ารายเดือน? เข้าใจหลักการและวิธีจัดการความเสี่ยงสำหรับชาวต่างชาติ"
    },
    content: {
      en: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">Newcomers to South Korea are often surprised to discover two completely different rental systems operating side by side: <strong>Wolse (월세)</strong> and <strong>Jeonse (전세)</strong>—plus a hybrid called <strong>Ban-jeonse (반전세)</strong>. Understanding how deposits, monthly rent, and the legal conversion rate work will protect you from overpaying and from severe deposit fraud.</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. Wolse (보증부 월세): Deposit + Monthly Rent</h3>
          <p>Wolse is the closest to international rental standards, except that Korean landlords require a refundable <strong>Key Money Deposit (보증금)</strong>—typically 5 million to 20 million KRW for a studio (원룸)—alongside a fixed monthly rent (e.g., 500,000–900,000 KRW). When the lease ends, the deposit is returned in full if there is no unpaid rent or tenant-caused damage.</p>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>Best for</strong>: International students, exchange students, and expats staying 1–2 years.</li>
            <li><strong>Key advantage</strong>: Low capital risk. Even if a dispute occurs, the deposit is within Korea's small-tenant priority protection threshold (소액임차인 최우선변제).</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. Jeonse (전세): Lump-Sum Deposit, Zero Monthly Rent</h3>
          <p>Under Jeonse, the tenant hands over a massive lump-sum deposit—typically <strong>50% to 80% of the property's market price</strong> (often 150M to 400M+ KRW)—for a 2-year contract and pays <strong>0 KRW in monthly rent</strong>. The landlord invests or uses the deposit interest-free and returns the entire principal at move-out.</p>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>Why it is risky for foreigners</strong>: Foreigners on short-term or student visas rarely qualify for Korean Jeonse bank loans, meaning you must risk huge personal cash. If the landlord's mortgage exceeds the property value ("Kkong-ttong Jeonse" / 깡통전세), recovering your deposit can take years of auction proceedings.</li>
            <li><strong>Mandatory safeguard if choosing Jeonse</strong>: Never sign without verifying the Property Registry (등기부등본) and confirming eligibility for <strong>Jeonse Deposit Return Insurance (HUG / SGI)</strong>.</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3. Ban-jeonse (반전세) &amp; the Legal Conversion Rate</h3>
          <p>Ban-jeonse sits in the middle: a larger deposit (e.g., 50M–100M KRW) paired with a lower monthly rent. When negotiating to raise or lower your deposit, check the <strong>Statutory Conversion Rate (전월세 전환율)</strong> under Article 7-2 of the Housing Lease Protection Act, which caps conversions at the Bank of Korea base rate + 2.0 percentage points.</p>
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 my-3">
            <strong>Example Calculation (at a 5.0%–5.5% legal cap):</strong> Reducing your deposit by 10,000,000 KRW should legally add only about <strong>41,600–45,800 KRW per month</strong> in rent (10M × 5.0% ÷ 12). However, in practice for new Wolse contracts, many landlords quote 80,000–100,000 KRW per 10M KRW—so knowing the legal benchmark gives you leverage when negotiating renewals.
          </div>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">4. Watch Out for Separate Management Fees (관리비)</h3>
          <p>Whether you choose Wolse or Jeonse, always check the monthly <strong>Building Management Fee (관리비)</strong>. Many studios advertise "550,000 KRW rent" but add 100,000–150,000 KRW in management fees (water, internet, building cleaning, elevator). Always ask for the itemized breakdown before signing.</p>
        </div>
      `,
      zh: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">初到韩国租房时，最让人惊讶的是韩国并存着两种截然不同的租赁制度：<strong>月租（Wolse / 월세）</strong> 与 <strong>全租（Jeonse / 전세）</strong>，以及介于两者之间的<strong>半全租（Ban-jeonse / 반전세）</strong>。掌握押金、月租与法定换算率的计算逻辑，能帮您省下不少预算并避开高额押金诈骗。</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. 月租（보증부 월세）：押金 + 每月房租</h3>
          <p>月租最接近国际通行的租房模式，区别在于韩国房东通常要求一笔可退还的<strong>保证金（보증금）</strong>——普通单间（원룸）一般为 500 万至 2,000 万韩元——外加固定月租（约 50 万~90 万韩元）。租期结束且无欠租、无设施损坏时，押金全额退还。</p>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>适合人群</strong>：在韩留学生、语学堂学生及居住 1~2 年的职场人士。</li>
            <li><strong>核心优势</strong>：资金风险低，多数单间押金落在韩国《住宅租赁保护法》“小额承租人最优先受偿权”保护范围内。</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. 全租（전세）：一次性大额押金，零月租</h3>
          <p>全租是指租客一次性将相当于<strong>房屋市场价 50%~80% 的巨额资金</strong>（通常 1.5 亿至 4 亿韩元以上）交给房东，签 2 年合同，期间<strong>每月 0 房租</strong>。期满后房东将本金全额退还。</p>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>为什么不建议外籍人士轻易选择全租</strong>：持留学或短期工作签证的外国人很难申请韩国银行全租贷款，全靠自有资金风险极高。一旦房东负债过多导致房产被法拍（即“空罐全租 / 깡통전세”），押金追回可能需要数年。</li>
            <li><strong>若必须签全租</strong>：务必核查房产登记簿副本（등기부등본），并确认该房屋能成功投保 <strong>HUG 或 SGI 全租押金返还保险</strong>。</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3. 半全租（반전세）与“全月租转换率”</h3>
          <p>半全租即“较高押金（如 5,000 万~1 亿韩元）+ 较低月租”。根据韩国《住宅租赁保护法》第 7 条之 2，租约期内将押金折算为月租时，法定上限为<strong>韩国银行基准利率 + 2.0%</strong>。</p>
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 my-3">
            <strong>换算示例（按法定上限 5.0%~5.5% 估算）：</strong>押金减少 1,000 万韩元，每月法定增加的租金约为 <strong>41,600~45,800 韩元</strong>（1,000 万 × 5% ÷ 12）。但新签月租合同时，部分房东会按每 1,000 万折合 8 万~10 万韩元报价，了解法定标准能让您在续约谈判时更有底气。
          </div>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">4. 别忽略“管理费（관리비）”</h3>
          <p>无论选择月租还是全租，都要看清每月额外收取的<strong>管理费（관리비）</strong>。很多广告写“月租 55 万韩元”，但可能另有 10 万~15 万韩元管理费（含水费、网络、楼道保洁等）。签约前务必确认明细。</p>
        </div>
      `,
      ko: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">한국에서 집을 구하는 외국인에게 가장 생소한 개념이 바로 <strong>보증부 월세(Wolse)</strong>와 <strong>전세(Jeonse)</strong>, 그리고 두 방식이 섞인 <strong>반전세</strong>입니다. 각 제도의 원리와 법정 전월세 전환율 계산법을 정확히 알아야 불필요한 지출과 보증금 손실 위험을 피할 수 있습니다.</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. 보증부 월세 (Wolse): 소액 보증금 + 매월 월세</h3>
          <p>보증부 월세는 일정 금액의 <strong>보증금</strong>(원룸 기준 보통 500만~2,000만 원)을 맡기고 매달 정해진 월세(예: 50만~90만 원)를 내는 방식입니다. 계약이 끝나고 연체나 파손이 없으면 보증금은 전액 돌려받습니다.</p>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>추천 대상</strong>: 외국인 유학생, 어학당 연수생, 1~2년 단기 체류 직장인.</li>
            <li><strong>장점</strong>: 목돈 부담이 적고, 보증금이 소액임차인 최우선변제 기준 안에 들어가는 경우가 많아 비교적 안전합니다.</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. 전세 (Jeonse): 고액 보증금, 월세 0원</h3>
          <p>전세는 집값(매매가)의 <strong>50~80%에 해당하는 큰 목돈</strong>(보통 1억 5천만~4억 원 이상)을 집주인에게 맡기고 2년 동안 <strong>월세를 전혀 내지 않는</strong> 한국 고유의 제도입니다. 만기 시 집주인이 보증금 원금을 돌려줍니다.</p>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>외국인에게 위험한 이유</strong>: 단기·유학 비자 외국인은 국내 은행의 전세자금대출 이용이 제한되는 경우가 많아 전액 본인 현금을 걸어야 합니다. 만약 집주인의 대출과 선순위 보증금이 집값을 넘어가는 ‘깡통전세’라면 경매로 넘어가 보증금을 못 돌려받을 수 있습니다.</li>
            <li><strong>전세 계약 시 필수 조건</strong>: 등기부등본 확인은 기본이며, <strong>전세보증금반환보증(HUG·SGI)</strong> 가입이 가능한 매물인지 반드시 사전 확인해야 합니다.</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3. 반전세와 ‘법정 전월세 전환율’ 계산법</h3>
          <p>반전세는 보증금을 월세보다 높게(예: 5,000만~1억 원) 내고 월세를 낮추는 혼합형 계약입니다. 주택임대차보호법 제7조의2에 따라 계약 중 보증금을 월세로 바꿀 때는 <strong>한국은행 기준금리 + 2.0%p</strong>를 초과할 수 없습니다.</p>
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 my-3">
            <strong>계산 예시 (법정 상한 약 5.0%~5.5% 기준):</strong> 보증금 1,000만 원을 낮추면 법정 기준 월세 인상폭은 월 약 <strong>41,600~45,800원</strong> 수준(1,000만 × 5% ÷ 12)입니다. 다만 신규 월세 계약 시 시장 관행상 1,000만 원당 8만~10만 원으로 책정하는 곳도 많으므로, 특히 <strong>계약 갱신 시</strong> 법정 전환율을 알고 협상하는 것이 유리합니다.
          </div>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">4. 월세 외 ‘관리비(관리비 포함 항목)’ 꼭 확인하기</h3>
          <p>월세나 전세를 비교할 때 매달 별도로 내는 <strong>관리비</strong>를 놓치기 쉽습니다. "월세 55만 원" 매물이라도 관리비 10만~15만 원이 별도인 경우가 많으므로 수도·인터넷·공용전기·청소비 포함 여부를 계약 전 반드시 확인하세요.</p>
        </div>
      `,
      ja: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">韓国の部屋探しで日本人が最も戸惑うのが、<strong>ウォルセ（月払い）</strong>と<strong>チョンセ（全額保証金預託）</strong>、そしてその中間の<strong>パンチョンセ（半チョンセ）</strong>という仕組みです。保証金と家賃のバランス、法定転換率を理解しておけば、割高な契約や詐欺リスクを避けられます。</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. ウォルセ (월세)：保証金＋毎月家賃</h3>
          <p>ワンルームの場合、500万〜2,000万ウォン程度の保証金を預け、毎月家賃（50万〜90万ウォン前後）を支払う方式です。退去時に滞納や大きな破損がなければ保証金は全額返還されます。</p>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>おすすめの対象</strong>：留学生、語学堂生、1〜2年滞在の駐在員・会社員。</li>
            <li><strong>メリット</strong>：初期の資金リスクが低く、少額賃借人の最優先弁済保護枠に収まりやすい点が安心です。</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. チョンセ (전세)：高額保証金のみで家賃ゼロ</h3>
          <p>物件価格の<strong>50%〜80%</strong>（1億5,000万〜4億ウォン以上）のまとまった資金を家主に預け、2年間<strong>毎月の家賃を0ウォン</strong>にする韓国独自の制度です。満期時に元本がそのまま返還されます。</p>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>外国人にリスクが高い理由</strong>：外国人向けのチョンセ融資は制限が多く自己資金の負担が大きい上、家主の負債超過による「カンチョンセ（空き缶チョンセ）」問題が起きると回収に何年もかかる恐れがあります。</li>
            <li><strong>契約する場合の必須条件</strong>：登記簿謄本の確認と、<strong>HUGまたはSGIの保証金返還保証保険</strong>への加入可否確認が不可欠です。</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3. パンチョンセ (반전세) と法定転換率</h3>
          <p>保証金を5,000万〜1億ウォンほど多めに預けて毎月の家賃を抑える折衷型です。住宅賃貸借保護法第7条の2により、保証金を家賃へ換算する際の法定上限は<strong>韓国銀行基準金利＋2.0%p</strong>と定められています。</p>
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 my-3">
            <strong>計算例（法定上限5.0%〜5.5%の場合）：</strong>保証金を1,000万ウォン下げると、法定基準の家賃増額は月約<strong>41,600〜45,800ウォン</strong>（1,000万×5%÷12）です。新規契約時は市場慣行で高めに見積もられることも多いため、特に契約更新時の交渉材料として覚えておくと役立ちます。
          </div>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">4. 管理費（관리비）の内訳も必ず確認</h3>
          <p>「家賃55万ウォン」と書かれていても、別途管理費が月10万〜15万ウォンかかる物件が多いため、水道・インターネット・共用清掃が含まれるか契約前に必ず確認しましょう。</p>
        </div>
      `,
      "zh-tw": `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">韓國租屋有兩套截然不同的制度：<strong>月租（Wolse / 월세）</strong> 與 <strong>全租（Jeonse / 전세）</strong>，以及折衷的<strong>半全租（Ban-jeonse / 반전세）</strong>。看懂押金與月租的法定換算邏輯，能避免多付租金並遠離高風險陷阱。</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. 月租（보증부 월세）：押金 + 每月房租</h3>
          <p>最接近台灣或海外租屋習慣，差別在於需先繳一筆可退還的<strong>保證金（보증금）</strong>（單人套房約 500萬～2,000萬韓元），並按月付租。退租時無欠費或人為損壞即可全額拿回押金。</p>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>適合對象</strong>：外國留學生、語學堂學生及短期外派上班族。</li>
            <li><strong>優點</strong>：資金風險低，押金額度通常在韓國《住宅租賃保護法》小額承租人最優先受償範圍內。</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. 全租（전세）：高額押金、零月租</h3>
          <p>房客一次交付相當於<strong>房屋市價 50%～80%</strong>（常達 1.5 億～4 億韓元以上）的大筆押金，簽約 2 年期間<strong>免繳月租</strong>，期滿由房東全額退還本金。</p>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>為何不建議外國人輕易選擇全租</strong>：外籍簽證較難申請韓國銀行全租貸款，若遇房東債務過高導致房屋遭法拍（「空罐全租」），押金追討相當困難。</li>
            <li><strong>若欲承租全租</strong>：務必查驗登記簿謄本（등기부등본），並確認可投保 <strong>HUG 或 SGI 全租押金返還保險</strong>。</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3. 半全租（반전세）與法定轉換率</h3>
          <p>半全租為「較高押金 + 較低月租」。依韓國《住宅租賃保護法》第 7 條之 2，將押金換算為月租的法定上限為<strong>韓國銀行基準利率 + 2.0%</strong>。</p>
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 my-3">
            <strong>試算範例（以法定上限 5.0%～5.5% 計）：</strong>押金減少 1,000 萬韓元，每月法定增加租金約 <strong>41,600～45,800 韓元</strong>（1,000萬 × 5% ÷ 12）。續約議價時掌握此標準非常實用。
          </div>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">4. 別忘了確認管理費（관리비）</h3>
          <p>許多套房除了月租外還會另收 10 萬～15 萬韓元管理費（含水費、網路、公共清潔等），簽約前務必問清楚明細。</p>
        </div>
      `,
      vi: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">Thị trường thuê nhà Hàn Quốc có hai hệ thống song song là <strong>Wolse (월세)</strong> và <strong>Jeonse (전세)</strong>, cùng hình thức kết hợp <strong>Ban-jeonse (반전세)</strong>. Hiểu rõ cách vận hành và tỷ lệ quy đổi theo luật sẽ giúp bạn tránh trả phí quá cao và phòng ngừa rủi ro mất cọc.</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. Wolse (보증부 월세): Tiền cọc vừa phải + Tiền thuê tháng</h3>
          <p>Bạn đặt một khoản <strong>tiền cọc (보증금)</strong> (thường 5–20 triệu KRW cho phòng đơn) và trả tiền thuê hàng tháng (500.000–900.000 KRW). Khi hết hợp đồng, tiền cọc được hoàn trả toàn bộ nếu không nợ tiền hay hư hỏng tài sản.</p>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>Phù hợp với</strong>: Du học sinh, học viên tiếng Hàn và người lao động ở 1–2 năm.</li>
            <li><strong>Ưu điểm</strong>: Rủi ro vốn thấp, dễ nằm trong mức bảo vệ ưu tiên hoàn trả cho người thuê nhỏ theo luật Hàn Quốc.</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. Jeonse (전세): Tiền cọc cực lớn, 0 KRW tiền thuê tháng</h3>
          <p>Người thuê giao một khoản tiền lớn tương đương <strong>50%–80% giá trị căn nhà</strong> (thường từ 150–400 triệu KRW trở lên) cho hợp đồng 2 năm và không trả tiền thuê hàng tháng.</p>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>Vì sao rủi ro với người nước ngoài</strong>: Người nước ngoài khó vay vốn ngân hàng cho Jeonse nên phải tự bỏ số tiền lớn. Nếu chủ nhà nợ xấu ("Jeonse rỗng" / 깡통전세), việc đòi lại cọc có thể kéo dài nhiều năm.</li>
            <li><strong>Nếu vẫn chọn Jeonse</strong>: Bắt buộc kiểm tra Sổ đăng ký (등기부등본) và xác nhận đủ điều kiện mua <strong>Bảo hiểm hoàn trả tiền cọc (HUG / SGI)</strong>.</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3. Ban-jeonse &amp; Tỷ lệ quy đổi theo luật</h3>
          <p>Ban-jeonse kết hợp tiền cọc lớn hơn (50–100 triệu KRW) với tiền thuê tháng thấp hơn. Theo Điều 7-2 Luật Bảo vệ Thuê nhà, mức trần quy đổi từ tiền cọc sang tiền thuê tháng bị giới hạn ở mức <strong>lãi suất cơ bản Ngân hàng Trung ương Hàn Quốc + 2,0%</strong>.</p>
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 my-3">
            <strong>Ví dụ tính (ở mức trần 5,0%–5,5%):</strong> Giảm 10 triệu KRW tiền cọc tương đương tăng khoảng <strong>41.600–45.800 KRW/tháng</strong> tiền thuê (10 triệu × 5% ÷ 12). Nắm rõ con số này giúp bạn thương lượng tốt hơn khi gia hạn hợp đồng.
          </div>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">4. Kiểm tra riêng Phí quản lý (관리비)</h3>
          <p>Nhiều phòng quảng cáo giá thuê 550.000 KRW nhưng thu thêm 100.000–150.000 KRW phí quản lý (nước, internet, vệ sinh). Luôn hỏi rõ chi tiết trước khi ký.</p>
        </div>
      `,
      th: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">ตลาดเช่าบ้านในเกาหลีมีระบบหลัก 2 แบบคือ <strong>Wolse (월세)</strong> และ <strong>Jeonse (전세)</strong> รวมถึงแบบผสม <strong>Ban-jeonse (반전세)</strong> การเข้าใจวิธีคำนวณเงินมัดจำและอัตราแปลงตามกฎหมายจะช่วยให้คุณไม่จ่ายแพงเกินจริงและลดความเสี่ยงถูกโกงเงินมัดจำ</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. Wolse (보증부 월세): วางมัดจำพอประมาณ + จ่ายรายเดือน</h3>
          <p>วาง<strong>เงินมัดจำ (보증금)</strong> ประมาณ 5–20 ล้านวอนสำหรับห้องสตูดิโอ (원룸) และจ่ายค่าเช่ารายเดือน เมื่อครบสัญญาและไม่มีค่าเช่าค้างหรือความเสียหาย จะได้รับเงินมัดจำคืนเต็มจำนวน</p>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>เหมาะสำหรับ</strong>: นักศึกษาต่างชาติ นักเรียนภาษา และพนักงานต่างชาติที่อยู่ 1–2 ปี</li>
            <li><strong>ข้อดี</strong>: ความเสี่ยงต่ำ เงินมัดจำมักอยู่ในเกณฑ์ได้รับความคุ้มครองคืนลำดับต้นๆ สำหรับผู้เช่ารายย่อย</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. Jeonse (전세): วางมัดจำก้อนใหญ่ ไม่ต้องจ่ายรายเดือน</h3>
          <p>ผู้เช่าวางเงินมัดจำสูงถึง <strong>50%–80% ของราคาบ้าน</strong> (มักอยู่ที่ 150–400 ล้านวอนขึ้นไป) สำหรับสัญญา 2 ปี โดยไม่ต้องจ่ายค่าเช่ารายเดือน และรับเงินก้อนคืนเมื่อหมดสัญญา</p>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>เหตุใดจึงเสี่ยงสำหรับชาวต่างชาติ</strong>: ชาวต่างชาติขอสินเชื่อ Jeonse จากธนาคารเกาหลีได้ยาก และหากเจ้าของบ้านมีหนี้ท่วม (깡통전세) การติดตามเงินคืนอาจใช้เวลานานหลายปี</li>
            <li><strong>หากจำเป็นต้องเช่าแบบ Jeonse</strong>: ต้องตรวจสอบโฉนด (등기부등본) และทำ<strong>ประกันคืนเงินมัดจำ (HUG / SGI)</strong> ทุกครั้ง</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3. Ban-jeonse และอัตราแปลงตามกฎหมาย</h3>
          <p>เป็นการผสมระหว่างมัดจำที่สูงขึ้น (50–100 ล้านวอน) กับค่าเช่ารายเดือนที่ถูกลง ตามกฎหมายคุ้มครองการเช่าบ้าน มาตรา 7-2 เพดานอัตราแปลงมัดจำเป็ฯค่าเช่ากำหนดไว้ไม่เกิน <strong>อัตราดอกเบี้ยนโยบายธนาคารกลางเกาหลี + 2.0%</strong></p>
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 my-3">
            <strong>ตัวอย่างการคำนวณ (ที่เพดาน 5.0%–5.5%):</strong> การลดเงินมัดจำลง 10 ล้านวอน ควรเพิ่มค่าเช่าเพียงประมาณ <strong>41,600–45,800 วอน/เดือน</strong> (10 ล้าน × 5% ÷ 12) ซึ่งมีประโยชน์มากเมื่อต่อรองตอนต่อสัญญา
          </div>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">4. อย่าลืมตรวจสอบค่าส่วนกลาง (관리비)</h3>
          <p>ห้องส่วนใหญ่จะมีค่าส่วนกลางแยกต่างหากอีกเดือนละ 100,000–150,000 วอน (ค่าน้ำ อินเทอร์เน็ต ทำความสะอาดตึก) ควรสอบถามรายละเอียดให้ชัดเจนก่อนเซ็นสัญญา</p>
        </div>
      `
    }
  },
  {
    id: "essential-documents-arc-timing",
    category: "lease",
    tags: ["ARC", "Passport Signing", "Immigration", "Lease Contract"],
    readTime: 8,
    publishDate: "2026-11-30",
    author: {
      name: "Korea Rent Wiki Team",
      role: "Immigration & Legal Documentation Desk"
    },
    accentColor: "from-cyan-600 to-blue-800",
    title: {
      en: "Signing a Lease as a Foreigner: Required Documents and ARC Timing",
      zh: "外国人签租房合同全攻略：必备材料与外国人登录证（ARC）办理时间点",
      ko: "외국인 임대차 계약 필수 가이드: 외국인등록증(ARC) 발급 전 여권 계약 요령",
      ja: "外国人向け賃貸契約完全ガイド：外国人登録証（ARC）受け取り前のパスポート契約法",
      "zh-tw": "外國人簽租屋合約全攻略：外國人登錄證（ARC）核發前用護照簽約要點",
      vi: "Ký hợp đồng thuê nhà cho người nước ngoài: Giấy tờ cần thiết & thời điểm làm ARC",
      th: "การทำสัญญาเช่าสำหรับชาวต่างชาติ: เอกสารที่ต้องใช้และช่วงเวลารอรับบัตร ARC"
    },
    excerpt: {
      en: "Can you sign a lease before your Alien Registration Card arrives? Yes, with your passport! Here is the exact timeline and checklist.",
      zh: "还没拿到外国人登录证能签正式租房合同吗？答案是可以！使用护照即可签署，但后续转入申报需按步骤补登。",
      ko: "외국인등록증이 나오기 전에도 여권만으로 합법적인 임대차 계약이 가능할까요? 정답은 '가능하다'입니다. 계약 타임라인과 준비 서류를 안내합니다.",
      ja: "外国人登録証がまだ手元になくてもパスポートだけで正式契約できるのか？答えは「完全に合法」です。具体的な手順とタイムライン。",
      "zh-tw": "還沒拿到外國人登錄證（ARC）能簽正式租屋合約嗎？答案是可以！憑護照即可合法簽約，後續再補辦登錄即可。",
      vi: "Bạn có thể ký hợp đồng thuê trước khi có thẻ cư trú ARC không? Hoàn toàn được bằng hộ chiếu! Xem ngay quy trình và giấy tờ cần chuẩn bị.",
      th: "เซ็นสัญญาเช่าก่อนได้รับบัตร ARC ได้ไหม? ได้แน่นอนด้วยพาสปอร์ต! นี่คือไทม์ไลน์และเช็กลิสต์เอกสารที่ต้องเตรียม"
    },
    content: {
      en: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">One of the most common questions from newcomers arriving in South Korea is whether they can legally sign a housing lease before receiving their Alien Registration Card (ARC). Under the Korean Civil Act and the Housing Lease Protection Act, <strong>signing an official lease with your valid passport number alone is 100% legal and binding</strong>—in fact, you usually need a signed lease contract first in order to apply for your ARC as proof of residence.</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. Why You Need a Lease Before Your ARC Arrives</h3>
          <p>To apply for your ARC at the Immigration Office, you are required to submit <strong>Proof of Residence (거주숙소 제공확인서 or a lease contract)</strong>. Because an ARC takes 3 to 4 weeks to be issued after your biometric appointment, almost every international student and expat signs their first housing contract using their passport number before the physical card is issued.</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. Documents &amp; Funds Needed at Contract Signing</h3>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>Original Valid Passport &amp; Visa Grant Notice</strong>: The licensed realtor will verify your identity and record your passport number and date of birth on the standard lease contract (표준임대차계약서).</li>
            <li><strong>Contract Down Payment (계약금, usually 10% of the deposit)</strong>: Paid to the landlord's personal bank account on the signing day. If you do not have a Korean bank account yet, prepare cash or arrange an international wire transfer / currency exchange in advance, and always ask for a signed receipt (영수증).</li>
            <li><strong>Handwritten Signature or Personal Seal</strong>: In Korea, a foreign tenant's handwritten signature carries the exact same legal weight as a Korean personal seal (도장).</li>
            <li><strong>Local Emergency Contact</strong>: Realtors often ask for a Korean phone number (or a temporary SIM number) and an email address for utility and management notices.</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3. Must-Have Special Clause for Passport Contracts</h3>
          <p>When signing without an ARC, ask your realtor to add a clear special clause (특약사항) protecting your future registration:</p>
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 my-3">
            <strong>Recommended Clause:</strong> "The landlord agrees to cooperate with the tenant's Alien Registration, residence registration (체류지 변경신고), and Fixed Date (확정일자) application upon issuance of the tenant's ARC."
          </div>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">4. Step-by-Step Timeline: From Arrival to Deposit Protection</h3>
          <ol class="list-decimal pl-6 space-y-2 text-slate-600">
            <li><strong>Week 1 (Signing &amp; Move-in)</strong>: Sign the contract with your passport, verify the Property Registry (등기부등본) for mortgages, pay the remaining deposit on move-in day, and receive the keys.</li>
            <li><strong>Weeks 1–2 (ARC Application)</strong>: Book an appointment on HiKorea and submit your ARC application using your signed passport lease as proof of address.</li>
            <li><strong>Weeks 3–5 (ARC Pickup)</strong>: Collect your physical ARC card from the Immigration Office or via registered mail.</li>
            <li><strong>Within 14 Days of Moving or Receiving ARC</strong>: Visit your local Community Center (주민센터) with your passport, ARC, and original lease contract to complete <strong>Residence Registration</strong> and obtain your <strong>Fixed Date stamp (확정일자)</strong>. If your deposit exceeds 60M KRW or monthly rent exceeds 300,000 KRW, also complete the mandatory Housing Lease Report (주택임대차 계약신고) within 30 days of signing.</li>
          </ol>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">5. Common Mistakes to Avoid</h3>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>Signing under a friend's name</strong>: Never put someone else's name on your lease to "make things easier." You lose legal protection for your own deposit and cannot use that contract for your ARC.</li>
            <li><strong>Missing the 14-day reporting deadline</strong>: Failing to report your address or change of residence within 14 days under the Immigration Control Act can result in administrative fines starting from 100,000 KRW.</li>
            <li><strong>Forgetting the Fixed Date stamp</strong>: Even with a valid passport contract, your deposit does not gain preferential repayment priority (우선변제권) until you complete both residence registration and the Fixed Date stamp.</li>
          </ul>
        </div>
      `,
      zh: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">刚入境韩国的留学生或职场人最常问的问题之一，就是“还没拿到外国人登录证（ARC）能不能签正式租房合同”。依据韩国《民法》与《住宅租赁保护法》，<strong>仅凭有效护照号即可签署100%合法有效的正式租赁合同</strong>——而且申请 ARC 时本身就需要租房合同作为居住证明。</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. 为什么必须在拿到 ARC 之前先签合同？</h3>
          <p>向韩国出入境外国人厅申请 ARC 时，必须提交<strong>居住地证明材料（如租房合同或住宿提供确认书）</strong>。由于采集指纹后通常需要 3~4 周才能领到实体卡，绝大多数在韩外国人的第一份租房合同都是凭护照签署的。</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. 护照签约必备材料与资金准备</h3>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>本人有效护照原件及签证页/签证签发确认书</strong>：持牌不动产中介会在《标准住宅租赁合同》上核对并登记您的护照号码和出生日期。</li>
            <li><strong>签约定金（通常为押金的 10%）</strong>：签约当天需直接转入房东本人名下账户。如果尚未开立韩国银行账户，请提前准备好韩元现金或通过正规换汇渠道准备资金，并务必向房东索要书面收据（영수증）。</li>
            <li><strong>本人亲笔签名或印章</strong>：在韩国法律实务中，外籍承租人的亲笔签名与韩国人的印章具有完全同等的法律效力。</li>
            <li><strong>韩国本地联系电话</strong>：用于接收管理费账单、维修通知及出入境联系，可先使用短期 SIM 卡号码。</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3. 护照签约必加的保护性特约条款</h3>
          <p>签约时尚未拿到 ARC，建议请中介在合同“特约事项（특약사항）”中写明以下内容：</p>
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 my-3">
            <strong>推荐特约：</strong>“出租人同意在承租人取得外国人登录证（ARC）后，积极配合办理滞留地登记及确定日期（확정일자）等法定手续。”
          </div>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">4. 入境到押金受保护的完整时间线</h3>
          <ol class="list-decimal pl-6 space-y-2 text-slate-600">
            <li><strong>第 1 周（签约与入住）</strong>：凭护照签约，核查房产登记簿副本（등기부등본）确认无高额抵押，入住当天结清剩余押金并领取钥匙。</li>
            <li><strong>第 1~2 周（申请 ARC）</strong>：在 HiKorea 预约出入境窗口，携带护照签署的租房合同作为住址证明提交 ARC 申请。</li>
            <li><strong>第 3~5 周（领取实体卡）</strong>：到出入境管理局领取或通过挂号邮寄接收实体 ARC。</li>
            <li><strong>入住或领卡后 14 天内（补登与确权）</strong>：携带护照、ARC 和合同原件前往辖区居民中心（주민센터），办理<strong>滞留地变更申报</strong>并加盖<strong>确定日期（확정일자）</strong>。若押金超过 6,000 万韩元或月租超过 30 万韩元，还需在签约后 30 天内完成住宅租赁合同申报。</li>
          </ol>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">5. 新手最常踩的 3 个误区</h3>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>借用朋友名义签约</strong>：千万不要为了图方便用他人名字签约，否则不仅无法用该合同办理自己的 ARC，押金也无法受到法律保护。</li>
            <li><strong>超过 14 天未申报住址</strong>：根据《出入境管理法》，搬家或领卡后未在 14 天内申报滞留地变更，可能面临 10 万韩元起的行政罚款。</li>
            <li><strong>忘记盖“确定日期”</strong>：只签合同不去盖确定日期，一旦房屋被拍卖，您的押金将无法获得优先受偿权（우선변제권）。</li>
          </ul>
        </div>
      `,
      ko: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">한국에 처음 입국한 외국인 유학생이나 직장인이 가장 많이 묻는 질문은 "외국인등록증(ARC)이 아직 안 나왔는데 집을 계약할 수 있나요?"입니다. 대한민국 민법과 주택임대차보호법상 <strong>유효한 여권 번호만으로도 100% 합법적이고 완전한 임대차 계약 체결이 가능</strong>하며, 오히려 ARC 신청을 위해 임대차계약서가 먼저 필요한 경우가 대부분입니다.</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. 왜 ARC 발급 전에 여권으로 먼저 계약해야 할까?</h3>
          <p>출입국·외국인청에 외국인등록증(ARC)을 신청할 때 필수 서류 중 하나가 <strong>체류지 입증서류(임대차계약서 또는 거주숙소 제공확인서)</strong>입니다. 지문 등록 후 실물 카드가 나오기까지 보통 3~4주가 걸리기 때문에, 대부분의 외국인은 입국 직후 여권 번호로 먼저 집을 계약한 뒤 그 계약서로 ARC를 신청합니다.</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. 여권 계약 시 준비할 서류와 자금</h3>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>유효한 여권 원본 및 비자 사본(사증발급확인서)</strong>: 공인중개사가 표준임대차계약서에 임차인의 여권번호와 생년월일을 정확히 기재합니다.</li>
            <li><strong>계약금(통상 보증금의 10%)</strong>: 계약 당일 임대인 본인 명의 계좌로 이체합니다. 아직 한국 계좌가 없다면 사전에 현금을 준비하거나 해외송금·환전 일정을 맞춰야 하며, 현금 지급 시에는 반드시 임대인 서명이 들어간 영수증을 받아두세요.</li>
            <li><strong>자필 서명(Signature) 또는 도장</strong>: 한국 법상 외국인의 자필 서명도 인감도장과 동일한 법적 효력을 가집니다.</li>
            <li><strong>국내 연락처</strong>: 관리비 고지서, 시설 수리 안내 및 출입국 연락을 위해 선불 유심 등 국내 휴대전화 번호를 미리 개통해 두면 원활합니다.</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3. 여권 계약 시 꼭 넣어야 할 특약사항</h3>
          <p>ARC 발급 전 계약이라면, 추후 행정 절차에서 집주인의 비협조로 문제가 생기지 않도록 계약서 특약란에 아래 문구를 넣어달라고 요청하세요.</p>
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 my-3">
            <strong>추천 특약 문구:</strong> "임대인은 임차인의 외국인등록증(ARC) 발급 후 체류지 등록(전입신고) 및 확정일자 부여 등 임대차 관련 행정 절차에 적극 협조한다."
          </div>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">4. 입국부터 보증금 보호까지 단계별 타임라인</h3>
          <ol class="list-decimal pl-6 space-y-2 text-slate-600">
            <li><strong>1주차 (여권 계약 및 입주)</strong>: 등기부등본상 근저당·압류 여부를 확인한 뒤 여권 번호로 계약하고, 입주일에 잔금(보증금의 90%)을 치른 후 열쇠·도어락 비밀번호를 인계받습니다.</li>
            <li><strong>1~2주차 (ARC 신청)</strong>: 하이코리아(HiKorea) 방문 예약 후, 여권으로 작성한 임대차계약서를 체류지 입증서류로 제출해 외국인등록을 신청합니다.</li>
            <li><strong>3~5주차 (실물 ARC 수령)</strong>: 출입국청 방문 또는 등기우편으로 실물 외국인등록증을 수령합니다.</li>
            <li><strong>이사 또는 수령 후 14일 이내 (확정일자 및 체류지 신고)</strong>: 관할 주민센터에 여권, ARC, 계약서 원본을 가지고 방문해 <strong>체류지 변경신고</strong>와 <strong>확정일자</strong>를 받습니다. 보증금 6,000만 원 초과 또는 월세 30만 원 초과 계약이라면 계약일로부터 30일 이내에 주택임대차 계약신고도 함께 진행해야 합니다.</li>
          </ol>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">5. 가장 많이 하는 실수 3가지</h3>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>지인 명의로 대신 계약하기</strong>: 절차가 번거롭다는 이유로 친구 이름으로 계약하면 본인의 체류지 입증에 쓸 수 없을 뿐만 아니라 보증금에 대한 대항력·우선변제권도 인정받지 못합니다.</li>
            <li><strong>14일 신고 기한 넘기기</strong>: 출입국관리법상 체류지 변경신고 기한(14일)을 넘기면 10만 원 이상의 과태료가 부과될 수 있습니다.</li>
            <li><strong>확정일자 누락하기</strong>: 여권 계약 자체는 유효하지만, 보증금을 경매 등에서 우선 돌려받으려면 반드시 전입(체류지 등록)과 확정일자를 모두 갖춰야 합니다.</li>
          </ul>
        </div>
      `,
      ja: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">韓国に入国したばかりの留学生や駐在員から最も多い質問が「外国人登録証（ARC）がまだ届いていないのに賃貸契約はできますか？」というものです。韓国の民法および住宅賃貸借保護法上、<strong>有効なパスポート番号だけで100%合法かつ正式な契約が可能</strong>であり、むしろARC申請のために先に賃貸契約書が必要になります。</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. ARC受け取り前にパスポートで契約する理由</h3>
          <p>出入国・外国人庁でARCを申請する際、必須書類として<strong>居住地立証書類（賃貸契約書または居住宿舎提供確認書）</strong>が求められます。指紋登録からカード発行までは通常3〜4週間かかるため、ほとんどの外国人は入国直後にパスポート番号で契約し、その契約書を使ってARCを申請します。</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. 契約時に必要な書類と資金の準備</h3>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>有効なパスポート原本・ビザ発給確認書</strong>：公認仲介士が標準賃貸借契約書にパスポート番号と生年月日を正確に記載します。</li>
            <li><strong>契約金（通常は保証金の10%）</strong>：契約当日に貸主本人名義の口座へ振り込みます。韓国の銀行口座がまだない場合は、事前に現金や両替を準備し、現金払いの際は必ず領収書（영수증）を受け取ってください。</li>
            <li><strong>直筆サインまたは印鑑</strong>：韓国の法律上、外国人の直筆サインも印鑑と同じ法的効力を持ちます。</li>
            <li><strong>韓国内の連絡先</strong>：管理費の請求や修繕連絡のため、プリペイドSIMなどで韓国の電話番号を用意しておくとスムーズです。</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3. パスポート契約で必ず入れるべき特約条項</h3>
          <p>ARC発行前の契約では、後日手続きで貸主の協力を確実に得られるよう、特約事項（특약사항）に次の一文を入れてもらいましょう。</p>
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 my-3">
            <strong>推奨特約：</strong>「賃貸人は、賃借人の外国人登録証（ARC）発行後、滞留地変更申告および確定日付（확정일자）取得等の行政手続きに協力する。」
          </div>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">4. 入国から保証金保護までのタイムライン</h3>
          <ol class="list-decimal pl-6 space-y-2 text-slate-600">
            <li><strong>1週目（契約・入居）</strong>：登記簿謄本で抵当権の有無を確認したうえでパスポート契約を結び、入居日に残金（保証金の90%）を支払って鍵を受け取ります。</li>
            <li><strong>1〜2週目（ARC申請）</strong>：HiKoreaで訪問予約を取り、パスポートで結んだ契約書を居住証明として提出しARCを申請します。</li>
            <li><strong>3〜5週目（ARC受取）</strong>：窓口または書留郵便で実物のARCカードを受け取ります。</li>
            <li><strong>転居・受取から14日以内（確定日付と住所届）</strong>：管轄の住民センター（주민센터）へパスポート・ARC・契約書原本を持参し、<strong>滞留地変更申告</strong>と<strong>確定日付（확정일자）</strong>を取得します。保証金6,000万ウォン超または月額家賃30万ウォン超の場合は、契約日から30日以内に賃貸借契約申告も必要です。</li>
          </ol>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">5. よくある3つの失敗</h3>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>友人名義で契約すること</strong>：手続きを省くために他人の名義を使うと、自分のARC申請に使えないだけでなく、保証金の法的保護も受けられなくなります。</li>
            <li><strong>14日以内の届出期限を過ぎること</strong>：出入国管理法上、期限を過ぎると10万ウォン以上の過料が科される場合があります。</li>
            <li><strong>確定日付を取り忘れること</strong>：競売時などに保証金を優先回収するには、住所登録と確定日付の両方が必須です。</li>
          </ul>
        </div>
      `,
      "zh-tw": `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">剛入境韓國的留學生或上班族最常問：「還沒拿到外國人登錄證（ARC）能簽正式租屋合約嗎？」依韓國《民法》與《住宅租賃保護法》，<strong>僅憑有效護照號碼即可簽署 100% 合法有效的正式租約</strong>——且申請 ARC 本身就需要租屋合約作為居住證明。</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. 為何需要在領取 ARC 前先用護照簽約？</h3>
          <p>向韓國出入境外國人廳申請 ARC 時，必須檢附<strong>居住地證明文件（租屋合約或住宿提供確認書）</strong>。從按壓指紋到核發實體卡通常需 3～4 週，因此多數外國人都是入境後先以護照簽約，再持合約辦理 ARC。</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. 護照簽約必備文件與資金</h3>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>有效護照正本及簽證文件</strong>：持牌仲介會在《標準住宅租賃合約》上登記您的護照號碼與出生年月日。</li>
            <li><strong>簽約訂金（通常為押金的 10%）</strong>：簽約當日匯入房東本人帳戶。若尚未開立韓國銀行帳戶，請提前備妥韓元現金或完成換匯，現金付款務必索取房東簽名收據（영수증）。</li>
            <li><strong>親筆簽名或印章</strong>：韓國法律上，外籍房客的親筆簽名與印章具有同等效力。</li>
            <li><strong>韓國當地聯絡電話</strong>：建議先準備預付卡門號，方便聯繫管理費與修繕事宜。</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3. 護照簽約建議加註的特約條款</h3>
          <p>建議請仲介在合約「特約事項（특약사항）」中加入以下文字，保障後續登記權益：</p>
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 my-3">
            <strong>建議特約：</strong>「出租人同意於承租人取得外國人登錄證（ARC）後，積極配合辦理滯留地登記及確定日期（확정일자）等相關行政手續。」
          </div>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">4. 入境到押金受保護的完整時間線</h3>
          <ol class="list-decimal pl-6 space-y-2 text-slate-600">
            <li><strong>第 1 週（簽約與入住）</strong>：查驗不動產登記簿謄本（등기부등본）確認無高額抵押後以護照簽約，入住日結清尾款並領取鑰匙。</li>
            <li><strong>第 1～2 週（申請 ARC）</strong>：於 HiKorea 預約辦理，持護照簽署的租約作為住址證明申請 ARC。</li>
            <li><strong>第 3～5 週（領取實體卡）</strong>：親領或透過掛號郵寄收到實體 ARC。</li>
            <li><strong>搬遷或領卡後 14 天內（補登與確權）</strong>：攜帶護照、ARC 與合約正本至轄區居民中心（주민센터），辦理<strong>滯留地變更申報</strong>並加蓋<strong>確定日期（확정일자）</strong>。若押金逾 6,000 萬韓元或月租逾 30 萬韓元，須於簽約後 30 天內完成租賃合約申報。</li>
          </ol>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">5. 常見 3 大錯誤</h3>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>借用親友名義簽約</strong>：不僅無法用於申請自己的 ARC，押金也無法獲得法律優先受償保護。</li>
            <li><strong>超過 14 天未申報住址</strong>：依《出入境管理法》逾期申報可能面臨 10 萬韓元起跳的罰鍰。</li>
            <li><strong>忘記蓋確定日期</strong>：沒有辦理居住登記與確定日期，房屋遭法拍時押金將失去優先受償權。</li>
          </ul>
        </div>
      `,
      vi: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">Câu hỏi phổ biến nhất của người mới đến Hàn Quốc là liệu có thể ký hợp đồng thuê nhà chính thức trước khi có thẻ cư trú ARC hay không. Theo Bộ luật Dân sự và Luật Bảo vệ Thuê nhà Hàn Quốc, <strong>việc ký hợp đồng hợp lệ chỉ bằng số hộ chiếu là hoàn toàn hợp pháp 100%</strong>—thậm chí bạn cần hợp đồng thuê nhà trước để làm giấy tờ chứng minh chỗ ở khi nộp hồ sơ xin thẻ ARC.</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. Vì sao cần ký hợp đồng trước khi có thẻ ARC?</h3>
          <p>Khi nộp hồ sơ xin cấp thẻ ARC tại Cục Xuất nhập cảnh, bạn bắt buộc phải nộp <strong>Giấy chứng minh nơi cư trú</strong> (hợp đồng thuê nhà). Vì thẻ ARC thường mất 3–4 tuần mới được cấp sau khi lấy dấu vân tay, hầu hết du học sinh và người lao động nước ngoài đều ký hợp đồng đầu tiên bằng hộ chiếu.</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. Giấy tờ &amp; tiền bạc cần chuẩn bị khi ký</h3>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>Hộ chiếu gốc còn hạn &amp; giấy xác nhận visa</strong>: Nhân viên môi giới sẽ ghi số hộ chiếu và ngày sinh của bạn vào hợp đồng thuê nhà tiêu chuẩn.</li>
            <li><strong>Tiền đặt cọc giữ nhà (thường là 10% tổng tiền cọc)</strong>: Chuyển trực tiếp vào tài khoản của chủ nhà vào ngày ký. Nếu chưa có tài khoản ngân hàng Hàn Quốc, hãy chuẩn bị tiền mặt và yêu cầu biên nhận (영수증) có chữ ký chủ nhà.</li>
            <li><strong>Chữ ký tay hoặc con dấu</strong>: Tại Hàn Quốc, chữ ký tay của người nước ngoài có giá trị pháp lý tương đương con dấu cá nhân.</li>
            <li><strong>Số điện thoại Hàn Quốc</strong>: Nên chuẩn bị SIM trả trước để nhận thông báo phí quản lý và sửa chữa.</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3. Điều khoản đặc biệt nên thêm khi ký bằng hộ chiếu</h3>
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 my-3">
            <strong>Điều khoản gợi ý:</strong> "Chủ nhà đồng ý hỗ trợ người thuê làm thủ tục đăng ký cư trú (체류지 변경신고) và đóng dấu Ngày Xác Định (확정일자) sau khi người thuê được cấp thẻ ARC."
          </div>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">4. Mốc thời gian từ khi nhập cảnh đến khi bảo vệ tiền cọc</h3>
          <ol class="list-decimal pl-6 space-y-2 text-slate-600">
            <li><strong>Tuần 1 (Ký hợp đồng &amp; dọn vào)</strong>: Kiểm tra Sổ đăng ký bất động sản (등기부등본), ký hợp đồng bằng hộ chiếu và thanh toán phần tiền cọc còn lại (90%) khi nhận chìa khóa.</li>
            <li><strong>Tuần 1–2 (Nộp hồ sơ ARC)</strong>: Đặt lịch trên HiKorea và dùng hợp đồng thuê nhà để làm thủ tục xin cấp thẻ ARC.</li>
            <li><strong>Tuần 3–5 (Nhận thẻ ARC)</strong>: Nhận thẻ cứng trực tiếp hoặc qua bưu điện.</li>
            <li><strong>Trong vòng 14 ngày sau khi chuyển vào hoặc nhận thẻ ARC</strong>: Mang hộ chiếu, thẻ ARC và hợp đồng gốc ra Trung tâm Dân cư (주민센터) để <strong>khai báo nơi cư trú</strong> và xin dấu <strong>Ngày Xác Định (확정일자)</strong>. Nếu tiền cọc trên 60 triệu KRW hoặc tiền thuê trên 300.000 KRW/tháng, cần khai báo hợp đồng thuê nhà trong vòng 30 ngày kể từ ngày ký.</li>
          </ol>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">5. 3 sai lầm cần tránh</h3>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>Nhờ người khác đứng tên hợp đồng</strong>: Bạn sẽ không dùng được hợp đồng đó để làm thẻ ARC và cũng mất quyền bảo vệ pháp lý đối với tiền cọc của mình.</li>
            <li><strong>Quá hạn khai báo 14 ngày</strong>: Theo Luật Quản lý Xuất nhập cảnh, chậm khai báo nơi ở quá 14 ngày có thể bị phạt hành chính từ 100.000 KRW trở lên.</li>
            <li><strong>Quên đóng dấu Ngày Xác Định</strong>: Nếu thiếu bước này, tiền cọc của bạn sẽ không được ưu tiên hoàn trả khi nhà bị phát mãi.</li>
          </ul>
        </div>
      `,
      th: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">คำถามยอดฮิตของคนที่เพิ่งเดินทางมาถึงเกาหลีใต้คือ สามารถเซ็นสัญญาเช่าบ้านก่อนได้รับบัตร ARC ได้หรือไม่ ภายใต้กฎหมายแพ่งและกฎหมายคุ้มครองการเช่าบ้านของเกาหลี <strong>การเซ็นสัญญาเช่าด้วยเลขพาสปอร์ตเพียงอย่างเดียวถือว่าถูกกฎหมาย 100%</strong> และในทางปฏิบัติคุณจำเป็นต้องมีสัญญาเช่าก่อนเพื่อใช้เป็นหลักฐานที่อยู่ในการยื่นขอบัตร ARC</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. ทำไมต้องเซ็นสัญญาก่อนได้รับบัตร ARC?</h3>
          <p>การยื่นขอรับบัตร ARC กับสำนักงานตรวจคนเข้าเมืองต้องใช้<strong>เอกสารยืนยันที่อยู่อาศัย (สัญญาเช่าบ้าน)</strong> เนื่องจากบัตร ARC ใช้เวลาผลิตประมาณ 3–4 สัปดาห์หลังวันสแกนลายนิ้วมือ ชาวต่างชาติเกือบทุกคนจึงเซ็นสัญญาเช่าครั้งแรกด้วยพาสปอร์ตก่อน</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. เอกสารและเงินที่ต้องเตรียมในวันเซ็นสัญญา</h3>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>พาสปอร์ตตัวจริงที่ยังไม่หมดอายุและเอกสารวีซ่า</strong>: นายหน้าที่มีใบอนุญาตจะบันทึกรายละเอียดเลขพาสปอร์ตและวันเกิดลงในสัญญาเช่ามาตรฐาน</li>
            <li><strong>เงินมัดจำทำสัญญา (โดยทั่วไป 10% ของเงินมัดจำทั้งหมด)</strong>: โอนเข้าบัญชีเจ้าของบ้านโดยตรง หากยังไม่มีบัญชีธนาคารเกาหลี ให้เตรียมเงินสดและขอใบเสร็จรับเงิน (영수증) ที่มีลายเซ็นเจ้าของบ้าน</li>
            <li><strong>ลายมือชื่อหรือตราประทับ</strong>: ในเกาหลี ลายเซ็นของชาวต่างชาติมีผลผูกพันทางกฎหมายเทียบเท่าตราประทับส่วนตัว</li>
            <li><strong>เบอร์โทรศัพท์เกาหลี</strong>: แนะนำให้เปิดซิมชั่วคราวไว้สำหรับรับแจ้งค่าส่วนกลางและติดต่อเรื่องซ่อมแซม</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3. ข้อตกลงพิเศษ (특약사항) ที่ควรระบุเมื่อใช้พาสปอร์ตเซ็นสัญญา</h3>
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 my-3">
            <strong>ข้อความแนะนำ:</strong> "ผู้ให้เช่ายินยอมให้ความร่วมมือในการแจ้งที่อยู่ (체류지 변경신고) และประทับตราวันที่แน่นอน (확정일자) หลังจากผู้เช่าได้รับบัตร ARC เรียบร้อยแล้ว"
          </div>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">4. ไทม์ไลน์ตั้งแต่เข้าประเทศจนถึงการคุ้มครองเงินมัดจำ</h3>
          <ol class="list-decimal pl-6 space-y-2 text-slate-600">
            <li><strong>สัปดาห์ที่ 1 (เซ็นสัญญาและย้ายเข้า)</strong>: ตรวจสอบโฉนดทะเบียนบ้าน (등기부등본) เซ็นสัญญาด้วยพาสปอร์ต และจ่ายเงินมัดจำส่วนที่เหลือ 90% ในวันรับกุญแจ</li>
            <li><strong>สัปดาห์ที่ 1–2 (ยื่นขอ ARC)</strong>: จองคิวผ่าน HiKorea และนำสัญญาเช่าไปยื่นประกอบการขอบัตร ARC</li>
            <li><strong>สัปดาห์ที่ 3–5 (รับบัตร ARC)</strong>: รับบัตรตัวจริงที่สำนักงาน ตม. หรือทางไปรษณีย์</li>
            <li><strong>ภายใน 14 วันหลังย้ายเข้าหรือรับบัตร ARC</strong>: นำพาสปอร์ต บัตร ARC และสัญญาเช่าตัวจริงไปที่สำนักงานเขต (주민센터) เพื่อ<strong>แจ้งย้ายที่อยู่</strong>และขอรับ<strong>ตราประทับวันที่แน่นอน (확정일자)</strong> หากเงินมัดจำเกิน 60 ล้านวอนหรือค่าเช่าเกิน 300,000 วอน/เดือน ต้องแจ้งสัญญาเช่าภายใน 30 วันนับจากวันเซ็นสัญญาด้วย</li>
          </ol>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">5. 3 ข้อผิดพลาดที่ควรหลีกเลี่ยง</h3>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>ใช้ชื่อเพื่อนเซ็นสัญญาแทน</strong>: นอกจากจะใช้ยื่นขอ ARC ของตัวเองไม่ได้แล้ว ยังเสียสิทธิความคุ้มครองเงินมัดจำตามกฎหมายด้วย</li>
            <li><strong>ปล่อยให้เกินกำหนดแจ้งที่อยู่ 14 วัน</strong>: ตามกฎหมายคนเข้าเมือง อาจถูกปรับทางปกครองเริ่มต้น 100,000 วอน</li>
            <li><strong>ลืมประทับตราวันที่แน่นอน</strong>: หากไม่มีการแจ้งที่อยู่และตราประทับวันที่แน่นอน เงินมัดจำจะไม่ได้รับสิทธิคืนเป็นลำดับต้นๆ หากบ้านถูกขายทอดตลาด</li>
          </ul>
        </div>
      `
    }
  },
  {
    id: "preventing-jeonse-scams",
    category: "safety",
    tags: ["Scam Prevention", "Registry Check", "Due Diligence"],
    readTime: 9,
    publishDate: "2026-03-01",
    author: {
      name: "SafeRent Korea Taskforce",
      role: "Legal & Consumer Defense"
    },
    accentColor: "from-red-600 to-rose-800",
    title: {
      en: "Jeonse Fraud (깡통전세) and Lease Scams: 5 Must-Check Steps Before Paying Any Deposit",
      zh: "警惕‘空罐全租’与租房诈骗：支付任何押金前必须核查的5大步骤",
      ko: "깡통전세 및 임대차 사기 예방: 보증금 송금 전 반드시 확인해야 할 5단계",
      ja: "「カンチョンセ詐欺」を防ぐ：保証金を送金する前に必ず確認すべき5つの防衛策",
      "zh-tw": "防範「空罐全租」與租屋詐騙：匯出押金前必查的 5 大步驟",
      vi: "Phòng tránh lừa đảo Jeonse (깡통전세): 5 bước kiểm tra bắt buộc trước khi chuyển cọc",
      th: "ป้องกันกลโกง Kkangtong Jeonse: 5 ขั้นตอนที่ต้องตรวจเช็กก่อนโอนเงินมัดจำ"
    },
    excerpt: {
      en: "Protect your hard-earned savings. Learn how to verify the certified real estate register (등기부등본) and spot unauthorized subleases.",
      zh: "手把手教你读懂韩国不动产登记簿（등기부등본），排查房屋最高抵押负债额，严查防范二房东私自转租卷款跑路。",
      ko: "등기부등본 갑구의 실소유자 일치 여부와 을구의 근저당 채무비율 계산법, 불법 전대차 방지법을 정리했습니다.",
      ja: "不動産登記簿謄本（カプク・ウルク）の確認方法、建物の担保負債比率の計算式、無断転貸トラブルを防ぐ手順を徹底解説。",
      "zh-tw": "手把手教您看懂韓國不動產登記簿謄本（등기부등본），計算抵押負債比例並防範二房東私下轉租。",
      vi: "Bảo vệ tiền tiết kiệm của bạn: học cách kiểm tra Sổ đăng ký bất động sản (등기부등본) và phát hiện sang nhượng trái phép.",
      th: "ปกป้องเงินมัดจำของคุณด้วยการตรวจเอกสารทะเบียนอสังหาฯ (등기부등본) และวิธีสังเกตการเช่าช่วงผิดกฎหมาย"
    },
    content: {
      en: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">Protecting your rental deposit starts before you transfer a single won. Always verify a fresh <strong>Certified Real Estate Register (등기부등본)</strong> issued on the exact day of signing and balance payment.</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">Step 1: Verify Gap-gu (갑구 - Ownership Section)</h3>
          <p>Check that the legal owner's name and partial resident number in Gap-gu match the landlord's ID and the bank account receiving your deposit 100%. Never wire a deposit to an unverified third party.</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">Step 2: Check Eul-gu (을구 - Mortgage &amp; Debt Ratio)</h3>
          <p>Add the maximum mortgage claim amount in Eul-gu plus all existing tenant deposits in the building. If that combined figure exceeds 70% of the building's market value, treat it as high-risk and walk away.</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">Step 3: Avoid Unauthorized Subleases</h3>
          <p>Never sign an informal room takeover without the actual building owner's written consent and official contract verification.</p>
        </div>
      `,
      zh: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">守护韩国租房押金的第一步，是在转账前查验签约及尾款当日最新打印的<strong>《不动产登记簿（등기부등본）》</strong>。</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">第一步：核实甲区（갑구 - 房屋所有权）</h3>
          <p>确认甲区登记的产权人姓名与身份证信息，与接收押金的银行账户名 100% 一致。切勿将押金转入未经核实的第三方个人账户。</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">第二步：排查乙区（을구 - 抵押权与负债率）</h3>
          <p>将乙区登记的最高抵押债权额与整栋楼现有租户押金总额相加，若超过房屋市场价的 70%，则存在“空罐全租”暴雷风险，建议果断避开。</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">第三步：拒绝无权转租</h3>
          <p>切勿轻信未取得大房东书面同意的口头或私下二手转租，务必核验原始产权文件。</p>
        </div>
      `,
      ko: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">소중한 보증금을 지키기 위해서는 계약 당일 아침 발급된 <strong>등기부등본</strong>을 반드시 확인해야 합니다.</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1단계: 갑구(소유권) 확인</h3>
          <p>등기부등본 갑구에 적힌 실소유자의 성명 및 주민등록번호 앞자리가 보증금을 입금받는 은행 계좌 예금주와 100% 일치해야 합니다.</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2단계: 을구(근저당권) 부채 비율</h3>
          <p>근저당권 채권최고액과 건물 내 모든 세입자 보증금의 합이 매매 시세의 70%를 초과하는 건물은 위험하므로 피해야 합니다.</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3단계: 선순위 임차인 보증금 합계 확인 (다가구주택 주의)</h3>
          <p>원룸 건물이 통째로 한 집주인 소유인 다가구주택은 나보다 먼저 들어온 세입자들의 보증금 합계를 반드시 공인중개사의 '중개대상물 확인·설명서'로 확인해야 합니다.</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">4단계: 임대인 국세·지방세 체납 여부</h3>
          <p>계약 전 임대인의 동의를 받아 미납 국세·지방세 열람을 요청하거나 계약서 특약으로 세금 체납이 없음을 확인하세요. 미납 세금은 보증금보다 우선 징수될 수 있습니다.</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">5단계: 불법 전대차 및 대리계약 검증</h3>
          <p>집주인이 아닌 제3자나 기존 세입자와 계약할 때는 임대인의 인감도장이 날인된 위임장과 인감증명서, 집주인 직접 통화·동의서를 반드시 확인하세요.</p>
        </div>
      `,
      ja: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">大切な保証金を失わないために、契約当日の朝に発行された最新の<strong>登記簿謄本（등기부등본）</strong>を必ず確認しましょう。</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. 甲区（所有権）の確認</h3>
          <p>登記簿の甲区（カプク）に記載された所有者名と、保証金を振り込む銀行口座の名義人が100%一致しているか確認します。</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. 乙区（抵当権）の負債比率</h3>
          <p>銀行融資などの抵当権設定額と入居者の保証金の合計が、物件相場の70%を超えている場合は危険物件として契約を避けるべきです。</p>
        </div>
      `,
      "zh-tw": `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">守護韓國租屋押金的第一步，是在匯款前核對簽約及尾款當日最新列印的<strong>《不動產登記簿謄本（등기부등본）》</strong>。</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">第一步：核對甲區（갑구 - 所有權）</h3>
          <p>確認甲區登記的所有權人姓名與身分證字號，和接收押金的銀行帳戶戶名 100% 一致，切勿將押金匯給未經核實的第三方帳戶。</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">第二步：檢查乙區（을구 - 抵押權與負債比）</h3>
          <p>將乙區的最高抵押債權額加上整棟大樓現有租客押金總和，若超過房屋市價 70%，即屬高風險物件，建議果斷放棄。</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">第三步：拒絕未授權二房東轉租</h3>
          <p>切勿輕信未取得屋主書面同意的口頭或私下轉租，務必核對原始產權文件。</p>
        </div>
      `,
      vi: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">Bước đầu tiên để bảo vệ tiền cọc là kiểm tra <strong>Sổ đăng ký bất động sản (등기부등본)</strong> bản cấp mới ngay trong ngày ký hợp đồng và ngày chuyển tiền.</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">Bước 1: Kiểm tra mục Gap-gu (갑구 - Quyền sở hữu)</h3>
          <p>Đảm bảo tên chủ sở hữu hợp pháp trên Gap-gu khớp 100% với giấy tờ tùy thân và chủ tài khoản ngân hàng nhận tiền cọc của bạn.</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">Bước 2: Kiểm tra mục Eul-gu (을구 - Thế chấp &amp; Tỷ lệ nợ)</h3>
          <p>Cộng tổng nợ thế chấp ở Eul-gu và tổng tiền cọc các phòng khác trong tòa nhà; nếu vượt quá 70% giá trị thị trường của tòa nhà thì nên tránh thuê.</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">Bước 3: Tránh sang nhượng trái phép</h3>
          <p>Không bao giờ nhận sang phòng nếu không có xác nhận bằng văn bản của chủ sở hữu thực sự của tòa nhà.</p>
        </div>
      `,
      th: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">การปกป้องเงินมัดจำเริ่มจากการตรวจสอบ <strong>เอกสารทะเบียนอสังหาริมทรัพย์ (등기부등본)</strong> ฉบับล่าสุดที่ออกในวันทำสัญญาและวันโอนเงินจริง</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">ขั้นที่ 1: ตรวจสอบส่วน Gap-gu (갑구 - กรรมสิทธิ์)</h3>
          <p>ตรวจสอบให้แน่ใจว่าชื่อเจ้าของกรรมสิทธิ์ใน Gap-gu ตรงกับบัตรประชาชนและชื่อบัญชีธนาคารผู้รับเงินมัดจำ 100%</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">ขั้นที่ 2: ตรวจสอบส่วน Eul-gu (을구 - ภาระจำนอง)</h3>
          <p>นำยอดจำนองสูงสุดใน Eul-gu รวมกับเงินมัดจำของผู้เช่าทั้งหมดในอาคาร หากเกิน 70% ของราคาประเมินตลาด ถือว่าเสี่ยงสูงและควรหลีกเลี่ยง</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">ขั้นที่ 3: หลีกเลี่ยงการเช่าช่วงผิดกฎหมาย</h3>
          <p>ห้ามทำสัญญาเช่าช่วงต่อจากคนรู้จักโดยไม่มีหนังสือยินยอมเป็นลายลักษณ์อักษรจากเจ้าของตึกตัวจริง</p>
        </div>
      `
    }
  },
  {
    id: "fixed-date-and-address-registration",
    category: "safety",
    tags: ["Fixed Date", "Jeonip Singo", "Deposit Priority", "Community Center"],
    readTime: 6,
    publishDate: "2026-02-25",
    author: {
      name: "Min-jun Kim",
      role: "Housing Rights Advocate"
    },
    accentColor: "from-teal-600 to-emerald-800",
    title: {
      en: "Step-by-Step Guide: How to Get 확정일자 (Fixed Date) and Complete 전입신고",
      zh: "保卫押金的法定护盾：手把手教你办理‘确定日字（확정일자）’与‘转入申报’",
      ko: "보증금 보호의 핵심: 입주 당일 확정일자 받는 법과 체류지 변경신고(전입신고)",
      ja: "保証金を守る鉄則：入居当日の「確定日付（ファクチョンイルチャ）」取得と転入届の手順",
      "zh-tw": "保衛押金的法定護盾：入住當天「確定日期（확정일자）」與地址申報教學",
      vi: "Hướng dẫn từng bước: Xin dấu 확정일자 (Ngày Xác Định) và đăng ký cư trú 전입신고",
      th: "คู่มือทีละขั้น: วิธีขอตราวันที่แน่นอน (확정일자) และแจ้งย้ายที่อยู่ (전입신고)"
    },
    excerpt: {
      en: "The two most crucial administrative steps you must take on move-in day. Why this grants you legal preferential repayment rights if the building is auctioned.",
      zh: "入住当天务必完成的两项法定手续！为何这直接决定了房屋面临拍卖时，你是否享有全额追回押金的优先受偿权。",
      ko: "입주 당일 주민센터에서 받는 확정일자가 왜 외국인의 보증금 우선변제권에 결정적인지, 방문 절차와 필요 서류를 안내합니다.",
      ja: "鍵を受け取った当日に住民センターへ行くべき理由。競売時にも保証金を最優先で回収できる「優先弁済権」の取得方法。",
      "zh-tw": "入住當天必須完成的兩項法定手續！說明為何這決定了房屋遭拍賣時您是否享有優先受償權。",
      vi: "Hai thủ tục hành chính quan trọng nhất trong ngày nhận nhà để xác lập quyền ưu tiên hoàn trả tiền cọc theo luật Hàn Quốc.",
      th: "สองขั้นตอนทางราชการที่สำคัญที่สุดในวันย้ายเข้า เพื่อรับสิทธิได้รับเงินมัดจำคืนก่อนหากอาคารถูกประมูลขายทอดตลาด"
    },
    content: {
      en: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">Paying your deposit and signing a lease alone does not automatically grant you legal <strong>Opposing Power (대항력)</strong> or <strong>Preferential Repayment Rights (우선변제권)</strong> against third-party creditors.</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">What is the Fixed Date (확정일자)?</h3>
          <p>An official date stamp issued by your local Community Center (주민센터) or court registry office on your original lease contract. Combined with moving in and registering your address, it places your deposit ahead of later mortgages if the property is auctioned.</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">Move-In Day Checklist</h3>
          <ul class="list-disc pl-6 space-y-1 text-slate-600">
            <li>Bring your original signed lease contract, passport/ARC, and a small stamp fee (approx. 600 KRW).</li>
            <li>Complete your residence registration (전입신고 / 체류지 변경신고) on the same day you receive your keys.</li>
          </ul>
        </div>
      `,
      zh: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">即使签署了租房合同并付清押金，若未完成法定登记手续，仍无法对抗第三方债权人，也无法获得法律赋予的<strong>对抗力（대항력）</strong>与<strong>优先受偿权（우선변제권）</strong>。</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">什么是“确定日期（확정일자）”？</h3>
          <p>由辖区居民中心或法院登记所在租赁合同原件上加盖的官方日期印章，用以公证合同存在的准确日期。配合实际入住与住址申报，万一房屋日后被司法拍卖，你的押金将优先于后顺位抵押权获得清偿。</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">入住当天办理要点</h3>
          <ul class="list-disc pl-6 space-y-1 text-slate-600">
            <li>携带租赁合同原件、护照或外国人登录证，以及约 600 韩元手续费前往居民中心。</li>
            <li>领取钥匙入住当日即刻同步完成住址变更/转入申报与确定日期加盖。</li>
          </ul>
        </div>
      `,
      ko: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">임대차 계약을 맺고 잔금을 치렀더라도 법적인 <strong>대항력</strong>과 <strong>우선변제권</strong>을 취득하지 않으면 제3자 채권자에게 대항할 수 없습니다.</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">확정일자(確定日字)란?</h3>
          <p>주민센터에서 임대차계약서 원본에 날짜 도장을 찍어주는 것으로, 해당 날짜에 계약이 존재했음을 공적으로 증명합니다. 훗날 건물이 경매로 넘어가더라도 후순위 근저당권자보다 보증금을 먼저 배당받을 수 있는 법적 방패가 됩니다.</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">외국인 체류지 변경신고(전입신고) 절차</h3>
          <ul class="list-disc pl-6 space-y-1 text-slate-600">
            <li><strong>신고 기한:</strong> 이사한 날로부터 <strong>14일 이내</strong> (기한 초과 시 출입국관리법상 과태료 부과 가능)</li>
            <li><strong>방문 장소:</strong> 새로운 주소지 관할 시·군·구청 또는 읍·면·동 주민센터(행정복지센터), 또는 하이코리아(HiKorea) 온라인 신고</li>
            <li><strong>준비 서류:</strong> 여권, 외국인등록증(ARC), 임대차계약서 원본, 수수료(확정일자 약 600원)</li>
          </ul>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">대항력 발생 시점 주의사항</h3>
          <p>주택 인도(실제 입주)와 전입신고를 마친 <strong>다음 날 0시</strong>부터 대항력이 생깁니다. 따라서 계약 특약에 '잔금 지급 다음 날까지 집주인이 추가 근저당을 설정하지 않는다'는 조항을 함께 넣어야 안전합니다.</p>
        </div>
      `,
      ja: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">契約を結び残金を支払っただけでは、法律上の<strong>対抗力</strong>と<strong>優先弁済権</strong>は発生しません。</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">「確定日付（ファクチョンイルチャ）」とは？</h3>
          <p>管轄の住民センター（주민센터）で契約書原本に公印を押してもらう公証手続きです。手数料約600ウォンで即日発行され、万が一物件が差し押さえられても保証金を最優先で保護できます。</p>
        </div>
      `,
      "zh-tw": `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">即使已簽約並付清押金，若未完成法定登記手續，仍無法取得法律賦予的<strong>對抗力（대항력）</strong>與<strong>優先受償權（우선변제권）</strong>。</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">什麼是「確定日期（확정일자）」？</h3>
          <p>由轄區居民中心或法院登記處於合約正本上加蓋官方日期印章，配合實際入住與住址申報，若房屋日後遭法拍，您的押金受償順位將優先於後順位抵押權。</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">入住當天辦理清單</h3>
          <ul class="list-disc pl-6 space-y-1 text-slate-600">
            <li>攜帶租賃合約正本、護照或 ARC 與約 600 韓元手續費前往居民中心。</li>
            <li>領取鑰匙當日同步完成住址變更申報與確定日期加蓋（外國人須於搬家後 14 天內申報）。</li>
          </ul>
        </div>
      `,
      vi: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">Chỉ ký hợp đồng và đóng tiền cọc chưa đủ để tạo lập <strong>Quyền đối kháng (대항력)</strong> và <strong>Quyền ưu tiên hoàn trả (우선변제권)</strong> trước chủ nợ thứ ba.</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">Ngày Xác Định (확정일자) là gì?</h3>
          <p>Con dấu ngày chính thức do Trung tâm Dân cư (주민센터) đóng lên bản gốc hợp đồng, giúp tiền cọc của bạn xếp trước các khoản thế chấp phát sinh sau nếu nhà bị đấu giá.</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">Việc cần làm ngay ngày chuyển vào</h3>
          <ul class="list-disc pl-6 space-y-1 text-slate-600">
            <li>Mang bản gốc hợp đồng, hộ chiếu/ARC và lệ phí nhỏ (khoảng 600 KRW) đến Trung tâm Dân cư.</li>
            <li>Hoàn tất đăng ký cư trú (전입신고 / 체류지 변경신고) ngay trong ngày nhận chìa khóa (muộn nhất trong 14 ngày).</li>
          </ul>
        </div>
      `,
      th: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">การเซ็นสัญญาและจ่ายมัดจำอย่างเดียวยังไม่ทำให้เกิด <strong>สิทธิยันบุคคลภายนอก (대항력)</strong> และ <strong>สิทธิได้รับเงินคืนก่อน (우선변제권)</strong></p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">ตราวันที่แน่นอน (확정일자) คืออะไร?</h3>
          <p>ตราประทับวันที่อย่างเป็นทางการจากสำนักงานเขต (주민센터) บนสัญญาเช่าฉบับจริง เมื่อทำควบคู่กับการเข้าอยู่จริงและแจ้งย้ายที่อยู่ จะทำให้เงินมัดจำของคุณมีลำดับสิทธิเหนือกว่าหนี้จำนองที่เกิดขึ้นภายหลัง</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">เช็กลิสต์วันย้ายเข้า</h3>
          <ul class="list-disc pl-6 space-y-1 text-slate-600">
            <li>นำสัญญาเช่าฉบับจริง พาสปอร์ต/ARC และค่าธรรมเนียมประมาณ 600 วอนไปที่สำนักงานเขต</li>
            <li>แจ้งเปลี่ยนที่อยู่ (전입신고 / 체류지 변경신고) ทันทีในวันรับกุญแจ (หรือภายใน 14 วันตามกฎหมาย)</li>
          </ul>
        </div>
      `
    }
  },
  {
    id: "living-bills-trash-wifi",
    category: "living",
    tags: ["Trash Separation", "Utility Bills", "Internet", "Move-in Hacks"],
    readTime: 7,
    publishDate: "2026-11-30",
    author: {
      name: "Hannah Lee",
      role: "Expat Life & Logistics Specialist"
    },
    accentColor: "from-sky-600 to-indigo-800",
    title: {
      en: "Living in Korea 101: Trash Separation, Utility Bills, and Wi-Fi Installation",
      zh: "韩国独居生活指南：垃圾分类（标准袋）、水电燃气缴费及宽带报装",
      ko: "한국 생활 정착 101: 종량제 쓰레기 배출법, 공과금 납부 및 인터넷 설치 팁",
      ja: "韓国一人暮らし完全攻略：ゴミ分別（指定ゴミ袋）・光熱費の支払い・Wi-Fi開通",
      "zh-tw": "韓國獨居生活指南：專用垃圾袋分類、水電瓦斯繳費與網路申辦",
      vi: "Sống tại Hàn Quốc 101: Phân loại rác, đóng hóa đơn điện nước và lắp Wi-Fi",
      th: "การใช้ชีวิตในเกาหลี 101: การแยกขยะ จ่ายบิลค่าน้ำค่าไฟ และติดตั้ง Wi-Fi"
    },
    excerpt: {
      en: "Fines for throwing garbage in regular bags can exceed 100,000 KRW. Master Korea's volume-rate waste system, paying gas bills via mobile banking, and fast internet setup.",
      zh: "用错垃圾袋可能面临高达 10~30 万韩元的巨额罚款！详解韩国计量垃圾袋购买使用、便利店缴纳公课金与家庭宽带开通全套攻略。",
      ko: "일반 비닐봉투 무단투기 시 최대 10만 원 이상의 과태료 부과! 종량제 봉투 구매법, 공과금 가상계좌·편의점 납부법, 인터넷 설치 팁을 정리했습니다.",
      ja: "指定袋を使わないと10万ウォン以上の過料も！従量制ゴミ袋の買い方、コンビニ・アプリでの公共料金支払い、ネット開通のコツ。",
      "zh-tw": "用錯垃圾袋可能面臨 10 萬韓元以上罰款！完整整理韓國專用垃圾袋購買、超商繳費與網路安裝重點。",
      vi: "Vứt rác sai túi quy định có thể bị phạt trên 100.000 KRW. Nắm vững cách mua túi rác theo quận, thanh toán hóa đơn và lắp mạng nhanh chóng.",
      th: "ทิ้งขยะไม่ใช้ถุงขยะเทศบาลอาจถูกปรับเกิน 100,000 วอน! เรียนรู้วิธีซื้อถุงขยะตามเขต จ่ายบิลผ่านแอป/ร้านสะดวกซื้อ และติดตั้งอินเทอร์เน็ต"
    },
    content: {
      en: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">Moving into your first Korean apartment comes with a steep learning curve for daily logistics—especially Korea's strict volume-rate trash sorting, utility meter transfers, and internet contracts. Mastering these rules in your first week will save you from 100,000+ KRW municipal fines and surprise utility bills.</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. Trash Separation &amp; Volume-Rate Bags (종량제 봉투)</h3>
          <p>In South Korea, you cannot throw general household trash in ordinary plastic shopping bags. You must buy <strong>district-specific volume-rate bags (종량제 봉투)</strong> at any local convenience store or supermarket (typically 10L or 20L white/light-blue bags for general waste, and 2L–5L yellow/pink bags for food waste).</p>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>Food Waste (음식물 쓰레기)</strong>: Only soft food scraps that animals could eat. <strong>Chicken/pork bones, clam shells, eggshells, onion/garlic skins, hard fruit pits, and tea bags</strong> go into <strong>General Waste</strong>, not food waste!</li>
            <li><strong>Recyclables (분리수거)</strong>: Rinse plastic containers, glass bottles, cans, and vinyl/film bags, flatten cardboard boxes, and place them in the building's designated recycling bins on collection days.</li>
            <li><strong>Bulky Waste (대형폐기물)</strong>: Throwing away a suitcase, chair, or mattress requires purchasing a disposal sticker online (via your district office website or the "빼기 / 여기도" app) before placing it outside.</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. Utility Bills (공과금) &amp; Move-In Meter Checks</h3>
          <p>Electricity (한국전력), City Gas (도시가스), and Water are billed monthly—unless water/internet are bundled into your building management fee (관리비).</p>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>Day 1 Meter Photo</strong>: On move-in day, photograph the gas, electric, and water meters and call the local City Gas customer center to register your move-in reading so you are never charged for the previous tenant's usage.</li>
            <li><strong>Easy Payment</strong>: Every paper bill prints a personal virtual bank account number for mobile banking transfers. You can also scan the QR/barcode using KakaoPay/Toss or pay by card/cash at any 24-hour convenience store.</li>
            <li><strong>Winter Ondol Heating Tip</strong>: In winter, never turn the boiler completely off when leaving for a few days (pipes can freeze and burst). Use <strong>"Away Mode" (외출 모드)</strong> or keep it at 15–17°C to prevent both freezing and sky-high gas bills.</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3. Home Internet &amp; Wi-Fi Setup</h3>
          <p>Before ordering internet, check your room's wall port and ask your landlord whether <strong>building-wide internet is already included in your management fee</strong>. Many studios and officetels include free Wi-Fi (you only need to plug in your own router).</p>
          <p>If you need a separate contract with KT, SK Broadband, or LG U+, note that standard promotional rates require a <strong>3-year contract</strong> (with early cancellation penalties) and an ARC. If you are staying for only 1–2 semesters, look for <strong>1-year plans, no-contract student Wi-Fi packages, or portable pocket Wi-Fi / unlimited SIM data</strong>.</p>
        </div>
      `,
      zh: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">刚搬进韩国的公寓或单间，最容易让人手忙脚乱的就是严格的垃圾分类、水电燃气过户以及宽带安装。入住第一周掌握这套规则，就能避免 10 万韩元以上的罚款和莫名其妙的账单。</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. 计量垃圾袋制度（종량제 봉투）与分类要点</h3>
          <p>在韩国不能用普通塑料袋扔生活垃圾，必须在小区附近的便利店或超市购买<strong>所在行政区专用的计量垃圾袋</strong>（一般垃圾多为 10L/20L 白色或浅蓝色袋，食物垃圾为 2L~5L 黄色或粉色袋）。</p>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>食物垃圾（음식물 쓰레기）误区</strong>：只有柔软可腐烂的剩菜才算食物垃圾。<strong>鸡骨头、猪骨、贝壳、鸡蛋壳、洋葱皮、大蒜皮、硬果核及茶包</strong>必须装入<strong>一般垃圾袋</strong>！</li>
            <li><strong>可回收物（분리수거）</strong>：塑料瓶、玻璃瓶、易拉罐、快递纸箱需清洗压扁后，按大楼指定日期分类投放到回收区。</li>
            <li><strong>大件垃圾（대형폐기물）</strong>：丢弃行李箱、椅子或床垫前，需通过区政府网站或“빼기”等 App 缴费申请废弃物贴纸后才能放到楼下。</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. 水电燃气缴费（공과금）与入住抄表</h3>
          <p>除非管理费已包含水费或网费，否则电费（韩国电力）、城市燃气（도시가스）和水费每月按实际用量单独出账。</p>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>入住当天拍照抄表</strong>：搬入第一天务必拍下燃气表、电表和水表读数，并联系所在区域的城市燃气客服中心办理入住登记（전입 정산），防止前任租客的欠费算到自己头上。</li>
            <li><strong>便捷缴费方式</strong>：纸质账单上印有专属虚拟银行账号，可直接用手机银行转账；也可使用 KakaoPay / Toss 扫码，或直接拿到 24 小时便利店收银台刷卡/现金支付。</li>
            <li><strong>冬季地暖省钱技巧</strong>：冬天短途外出时切勿彻底关闭锅炉（容易冻裂水管），建议调至<strong>“外出模式（외출）”</strong>或保持 15~17°C，既防冻又省燃气费。</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3. 家庭宽带与 Wi-Fi 安装注意事项</h3>
          <p>签约前先向房东或中介确认<strong>管理费里是否已包含大楼宽带</strong>——许多韩国单间和商住公寓只需自己买一个路由器插上网线即可使用。</p>
          <p>如需单独办理 KT、SKB 或 LG U+ 宽带，请注意低价套餐通常绑定 <strong>3 年合约</strong>（提前解约需付高额违约金），且一般需要外国人登录证（ARC）。如果只住半年到一年，建议选择 1 年期套餐、免合约校园宽带或大流量手机卡共享热点。</p>
        </div>
      `,
      ko: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">한국에서 자취를 시작할 때 가장 먼저 부딪히는 현실적인 문제는 엄격한 쓰레기 분리배출, 공과금 정산, 그리고 인터넷 개통입니다. 입주 첫 주에 기본 규칙만 익혀두면 과태료 부과나 이전 세입자 요금 떠안기 같은 실수를 막을 수 있습니다.</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. 종량제 봉투와 분리배출 핵심 규칙</h3>
          <p>한국에서는 일반 비닐봉투에 쓰레기를 버리면 무단투기로 간주되어 10만 원 이상의 과태료가 부과될 수 있습니다. 반드시 편의점이나 마트에서 <strong>거주지 자치구(시·구) 이름이 적힌 종량제 봉투</strong>를 구매해 배출해야 합니다.</p>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>음식물 쓰레기 vs 일반 쓰레기</strong>: 헷갈리기 쉬운 <strong>닭뼈·돼지뼈, 조개·게 껍데기, 달걀 껍데기, 양파·마늘 껍질, 과일 씨앗, 티백</strong>은 음식물이 아니라 반드시 <strong>일반 종량제 봉투</strong>에 버려야 합니다.</li>
            <li><strong>재활용품(분리수거)</strong>: 페트병·캔·유리병은 내용물을 비우고 헹군 뒤 라벨을 제거해 배출하며, 택배 상자는 테이프와 송장을 떼어 접어서 지정된 요일·장소에 내놓습니다.</li>
            <li><strong>대형폐기물</strong>: 캐리어, 의자, 매트리스 등 큰 물건은 관할 구청 홈페이지나 ‘빼기’ 앱 등에서 수수료를 결제해 배출 번호를 부착한 뒤 버려야 합니다.</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. 공과금(전기·가스·수도) 정산 및 납부 팁</h3>
          <p>관리비에 수도·인터넷이 포함된 원룸이 많지만, 전기요금(한국전력)과 도시가스는 계량기 사용량에 따라 별도 고지되는 경우가 대부분입니다.</p>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>입주 당일 계량기 사진 &amp; 도시가스 전입 신고</strong>: 이사 첫날 가스·전기·수도 계량기 숫자를 사진으로 찍어두고, 관할 도시가스 고객센터에 전화해 입주일 기준 검침 정산을 요청하면 이전 세입자 요금이 합산되는 일을 방지할 수 있습니다.</li>
            <li><strong>간편 납부</strong>: 종이 고지서 하단의 가상계좌로 계좌이체하거나, 카카오페이·토스 QR 스캔, 또는 가까운 24시간 편의점 계산대에서 바코드로 바로 납부할 수 있습니다.</li>
            <li><strong>겨울철 보일러 관리</strong>: 겨울에 며칠 집을 비울 때 보일러를 완전히 끄면 동파 위험이 큽니다. <strong>‘외출 모드’</strong>를 사용하거나 실내 온도를 15~17도로 유지하는 것이 안전하고 난방비도 절약됩니다.</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3. 인터넷·Wi-Fi 개통 시 주의사항</h3>
          <p>먼저 건물 관리비에 공용 인터넷이 포함되어 있는지 확인하세요. 원룸·오피스텔 상당수는 벽면 랜포트에 개인 공유기만 연결하면 바로 사용할 수 있습니다.</p>
          <p>별도로 KT·SK브로드밴드·LG U+에 가입해야 한다면 대부분 <strong>3년 약정</strong> 기준 요금이며 중도 해지 시 위약금이 발생합니다. 1년 미만 교환학생·단기 체류자라면 1년 약정 상품, 무약정 인터넷, 또는 데이터 무제한 요금제(테더링)를 비교해 선택하는 것이 유리합니다.</p>
        </div>
      `,
      ja: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">韓国で一人暮らしを始める際、最初に戸惑いやすいのが厳格なゴミ分別、光熱費の名義変更・支払い、そしてインターネット回線の開通です。入居1週目に基本ルールを押さえておけば、過料や思わぬ請求を防げます。</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. 従量制ゴミ袋（종량제 봉투）と分別のコツ</h3>
          <p>韓国では一般的なレジ袋でゴミを出すと10万ウォン以上の過料が科される場合があります。必ずコンビニやスーパーで<strong>居住区の指定ゴミ袋</strong>を購入してください。</p>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>生ゴミに入れてはいけないもの</strong>：<strong>鶏・豚の骨、貝殻、卵の殻、玉ねぎ・ニンニクの皮、硬い果物の種、ティーバッグ</strong>は生ゴミではなく<strong>一般ゴミ袋</strong>へ捨てます。</li>
            <li><strong>資源ゴミ（분리수거）</strong>：ペットボトルや缶、段ボールは中を洗う・ラベルを剥がす・畳むなどして、建物の指定日に分別回収場へ出します。</li>
            <li><strong>粗大ゴミ</strong>：スーツケースや家具などを捨てる際は、区役所サイトや専用アプリで手数料を支払い、受付番号を貼って出します。</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. 公共料金（電気・ガス・水道）の確認と支払い</h3>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>入居当日のメーター撮影</strong>：入居初日に電気・ガス・水道のメーターを写真に撮り、都市ガス顧客センターへ入居日精算の連絡を入れると、前入居者の未払い分が合算されるのを防げます。</li>
            <li><strong>簡単な支払い方法</strong>：請求書に記載の専用仮想口座への振込、KakaoPay/TossでのQR決済、または24時間コンビニのレジでのバーコード決済が可能です。</li>
            <li><strong>冬のオンドル管理</strong>：冬季に数日家を空ける際、ボイラーを完全に切ると水道管が凍結する恐れがあります。<strong>「外出モード（외출）」</strong>または15〜17℃設定にしておきましょう。</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3. インターネット・Wi-Fiの注意点</h3>
          <p>まず管理費にインターネットが含まれているか確認しましょう（多くのワンルームはルーターを繋ぐだけで使えます）。KT・SK・LGで新規契約する場合は原則<strong>3年契約</strong>で途中解約違約金が発生するため、短期滞在なら1年契約や無約定プラン・大容量SIMを検討するのが得策です。</p>
        </div>
      `,
      "zh-tw": `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">剛在韓國開始獨居生活時，最常遇到的生活關卡就是嚴格的垃圾分類、水電瓦斯過戶繳費與網路申辦。掌握以下重點，就能避開高額罰鍰與帳單糾紛。</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. 計量專用垃圾袋（종량제 봉투）與分類規則</h3>
          <p>在韓國不可使用一般塑膠袋丟垃圾，必須在便利商店或超市購買<strong>所屬行政區專用垃圾袋</strong>（一般垃圾與廚餘分開購買）。</p>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>不可丟入廚餘袋的項目</strong>：<strong>雞骨頭、貝殼、蛋殼、洋蔥皮、大蒜皮、堅硬果核與茶包</strong>皆屬於<strong>一般垃圾</strong>。</li>
            <li><strong>資源回收（분리수거）</strong>：寶特瓶、鐵鋁罐與紙箱須清洗壓扁後，依大樓規定日期分類放置。</li>
            <li><strong>大型廢棄物</strong>：丟棄行李箱或家具前，需先於區廳網站或 App 線上繳費取得貼紙編號。</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. 水電瓦斯帳單（공과금）與入住抄表</h3>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>入住當日拍照抄表</strong>：拍下瓦斯、電表與水表度數並通知城市瓦斯客服辦理入住結算，避免負擔到前任房客的費用。</li>
            <li><strong>便利繳費方式</strong>：可依帳單虛擬帳號轉帳、用 KakaoPay/Toss 掃碼，或直接到 24 小時便利商店櫃台掃條碼付款。</li>
            <li><strong>冬季地暖提醒</strong>：冬天短暫外出切勿完全關閉鍋爐以免水管結凍，建議切換為<strong>「外出模式（외출）」</strong>。</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3. 網路與 Wi-Fi 申辦重點</h3>
          <p>先確認管理費是否已含大樓網路（許多套房只需自備分享器即可使用）。若需自行向 KT、SKB 或 LG U+ 申辦，標準方案多綁定 <strong>3 年合約</strong>且需 ARC；短期交換生建議選擇 1 年期方案或無合約行動網路方案。</p>
        </div>
      `,
      vi: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">Khi mới dọn vào nhà thuê tại Hàn Quốc, bạn cần nắm nhanh 3 việc thiết yếu: phân loại rác theo túi quy chuẩn, chốt chỉ số đồng hồ điện nước và kiểm tra hợp đồng Wi-Fi để tránh bị phạt hành chính trên 100.000 KRW.</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. Túi rác theo quận (종량제 봉투) &amp; Quy tắc phân loại</h3>
          <p>Bạn không được dùng túi nilon thông thường để vứt rác sinh hoạt, mà phải mua <strong>túi rác quy chuẩn của đúng quận đang ở</strong> tại cửa hàng tiện lợi hoặc siêu thị.</p>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>Rác thực phẩm vs Rác sinh hoạt</strong>: <strong>Xương gà/heo, vỏ sò, vỏ trứng, vỏ hành tỏi, hạt cứng và túi trà</strong> phải bỏ vào <strong>túi rác sinh hoạt</strong>, không bỏ vào rác thực phẩm.</li>
            <li><strong>Đồ tái chế (분리수거)</strong>: Rửa sạch chai nhựa, lon, thủy tinh và gấp gọn thùng carton rồi bỏ đúng khu vực quy định của tòa nhà.</li>
            <li><strong>Rác cỡ lớn</strong>: Vali, bàn ghế hoặc nệm cần mua tem/đăng ký qua website quận hoặc ứng dụng trước khi mang xuống bỏ.</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. Hóa đơn điện, nước, gas &amp; Chốt đồng hồ ngày đầu</h3>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>Chụp ảnh đồng hồ ngày dọn vào</strong>: Chụp lại số công tơ điện, nước, gas ngày đầu tiên và gọi tổng đài công ty gas để chốt chỉ số, tránh phải trả tiền thay người thuê cũ.</li>
            <li><strong>Cách thanh toán</strong>: Chuyển khoản vào số tài khoản ảo trên hóa đơn giấy, quét mã QR qua KakaoPay/Toss hoặc trả trực tiếp tại cửa hàng tiện lợi 24/7.</li>
            <li><strong>Mẹo sưởi mùa đông</strong>: Không tắt hoàn toàn lò sưởi sàn (Ondol) khi đi vắng vài ngày vào mùa đông để tránh đóng băng vỡ ống nước; hãy bật <strong>chế độ Ra ngoài (외출)</strong>.</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3. Lắp đặt Internet &amp; Wi-Fi</h3>
          <p>Kiểm tra xem phí quản lý (관리비) đã bao gồm internet của tòa nhà chưa—nhiều phòng studio chỉ cần cắm bộ phát Wi-Fi riêng là dùng được ngay. Nếu đăng ký mới với KT, SKB hoặc LG U+, hợp đồng chuẩn thường kéo dài <strong>3 năm</strong> (có phí phạt hủy sớm) và cần thẻ ARC; nếu ở dưới 1 năm, hãy tìm gói 1 năm hoặc SIM dữ liệu không giới hạn.</p>
        </div>
      `,
      th: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">เมื่อย้ายเข้าห้องพักในเกาหลีช่วงสัปดาห์แรก สิ่งสำคัญที่สุดคือการเรียนรู้กฎแยกขยะอย่างเข้มงวด การจดมิเตอร์ค่าน้ำค่าไฟ และการเช็กสัญญาอินเทอร์เน็ต เพื่อเลี่ยงค่าปรับเทศบาลหลักแสนวอนและบิลย้อนหลัง</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. ถุงขยะตามเขต (종량제 봉투) และการแยกขยะ</h3>
          <p>ห้ามใช้ถุงพลาสติกทั่วไปทิ้งขยะในเกาหลี ต้องซื้อ<strong>ถุงขยะของเขตที่พักอาศัย</strong>จากร้านสะดวกซื้อหรือซูเปอร์มาร์เก็ต (แยกถุงขยะทั่วไปและถุงขยะเศษอาหาร)</p>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>สิ่งที่ห้ามทิ้งรวมในขยะเศษอาหาร</strong>: <strong>กระดูกไก่/หมู เปลือกหอย เปลือกไข่ เปลือกหอมใหญ่/กระเทียม เมล็ดผลไม้แข็ง และถุงชา</strong> ต้องทิ้งลงใน<strong>ถุงขยะทั่วไป</strong></li>
            <li><strong>ขยะรีไซเคิล (분리수거)</strong>: ล้างขวดพลาสติก กระป๋อง ขวดแก้ว และพับกล่องกระดาษวางตามจุดคัดแยกของอาคาร</li>
            <li><strong>ขยะชิ้นใหญ่</strong>: กระเป๋าเดินทาง เก้าอี้ หรือที่นอน ต้องชำระค่าธรรมเนียมผ่านเว็บไซต์เขตหรือแอปเพื่อติดสติกเกอร์ก่อนนำไปทิ้ง</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. ค่าน้ำ ค่าไฟ ค่าแก๊ส และการจดมิเตอร์วันย้ายเข้า</h3>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>ถ่ายรูปมิเตอร์วันแรก</strong>: ถ่ายรูปเลขมิเตอร์แก๊ส ไฟ และน้ำในวันย้ายเข้า และโทรแจ้งศูนย์บริการแก๊สเพื่อตัดยอดของผู้เช่าเดิม</li>
            <li><strong>วิธีจ่ายบิล</strong>: โอนเข้าเลขบัญชีเสมือนบนใบแจ้งหนี้ สแกนจ่ายผ่าน KakaoPay/Toss หรือสแกนบาร์โค้ดจ่ายที่ร้านสะดวกซื้อ 24 ชั่วโมง</li>
            <li><strong>เคล็ดลับฮีตเตอร์หน้าหนาว</strong>: อย่าปิดหม้อต้มความร้อนทิ้งไว้สนิทเมื่อไม่อยู่บ้านหลายวันในฤดูหนาวเพราะท่ออาจแตก ควรเปิด<strong>โหมดไม่อยู่บ้าน (외출)</strong> ไว้แทน</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3. การติดตั้งอินเทอร์เน็ตและ Wi-Fi</h3>
          <p>สอบถามเจ้าของบ้านก่อนว่าค่าส่วนกลาง (관리비) รวมค่าอินเทอร์เน็ตแล้วหรือไม่ เพราะห้องสตูดิโอจำนวนมากแค่นำเราเตอร์มาเสียบก็ใช้งานได้ทันที หากต้องติดใหม่กับ KT, SKB หรือ LG U+ มักติด<strong>สัญญา 3 ปี</strong> (มีค่าปรับหากยกเลิกก่อน) และต้องใช้บัตร ARC สำหรับผู้ที่อยู่ไม่ถึง 1 ปี แนะนำให้เลือกแพ็กเกจ 1 ปีหรือซิมเน็ตไม่จำกัดแทน</p>
        </div>
      `
    }
  },
  {
    id: "chinese-student-rental-survival-guide",
    category: "chinese",
    tags: ["留学生专区", "避坑指南", "二房东防骗", "退租扣费", "中文服务"],
    readTime: 10,
    publishDate: "2026-11-30",
    author: {
      name: "在韩留学生法律互助组",
      role: "华人学生生活权益守护"
    },
    accentColor: "from-rose-600 to-amber-700",
    title: {
      en: "The Ultimate Survival Guide for Chinese Students Renting in Korea",
      zh: "留学生韩国租房终极避坑手册：防二房东转租、签约陷阱与退租押金追讨",
      ko: "중화권 유학생 맞춤형 임대차 가이드: 불법 전대차(이중계약) 방지와 보증금 반환 특약",
      ja: "外国人留学生のための賃貸サバイバルガイド：無断転貸詐欺・退去時の敷金トラブル防止策",
      "zh-tw": "留學生韓國租屋終極避雷手冊：防二房東轉租、簽約陷阱與退租押金追討",
      vi: "Cẩm nang sinh tồn thuê nhà Hàn Quốc cho du học sinh quốc tế",
      th: "คู่มือเอาตัวรอดการเช่าบ้านในเกาหลีสำหรับนักศึกษาต่างชาติ"
    },
    excerpt: {
      en: "A comprehensive guide created for international students: avoiding illegal subleases, verifying property registration, and ensuring full deposit return.",
      zh: "专门为在韩中国留学生和语学堂新生打造的避坑指南：手把手揭露二房东套路、合同特约条款撰写规范，以及退租时防止房东恶意扣押金的实战方案。",
      ko: "외국인 커뮤니티에서 빈번하게 일어나는 무단 전대차 사기 수법과, 퇴거 시 원상복구 분쟁을 방지하는 필수 특약사항 작성법을 정리했습니다.",
      ja: "学生コミュニティで多発する個人間サブリース詐欺の手口や、退去時に不当な原状回復費用を請求されないための契約書特約条項。",
      "zh-tw": "專為在韓留學生與語學堂新生打造的避雷指南：揭露二房東轉租套路、合約特約與退租押金保全方法。",
      vi: "Hướng dẫn toàn diện cho du học sinh quốc tế: tránh sang phòng trái phép, kiểm tra sổ đăng ký nhà và đảm bảo nhận lại đủ tiền cọc.",
      th: "คู่มือฉบับสมบูรณ์สำหรับนักศึกษาต่างชาติ: หลีกเลี่ยงการเช่าช่วงผิดกฎหมาย ตรวจสอบโฉนด และรับเงินมัดจำคืนเต็มจำนวน"
    },
    content: {
      en: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">One of the most frequent housing disputes in international student communities involves <strong>unauthorized subleasing (불법 전대차)</strong>—taking over a room from a graduating senior or acquaintance and paying them a deposit without the building owner's written consent. Under Article 629 of the Korean Civil Act, an unauthorized sublease gives the landlord the right to terminate the lease immediately, leaving the sub-tenant with zero legal protection for their deposit.</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. How Unauthorized Sublease Scams Happen</h3>
          <p>Around semester breaks (February and August), university forums and group chats fill up with "room transfer" posts offering lower deposits or no realtor fees. In many cases, the outgoing student still owes rent, has damaged the room, or vanishes after collecting your deposit—while the actual landlord never agreed to the transfer.</p>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>Never transfer a deposit to another student</strong> unless the landlord and licensed realtor have officially cancelled the old contract and signed a new lease with you.</li>
            <li>If a genuine sublease is unavoidable (e.g., short-term summer stay), you must obtain a <strong>written Landlord Consent Form (임대인 전대 동의서)</strong> signed by the actual owner listed on the Property Registry (등기부등본).</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. How to Do a Legal Room Takeover (승계 계약)</h3>
          <ol class="list-decimal pl-6 space-y-2 text-slate-600">
            <li><strong>Meet the Owner or Licensed Realtor</strong>: Visit the real estate office that originally handled the room or meet the building owner directly.</li>
            <li><strong>Verify the Registry (등기부등본)</strong>: Confirm the person signing your contract is the legal owner and check for excessive mortgages.</li>
            <li><strong>Sign a Fresh Contract in Your Name</strong>: Pay your deposit directly to the landlord's bank account (not the previous tenant's), and let the landlord refund the previous tenant separately.</li>
          </ol>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3. Move-In &amp; Move-Out Deposit Protection Checklist</h3>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>Day 1 Photo &amp; Video Evidence</strong>: Film the entire room, wallpaper, flooring scratches, bathroom silicone/mold, and built-in appliances (AC, washing machine, fridge, boiler) on move-in day. Send the photos to the landlord/agent via KakaoTalk or SMS so the timestamp is preserved.</li>
            <li><strong>Normal Wear vs. Damage</strong>: Under Korean lease practice, faded wallpaper or minor furniture wear from normal living is the landlord's responsibility—not deductible from your deposit.</li>
            <li><strong>2-Month Non-Renewal Notice</strong>: Send a clear written message at least 2 months (and up to 6 months) before your contract end date stating you will not renew, preventing automatic renewal (묵시적 갱신).</li>
            <li><strong>If Deposit Return Is Delayed</strong>: Do not return the keys or move your address registration out until your deposit is wired back. If the landlord stalls, apply for a Leasehold Registration Order (임차권등기명령) or call the Korea Legal Aid Corporation (132).</li>
          </ul>
        </div>
      `,
      zh: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">在韩留学生群体中最常发生的租房损失，是向即将毕业或回国的学长、熟人支付押金入住<strong>未获大房东书面同意的“二房东”非法转租房（불법 전대차）</strong>。依据韩国《民法》第 629 条，未经出租人同意擅自转租，大房东有权立即解除原合同，且次承租人的押金完全不受法律保护。</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. 为什么“接转租房”最容易踩坑？</h3>
          <p>每年 2 月和 8 月开学季前后，各类留学社群都会出现大量“免中介费低价转租”的帖子。实际操作中，原租客可能早已欠缴房租、损坏屋内设施，甚至收完您的押金后直接失联，而大房东对此毫不知情。</p>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>切勿直接把押金转给上一任租客</strong>：除非大房东和持牌中介正式终止原合同，并与您重新签订一份新合同。</li>
            <li><strong>若必须短租转租</strong>：务必确认转租人持有房产登记簿上大房东亲笔签署的<strong>《转租书面同意书（임대인 전대 동의서）》</strong>，并核对大房东身份证件与银行账户。</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. 合法“接房（승계 계약）”的正确流程</h3>
          <ol class="list-decimal pl-6 space-y-2 text-slate-600">
            <li><strong>联系原中介或大房东本人</strong>：不要只和退房学长私下交易，务必一起前往负责该楼盘的持牌不动产中介。</li>
            <li><strong>核查登记簿副本（등기부등본）</strong>：确认签约对方确为房屋产权人，并检查房屋是否存在过高抵押贷款。</li>
            <li><strong>本人名义重签合同并直接汇款给大房东</strong>：您的押金应直接转入大房东账户，由大房东另行退还前任租客的押金，切忌代付或私下转账。</li>
          </ol>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3. 入住与退租押金保全清单</h3>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>入住第 1 天拍照录像存证</strong>：清晰拍摄墙纸、地板划痕、卫生间霉斑以及空调、洗衣机、冰箱、地暖锅炉运转状态，并通过 KakaoTalk 或短信发给房东/中介留存时间戳。</li>
            <li><strong>区分自然损耗与人为损坏</strong>：正常居住导致的墙面轻微泛黄或日常磨损属于自然损耗，房东无权以此为由扣押金。</li>
            <li><strong>提前 2 个月书面通知退租</strong>：合同到期前 6 个月至 2 个月之间，务必通过短信或 KakaoTalk 明确告知“到期不续约”，防止触发自动默示续约（묵시적 갱신）。</li>
            <li><strong>遇房东拖延退押金怎么办</strong>：在押金全额到账前，不要轻易交还钥匙或迁出地址登记；必要时可向法院申请“租赁权登记命令（임차권등기명령）”或拨打大韩法律救助公团（132）求助。</li>
          </ul>
        </div>
      `,
      ko: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">외국인 유학생 커뮤니티에서 가장 빈번하게 발생하는 피해는 귀국하는 선배나 지인에게 보증금을 건네고 거주하는 <strong>불법 전대차(무단 전대)</strong>입니다. 대한민국 민법 제629조에 따라 집주인의 서면 동의 없이 이뤄진 전대차는 임대인이 계약을 즉시 해지할 수 있으며, 전차인은 보증금에 대한 대항력과 우선변제권을 전혀 보호받지 못합니다.</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. 유학생 ‘방 이어받기(전대차)’가 위험한 이유</h3>
          <p>매년 2월·8월 개강 시즌이 되면 커뮤니티에 "중개수수료 없이 방 양도합니다"라는 글이 쏟아집니다. 하지만 기존 세입자가 월세나 공과금을 연체했거나 시설 파손 상태인 채로 보증금만 받고 출국해 버리는 사례가 적지 않습니다. 집주인이 승낙하지 않은 사적 양도는 법적으로 무효입니다.</p>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>기존 세입자 계좌로 보증금을 송금하지 마세요</strong>: 반드시 집주인이 기존 계약을 해지하고 나와 새로 계약을 체결해야 합니다.</li>
            <li><strong>단기 전대차가 불가피한 경우</strong>: 등기부등본상 소유주(집주인)가 직접 작성·서명한 <strong>임대인 전대 동의서</strong>와 신분증 사본을 반드시 확인해야 합니다.</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. 안전한 ‘방 승계(신규 계약)’ 3단계</h3>
          <ol class="list-decimal pl-6 space-y-2 text-slate-600">
            <li><strong>기존 중개사무소 또는 집주인과 직접 만나기</strong>: 세입자끼리만 만나지 말고, 해당 원룸을 관리하는 개업공인중개사 또는 집주인과 함께 진행하세요.</li>
            <li><strong>등기부등본 확인하기</strong>: 계약 상대방이 실제 소유주인지, 선순위 근저당이나 압류는 없는지 확인합니다.</li>
            <li><strong>내 이름으로 새 계약서 작성 후 집주인 계좌로 직접 송금</strong>: 보증금은 반드시 집주인 본인 계좌로 입금하고, 기존 세입자의 보증금은 집주인이 직접 정산해 돌려주도록 해야 안전합니다.</li>
          </ol>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3. 입주·퇴거 시 보증금 전액 회수 체크리스트</h3>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>입주 첫날 사진·영상 기록 남기기</strong>: 벽지 찢어짐, 바닥 찍힘, 욕실 실리콘 곰팡이, 옵션 가전(에어컨·세탁기·냉장고·보일러) 작동 상태를 촬영해 당일 카카오톡·문자로 집주인과 중개사에게 보내 날짜 기록을 남겨두세요.</li>
            <li><strong>통상 손모와 파손 구분</strong>: 일상적인 생활로 인한 미세한 변색이나 자연 마모는 임대인 부담이며, 임차인의 고의·과실로 파손된 부분만 수리비를 부담합니다.</li>
            <li><strong>만기 2개월 전 해지 통보</strong>: 계약 종료 6개월 전부터 2개월 전까지 문자·카톡 등 증거가 남는 수단으로 "만기 시 퇴거" 의사를 명확히 밝혀 묵시적 갱신을 방지하세요.</li>
            <li><strong>보증금 반환 지연 시 대응</strong>: 보증금을 돌려받기 전까지는 짐을 완전히 빼거나 체류지(전입신고)를 옮기지 마세요. 반환이 지연되면 임차권등기명령을 신청하거나 대한법률구조공단(132)에 도움을 요청할 수 있습니다.</li>
          </ul>
        </div>
      `,
      ja: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">留学生コミュニティで最も多い被害が、帰国する先輩や知人に保証金を渡して部屋を引き継ぐ<strong>無断転貸（불법 전대차）</strong>です。韓国民法第629条により、家主の承諾がない転貸は家主が即座に契約解除でき、転借人の保証金は法律上まったく保護されません。</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. 「部屋の個人譲渡」が危険な理由</h3>
          <p>2月・8月の新学期前には「仲介手数料なしで部屋を譲ります」という投稿が増えますが、前の入居者が家賃や光熱費を滞納したまま保証金だけ受け取って帰国してしまうケースが多発しています。</p>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>前の入居者の口座に保証金を振り込まない</strong>：必ず家主と公認仲介士を通じて旧契約を解約し、あなた名義で新規契約を結びましょう。</li>
            <li><strong>短期の転貸がやむを得ない場合</strong>：登記簿謄本上の所有者が署名した<strong>賃貸人転貸同意書（임대인 전대 동의서）</strong>の原本確認が必須です。</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. 安全な部屋引き継ぎ（新規契約）の手順</h3>
          <ol class="list-decimal pl-6 space-y-2 text-slate-600">
            <li><strong>管理不動産または家主と直接会う</strong>：入居者同士だけで完結させず、必ず仲介士・家主と進めます。</li>
            <li><strong>登記簿謄本を確認する</strong>：契約相手が本当の所有者か、過度な抵当権がないかを確認します。</li>
            <li><strong>自分の名義で契約し、家主口座へ直接送金</strong>：保証金は必ず家主本人名義の口座へ振り込みます。</li>
          </ol>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3. 入居・退去時の保証金防衛チェックリスト</h3>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>入居初日に写真・動画を撮影し送信</strong>：壁紙・床の傷、カビ、家電の動作状況を撮影し、当日に家主・仲介士へカカオトーク等で送って日付を残します。</li>
            <li><strong>経年劣化は借主負担ではない</strong>：通常の生活による汚れや摩耗は貸主負担であり、敷金から不当に差し引くことはできません。</li>
            <li><strong>満了2ヶ月前までに退去通知</strong>：終了6〜2ヶ月前に書面（SMS・カカオトーク）で退去を伝え、黙示的更新（自動延長）を防ぎます。</li>
            <li><strong>返金が遅れる場合</strong>：保証金が戻る前に住所変更や鍵の返却を完了させず、賃借権登記命令や大韓法律救助公団（132）を活用しましょう。</li>
          </ul>
        </div>
      `,
      "zh-tw": `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">留學生社群中最常發生的租屋損失，是向準備回國的學長姐或熟人繳付押金入住<strong>未獲大房東書面同意的「二房東」非法轉租房（불법 전대차）</strong>。依韓國《民法》第 629 條，未經出租人同意擅自轉租，大房東有權立即解約，且次承租人的押金不受法律保障。</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. 為何私下接手轉租房風險極高？</h3>
          <p>每年 2 月與 8 月開學季前後常見「免仲介費轉讓」貼文，但原房客可能積欠房租或水電費，收完押金後便離境失聯，而大房東完全不知情。</p>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>切勿直接匯款給原房客</strong>：必須由大房東與持牌房仲正式終止舊約，並與您重簽新約。</li>
            <li><strong>若短期轉租不可避免</strong>：務必確認持有登記簿謄本上屋主親簽的<strong>《轉租同意書（임대인 전대 동의서）》</strong>。</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. 合法承接租約（승계 계약）3 步驟</h3>
          <ol class="list-decimal pl-6 space-y-2 text-slate-600">
            <li><strong>聯繫原房仲或大房東</strong>：切忌僅在房客之間私下交易，務必透過持牌不動產仲介辦理。</li>
            <li><strong>核查登記簿謄本（등기부등본）</strong>：確認簽約人為真正產權人，且無過高抵押設定。</li>
            <li><strong>以本人名義簽約並直接匯款給大房東</strong>：押金應直接匯入大房東帳戶，由大房東另行退還原房客押金。</li>
          </ol>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3. 入住與退租押金保全清單</h3>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>入住第一天拍照錄影存證</strong>：拍攝牆面、地板刮痕、浴室發霉及家電運作狀況，當日傳送給房東與房仲保留時間紀錄。</li>
            <li><strong>區分自然損耗與人為損壞</strong>：正常居住產生的輕微磨損屬房東責任，不得隨意扣押金。</li>
            <li><strong>提前 2 個月書面通知不續約</strong>：合約到期前 6 個月至 2 個月內以簡訊或 KakaoTalk 通知退租，避免觸發默示續約（묵시적 갱신）。</li>
            <li><strong>押金延遲退還時的應對</strong>：收到全額押金前勿急著遷出地址登記，必要時可申請租賃權登記命令或撥打大韓法律救助公團（132）。</li>
          </ul>
        </div>
      `,
      vi: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">Tranh chấp phổ biến nhất trong cộng đồng du học sinh là <strong>sang nhượng trái phép (불법 전대차)</strong>—đóng tiền cọc cho người quen hoặc khóa trên sắp về nước mà không có sự đồng ý bằng văn bản của chủ nhà. Theo Điều 629 Bộ luật Dân sự Hàn Quốc, chủ nhà có quyền hủy hợp đồng ngay lập tức nếu phát hiện cho thuê lại trái phép, khiến người ở sau mất hoàn toàn quyền bảo vệ tiền cọc.</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. Vì sao nhận sang phòng trực tiếp rất rủi ro?</h3>
          <p>Vào dịp đầu kỳ học (tháng 2 và tháng 8), nhiều bài đăng "nhượng phòng miễn phí môi giới" xuất hiện. Tuy nhiên, người thuê cũ có thể đang nợ tiền thuê, làm hư hỏng đồ đạc hoặc biến mất sau khi nhận cọc mà chủ nhà thật không hề hay biết.</p>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>Không chuyển tiền cọc trực tiếp cho người thuê cũ</strong> trừ khi chủ nhà và môi giới đã thanh lý hợp đồng cũ và ký hợp đồng mới đứng tên bạn.</li>
            <li><strong>Nếu buộc phải thuê lại ngắn hạn</strong>: Phải có <strong>Giấy đồng ý cho thuê lại (임대인 전대 동의서)</strong> có chữ ký của chính chủ sở hữu trên sổ đăng ký nhà.</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. Quy trình 3 bước sang tên hợp đồng hợp pháp</h3>
          <ol class="list-decimal pl-6 space-y-2 text-slate-600">
            <li><strong>Làm việc qua văn phòng môi giới hoặc gặp chủ nhà</strong>: Không giao dịch riêng giữa hai sinh viên.</li>
            <li><strong>Kiểm tra Sổ đăng ký (등기부등본)</strong>: Xác nhận đúng chủ sở hữu và kiểm tra nợ thế chấp.</li>
            <li><strong>Ký hợp đồng mới đứng tên bạn &amp; chuyển khoản cho chủ nhà</strong>: Tiền cọc phải chuyển thẳng vào tài khoản chủ nhà.</li>
          </ol>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3. Danh sách bảo vệ tiền cọc khi vào ở &amp; trả phòng</h3>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>Quay phim, chụp ảnh ngày đầu tiên</strong>: Ghi lại toàn bộ tường, sàn, vết mốc và thiết bị rồi gửi cho chủ nhà/môi giới qua KakaoTalk hoặc SMS để lưu mốc thời gian.</li>
            <li><strong>Phân biệt hao mòn tự nhiên và hư hỏng</strong>: Hao mòn sinh hoạt bình thường không bị trừ vào tiền cọc.</li>
            <li><strong>Báo trả phòng trước ít nhất 2 tháng</strong>: Nhắn tin xác nhận không gia hạn trong khoảng 2–6 tháng trước ngày hết hạn để tránh tự động gia hạn (묵시적 갱신).</li>
            <li><strong>Nếu chủ nhà chậm trả cọc</strong>: Không chuyển đăng ký cư trú ra khỏi nhà trước khi nhận đủ tiền; có thể xin Lệnh đăng ký quyền thuê (임차권등기명령) hoặc gọi Tổng đài Trợ giúp Pháp lý (132).</li>
          </ul>
        </div>
      `,
      th: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">ปัญหาที่พบบ่อยที่สุดในกลุ่มนักศึกษาต่างชาติคือ <strong>การเช่าช่วงผิดกฎหมาย (불법 전대차)</strong> โดยจ่ายเงินมัดจำให้รุ่นพี่หรือคนรู้จักที่กำลังจะกลับประเทศโดยไม่มีหนังสือยินยอมจากเจ้าของบ้าน ตามมาตรา 629 แห่งประมวลกฎหมายแพ่งเกาหลี เจ้าของบ้านมีสิทธิยกเลิกสัญญาได้ทันที และผู้เช่าช่วงจะไม่ได้รับความคุ้มครองเงินมัดจำตามกฎหมายเลย</p>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">1. ทำไมการ "รับช่วงต่อห้อง" แบบปากเปล่าจึงอันตราย?</h3>
          <p>ช่วงก่อนเปิดเทอมเดือนกุมภาพันธ์และสิงหาคมมักมีโพสต์ "ส่งต่อห้องไม่เสียค่านายหน้า" แต่หลายกรณีผู้เช่าเดิมอาจค้างค่าเช่า ทำห้องเสียหาย หรือหายตัวไปหลังรับเงินมัดจำ โดยที่เจ้าของบ้านตัวจริงไม่เคยรับรู้ด้วยซ้ำ</p>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>ห้ามโอนเงินมัดจำให้ผู้เช่าเดิมโดยตรง</strong> เว้นแต่เจ้าของบ้านและนายหน้าจะยกเลิกสัญญาเก่าและทำสัญญาใหม่ในชื่อคุณอย่างเป็นทางการ</li>
            <li><strong>หากจำเป็นต้องเช่าช่วงระยะสั้น</strong>: ต้องมี<strong>หนังสือยินยอมให้เช่าช่วง (임대인 전대 동의서)</strong> ที่ลงนามโดยเจ้าของบ้านตามโฉนดจริง</li>
          </ul>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">2. 3 ขั้นตอนการรับช่วงสัญญาอย่างถูกกฎหมาย</h3>
          <ol class="list-decimal pl-6 space-y-2 text-slate-600">
            <li><strong>ติดต่อผ่านนายหน้าหรือพบเจ้าของบ้านโดยตรง</strong>: อย่าตกลงกันเองระหว่างผู้เช่า</li>
            <li><strong>ตรวจสอบโฉนดทะเบียนบ้าน (등기부등본)</strong>: ยืนยันตัวตนเจ้าของกรรมสิทธิ์และภาระจำนอง</li>
            <li><strong>เซ็นสัญญาใหม่ในชื่อคุณและโอนเงินเข้าบัญชีเจ้าของบ้านโดยตรง</strong>: ให้เจ้าของบ้านเป็นคนคืนเงินมัดจำให้ผู้เช่าเก่าแยกต่างหาก</li>
          </ol>

          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">3. เช็กลิสต์ปกป้องเงินมัดจำวันย้ายเข้าและย้ายออก</h3>
          <ul class="list-disc pl-6 space-y-1.5 text-slate-600">
            <li><strong>ถ่ายรูปและวิดีโอตั้งแต่วันแรก</strong>: บันทึกสภาพผนัง พื้น คราบรา และเครื่องใช้ไฟฟ้า แล้วส่งให้เจ้าของบ้าน/นายหน้าทาง KakaoTalk หรือ SMS เพื่อเก็บหลักฐานวันที่</li>
            <li><strong>แยกแยะการเสื่อมสภาพตามการใช้งานปกติ</strong>: รอยเก่าจากการอยู่อาศัยปกติไม่ใช่ความผิดของผู้เช่าและห้ามหักจากเงินมัดจำ</li>
            <li><strong>แจ้งไม่ต่อสัญญาล่วงหน้าอย่างน้อย 2 เดือน</strong>: ส่งข้อความแจ้งช่วง 2–6 เดือนก่อนหมดสัญญา เพื่อป้องกันการต่อสัญญาอัตโนมัติ (묵시적 갱신)</li>
            <li><strong>หากเจ้าของบ้านคืนมัดจำล่าช้า</strong>: อย่ารีบย้ายชื่อออกจากทะเบียนที่อยู่ก่อนได้รับเงินครบ สามารถขอคำสั่งจดทะเบียนสิทธิการเช่า (임차권등기명령) หรือโทรปรึกษาศูนย์ช่วยเหลือทางกฎหมาย (132)</li>
          </ul>
        </div>
      `
    }
  },
  {
    id: "realtor-fees-and-commission-guide",
    category: "lease",
    tags: ["Realtor Commission", "Legal Cap", "VAT", "Brokerage Law"],
    readTime: 6,
    publishDate: "2026-02-10",
    author: {
      name: "Daniel Cho, Esq.",
      role: "Certified Real Estate Broker & Legal Advisor"
    },
    accentColor: "from-purple-600 to-indigo-800",
    title: {
      en: "Realtor Commission in Korea: Legal Caps, VAT, and How Not to Overpay",
      zh: "韩国不动产中介费详解：法定上限比例、增值税（VAT）与防多收费技巧",
      ko: "부동산 중개보수 완벽 가이드: 법정 요율 상한선과 부가세(VAT), 과다 청구 예방법",
      ja: "韓国の不動産仲介手数料ガイド：法定上限料率・付加価値税（VAT）と過剰請求防止法",
      "zh-tw": "韓國房仲手續費完全指南：法定上限比例、營業稅（VAT）與防超收技巧",
      vi: "Phí môi giới bất động sản ở Hàn Quốc: Mức trần luật định, VAT và cách tránh bị thu quá",
      th: "ค่านายหน้าอสังหาฯ ในเกาหลี: เพดานตามกฎหมาย ภาษี VAT และวิธีป้องกันการเรียกเก็บเกิน"
    },
    excerpt: {
      en: "Korean real estate fees are regulated by statutory caps. Learn how the converted transaction value is computed and ensure you never get overcharged.",
      zh: "韩国中介费受政府法定费率严格管控！教你通过‘换算交易额’精准推算自己应当缴纳的法定中介费上限，理直气壮拒绝乱收费。",
      ko: "환산보증금 계산 공식[보증금 + (월세 × 100)]과 금액대별 법정 한도액, 현금영수증 발행 의무 등 외국인이 알아야 할 중개보수 룰을 정리했습니다.",
      ja: "月税の換算取引額の計算式、区間ごとの法定上限額、領収書発行など、外国人が知っておくべき仲介手数料の公式ルール。",
      "zh-tw": "韓國房仲手續費受政府法定費率嚴格規範！教您以「換算交易額」精算應付仲介費上限，拒絕不當超收。",
      vi: "Phí môi giới tại Hàn Quốc bị giới hạn theo biểu phí pháp luật. Tìm hiểu công thức tính giá trị quy đổi để không bao giờ bị thu vượt mức.",
      th: "ค่านายหน้าในเกาหลีถูกควบคุมเพดานตามกฎหมาย เรียนรู้สูตรคำนวณมูลค่าแปลงเพื่อไม่ให้ถูกเรียกเก็บเกินจริง"
    },
    content: {
      en: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">Under Korea's Licensed Real Estate Agents Act, brokerage commissions are strictly capped by statutory rate tables—charging above the legal ceiling is illegal.</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">Converted Transaction Value Formula</h3>
          <div class="my-3 p-3 bg-slate-100 rounded-lg font-mono text-sm text-slate-800">
            Converted Value = Deposit + (Monthly Rent × 100)
          </div>
          <p class="text-sm text-slate-600">* If that total is under 50,000,000 KRW, it is recalculated using <code>Deposit + (Monthly Rent × 70)</code>.</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">Statutory Rate &amp; Cap Tiers</h3>
          <ul class="list-disc pl-6 space-y-1 text-slate-600">
            <li><strong>Under 50M KRW:</strong> 0.5% max rate (200,000 KRW cap)</li>
            <li><strong>50M ~ 100M KRW:</strong> 0.4% max rate (300,000 KRW cap)</li>
            <li><strong>100M ~ 600M KRW:</strong> 0.3% max rate (no fixed cap)</li>
          </ul>
        </div>
      `,
      zh: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">韩国《公认中介士法》对房屋租赁中介手续费（복비）设有严格的法定上限，任何超出法定费率标准的收费均属违法。</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">月租换算交易额计算公式</h3>
          <div class="my-3 p-3 bg-slate-100 rounded-lg font-mono text-sm text-slate-800">
            换算交易额 = 押金 + (月租 × 100)
          </div>
          <p class="text-sm text-slate-600">※ 若计算结果低于 5,000 万韩元，则按 <code>押金 + (月租 × 70)</code> 重新核算。</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">各区间法定费率与封顶上限</h3>
          <ul class="list-disc pl-6 space-y-1 text-slate-600">
            <li><strong>5,000 万韩元以下：</strong> 上限费率 0.5%（最高封顶 20 万韩元）</li>
            <li><strong>5,000 万 ~ 1 亿韩元以下：</strong> 上限费率 0.4%（最高封顶 30 万韩元）</li>
            <li><strong>1 亿 ~ 6 亿韩元以下：</strong> 上限费率 0.3%（无单独封顶）</li>
          </ul>
        </div>
      `,
      ko: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">대한민국 공인중개사법은 중개보수의 상한선을 법으로 엄격히 규정하고 있으며, 이를 초과하여 수수료를 수수하는 것은 불법입니다.</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">월세 환산보증금 계산 공식</h3>
          <div class="my-3 p-3 bg-slate-100 rounded-lg font-mono text-sm text-slate-800">
            환산거래금액 = 보증금 + (월세 × 100)
          </div>
          <p class="text-sm text-slate-600">※ 단, 계산된 금액이 5,000만 원 미만일 경우: 보증금 + (월세 × 70)으로 재계산합니다.</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">법정 요율 및 한도액 기준</h3>
          <ul class="list-disc pl-6 space-y-1 text-slate-600">
            <li><strong>5,000만 원 미만:</strong> 상한 요율 0.5% (한도액 20만 원)</li>
            <li><strong>5,000만 ~ 1억 원 미만:</strong> 상한 요율 0.4% (한도액 30만 원)</li>
            <li><strong>1억 ~ 6억 원 미만:</strong> 상한 요율 0.3% (별도 한도액 없음)</li>
          </ul>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">부가세(VAT) 10%와 현금영수증 확인</h3>
          <p>일반과세자 공인중개사는 법정 중개보수에 부가가치세 10%를 별도 청구할 수 있으나, 간이과세자는 부가세 10% 전체를 청구할 수 없습니다(사업자등록증 확인 가능). 중개보수를 계좌이체할 때는 반드시 <strong>현금영수증</strong> 또는 영수증을 요청해 두세요.</p>
        </div>
      `,
      ja: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">韓国の公認仲介士法では、仲介手数料の上限が法律で厳格に定められており、上限を超える請求は違法です。</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">月税の換算取引額の計算式</h3>
          <div class="my-3 p-3 bg-slate-100 rounded-lg font-mono text-sm text-slate-800">
            換算額 = 保証金 + (月額家賃 × 100)
          </div>
          <p class="text-sm text-slate-600">※ 換算額が5,000万ウォン未満の場合は「保証金 + (月額家賃 × 70)」で再計算。</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">法定料率と上限金額</h3>
          <ul class="list-disc pl-6 space-y-1 text-slate-600">
            <li><strong>5,000万ウォン未満：</strong> 上限0.5%（限度額20万ウォン）</li>
            <li><strong>5,000万〜1億ウォン未満：</strong> 上限0.4%（限度額30万ウォン）</li>
            <li><strong>1億〜6億ウォン未満：</strong> 上限0.3%</li>
          </ul>
        </div>
      `,
      "zh-tw": `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">韓國《公認仲介士法》對房屋租賃仲介手續費（복비）設有嚴格的法定上限，任何超過法定費率標準的收費皆屬違法。</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">月租換算交易額計算公式</h3>
          <div class="my-3 p-3 bg-slate-100 rounded-lg font-mono text-sm text-slate-800">
            換算交易額 = 押金 + (月租 × 100)
          </div>
          <p class="text-sm text-slate-600">※ 若計算結果低於 5,000 萬韓元，則以 <code>押金 + (月租 × 70)</code> 重新計算。</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">各級距法定費率與上限</h3>
          <ul class="list-disc pl-6 space-y-1 text-slate-600">
            <li><strong>未滿 5,000 萬韓元：</strong> 上限費率 0.5%（最高上限 20 萬韓元）</li>
            <li><strong>5,000 萬 ~ 1 億韓元未滿：</strong> 上限費率 0.4%（最高上限 30 萬韓元）</li>
            <li><strong>1 億 ~ 6 億韓元未滿：</strong> 上限費率 0.3%（無單獨上限）</li>
          </ul>
        </div>
      `,
      vi: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">Theo Luật Môi giới Bất động sản Hàn Quốc, mức phí hoa hồng thuê nhà bị giới hạn nghiêm ngặt theo khung pháp lý—thu vượt mức trần là trái luật.</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">Công thức Giá trị Giao dịch Quy đổi</h3>
          <div class="my-3 p-3 bg-slate-100 rounded-lg font-mono text-sm text-slate-800">
            Giá trị quy đổi = Tiền cọc + (Tiền thuê tháng × 100)
          </div>
          <p class="text-sm text-slate-600">* Nếu tổng này dưới 50.000.000 KRW, tính lại theo công thức <code>Tiền cọc + (Tiền thuê tháng × 70)</code>.</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">Mức trần theo từng bậc</h3>
          <ul class="list-disc pl-6 space-y-1 text-slate-600">
            <li><strong>Dưới 50 triệu KRW:</strong> Tối đa 0.5% (Trần 200.000 KRW)</li>
            <li><strong>50 triệu ~ 100 triệu KRW:</strong> Tối đa 0.4% (Trần 300.000 KRW)</li>
            <li><strong>100 triệu ~ 600 triệu KRW:</strong> Tối đa 0.3% (Không giới hạn trần)</li>
          </ul>
        </div>
      `,
      th: `
        <div class="prose max-w-none">
          <p class="lead text-lg font-medium text-slate-700">ภายใต้กฎหมายนายหน้าอสังหาริมทรัพย์ของเกาหลี ค่านายหน้าถูกกำหนดเพดานอย่างเข้มงวด การเรียกเก็บเกินเพดานถือว่าผิดกฎหมาย</p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">สูตรคำนวณมูลค่าธุรกรรมแปลง</h3>
          <div class="my-3 p-3 bg-slate-100 rounded-lg font-mono text-sm text-slate-800">
            มูลค่าแปลง = เงินมัดจำ + (ค่าเช่ารายเดือน × 100)
          </div>
          <p class="text-sm text-slate-600">* หากยอดรวมต่ำกว่า 50,000,000 วอน ให้คำนวณใหม่ด้วย <code>เงินมัดจำ + (ค่าเช่ารายเดือน × 70)</code></p>
          <h3 class="text-xl font-bold text-slate-900 mt-6 mb-3">อัตราเพดานตามช่วงราคา</h3>
          <ul class="list-disc pl-6 space-y-1 text-slate-600">
            <li><strong>ต่ำกว่า 50 ล้านวอน:</strong> เพดาน 0.5% (สูงสุดไม่เกิน 200,000 วอน)</li>
            <li><strong>50 – 100 ล้านวอน:</strong> เพดาน 0.4% (สูงสุดไม่เกิน 300,000 วอน)</li>
            <li><strong>100 – 600 ล้านวอน:</strong> เพดาน 0.3%</li>
          </ul>
        </div>
      `
    }
  }
];

window.articlesData = articlesData;
