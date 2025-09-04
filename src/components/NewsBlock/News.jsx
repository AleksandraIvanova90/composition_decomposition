//выводит список новостей
function News(props) {
 return(
    <div className="news">
        <img className="icon"src={props.src} />
        <div>{props.text}</div>
    </div>
 )
}

export default News