function handleSubmit() {
    let userName = document.getElementById("name").value;

    let maths = Number(document.getElementById("maths").value);
    let eng = Number(document.getElementById("eng").value);
    let bio = Number(document.getElementById("bio").value);
    let chem = Number(document.getElementById("chem").value);

    if (userName == "" || maths == "" || eng == "" || bio == "" || chem == "") {
        alert("Please fill all fields");
        return;
    }


    let total = maths + eng + bio + chem;

    let average = total / 4;

    let grade = "";

    if (average >= 70) {
        grade = "A-Excellent 🌹✔❤😊";
    }else if (average >= 60) {
        grade = "B-Good still aim for A+ 😎👌";
    }else if (average >= 50) {
        grade = "C-Average,  keep trying, if not you will be like D, E and F 😂😎";
    }else if (average >= 45) {
        grade = "D-Poor, olodo ni ee, no diffence between you, E and F 👌😒😂";
    }else if (average >= 40) {
        grade = "E-Poorer, dey go sunday school, no diffence between you and F 😢😒😂";
    }else {
        grade = "F-Fail, oo ti e mo iwe rara, go learn mechanic 🤦‍♂️😂";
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