    async function login() {
        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value.trim();
        const msg = document.getElementById("msg");

        const res = await fetch("http://127.0.0.1:8000/login", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({username, password})
        });

        const data = await res.json();

        if (res.status === 200) {
            msg.style.color = "green";
            msg.textContent = "ورود موفقیت‌آمیز بود!";

        } else {
            msg.style.color = "red";
            msg.textContent = data.detail || "خطا!";
        }

        
    }