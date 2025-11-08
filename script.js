let inputs = document.getElementById('inputs');
let buttons = document.querySelectorAll('button');
let str = "";
let arr = Array.from(buttons);

arr.forEach(button => {
    button.addEventListener('click', (e) => {
        if (e.target.innerHTML == '=') {
            str = eval(str);
            inputs.value = str;
        } 
        else if (e.target.innerHTML == 'AC') {
            str = "";
            inputs.value = str;
        } 
        else if (e.target.innerHTML == 'DEL') {
            str = str.slice(0, -1);
            inputs.value = str;
        }
        else {
            str += e.target.innerHTML;
            inputs.value = str;
        }
    });
});
