async function addStudent() {

    const name = document.getElementById("name").value;

    if(name === ""){
        alert("Enter Name");
        return;
    }

    const response = await fetch("/addStudent", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: name
        })
    });

    const data = await response.text();

    alert(data);

    document.getElementById("name").value = "";
}