

1. class SSOLogin extends HTMLElement {...} คืออะไร
    - คือเรากำลังนิยาม class SSOLogin ให้เป็น tag html อย่าง <sso-login></sso-login>

2. customElements.define("sso-login", SSOLogin) คืออะไร
    - คือการ “ลงทะเบียน tag ใหม่” ให้ browser รู้จัก ก่อน register browser ไม่รู้จักว่า <sso-login> คืออะไร
    - ความหมาย = <sso-login> ใช้ class SSOLogin เป็นตัวควบคุม
    ** Custom Element ตามมาตรฐานต้องมี - ในชื่อ tag

3. การ import ไปใช้งานของเว็ปลูก 
     -  โหลด script <script src="https://melodious-medovik-3814ce.netlify.app/sso-login.js"></script>

4. connectedCallback() คืออะไร 
    - connectedCallback() จะถูก browser เรียกอัตโนมัติ เมื่อ custom element ถูกใส่เข้าไปในหน้าเว็บ หรือถูก connect เข้า DOM
    -  พอ browser เห็น tag นี้ และรู้แล้วว่า tag นี้ผูกกับ class SSOLogin  browser จะเรียก connectedCallback() อัตโนมัติ เราไม่ต้องเรียกเอง
    - หลักการเหมือนการใช้ useEffect (run when element mounted into DOM)

5.  this คืออะไร 
    - this ในที่นี้ จะหมายถึง object ตัวหนึ่งที่สร้างจาก class SSOLogin
    
6.  
