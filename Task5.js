// Output grades: A (90-100), B (80-89), C (70-79), D (60-69), F (below 60)

const obtain_Marks = document.querySelector("#obtain_Marks");
const Total_Marks = document.querySelector("#Total_Marks");
const massage = document.querySelector("#massage");

obtain_Marks.addEventListener("input", function () {
    let value = parseFloat(obtain_Marks.value);

    if (isNaN(value)|| value < 0 || value > 600) {
        massage.textContent = "Please enter valid marks (0 – 600)";
        massage.style.color = "red";
        return;
    }
    let percentage = (value / 600) * 100;
    percentage = percentage.toFixed(2);

    if (percentage >= 90 && percentage <= 100) {
        massage.innerHTML = `You Got A Grade. <br> Your Percentage : ${percentage} %`;
        massage.style.color = "green";
    }
    else if (percentage >= 80 && percentage < 90) {
        massage.innerHTML = `You Got B Grade. <br> Your Percentage : ${percentage} %`;
        massage.style.color = "green";
    }
    else if (percentage >= 70 && percentage < 80) {
        massage.innerHTML = `You Got C Grade. <br> Your Percentage : ${percentage} %`;
        massage.style.color = "green";
    }
    else if (percentage >= 60 && percentage < 70) {
        massage.innerHTML = `You Got D Grade. <br> Your Percentage : ${percentage} %`;
        massage.style.color = "green";
    }
    else {
        massage.innerHTML = `You Got F Grade. <br> Your Percentage : ${percentage} %`;
        massage.style.color = "red";
    }
});