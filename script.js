// script.js

// TC_FITNESS_23: Кнопка "Как рассчитывается норма калорий?"
document.addEventListener('DOMContentLoaded', () => {
    const revealBtn = document.getElementById('revealBtn');
    const hiddenText = document.getElementById('hiddenText');

    if (revealBtn && hiddenText) {
        revealBtn.addEventListener('click', () => {
            hiddenText.classList.toggle('show');
        });
    }

    // TC_FITNESS_24: Отправка формы
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const name = document.getElementById('name')?.value.trim();
            const goal = document.getElementById('goal')?.value;
            const experience = document.querySelector('input[name="exp"]:checked')?.value;
            const messageEl = document.getElementById('formMessage');

            if (name && goal && experience) {
                messageEl.textContent = '✅ Заявка отправлена! Я свяжусь с вами в течение 24 часов.';
                messageEl.style.color = '#27ae60';
                this.reset();

                // Имитация отправки
                setTimeout(() => {
                    messageEl.textContent = '';
                }, 5000);
            } else {
                messageEl.textContent = '❗ Заполните все обязательные поля.';
                messageEl.style.color = '#e74c3c';
            }
        });
    }

    // Калькулятор ИМТ
    const bmiForm = document.getElementById('bmiForm');
    if (bmiForm) {
        bmiForm.addEventListener('submit', e => {
            e.preventDefault();
            const weight = parseFloat(document.getElementById('weight').value);
            const height = parseFloat(document.getElementById('height').value) / 100;
            if (isNaN(weight) || isNaN(height) || height <= 0) {
                alert('Введите корректные значения');
                return;
            }
            const bmi = (weight / (height * height)).toFixed(1);
            let category = '';
            if (bmi < 18.5) category = 'Недостаточный вес';
            else if (bmi < 25) category = 'Норма';
            else if (bmi < 30) category = 'Избыточный вес';
            else category = 'Ожирение';

            document.getElementById('bmiResult').innerHTML = `
        <p><strong>Ваш ИМТ:</strong> ${bmi}</p>
        <p><strong>Категория:</strong> ${category}</p>
        <p>💡 ИМТ — ориентировочный показатель. Для точной оценки учитывайте % жира и обхваты.</p>
      `;
        });
    }

    // Калькулятор TDEE (упрощённый)
    const tdeeForm = document.getElementById('tdeeForm');
    if (tdeeForm) {
        tdeeForm.addEventListener('submit', e => {
            e.preventDefault();
            const age = +document.getElementById('age').value;
            const height = +document.getElementById('height').value;
            const weight = +document.getElementById('weight').value;
            const gender = document.getElementById('gender').value;
            const activity = +document.getElementById('activity').value;

            if (!age || !height || !weight || !gender) {
                alert('Заполните все поля');
                return;
            }

            // Формула Миффлина-Сан Жеора
            let bmr;
            if (gender === 'male') {
                bmr = 10 * weight + 6.25 * height - 5 * age + 5;
            } else {
                bmr = 10 * weight + 6.25 * height - 5 * age - 161;
            }

            const tdee = Math.round(bmr * activity);
            document.getElementById('tdeeResult').innerHTML = `
        <p><strong>BMR:</strong> ${Math.round(bmr)} ккал/день</p>
        <p><strong>TDEE:</strong> ${tdee} ккал/день</p>
        <p>Это ваша поддержка. Для похудения — минус 200–300 ккал. Для набора — плюс 200–300 ккал.</p>
      `;
        });
    }
});