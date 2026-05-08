document.addEventListener('DOMContentLoaded', () => {
    const orderForm = document.getElementById('orderForm');
    
    if (orderForm) {
        orderForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values
            const nama = document.getElementById('nama').value;
            const tipeMobil = document.getElementById('tipe_mobil').value;
            const jenisLayanan = document.getElementById('jenis_layanan').value;
            const detail = document.getElementById('detail').value;
            
            // WhatsApp Number (Replace with actual number)
            const phoneNumber = "6281234567890";
            
            // Format message
            const message = `Halo Anugrah Jaya, saya ingin memesan layanan:%0A%0A` +
                            `*Nama:* ${nama}%0A` +
                            `*Tipe Mobil:* ${tipeMobil}%0A` +
                            `*Jenis Layanan:* ${jenisLayanan}%0A` +
                            `*Detail:* ${detail}`;
            
            // WhatsApp URL
            const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
            
            // Open WhatsApp in new tab
            window.open(whatsappUrl, '_blank');
        });
    }

    // Navbar Scroll Effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.padding = '1rem 0';
            header.style.backgroundColor = 'rgba(15, 15, 15, 0.95)';
        } else {
            header.style.padding = '1.5rem 0';
            header.style.backgroundColor = 'rgba(26, 26, 26, 0.8)';
        }
    });

    // Reveal elements on scroll
    const reveal = () => {
        const reveals = document.querySelectorAll('.service-card, .testimonial-card, .order-container');
        
        reveals.forEach(el => {
            const windowHeight = window.innerHeight;
            const elementTop = el.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < windowHeight - elementVisible) {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }
        });
    };

    // Set initial state for reveal elements
    document.querySelectorAll('.service-card, .testimonial-card, .order-container').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
    });

    window.addEventListener('scroll', reveal);
    reveal(); // Run once on load
});
