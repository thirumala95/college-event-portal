function registerEvent(eventName){

    let events = JSON.parse(localStorage.getItem("events")) || [];

    let today = new Date().toLocaleDateString();

    let eventData = {

        name: eventName,
        date: today

    };

    let exists = events.some(function(event){

        return event.name === eventName;

    });

    if(exists){

        alert("Already Registered for " + eventName);

        return;

    }

    events.push(eventData);

    localStorage.setItem(
        "events",
        JSON.stringify(events)
    );

    alert(
        "Successfully Registered for "
        + eventName
    );
}

function validateRegistration(){

    let name =
        document.getElementById("name").value;

    let email =
        document.getElementById("email").value;

    let password =
        document.getElementById("password").value;

    let confirmPassword =
        document.getElementById("confirmPassword").value;

    if(
        name === "" ||
        email === "" ||
        password === "" ||
        confirmPassword === ""
    ){

        alert("Please fill all fields");

    }

    else if(password !== confirmPassword){

        alert("Passwords do not match");

    }

    else{

        localStorage.setItem("name", name);

        localStorage.setItem("email", email);

        localStorage.setItem("password", password);

        showPopup(
            "Registration Successful!"
        );

    }

}

function validateLogin(){

    let email =
        document.getElementById("loginEmail").value;

    let password =
        document.getElementById("loginPassword").value;

    let savedEmail =
        localStorage.getItem("email");

    let savedPassword =
        localStorage.getItem("password");

    if(email === "" || password === ""){

        alert("Please fill all fields");

    }

    else if(
        email === savedEmail &&
        password === savedPassword
    ){

        localStorage.setItem(
            "loggedInUser",
            email
        );

        alert("Login Successful!");

        window.location.href =
            "events.html";

    }

    else{

        alert(
            "Invalid Email or Password"
        );

    }

}

function loadEvents(){

    let events =
        JSON.parse(
            localStorage.getItem("events")
        ) || [];

    let eventList =
        document.getElementById("eventList");

    let count =
        document.getElementById("eventCount");

    if(count){

        count.innerHTML =
            "Total Events Registered: "
            + events.length;

    }

    if(eventList){

        eventList.innerHTML = "";

        events.forEach(function(event,index){

            let li =
                document.createElement("li");

            li.innerHTML =

                event.name +

                "<br>Registered on: "

                +

                event.date +

                '<br><button onclick="deleteEvent('

                +

                index +

                ')">Delete</button>';

            eventList.appendChild(li);

        });

    }
}

function deleteEvent(index){

    let events =

        JSON.parse(
            localStorage.getItem("events")
        ) || [];

    events.splice(index,1);

    localStorage.setItem(
        "events",
        JSON.stringify(events)
    );

    alert(
        "Event Removed Successfully"
    );

    loadEvents();

}

function showUser(){

    let user =
        localStorage.getItem(
            "loggedInUser"
        );

    let welcome =
        document.getElementById(
            "welcomeUser"
        );

    if(user && welcome){

        welcome.innerHTML =
            "Welcome, " + user;

    }

}

function loadProfile(){

    let name =
        localStorage.getItem("name");

    let email =
        localStorage.getItem("email");

    let events =
        JSON.parse(
            localStorage.getItem("events")
        ) || [];

    let profileName =
        document.getElementById(
            "profileName"
        );

    let profileEmail =
        document.getElementById(
            "profileEmail"
        );

    let profileEvents =
        document.getElementById(
            "profileEvents"
        );

    if(profileName){

        profileName.innerHTML =
            "Name: " + name;

    }

    if(profileEmail){

        profileEmail.innerHTML =
            "Email: " + email;

    }

    if(profileEvents){

        profileEvents.innerHTML =
            "Registered Events: "
            + events.length;

    }

}

function logout(){

    localStorage.removeItem(
        "loggedInUser"
    );

    alert(
        "Logged Out Successfully"
    );

    window.location.href =
        "login.html";

}

function searchEvents(){

    let input =
        document.getElementById(
            "searchBox"
        ).value.toLowerCase();

    let cards =
        document.getElementsByClassName(
            "event-card"
        );

    for(let i=0;i<cards.length;i++){

        let title =
            cards[i]
            .getElementsByTagName("h2")[0]
            .innerText
            .toLowerCase();

        if(
            title.includes(input)
        ){

            cards[i].style.display =
                "block";

        }

        else{

            cards[i].style.display =
                "none";

        }

    }

}

function toggleDarkMode(){

    document.body.classList.toggle(
        "dark-mode"
    );

}

function editProfile(){

let newName =

prompt(
"Enter New Name"
);

if(newName){

localStorage.setItem(
"name",
newName
);

alert(
"Profile Updated"
);

loadProfile();

}

}

function showPopup(message){

let popup =
document.getElementById(
"popup"
);

let text =
document.getElementById(
"popupMessage"
);

if(popup){

text.innerHTML =
"🎉<br>" +
message;

popup.style.display =
"block";

}

}

function closePopup(){

document.getElementById(
"popup"
).style.display =
"none";

}

window.onload = function(){

    loadEvents();

    showUser();

    loadProfile();

};