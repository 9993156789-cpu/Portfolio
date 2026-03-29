const text = "Hi, I'm Thenish 👋";
let i = 0;

function typing() {
  if (i < text.length) {
    document.getElementById("typing").innerHTML += text.charAt(i);
    i++;
    setTimeout(typing, 70);
  }
}
typing();

function scrollToProjects() {
  document.getElementById("projects").scrollIntoView({
    behavior: 'smooth'
  });
}

function openLink(link) {
  if (link === "#") {
    alert("Add your project link here!");
  } else {
    window.open(link, "_blank");
  }
}

function sendMessage() {
  alert("Message sent successfully! 🚀");
}