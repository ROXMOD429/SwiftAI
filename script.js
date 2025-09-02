let userCount = localStorage.getItem("userCount") ? parseInt(localStorage.getItem("userCount")) : 0;
document.getElementById("userCount").textContent = userCount;

document.getElementById("openBtn").addEventListener("click", function() {
    let url = document.getElementById("linkInput").value.trim();
    if(url) {
        if(!url.startsWith("http://") && !url.startsWith("https://")){
            url = "https://" + url;
        }
        window.open(url, "_blank");
        userCount++;
        localStorage.setItem("userCount", userCount);
        document.getElementById("userCount").textContent = userCount;
    } else {
        alert("الرجاء إدخال رابط!");
    }
});

document.getElementById("copyBtn").addEventListener("click", function() {
    const url = document.getElementById("linkInput").value.trim();
    if(!url) { alert("ادخل الرابط أولاً!"); return; }
    const temp = document.createElement("textarea");
    temp.value = url;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    document.body.removeChild(temp);
    document.getElementById("copyMsg").textContent = "تم نسخ الرابط!";
});ng-function: linear;
}
@keyframes fall {
  0% {transform: translateY(0) rotate(0deg);}
  100% {transform: translateY(100vh) rotate(360deg);}
}
.snowflake:nth-of-type(1){left:10%; animation-delay:0s;}
.snowflake:nth-of-type(2){left:30%; animation-delay:2s;}
.snowflake:nth-of-type(3){left:50%; animation-delay:4s;}
.snowflake:nth-of-type(4){left:70%; animation-delay:6s;}
.snowflake:nth-of-type(5){left:90%; animation-delay:8s;}