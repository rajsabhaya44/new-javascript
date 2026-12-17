const form = document.querySelector('form')

form.addEventListener('submit', function (e) {
    e.preventDefault()

    const height = parseInt(document.querySelector('#height').value)
    const weight = parseInt(document.querySelector('#weight').value)
    const results = document.querySelector('#results');
    if (height === '' || height < 0 || isNaN(height)) {
        results.innerHTML = "Please give a valid height";
    }
    else if (weight === '' || weight < 0 || isNaN(weight)) {
        results.innerHTML = "Please give a valid weight";
    }
    else {
        const BMI = (weight / ((height * height) / 10000)).toFixed(2)
        if (BMI < 18.6) {
            results.innerHTML = `<span>BMI : ${BMI} => Under Weight</span>`;
        }
        if (BMI >= 18.6 && BMI <= 24.9) {
            results.innerHTML = `<span>BMI : ${BMI} => Normal Weight</span>`;
        }
        if (BMI > 24.9) {
            results.innerHTML = `<span>BMI : ${BMI} => Over Weight</span>`;
        }

    }


})