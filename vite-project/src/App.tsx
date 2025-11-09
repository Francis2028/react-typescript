import { useEffect, useState } from "react";

interface PersonInterface {
  id: number;
  name: string;
  age: number;
  email?: string;
}

interface PostInterface {
  body: string;
  id: number;
  title: string;
  userId: number;
}

function App() {
  const [posts, setPosts] = useState<PostInterface[]>([]);

  const personArray: PersonInterface[] = [
    { id: 1, name: 'Alice', age: 30, email: 'kenny@gmail.com' },
    { id: 2, name: 'Bob', age: 25 },
    { id: 3, name: 'Charlie', age: 35 }
  ];

  useEffect(function () {
    // fetch all posts
    fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'GET'
    })
      .then(function (data) {
        return data.json();
      })
      .then(function (processed_data) {
        console.log('all posts fetched here', processed_data);
        setPosts(processed_data);
      })

    // fetch one post with the id=36
    fetch('https://jsonplaceholder.typicode.com/posts/36', {
      method: 'GET'
    })
      .then(function (data) {
        return data.json();
      })
      .then(function (processed_data) {
        console.log('single post fetched here', processed_data);
      })
  }, []);

  console.log(posts);

  function submitPostData() {
    // this is to create a new post
    fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      body: JSON.stringify({
        title: 'New Title',
        body: 'New Body',
        userId: 1,
      }),
      headers: {
        'Content-type': 'application/json; charset=UTF-8',
      },
    })
      .then((response) => response.json())
      .then((json) => console.log(json));

    // this is to update an existing post with id=100
    fetch('https://jsonplaceholder.typicode.com/posts/100', {
      method: 'PUT',
      body: JSON.stringify({
        title: 'New Title',
        body: 'New Body',
        userId: 1,
      }),
      headers: {
        'Content-type': 'application/json; charset=UTF-8',
      },
    })
      .then((response) => response.json())
      .then((json) => console.log(json));
  }

  return (
    <div>
      <button onClick={function () {
        submitPostData();
      }}>Create A New Post</button>
      {personArray.map(function (person: PersonInterface) {
        return (
          <div key={person.id}>
            <h2>{person.name}</h2>
            <p>Age: {person.age}</p>
            <p>Age: {person.email}</p>
          </div>
        );
      })}
    </div>
  )
}

export default App