// Сайт розроблено студентом Шарко Богдан Андрійович, група ФЕМП 3-13

document.addEventListener('DOMContentLoaded', function() {
    // Дані для калькулятора
    const insuranceData = {
        auto: {
            name: 'Автострахування (КАСКО)',
            baseRate: 0.05, // 5% від суми
            recommendedRange: '100,000 - 2,000,000 грн',
            options: [
                { id: 'option1', text: 'Страхування від викрадення (+15%)', rate: 0.15 },
                { id: 'option2', text: 'Асистанс на дорозі 24/7 (+10%)', rate: 0.10 },
                { id: 'option3', text: 'Заміна автомобіля на час ремонту (+20%)', rate: 0.20 }
            ]
        },
        health: {
            name: 'Медичне страхування',
            baseRate: 0.03, // 3% від суми
            recommendedRange: '50,000 - 500,000 грн',
            options: [
                { id: 'option1', text: 'Стоматологічні послуги (+25%)', rate: 0.25 },
                { id: 'option2', text: 'Страхування за кордоном (+30%)', rate: 0.30 },
                { id: 'option3', text: 'VIP обслуговування (+40%)', rate: 0.40 }
            ]
        },
        property: {
            name: 'Страхування нерухомості',
            baseRate: 0.02, // 2% від суми
            recommendedRange: '200,000 - 5,000,000 грн',
            options: [
                { id: 'option1', text: 'Страхування від землетрусів (+10%)', rate: 0.10 },
                { id: 'option2', text: 'Страхування дорогих речей (+15%)', rate: 0.15 },
                { id: 'option3', text: 'Страхування від протікання (+8%)', rate: 0.08 }
            ]
        },
        travel: {
            name: 'Туристичне страхування',
            baseRate: 0.015, // 1.5% від суми
            recommendedRange: '30,000 - 100,000 грн',
            options: [
                { id: 'option1', text: 'Екстремальні види спорту (+35%)', rate: 0.35 },
                { id: 'option2', text: 'Страхування багажу (+20%)', rate: 0.20 },
                { id: 'option3', text: 'Скасування поїздки (+25%)', rate: 0.25 }
            ]
        },
        life: {
            name: 'Страхування життя',
            baseRate: 0.04, // 4% від суми
            recommendedRange: '100,000 - 1,000,000 грн',
            options: [
                { id: 'option1', text: 'Критичні захворювання (+30%)', rate: 0.30 },
                { id: 'option2', text: 'Інвалідність (+25%)', rate: 0.25 },
                { id: 'option3', text: 'Нещасні випадки (+20%)', rate: 0.20 }
            ]
        }
    };

    // Коефіцієнти терміну
    const periodCoefficients = {
        3: 0.3,   // 30% від річної ставки
        6: 0.55,  // 55% від річної ставки
        12: 1,    // 100% - базова ставка
        24: 1.85, // 185% від річної ставки (знижка)
        36: 2.7   // 270% від річної ставки (більша знижка)
    };

    const insuranceType = document.getElementById('insuranceType');
    const insuranceAmount = document.getElementById('insuranceAmount');
    const insurancePeriod = document.getElementById('insurancePeriod');
    const additionalOptions = document.getElementById('additionalOptions');
    const calculateBtn = document.getElementById('calculateBtn');
    const resetBtn = document.getElementById('resetBtn');
    const recommendedRange = document.getElementById('recommendedRange');

    // Зміна типу страхування
    insuranceType.addEventListener('change', function() {
        const type = this.value;
        if (type && insuranceData[type]) {
            const data = insuranceData[type];
            recommendedRange.textContent = data.recommendedRange;
            
            // Показати додаткові опції
            additionalOptions.style.display = 'block';
            
            // Оновити текст опцій
            data.options.forEach((option, index) => {
                const optionElement = document.getElementById(option.id);
                const optionText = document.getElementById(option.id + 'Text');
                if (optionElement && optionText) {
                    optionText.textContent = option.text;
                    optionElement.checked = false;
                }
            });
        } else {
            recommendedRange.textContent = '-';
            additionalOptions.style.display = 'none';
        }
    });

    // Розрахунок вартості
    calculateBtn.addEventListener('click', function() {
        const type = insuranceType.value;
        const amount = parseFloat(insuranceAmount.value);
        const period = parseInt(insurancePeriod.value);

        // Валідація
        if (!type) {
            alert('Будь ласка, оберіть тип страхування');
            return;
        }
        if (!amount || amount < 10000) {
            alert('Будь ласка, введіть страхову суму (мінімум 10,000 грн)');
            return;
        }
        if (!period) {
            alert('Будь ласка, оберіть термін страхування');
            return;
        }

        const data = insuranceData[type];
        
        // Базова вартість
        let baseCost = amount * data.baseRate * periodCoefficients[period];
        
        // Додаткові опції
        let optionsCost = 0;
        let optionsNames = [];
        data.options.forEach(option => {
            const checkbox = document.getElementById(option.id);
            if (checkbox && checkbox.checked) {
                optionsCost += baseCost * option.rate;
                optionsNames.push(option.text);
            }
        });

        // Загальна вартість
        const totalCost = baseCost + optionsCost;
        const monthlyCost = totalCost / period;
        const dailyCost = totalCost / (period * 30);

        // Відображення результату
        document.getElementById('resultEmpty').style.display = 'none';
        document.getElementById('resultContent').style.display = 'block';
        
        document.getElementById('resultType').textContent = data.name;
        document.getElementById('resultAmount').textContent = amount.toLocaleString('uk-UA') + ' грн';
        document.getElementById('resultPeriod').textContent = getPeriodText(period);
        document.getElementById('resultBaseRate').textContent = baseCost.toLocaleString('uk-UA', {maximumFractionDigits: 2}) + ' грн';
        
        // Опції
        if (optionsNames.length > 0) {
            document.getElementById('optionsResult').style.display = 'flex';
            document.getElementById('resultOptions').innerHTML = optionsNames.join('<br>') + '<br><strong>' + optionsCost.toLocaleString('uk-UA', {maximumFractionDigits: 2}) + ' грн</strong>';
        } else {
            document.getElementById('optionsResult').style.display = 'none';
        }
        
        document.getElementById('resultTotal').textContent = totalCost.toLocaleString('uk-UA', {maximumFractionDigits: 2}) + ' грн';
        document.getElementById('resultMonthly').textContent = monthlyCost.toLocaleString('uk-UA', {maximumFractionDigits: 2}) + ' грн';
        document.getElementById('resultDaily').textContent = dailyCost.toLocaleString('uk-UA', {maximumFractionDigits: 2}) + ' грн';

        // Плавний скрол до результату
        document.getElementById('calculatorResult').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    // Скидання форми
    resetBtn.addEventListener('click', function() {
        insuranceType.value = '';
        insuranceAmount.value = '';
        insurancePeriod.value = '';
        recommendedRange.textContent = '-';
        additionalOptions.style.display = 'none';
        
        document.getElementById('resultEmpty').style.display = 'block';
        document.getElementById('resultContent').style.display = 'none';
        
        // Скинути всі чекбокси
        document.querySelectorAll('.checkbox-input').forEach(checkbox => {
            checkbox.checked = false;
        });
    });

    // Допоміжна функція для тексту періоду
    function getPeriodText(months) {
        if (months === 3) return '3 місяці';
        if (months === 6) return '6 місяців';
        if (months === 12) return '1 рік';
        if (months === 24) return '2 роки';
        if (months === 36) return '3 роки';
        return months + ' місяців';
    }
});