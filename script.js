
const contactForm = document.getElementById('contactForm');


contactForm.addEventListener('submit', function(event) {
    
    event.preventDefault();

    
    const fullname = document.getElementById('fullname').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const message = document.getElementById('message').value.trim();

    
    if (fullname === '') {
        alert('กรุณากรอก ชื่อ - นามสกุล');
        document.getElementById('fullname').focus();
        return;
    }

    if (email === '') {
        alert('กรุณากรอก อีเมล');
        document.getElementById('email').focus();
        return;
    }

    if (phone === '') {
        alert('กรุณากรอก เบอร์โทรศัพท์');
        document.getElementById('phone').focus();
        return;
    }

    if (message === '') {
        alert('กรุณากรอก ข้อความที่ต้องการติดต่อ');
        document.getElementById('message').focus();
        return;
    }

    
    alert('ส่งข้อความเสร็จสิ้น');

    
    contactForm.reset();
});