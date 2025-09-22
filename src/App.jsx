import { useState } from 'react'
import './App.css'
import Blogs from './Components/Blogs/Blogs'
import Navbar from './Components/Navbar/Navbar'

function App() {
  const [bookmark, setBookMark] = useState([]);
  const [readingTime, setReadingTime] = useState(0);

  const handleBookMark = (blog) => {
    setBookMark([...bookmark, blog]);
  };

  const handleMarkAsRead = (time, id) => {
    setReadingTime(readingTime + time);
    handleremovefromBookMark(id);
  };

  const handleremovefromBookMark = (id) => {
    const remainingBookMark = bookmark.filter((mark) => mark.id !== id);
    setBookMark(remainingBookMark); 
  };

  return (
    <>
      <Navbar />

      <div className="main-container flex text-center">
        <div className="left-container w-[70%]">
          <Blogs
            handleBookMark={handleBookMark}
            handleMarkAsRead={handleMarkAsRead}
          />
        </div>

        <div className="right-container w-[30%]">
          <h1>Reading time: {readingTime}</h1>
          <h1>Bookmarked count: {bookmark.length}</h1>
          {bookmark.map((marked) => (
            <p
              key={marked.id}
              className="bg-red-500 p-2 shadow m-2 text-white"
            >
              {marked.title}
            </p>
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
