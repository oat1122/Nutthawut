export default {
  root: 'AetherLens',
  summary: {
    th: 'แยกงานจับภาพ อ่าน และแปล ออกจากหน้าต่างที่เห็น',
    en: 'Capture, reading and translation kept apart from the windows',
  },
  reasons: [
    {
      title: { th: 'ทำทุกอย่างในเครื่อง ไม่ส่งภาพออกไปไหน', en: 'Do everything on the PC, send nothing out' },
      why: {
        th: 'อ่านตัวหนังสือด้วย OCR ของ Windows แล้วแปลด้วยโมเดลในเครื่อง ภาพหน้าจอที่อาจมีเรื่องส่วนตัวจึงไม่ออกจากเครื่อง',
        en: 'Windows reads the text and a local model translates it, so screenshots that may hold private things never leave the PC',
      },
      price: {
        th: 'เครื่องต้องแรงพอ และแปลได้เท่าที่โมเดลขนาดเล็กทำไหว',
        en: 'The PC must be strong enough, and a small model has its limits',
      },
    },
    {
      title: { th: 'เรียกคำสั่ง Windows ผ่านไฟล์เดียว', en: 'Call Windows through one file only' },
      why: {
        th: 'จอที่ขยาย 125% นับพิกเซลไม่เหมือนที่โปรแกรมนับ ถ้าแปลงกันหลายที่ กรอบคำแปลจะไปโผล่ผิดตำแหน่ง',
        en: 'A screen at 125% counts pixels differently from the app. Converting in many places would put the box in the wrong spot',
      },
      price: {
        th: 'ไฟล์นี้อ่านยากกว่าไฟล์อื่น และแก้พลาดแล้วกระทบทุกหน้าต่าง',
        en: 'That file is harder to read, and a mistake there hits every window',
      },
    },
    {
      title: { th: 'ใช้ ViewModel ตัวเดียวทั้งแอป', en: 'One ViewModel for the whole app' },
      why: {
        th: 'กรอบคำแปลกับหน้าตั้งค่าใช้สถานะชุดเดียวกัน เปลี่ยนภาษาในหน้าตั้งค่าแล้วรอบถัดไปใช้ทันที ไม่ต้องส่งข้อมูลหากัน',
        en: 'The overlay and settings share one state. Change the language and the next translation uses it, with nothing to pass around',
      },
      price: {
        th: 'ถ้าเพิ่มหน้าต่างอีกหลายแบบ ไฟล์นี้จะใหญ่ขึ้นและต้องแตกออก',
        en: 'With many more windows it would grow and need splitting',
      },
    },
  ],
  tree: [
    {
      name: 'Services/',
      note: {
        th: 'งานเบื้องหลัง จับภาพหน้าจอ อ่าน และแปล',
        en: 'Work behind the scenes: capture, read, translate',
      },
      logo: 'dotnet',
      why: {
        th: 'ไม่มีโค้ดหน้าตาอยู่ในนี้เลย จึงเปลี่ยนตัวอ่านหรือตัวแปลได้ทีละชิ้น โดยหน้าต่างไม่ต้องแก้ตาม',
        en: 'No interface code lives here, so the reader or translator can be swapped one at a time without touching a window',
      },
      worksWith: ['ViewModels/MainViewModel.cs'],
      children: [
        {
          name: 'CaptureService.cs',
          note: { th: 'ถ่ายภาพเฉพาะกรอบที่ลากเลือก', en: 'Captures only the selected area' },
          worksWith: ['Services/WindowsOcrService.cs'],
        },
        {
          name: 'WindowsOcrService.cs',
          note: {
            th: 'อ่านตัวหนังสือจากภาพด้วย OCR ของ Windows',
            en: 'Reads text with the OCR built into Windows',
          },
          why: {
            th: 'ใช้ของที่มากับ Windows จึงไม่ต้องแถมตัวอ่านไปกับโปรแกรม แลกกับการต้องล็อกรุ่น Windows ในไฟล์โปรเจกต์',
            en: 'It uses what Windows already has, so nothing extra ships. In return the project file must pin a Windows version',
          },
          worksWith: ['Services/CaptureService.cs', 'AetherLens.csproj'],
        },
        {
          name: 'OllamaService.cs',
          note: { th: 'ส่งให้โมเดลในเครื่องแปล แล้วรับทีละคำ', en: 'Sends text to the local model, word by word' },
          logo: 'ollama',
          why: {
            th: 'รับคำแปลแบบทยอยมา คนอ่านจึงเห็นประโยคแรกทันที ไม่ต้องรอให้แปลจบทั้งย่อหน้า',
            en: 'The translation arrives bit by bit, so reading starts at once instead of after the whole paragraph',
          },
          worksWith: ['Models'],
        },
        {
          name: 'Interop.cs',
          note: {
            th: 'คำสั่ง Windows ทั้งหมด เช่น ปุ่มลัดและตำแหน่งจอ',
            en: 'All Windows calls: shortcuts and screen position',
          },
          why: {
            th: 'เป็นที่เดียวที่แปลงพิกเซลจริงของจอเป็นหน่วยของโปรแกรม ถ้าทำหลายที่ กรอบจะเลื่อนผิดเมื่อใช้หลายจอ',
            en: 'The only place that turns real pixels into app units. Done in several places, boxes shift on mixed screens',
          },
          worksWith: ['Views', 'app.manifest', 'SelfCheck.cs'],
        },
      ],
    },
    {
      name: 'ViewModels/',
      note: { th: 'สมองของแอป รู้ว่าตอนนี้ทำถึงขั้นไหน', en: 'The brain: knows which step the app is on' },
      logo: 'dotnet',
      why: {
        th: 'คั่นกลางระหว่างหน้าต่างกับงานเบื้องหลัง หน้าต่างจึงไม่ต้องรู้ว่าคำแปลมาจากไหน',
        en: 'It stands between windows and services, so a window never needs to know where a translation comes from',
      },
      worksWith: ['Services', 'Views', 'Models'],
      children: [
        {
          name: 'MainViewModel.cs',
          note: {
            th: 'คุมลำดับ จับภาพ อ่าน แปล และเก็บ 6 คำแปลล่าสุด',
            en: 'Runs the steps and keeps the last 6 translations',
          },
          why: {
            th: 'มีตัวเดียวทั้งแอป สองหน้าต่างจึงเห็นสถานะ ประวัติ และข้อความแจ้งปัญหาตรงกันเสมอ',
            en: 'There is only one, so both windows always show the same status, history and problem messages',
          },
          worksWith: ['Views/OverlayWindow.xaml', 'Views/SettingsWindow.xaml'],
        },
      ],
    },
    {
      name: 'Views/',
      note: { th: 'หน้าต่าง 3 แบบที่คนใช้เห็น', en: 'The three windows people see' },
      logo: 'dotnet',
      why: {
        th: 'แบ่งตามจังหวะการใช้งาน ลากเลือก อ่านคำแปล และตั้งค่า แต่ละหน้าต่างจึงทำหน้าที่เดียว',
        en: 'Divided by moment of use: select, read, set up. Each window has one job',
      },
      worksWith: ['ViewModels/MainViewModel.cs', 'Theme.cs'],
      children: [
        {
          name: 'RoiPickerWindow.xaml',
          note: { th: 'ลากกรอบเลือกพื้นที่บนจอ ใช้ได้หลายจอ', en: 'Drag to select an area, across several screens' },
          worksWith: ['Services/Interop.cs'],
        },
        {
          name: 'OverlayWindow.xaml',
          note: {
            th: 'คำแปลที่ลอยทับข้อความเดิม และแถบเครื่องมือ',
            en: 'The translation over the text, with its toolbar',
          },
          why: {
            th: 'วางทับตรงกรอบที่เลือกพอดี และมีโหมดโฟกัสที่คลิกทะลุไปถึงเกมข้างหลังได้',
            en: 'It sits exactly on the selected area, and focus mode lets clicks go through to the game behind',
          },
          worksWith: ['Services/Interop.cs', 'ViewModels/MainViewModel.cs'],
        },
        {
          name: 'SettingsWindow.xaml',
          note: { th: 'เลือกภาษา ดูโมเดล และคำแปลล่าสุด', en: 'Language, model and recent translations' },
          worksWith: ['ViewModels/MainViewModel.cs'],
        },
        {
          name: 'Theme.xaml',
          note: { th: 'รูปแบบปุ่มและข้อความที่ใช้ซ้ำ', en: 'Shared button and text styles' },
          worksWith: ['Theme.cs'],
        },
      ],
    },
    {
      name: 'Models/',
      note: { th: 'รูปแบบข้อมูลที่ส่งไปและรับกลับมา', en: 'The shape of data sent and received' },
      logo: 'dotnet',
      why: {
        th: 'เก็บชื่อโมเดล คำสั่งแปล และค่าที่ผู้ใช้ตั้งไว้ที่เดียว จะเปลี่ยนโมเดลก็แก้จุดเดียว',
        en: 'The model name, the prompt and saved settings each live in one place, so a new model is one edit',
      },
      worksWith: ['Services/OllamaService.cs', 'ViewModels/MainViewModel.cs'],
      children: [
        {
          name: 'OllamaRequest.cs',
          note: { th: 'ชื่อโมเดลและคำสั่งที่ใช้แปล', en: 'Model name and translation prompt' },
          logo: 'ollama',
          worksWith: ['Services/OllamaService.cs'],
        },
        {
          name: 'AppSettings.cs',
          note: { th: 'จำขนาดตัวอักษร ความทึบ และภาษาที่เลือก', en: 'Remembers type size, opacity and language' },
          worksWith: ['Views/SettingsWindow.xaml'],
        },
      ],
    },
    {
      name: 'Resources/',
      note: { th: 'ฟอนต์ไทย Anuphan พร้อมใบอนุญาต', en: 'The Anuphan Thai font with its licence' },
      why: {
        th: 'ฝังฟอนต์ไปกับโปรแกรม คำแปลจึงหน้าตาเหมือนกันทุกเครื่อง แม้เครื่องนั้นไม่ได้ลงฟอนต์ไว้',
        en: 'The font ships inside the app, so translations look the same even on a PC without it',
      },
      worksWith: ['Theme.cs'],
    },
    {
      name: 'App.xaml.cs',
      note: { th: 'จุดเริ่มโปรแกรม ไอคอนมุมจอและปุ่มลัด', en: 'Start point: tray icon and shortcuts' },
      why: {
        th: 'ตั้งใจไม่มีหน้าต่างหลัก แอปรออยู่ที่มุมจอจนกว่าจะกดปุ่มลัด จึงไม่บังเกมหรือโปรแกรมที่ใช้อยู่',
        en: 'There is no main window on purpose. It waits in the tray until the shortcut, so it never covers a game',
      },
      worksWith: ['Views/RoiPickerWindow.xaml', 'ViewModels/MainViewModel.cs'],
    },
    {
      name: 'Theme.cs',
      note: { th: 'สีและฟอนต์ทุกค่าของแอป', en: 'Every colour and font in the app' },
      why: {
        th: 'กำหนดไว้ครั้งเดียว ทั้งสามหน้าต่างอ่านจากที่นี่ แก้สีหลักครั้งเดียวจึงเปลี่ยนครบทุกหน้า',
        en: 'Defined once and read by all three windows, so one edit changes the main colour everywhere',
      },
      worksWith: ['Views/Theme.xaml', 'Resources'],
    },
    {
      name: 'SelfCheck.cs',
      note: { th: 'ให้โปรแกรมตรวจตัวเองด้วยคำสั่งเดียว', en: 'The app checks itself with one command' },
      why: {
        th: 'ตรวจการแปลงพิกเซล ตำแหน่งแถบ และการบันทึกค่า ซึ่งเป็นจุดที่พลาดแล้วมองไม่ออกบนจอของคนเขียน',
        en: "It checks pixel maths, toolbar position and saved settings, where mistakes do not show on the author's own screen",
      },
      worksWith: ['Services/Interop.cs', 'Models/AppSettings.cs'],
    },
    {
      name: 'app.manifest/',
      note: { th: 'บอก Windows ว่าแอปรองรับหลายจอหลายขนาด', en: 'Tells Windows the app handles mixed screens' },
      why: {
        th: 'ถ้าไม่มีไฟล์นี้ Windows จะให้ขนาดจอผิด ภาพที่จับได้จึงคลาดจากกรอบที่ลาก',
        en: 'Without it Windows reports the wrong screen size and captures miss the area you selected',
      },
      worksWith: ['Services/Interop.cs'],
    },
    {
      name: 'AetherLens.csproj',
      note: { th: 'ไฟล์โปรเจกต์ ใช้ไลบรารีเสริมตัวเดียว', en: 'Project file, with a single extra library' },
      logo: 'dotnet',
      worksWith: ['Services/WindowsOcrService.cs'],
    },
    {
      name: 'CLAUDE.md',
      note: { th: 'คู่มือสำหรับคนและ AI ที่มาแก้ต่อ', en: 'Guide for people and AI who take over' },
      logo: 'markdown',
      why: {
        th: 'รวม 3 กับดักที่เคยเจอจริง เช่น การนับพิกเซลบนจอที่ขยาย คนมาใหม่จะได้ไม่เสียเวลาพลาดซ้ำ',
        en: 'It lists three real traps, such as pixels on scaled screens, so newcomers do not repeat them',
      },
      worksWith: ['Services/Interop.cs'],
    },
  ],
};
