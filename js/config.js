/* 雲端存檔設定（Supabase，跟 kiddolens 共用同一個專案）
   這兩個值本來就是公開給瀏覽器用的；資料安全靠資料表的 RLS 規則：每個帳號只能讀寫自己的資料。
   兩個值留空，遊戲就只存在這個瀏覽器，不顯示登入。 */
window.WENHAO_CLOUD = {
  url: 'https://oyqsqtscblflfnutqayj.supabase.co',
  key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im95cXNxdHNjYmxmbGZudXRxYXlqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY5ODc2NDQsImV4cCI6MjA4MjU2MzY0NH0.RlrfIiaYgajVusfm6eI9uSlB-0EIRsN7OpNvjPH0C0c',
  site: 'https://evelynytliu.github.io/question-islands/'
};
