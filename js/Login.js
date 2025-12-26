    async function register() {
        const username = document.getElementById("username").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();
        const msg = document.getElementById("msg");

        const res = await fetch("http://127.0.0.1:8000/register", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({username, email, password})
        });

        const data = await res.json();

        if (res.status === 200) {
            msg.style.color = "green";
            msg.textContent = "ثبت‌نام با موفقیت انجام شد!";

            setTimeout(() => {
                window.location.href = "../pages/home.html";  
            }, 1500);
        } else {
            msg.style.color = "red";
            msg.textContent = data.detail || "خطا!";
        }



        if(username == "" || email == "" || password == "") {
            document.getElementById('toast');
            setTimeout(function () {
                document.getElementById('toast').style.display = "block";
            })

            setTimeout(function () {
                document.getElementById('toast').style.opacity = "1";
            }, 10)

            setTimeout(function () {
                document.getElementById('toast').style.opacity = "0"


                setTimeout(function () {
                    document.getElementById('toast').style.display = "none"
                },500)
            },3000)
        }
    }

