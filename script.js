document.addEventListener('DOMContentLoaded', () => {

    const menuBtn = document.querySelector('.menu-btn');
    const navLinks = document.querySelector('.nav-links');

    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = menuBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });


    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuBtn.querySelector('i').classList.replace('fa-xmark', 'fa-bars');
        });
    });


    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });
    });


    const revealElements = document.querySelectorAll('.about-container, .service-card, .form-container');

    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

            }
        });
    };

    const revealOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

    revealElements.forEach((el, index) => {

        if (el.classList.contains('service-card')) {
            el.style.transitionDelay = `${index * 0.1}s`;
        }
        revealObserver.observe(el);
    });

    const form = document.getElementById('bookingForm');
    const successMsg = document.getElementById('successMessage');
    const resetBtn = document.getElementById('resetBtn');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const submitBtn = form.querySelector('.submit-btn');
            const originalContent = submitBtn.innerHTML;

            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing...';
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.8';

            setTimeout(() => {
                form.classList.add('hidden');
                successMsg.classList.remove('hidden');


                submitBtn.innerHTML = originalContent;
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
                form.reset();
            }, 1500);
        });
    }

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            successMsg.classList.add('hidden');
            form.classList.remove('hidden');
        });
    }

    const serviceCards = document.querySelectorAll('.service-card');
    const modal = document.getElementById('serviceModal');
    const closeBtn = document.querySelector('.close-btn');
    const modalTitle = document.getElementById('modalTitle');
    const modalIcon = document.getElementById('modalIcon');
    const modalDescription = document.getElementById('modalDescription');
    const modalFeatures = document.getElementById('modalFeatures');
    const modalBookBtn = document.getElementById('modalBookBtn');
    const departmentSelect = document.getElementById('department');


    const serviceData = {
        'Cardiology': {
            icon: '<i class="fa-solid fa-heart-pulse"></i>',
            desc: 'Our Cardiology department provides comprehensive heart care from basic diagnosis to advanced surgical rehabilitation.',
            features: ['ECG and Echocardiogram', 'Heart Bypass Surgery', 'Cardiac Rehabilitation', '24/7 Heart Emergency Response'],
            value: 'cardiology'
        },
        'Neurology': {
            icon: '<i class="fa-solid fa-brain"></i>',
            desc: 'Advanced treatments for all neurological and brain disorders utilizing state-of-the-art neuroimaging technology.',
            features: ['Stroke Management', 'Epilepsy Treatment', 'Neuropsychology', 'Spinal Cord Injury Care'],
            value: 'neurology'
        },
        'Orthopedics': {
            icon: '<i class="fa-solid fa-bone"></i>',
            desc: 'Expert care for bones, joints, ligaments, and muscles to help you regain your mobility and quality of life.',
            features: ['Joint Replacement', 'Sports Medicine', 'Fracture Care', 'Physical Therapy'],
            value: 'orthopedics'
        },
        'Pulmonology': {
            icon: '<i class="fa-solid fa-lungs"></i>',
            desc: 'Specialized diagnostic and therapeutic treatments for all types of respiratory and lung diseases.',
            features: ['Asthma Management', 'Sleep Apnea Tests', 'Lung Cancer Screening', 'Pulmonary Function Tests'],
            value: 'general'
        }
    };

    serviceCards.forEach(card => {
        card.addEventListener('click', () => {
            const title = card.querySelector('h3').innerText;
            const data = serviceData[title];

            if (data) {
                modalTitle.innerText = title;
                modalIcon.innerHTML = data.icon;
                modalDescription.innerText = data.desc;

                modalFeatures.innerHTML = '';
                data.features.forEach(feature => {
                    modalFeatures.innerHTML += `<li><i class="fa-solid fa-check-circle"></i> ${feature}</li>`;
                });

                modalBookBtn.onclick = () => {
                    modal.classList.add('hidden');
                    if (departmentSelect) {
                        departmentSelect.value = data.value;
                    }
                };

                modal.classList.remove('hidden');
            }
        });
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.classList.add('hidden');
        });
    }

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.add('hidden');
        }
    });
});
