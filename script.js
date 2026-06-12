
async function loadData(){

  const username = document.getElementById("username").value;

  if(!username) return;

  const res = await fetch(`https://api.github.com/users/${username}`);
  const data = await res.json();

  document.getElementById("avatar").src = data.avatar_url;
  document.getElementById("name").innerText = data.name || data.login;
  document.getElementById("bio").innerText = data.bio || "No bio available";

  document.getElementById("repos").innerText = data.public_repos;
  document.getElementById("followers").innerText = data.followers;
  document.getElementById("following").innerText = data.following;
}

