// List of projects

const projects = [

  { title: "Personal Website", description: "A website built using HTML, CSS, and JavaScript." },

  { title: "Java Calculator", description: "A basic calculator built using Java Swing." },

  { title: "To-Do App", description: "A to-do list app with task adding and removing features." }

];

// Load projects on page load

window.onload = () => {

  const projectList = document.getElementById("projectList");

  projects.forEach((project) => {

    const projectDiv = document.createElement("div");

    projectDiv.innerHTML = `<h3>${project.title}</h3><p>${project.description}</p>`;

    projectList.appendChild(projectDiv);

  });

  // Handle contact form

  const form = document.getElementById("contactForm");

  form.addEventListener("submit", function (e) {

    e.preventDefault();

    document.getElementById("responseMsg").innerText = "Thank you! Your message has been sent.";

    form.reset();

  });

};