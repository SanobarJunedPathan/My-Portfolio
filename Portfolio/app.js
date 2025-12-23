document.addEventListener('DOMContentLoaded', () => {
    const skills = [
      { name: 'C#', level: 'Advanced' },
      { name: 'ASP.NET Core', level: 'Advanced' },
      { name: 'Entity Framework', level: 'Advanced' },
      { name: 'SQL Server', level: 'Advanced' },
      { name: 'HTML/CSS/JavaScript', level: 'Advanced' },
    ];
  
    const skillsList = document.getElementById('skills-list');
    skills.forEach(skill => {
      const skillItem = document.createElement('p');
      skillItem.textContent = `${skill.name} - ${skill.level}`;
      skillsList.appendChild(skillItem);
    });
  });

                document.getElementById('contact-form').addEventListener('submit', function (e) {
   
                  e.preventDefault(); // Prevent the form from reloading the page
  
    ///////////////////////////// Collect the form data
    const name = this.name.value.trim();
    const email = this.email.value.trim();
    const message = this.message.value.trim();
  
    /////////// Validate the inputs for the system
    if (!name || !email || !message) {
      alert('Please fill in all fields.');
      return;
    }
  
    /////////////////////simulation sending a message
    console.log('Message sent:', { name, email, message });
  
    //////////////////////// Clearing the form
    this.reset();
  
    //////////////////////Show a success notify message
    alert('Your message has been sent successfully!');
  });
    