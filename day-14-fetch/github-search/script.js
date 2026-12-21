const usernameInput = document.getElementById('username');
const searchBtn = document.getElementById('searchBtn');
const message = document.getElementById('message');
const profile = document.getElementById('profile');
const repos = document.getElementById('repos');

// Search button click
searchBtn.addEventListener('click', searchUser);

// Also search when Enter is pressed
usernameInput.addEventListener('keydown', function (event) {
  if (event.key === 'Enter') {
    searchUser();
  }
});

async function searchUser() {
  const username = usernameInput.value.trim();

  // Check empty input
  if (username === '') {
    message.textContent = 'Please enter a username';
    profile.innerHTML = '';
    repos.innerHTML = '';
    return;
  }

  // Show loading message
  message.textContent = 'Loading...';
  profile.innerHTML = '';
  repos.innerHTML = '';

  try {
    // Get user details
    const userResponse = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}`
    );

    // Check user exists
    if (userResponse.status === 404) {
      message.textContent = 'User not found!';
      return;
    }

    if (!userResponse.ok) {
      throw new Error('Something went wrong!');
    }

    const userData = await userResponse.json();

    // Get user repositories
    const repoResponse = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100`
    );

    if (!repoResponse.ok) {
      throw new Error('Unable to load repositories!');
    }

    const repoData = await repoResponse.json();

    // Sort repositories by stars
    repoData.sort(function (a, b) {
      return b.stargazers_count - a.stargazers_count;
    });

    // Show only top 5
    const topRepos = repoData.slice(0, 5);

    // Remove loading message
    message.textContent = '';

    // Display profile
    profile.innerHTML = `
            <div class="profile">
                <img src="${userData.avatar_url}" alt="Profile Picture">

                <h2>${userData.name || userData.login}</h2>

                <p>@${userData.login}</p>

                <p>${userData.bio || 'No bio available'}</p>

                <p>Followers: ${userData.followers}</p>

                <p>Following: ${userData.following}</p>

                <p>Public Repositories: ${userData.public_repos}</p>

                <a href="${userData.html_url}" target="_blank">
                    View GitHub Profile
                </a>
            </div>
        `;

    // Display repositories
    repos.innerHTML = '<h2>Top 5 Repositories</h2>';

    if (topRepos.length === 0) {
      repos.innerHTML += '<p>No public repositories found.</p>';
    }

    topRepos.forEach(function (repo) {
      repos.innerHTML += `
                <div class="repo">

                    <a href="${repo.html_url}" target="_blank">
                        ${repo.name}
                    </a>

                    <p>${repo.description || 'No description'}</p>

                    <p>⭐ Stars: ${repo.stargazers_count}</p>

                    <p>Language: ${repo.language || 'Not specified'}</p>

                </div>
            `;
    });
  } catch (error) {
    message.textContent = error.message;
  }
}
