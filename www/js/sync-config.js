/* =========================================================
   ĐỊA CHỈ KHO ĐỒNG BỘ (Firebase Realtime Database, gói miễn phí)

   1. Vào https://console.firebase.google.com, tạo một project mới (tắt Google Analytics cũng được).
   2. Menu Build → Realtime Database → Create Database → chọn Singapore → Start in locked mode.
   3. Mở tab Rules, xóa hết, dán đoạn dưới đây vào rồi bấm Publish:

      {
        "rules": {
          "progress": {
            "$key": {
              ".read": "$key.length === 64",
              ".write": "$key.length === 64 && newData.exists()",
              ".validate": "newData.hasChildren(['data','t']) && newData.child('data').isString() && newData.child('data').val().length < 2000000"
            }
          },
          "names": {
            "$name": {
              ".read": true,
              ".write": "!data.exists() && newData.val() === true"
            }
          }
        }
      }

   4. Mở tab Data, chép địa chỉ dạng https://....firebasedatabase.app và dán vào giữa hai dấu nháy bên dưới.
   5. Tải lại cả thư mục lên nơi đang chứa trang web.

   Quên mật khẩu: vào tab Data, xóa dòng tên của bạn trong mục names. Rồi trên máy đã từng học,
   đăng nhập lại đúng tên đó với mật khẩu mới; tiến độ lưu trên máy sẽ được giữ nguyên.
   ========================================================= */
const SYNC_URL='https://toeic---duc-default-rtdb.asia-southeast1.firebasedatabase.app';
