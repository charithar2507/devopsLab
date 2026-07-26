function submitForm() {

    var name = document.getElementById("fname").value;
    var email = document.getElementById("email").value;
    var phone = document.getElementById("phone").value;

    if (name !== "" && email !== "" && phone !== "") {

        document.getElementById("confirmation").innerHTML =
        "Thank You, " + name + "! Registration Successful.";

        console.log("Student Registration Details");
        console.log("Name : " + name);
        console.log("Email : " + email);
        console.log("Phone : " + phone);

    } else {

        alert("Please fill all the required fields.");

    }

}