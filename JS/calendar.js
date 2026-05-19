const handleDays = () => {
    const month = document.getElementById("input").value;

    if (month == "January" || month == "March" || month == "May" || month == "July" || month == "August" || month == "October" || month == "December") {
    alert(`${month} has 31 days`);
    } else if (month == "April" || month == "June" || month == "September" || month == "November") {
    alert(`${month} has 30 days`);
    } else if (month == "February") {
    alert(`${month} has 28 days or 29 days in a leap year`);
    } else {
    alert("Invalid month");
    }
}