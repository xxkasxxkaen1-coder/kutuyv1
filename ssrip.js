document.addEventListener('DOMContentLoaded', function() {
    const passwordModal = document.getElementById('passwordModal');
    const confirmModal = document.getElementById('confirmModal');
    const productDetailModal = document.getElementById('productDetailModal'); 
    
    const closePassModal = document.getElementById('closePassModal');
    const closeConfirmModal = document.getElementById('closeConfirmModal');
    const closeDetailModal = document.getElementById('closeDetailModal');
    
    let currentDownloadLink = ''; 
    let currentProductName = ''; 
    let currentProductKey = ''; 

    // 1. ข้อมูลสินค้าทั้งหมด (Centralized Data)
    const productData = {
        'P1': {
            name: 'Fluorite(TEST)',
            version: 'test_1.6.1',
            size: '1.1 GB+',
            image: 'Fluorite(TEST).jpg',
            downloadLink: 'https://www.mediafire.com/file/3k1zvrihb2q3862/FF_test_1.6.1.ipa/file?fbclid=IwY2xjawN8XcZleHRuA2FlbQIxMQBicmlkETBFejdMdUExYVhOeXpSU3RQc3J0YwZhcHBfaWQBMAABHtDpBtXXMb0dBaYQrhLvuamtXX5JJW1VWA1KBq_ujX4uMK8SjShryxj6D7G7_aem_x3hDx2BWlaO3rh9UrcmFfQ',
            tutorialLink: 'https://youtu.be/LlXRUDgdgpU?si=vrfNm9aQ0w5MJOS',
            hasPassword: true,
            password: 'kutuy007',
            description: 'ตัวทดสอบสำหรับ Fluorite(TEST) iOS ที่มีความเสถียรและฟีเจอร์ครบถ้วน'
        },
        // GBOXV2 B: ปุ่มพิเศษสำหรับ Modal (เว็บ UDID, Telegram, สอนใช้)
        'P2': {
            name: 'GBOXV2 B',
            version: '1.1',
            size: '30 MB',
            image: 'icon256.png',
            description: 'แอปพลิเคชัน Gbox สำหรับช่วยในการลงไฟล์ Ipa ',
            specialButtons: [ 
                { text: 'เข้าสู่เว็บ UDID', icon: 'fas fa-external-link-alt', class: 'main-cta-button primary-dual-btn', link: 'https://udid.tech/' },
                { text: 'เข้าสู่ Telegram', icon: 'fab fa-telegram-plane', class: 'main-cta-button telegram-button', link: 'https://t.me/Flufontech' },
                { text: 'สอนใช้', icon: 'fab fa-youtube', class: 'main-cta-button tutorial-button', link: 'https://youtu.be/LlXRUDgdgpU?si=vrfNm9aQ0w5MJOS' }
            ]
        },
        'P3': {
            name: 'Panel Kutuy',
            version: 'ล่าสุด',
            size: '15 KB',
            image: 'KutuyPanel.jpg',
            downloadLink: 'LoaderKutuy (1).rar',
            tutorialLink: 'YOUR_FULL_YOUTUBE_URL_3',
            hasPassword: false,
            requiresConfirm: true,
            description: 'ไฟล์ Panel สำหรับใช้งานบน PC หรือ Emulator'
        },
        'P4': {
            name: 'โปรยิงตัวโดนหัว อัพเดท', // แก้ไขชื่อสินค้า
            version: 'ล่าสุด',
            size: 'ไม่สมารถระบุได้',
            image: 'รูปยิงตัวโดนหัว.jpg',
            downloadLink: 'https://www.mediafire.com/file/zoajtxvi4u1sba4/AimShot_VIP_2.6_Fix_Menu.apk/file',
            tutorialLink: 'https://youtube.com/playlist?list=PLXqwwMRNX15ZTgBQNyNxSHIhn-4PQU5Cs&si=07lk_aqZ4_CkgY--',
            hasPassword: false,
            requiresConfirm: true,
            secondaryDownloadLink: 'https://www.mediafire.com/file/7z6t6at0qfxemxo/Dual_Cloner_1.5.2.apks/file', 
            description: 'โปรแกรมช่วยยิงสำหรับผู้เล่น Android',
            warningMessage: 'รายการดาวน์โหลดไม่สามารถโหลดได้ด้วย' // เพิ่มข้อความแจ้งเตือน
        },
        'P5': {
            name: 'Map Editor Tool',
            version: 'Beta',
            size: '450 MB',
            image: 'product_image_5.jpg',
            downloadLink: 'YOUR_DOWNLOAD_LINK_ITEM_5',
            tutorialLink: 'YOUR_FULL_YOUTUBE_URL_5',
            hasPassword: false,
            requiresConfirm: true,
            description: 'เครื่องมือสำหรับแก้ไขแผนที่ในเกม'
        },
        'P6': {
            name: 'Bonus Item X',
            version: 'Final',
            size: '12 MB',
            image: 'product_image_6.jpg',
            downloadLink: 'YOUR_DOWNLOAD_LINK_ITEM_6',
            tutorialLink: 'YOUR_FULL_YOUTUBE_URL_6',
            hasPassword: false,
            requiresConfirm: true,
            description: 'ไอเทมพิเศษสำหรับผู้เล่น'
        }
    };

    // 2. ฟังก์ชันสำหรับปิด Modal
    window.closeModal = function(modalElement) {
        modalElement.style.display = 'none';
    }

    // 3. เพิ่ม Event Listener ให้กับปุ่มกากบาท (Close Button)
    if (closePassModal) { closePassModal.onclick = function() { closeModal(passwordModal); } }
    if (closeConfirmModal) { closeConfirmModal.onclick = function() { closeModal(confirmModal); } }
    if (closeDetailModal) { closeDetailModal.onclick = function() { closeModal(productDetailModal); } }

    // 4. ฟังก์ชันใหม่: เปิด Product Detail Modal
    window.openProductDetail = function(productKey) {
        currentProductKey = productKey;
        const product = productData[productKey];

        // ใส่เนื้อหา
        document.getElementById('detailImage').src = product.image;
        document.getElementById('detailTitle').innerText = product.name; // แสดงชื่อสินค้าโดยตรง
        document.getElementById('detailVersion').innerText = `เวอร์ชัน: ${product.version} | ขนาด: ${product.size}`; 
        
        // แสดง Description และ Warning Message
        let descriptionText = product.description;
        if (product.warningMessage) {
            descriptionText += `\n<span style="color: #ffcc00; font-weight: bold;">${product.warningMessage}</span>`; // เพิ่มข้อความแจ้งเตือน
        }
        document.getElementById('detailDescription').innerHTML = descriptionText;


        // สร้างปุ่ม Action
        const actionButtonsContainer = document.getElementById('detailActionButtons');
        actionButtonsContainer.innerHTML = ''; // เคลียร์ปุ่มเก่า

        if (product.specialButtons) { // GBOXV2 B: แสดงปุ่มพิเศษ
            product.specialButtons.forEach(btn => {
                const buttonHTML = `
                    <a href="${btn.link}" target="_blank" class="${btn.class}">
                        <i class="${btn.icon}"></i> ${btn.text}
                    </a>
                `;
                actionButtonsContainer.insertAdjacentHTML('beforeend', buttonHTML);
            });
        } else { // สินค้าอื่น ๆ: ดาวน์โหลด/สอนใช้
            
            // ปุ่มดาวน์โหลดหลัก (สีฟ้า)
            const primaryActionHTML = `
                <button onclick="triggerActionFromDetailModal('${productKey}', 'primary');" class="main-cta-button blue-button">
                    <i class="fas fa-download"></i> ดาวน์โหลดไฟล์
                </button>
            `;
            actionButtonsContainer.insertAdjacentHTML('beforeend', primaryActionHTML);
            
            // ปุ่มเสริม P4 
            if (productKey === 'P4' && product.secondaryDownloadLink) {
                const secondaryActionHTML = `
                    <button onclick="triggerActionFromDetailModal('${productKey}', 'secondary');" class="main-cta-button kutuy-shop-button" style="background-color: #333; color: #00bfff; border: 2px solid #00bfff;">
                        <i class="fas fa-download"></i> ดาวน์โหลดลิ้งค์แอพรัน
                    </button>
                `;
                actionButtonsContainer.insertAdjacentHTML('beforeend', secondaryActionHTML);
            }

            // ปุ่มสอนใช้ (สีแดง)
            const tutorialHTML = `
                <a href="${product.tutorialLink}" target="_blank" class="main-cta-button red-button">
                    <i class="fab fa-youtube"></i> สอนใช้
                </a>
            `;
            actionButtonsContainer.insertAdjacentHTML('beforeend', tutorialHTML);
        }
        
        productDetailModal.style.display = 'flex';
    }

    // 5. ฟังก์ชันสำหรับเรียก Action (Password/Confirm) จาก Detail Modal
    window.triggerActionFromDetailModal = function(productKey, actionType) {
        const product = productData[productKey];
        closeModal(productDetailModal); // ปิด Modal รายละเอียดก่อน

        let downloadLink = (actionType === 'secondary' && product.secondaryDownloadLink) 
                           ? product.secondaryDownloadLink 
                           : product.downloadLink;

        if (product.hasPassword) {
            openPasswordModal(downloadLink, product.name, product.password); // ส่งรหัสผ่านไปด้วย
        } else if (product.requiresConfirm) {
            openConfirmModal(downloadLink, product.name);
        } else {
            window.open(downloadLink, '_blank'); // เปิดแท็บใหม่ทันที
        }
    }

    // 6. ฟังก์ชันสำหรับเปิด Password Modal
    window.openPasswordModal = function(downloadLink, productName, expectedPassword) {
        currentDownloadLink = downloadLink;
        currentProductName = productName;
        document.getElementById('productNameModal').textContent = productName;
        document.getElementById('passwordError').textContent = '';
        document.getElementById('passwordInput').value = '';
        document.getElementById('passwordInput').setAttribute('data-password', expectedPassword || ''); 
        passwordModal.style.display = 'flex';
    }
    
    // 7. ฟังก์ชันสำหรับเปิด Confirm Modal
    window.openConfirmModal = function(downloadLink, productName) {
        currentDownloadLink = downloadLink;
        currentProductName = productName;
        
        const confirmBox = document.getElementById('confirmBox');
        confirmBox.innerHTML = `
            <h4><i class="fas fa-file-export"></i> ยืนยันการดำเนินการ: ${productName}</h4>
            <p>คุณต้องการดำเนินการต่อหรือไม่?</p>
            <button onclick="confirmDownloadAction();" class="modal-confirm-btn blue-neon-button">ยืนยัน</button>
            <button onclick="closeModal(confirmModal);" class="modal-cancel-btn blue-neon-button" style="background-color: #333; color: #00bfff; border: 2px solid #00bfff;">ยกเลิก</button>
        `;
        
        confirmModal.style.display = 'flex';
    }

    // 8. ฟังก์ชันสำหรับดำเนินการดาวน์โหลดหลังจากยืนยัน
    window.confirmDownloadAction = function() {
        if (currentDownloadLink) {
            window.open(currentDownloadLink, '_blank'); // เปิดแท็บใหม่
        }
        closeModal(confirmModal);
    }

    // 9. Logic การตรวจสอบรหัสผ่าน
    const submitPasswordBtn = document.getElementById('submitPassword');
    if (submitPasswordBtn) {
        submitPasswordBtn.onclick = function() {
            const inputPass = document.getElementById('passwordInput').value;
            const errorElement = document.getElementById('passwordError');
            const expectedPassword = document.getElementById('passwordInput').getAttribute('data-password');
            
            if (inputPass === expectedPassword) {
                errorElement.textContent = 'รหัสผ่านถูกต้อง! กำลังนำไปสู่หน้าดาวน์โหลด...';
                errorElement.style.color = '#00e5ff';
                setTimeout(() => {
                    window.open(currentDownloadLink, '_blank'); // เปิดแท็บใหม่
                    closeModal(passwordModal);
                }, 1000);
            } else {
                errorElement.textContent = 'รหัสผ่านไม่ถูกต้อง กรุณาลองอีกครั้ง';
                errorElement.style.color = '#ffcc00';
            }
        }
    }
    
    // 10. ปิด Modal เมื่อคลิกนอกกรอบ Modal
    window.onclick = function(event) {
        if (event.target == passwordModal) { closeModal(passwordModal); }
        if (event.target == confirmModal) { closeModal(confirmModal); }
        if (event.target == productDetailModal) { closeModal(productDetailModal); }
    }
});