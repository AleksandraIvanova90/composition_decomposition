import Advertisement from './components/Advertisement.jsx'
import Cards from './components/Cards/Cards.jsx'
import NewsBlock from './components/NewsBlock/NewsBlock.jsx'
import Poster from './components/Poster.jsx'
import Search from './components/Search.jsx'
import Tabs from './components/Tabs/Tabs.jsx'

import './App.css'

function App() {
 
  return (
    <>
      <div className="header">
        <NewsBlock />
        <Advertisement />
      </div>
      <div className="main">
        <Tabs />
        <Search />
        <Poster /> 
      </div>
      <div className="footer">
        <Cards />
      </div> 
         
    </>
  )
}

export default App
