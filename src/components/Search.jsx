//выводит поле поиска с кнопкой и подсказку для поиска
function Search() {

    return(
        <form className="search-form">
            <div className="search">
                <img className="search-img" src="src/assets/ya.svg" />
                <input className="search-control" />
                <button className="search-button">Найти</button>
            </div>
            <div className="search-text"> Найдется все. Например, фаза луны сегодня</div>
        </form>
    )

}

export default Search
