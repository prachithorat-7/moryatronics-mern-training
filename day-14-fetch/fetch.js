const API_URL = 'https://jsonplaceholder.typicode.com';

const result = document.getElementById('result');
const statusText = document.getElementById('status');

// Display data on webpage
function displayData(data) {
  result.innerHTML = '';

  if (Array.isArray(data)) {
    data.forEach((post) => {
      result.innerHTML += `
                <div class="post">
                    <h3>${post.title}</h3>
                    <p>${post.body}</p>
                    <small>Post ID: ${post.id}</small>
                </div>
            `;
    });
  } else {
    result.innerHTML = `
            <h3>${data.title || 'API Response'}</h3>
            <pre>${JSON.stringify(data, null, 2)}</pre>
        `;
  }
}

// GET: Fetch all posts
async function getPosts() {
  try {
    statusText.innerText = 'Loading posts...';

    const response = await fetch(`${API_URL}/posts`);

    if (!response.ok) {
      throw new Error('Failed to fetch posts');
    }

    const data = await response.json();

    displayData(data.slice(0, 10));

    statusText.innerText = 'Posts loaded successfully!';
  } catch (error) {
    statusText.innerText = error.message;
  }
}

// GET: Fetch one post
async function getOnePost() {
  try {
    statusText.innerText = 'Loading post...';

    const response = await fetch(`${API_URL}/posts/1`);

    if (!response.ok) {
      throw new Error('Post not found');
    }

    const data = await response.json();

    displayData(data);

    statusText.innerText = 'Single post loaded!';
  } catch (error) {
    statusText.innerText = error.message;
  }
}

// POST: Create new post
async function createPost() {
  try {
    statusText.innerText = 'Creating post...';

    const newPost = {
      title: 'My First API Post',
      body: 'Learning Fetch API with JavaScript',
      userId: 1,
    };

    const response = await fetch(`${API_URL}/posts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newPost),
    });

    if (!response.ok) {
      throw new Error('Failed to create post');
    }

    const data = await response.json();

    displayData(data);

    statusText.innerText = 'Post created successfully!';
  } catch (error) {
    statusText.innerText = error.message;
  }
}

// PUT: Update complete post
async function updatePost() {
  try {
    statusText.innerText = 'Updating post...';

    const updatedPost = {
      id: 1,
      title: 'Updated Post Title',
      body: 'This post has been updated.',
      userId: 1,
    };

    const response = await fetch(`${API_URL}/posts/1`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedPost),
    });

    if (!response.ok) {
      throw new Error('Failed to update post');
    }

    const data = await response.json();

    displayData(data);

    statusText.innerText = 'Post updated successfully!';
  } catch (error) {
    statusText.innerText = error.message;
  }
}

// DELETE: Delete post
async function deletePost() {
  try {
    statusText.innerText = 'Deleting post...';

    const response = await fetch(`${API_URL}/posts/1`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error('Failed to delete post');
    }

    displayData({
      message: 'Post deleted successfully!',
      status: response.status,
    });

    statusText.innerText = 'Delete successful!';
  } catch (error) {
    statusText.innerText = error.message;
  }
}

// Button event listeners

document.getElementById('getPostsBtn').addEventListener('click', getPosts);

document.getElementById('getOnePostBtn').addEventListener('click', getOnePost);

document.getElementById('createPostBtn').addEventListener('click', createPost);

document.getElementById('updatePostBtn').addEventListener('click', updatePost);

document.getElementById('deletePostBtn').addEventListener('click', deletePost);
