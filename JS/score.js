function handleSubmit() {
    let userName = document.getElementById("name").value;

    let maths = Number(document.getElementById("maths").value);
    let eng = Number(document.getElementById("eng").value);
    let bio = Number(document.getElementById("bio").value);
    let chem = Number(document.getElementById("chem").value);


    let total = maths + eng + bio + chem;

    let average = total / 4;

    let grade = "";

    if (average >= 70) {
        grade = "A";
    }else if (average >= 60) {
        grade = "B";
    }else if (average >= 50) {
        grade = "C";
    }else if (average >= 40) {
        grade = "D";
    }else {
        grade = "F";
    }

    let result = document.getElementById("result");

    result.innerHTML += `
        <tr>
            <td>${userName}</td>
            <td>${total}</td>
            <td>${average}</td>
            <td>${grade}</td>
        </tr>
    `;
}