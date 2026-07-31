let currunttime = 1;
let timer;
let signaltime;

function starttimer() {
  let totaltime = document.getElementById("timeinput").value;
  console.log(totaltime);

  if (totaltime === "" || totaltime <= 0) {
    alert("Enter valid time");
    return;
  }

  signaltime = Math.floor(totaltime / 4);

  currunttime = 1;

  changesignal();
}

function changesignal() {
  clearInterval(timer);

  //red signal
  for (let i = 1; i <= 4; i++) {
    document.getElementById("red" + i).classList.add("active");
    document.getElementById("green" + i).classList.remove("active");
    document.getElementById("yellow" + i).classList.remove("active");

    let arrow = document.querySelectorAll("#arrows" + i + " span");
    console.log(arrow);
    arrow.forEach(function (arrow) {
      arrow.classList.remove("active");
    });
  }

  //currunt signal green
  document.getElementById("red" + currunttime).classList.remove("active");
  document.getElementById("green" + currunttime).classList.add("active");

  //currunt arrows
  let curruntarrows = document.querySelectorAll(
    "#arrows" + currunttime + " span",
  );
  if (currunttime === 1) {
    curruntarrows[0].classList.add("active");
    curruntarrows[1].classList.add("active");
    curruntarrows[2].classList.add("active");
  }
  if (currunttime === 2) {
    curruntarrows[2].classList.add("active");
    curruntarrows[0].classList.add("active");
    curruntarrows[3].classList.add("active");
  }
  if (currunttime === 3) {
    curruntarrows[3].classList.add("active");
    curruntarrows[1].classList.add("active");
    curruntarrows[2].classList.add("active");
  }
  if (currunttime === 4) {
    curruntarrows[1].classList.add("active");
    curruntarrows[0].classList.add("active");
    curruntarrows[3].classList.add("active");
  }

  let count = signaltime;
  console.log(count);
  showtime(count);

  timer = setInterval(function () {
    count--;

    showtime(count);

    if (count <= 3 && count > 0) {
      //remove green
      document.getElementById("green" + currunttime).classList.remove("active");
      //yellow on
      document.getElementById("yellow" + currunttime).classList.add("active");
    }

    if (count === 0) {
      clearInterval(timer);
      currunttime++;

      if (currunttime > 4) {
        currunttime = 1;
      }
      changesignal();
    }
  }, 1000);
}

function showtime(count) {
  //signal-1
  if (currunttime === 1) {
    timer1.innerText = count;
    timer2.innerText = count + signaltime;
    timer3.innerText = count + signaltime * 2;
    timer4.innerText = count + signaltime * 3;
  }

  //signal-2
  if (currunttime === 2) {
    timer1.innerText = count + signaltime * 3;
    timer2.innerText = count;
    timer3.innerText = count + signaltime;
    timer4.innerText = count + signaltime * 2;
  }

  //signal-3
  if (currunttime === 3) {
    timer1.innerText = count + signaltime * 2;
    timer2.innerText = count + signaltime * 3;
    timer3.innerText = count;
    timer4.innerText = count + signaltime;
  }

  //signal-4
  if (currunttime === 4) {
    timer1.innerText = count + signaltime;
    timer2.innerText = count + signaltime * 2;
    timer3.innerText = count + signaltime * 3;
    timer4.innerText = count;
  }
}
