    let hrs = document.querySelector("#hrs");
    let mints = document.querySelector("#mints");
    let sec = document.querySelector("#sec");
    function updateclock() {
      let date = new Date();
      let h = date.getHours();
      let m = date.getMinutes();
      let s = date.getSeconds();
      if (h > 12) {
        h = h - 12;
        document.querySelector("#pm").innerHTML = "PM";
      } else {
        document.querySelector("#pm").innerHTML = "AM";
      }
      if (m<10) {
        m = "0" + m;
      }
      if (s<10) {
        s = "0" + s;
      }
      
      hrs.innerHTML = h;
      mints.innerHTML = m;
      sec.innerHTML = s;
    }
    setInterval(updateclock, 1000);
 