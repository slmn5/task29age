var promoTitle = document.getElementById('promoTitle');
promoTitle.innerText = 'Привет, мой друг! Добро пожаловать на сайт группы отелей Selly Hotels!';


var age = prompt('Сколько вам лет?');

if (age !== null) {
    age = age.trim();
}

age = Number(age);

if (!isNaN(age) && age > 0) {

    var promoWrapper = document.getElementById('promoWrapper');

    if (age < 16) {
        promoWrapper.classList.add('aquapark');
    }

    else if (age >= 16 && age <= 35) {
        promoWrapper.classList.add('club');
    }

}
