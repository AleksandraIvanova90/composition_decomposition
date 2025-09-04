//выводит виджет-карточку
function Card(props) {

    return(
        <div className="card" key={props.title.toString()}>{props.title}</div>
    )

}

export default Card