// จากคอร์ส 60 วันต้นฉบับ ส่วน core เขียนเพิ่มเพื่ออธิบายแนวคิดหลัก
window.PLAN = [
 {
  "d": 1,
  "t": "Contact Center และ CX คืออะไร",
  "links": [
   [
    "About contact center",
    "https://help.genesys.cloud/58615/"
   ],
   [
    "Welcome to Genesys Cloud",
    "https://help.genesys.cloud/391381"
   ]
  ],
  "ex": "นึกถึงครั้งล่าสุดที่โทรหา call center แล้วเขียนทุกขั้นที่เจอ พร้อมจุดที่หงุดหงิด",
  "pass": "เล่าเส้นทางลูกค้าตั้งแต่ติดต่อจนจบเรื่องได้",
  "p": 1
 },
 {
  "d": 2,
  "t": "ช่องทางการติดต่อ",
  "links": [
   [
    "Messaging overview",
    "https://help.genesys.cloud/150713"
   ],
   [
    "About ACD emails",
    "https://help.genesys.cloud/157753"
   ],
   [
    "About callbacks",
    "https://help.genesys.cloud/114237"
   ]
  ],
  "ex": "จับคู่ 10 เรื่องของ Smile Shop กับช่องทางที่เหมาะ พร้อมเหตุผล",
  "pass": "แยก inbound กับ outbound และ voice กับ digital ได้",
  "p": 1
 },
 {
  "d": 3,
  "t": "คนและบทบาท",
  "links": [
   [
    "Browse by user type",
    "https://help.genesys.cloud/366733/"
   ],
   [
    "Get started for managers",
    "https://help.genesys.cloud/70297/"
   ]
  ],
  "ex": "วาดผังทีม Smile Shop: agent, supervisor, admin และงานของแต่ละคน",
  "pass": "บอกได้ว่าใครใช้หน้าจอส่วนไหน",
  "p": 1
 },
 {
  "d": 4,
  "t": "Org, ผู้ใช้ และสิทธิ์",
  "links": [
   [
    "Get started administering",
    "https://help.genesys.cloud/52274"
   ],
   [
    "Roles and permissions overview",
    "https://help.genesys.cloud/24360"
   ],
   [
    "Assign roles",
    "https://help.genesys.cloud/183528"
   ]
  ],
  "ex": "เพิ่มผู้ใช้ทดสอบ 2 คน ให้ role ต่างกัน แล้วเทียบเมนูที่เห็น",
  "pass": "อธิบาย role, permission และ division ได้",
  "p": 1
 },
 {
  "d": 5,
  "t": "โทรศัพท์บนคลาวด์",
  "links": [
   [
    "Get started with telephony",
    "https://help.genesys.cloud/302738"
   ],
   [
    "Connection options",
    "https://help.genesys.cloud/152549"
   ],
   [
    "WebRTC overview",
    "https://help.genesys.cloud/191611"
   ]
  ],
  "ex": "ตั้งค่า WebRTC phone แล้วโทรหาผู้ใช้อีกคน",
  "pass": "เทียบ Genesys Cloud Voice, BYOC Cloud และ BYOC Premises ได้",
  "p": 1
 },
 {
  "d": 6,
  "t": "ACD ทำงานอย่างไร",
  "links": [
   [
    "What is ACD?",
    "https://help.genesys.cloud/?p=92424"
   ],
   [
    "ACD concepts",
    "https://help.genesys.cloud/53898"
   ],
   [
    "ACD processing",
    "https://help.genesys.cloud/3195"
   ]
  ],
  "ex": "วาดเส้นทางสาย: ลูกค้า, IVR, queue, agent",
  "pass": "อธิบายสิ่งที่ ACD ใช้เลือก agent ได้อย่างน้อย 4 ข้อ",
  "p": 1
 },
 {
  "d": 7,
  "t": "Queue",
  "links": [
   [
    "Plan interaction flow and queue design",
    "https://help.genesys.cloud/72058"
   ],
   [
    "Create queues",
    "https://help.genesys.cloud/18650"
   ]
  ],
  "ex": "สร้าง queue Sales, Support, Billing และใส่สมาชิก",
  "pass": "บอกเหตุผลที่แยกหรือรวม queue ได้",
  "p": 1
 },
 {
  "d": 8,
  "t": "Skill และภาษา",
  "links": [
   [
    "Manage ACD skills",
    "https://help.genesys.cloud/42579"
   ],
   [
    "Assign ACD skills",
    "https://help.genesys.cloud/42805"
   ],
   [
    "Add skills or languages",
    "https://help.genesys.cloud/125426"
   ]
  ],
  "ex": "สร้าง skill “Refund” และ “VIP” แล้วให้คะแนน agent ต่างกัน",
  "pass": "แยกได้ว่าเมื่อไรใช้ skill และเมื่อไรใช้ queue",
  "p": 1
 },
 {
  "d": 9,
  "t": "วิธี routing",
  "links": [
   [
    "Evaluation and routing methods",
    "https://help.genesys.cloud/42040"
   ],
   [
    "Bullseye matching",
    "https://help.genesys.cloud/3492"
   ],
   [
    "Agent utilization",
    "https://help.genesys.cloud/4728"
   ]
  ],
  "ex": "เลือก evaluation method ให้ทั้ง 3 queue และเขียนเหตุผล",
  "pass": "เทียบ Best Available Skills, All Skills Matching และ Disregard Skills ได้",
  "p": 1
 },
 {
  "d": 10,
  "t": "หลังวางสาย",
  "links": [
   [
    "Wrap-up code administration",
    "https://help.genesys.cloud/8240"
   ],
   [
    "Set up wrap-up codes",
    "https://help.genesys.cloud/52872"
   ]
  ],
  "ex": "ออกแบบและสร้าง wrap-up code ไม่เกิน 8 ตัวต่อ queue",
  "pass": "code ไม่ซ้อนกัน และตอบคำถามธุรกิจได้",
  "p": 1
 },
 {
  "d": 11,
  "t": "ตัวชี้วัด",
  "links": [
   [
    "Metric definitions",
    "https://help.genesys.cloud/87"
   ],
   [
    "Plan metrics and reporting",
    "https://help.genesys.cloud/articles/plan-metrics-measurement-and-reporting/"
   ]
  ],
  "ex": "ทำโจทย์คำนวณด้านล่าง",
  "pass": "คำนวณได้ครบ และบอกได้ว่าค่าไหนควรแก้ก่อน",
  "p": 1
 },
 {
  "d": 12,
  "t": "ทบทวนและสอบ Phase 1",
  "links": [],
  "ex": "เขียนเอกสาร 1 หน้า: ออกแบบ queue, skill และ wrap-up ของ Smile Shop",
  "pass": "ผ่านรายการด้านล่างครบ",
  "p": 1
 },
 {
  "d": 13,
  "t": "เริ่มใช้งาน client",
  "links": [
   [
    "Get started for agents",
    "https://help.genesys.cloud/49760/"
   ],
   [
    "Select a phone",
    "https://help.genesys.cloud/77831"
   ],
   [
    "Test media settings",
    "https://help.genesys.cloud/129841"
   ]
  ],
  "ex": "เข้าระบบด้วยบัญชี agent เลือกโทรศัพท์ และทดสอบไมค์กับลำโพง",
  "pass": "พร้อมรับสายภายใน 5 นาทีหลังเข้าระบบ",
  "core": "วันแรกของ agent มี 3 อย่างที่ต้องพร้อมก่อนรับสาย: เข้าระบบได้ เลือกโทรศัพท์แล้ว และไมค์กับลำโพงใช้ได้ ถ้ายังไม่เลือกโทรศัพท์ ไอคอน Calls จะเป็นสีแดง",
  "p": 2
 },
 {
  "d": 14,
  "t": "สถานะและ On Queue",
  "links": [
   [
    "Agent presence and status",
    "https://help.genesys.cloud/64488"
   ],
   [
    "On Queue and Off Queue",
    "https://help.genesys.cloud/696"
   ],
   [
    "Choose queues to work",
    "https://help.genesys.cloud/10906"
   ]
  ],
  "ex": "เปลี่ยนสถานะให้ครบ แล้วจดว่าสถานะไหนรับงานได้",
  "pass": "อธิบายได้ว่าทำไม agent ออนไลน์แต่ไม่มีสายเข้า",
  "core": "Available แปลว่าออนไลน์ แต่ยังไม่รับงานจาก queue ต้องเปิด On Queue ก่อน ถ้าปล่อยสายจนหมดเวลา สถานะจะเป็น Not Responding และงานกลับเข้า queue",
  "p": 2
 },
 {
  "d": 15,
  "t": "Agent Workspace และสายเข้า",
  "links": [
   [
    "Navigate the Agent Workspace",
    "https://help.genesys.cloud/700"
   ],
   [
    "Accept interactions",
    "https://help.genesys.cloud/77904"
   ],
   [
    "Voice interactions",
    "https://help.genesys.cloud/62396"
   ]
  ],
  "ex": "ฝึกรับสาย พักสาย ปิดเสียง และวางสาย 5 รอบ",
  "pass": "ใช้ปุ่มควบคุมสายได้โดยไม่ลังเล",
  "core": "Agent Workspace มี 3 ส่วน: รายการบทสนทนาทางซ้าย บทสนทนาตรงกลาง และเครื่องมือทางขวา ตอนพักสายลูกค้าจะได้ยินเพลงรอ ส่วนปิดเสียงลูกค้าจะได้ยินความเงียบ",
  "p": 2
 },
 {
  "d": 16,
  "t": "โอนสายและ callback",
  "links": [
   [
    "Transfer voice interactions",
    "https://help.genesys.cloud/7195"
   ],
   [
    "Callback interactions",
    "https://help.genesys.cloud/126008"
   ],
   [
    "Voicemail interactions",
    "https://help.genesys.cloud/141069"
   ]
  ],
  "ex": "โอนสายจาก Support ไป Billing หลายแบบ แล้วเทียบสิ่งที่ลูกค้าได้ยิน",
  "pass": "เลือกวิธีโอนให้ตรงกับสถานการณ์ได้",
  "core": "Blind transfer ส่งต่อทันที ส่วน Consult transfer คุยกับปลายทางก่อนแล้วค่อยโอน เรื่องซับซ้อนหรือลูกค้าไม่พอใจควรใช้ consult เพื่อไม่ให้ลูกค้าต้องเล่าใหม่",
  "p": 2
 },
 {
  "d": 17,
  "t": "งาน digital",
  "links": [
   [
    "Email interactions",
    "https://help.genesys.cloud/62332"
   ],
   [
    "Message interactions",
    "https://help.genesys.cloud/150273"
   ],
   [
    "Transfer a digital interaction",
    "https://help.genesys.cloud/126120"
   ]
  ],
  "ex": "เขียนคำตอบอีเมล 2 ฉบับและแชต 2 บทสนทนาของ Smile Shop ถ้า org เปิดช่องทางแล้วให้ตอบในระบบ",
  "pass": "บอกความต่างของการรับสายกับรับหลายแชตพร้อมกันได้",
  "core": "งาน digital ทำหลายบทสนทนาพร้อมกันได้ เพราะลูกค้าไม่ได้รอฟังทุกวินาที แต่ทุกคำที่พิมพ์ถูกเก็บไว้ จึงต้องสั้น ชัด และครบ",
  "p": 2
 },
 {
  "d": 18,
  "t": "Canned response และ script",
  "links": [
   [
    "About canned responses",
    "https://help.genesys.cloud/51965"
   ],
   [
    "Scripting concepts",
    "https://help.genesys.cloud/24028"
   ],
   [
    "Create a script",
    "https://help.genesys.cloud/4297"
   ]
  ],
  "ex": "สร้าง canned response 5 ข้อความ และ script หนึ่งหน้าที่มีคำทักทายกับช่องเลขคำสั่งซื้อ",
  "pass": "script แสดงผลถูกต้องใน Preview",
  "core": "Canned response คือคำตอบสำเร็จรูปที่ agent หยิบไปใช้ ส่วน script คือหน้าจอที่พาพูดและเก็บข้อมูลทีละช่อง ใช้คู่กันเพื่อให้ทุกคนตอบมาตรฐานเดียวกัน",
  "p": 2
 },
 {
  "d": 19,
  "t": "ปิดงานและมุมหัวหน้างาน",
  "links": [
   [
    "After-contact work",
    "https://help.genesys.cloud/2724"
   ],
   [
    "Wrap-up codes",
    "https://help.genesys.cloud/3473"
   ],
   [
    "Queues Activity Summary",
    "https://help.genesys.cloud/89051"
   ],
   [
    "Interactions view",
    "https://help.genesys.cloud/4155"
   ]
  ],
  "ex": "ปิดงาน 3 สายด้วย code ต่างกัน แล้วหาทั้ง 3 สายใน Interactions view",
  "pass": "ตามรอยสายจากหน้า agent ไปถึงหน้าหัวหน้างานได้",
  "core": "หลังวางสายมีงานต่อที่เรียกว่า after-call work เลือก wrap-up code แล้วกด Done จากนั้นหัวหน้างานจะเห็นสายนี้ใน Interactions พร้อมเวลาและ code",
  "p": 2
 },
 {
  "d": 20,
  "t": "สอบ Phase 2",
  "links": [
   [
    "About agent interactions",
    "https://help.genesys.cloud/49779/"
   ]
  ],
  "ex": "เล่นบทบาทสมมติ 3 กรณี: ถามราคา, ขอคืนเงินแล้วโอน, ลูกค้าโกรธและขอให้โทรกลับ",
  "pass": "ผ่านรายการด้านล่างครบ",
  "core": "วันสอบไม่ใช่การจำปุ่ม แต่คือการเลือกวิธีให้ตรงกับสถานการณ์ ลองพูดเหตุผลออกเสียงทุกครั้งก่อนกดโอนหรือพักสาย",
  "p": 2
 },
 {
  "d": 21,
  "t": "รู้จัก Architect",
  "links": [
   [
    "Architect overview",
    "https://help.genesys.cloud/1441"
   ],
   [
    "Key concepts",
    "https://help.genesys.cloud/15953"
   ],
   [
    "Home page",
    "https://help.genesys.cloud/60227"
   ],
   [
    "Permissions",
    "https://help.genesys.cloud/8147"
   ]
  ],
  "ex": "เปิด Architect แล้วหา flow แต่ละประเภทให้เจอ",
  "pass": "แยก flow, menu, task และ action ได้",
  "core": "Architect คือที่วาดเส้นทางของลูกค้า Flow คือทั้งผัง Menu คือจุดให้เลือก Task คือชุดงานที่ทำต่อกัน และ Action คือกล่องคำสั่งหนึ่งกล่อง",
  "p": 3
 },
 {
  "d": 22,
  "t": "ออกแบบก่อนสร้าง",
  "links": [
   [
    "Basic flow design steps",
    "https://help.genesys.cloud/articles/basic-call-flow-design-steps/"
   ],
   [
    "Inbound flows overview",
    "https://help.genesys.cloud/2501"
   ]
  ],
  "ex": "วาดผัง IVR ของ Smile Shop: 1 Sales, 2 Support, 3 Billing",
  "pass": "ทุกเส้นทางมีจุดจบ และเมนูหลักไม่เกิน 4 ข้อ",
  "core": "วาดบนกระดาษก่อนสร้างเสมอ ทุกเส้นต้องจบที่คน ข้อความ หรือวางสาย เมนูยิ่งยาว ลูกค้ายิ่งจำไม่ได้",
  "p": 3
 },
 {
  "d": 23,
  "t": "Prompt",
  "links": [
   [
    "Lesson 1",
    "https://help.genesys.cloud/blog/articles/lesson-1-create-upload-audio-prompts/"
   ],
   [
    "Prompts overview",
    "https://help.genesys.cloud/6082"
   ]
  ],
  "ex": "ทำ Lesson 1 แล้วอัดคำทักทายของ Smile Shop",
  "pass": "เล่น prompt ใน Architect ได้",
  "core": "Prompt คือเสียงที่ใช้ซ้ำได้ แก้ที่เดียวเปลี่ยนทุก flow ที่เรียกใช้ เขียนให้สั้น และบอกสิ่งที่จะได้ก่อนบอกเลขที่ต้องกด",
  "p": 3
 },
 {
  "d": 24,
  "t": "Flow แรกและเมนู",
  "links": [
   [
    "Lesson 2",
    "https://help.genesys.cloud/articles/lesson-2-create-initial-flow-add-starting-menu/"
   ],
   [
    "Create an inbound flow",
    "https://help.genesys.cloud/3792"
   ]
  ],
  "ex": "ทำ Lesson 2 ให้จบ",
  "pass": "มี flow ที่มีเมนูเริ่มต้น",
  "core": "Flow แรกมีแค่คำทักทาย เมนู และปลายทาง Save คือเก็บร่าง ส่วน Publish คือเปิดให้ลูกค้าได้ยินจริง สองปุ่มนี้ไม่เหมือนกัน",
  "p": 3
 },
 {
  "d": 25,
  "t": "Task ที่ใช้ซ้ำ",
  "links": [
   [
    "Lesson 3",
    "https://help.genesys.cloud/32304"
   ],
   [
    "Lesson 4",
    "https://help.genesys.cloud/blog/articles/lesson-4-create-reusable-tasks-pet-tracking-services/"
   ],
   [
    "Task editor overview",
    "https://help.genesys.cloud/8382"
   ]
  ],
  "ex": "ทำ Lesson 3–4",
  "pass": "บอกได้ว่าเมื่อไรใช้ menu และเมื่อไรใช้ task",
  "core": "ใช้ menu เมื่อต้องให้ลูกค้าเลือก ใช้ task เมื่อระบบทำงานต่อกันเอง ถ้าพบขั้นตอนเดิมสองที่ ให้แยกเป็น task ที่เรียกซ้ำได้",
  "p": 3
 },
 {
  "d": 26,
  "t": "จัดเมนูและรับมือความผิดพลาด",
  "links": [
   [
    "Lesson 5",
    "https://help.genesys.cloud/32306"
   ],
   [
    "Lesson 6",
    "https://help.genesys.cloud/15958"
   ],
   [
    "Event handling",
    "https://help.genesys.cloud/12985"
   ]
  ],
  "ex": "ทำ Lesson 5–6 แล้วลองกดผิดกับไม่กดอะไรเลย",
  "pass": "ลูกค้าที่กดผิดไม่หลุดสายโดยไม่มีคำอธิบาย",
  "core": "ลูกค้าจริงกดผิดและเงียบบ่อย flow ที่ดีต้องบอกว่าเกิดอะไรขึ้น ให้ลองใหม่ และมีทางไปหาคนเมื่อครบจำนวนครั้ง",
  "p": 3
 },
 {
  "d": 27,
  "t": "ภาษา, TTS และ publish",
  "links": [
   [
    "Lesson 7",
    "https://help.genesys.cloud/?p=15080"
   ],
   [
    "Lesson 8",
    "https://help.genesys.cloud/15961"
   ],
   [
    "About TTS engines",
    "https://help.genesys.cloud/190921"
   ]
  ],
  "ex": "ทำ Lesson 7–8 แล้วลองเสียงไทยถ้า org มี enhanced TTS",
  "pass": "flow ผ่าน validate และ publish ได้",
  "core": "TTS เปลี่ยนข้อความเป็นเสียง ภาษาไทยมีใน enhanced TTS แต่ไม่มีใน default TTS ก่อน publish ต้องผ่าน validate ซึ่งตรวจโครงสร้าง ไม่ได้ตรวจว่าคำพูดฟังรู้เรื่อง",
  "p": 3
 },
 {
  "d": 28,
  "t": "ตัวแปรและ expression",
  "links": [
   [
    "Variables and expressions",
    "https://help.genesys.cloud/186435"
   ],
   [
    "Work with expressions",
    "https://help.genesys.cloud/?p=23258"
   ],
   [
    "Tips",
    "https://help.genesys.cloud/8968"
   ]
  ],
  "ex": "เก็บเลขที่ลูกค้ากดลงตัวแปร แล้วแยกเส้นทางตามค่านั้น",
  "pass": "อธิบาย NOT_SET และแก้ expression ที่ผิดได้",
  "core": "ตัวแปรคือกล่องเก็บค่าระหว่างสาย เช่น Flow.OrderId ค่า NOT_SET แปลว่ายังไม่มีใครใส่อะไรลงไป ต้องเช็กก่อนใช้เสมอ",
  "p": 3
 },
 {
  "d": 29,
  "t": "เวลาทำการและเบอร์โทร",
  "links": [
   [
    "Schedules",
    "https://help.genesys.cloud/41705"
   ],
   [
    "Create a schedule",
    "https://help.genesys.cloud/41706"
   ],
   [
    "Add a call route",
    "https://help.genesys.cloud/151067"
   ],
   [
    "Emergencies",
    "https://help.genesys.cloud/150904"
   ]
  ],
  "ex": "ตั้งเวลา จ.–ศ. 9:00–18:00 และวันหยุด 1 วัน แล้วผูก flow กับเบอร์",
  "pass": "โทรในเวลาและนอกเวลาแล้วได้ยินต่างกัน",
  "core": "Schedule บอกว่าเปิดเมื่อไร Call route บอกว่าเบอร์นี้ไป flow ไหนในแต่ละช่วง แยกสองอย่างนี้ออกจากกัน เวลาเปลี่ยนวันหยุดจะได้ไม่ต้องแก้ flow",
  "p": 3
 },
 {
  "d": 30,
  "t": "ส่งเข้า queue และช่วงรอสาย",
  "links": [
   [
    "Transfer to ACD",
    "https://help.genesys.cloud/7192"
   ],
   [
    "In-queue flows overview",
    "https://help.genesys.cloud/34491"
   ],
   [
    "Callbacks overview",
    "https://help.genesys.cloud/166631"
   ]
  ],
  "ex": "เชื่อมเมนู 3 ข้อเข้ากับ 3 queue และใส่ข้อความระหว่างรอ",
  "pass": "สายถึง agent ที่มี skill ตรง",
  "core": "Transfer to ACD คือจุดที่สายออกจาก IVR ไปเข้า queue เลือก queue ใส่ skill และตั้ง priority ได้ จากนั้น in-queue flow จะดูแลลูกค้าระหว่างรอ",
  "p": 3
 },
 {
  "d": 31,
  "t": "ใช้ซ้ำและเผื่อพลาด",
  "links": [
   [
    "Common module flows",
    "https://help.genesys.cloud/199755"
   ],
   [
    "Reuse common processes",
    "https://help.genesys.cloud/240712"
   ],
   [
    "Failure paths",
    "https://help.genesys.cloud/110323"
   ]
  ],
  "ex": "แยกส่วนเช็กเวลาทำการหรือคำทักทายเป็น common module",
  "pass": "ทุก action ที่ล้มเหลวได้มีทางออก",
  "core": "Common module คือชิ้นส่วนที่หลาย flow ใช้ร่วมกัน และทุก action ที่ล้มเหลวได้ต้องมีเส้น Failure ที่พาลูกค้าไปต่อ",
  "p": 3
 },
 {
  "d": 32,
  "t": "ทดสอบและแก้ปัญหา",
  "links": [
   [
    "Test a flow",
    "https://help.genesys.cloud/62267"
   ],
   [
    "Validate a flow",
    "https://help.genesys.cloud/2707"
   ],
   [
    "Replay mode",
    "https://help.genesys.cloud/305583"
   ],
   [
    "Previous versions",
    "https://help.genesys.cloud/34951"
   ]
  ],
  "ex": "เขียน test case 10 ข้อ รันครบ แล้วใช้ replay หาจุดที่ผิด",
  "pass": "แก้ได้โดยรู้สาเหตุ ไม่ใช่ลองสุ่ม",
  "core": "ทดสอบทั้งทางที่ถูกและทางที่พัง เขียนสิ่งที่คาดไว้ก่อนลอง แล้วเทียบกับสิ่งที่เกิด Replay ช่วยดูว่าสายเดินผ่านกล่องไหนบ้าง",
  "p": 3
 },
 {
  "d": 33,
  "t": "สอบ Phase 3",
  "links": [
   [
    "Flow best practices",
    "https://developer.genesys.cloud/routing/architect/architect-flow-best-practices"
   ]
  ],
  "ex": "ให้คนที่ไม่เคยเห็น flow โทรเข้า IVR ของ Smile Shop",
  "pass": "ผ่านรายการด้านล่างครบ",
  "core": "ให้คนที่ไม่เคยเห็นผังโทรเข้ามา แล้วเงียบไว้ จุดที่เขาหยุดคิดคือจุดที่ต้องแก้",
  "p": 3
 },
 {
  "d": 34,
  "t": "รู้จัก Data Table",
  "links": [
   [
    "Work with data tables",
    "https://help.genesys.cloud/articles/work-with-data-tables/"
   ],
   [
    "Create a data table",
    "https://help.genesys.cloud/159548"
   ]
  ],
  "ex": "สร้างตาราง MenuConfig ใช้เลขเมนูเป็น reference key มีคอลัมน์ชื่อ queue, ข้อความประกาศ และสถานะเปิดปิด",
  "pass": "อธิบาย reference key และชนิดคอลัมน์ได้",
  "core": "Data Table เหมือนตารางเล็กในระบบ Reference key คือช่องที่ใช้ค้นและห้ามซ้ำ เหมาะกับค่าที่ทีมงานอยากแก้เอง เช่น ประกาศ",
  "p": 4
 },
 {
  "d": 35,
  "t": "จัดการข้อมูล",
  "links": [
   [
    "Manage a data table",
    "https://help.genesys.cloud/159786"
   ],
   [
    "Import or export",
    "https://help.genesys.cloud/213516"
   ]
  ],
  "ex": "export เป็นไฟล์ แก้ 3 แถว แล้ว import กลับ",
  "pass": "รู้ว่า import กระทบแถวเดิมอย่างไรก่อนใช้จริง",
  "core": "Import ช่วยแก้หลายแถวพร้อมกัน แต่เลือกโหมดผิดอาจทับข้อมูลเดิมได้ Export เก็บสำรองก่อนทุกครั้ง",
  "p": 4
 },
 {
  "d": 36,
  "t": "ค้นตารางจาก IVR",
  "links": [
   [
    "Data Table Lookup action",
    "https://help.genesys.cloud/158354"
   ]
  ],
  "ex": "ให้ IVR อ่านประกาศจาก MenuConfig และทดสอบทาง Found, Not Found และ Failure",
  "pass": "เปลี่ยนประกาศได้โดยไม่แก้ flow",
  "core": "Data Table Lookup มี 3 ทาง: Found พบแถว, Not Found ไม่มีแถวนั้น, Failure ค้นไม่สำเร็จ สองทางหลังไม่เหมือนกันและต้องมีปลายทางทั้งคู่",
  "p": 4
 },
 {
  "d": 37,
  "t": "API และ JSON เบื้องต้น",
  "links": [
   [
    "How data actions work",
    "https://help.genesys.cloud/177839"
   ],
   [
    "Concepts",
    "https://help.genesys.cloud/177847"
   ]
  ],
  "ex": "เขียน JSON ของคำสั่งซื้อหนึ่งรายการ แล้วชี้ว่าอะไรคือ request และ response",
  "pass": "อ่าน JSON และบอกชนิดข้อมูลได้",
  "core": "API คือวิธีที่ระบบหนึ่งถามอีกระบบ Request คือคำถาม Response คือคำตอบ และ JSON คือรูปแบบที่ใช้เขียนทั้งคู่",
  "p": 4
 },
 {
  "d": 38,
  "t": "ติดตั้ง integration",
  "links": [
   [
    "About the Genesys Cloud data actions integration",
    "https://help.genesys.cloud/144553"
   ],
   [
    "Create an OAuth client",
    "https://help.genesys.cloud/188023"
   ],
   [
    "Add the integration",
    "https://help.genesys.cloud/177879"
   ]
  ],
  "ex": "สร้าง OAuth client ด้วยสิทธิ์น้อยที่สุด แล้วเปิด integration",
  "pass": "integration เป็นสถานะ active และ secret ไม่ถูกแชร์",
  "core": "OAuth client คือบัตรผ่านของโปรแกรม ให้สิทธิ์เท่าที่จำเป็น และเก็บ client secret เหมือนรหัสผ่าน",
  "p": 4
 },
 {
  "d": 39,
  "t": "Custom action และ contract",
  "links": [
   [
    "About custom actions",
    "https://help.genesys.cloud/178269"
   ],
   [
    "Create a custom action",
    "https://help.genesys.cloud/141862"
   ],
   [
    "Add contracts",
    "https://help.genesys.cloud/141876"
   ]
  ],
  "ex": "สร้าง action ค้น queue จากชื่อ กำหนด input 1 ช่องและ output 2 ช่อง",
  "pass": "แยก input contract กับ output contract ได้",
  "core": "Contract คือข้อตกลงว่าต้องส่งอะไรเข้าและได้อะไรกลับ กำหนดให้ชัดก่อน แล้วคนสร้าง flow ไม่ต้องรู้ว่าข้างในเรียก API อย่างไร",
  "p": 4
 },
 {
  "d": 40,
  "t": "Request, response และทดสอบ",
  "links": [
   [
    "Request configuration",
    "https://help.genesys.cloud/138534"
   ],
   [
    "Response configuration",
    "https://help.genesys.cloud/135983"
   ],
   [
    "Test data actions",
    "https://help.genesys.cloud/141929"
   ]
  ],
  "ex": "ทำ action ของวันที่ 39 ให้ทดสอบผ่าน แล้วตั้งใจใส่ค่าผิดเพื่ออ่าน error",
  "pass": "test ผ่าน และอธิบาย error ได้ 2 แบบ",
  "core": "อ่าน error จากตัวเลข: 400 ข้อมูลผิดรูป, 401 ยืนยันตัวไม่ผ่าน, 403 ไม่มีสิทธิ์, 404 ไม่พบ, 429 เรียกถี่เกิน, 500 ปลายทางพัง",
  "p": 4
 },
 {
  "d": 41,
  "t": "เรียกจาก Architect",
  "links": [
   [
    "Use data actions in Architect",
    "https://help.genesys.cloud/177924"
   ],
   [
    "Example call flow",
    "https://help.genesys.cloud/177939"
   ],
   [
    "Troubleshoot in flows",
    "https://help.genesys.cloud/177987"
   ]
  ],
  "ex": "ใส่ Call Data Action ใน IVR พร้อมทาง Success, Failure และ Timeout",
  "pass": "ปิด integration แล้วสายยังไปถึง agent",
  "core": "Call Data Action มี Success, Failure และ Timeout ระบบปลายทางล่มได้เสมอ คำถามที่ต้องตอบคือ ลูกค้าจะไปไหนต่อ",
  "p": 4
 },
 {
  "d": 42,
  "t": "ต่อระบบภายนอก",
  "links": [
   [
    "Web services data actions",
    "https://help.genesys.cloud/127163"
   ],
   [
    "Credential types",
    "https://help.genesys.cloud/147459"
   ],
   [
    "Security for data actions",
    "https://help.genesys.cloud/208748"
   ]
  ],
  "ex": "สร้าง mock API ที่ส่งสถานะคำสั่งซื้อสมมติ แล้วทำ action GetOrderStatus",
  "pass": "ใส่เลขคำสั่งซื้อแล้วได้สถานะกลับมา",
  "core": "Web services data action ใช้เรียกระบบนอก Genesys Cloud ปลายทางต้องเข้าถึงได้จากอินเทอร์เน็ต และข้อมูลฝึกต้องเป็นข้อมูลสมมติ",
  "p": 4
 },
 {
  "d": 43,
  "t": "สอบ Phase 4",
  "links": [
   [
    "Data action fails during testing",
    "https://help.genesys.cloud/191159"
   ]
  ],
  "ex": "รวมทุกอย่าง: ลูกค้ากดเลขคำสั่งซื้อ IVR อ่านสถานะ แล้วเสนอคุยกับ agent",
  "pass": "ผ่านรายการด้านล่างครบ",
  "core": "วันนี้รวมทุกชิ้น: ลูกค้ากดเลข ระบบค้น อ่านผล แล้วเสนอคุยกับคน ทดสอบให้ครบทั้งพบ ไม่พบ และระบบล่ม",
  "p": 4
 },
 {
  "d": 44,
  "t": "แนวคิดของ bot",
  "links": [
   [
    "About bots",
    "https://help.genesys.cloud/207068"
   ],
   [
    "Key concepts",
    "https://help.genesys.cloud/231574"
   ],
   [
    "Build a bot",
    "https://help.genesys.cloud/235361"
   ]
  ],
  "ex": "เลือก 3 งานของ Smile Shop ที่ bot ควรทำ และ 2 งานที่ไม่ควรทำ",
  "pass": "แยก intent, utterance และ slot ได้",
  "core": "Intent คือสิ่งที่ลูกค้าอยากทำ Utterance คือประโยคที่ใช้พูด และ Slot คือข้อมูลที่ต้องเก็บ งานที่เสี่ยงหรืออ่อนไหวไม่ควรให้ bot ทำ",
  "p": 5
 },
 {
  "d": 45,
  "t": "Intent และ utterance",
  "links": [
   [
    "Intents overview",
    "https://help.genesys.cloud/231865"
   ],
   [
    "Utterances overview",
    "https://help.genesys.cloud/231641"
   ],
   [
    "Work with intents",
    "https://help.genesys.cloud/230295"
   ]
  ],
  "ex": "สร้าง intent CheckOrder, ReturnItem, TalkToAgent ใส่ประโยคตัวอย่าง 20–30 ประโยคต่อ intent",
  "pass": "ประโยคของแต่ละ intent ไม่ซ้ำความหมายกัน",
  "core": "ประโยคตัวอย่างต้องหลากหลายเหมือนคนจริง ถ้าสอง intent ใช้ประโยคคล้ายกัน bot จะสับสน ควรรวมหรือแยกให้ชัด",
  "p": 5
 },
 {
  "d": 46,
  "t": "Slot",
  "links": [
   [
    "Slots overview",
    "https://help.genesys.cloud/230290"
   ],
   [
    "Built-in slot types",
    "https://help.genesys.cloud/261538"
   ],
   [
    "Custom list",
    "https://help.genesys.cloud/261589"
   ],
   [
    "Map slots",
    "https://help.genesys.cloud/230297"
   ]
  ],
  "ex": "เพิ่ม slot เลขคำสั่งซื้อและเหตุผลการคืนสินค้า",
  "pass": "bot ถามเฉพาะข้อมูลที่ยังขาด",
  "core": "ถ้าลูกค้าบอกเลขคำสั่งซื้อมาแล้ว bot ต้องไม่ถามซ้ำ slot ที่ดีเก็บเฉพาะข้อมูลที่ใช้จริง",
  "p": 5
 },
 {
  "d": 47,
  "t": "Voice bot",
  "links": [
   [
    "Create a bot for an inbound flow",
    "https://help.genesys.cloud/231557"
   ],
   [
    "Call Bot Flow action",
    "https://help.genesys.cloud/232080"
   ]
  ],
  "ex": "เรียก bot จาก IVR ของ Phase 3 แทนเมนูตัวเลข",
  "pass": "พูด “Where is my order” แล้วไปถูกเส้นทาง",
  "core": "Voice bot ต้องแปลงเสียงเป็นข้อความก่อนเข้าใจ จึงผิดได้สองชั้น คำถามควรสั้น และเปิดให้พูดแทรกหรือขอคุยกับคนได้",
  "p": 5
 },
 {
  "d": 48,
  "t": "Digital bot บนเว็บ",
  "links": [
   [
    "Create a digital bot",
    "https://help.genesys.cloud/272683"
   ],
   [
    "Call Digital Bot Flow",
    "https://help.genesys.cloud/274191"
   ],
   [
    "Configure Messenger",
    "https://help.genesys.cloud/239313"
   ],
   [
    "Deploy Messenger",
    "https://help.genesys.cloud/239328"
   ]
  ],
  "ex": "สร้าง digital bot ที่มี quick reply และทดลองผ่าน Messenger",
  "pass": "แชตจากหน้าเว็บทดสอบได้",
  "core": "Digital bot อยู่ในแชต ใช้ quick reply เป็นปุ่มให้เลือกได้ Messenger คือหน้าต่างแชตที่นำไปวางบนเว็บ",
  "p": 5
 },
 {
  "d": 49,
  "t": "เชื่อมข้อมูล",
  "links": [
   [
    "Pass data to and from a bot",
    "https://help.genesys.cloud/231680"
   ],
   [
    "Confirmations overview",
    "https://help.genesys.cloud/231858"
   ]
  ],
  "ex": "ให้ bot ยืนยันเลขคำสั่งซื้อ แล้วเรียก GetOrderStatus",
  "pass": "bot ส่งเลขคำสั่งซื้อและ intent กลับมาที่ flow",
  "core": "ข้อมูลที่ bot เก็บได้ต้องส่งต่อให้ flow และ agent ยืนยันค่าสำคัญก่อนใช้ เช่น เลขคำสั่งซื้อ",
  "p": 5
 },
 {
  "d": 50,
  "t": "ทดสอบและปรับปรุง",
  "links": [
   [
    "Test a bot flow",
    "https://help.genesys.cloud/238839"
   ],
   [
    "Intent health",
    "https://help.genesys.cloud/303271"
   ],
   [
    "Learning",
    "https://help.genesys.cloud/235158"
   ],
   [
    "Best practices",
    "https://help.genesys.cloud/232270"
   ]
  ],
  "ex": "ทดสอบ 20 ประโยคที่ไม่เคยใช้สอน แล้วแก้ intent ที่สับสน",
  "pass": "รู้ว่าประโยคไหนพลาดและพลาดเพราะอะไร",
  "core": "ทดสอบด้วยประโยคที่ไม่เคยใช้สอน แล้วจดว่าพลาดเพราะไม่รู้จัก หรือสับสนกับ intent อื่น วิธีแก้ต่างกัน",
  "p": 5
 },
 {
  "d": 51,
  "t": "สอบ Phase 5",
  "links": [
   [
    "About Digital Bot Flows",
    "https://help.genesys.cloud/281746"
   ]
  ],
  "ex": "ให้คนอื่นใช้ bot ทั้งสองช่องทางโดยไม่บอกวิธี",
  "pass": "ผ่านรายการด้านล่างครบ",
  "core": "ดูว่าคนใช้ถึงเป้าหมายไหมโดยไม่ต้องอธิบาย และขอคุยกับคนได้ทุกจุดหรือไม่",
  "p": 5
 },
 {
  "d": 52,
  "t": "ภาพรวม AI และค่าใช้จ่าย",
  "links": [
   [
    "AI overview",
    "https://help.genesys.cloud/376598/"
   ],
   [
    "Agent Copilot overview",
    "https://help.genesys.cloud/372979"
   ],
   [
    "Experience Units",
    "https://help.genesys.cloud/329429"
   ]
  ],
  "ex": "ทำตารางเทียบ bot flow, Virtual Agent, agentic virtual agent และ Copilot",
  "pass": "เลือกเครื่องมือให้ 5 สถานการณ์ได้พร้อมเหตุผล",
  "core": "Bot flow ทำตามผัง Virtual Agent ใช้ความรู้ช่วยตอบ Agentic เลือกขั้นตอนและเครื่องมือเองในขอบเขต ส่วน Copilot ช่วย agent ที่เป็นคน",
  "p": 6
 },
 {
  "d": 53,
  "t": "Knowledge base",
  "links": [
   [
    "Overview",
    "https://help.genesys.cloud/279057"
   ],
   [
    "Quick start",
    "https://help.genesys.cloud/278667"
   ],
   [
    "Add articles",
    "https://help.genesys.cloud/279603"
   ],
   [
    "Test queries",
    "https://help.genesys.cloud/279611"
   ]
  ],
  "ex": "เขียน FAQ ของ Smile Shop 10 ข้อ publish แล้วทดสอบ 10 คำถาม",
  "pass": "ค้นเจอคำตอบที่ถูกอย่างน้อย 8 ข้อ",
  "core": "AI ตอบได้ดีเท่ากับบทความที่มี หนึ่งบทความควรตอบหนึ่งคำถาม ใช้คำที่ลูกค้าใช้ ไม่ใช่คำภายในบริษัท",
  "p": 6
 },
 {
  "d": 54,
  "t": "Virtual Agent",
  "links": [
   [
    "About Virtual Agent",
    "https://help.genesys.cloud/354054/"
   ],
   [
    "Add Virtual Agent to a flow",
    "https://help.genesys.cloud/354492"
   ],
   [
    "Add knowledge",
    "https://help.genesys.cloud/244781"
   ]
  ],
  "ex": "เปิด Virtual Agent ใน bot ของ Phase 5 และเชื่อม knowledge base",
  "pass": "bot ตอบ FAQ และยังเช็กคำสั่งซื้อได้",
  "core": "Virtual Agent เพิ่มการตอบจาก knowledge base ให้ bot แต่การเช็กข้อมูลเฉพาะลูกค้ายังต้องเรียก data action",
  "p": 6
 },
 {
  "d": 55,
  "t": "AI Studio และ AI Guides",
  "links": [
   [
    "AI Studio overview",
    "https://help.genesys.cloud/378877"
   ],
   [
    "AI Guides overview",
    "https://help.genesys.cloud/376338"
   ],
   [
    "Write guides",
    "https://help.genesys.cloud/379241"
   ],
   [
    "Connect guides",
    "https://help.genesys.cloud/378738"
   ]
  ],
  "ex": "เขียน guide \"ขอคืนสินค้า\" เป็นอังกฤษ แล้วเรียกด้วย Call Guide",
  "pass": "guide ทำตามขั้นตอนและส่งต่อเมื่อเกินขอบเขต",
  "core": "Guide คือคู่มือที่เขียนให้ AI ทำตาม บอกเป้าหมาย ขั้นตอน และจุดที่ต้องหยุดหรือส่งต่อ",
  "p": 6
 },
 {
  "d": 56,
  "t": "Agentic virtual agent",
  "links": [
   [
    "Overview",
    "https://help.genesys.cloud/409108"
   ],
   [
    "Create",
    "https://help.genesys.cloud/409064"
   ],
   [
    "Role and guidelines",
    "https://help.genesys.cloud/409061"
   ],
   [
    "Set up tools",
    "https://help.genesys.cloud/408957"
   ]
  ],
  "ex": "สร้าง agent ของ Smile Shop และใช้ GetOrderStatus เป็น tool",
  "pass": "agent เรียก tool ถูกจังหวะใน Preview",
  "core": "Agentic virtual agent มีบทบาท แนวทาง และเครื่องมือ ยิ่งอธิบายเครื่องมือชัด AI ยิ่งเรียกถูกจังหวะ",
  "p": 6
 },
 {
  "d": 57,
  "t": "Guardrail และเชื่อม flow",
  "links": [
   [
    "Guardrails",
    "https://help.genesys.cloud/408935"
   ],
   [
    "Preview",
    "https://help.genesys.cloud/409082"
   ],
   [
    "Connect to flows",
    "https://help.genesys.cloud/409099"
   ],
   [
    "Test and troubleshoot",
    "https://help.genesys.cloud/409104"
   ]
  ],
  "ex": "เพิ่ม guardrail 3 ข้อ แล้วพยายามหลอกให้ agent ออกนอกเรื่อง 10 แบบ",
  "pass": "ทาง Success, Failure และ Timeout ไปถูกที่",
  "core": "Guardrail คือเส้นที่ห้ามข้าม ทดสอบโดยพยายามหลอกให้ข้ามเอง ไม่ใช่ถามแต่คำถามดี ๆ",
  "p": 6
 },
 {
  "d": 58,
  "t": "Capstone: ออกแบบ",
  "links": [
   [
    "Best practices for bots",
    "https://help.genesys.cloud/232270"
   ]
  ],
  "ex": "เขียนแบบ 2 หน้า: ผังระบบ ขอบเขตของ AI จุดส่งต่อคน และ test case 15 ข้อ",
  "pass": "คนอื่นอ่านแล้วเล่าระบบกลับได้",
  "core": "แบบที่ดีทำให้คนอื่นสร้างต่อได้ บอกว่าระบบทำอะไร ไม่ทำอะไร และส่งต่อคนตรงไหน",
  "p": 6
 },
 {
  "d": 59,
  "t": "Capstone: ประกอบ",
  "links": [
   [
    "Failure paths",
    "https://help.genesys.cloud/110323"
   ]
  ],
  "ex": "รวมชิ้นงานทุก Phase เป็นระบบเดียว แล้วรัน test case",
  "pass": "ผ่านอย่างน้อย 13 จาก 15 ข้อ และไม่มีสายหลุด",
  "core": "ต่อทีละส่วนแล้วทดสอบทันที อย่ารวมทั้งหมดก่อนค่อยลอง เพราะจะหาจุดผิดยาก",
  "p": 6
 },
 {
  "d": 60,
  "t": "Capstone: นำเสนอ",
  "links": [
   [
    "Agentic Virtual Agent dashboard",
    "https://help.genesys.cloud/425108"
   ]
  ],
  "ex": "สาธิตสด 20 นาที ถามตอบ 20 นาที แล้วเขียนแผนพัฒนา 30 วันถัดไป",
  "pass": "ได้อย่างน้อย 70 คะแนนตามเกณฑ์ด้านล่าง",
  "core": "เริ่มเล่าจากปัญหาของลูกค้า สาธิต แล้วบอกเหตุผลของแต่ละการออกแบบ รวมถึงสิ่งที่ระบบยังทำไม่ได้",
  "p": 6
 }
];
