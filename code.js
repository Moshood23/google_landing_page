function getMonthName(monthNumber) {
    const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    if (monthNumber < 1 || monthNumber > 12) {
        console.log("Invalid month number. Please enter a number between 1 and 12.");
    } else {
        console.log("The month is: " + months[monthNumber - 1]);
    }
}

getMonthName(10);
