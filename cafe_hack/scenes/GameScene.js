const PROTOCOLS = [
  { name: 'HTTP', secure: false, sender: '小明', receiver: '小美', content: '密碼：123456' },
  { name: 'HTTP', secure: false, sender: '小光', receiver: 'HSBC', content: '帳號：987654321' },
  { name: 'HTTPS', secure: true, sender: '小強', receiver: 'Gmail', content: '�亂碼�' },
  { name: 'IPsec', secure: true, sender: '小詩', receiver: '小美', content: '�加密資料�' },
  { name: 'FTP', secure: false, sender: '阿明', receiver: '公司伺服器', content: '檔案：機密文件.pdf' },
  { name: 'HTTP', secure: false, sender: '阿偉', receiver: '玉山銀行', content: '信用卡號：1111222233334444' },
  { name: 'HTTPS', secure: true, sender: '小芳', receiver: 'Yahoo', content: '�加密訊息�' },
  { name: 'HTTP', secure: false, sender: '大雄', receiver: '小美', content: '身分證字號：A123456789' },
  { name: 'IPsec', secure: true, sender: '胖虎', receiver: '公司VPN', content: '�安全通道�' },
  { name: 'FTP', secure: false, sender: '小夫', receiver: 'NAS', content: '薪資表2025.xlsx' },
  { name: 'HTTP', secure: false, sender: '美玲', receiver: '中國信託', content: '密碼：mybirthday1995' },
  { name: 'HTTPS', secure: true, sender: '阿華', receiver: 'Line', content: '�加密對話�' },
  { name: 'HTTP', secure: false, sender: '小傑', receiver: '小美', content: 'Google密碼：abc123456' },
  { name: 'IPsec', secure: true, sender: '小美', receiver: '公司內網', content: '�機密資料�' },
  { name: 'FTP', secure: false, sender: '阿忠', receiver: 'FTP伺服器', content: '客戶資料庫備份.zip' },
  { name: 'HTTP', secure: false, sender: '小婷', receiver: '台新銀行', content: '帳號：1122334455' },
  { name: 'HTTPS', secure: true, sender: '阿凱', receiver: 'Facebook', content: '�亂碼�' },
  { name: 'HTTP', secure: false, sender: '小安', receiver: '小美', content: '密碼：iloveyou520' },
  { name: 'IPsec', secure: true, sender: '阿豪', receiver: 'AWS VPC', content: '�加密流量�' },
  { name: 'FTP', secure: false, sender: '小雯', receiver: '公司FTP', content: '合約書.pdf' },
  { name: 'HTTP', secure: false, sender: '阿翔', receiver: '富邦銀行', content: '信用卡號：5555666677778888' },
  { name: 'HTTPS', secure: true, sender: '小靜', receiver: 'Instagram', content: '�加密內容�' },
  { name: 'HTTP', secure: false, sender: '小智', receiver: '小美', content: '身分證：B987654321' },
  { name: 'IPsec', secure: true, sender: '阿倫', receiver: '企業VPN', content: '�安全資料�' },
  { name: 'FTP', secure: false, sender: '小美', receiver: '家用NAS', content: '私人照片.rar' },
  { name: 'HTTP', secure: false, sender: '阿杰', receiver: '第一銀行', content: '密碼：taiwan123' },
  { name: 'HTTPS', secure: true, sender: '小穎', receiver: 'Outlook', content: '�加密郵件�' },
  { name: 'HTTP', secure: false, sender: '阿明', receiver: '小美', content: 'Line密碼：ming520' },
  { name: 'IPsec', secure: true, sender: '小凱', receiver: '總部伺服器', content: '�加密通道�' },
  { name: 'FTP', secure: false, sender: '阿芳', receiver: '檔案伺服器', content: '財報2025.xlsx' },
  { name: 'HTTP', secure: false, sender: '小龍', receiver: '國泰世華', content: '帳號：9988776655' },
  { name: 'HTTPS', secure: true, sender: '阿美', receiver: 'WhatsApp', content: '�亂碼�' },
  { name: 'HTTP', secure: false, sender: '小華', receiver: '小美', content: '密碼：hua1314' },
  { name: 'IPsec', secure: true, sender: '阿偉', receiver: 'Azure VNet', content: '�加密資料�' },
  { name: 'FTP', secure: false, sender: '小玲', receiver: '公司FTP', content: '專案計畫書.pdf' },
  { name: 'HTTP', secure: false, sender: '阿泰', receiver: '兆豐銀行', content: '信用卡號：1234567890123456' },
  { name: 'HTTPS', secure: true, sender: '小庭', receiver: 'Discord', content: '�加密訊息�' },
  { name: 'HTTP', secure: false, sender: '小晴', receiver: '小美', content: '密碼：sunny888' },
  { name: 'IPsec', secure: true, sender: '阿哲', receiver: '分公司VPN', content: '�安全流量�' },
  { name: 'FTP', secure: false, sender: '小云', receiver: '雲端硬碟', content: '醫療紀錄.pdf' },
  { name: 'HTTP', secure: false, sender: '阿宏', receiver: '華南銀行', content: '帳號：4455667788' },
  { name: 'HTTPS', secure: true, sender: '小雨', receiver: 'Telegram', content: '�亂碼�' },
  { name: 'HTTP', secure: false, sender: '阿寶', receiver: '小美', content: '密碼：bao123456' },
  { name: 'IPsec', secure: true, sender: '小峰', receiver: '機房伺服器', content: '�加密資料�' },
  { name: 'FTP', secure: false, sender: '阿琪', receiver: '檔案分享', content: '稅務資料.zip' },
  { name: 'HTTP', secure: false, sender: '小峰', receiver: '台北富邦', content: '信用卡號：9999888877776666' },
  { name: 'HTTPS', secure: true, sender: '阿玲', receiver: 'Signal', content: '�加密對話�' },
  { name: 'HTTP', secure: false, sender: '小敏', receiver: '小美', content: '密碼：minmin520' },
  { name: 'IPsec', secure: true, sender: '阿強', receiver: 'GCP VPC', content: '�安全通道�' },
  { name: 'FTP', secure: false, sender: '小剛', receiver: '公司伺服器', content: '員工資料表.xlsx' },
  { name: 'HTTP', secure: false, sender: '阿文', receiver: '永豐銀行', content: '帳號：2233445566' },
  { name: 'HTTPS', secure: true, sender: '小琪', receiver: 'iCloud', content: '�加密備份�' },
  { name: 'HTTP', secure: false, sender: '阿志', receiver: '小美', content: '密碼：zhi888' },
  { name: 'IPsec', secure: true, sender: '小芳', receiver: '內網資料庫', content: '�加密內容�' },
  { name: 'FTP', secure: false, sender: '阿東', receiver: 'FTP站台', content: '產品設計圖.pdf' },
  { name: 'HTTP', secure: false, sender: '小東', receiver: '合作金庫', content: '信用卡號：4444333322221111' },
  { name: 'HTTPS', secure: true, sender: '阿晴', receiver: 'Netflix', content: '�亂碼�' },
  { name: 'HTTP', secure: false, sender: '小偉', receiver: '小美', content: '密碼：wei5201314' },
  { name: 'IPsec', secure: true, sender: '阿智', receiver: '分支機構', content: '�加密流量�' },
  { name: 'FTP', secure: false, sender: '小花', receiver: '家用伺服器', content: '家庭財務表.xlsx' },
  { name: 'HTTP', secure: false, sender: '阿平', receiver: '土地銀行', content: '帳號：7788990011' },
  { name: 'HTTPS', secure: true, sender: '小雅', receiver: 'Spotify', content: '�加密串流�' },
  { name: 'HTTP', secure: false, sender: '阿欣', receiver: '小美', content: '密碼：xin520' },
  { name: 'IPsec', secure: true, sender: '小豪', receiver: '企業內網', content: '�安全資料�' },
  { name: 'FTP', secure: false, sender: '阿美', receiver: '檔案伺服器', content: '專利文件.pdf' },
  { name: 'HTTP', secure: false, sender: '小龍', receiver: '彰化銀行', content: '信用卡號：1234432112344321' },
  { name: 'HTTPS', secure: true, sender: '阿庭', receiver: 'YouTube', content: '�加密影片�' },
  { name: 'HTTP', secure: false, sender: '小庭', receiver: '小美', content: '密碼：ting1314' },
  { name: 'IPsec', secure: true, sender: '阿峰', receiver: '總公司VPN', content: '�加密通道�' },
  { name: 'FTP', secure: false, sender: '小倫', receiver: 'NAS備份', content: '資料庫備份.sql' },
  { name: 'HTTP', secure: false, sender: '阿倫', receiver: '台灣銀行', content: '帳號：112233445566' },
  { name: 'HTTPS', secure: true, sender: '小雲', receiver: 'Dropbox', content: '�加密檔案�' },
  { name: 'HTTP', secure: false, sender: '小雲', receiver: '小美', content: '密碼：cloud999' },
  { name: 'IPsec', secure: true, sender: '阿凱', receiver: '資料中心', content: '�安全流量�' },
  { name: 'FTP', secure: false, sender: '小琪', receiver: '公司FTP', content: '行銷計畫書.pdf' },
  { name: 'HTTP', secure: false, sender: '阿琪', receiver: '遠東商銀', content: '信用卡號：5555111122223333' },
  { name: 'HTTPS', secure: true, sender: '小峰', receiver: 'Google Drive', content: '�亂碼�' },
  { name: 'HTTP', secure: false, sender: '阿峰', receiver: '小美', content: '密碼：feng520' },
  { name: 'IPsec', secure: true, sender: '小晴', receiver: '分支VPN', content: '�加密資料�' },
  { name: 'FTP', secure: false, sender: '阿晴', receiver: '檔案站', content: '合併報表.xlsx' },
  { name: 'HTTP', secure: false, sender: '小宏', receiver: '新光銀行', content: '帳號：998877665544' },
  { name: 'HTTPS', secure: true, sender: '阿雯', receiver: 'Microsoft Teams', content: '�加密會議�' },
  { name: 'HTTP', secure: false, sender: '阿雯', receiver: '小美', content: '密碼：wen1314' },
  { name: 'IPsec', secure: true, sender: '小泰', receiver: '企業網路', content: '�安全通道�' },
  { name: 'FTP', secure: false, sender: '小泰', receiver: '伺服器', content: '客戶名單.csv' },
  { name: 'HTTP', secure: false, sender: '阿泰', receiver: '日盛銀行', content: '信用卡號：1111222233334444' },
  { name: 'HTTPS', secure: true, sender: '小玲', receiver: 'Slack', content: '�加密訊息�' },
  { name: 'HTTP', secure: false, sender: '小玲', receiver: '小美', content: '密碼：ling520' },
  { name: 'IPsec', secure: true, sender: '阿智', receiver: '內網伺服器', content: '�加密內容�' },
  { name: 'FTP', secure: false, sender: '阿智', receiver: 'FTP', content: '財務報表.pdf' },
  { name: 'HTTP', secure: false, sender: '小智', receiver: '元大銀行', content: '帳號：556677889900' },
  { name: 'HTTPS', secure: true, sender: '小美', receiver: 'Apple iCloud', content: '�亂碼�' },
  { name: 'HTTP', secure: false, sender: '小美', receiver: '阿明', content: '密碼：mei5201314' },
  { name: 'IPsec', secure: true, sender: '阿明', receiver: '公司VPN', content: '�加密流量�' },
  { name: 'FTP', secure: false, sender: '阿明', receiver: '家用NAS', content: '電影收藏.rar' },
  { name: 'HTTP', secure: false, sender: '小明', receiver: '台中銀行', content: '信用卡號：9999888877776666' },
  { name: 'HTTPS', secure: true, sender: '小芳', receiver: 'Zoom', content: '�加密視訊�' },
  { name: 'HTTP', secure: false, sender: '小芳', receiver: '小強', content: '密碼：fang520' },
  { name: 'IPsec', secure: true, sender: '小強', receiver: '分公司', content: '�安全資料�' },
  { name: 'FTP', secure: false, sender: '小強', receiver: '檔案伺服器', content: '專案檔案.zip' },
  { name: 'HTTP', secure: false, sender: '阿強', receiver: '王道銀行', content: '帳號：123456789012' },
  { name: 'HTTPS', secure: true, sender: '小詩', receiver: 'Notion', content: '�加密筆記�' },
  { name: 'HTTP', secure: false, sender: '小詩', receiver: '小美', content: '密碼：shi1314' },
  { name: 'IPsec', secure: true, sender: '阿偉', receiver: '總部', content: '�加密通道�' },
  { name: 'FTP', secure: false, sender: '阿偉', receiver: '公司FTP', content: '產品規格書.pdf' },
  { name: 'HTTP', secure: false, sender: '小偉', receiver: '樂天銀行', content: '信用卡號：4444555566667777' },
  { name: 'HTTPS', secure: true, sender: '小玲', receiver: 'Trello', content: '�亂碼�' },
  { name: 'HTTP', secure: false, sender: '小玲', receiver: '小明', content: '密碼：ling888' },
  { name: 'IPsec', secure: true, sender: '阿明', receiver: '資料中心', content: '�安全流量�' },
  { name: 'FTP', secure: false, sender: '阿明', receiver: 'NAS', content: '備份資料.rar' },
  { name: 'HTTP', secure: false, sender: '阿明', receiver: '聯邦銀行', content: '帳號：887766554433' },
  { name: 'HTTPS', secure: true, sender: '小美', receiver: 'GitHub', content: '�加密代碼�' },
  { name: 'HTTP', secure: false, sender: '小美', receiver: '阿偉', content: '密碼：mei520' },
  { name: 'IPsec', secure: true, sender: '阿偉', receiver: '內網', content: '�加密資料�' },
  { name: 'FTP', secure: false, sender: '阿偉', receiver: '伺服器', content: '系統日誌.log' },
  { name: 'HTTP', secure: false, sender: '小偉', receiver: '將來銀行', content: '信用卡號：1234567812345678' },
  { name: 'HTTPS', secure: true, sender: '小芳', receiver: 'Figma', content: '�加密設計�' },
  { name: 'HTTP', secure: false, sender: '小芳', receiver: '小明', content: '密碼：fang1314' },
  { name: 'IPsec', secure: true, sender: '阿明', receiver: '分支機構', content: '�安全通道�' },
  { name: 'FTP', secure: false, sender: '阿明', receiver: '檔案站', content: '客戶合約.pdf' },
  { name: 'HTTP', secure: false, sender: '阿明', receiver: '線上銀行', content: '帳號：1122334455' },
  { name: 'HTTPS', secure: true, sender: '小美', receiver: 'Miro', content: '�亂碼�' },
  { name: 'HTTP', secure: false, sender: '小美', receiver: '阿強', content: '密碼：mei888' },
  { name: 'IPsec', secure: true, sender: '阿強', receiver: '公司VPN', content: '�加密流量�' },
  { name: 'FTP', secure: false, sender: '阿強', receiver: '公司FTP', content: '季度報告.xlsx' },
  { name: 'HTTP', secure: false, sender: '小強', receiver: '星展銀行', content: '信用卡號：5555999911113333' },
  { name: 'HTTPS', secure: true, sender: '小詩', receiver: 'Canva', content: '�加密圖檔�' },
  { name: 'HTTP', secure: false, sender: '小詩', receiver: '小芳', content: '密碼：shi520' },
  { name: 'IPsec', secure: true, sender: '阿芳', receiver: '內網伺服器', content: '�安全資料�' },
  { name: 'FTP', secure: false, sender: '阿芳', receiver: 'NAS', content: '設計稿.psd' },
  { name: 'HTTP', secure: false, sender: '小芳', receiver: '渣打銀行', content: '帳號：9988776655' },
  { name: 'HTTPS', secure: true, sender: '小明', receiver: 'Airtable', content: '�亂碼�' },
  { name: 'HTTP', secure: false, sender: '小明', receiver: '小美', content: '密碼：ming1314' },
  { name: 'IPsec', secure: true, sender: '小美', receiver: '企業網路', content: '�加密內容�' },
  { name: 'FTP', secure: false, sender: '小美', receiver: '檔案伺服器', content: '會議記錄.pdf' },
  { name: 'HTTP', secure: false, sender: '阿美', receiver: '花旗銀行', content: '信用卡號：1111999933337777' },
  { name: 'HTTPS', secure: true, sender: '阿明', receiver: 'Confluence', content: '�加密文件�' },
  { name: 'HTTP', secure: false, sender: '阿明', receiver: '小詩', content: '密碼：ming520' },
  { name: 'IPsec', secure: true, sender: '小詩', receiver: '總部VPN', content: '�安全通道�' },
  { name: 'FTP', secure: false, sender: '小詩', receiver: '公司FTP', content: '專案進度表.xlsx' },
  { name: 'HTTP', secure: false, sender: '小詩', receiver: '台北富邦', content: '帳號：223344556677' },
  { name: 'HTTPS', secure: true, sender: '小芳', receiver: 'Jira', content: '�加密任務�' },
  { name: 'HTTP', secure: false, sender: '小芳', receiver: '小強', content: '密碼：fang888' },
  { name: 'IPsec', secure: true, sender: '小強', receiver: '資料中心', content: '�加密流量�' },
  { name: 'FTP', secure: false, sender: '小強', receiver: '備份伺服器', content: '資料庫備份.zip' },
  { name: 'HTTP', secure: false, sender: '阿強', receiver: '中國信託', content: '信用卡號：4444888822226666' },
  { name: 'HTTPS', secure: true, sender: '小美', receiver: 'Bitbucket', content: '�亂碼�' },
  { name: 'HTTP', secure: false, sender: '小美', receiver: '阿明', content: '密碼：mei1314' },
  { name: 'IPsec', secure: true, sender: '阿明', receiver: '分支VPN', content: '�安全資料�' },
  { name: 'FTP', secure: false, sender: '阿明', receiver: 'NAS', content: '影片檔案.rar' },
  { name: 'HTTP', secure: false, sender: '小明', receiver: '玉山銀行', content: '帳號：5566778899' },
  { name: 'HTTPS', secure: true, sender: '小芳', receiver: 'Asana', content: '�加密任務�' },
  { name: 'HTTP', secure: false, sender: '小芳', receiver: '小美', content: '密碼：fang520' },
  { name: 'IPsec', secure: true, sender: '小美', receiver: '公司內網', content: '�加密通道�' },
  { name: 'FTP', secure: false, sender: '小美', receiver: '檔案站', content: '產品目錄.pdf' },
  { name: 'HTTP', secure: false, sender: '阿美', receiver: '台新銀行', content: '信用卡號：1234567890123456' },
  { name: 'HTTPS', secure: true, sender: '阿強', receiver: 'Monday.com', content: '�亂碼�' },
  { name: 'HTTP', secure: false, sender: '阿強', receiver: '小詩', content: '密碼：qiang888' },
  { name: 'IPsec', secure: true, sender: '小詩', receiver: '企業VPN', content: '�安全流量�' },
  { name: 'FTP', secure: false, sender: '小詩', receiver: '公司伺服器', content: '年度計畫書.xlsx' },
  { name: 'HTTP', secure: false, sender: '小詩', receiver: '富邦銀行', content: '帳號：1122334455' },
  { name: 'HTTPS', secure: true, sender: '小明', receiver: 'ClickUp', content: '�加密項目�' },
  { name: 'HTTP', secure: false, sender: '小明', receiver: '小芳', content: '密碼：ming520' },
  { name: 'IPsec', secure: true, sender: '小芳', receiver: '總部網路', content: '�加密資料�' },
  { name: 'FTP', secure: false, sender: '小芳', receiver: 'FTP站台', content: '設計檔案.psd' },
  { name: 'HTTP', secure: false, sender: '阿芳', receiver: '國泰世華', content: '信用卡號：5555888877772222' },
  { name: 'HTTPS', secure: true, sender: '小強', receiver: 'Wrike', content: '�亂碼�' },
  { name: 'HTTP', secure: false, sender: '小強', receiver: '小美', content: '密碼：qiang1314' },
  { name: 'IPsec', secure: true, sender: '小美', receiver: '分公司VPN', content: '�安全通道�' },
  { name: 'FTP', secure: false, sender: '小美', receiver: '家用NAS', content: '照片備份.rar' },
  { name: 'HTTP', secure: false, sender: '阿美', receiver: '兆豐銀行', content: '帳號：9988776655' },
  { name: 'HTTPS', secure: true, sender: '阿明', receiver: 'Basecamp', content: '�加密專案�' },
  { name: 'HTTP', secure: false, sender: '阿明', receiver: '小詩', content: '密碼：ming888' },
  { name: 'IPsec', secure: true, sender: '小詩', receiver: '內網', content: '�加密流量�' },
  { name: 'FTP', secure: false, sender: '小詩', receiver: '檔案伺服器', content: '合約範本.pdf' },
  { name: 'HTTP', secure: false, sender: '小詩', receiver: '華南銀行', content: '信用卡號：1111222233334444' },
  { name: 'HTTPS', secure: true, sender: '小芳', receiver: 'Todoist', content: '�亂碼�' },
  { name: 'HTTP', secure: false, sender: '小芳', receiver: '小強', content: '密碼：fang5201314' },
  { name: 'IPsec', secure: true, sender: '小強', receiver: '公司VPN', content: '�安全資料�' },
  { name: 'FTP', secure: false, sender: '小強', receiver: 'NAS', content: '音樂收藏.zip' },
  { name: 'HTTP', secure: false, sender: '阿強', receiver: '第一銀行', content: '帳號：445566778899' },
  { name: 'HTTPS', secure: true, sender: '小美', receiver: 'Evernote', content: '�加密筆記�' },
  { name: 'HTTP', secure: false, sender: '小美', receiver: '阿明', content: '密碼：mei1314' },
  { name: 'IPsec', secure: true, sender: '阿明', receiver: '分支機構', content: '�加密通道�' },
  { name: 'FTP', secure: false, sender: '阿明', receiver: '公司FTP', content: '員工手冊.pdf' },
  { name: 'HTTP', secure: false, sender: '小明', receiver: '合作金庫', content: '信用卡號：9999888877776666' },
  { name: 'HTTPS', secure: true, sender: '小芳', receiver: 'OneNote', content: '�亂碼�' },
  { name: 'HTTP', secure: false, sender: '小芳', receiver: '小美', content: '密碼：fang888' },
  { name: 'IPsec', secure: true, sender: '小美', receiver: '資料中心', content: '�安全流量�' },
  { name: 'FTP', secure: false, sender: '小美', receiver: '檔案站', content: '行銷資料.xlsx' },
  { name: 'HTTP', secure: false, sender: '阿美', receiver: '台灣企銀', content: '帳號：2233445566' },
  { name: 'HTTPS', secure: true, sender: '阿強', receiver: 'Notion', content: '�加密頁面�' },
  { name: 'HTTP', secure: false, sender: '阿強', receiver: '小詩', content: '密碼：qiang520' },
  { name: 'IPsec', secure: true, sender: '小詩', receiver: '企業內網', content: '�加密內容�' },
  { name: 'FTP', secure: false, sender: '小詩', receiver: '伺服器', content: '專案檔案.zip' },
  { name: 'HTTP', secure: false, sender: '小詩', receiver: '遠東商銀', content: '信用卡號：5555111122223333' },
  { name: 'HTTPS', secure: true, sender: '小明', receiver: 'Roam Research', content: '�亂碼�' },
  { name: 'HTTP', secure: false, sender: '小明', receiver: '小芳', content: '密碼：ming1314' },
  { name: 'IPsec', secure: true, sender: '小芳', receiver: '總部VPN', content: '�安全通道�' },
  { name: 'FTP', secure: false, sender: '小芳', receiver: 'NAS備份', content: '資料庫.sql' },
  { name: 'HTTP', secure: false, sender: '阿芳', receiver: '新光銀行', content: '帳號：778899001122' },
  { name: 'HTTPS', secure: true, sender: '小強', receiver: 'Obsidian', content: '�加密筆記�' },
  { name: 'HTTP', secure: false, sender: '小強', receiver: '小美', content: '密碼：qiang888' },
  { name: 'IPsec', secure: true, sender: '小美', receiver: '分公司', content: '�加密流量�' },
  { name: 'FTP', secure: false, sender: '小美', receiver: '家用伺服器', content: '影片收藏.rar' },
  { name: 'HTTP', secure: false, sender: '阿美', receiver: '日盛銀行', content: '信用卡號：1234432112344321' },
  { name: 'HTTPS', secure: true, sender: '阿明', receiver: 'Logseq', content: '�亂碼�' },
  { name: 'HTTP', secure: false, sender: '阿明', receiver: '小詩', content: '密碼：ming520' },
  { name: 'IPsec', secure: true, sender: '小詩', receiver: '內網伺服器', content: '�安全資料�' },
  { name: 'FTP', secure: false, sender: '小詩', receiver: '檔案伺服器', content: '會議紀錄.pdf' }
]
export default class GameScene extends Phaser.Scene {
    constructor() {
        super('Game');
    }

    screenRatioToCoor(ratio_x, ratio_y) {
        const SCREEN_WIDTH = this.scale.width;
        const SCREEN_HEIGHT = this.scale.height;
        return {x:SCREEN_WIDTH * ratio_x, y:SCREEN_HEIGHT * ratio_y};
    }

    create() {
        console.log('a new game is created');
        this.shuffled = Phaser.Utils.Array.Shuffle([...PROTOCOLS]);
        this.round = 0;
        this.duration = 30000;
        this.score = 0;
        this.statistics = { 
            HTTP: 0,
            HTTPS: 0,
            IPsec: 0,
            FTP: 0
        };
        this.gameEnd = false;
        this.grid = [];

        
        for(let r = 0 ; r < 10; r++){
            this.grid.push([])
            for(let c = 0 ; c < 5; c++){
                this.grid[r].push(this.getGridPosition(r,c));
            }            
        }

        // Background
        const backgroundLocation = this.screenRatioToCoor(0.5, 0.25);
        const background = this.add.sprite(backgroundLocation.x, backgroundLocation.y, 'cafe');

        // Create animation from all frames
        this.anims.create({
            key: 'background-motion',
            frames: this.anims.generateFrameNumbers('cafe', { start: 0, end: 17 }), // all frames
            frameRate: 3,
            repeat: -1 // loop forever
        });

        background.play('background-motion');

        const terminalFinalLocation = this.screenRatioToCoor(0.5, 0.75);
        const terminalStartLocation = this.screenRatioToCoor(0.5, 1.5);
        const terminal = this.add.image(terminalStartLocation.x, terminalStartLocation.y, 'terminal').setScale(2);
        
        this.tweens.add({
            targets: terminal, 
            y: terminalFinalLocation.y,
            ease: 'Power2',
            duration: 2000,
            delay: 500
        });

        this.time.delayedCall(this.duration, ()=>{ 
            this.gameEnd = true;
            console.log('GameEnd!');

            // display end game notification
            const panelLocation = this.screenRatioToCoor(0.5,0.45);
            this.add.rectangle(panelLocation.x, panelLocation.y, Math.round(this.scale.width*0.65),Math.round(this.scale.height*0.8), 0xffd270 ,1);
            const imageLocation = this.screenRatioToCoor(0.5,0.4);
            this.add.image(imageLocation.x, imageLocation.y, 'gameend').setScale(3);

            const textLocation = this.screenRatioToCoor(0.5, 0.65);
            this.add.text(textLocation.x, textLocation.y, `遊戲結束，你的得分是${this.score}`,{
                fontFamily: 'Arial',
                fontSize: `${Math.round(this.scale.width*0.05)}px`,
                color: '#612d00ff'
            }).setOrigin(0.5,0);

            const btnLocation = this.screenRatioToCoor(0.5, 0.75);
            const nextBtn = this.add.text(btnLocation.x, btnLocation.y, `查看統計`,{
                fontFamily: 'Arial',
                fontSize: `${Math.round(this.scale.width*0.05)}px`,
                color: '#ffa352ff'
            }).setOrigin(0.5,0).setInteractive({useHandCursor:true});

            nextBtn.once('pointerdown', ()=>{
                this.endGame();
            });
        }, [], this);

        setTimeout(()=>{this.startRounds();}, 2500);
    }

    async startRounds(){
        while(!this.gameEnd) {
            const batch = this.shuffled.slice(this.round*4, this.round*4+4);
            if (batch.length === 0) break;
            await this.showBatch(batch);

            this.round++;
        }
    }

    addCharByCharText(msg, x, y, fontStyle){
        const textObj = this.add.text(x, y, '', fontStyle).setOrigin(0, 0);

        let i = 0;
        let timer = null;
        timer = this.time.addEvent({
            delay: 50, 
            repeat: msg.length - 1,
            callback: ()=>{
                // guard: if text object was destroyed or scene gone, stop the timer
                if (!textObj.scene || textObj._destroyed) {
                    if (timer) timer.remove(false);
                    return;
                }
                textObj.setText(textObj.text + msg[i++]);
            },
            callbackScope: this
        });

        textObj._timer = timer;
        return textObj;
    }

    getGridPosition(row, col){
        return this.screenRatioToCoor(0.14 + 0.14 * col, 0.6 + 0.025 * row);
    }

    showBatch(batch) {
        return new Promise(resolve=>{
            // Show header
            const FONT_STYLE = {
                fontFamily: 'Arial',
                fontSize: `${Math.round(this.scale.width*0.018)}px`,
                color: '#1aef28ff'
            };

            const grid = this.grid;

            const headers = [];

            const headerLocation = this.screenRatioToCoor(0.32, 0.545);
            const title = this.addCharByCharText('要監察誰的流量？', headerLocation.x, headerLocation.y, FONT_STYLE);
            headers.push(title);


            const header0 = this.addCharByCharText('協議' , grid[0][0].x, grid[0][0].y, FONT_STYLE);
            const header1 = this.addCharByCharText('傳送者', grid[0][1].x, grid[0][1].y, FONT_STYLE);
            const header2 = this.addCharByCharText('接收者', grid[0][2].x, grid[0][2].y, FONT_STYLE);
            headers.push(header0, header1, header2);
            
            const data = [];
            const btns = [];
            
            for(let r = 0; r < 4; r++){
                const record = batch[r];
                const label1 = this.addCharByCharText(record.name, grid[r+1][0].x, grid[r+1][0].y, FONT_STYLE);
                const label2 = this.addCharByCharText(record.sender, grid[r+1][1].x, grid[r+1][1].y, FONT_STYLE);
                const label3 = this.addCharByCharText(record.receiver, grid[r+1][2].x, grid[r+1][2].y, FONT_STYLE);
                const checkBtn = this.addCharByCharText('點擊查看內容', grid[r+1][3].x, grid[r+1][3].y, FONT_STYLE).setInteractive({useHandCursor: true});
                
                data.push(label1, label2, label3, checkBtn);
                btns.push(checkBtn);
            }

            for(let i = 0; i < 4; i++){
                btns[i].once('pointerdown', ()=>{
                    // clean the data
                    data.forEach(obj => {
                        if(!obj) return;
                        if(obj._timer) { obj._timer.remove(false); }
                        if(obj.destroy) {obj.destroy(); }
                    });

                    // show the corresponding data at row 1
                    const record = batch[i];
                    const label1 = this.addCharByCharText(record.name, grid[1][0].x, grid[1][1].y, FONT_STYLE);
                    const label2 = this.addCharByCharText(record.sender, grid[1][1].x, grid[1][1].y, FONT_STYLE);
                    const label3 = this.addCharByCharText(record.receiver, grid[1][2].x, grid[1][1].y, FONT_STYLE);

                    // show the content at row 3
                    const label4 = this.addCharByCharText('內容', grid[3][0].x, grid[3][0].y, FONT_STYLE);
                    const content = this.addCharByCharText(record.content, grid[4][0].x, grid[4][0].y, FONT_STYLE);

                    // create another button
                    const checkBtn = this.addCharByCharText('返回', grid[6][0].x, grid[6][0].y, FONT_STYLE).setInteractive({useHandCursor: true});
                    checkBtn.once('pointerdown', ()=>{
                        headers.forEach(obj => {
                            if(!obj) return;
                            if(obj._timer) { obj._timer.remove(false); }
                            if(obj.destroy) {obj.destroy(); }
                        });
                        label1._timer.remove(false);
                        label2._timer.remove(false);
                        label3._timer.remove(false);
                        label4._timer.remove(false);
                        content._timer.remove(false);
                        checkBtn._timer.remove(false);
                        label1.destroy();
                        label2.destroy();
                        label3.destroy();
                        label4.destroy();
                        content.destroy();
                        checkBtn.destroy();

                        if(!record.secure){
                            this.score ++;
                            this.statistics[record.name]++;
                        }
                        console.log(`Score: ${this.score}`);

                        resolve();
                    })
                })
            }
        })
    }

    endGame() {
        this.scene.start('Result', { score: this.score ,statistics: this.statistics });
    }
}