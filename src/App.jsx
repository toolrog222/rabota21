import { useEffect, useState } from 'react'
import './App.css'
import EmojiList from './components/EmojiList'

function App() {

  const [emojis, setEmojis] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [inputText, setInputText] = useState();


  useEffect(() => {
    fetchEmojis();
  }, [inputText]);



  const fetchEmojis = async () =>{
    let url = "http://localhost:3000/api/emojis";

    if(inputText.length) {
      url += "?q=" + inputText
    }






    setIsLoading(true);


    const response = await fetch(url);
    const data = await response.json();

    if(data.success) {
      setEmojis(data.data);
      console.log(data.data);
      setIsLoading(false);
    }



  }
  

  return (
    <>
      <header className="header">
        <h1>Emoji Finder</h1>
        <p>Find emoji by keywords</p>
        <input value={inputText}
        onInput={ (e) => {setInputText(e.target.value) } }
        type="text"
        placeholder='Input here...'
        />
      </header>
      
     { !isLoading ? <EmojiList emojis={emojis}/> : !isLoading && <div> Загрузка... </div>}
    </>
  )
}

export default App
