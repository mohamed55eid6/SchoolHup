  // كود JavaScript للتفاعلية
 document.addEventListener('DOMContentLoaded', function() {
            // تأثيرات للبطاقات عند التمرير
            const featureCards = document.querySelectorAll('.feature-card');
            
            function checkScroll() {
                featureCards.forEach(card => {
                    const cardPosition = card.getBoundingClientRect().top;
                    const screenPosition = window.innerHeight / 1.3;
                    
                    if(cardPosition < screenPosition) {
                        card.style.opacity = 1;
                        card.style.transform = 'translateY(0)';
                    }
                });
            }
            
            // تهيئة البطاقات
            featureCards.forEach(card => {
                card.style.opacity = 0;
                card.style.transform = 'translateY(20px)';
                card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            });
            
            // التحقق عند التحميل وعند التمرير
            window.addEventListener('scroll', checkScroll);
            checkScroll();
            
            // محاكاة تغيير إحصائيات الحضور
            const statsSection = document.querySelector('.attendance');
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if(entry.isIntersecting) {
                        animateValue(".stat-number", 0, [18, 2, 90], 1500);
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });
            
            observer.observe(statsSection);
            
            // دالة للعد المتدرج للأرقام
            function animateValue(selector, start, endValues, duration) {
                const elements = document.querySelectorAll(selector);
                
                elements.forEach((element, index) => {
                    const end = endValues[index];
                    const range = end - start;
                    const increment = end > start ? 1 : -1;
                    const stepTime = Math.abs(Math.floor(duration / range));
                    let current = start;
                    
                    const timer = setInterval(() => {
                        current += increment;
                        element.textContent = current;
                        
                        if (current == end) {
                            clearInterval(timer);
                        }
                    }, stepTime);
                });
            }
            
            // تفاعلية الأزرار
            const buttons = document.querySelectorAll('.btn');
            buttons.forEach(button => {
                button.addEventListener('mouseenter', function() {
                    this.style.transform = 'translateY(-2px)';
                    this.style.boxShadow = '0 6px 16px rgba(0, 0, 0, 0.15)';
                });
                
                button.addEventListener('mouseleave', function() {
                    this.style.transform = 'translateY(0)';
                    this.style.boxShadow = 'none';
                });
            });
        });