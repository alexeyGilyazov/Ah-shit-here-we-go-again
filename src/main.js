let btnShowMore = document.querySelectorAll(".faq__question_mark");

const closeOtherQuestions = (currentParent) => {
    for (let i = 0; i < btnShowMore.length; i++) {
        const otherParent = btnShowMore[i].closest(".faq__question");
        if (
            otherParent !== currentParent &&
            otherParent.classList.contains("active")
        ) {
            otherParent.classList.remove("active");
            const anotherAnswer = otherParent.querySelector(".faq__question_answer");
            const anotherLine = otherParent.querySelector(".line");
            anotherAnswer.classList.add("hide");
            anotherLine.classList.add("hide");
            let otherBtn = otherParent.querySelector(".faq__question_mark");
            otherBtn.textContent = "+";
        }
    }
};


const toggleAnswer = parent => {
    const answer = parent.querySelector(".faq__question_answer");
    const answerLine = parent.querySelector(".line");
    const plusBtn = parent.querySelector(".faq__question_mark");

    parent.classList.toggle('active')
    answer.classList.toggle('hide')
    answerLine.classList.toggle('hide');
    plusBtn.textContent = plusBtn.textContent === "+" ? "-" : "+"
}


const listenerTapShowMore = (arraysBtnShowMore) => {
    for (let i = 0; i < arraysBtnShowMore.length; i++) {
        arraysBtnShowMore[i].addEventListener("click", function () {
            const parent = arraysBtnShowMore[i].closest(".faq__question");
            closeOtherQuestions(parent);
            toggleAnswer(parent)
        });
    }
};

listenerTapShowMore(btnShowMore);

const memberShowMore = document.querySelector('.members__btn');
memberShowMore.addEventListener('click', function () {
    const allMembers = document.querySelectorAll('.member');
    let anyVisible = false; // Флаг для отслеживания видимости членов
    let anyHidden = false; // Флаг для отслеживания скрытых членов

    allMembers.forEach(member => {
        if (member.classList.contains('member__invise')) {
            member.classList.toggle('hide');
            anyHidden = !member.classList.contains('hide'); // Проверяем, стал ли член видимым
        } else {
            anyVisible = true; // Если есть видимые члены, устанавливаем флаг
        }
    });

    // Обновляем текст кнопки в зависимости от состояния
    if (anyHidden) {
        memberShowMore.textContent = 'Hide the rest';
    } else {
        memberShowMore.textContent = 'See all team';
    }
});

var swiper = new Swiper(".mySwiper", {
    slidesPerView: "auto",
    centeredSlides: true,
    spaceBetween: 40,
    dynamicBullets: true,
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
});